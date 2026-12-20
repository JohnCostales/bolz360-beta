import type { Session } from '@supabase/supabase-js'
import { redirect } from 'react-router'
import type { Profile } from './db.ts'
import { loadProfile } from './fan.ts'
import { supabase } from './supabase.ts'

/*
  Route guards, run as loaders before a screen renders:

    signed out                     -> /            (Welcome)
    signed in, no main club yet    -> /onboarding/club
    signed in, main club picked    -> /matches

  getSession() waits for the Supabase client to finish starting up, which
  includes reading the session out of a magic-link URL.
*/

export type FanData = { session: Session; profile: Profile | null }

/** Route id of the app shell. Screens inside it read the session with useRouteLoaderData(SHELL). */
export const SHELL = 'shell'

/** The last profile that loaded, so a failed background refresh does not throw the fan out of a screen. */
let lastProfile: { fanId: string; profile: Profile | null } | null = null

/** Lookup in flight. Parent and child loaders run together, so they share one instead of each asking again. */
let pending: Promise<FanData | null> | null = null

function currentFan(): Promise<FanData | null> {
  pending ??= lookUpFan().finally(() => {
    pending = null
  })
  return pending
}

async function lookUpFan(): Promise<FanData | null> {
  if (!supabase) return null
  const { data } = await supabase.auth.getSession()
  if (!data.session) {
    lastProfile = null
    return null
  }
  const fanId = data.session.user.id
  try {
    lastProfile = { fanId, profile: await loadProfile(fanId) }
  } catch (error) {
    // First load, or a different fan: nothing safe to fall back on.
    if (lastProfile?.fanId !== fanId) throw error
  }
  return { session: data.session, profile: lastProfile.profile }
}

/** Welcome: fans who are already signed in go straight to where they belong. */
export async function welcomeLoader() {
  const fan = await currentFan()
  if (!fan) return null
  throw redirect(fan.profile?.main_club_id ? '/matches' : '/onboarding/club')
}

/** Pick your club: signed-in fans without a main club only. */
export async function onboardingLoader(): Promise<FanData> {
  const fan = await currentFan()
  if (!fan) throw redirect('/')
  if (fan.profile?.main_club_id) throw redirect('/matches')
  return fan
}

/** Everything inside the app shell: signed in, with a main club. */
export async function shellLoader(): Promise<FanData> {
  const fan = await currentFan()
  if (!fan) throw redirect('/')
  if (!fan.profile?.main_club_id) throw redirect('/onboarding/club')
  return fan
}
