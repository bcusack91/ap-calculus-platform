import { BRAND_GRADIENT, COMPETITIVE_GRADIENT, courseCardTheme } from '@/lib/og/course-theme'
import { renderShareCard } from '@/lib/og/share-card'
import { shareCardCopy } from '@/lib/share/core'
import { readShareToken } from '@/lib/share/token'

// Render at request time (not prerendered at build): next/og fetches emoji
// glyphs from a CDN, and that build-time fetch can ETIMEDOUT and fail the deploy.
// Fonts ship via next.config outputFileTracingIncludes ('/**/opengraph-image').
export const dynamic = 'force-dynamic'

export const runtime = 'nodejs'
export const alt = 'A Study Mondo result'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

/** The personal result card (plan E2). Names: the sharer's public name only, none under 13. */
export default async function Image({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params
  const payload = readShareToken(token)
  if (!payload) {
    return renderShareCard({
      title: 'Study Mondo',
      tagline: 'Lessons, practice tests and head-to-head quizzes',
      chips: ['Without an account', 'Tap to play'],
      icon: '🎓',
      gradient: BRAND_GRADIENT,
    })
  }
  const copy = shareCardCopy(payload)
  const theme = payload.c ? courseCardTheme(payload.c) : null
  const gradient = theme?.key ? theme.gradient : payload.k === 'match' || payload.k === 'rank-up' ? COMPETITIVE_GRADIENT : BRAND_GRADIENT
  return renderShareCard({
    eyebrow: copy.eyebrow,
    title: copy.title,
    tagline: copy.tagline,
    chips: copy.chips,
    icon: copy.icon,
    gradient,
    stat: copy.stat,
  })
}
