import { useLoaderData, useNavigate } from 'react-router'
import { Button } from '../components/Button.tsx'
import { Header } from '../components/Header.tsx'
import { logOut } from '../lib/auth.ts'
import { setMainClubId } from '../lib/fan.ts'
import type { FanData } from '../lib/guards.ts'

/**
 * Placeholder. The real Pick your club (the 6 launch clubs, from the database) is Sprint 1 task ENG-5.
 * "Skip for now" stores a stand-in choice in this browser so the rest of the app can be reached.
 */
export function PickClub() {
  const { session } = useLoaderData() as FanData
  const navigate = useNavigate()

  function skip() {
    setMainClubId(session.user.id, 'prototype')
    void navigate('/matches', { replace: true })
  }

  return (
    <div className="min-h-dvh bg-concrete">
      <Header />
      <main className="mx-auto max-w-app px-4 py-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))]">
        <div className="border-2 border-tarmac bg-chalk p-5">
          <h1 className="font-display text-title uppercase">Pick your club</h1>
          <p className="mt-2">The six launch clubs go here. This screen is not built yet.</p>
          <Button className="mt-6" onClick={skip}>
            Skip for now
          </Button>
          <Button variant="outline" className="mt-3" onClick={() => void logOut()}>
            Log out
          </Button>
        </div>
      </main>
    </div>
  )
}
