import { fetchCorners, fetchFollowedClubIds, fetchMatch, fetchMatchesForClubs } from './db.ts'
import type { CornerSummary, Match } from './db.ts'
import type { FanData } from './guards.ts'

export type MatchesData = { matches: Match[]; corners: CornerSummary[] }
export type MatchData = { match: Match; corners: CornerSummary[]; loadedAt: number }

/** Fixtures for the fan's club and the clubs they follow, with Corner counts. */
export async function matchesLoader(fan: FanData): Promise<MatchesData & { loadedAt: number }> {
  const follows = await fetchFollowedClubIds(fan.session.user.id)
  const clubIds = [fan.profile!.main_club_id!, ...follows]
  const matches = await fetchMatchesForClubs(clubIds)
  const corners = await fetchCorners(matches.map((m) => m.id))
  return { matches, corners, loadedAt: Date.now() }
}

export async function matchLoader(matchId: string): Promise<MatchData> {
  const match = await fetchMatch(matchId)
  if (!match) throw new Response('Match not found', { status: 404 })
  const corners = await fetchCorners([matchId])
  return { match, corners, loadedAt: Date.now() }
}
