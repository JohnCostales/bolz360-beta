import { useEffect } from 'react'
import { RouterProvider } from 'react-router'
import { supabase } from './lib/supabase.ts'
import { router } from './router.tsx'

export default function App() {
  useEffect(() => {
    if (!supabase) return
    // Signing in or out re-runs the route guards, which send the fan to the right screen.
    const { data } = supabase.auth.onAuthStateChange((event) => {
      if (event !== 'SIGNED_IN' && event !== 'SIGNED_OUT') return
      // Deferred: Supabase holds its auth lock while this callback runs, and the guards call getSession().
      setTimeout(() => void router.revalidate(), 0)
    })
    return () => data.subscription.unsubscribe()
  }, [])

  return <RouterProvider router={router} />
}
