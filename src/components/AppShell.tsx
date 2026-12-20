import { Link, Outlet, useRouteLoaderData } from 'react-router'
import { SHELL } from '../lib/guards.ts'
import type { FanData } from '../lib/guards.ts'
import { BottomNav } from './BottomNav.tsx'
import { Header } from './Header.tsx'

/** Header, the current screen, and the bottom nav. Wraps every signed-in screen except onboarding. */
export function AppShell() {
  return (
    <div className="min-h-dvh bg-concrete">
      <Header right={<AvatarLink />} />
      <main className="mx-auto max-w-app px-4 pt-6 pb-[calc(5rem+env(safe-area-inset-bottom))]">
        <Outlet />
      </main>
      <BottomNav />
    </div>
  )
}

/** The fan's own avatar, in Floodlight Blue. Shows an initial until profiles have photos (ENG-13). */
function AvatarLink() {
  const { session } = useRouteLoaderData(SHELL) as FanData
  const initial = session.user.email?.[0]?.toUpperCase() ?? 'G'
  return (
    <Link to="/profile" aria-label="Your profile" className="-mr-1.5 flex h-11 w-11 items-center justify-center">
      <span
        aria-hidden="true"
        className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-chalk bg-flood text-small font-bold"
      >
        {initial}
      </span>
    </Link>
  )
}
