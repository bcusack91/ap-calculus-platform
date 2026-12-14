/**
 * The phone bottom tab bar for signed-in students (Plan F):
 * Today · Learn · Practice · Compete · Me. Pure, so the routing rules are tested.
 */

export type TabId = 'today' | 'learn' | 'practice' | 'compete' | 'me'

export interface TabDef {
  id: TabId
  label: string
  href: string
  /** Path prefixes that light this tab up. */
  match: string[]
}

export const MOBILE_TABS: TabDef[] = [
  { id: 'today', label: 'Today', href: '/dashboard', match: ['/dashboard', '/assignments', '/calendar'] },
  { id: 'learn', label: 'Learn', href: '/topics', match: ['/topics', '/courses'] },
  { id: 'practice', label: 'Practice', href: '/flashcards', match: ['/flashcards', '/tools', '/review', '/notes'] },
  { id: 'compete', label: 'Compete', href: '/competitive', match: ['/competitive', '/leaderboard', '/squads'] },
  { id: 'me', label: 'Me', href: '/profile', match: ['/profile', '/progress', '/achievements', '/study-time'] },
]

const startsWithSegment = (path: string, prefix: string) => path === prefix || path.startsWith(`${prefix}/`)

/** Which tab the current path belongs to, or null. */
export function activeTab(pathname: string): TabId | null {
  for (const t of MOBILE_TABS) if (t.match.some((m) => startsWithSegment(pathname, m))) return t.id
  return null
}

/**
 * Screens where the bar would get in the way: timed tests and diagnostics,
 * lessons and video players, live matches and classes, the review session.
 */
const HIDE_PATTERNS: RegExp[] = [
  /-diagnostic(\/|$)/,
  /full-length/,
  /unit-test/,
  /practice-exam/,
  /\/interactive(\/|$)/,
  /\/video(\/|$)/,
  /^\/live\//,
  /^\/competitive\/(match|lobby|lobbies|challenge|async|team-match|join|class)/,
  /^\/flashcards\/(review|check)/,
  /^\/(auth|onboarding)(\/|$)/,
  /^\/teacher(\/|$)/,
  /^\/admin(\/|$)/,
]

export function hideTabBar(pathname: string): boolean {
  return HIDE_PATTERNS.some((re) => re.test(pathname))
}
