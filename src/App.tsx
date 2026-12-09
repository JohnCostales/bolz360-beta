import type { Session } from '@supabase/supabase-js'
import { useEffect, useState } from 'react'
import { Loading } from './components/Logo.tsx'
import { supabase } from './lib/supabase.ts'
import { SignedIn } from './screens/SignedIn.tsx'
import { Welcome } from './screens/Welcome.tsx'

export default function App() {
  // undefined = still checking, null = signed out
  const [session, setSession] = useState<Session | null | undefined>(supabase ? undefined : null)

  useEffect(() => {
    if (!supabase) return
    // Fires once straight away with the stored session (or the one from a magic link), then on every change.
    const { data } = supabase.auth.onAuthStateChange((_event, next) => setSession(next))
    return () => data.subscription.unsubscribe()
  }, [])

  if (session === undefined) return <Loading />
  if (session === null) return <Welcome />
  return <SignedIn session={session} />
}
