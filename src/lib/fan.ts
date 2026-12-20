/*
  The fan's main club.

  TEMPORARY: there is no profiles table yet, so the choice is kept in this
  browser's localStorage. Sprint 1 tasks ENG-4 (profile row on sign-up) and
  ENG-5 (Pick your club) replace both functions with reads and writes of
  profiles.main_club_id. Nothing else in the app should touch localStorage for this.
*/
const key = (fanId: string) => `bolz360:main-club:${fanId}`

export function getMainClubId(fanId: string): string | null {
  try {
    return localStorage.getItem(key(fanId))
  } catch {
    return null
  }
}

export function setMainClubId(fanId: string, clubId: string) {
  try {
    localStorage.setItem(key(fanId), clubId)
  } catch {
    // Storage can be blocked (private mode). The fan is then asked again next visit.
  }
}
