import { Link, useLoaderData, useRouteLoaderData } from 'react-router'
import { ButtonLink } from '../components/Button.tsx'
import { Fixture, MatchLabel } from '../components/MatchBits.tsx'
import type { MatchesData } from '../lib/loaders.ts'
import { SHELL } from '../lib/guards.ts'
import type { FanData } from '../lib/guards.ts'
import { cornerStatusLine, cornersOpen, matchState } from '../lib/matchState.ts'

/**
 * Matches (home), ENG-6. A dated list of collapsed match cards. The next match with
 * open Corners comes first and expanded; otherwise the list leads with the next kick-off.
 */
export function Matches() {
  const { matches, corners, loadedAt } = useLoaderData() as MatchesData & { loadedAt: number }
  const { profile } = useRouteLoaderData(SHELL) as FanData
  const now = loadedAt

  const withState = matches
    .map((match) => ({ match, state: matchState(match, now) }))
    .filter(({ state }) => state !== 'closed')
  const featuredIndex = Math.max(
    0,
    withState.findIndex(({ state }) => cornersOpen(state)),
  )
  const ordered = withState.length
    ? [withState[featuredIndex]!, ...withState.filter((_, i) => i !== featuredIndex)]
    : []

  return (
    <>
      <h1 className="font-display text-title uppercase">Your matches</h1>

      {!ordered.length && (
        <div className="mt-4 border-2 border-tarmac bg-chalk p-5">
          <p className="font-display text-card uppercase">No fixtures coming up.</p>
          <p className="mt-2">
            Nothing on for {profile?.main_club_id} or the clubs you follow yet. New fixtures show up here as soon as
            they are added.
          </p>
        </div>
      )}

      <ul className="mt-4 flex flex-col gap-4">
        {ordered.map(({ match, state }, i) => {
          const matchCorners = corners.filter((c) => c.match_id === match.id)
          const featured = i === 0 && cornersOpen(state)
          return (
            <li key={match.id} className="border-2 border-tarmac bg-chalk p-4">
              <MatchLabel match={match} state={state} />
              <Link to={`/matches/${match.id}`} className="block hover:underline">
                <Fixture match={match} />
              </Link>
              {match.tv_service && <p className="mt-1 text-small">On {match.tv_service}</p>}
              <p className="mt-2 text-small">
                {cornersOpen(state) || matchCorners.length ? cornerStatusLine(matchCorners) : 'Corners open 60 minutes before kick-off.'}
              </p>
              {featured && (
                <ButtonLink className="mt-4" to={`/matches/${match.id}`}>
                  Find a corner
                </ButtonLink>
              )}
            </li>
          )
        })}
      </ul>
    </>
  )
}
