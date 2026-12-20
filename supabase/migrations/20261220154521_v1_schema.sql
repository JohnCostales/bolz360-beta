-- ENG-2: v1 schema with row-level security.
-- Clubs, profiles, club follows, matches, Corners and Corner seats.
-- Clients never write Corners or seats directly: they call build_corner, pull_up,
-- join_by_invite and leave_corner, which enforce the rules (max 4 fans, match window).

-- Internal helpers live in "private", which the Data API does not expose.
create schema if not exists private;
revoke all on schema private from public, anon;
grant usage on schema private to authenticated;

-- ---------------------------------------------------------------- types

create type public.competition as enum ('PL', 'UCL');
create type public.match_status as enum ('scheduled', 'live', 'finished', 'postponed');
create type public.corner_kind as enum ('match', 'news', 'one_to_one', 'pod');
create type public.corner_visibility as enum ('public', 'private');

-- ---------------------------------------------------------------- tables

create table public.clubs (
  id text primary key check (id ~ '^[A-Z]{3}$'),
  name text not null,
  short_name text not null,
  crest_path text,
  is_launch_club boolean not null default false
);

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text check (char_length(btrim(display_name)) between 1 and 40),
  photo_url text,
  main_club_id text references public.clubs (id),
  adult_confirmed_at timestamptz,
  house_rules_accepted_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.club_follows (
  profile_id uuid not null references public.profiles (id) on delete cascade,
  club_id text not null references public.clubs (id) on delete cascade,
  primary key (profile_id, club_id)
);
create index club_follows_club_idx on public.club_follows (club_id);
create index profiles_main_club_idx on public.profiles (main_club_id);

create table public.matches (
  id uuid primary key default gen_random_uuid(),
  season text not null default '2026-27',
  competition public.competition not null,
  home_team text not null,
  away_team text not null,
  home_club_id text references public.clubs (id),
  away_club_id text references public.clubs (id),
  kickoff_at timestamptz not null,
  status public.match_status not null default 'scheduled',
  final_whistle_at timestamptz,
  tv_service text,
  -- Natural key, so the fixture script can upsert.
  unique (season, competition, home_team, away_team)
);
create index matches_kickoff_idx on public.matches (kickoff_at);
create index matches_home_club_idx on public.matches (home_club_id);
create index matches_away_club_idx on public.matches (away_club_id);

create table public.corners (
  id uuid primary key default gen_random_uuid(),
  kind public.corner_kind not null default 'match',
  match_id uuid references public.matches (id) on delete cascade,
  visibility public.corner_visibility not null default 'public',
  invite_token text unique,
  created_by uuid not null references public.profiles (id) on delete cascade,
  daily_room_name text unique,
  opened_at timestamptz not null default now(),
  closed_at timestamptz,
  constraint match_corner_has_match check ((kind = 'match') = (match_id is not null)),
  constraint private_corner_has_token check ((visibility = 'private') = (invite_token is not null))
);
create index corners_match_idx on public.corners (match_id) where closed_at is null;
create index corners_created_by_idx on public.corners (created_by);

create table public.corner_seats (
  id bigint generated always as identity primary key,
  corner_id uuid not null references public.corners (id) on delete cascade,
  profile_id uuid not null references public.profiles (id) on delete cascade,
  joined_at timestamptz not null default now(),
  left_at timestamptz
);
create index corner_seats_corner_idx on public.corner_seats (corner_id);
create index corner_seats_profile_idx on public.corner_seats (profile_id);
-- A fan holds at most one active seat in a Corner ...
create unique index corner_seats_one_active_per_corner
  on public.corner_seats (corner_id, profile_id) where left_at is null;
-- ... and sits in one Corner at a time.
create unique index corner_seats_one_active_per_fan
  on public.corner_seats (profile_id) where left_at is null;

-- ---------------------------------------------------------------- profiles on sign-up (ENG-4)

