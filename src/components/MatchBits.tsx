import type { Match, SeatedFan } from '../lib/db.ts'
import { SEATS_PER_CORNER } from '../lib/db.ts'
import { initials } from '../lib/fan.ts'
import { COMPETITION_LABEL, cornersOpenAt, formatDay, formatTime } from '../lib/matchState.ts'
import type { MatchState } from '../lib/matchState.ts'

/** Club crest placeholder: the club code on a block. Official crests need a usage check first (ENG-3). */
export function Crest({ clubId, size = 40 }: { clubId: string; size?: number }) {
  return (
    <span
      aria-hidden="true"
      style={{ width: size, height: size }}
      className="flex shrink-0 items-center justify-center border-2 border-tarmac bg-tarmac font-display text-label text-chalk"
    >
      {clubId}
    </span>
  )
}

/** One badge per fixture (DESIGN_GUIDELINES.md section 7, Status badge). */
export function StatusBadge({ state, match }: { state: MatchState; match: Match }) {
  const block = 'label inline-flex items-center gap-1.5 px-2 py-1 font-bold'
  switch (state) {
    case 'upcoming':
      return <span className="text-small">Corners open at {cornersOpenAt(match)}</span>
    case 'open':
      return <span className={`${block} bg-cone text-tarmac`}>Corners open</span>
    case 'live':
      return (
        <span className={`${block} bg-cone text-tarmac`}>
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-tarmac motion-safe:animate-pulse" />
          Live
        </span>
      )
    case 'fulltime':
      return <span className={`${block} bg-tarmac text-chalk`}>Full time · Corners open</span>
    case 'postponed':
      return <span className={`${block} border-2 border-tarmac`}>Postponed</span>
    case 'closed':
      return <span className={`${block} border-2 border-tarmac`}>Closed</span>
  }
}

/** Label line: competition and kick-off, then the badge on the right. */
export function MatchLabel({ match, state }: { match: Match; state: MatchState }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <p className="label font-bold uppercase">
        {COMPETITION_LABEL[match.competition]} · {formatDay(match.kickoff_at)} {formatTime(match.kickoff_at)}
      </p>
      <StatusBadge state={state} match={match} />
    </div>
  )
}

export function Fixture({ match, as: Tag = 'h2' }: { match: Match; as?: 'h1' | 'h2' }) {
  return (
    <Tag className="mt-2 font-display text-card uppercase">
      {match.home_team} <span className="font-sans font-bold normal-case">v</span> {match.away_team}
    </Tag>
  )
}

/** Four seat circles, always. Taken seats first; the fan's own seat is Floodlight Blue. */
export function Seats({ fans, myId }: { fans: SeatedFan[]; myId: string }) {
  const free = Math.max(0, SEATS_PER_CORNER - fans.length)
  return (
    <div className="flex gap-1.5" aria-hidden="true">
      {fans.map((fan) => (
        <span
          key={fan.id}
          className={`flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border-2 border-tarmac text-small font-bold ${
            fan.id === myId ? 'bg-flood text-chalk' : 'bg-spray text-tarmac'
          }`}
        >
          {fan.photo_url ? (
            <img src={fan.photo_url} alt="" className="h-full w-full object-cover" />
          ) : (
            initials(fan.display_name)
          )}
        </span>
      ))}
      {Array.from({ length: free }, (_, i) => (
        <span
          key={`free-${i}`}
          className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-dashed border-tarmac text-body font-bold text-tarmac"
        >
          +
        </span>
      ))}
    </div>
  )
}
