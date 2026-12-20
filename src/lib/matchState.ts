import { SEATS_PER_CORNER } from './db.ts'
import type { CornerSummary, Match } from './db.ts'

/*
  Status badge states (DESIGN_GUIDELINES.md section 7). There are no live scores in v1:
  "live" comes from the scheduled kick-off unless the match row says otherwise.
  Mirrors match_window_open() in the database: Corners open 60 minutes before kick-off
  and close 60 minutes after the final whistle (kick-off + 2 hours when none is recorded).
*/

export type MatchState = 'upcoming' | 'open' | 'live' | 'fulltime' | 'closed' | 'postponed'

const MIN = 60 * 1000

export function matchState(match: Match, now = Date.now()): MatchState {
  if (match.status === 'postponed') return 'postponed'
  if (match.status === 'live') return 'live'
  const kickoff = Date.parse(match.kickoff_at)
  const whistle = match.final_whistle_at ? Date.parse(match.final_whistle_at) : kickoff + 120 * MIN
  if (now < kickoff - 60 * MIN) return 'upcoming'
  if (now < kickoff) return 'open'
  if (now < whistle) return 'live'
  if (now < whistle + 60 * MIN) return 'fulltime'
  return 'closed'
}

export function cornersOpen(state: MatchState) {
  return state === 'open' || state === 'live' || state === 'fulltime'
}

/** "Sun 18 Oct", in the fan's time zone. */
export function formatDay(iso: string) {
  return new Intl.DateTimeFormat('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }).format(new Date(iso))
}

/** "16:30", 24-hour, in the fan's time zone. */
export function formatTime(iso: string) {
  return new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date(iso))
}

export function cornersOpenAt(match: Match) {
  return formatTime(new Date(Date.parse(match.kickoff_at) - 60 * MIN).toISOString())
}

export const COMPETITION_LABEL: Record<Match['competition'], string> = {
  PL: 'Premier League',
  UCL: 'Champions League',
}

/** "3 Corners open · 5 seats free" */
export function cornerStatusLine(corners: CornerSummary[]) {
  if (!corners.length) return 'No Corners yet. Build the first one.'
  const free = corners.reduce((sum, c) => sum + Math.max(0, SEATS_PER_CORNER - c.seat_count), 0)
  const open = `${corners.length} ${corners.length === 1 ? 'Corner' : 'Corners'} open`
  return `${open} · ${free} ${free === 1 ? 'seat' : 'seats'} free`
}

