import { prisma } from '@/lib/prisma'
import { BRAND_GRADIENT, courseCardTheme } from '@/lib/og/course-theme'
import { renderShareCard } from '@/lib/og/share-card'
import { battlePhase } from '@/lib/battles/logic'
import { courseName } from '@/lib/battles/server'

// Render at request time: next/og fetches emoji glyphs from a CDN, and a
// build-time fetch can fail the deploy (see src/lib/og/share-card.tsx).
// Fonts ship via next.config outputFileTracingIncludes '/**/opengraph-image'.
export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'
export const alt = 'A class battle on Study Mondo'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

/**
 * Share card for a class battle: class labels and class scores only (never a
 * student name). Before the battle ends it shows the matchup without scores.
 */
export default async function Image({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const battle = await prisma.classBattle.findUnique({
    where: { id },
    select: {
      status: true, opensAt: true, closesAt: true, courseSlug: true, questionCount: true,
      sides: { orderBy: { position: 'asc' }, select: { label: true, finalScore: true } },
    },
  })
  const theme = battle ? courseCardTheme(battle.courseSlug) : null
  const gradient = theme?.key ? theme.gradient : BRAND_GRADIENT
  if (!battle || battle.status !== 'ACCEPTED' || battle.sides.length !== 2) {
    return renderShareCard({ eyebrow: 'Class battle', title: 'Class vs class', tagline: 'Two classes, one question set', icon: '⚔️', gradient: BRAND_GRADIENT })
  }
  const [a, b] = battle.sides
  const closed = battlePhase(battle) === 'closed' && a.finalScore != null && b.finalScore != null
  const course = courseName(battle.courseSlug)
  if (!closed) {
    return renderShareCard({
      eyebrow: `⚔️ Class battle · ${course}`,
      title: `${a.label} vs ${b.label}`,
      tagline: `${battle.questionCount} questions, fair for any class size`,
      chips: ['Best score counts', 'Everyone plays'],
      icon: theme?.icon ?? '⚔️',
      gradient,
    })
  }
  const aWins = a.finalScore! > b.finalScore! + 0.04
  const bWins = b.finalScore! > a.finalScore! + 0.04
  const winner = aWins ? a : bWins ? b : null
  const loser = winner === a ? b : a
  return renderShareCard({
    eyebrow: `🏆 Class battle · ${course}`,
    title: winner ? `${winner.label} wins` : `${a.label} and ${b.label} tie`,
    tagline: `${a.label} ${a.finalScore!.toFixed(1)} · ${b.label} ${b.finalScore!.toFixed(1)}`,
    chips: [`${battle.questionCount} questions`, 'Fair for any class size'],
    gradient,
    stat: winner
      ? { value: `${winner.finalScore!.toFixed(1)}`, label: `vs ${loser.finalScore!.toFixed(1)}` }
      : { value: a.finalScore!.toFixed(1), label: 'each' },
  })
}
