import { fetchCorners, fetchFollowedClubIds, fetchMatch, fetchMatchesForClubs } from './db.ts'
import type { CornerSummary, Match } from './db.ts'
import type { FanData } from './guards.ts'

/** `stale` is true when the latest refresh failed and the screen is showing the last good data. */
export type MatchesData = { matches: Match[]; corners: CornerSummary[]; loadedAt: number; stale?: boolean }
export type MatchData = { match: Match; corners: CornerSummary[]; loadedAt: number; stale?: boolean }

/*
  Screens refresh in the background (the Match page every 10 seconds). When a refresh fails,
  for example on a dropped connection, keep showing the last good data instead of sending the
  fan to the error screen. The first load of a screen still fails loudly, and so do redirects
  and "not found" responses.
*/
const lastGood = new Map<string, unknown>()

async function keepLast<T extends object>(key: string, load: () => Promise<T>): Promise<T & { stale?: boolean }> {
  try {
    const data = await load()
    lastGood.set(key, data)
    return data
  } catch (error) {
    const last = lastGood.get(key) as T | undefined
    if (error instanceof Response || !last) throw error
    return { ...last, stale: true }
  }
}

/** Fixtures for the fan's club and the clubs they follow, with Corner counts. */
export function matchesLoader(fan: FanData): Promise<MatchesData> {
  const fanId = fan.session.user.id
  return keepLast(`matches:${fanId}`, async () => {
    const follows = await fetchFollowedClubIds(fanId)
    const clubIds = [fan.profile!.main_club_id!, ...follows]
    const matches = await fetchMatchesForClubs(clubIds)
    const corners = await fetchCorners(matches.map((m) => m.id))
    return { matches, corners, loadedAt: Date.now() }
  })
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

export function matchLoader(matchId: string): Promise<MatchData> {
  return keepLast(`match:${matchId}`, async () => {
    // A mistyped id is a wrong link, not a fault on our side: skip the query, which would fail on it.
    const match = UUID.test(matchId) ? await fetchMatch(matchId) : null
    if (!match) throw new Response('Match not found', { status: 404 })
    const corners = await fetchCorners([matchId])
    return { match, corners, loadedAt: Date.now() }
  })
}
