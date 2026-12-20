import type { Session } from '@supabase/supabase-js'
import { redirect } from 'react-router'
import { getMainClubId } from './fan.ts'
import { supabase } from './supabase.ts'

/*
  Route guards, run as loaders before a screen renders:

    signed out                     -> /            (Welcome)
    signed in, no main club yet    -> /onboarding/club
    signed in, main club picked    -> /matches

  getSession() waits for the Supabase client to finish starting up, which
  includes reading the session out of a magic-link URL.
*/

export type FanData = { session: Session }

/** Route id of the app shell. Screens inside it read the session with useRouteLoaderData(SHELL). */
export const SHELL = 'shell'

async function currentSession(): Promise<Session | null> {
  if (!supabase) return null
  const { data } = await supabase.auth.getSession()
  return data.session
}

/** Welcome: fans who are already signed in go straight to where they belong. */
export async function welcomeLoader() {
  const session = await currentSession()
  if (!session) return null
  throw redirect(getMainClubId(session.user.id) ? '/matches' : '/onboarding/club')
}

/** Pick your club: signed-in fans without a main club only. */
export async function onboardingLoader(): Promise<FanData> {
  const session = await currentSession()
  if (!session) throw redirect('/')
  if (getMainClubId(session.user.id)) throw redirect('/matches')
  return { session }
}

/** Everything inside the app shell: signed in, with a main club. */
export async function shellLoader(): Promise<FanData> {
  const session = await currentSession()
  if (!session) throw redirect('/')
  if (!getMainClubId(session.user.id)) throw redirect('/onboarding/club')
  return { session }
}
