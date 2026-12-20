-- Review fixes for the v1 schema (PR #3):
--   1. Every way into a Corner checks the match window, not only build_corner.
--   2. A Corner closes when its last fan leaves, and stops being listed when its match window ends.
--   3. 18+ and house rules are stamped by the server and required before taking a seat.
--   4. Fans see who is sitting in a Corner now, not who sat there before.
--   5. Main club and follows are saved in one transaction.

-- ---------------------------------------------------------------- consent

-- Sign-up metadata only says that the fan confirmed; the time is the server's.
create or replace function private.handle_new_fan()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, adult_confirmed_at, house_rules_accepted_at)
  values (
    new.id,
    case when coalesce(new.raw_user_meta_data ->> 'age_confirmed_at', '') <> '' then now() end,
    case when coalesce(new.raw_user_meta_data ->> 'house_rules_accepted_at', '') <> '' then now() end
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

-- For fans whose account was made without the Welcome steps (for example invited from the dashboard).
create function public.confirm_consent()
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_fan uuid := auth.uid();
begin
  if v_fan is null then
    raise exception 'not_signed_in' using errcode = '28000';
  end if;
  insert into public.profiles (id, adult_confirmed_at, house_rules_accepted_at)
  values (v_fan, now(), now())
  on conflict (id) do update set
    adult_confirmed_at = coalesce(public.profiles.adult_confirmed_at, now()),
    house_rules_accepted_at = coalesce(public.profiles.house_rules_accepted_at, now());
end;
$$;

-- ---------------------------------------------------------------- closing Corners

-- Closes the Corner if nobody is sitting in it. The caller holds the Corner's row lock.
create function private.close_if_empty(p_corner_id uuid)
returns void
language sql
security definer
set search_path = ''
as $$
  update public.corners set closed_at = now()
  where id = p_corner_id
    and closed_at is null
    and not exists (
      select 1 from public.corner_seats s where s.corner_id = p_corner_id and s.left_at is null
    );
$$;

-- Corners left empty before this migration.
update public.corners c set closed_at = now()
where c.closed_at is null
  and not exists (select 1 from public.corner_seats s where s.corner_id = c.id and s.left_at is null);

-- ---------------------------------------------------------------- taking and leaving a seat

-- Takes a seat for the calling fan: consent, match window, max 4 fans.
-- Locks the Corner the fan is leaving and the one they are joining, in id order,
-- so two fans can't both take the 4th seat and two hops can't deadlock.
create or replace function private.take_seat(p_corner_id uuid)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_fan uuid := auth.uid();
  v_current uuid;
  v_corner public.corners;
  v_match public.matches;
  v_seated int;
begin
  if v_fan is null then
    raise exception 'not_signed_in' using errcode = '28000';
  end if;

  if not exists (
    select 1 from public.profiles p
    where p.id = v_fan and p.adult_confirmed_at is not null and p.house_rules_accepted_at is not null
  ) then
    raise exception 'consent_required' using errcode = 'P0001';
  end if;

  select s.corner_id into v_current
  from public.corner_seats s where s.profile_id = v_fan and s.left_at is null;
  if v_current = p_corner_id then
    return p_corner_id;
  end if;

  perform 1 from public.corners c
  where c.id = p_corner_id or c.id = v_current
  order by c.id
  for update;

  select * into v_corner from public.corners where id = p_corner_id;
  if not found or v_corner.closed_at is not null then
    raise exception 'corner_not_found' using errcode = 'P0002';
  end if;

  if v_corner.match_id is not null then
    select * into v_match from public.matches where id = v_corner.match_id;
    if not private.match_window_open(v_match) then
      raise exception 'match_window_closed' using errcode = 'P0001';
    end if;
  end if;

  select count(*) into v_seated
  from public.corner_seats where corner_id = p_corner_id and left_at is null;
  if v_seated >= 4 then
    raise exception 'corner_full' using errcode = 'P0001';
  end if;

  -- Hop: leave the Corner the fan was in, and close it if that leaves it empty.
  if v_current is not null then
    update public.corner_seats set left_at = now()
    where profile_id = v_fan and left_at is null;
    perform private.close_if_empty(v_current);
  end if;

  insert into public.corner_seats (corner_id, profile_id) values (p_corner_id, v_fan);
  return p_corner_id;
end;
$$;

create or replace function public.leave_corner(p_corner_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  perform 1 from public.corners c where c.id = p_corner_id for update;
  update public.corner_seats set left_at = now()
  where corner_id = p_corner_id and profile_id = (select auth.uid()) and left_at is null;
  if found then
    perform private.close_if_empty(p_corner_id);
  end if;
end;
$$;

-- ---------------------------------------------------------------- Match page summary

-- Same columns as before. A match Corner is listed only while its match window is open,
-- so Corners whose fans never left stop showing once the window ends.
create or replace view public.corner_summaries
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
left join public.matches m on m.id = c.match_id
left join public.corner_seats s on s.corner_id = c.id and s.left_at is null
left join public.profiles p on p.id = s.profile_id
where c.closed_at is null
  and (c.match_id is null or private.match_window_open(m))
group by c.id;

-- ---------------------------------------------------------------- seat history

-- Current seats of visible Corners, plus the fan's own past seats.
drop policy "Fans see seats of Corners they can see" on public.corner_seats;
create policy "Fans see current seats of Corners they can see" on public.corner_seats for select to authenticated
  using (
    (left_at is null or profile_id = (select auth.uid()))
    and exists (select 1 from public.corners c where c.id = corner_id)
  );

-- ---------------------------------------------------------------- Pick your club

-- Main club and follows in one transaction. Creates the profile row if it is missing.
create function public.save_clubs(p_main_club_id text, p_follow_ids text[] default '{}')
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_fan uuid := auth.uid();
begin
  if v_fan is null then
    raise exception 'not_signed_in' using errcode = '28000';
  end if;

  insert into public.profiles (id, main_club_id) values (v_fan, p_main_club_id)
  on conflict (id) do update set main_club_id = excluded.main_club_id;

  delete from public.club_follows where profile_id = v_fan;
  insert into public.club_follows (profile_id, club_id)
  select v_fan, f.club_id
  from unnest(coalesce(p_follow_ids, '{}')) as f (club_id)
  where f.club_id <> p_main_club_id
  on conflict do nothing;
end;
$$;

-- ---------------------------------------------------------------- grants

revoke execute on function
  private.close_if_empty(uuid),
  public.confirm_consent(),
  public.save_clubs(text, text[])
from public, anon, authenticated;
grant execute on function
  public.confirm_consent(),
  public.save_clubs(text, text[])
to authenticated;
-- The summary view runs as the fan and calls match_window_open, which only reads the match row it is given.
grant execute on function private.match_window_open(public.matches) to authenticated;
