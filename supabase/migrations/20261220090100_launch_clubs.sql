-- ENG-3: the 6 launch clubs. Reference data, the same in every environment.
-- Swapping a launch club changes one row here and that club's fixtures.

insert into public.clubs (id, name, short_name, crest_path, is_launch_club) values
  ('ARS', 'Arsenal', 'Arsenal', null, true),
  ('CHE', 'Chelsea', 'Chelsea', null, true),
  ('LIV', 'Liverpool', 'Liverpool', null, true),
  ('MCI', 'Manchester City', 'Man City', null, true),
  ('MUN', 'Manchester United', 'Man Utd', null, true),
  ('TOT', 'Tottenham Hotspur', 'Spurs', null, true)
on conflict (id) do update set
  name = excluded.name,
  short_name = excluded.short_name,
  crest_path = excluded.crest_path,
  is_launch_club = excluded.is_launch_club;
