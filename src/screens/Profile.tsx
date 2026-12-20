import { useRouteLoaderData } from 'react-router'
import { Button } from '../components/Button.tsx'
import { logOut } from '../lib/auth.ts'
import { SHELL } from '../lib/guards.ts'
import type { FanData } from '../lib/guards.ts'

/** Placeholder. The real Profile (name, photo, club, blocked fans) is Sprint 2 task ENG-13. */
export function Profile() {
  const { session } = useRouteLoaderData(SHELL) as FanData
  return (
    <div className="border-2 border-tarmac bg-chalk p-5">
      <h1 className="font-display text-title uppercase">Your profile</h1>
      <p className="mt-2">
        {session.user.is_anonymous ? (
          <>Signed in as a guest (prototype, no email).</>
        ) : (
          <>
            Signed in as <strong className="break-all">{session.user.email}</strong>.
          </>
        )}
      </p>
      <p className="mt-2 text-small">Name, photo and club come next. They are not built yet.</p>
      {/* Logging out fires SIGNED_OUT, and the route guards send the fan back to Welcome. */}
      <Button variant="outline" className="mt-6" onClick={() => void logOut()}>
        Log out
      </Button>
    </div>
  )
}
