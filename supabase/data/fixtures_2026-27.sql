-- ENG-3: Premier League and Champions League fixtures for the 6 launch clubs,
-- 20 Dec 2026 to 31 Jan 2027. Kick-off times in UTC (UK time is GMT in this window).
-- Idempotent: run it as often as needed; changed kick-offs or TV picks are updated in place.
-- Not a migration, because fixtures move. Run against an environment with:
--   psql "$DATABASE_URL" -f supabase/data/fixtures_2026-27.sql
--
-- Sources, read 20 Dec 2026 (all fixtures are subject to change):
--   premierleague.com festive fixtures and full 2026/27 list, Sky Sports January TV picks,
--   uefa.com 2026/27 league phase (matchdays 7 and 8, 21:00 CET = 20:00 UTC).
-- tv_service null = Saturday 15:00 slot not picked for UK TV, or UCL (UK broadcaster not checked).

insert into public.matches (season, competition, home_team, away_team, home_club_id, away_club_id, kickoff_at, tv_service)
select '2026-27', v.competition::public.competition, v.home_team, v.away_team, v.home_club_id, v.away_club_id, v.kickoff_at::timestamptz, v.tv_service
from (values
  ('PL', 'Arsenal', 'Manchester United', 'ARS', 'MUN', '2026-12-20 16:30:00+00', 'Sky Sports'),
  ('PL', 'Chelsea', 'Aston Villa', 'CHE', null, '2026-12-21 20:00:00+00', 'Sky Sports'),
  ('PL', 'Tottenham Hotspur', 'AFC Bournemouth', 'TOT', null, '2026-12-26 15:00:00+00', null),
  ('PL', 'Hull City', 'Liverpool', null, 'LIV', '2026-12-26 17:30:00+00', 'Sky Sports'),
  ('PL', 'Newcastle United', 'Manchester City', null, 'MCI', '2026-12-26 20:00:00+00', 'Sky Sports'),
  ('PL', 'Coventry City', 'Chelsea', null, 'CHE', '2026-12-27 14:00:00+00', 'Sky Sports'),
  ('PL', 'Manchester United', 'Nottingham Forest', 'MUN', null, '2026-12-27 16:30:00+00', 'Sky Sports'),
  ('PL', 'Crystal Palace', 'Arsenal', null, 'ARS', '2026-12-27 19:00:00+00', 'Sky Sports'),
  ('PL', 'Tottenham Hotspur', 'Brighton', 'TOT', null, '2026-12-29 19:30:00+00', 'Sky Sports'),
  ('PL', 'Everton', 'Manchester City', null, 'MCI', '2026-12-29 20:15:00+00', 'Sky Sports'),
  ('PL', 'Fulham', 'Arsenal', null, 'ARS', '2026-12-30 19:30:00+00', 'Sky Sports'),
  ('PL', 'Manchester United', 'Sunderland', 'MUN', null, '2026-12-30 19:30:00+00', 'Sky Sports'),
  ('PL', 'Aston Villa', 'Liverpool', null, 'LIV', '2026-12-30 20:15:00+00', 'Sky Sports'),
  ('PL', 'Ipswich Town', 'Chelsea', null, 'CHE', '2026-12-30 20:15:00+00', 'Sky Sports'),
  ('PL', 'Brighton', 'Manchester United', null, 'MUN', '2027-01-02 12:30:00+00', 'TNT Sports'),
  ('PL', 'Arsenal', 'Ipswich Town', 'ARS', null, '2027-01-02 15:00:00+00', null),
  ('PL', 'Liverpool', 'Coventry City', 'LIV', null, '2027-01-02 15:00:00+00', null),
  ('PL', 'Chelsea', 'Newcastle United', 'CHE', null, '2027-01-03 14:00:00+00', 'Sky Sports'),
  ('PL', 'Manchester City', 'Tottenham Hotspur', 'MCI', 'TOT', '2027-01-03 16:30:00+00', 'Sky Sports'),
  ('PL', 'Arsenal', 'Brentford', 'ARS', null, '2027-01-05 19:30:00+00', 'Sky Sports'),
  ('PL', 'Sunderland', 'Liverpool', null, 'LIV', '2027-01-05 20:15:00+00', 'Sky Sports'),
  ('PL', 'Crystal Palace', 'Chelsea', null, 'CHE', '2027-01-06 19:30:00+00', 'Sky Sports'),
  ('PL', 'Fulham', 'Tottenham Hotspur', null, 'TOT', '2027-01-06 19:30:00+00', 'Sky Sports'),
  ('PL', 'Leeds United', 'Manchester City', null, 'MCI', '2027-01-06 20:15:00+00', 'Sky Sports'),
  ('PL', 'Manchester United', 'Newcastle United', 'MUN', null, '2027-01-07 20:00:00+00', 'Sky Sports'),
  ('PL', 'Chelsea', 'Sunderland', 'CHE', null, '2027-01-16 15:00:00+00', null),
  ('PL', 'Hull City', 'Arsenal', null, 'ARS', '2027-01-16 15:00:00+00', null),
  ('PL', 'Liverpool', 'Crystal Palace', 'LIV', null, '2027-01-16 15:00:00+00', null),
  ('PL', 'Manchester City', 'Nottingham Forest', 'MCI', null, '2027-01-16 15:00:00+00', null),
  ('PL', 'Aston Villa', 'Manchester United', null, 'MUN', '2027-01-16 17:30:00+00', 'Sky Sports'),
  ('PL', 'Tottenham Hotspur', 'Leeds United', 'TOT', null, '2027-01-17 16:30:00+00', 'Sky Sports'),
  ('UCL', 'Inter', 'Liverpool', null, 'LIV', '2027-01-19 20:00:00+00', null),
  ('UCL', 'Manchester United', 'Bayern München', 'MUN', null, '2027-01-20 20:00:00+00', null),
  ('UCL', 'RC Lens', 'Manchester City', null, 'MCI', '2027-01-20 20:00:00+00', null),
  ('UCL', 'Real Betis', 'Arsenal', null, 'ARS', '2027-01-20 20:00:00+00', null),
  ('PL', 'Brighton', 'Manchester City', null, 'MCI', '2027-01-23 20:00:00+00', 'TNT Sports'),
  ('PL', 'Arsenal', 'Newcastle United', 'ARS', null, '2027-01-23 17:30:00+00', 'Sky Sports'),
  ('PL', 'Crystal Palace', 'Tottenham Hotspur', null, 'TOT', '2027-01-24 14:00:00+00', 'Sky Sports'),
  ('PL', 'Manchester United', 'Liverpool', 'MUN', 'LIV', '2027-01-24 16:30:00+00', 'Sky Sports'),
  ('PL', 'Leeds United', 'Chelsea', null, 'CHE', '2027-01-25 20:00:00+00', 'Sky Sports'),
  ('UCL', 'Arsenal', 'Sabah', 'ARS', null, '2027-01-27 20:00:00+00', null),
  ('UCL', 'Liverpool', 'RC Lens', 'LIV', null, '2027-01-27 20:00:00+00', null),
  ('UCL', 'Manchester City', 'Sporting CP', 'MCI', null, '2027-01-27 20:00:00+00', null),
  ('UCL', 'Villarreal', 'Manchester United', null, 'MUN', '2027-01-27 20:00:00+00', null),
  ('PL', 'Liverpool', 'Everton', 'LIV', null, '2027-01-30 12:30:00+00', 'TNT Sports'),
  ('PL', 'Chelsea', 'Nottingham Forest', 'CHE', null, '2027-01-30 17:30:00+00', 'Sky Sports'),
  ('PL', 'Tottenham Hotspur', 'Sunderland', 'TOT', null, '2027-01-31 14:00:00+00', 'Sky Sports'),
  ('PL', 'Manchester City', 'Arsenal', 'MCI', 'ARS', '2027-01-31 16:30:00+00', 'Sky Sports')
) as v (competition, home_team, away_team, home_club_id, away_club_id, kickoff_at, tv_service)
on conflict (season, competition, home_team, away_team) do update set
  home_club_id = excluded.home_club_id,
  away_club_id = excluded.away_club_id,
  kickoff_at = excluded.kickoff_at,
  tv_service = excluded.tv_service;
