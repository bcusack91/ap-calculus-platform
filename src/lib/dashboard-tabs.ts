/**
 * The dashboard used to have four tabs (?tab=overview|progress|practice|extras).
 * Plan F moved their contents to /progress and /tools; old links and
 * bookmarks redirect here. Returns null when the URL needs no redirect.
 */
export function legacyDashboardTabHref(tab: string | null | undefined): string | null {
  switch (tab) {
    case 'progress':
      return '/progress'
    case 'practice':
      return '/tools'
    case 'extras':
      return '/tools'
    default:
      return null
  }
}
