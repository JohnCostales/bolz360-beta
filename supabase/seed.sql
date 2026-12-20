-- Local and dev only (supabase db reset runs this; it never reaches main).
-- One fake fixture that is always live, so Corner states can be tested any day.
insert into public.matches (season, competition, home_team, away_team, home_club_id, away_club_id, kickoff_at, status, tv_service)
values ('test', 'PL', 'Arsenal', 'Test United', 'ARS', null, now() - interval '20 minutes', 'live', 'Test channel')
on conflict (season, competition, home_team, away_team) do update set kickoff_at = excluded.kickoff_at, status = 'live';
