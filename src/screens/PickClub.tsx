import { useEffect, useState } from 'react'
import { useLoaderData, useNavigate } from 'react-router'
import { Button } from '../components/Button.tsx'
import { Header } from '../components/Header.tsx'
import { Crest } from '../components/MatchBits.tsx'
import { logOut } from '../lib/auth.ts'
import { fetchLaunchClubs, saveMainClub } from '../lib/db.ts'
import type { Club } from '../lib/db.ts'
import type { FanData } from '../lib/guards.ts'

/**
 * Pick your club (ENG-5). Six equal tiles in a 2 × 3 grid: one tap picks the main club,
 * then optional follows of the other launch clubs. No search, no scrolling.
 */
export function PickClub() {
  const { session } = useLoaderData() as FanData
  const navigate = useNavigate()
  const [clubs, setClubs] = useState<Club[] | null>(null)
  const [main, setMain] = useState<string | null>(null)
  const [follows, setFollows] = useState<string[]>([])
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchLaunchClubs()
      .then(setClubs)
      .catch(() => setError('We could not load the clubs. Check your connection and reload.'))
  }, [])

  function toggleFollow(id: string) {
    setFollows((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]))
  }

  async function save() {
    if (!main) return
    setSaving(true)
    setError(null)
    try {
      await saveMainClub(session.user.id, main, follows)
      await navigate('/matches', { replace: true })
    } catch {
      setError('We could not save your club. Check your connection and try again.')
      setSaving(false)
    }
  }

  const mainClub = clubs?.find((c) => c.id === main)

  return (
    <div className="min-h-dvh bg-concrete">
      <Header />
      <main className="mx-auto max-w-app px-4 py-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))]">
        <h1 className="font-display text-title uppercase">{main ? 'Follow others?' : 'Pick your club'}</h1>
        <p className="mt-2">
          {main
            ? `${mainClub?.name} is your club. Follow any others to see their matches too. You can skip this.`
            : 'Your club comes first on every screen. You can follow others next.'}
        </p>

        {error && (
          <p role="alert" className="mt-4 border-2 border-tarmac bg-chalk p-3 text-small">
            {error}
          </p>
        )}

        {!clubs && !error && <p className="mt-6 text-small">Loading clubs…</p>}

        {clubs && (
          <div className="mt-6 grid grid-cols-2 gap-3">
            {clubs.map((club) => {
              const isMain = club.id === main
              const isFollowed = follows.includes(club.id)
              const pressed = main ? isMain || isFollowed : false
              return (
                <button
                  key={club.id}
                  type="button"
                  disabled={saving || (main !== null && isMain)}
                  aria-pressed={main ? pressed : undefined}
                  onClick={() => (main ? toggleFollow(club.id) : setMain(club.id))}
                  className={`flex min-h-28 flex-col items-start justify-between gap-3 border-2 border-tarmac p-3 text-left transition-transform duration-100 active:translate-x-0.5 active:translate-y-0.5 motion-reduce:transition-none ${
                    isMain ? 'bg-flood text-chalk' : isFollowed ? 'bg-tarmac text-chalk' : 'bg-chalk text-tarmac'
                  }`}
                >
                  <Crest clubId={club.id} />
                  <span className="font-display text-body uppercase">{club.short_name}</span>
                  {main && (
                    <span className="label font-bold uppercase">
                      {isMain ? 'Your club' : isFollowed ? 'Following' : 'Follow'}
                    </span>
                  )}
                </button>
              )
            })}
          </div>
        )}

        {main && (
          <>
            <Button className="mt-6" disabled={saving} onClick={() => void save()}>
              {saving ? 'Saving…' : follows.length ? 'Done' : 'Skip and continue'}
            </Button>
            <Button
              variant="outline"
              className="mt-3"
              disabled={saving}
              onClick={() => {
                setMain(null)
                setFollows([])
              }}
            >
              Change club
            </Button>
          </>
        )}

        {!main && (
          <Button variant="outline" className="mt-6" onClick={() => void logOut()}>
            Log out
          </Button>
        )}
      </main>
    </div>
  )
}
