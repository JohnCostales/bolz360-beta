import { supabase } from './supabase.ts'

export type SendLinkResult = { ok: true } | { ok: false; message: string }

/**
 * Email a magic link.
 *
 * - 'signup' creates the fan if needed and records when they confirmed 18+ and
 *   accepted the house rules. The timestamps go into the auth user's metadata,
 *   which the fan could edit; move them to a server-controlled profiles table
 *   when that table exists.
 * - 'login' never creates an account.
 */
export async function sendMagicLink(email: string, mode: 'signup' | 'login'): Promise<SendLinkResult> {
  if (!supabase) {
    return {
      ok: false,
      message: 'The app is not connected to its database yet, so no link was sent. Add the Supabase keys to .env.local.',
    }
  }

  const now = new Date().toISOString()
  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: {
      emailRedirectTo: window.location.origin,
      shouldCreateUser: mode === 'signup',
      data: mode === 'signup' ? { age_confirmed_at: now, house_rules_accepted_at: now } : undefined,
    },
  })

  if (!error) return { ok: true }

  // Logging in with an unknown email: answer the same as for a known one, so
  // nobody can use this form to check whether an address has an account.
  if (mode === 'login' && (error.code === 'otp_disabled' || /signups not allowed/i.test(error.message))) {
    return { ok: true }
  }

  // Signing up while new sign-ups are switched off in Supabase (the closed beta).
  if (mode === 'signup' && (error.code === 'signup_disabled' || error.code === 'otp_disabled' || /signups not allowed/i.test(error.message))) {
    return {
      ok: false,
      message: 'Bolz 360 is invite-only for now. Already in? Go back and log in instead.',
    }
  }

  if (error.status === 429) {
    return { ok: false, message: 'Too many emails sent just now. Wait a minute, then try again.' }
  }
  if (error.code === 'validation_failed' || error.code === 'email_address_invalid') {
    return { ok: false, message: 'That email address does not look right. Check it and try again.' }
  }
  return { ok: false, message: 'We could not send the link. Check your connection and try again.' }
}

/**
 * Prototype shortcut: sign in without email, as a Supabase anonymous user.
 * Records 18+ and house rules the same way sign-up does. Shown in `npm run dev`,
 * or in a build when VITE_ALLOW_GUEST=true. Remove before opening up to the public.
 * Needs Authentication > Sign In / Providers > "Allow anonymous sign-ins" on in Supabase.
 */
export const guestAllowed = import.meta.env.DEV || import.meta.env.VITE_ALLOW_GUEST === 'true'

export async function enterAsGuest(): Promise<SendLinkResult> {
  if (!supabase) {
    return {
      ok: false,
      message: 'The app is not connected to its database yet. Add the Supabase keys to .env.local.',
    }
  }
  const now = new Date().toISOString()
  const { error } = await supabase.auth.signInAnonymously({
    options: { data: { age_confirmed_at: now, house_rules_accepted_at: now } },
  })
  if (!error) return { ok: true }
  if (error.code === 'anonymous_provider_disabled' || /anonymous sign-ins are disabled/i.test(error.message)) {
    return {
      ok: false,
      message: 'Guest sign-in is off in Supabase. Turn on "Allow anonymous sign-ins" under Authentication > Sign In / Providers.',
    }
  }
  return { ok: false, message: 'We could not sign you in. Check your connection and try again.' }
}

export async function logOut() {
  await supabase?.auth.signOut()
}
