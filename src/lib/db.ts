import { supabase } from './supabase.ts'

/*
  Typed reads and writes for the v1 schema (supabase/migrations).
  Corners and seats are only ever changed through the RPCs, never by direct writes.
*/

export type Club = { id: string; name: string; short_name: string; crest_path: string | null }

export type Profile = {
  id: string
  display_name: string | null
  photo_url: string | null
  main_club_id: string | null
}

export type Match = {
  id: string
  competition: 'PL' | 'UCL'
  home_team: string
  away_team: string
  home_club_id: string | null
  away_club_id: string | null
  kickoff_at: string
  status: 'scheduled' | 'live' | 'finished' | 'postponed'
  final_whistle_at: string | null
  tv_service: string | null
}

export type SeatedFan = { id: string; display_name: string | null; photo_url: string | null }

export type CornerSummary = {
  id: string
  match_id: string
  visibility: 'public' | 'private'
  created_by: string
  opened_at: string
  seat_count: number
  fans: SeatedFan[]
}

export const SEATS_PER_CORNER = 4

const PROFILE_COLUMNS = 'id, display_name, photo_url, main_club_id'
const MATCH_COLUMNS =
  'id, competition, home_team, away_team, home_club_id, away_club_id, kickoff_at, status, final_whistle_at, tv_service'

function db() {
  if (!supabase) throw new Error('The app is not connected to its database. Add the Supabase keys to .env.local.')
  return supabase
}

function check<T>(result: { data: T | null; error: { message: string; code?: string } | null }): T | null {
  if (result.error) throw new DbError(result.error.message, result.error.code)
  return result.data
}

function list<T>(result: { data: T[] | null; error: { message: string; code?: string } | null }): T[] {
  return check(result) ?? []
}

export class DbError extends Error {
  code?: string
  constructor(message: string, code?: string) {
    super(message)
    this.code = code
  }
}

// ------------------------------------------------------------ clubs and profile

export async function fetchLaunchClubs(): Promise<Club[]> {
  return list<Club>(
    await db().from('clubs').select('id, name, short_name, crest_path').eq('is_launch_club', true).order('name'),
  )
}

export async function fetchProfile(fanId: string): Promise<Profile | null> {
  return check(await db().from('profiles').select(PROFILE_COLUMNS).eq('id', fanId).maybeSingle<Profile>())
}

/** Saves the main club and the follows together, in one database transaction. */
export async function saveMainClub(clubId: string, follows: string[]) {
  check(await db().rpc('save_clubs', { p_main_club_id: clubId, p_follow_ids: follows.filter((id) => id !== clubId) }))
}

/** Records, with the server's time, that the fan is 18 or over and accepts the house rules. */
export async function confirmConsent() {
  check(await db().rpc('confirm_consent'))
}

export async function fetchFollowedClubIds(fanId: string): Promise<string[]> {
  const rows = list(await db().from('club_follows').select('club_id').eq('profile_id', fanId))
  return rows.map((r) => r.club_id as string)
}

// ------------------------------------------------------------ matches and Corners

/**
 * Upcoming fixtures and those whose Corners may still be open, for the given clubs, soonest first.
 * Corners stay open while a match is live and for 60 minutes after the final whistle, so a match
 * that runs long (extra time, penalties) is kept past the 3-hour mark.
 */
export async function fetchMatchesForClubs(clubIds: string[], limit = 30): Promise<Match[]> {
  const ids = clubIds.join(',')
  const hour = 60 * 60 * 1000
  const kickedOffSince = new Date(Date.now() - 3 * hour).toISOString()
  const whistleSince = new Date(Date.now() - hour).toISOString()
  return list(
    await db()
      .from('matches')
      .select(MATCH_COLUMNS)
      .or(`home_club_id.in.(${ids}),away_club_id.in.(${ids})`)
      .or(`kickoff_at.gte."${kickedOffSince}",status.eq.live,final_whistle_at.gte."${whistleSince}"`)
      .order('kickoff_at')
      .limit(limit)
      .returns<Match[]>(),
  )
}

export async function fetchMatch(matchId: string): Promise<Match | null> {
  return check(await db().from('matches').select(MATCH_COLUMNS).eq('id', matchId).maybeSingle<Match>())
}

/** Open Corners the fan can see, for one or more matches. */
export async function fetchCorners(matchIds: string[]): Promise<CornerSummary[]> {
  if (!matchIds.length) return []
  return list(
    await db()
      .from('corner_summaries')
      .select('id, match_id, visibility, created_by, opened_at, seat_count, fans')
      .in('match_id', matchIds)
      .order('opened_at')
      .returns<CornerSummary[]>(),
  )
}

export async function buildCorner(matchId: string): Promise<string> {
  return check(await db().rpc('build_corner', { p_match_id: matchId })) as string
}

export async function pullUp(cornerId: string): Promise<string> {
  return check(await db().rpc('pull_up', { p_corner_id: cornerId })) as string
}

export async function leaveCorner(cornerId: string) {
  check(await db().rpc('leave_corner', { p_corner_id: cornerId }))
}

/** True when a seat was refused because the fan has not confirmed 18+ and the house rules. */
export function isConsentError(error: unknown) {
  return error instanceof Error && error.message.includes('consent_required')
}

/** Plain-language message for an RPC failure (DESIGN_GUIDELINES.md section 11: no codes). */
export function cornerErrorMessage(error: unknown): string {
  const text = error instanceof Error ? error.message : String(error)
  if (text.includes('consent_required'))
    return 'Confirm that you are 18 or over and accept the house rules before you take a seat.'
  if (text.includes('corner_full')) return 'That Corner just filled up. Pull up in another one, or build your own.'
  if (text.includes('match_window_closed'))
    return 'Corners for this match are not open right now. They open 60 minutes before kick-off.'
  if (text.includes('corner_not_found')) return 'That Corner has closed. Pick another one.'
  return 'Something went wrong on our side. Check your connection and try again.'
}
