import { fetchProfile } from './db.ts'
import type { Profile } from './db.ts'

/*
  The signed-in fan's profile row (ENG-4). The database creates it on sign-up,
  with the 18+ and house-rules timestamps copied out of the sign-up metadata.
  The main club lives in profiles.main_club_id (ENG-5).
*/
export async function loadProfile(fanId: string): Promise<Profile | null> {
  return fetchProfile(fanId)
}

/** Initials for a seat or avatar when the fan has no photo. */
export function initials(name: string | null | undefined, fallback = 'F') {
  const parts = (name ?? '').trim().split(/\s+/).filter(Boolean)
  if (!parts.length) return fallback
  return parts
    .slice(0, 2)
    .map((p) => p[0]!.toUpperCase())
    .join('')
}
