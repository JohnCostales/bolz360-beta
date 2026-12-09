import type { Session } from '@supabase/supabase-js'
import { Button } from '../components/Button.tsx'
import { Header } from '../components/Header.tsx'
import { logOut } from '../lib/auth.ts'

/** Placeholder shown after sign-in until Pick your club and Matches are built. */
export function SignedIn({ session }: { session: Session }) {
  return (
    <div className="min-h-dvh bg-concrete">
      <Header />
      <main className="mx-auto max-w-app px-4 py-6">
        <div className="border-2 border-tarmac bg-chalk p-5">
          <h1 className="font-display text-title uppercase">You are in</h1>
          <p className="mt-2">
            {session.user.is_anonymous ? (
              <>Signed in as a guest (prototype, no email).</>
            ) : (
              <>
                Signed in as <strong className="break-all">{session.user.email}</strong>.
              </>
            )}
          </p>
          <p className="mt-2 text-small">Pick your club comes next. It is not built yet.</p>
          <Button variant="outline" className="mt-6" onClick={() => void logOut()}>
            Log out
          </Button>
        </div>
      </main>
    </div>
  )
}
