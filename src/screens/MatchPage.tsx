import { useEffect, useState } from 'react'
import { useLoaderData, useRevalidator, useRouteLoaderData } from 'react-router'
import { Button, ButtonLink } from '../components/Button.tsx'
import { Fixture, MatchLabel, Seats } from '../components/MatchBits.tsx'
import {
  SEATS_PER_CORNER,
  buildCorner,
  confirmConsent,
  cornerErrorMessage,
  isConsentError,
  leaveCorner,
  pullUp,
} from '../lib/db.ts'
import type { CornerSummary } from '../lib/db.ts'
import { HOUSE_RULES } from '../lib/houseRules.ts'
import type { MatchData } from '../lib/loaders.ts'
import { SHELL } from '../lib/guards.ts'
import type { FanData } from '../lib/guards.ts'
import { cornerStatusLine, cornersOpen, cornersOpenAt, matchState } from '../lib/matchState.ts'

const REFRESH_MS = 10_000

/**
 * Match page (ENG-7) with Build your corner and Pull up (ENG-8: data flow only).
 * The live video Corner (Daily Prebuilt) is Sprint 2, ENG-10. Until then, sitting in
 * a Corner shows who else is there and lets you leave.
 */
export function MatchPage() {
  const { match, corners, loadedAt, stale } = useLoaderData() as MatchData
  const { session } = useRouteLoaderData(SHELL) as FanData
  const revalidator = useRevalidator()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  // Set when a seat was refused for missing consent: the action to retry once the fan confirms.
  const [needsConsent, setNeedsConsent] = useState<(() => Promise<unknown>) | null>(null)
  const myId = session.user.id

  // Seats change as other fans pull up and leave. Poll until Realtime is wired in.
  useEffect(() => {
    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible') void revalidator.revalidate()
    }, REFRESH_MS)
    return () => window.clearInterval(timer)
  }, [revalidator])

  const state = matchState(match, loadedAt)
  const open = cornersOpen(state)
  const myCorner = corners.find((c) => c.fans.some((f) => f.id === myId))
  const others = corners.filter((c) => c !== myCorner)
  const withSeats = others.filter((c) => c.seat_count < SEATS_PER_CORNER)
  const full = others.filter((c) => c.seat_count >= SEATS_PER_CORNER)

  async function act(fn: () => Promise<unknown>) {
    setBusy(true)
    setError(null)
    try {
      await fn()
      setNeedsConsent(null)
    } catch (e) {
      if (isConsentError(e)) setNeedsConsent(() => fn)
      else setError(cornerErrorMessage(e))
    }
    await revalidator.revalidate()
    setBusy(false)
  }

  /** Records consent on the server, then takes the seat the fan asked for. */
  function acceptAndRetry(retry: () => Promise<unknown>) {
    return act(async () => {
      await confirmConsent()
      await retry()
    })
  }

  const number = (c: CornerSummary) => corners.indexOf(c) + 1

  return (
    <>
      <section className="border-2 border-tarmac bg-chalk p-4">
        <MatchLabel match={match} state={state} />
        <Fixture match={match} as="h1" />
        {match.tv_service && <p className="mt-1 text-small">On {match.tv_service}</p>}
        <p className="mt-2 text-small">{cornerStatusLine(corners)}</p>
      </section>

      {stale && (
        <p role="status" className="mt-4 border-2 border-tarmac bg-chalk p-3 text-small">
          We could not refresh this page. Check your connection. You are seeing the last update.
        </p>
      )}

      {error && (
        <p role="alert" className="mt-4 border-2 border-tarmac bg-chalk p-3 text-small">
          {error}
        </p>
      )}

      {needsConsent && (
        <section role="alert" className="mt-4 border-2 border-tarmac bg-chalk p-4">
          <h2 className="font-display text-card uppercase">Before you take a seat</h2>
          <p className="mt-2">Bolz 360 is for adults only, and every Corner follows the house rules.</p>
          <ul className="mt-3 border-t-2 border-tarmac">
            {HOUSE_RULES.map((rule) => (
              <li key={rule.title} className="border-b-2 border-tarmac py-2">
                <p className="font-bold">{rule.title}</p>
                <p className="text-small">{rule.detail}</p>
              </li>
            ))}
          </ul>
          <Button className="mt-4" disabled={busy} onClick={() => void acceptAndRetry(needsConsent)}>
            I am 18 or over and I accept
          </Button>
          <Button variant="outline" className="mt-3" disabled={busy} onClick={() => setNeedsConsent(null)}>
            Not now
          </Button>
        </section>
      )}

      {myCorner && (
        <section className="mt-4 border-2 border-tarmac bg-tarmac p-4 text-chalk on-dark">
          <p className="label font-bold uppercase text-spray">You're in</p>
          <h2 className="mt-1 font-display text-card uppercase">Corner {number(myCorner)}</h2>
          <div className="mt-3 rounded-none bg-chalk p-2">
            <Seats fans={myCorner.fans} myId={myId} />
          </div>
          <p className="mt-3 text-small">
            {SEATS_PER_CORNER - myCorner.seat_count === 0
              ? 'Corner full.'
              : `${SEATS_PER_CORNER - myCorner.seat_count} ${SEATS_PER_CORNER - myCorner.seat_count === 1 ? 'seat' : 'seats'} free.`}{' '}
            Video and voice are coming next. For now you can see who has pulled up.
          </p>
          <Button variant="onColour" className="mt-4" disabled={busy} onClick={() => void act(() => leaveCorner(myCorner.id))}>
            Leave
          </Button>
        </section>
      )}

      <section className="mt-4">
        <h2 className="label font-bold uppercase">Corners</h2>
        {!open && !others.length && (
          <p className="mt-2 border-2 border-tarmac bg-chalk p-4">
            {state === 'upcoming'
              ? `Corners open at ${cornersOpenAt(match)}, 60 minutes before kick-off.`
              : state === 'postponed'
                ? 'This match is postponed.'
                : 'Corners for this match have closed.'}
          </p>
        )}
        {open && !others.length && !myCorner && (
          <p className="mt-2 border-2 border-tarmac bg-chalk p-4">No Corners yet. Build the first one.</p>
        )}
        <ul className="mt-2 flex flex-col border-2 border-tarmac bg-chalk empty:hidden">
          {[...withSeats, ...full].map((corner) => {
            const free = SEATS_PER_CORNER - corner.seat_count
            return (
              <li key={corner.id} className="flex items-center gap-3 border-tarmac p-3 not-last:border-b-2">
                <div className="min-w-0 flex-1">
                  <p className="font-bold">Corner {number(corner)}</p>
                  <p className="text-small">{free > 0 ? `${free} ${free === 1 ? 'seat' : 'seats'} free · pull up` : 'Full'}</p>
                  <div className="mt-2">
                    <Seats fans={corner.fans} myId={myId} />
                  </div>
                </div>
                {free > 0 && (
                  <Button
                    variant="solid"
                    className="w-auto! px-5"
                    disabled={busy || !open}
                    onClick={() => void act(() => pullUp(corner.id))}
                    aria-label={`Pull up in Corner ${number(corner)}`}
                  >
                    Join
                  </Button>
                )}
              </li>
            )
          })}
        </ul>
      </section>

      {open && !myCorner && (
        <Button className="mt-6" disabled={busy} onClick={() => void act(() => buildCorner(match.id))}>
          Build your corner
        </Button>
      )}
      <ButtonLink variant="outline" className="mt-3" to="/matches">
        Back to matches
      </ButtonLink>
    </>
  )
}
