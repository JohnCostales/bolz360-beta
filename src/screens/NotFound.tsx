import type { ReactNode } from 'react'
import { isRouteErrorResponse, useRouteError } from 'react-router'
import { ButtonLink } from '../components/Button.tsx'
import { Logo } from '../components/Logo.tsx'

/** 404: no route matches the URL. */
export function NotFound() {
  return (
    <Wall headline="Wide of the mark.">
      That page is not here. The link may be old, or the address has a typo.
    </Wall>
  )
}

/** A screen failed to load or crashed. Plain words, no error codes. A loader's 404 shows the not-found screen. */
export function RouteError() {
  const error = useRouteError()
  if (isRouteErrorResponse(error) && error.status === 404) return <NotFound />
  return <Wall headline="That did not work.">Something went wrong on our side. Go back to the start and try again.</Wall>
}

function Wall({ headline, children }: { headline: string; children: ReactNode }) {
  return (
    <div className="on-dark flex min-h-dvh flex-col bg-tarmac text-chalk">
      <div aria-hidden="true" className="fence min-h-40 flex-1" />
      <main className="mx-auto w-full max-w-app border-t-2 border-chalk px-4 pt-8 pb-[calc(2rem+env(safe-area-inset-bottom))]">
        <Logo size={28} />
        <h1 className="mt-6 font-display text-display uppercase">{headline}</h1>
        <p className="mt-3">{children}</p>
        {/* "/" sends signed-in fans on to Matches and everyone else to Welcome. */}
        <ButtonLink variant="onColour" className="mt-8" to="/">
          Back to the start
        </ButtonLink>
      </main>
    </div>
  )
}