-- Copies the 18+ and house-rules timestamps the Welcome screen sends as sign-up
-- metadata into server-controlled columns. Fans cannot update those columns later.
create function private.handle_new_fan()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, adult_confirmed_at, house_rules_accepted_at)
  values (
    new.id,
    nullif(new.raw_user_meta_data ->> 'age_confirmed_at', '')::timestamptz,
    nullif(new.raw_user_meta_data ->> 'house_rules_accepted_at', '')::timestamptz
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function private.handle_new_fan();

-- Fans who signed up before this migration.
insert into public.profiles (id, adult_confirmed_at, house_rules_accepted_at)
select
  u.id,
  nullif(u.raw_user_meta_data ->> 'age_confirmed_at', '')::timestamptz,
  nullif(u.raw_user_meta_data ->> 'house_rules_accepted_at', '')::timestamptz
from auth.users u
on conflict (id) do nothing;

-- ---------------------------------------------------------------- helpers

-- True when the calling fan has an active seat in the Corner. Security definer so
-- the Corner policy can use it without recursing into corner_seats' own policy.
create function private.is_seated(p_corner_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.corner_seats s
    where s.corner_id = p_corner_id and s.profile_id = (select auth.uid()) and s.left_at is null
  );
$$;

-- When a match Corner may open: kick-off minus 60 minutes until the final whistle
-- plus 60 minutes. Without a recorded final whistle, kick-off plus 2 hours stands in.
create function private.match_window_open(p_match public.matches)
returns boolean
language sql
stable
set search_path = ''
as $$
  select p_match.status <> 'postponed'
    and now() >= p_match.kickoff_at - interval '60 minutes'
    and (
      p_match.status = 'live'
      or now() <= coalesce(p_match.final_whistle_at, p_match.kickoff_at + interval '2 hours') + interval '60 minutes'
    );
$$;

-- Takes a seat for the calling fan. Locks the Corner row so two fans can't both
-- take the 4th seat. Leaves any other Corner the fan is sitting in (hop).
create function private.take_seat(p_corner_id uuid)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_fan uuid := auth.uid();
  v_corner public.corners;
  v_seated int;
begin
  if v_fan is null then
    raise exception 'not_signed_in' using errcode = '28000';
  end if;

  select * into v_corner from public.corners where id = p_corner_id for update;
  if not found or v_corner.closed_at is not null then
    raise exception 'corner_not_found' using errcode = 'P0002';
  end if;

  if exists (
    select 1 from public.corner_seats
    where corner_id = p_corner_id and profile_id = v_fan and left_at is null
  ) then
    return p_corner_id;
  end if;

  select count(*) into v_seated
  from public.corner_seats where corner_id = p_corner_id and left_at is null;
  if v_seated >= 4 then
    raise exception 'corner_full' using errcode = 'P0001';
  end if;

  update public.corner_seats set left_at = now()
  where profile_id = v_fan and left_at is null;

  insert into public.corner_seats (corner_id, profile_id) values (p_corner_id, v_fan);
  return p_corner_id;
end;
$$;

-- ---------------------------------------------------------------- RPCs for the app

-- Build your corner: opens a Corner for a match and seats its builder.
create function public.build_corner(
  p_match_id uuid,
  p_visibility public.corner_visibility default 'public'
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_fan uuid := auth.uid();
  v_match public.matches;
  v_corner_id uuid;
begin
  if v_fan is null then
    raise exception 'not_signed_in' using errcode = '28000';
  end if;

  select * into v_match from public.matches where id = p_match_id;
  if not found then
    raise exception 'match_not_found' using errcode = 'P0002';
  end if;
  if not private.match_window_open(v_match) then
    raise exception 'match_window_closed' using errcode = 'P0001';
  end if;

  insert into public.corners (kind, match_id, visibility, invite_token, created_by)
  values (
    'match',
    p_match_id,
    p_visibility,
    case when p_visibility = 'private' then replace(gen_random_uuid()::text, '-', '') end,
    v_fan
  )
  returning id into v_corner_id;

  perform private.take_seat(v_corner_id);
  return v_corner_id;
end;
$$;

-- Pull up a seat in a public Corner, or one the fan is already in.
create function public.pull_up(p_corner_id uuid)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not exists (
    select 1 from public.corners c
    where c.id = p_corner_id
      and c.closed_at is null
      and (c.visibility = 'public' or private.is_seated(c.id))
  ) then
    raise exception 'corner_not_found' using errcode = 'P0002';
  end if;
  return private.take_seat(p_corner_id);
end;
$$;

-- Join a private Corner through its invite link.
create function public.join_by_invite(p_token text)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_corner_id uuid;
begin
  select id into v_corner_id from public.corners
  where invite_token = p_token and closed_at is null;
  if v_corner_id is null then
    raise exception 'corner_not_found' using errcode = 'P0002';
  end if;
  return private.take_seat(v_corner_id);
end;
$$;

create function public.leave_corner(p_corner_id uuid)
returns void
language sql
security definer
set search_path = ''
as $$
  update public.corner_seats set left_at = now()
  where corner_id = p_corner_id and profile_id = (select auth.uid()) and left_at is null;
$$;

-- ---------------------------------------------------------------- Match page summary

-- Open Corners with their seat count and the avatars of the fans in them.
-- security_invoker: callers only see Corners and seats their own policies allow.
create view public.corner_summaries
with (security_invoker = true)
as
select
  c.id,
  c.match_id,
  c.visibility,
  c.created_by,
  c.opened_at,
  count(s.id)::int as seat_count,
  coalesce(
    jsonb_agg(
      jsonb_build_object('id', p.id, 'display_name', p.display_name, 'photo_url', p.photo_url)
      order by s.joined_at
    ) filter (where s.id is not null),
    '[]'::jsonb
  ) as fans
from public.corners c
left join public.corner_seats s on s.corner_id = c.id and s.left_at is null
left join public.profiles p on p.id = s.profile_id
where c.closed_at is null
group by c.id;

-- ---------------------------------------------------------------- row-level security

alter table public.clubs enable row level security;
alter table public.profiles enable row level security;
alter table public.club_follows enable row level security;
alter table public.matches enable row level security;
alter table public.corners enable row level security;
alter table public.corner_seats enable row level security;

-- Nothing for anon: every screen past Welcome needs a signed-in fan.
revoke all on public.clubs, public.profiles, public.club_follows, public.matches,
  public.corners, public.corner_seats, public.corner_summaries from anon;

-- Reference data: read-only for fans, written by migrations and the fixture script.
revoke insert, update, delete on public.clubs, public.matches from authenticated;
create policy "Fans can read clubs" on public.clubs for select to authenticated using (true);
create policy "Fans can read matches" on public.matches for select to authenticated using (true);

-- Profiles: public fields readable by every fan; a fan edits only their own name,
-- photo and main club. Consent columns are neither readable nor writable by clients.
revoke all on public.profiles from authenticated;
grant select (id, display_name, photo_url, main_club_id, created_at) on public.profiles to authenticated;
grant update (display_name, photo_url, main_club_id) on public.profiles to authenticated;
create policy "Fans can read profiles" on public.profiles for select to authenticated using (true);
create policy "Fans edit their own profile" on public.profiles for update to authenticated
  using (id = (select auth.uid())) with check (id = (select auth.uid()));

create policy "Fans manage their own follows" on public.club_follows for all to authenticated
  using (profile_id = (select auth.uid())) with check (profile_id = (select auth.uid()));

-- Corners and seats: read through policies, written only by the RPCs above.
-- Sprint 2 (ENG-15) adds "and not blocked" to the Corner policy.
revoke insert, update, delete on public.corners, public.corner_seats from authenticated;
create policy "Fans see public Corners and their own" on public.corners for select to authenticated
  using (visibility = 'public' or created_by = (select auth.uid()) or private.is_seated(id));
create policy "Fans see seats of Corners they can see" on public.corner_seats for select to authenticated
  using (exists (select 1 from public.corners c where c.id = corner_id));

-- Invite tokens are only for the builder and the fans inside.
revoke select on public.corners from authenticated;
grant select (id, kind, match_id, visibility, created_by, daily_room_name, opened_at, closed_at)
  on public.corners to authenticated;
create function public.corner_invite_token(p_corner_id uuid)
returns text
language sql
stable
security definer
set search_path = ''
as $$
  select c.invite_token from public.corners c
  where c.id = p_corner_id and (c.created_by = (select auth.uid()) or private.is_seated(c.id));
$$;

-- Functions: signed-in fans only. Supabase grants execute to every API role by
-- default, so take it away first and give back only what the app calls.
revoke execute on function
  private.handle_new_fan(),
  private.is_seated(uuid),
  private.match_window_open(public.matches),
  private.take_seat(uuid),
  public.build_corner(uuid, public.corner_visibility),
  public.pull_up(uuid),
  public.join_by_invite(text),
  public.leave_corner(uuid),
  public.corner_invite_token(uuid)
from public, anon, authenticated;
grant execute on function
  public.build_corner(uuid, public.corner_visibility),
  public.pull_up(uuid),
  public.join_by_invite(text),
  public.leave_corner(uuid),
  public.corner_invite_token(uuid)
to authenticated;
-- The Corner policy calls is_seated as the fan, so fans need it; it only ever
-- answers about the calling fan's own seat, and "private" is not on the API.
grant execute on function private.is_seated(uuid) to authenticated;
