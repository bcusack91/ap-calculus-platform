import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { topicFlashcardBrowseHref } from '@/lib/flashcard-links'
import { loadRecaps } from '@/lib/unit-tests/recaps-server'
import type { ReviewLesson, TopicRecap } from '@/lib/unit-tests/review'

/**
 * GET /api/unit-tests/recaps?courseSlug=&topics=a,b : the recap of each topic
 * and the lessons that teach it. Public and the same for everyone. Lessons are
 * looked up live, so a retired one is left out rather than linked to a 404.
 */
export async function GET(req: NextRequest) {
  const courseSlug = (req.nextUrl.searchParams.get('courseSlug') ?? '').slice(0, 100)
  const topics = (req.nextUrl.searchParams.get('topics') ?? '').split(',').filter(Boolean).slice(0, 40)
  if (!courseSlug || !topics.length) return NextResponse.json({ error: 'courseSlug and topics are required' }, { status: 400 })

  const all = await loadRecaps(courseSlug)
  const found = topics.filter((t) => Object.hasOwn(all, t)).map((t) => [t, all[t]] as const)
  const slugs = [...new Set(found.flatMap(([, r]) => r.lessons))]
  const rows = slugs.length
    ? await prisma.topic
        .findMany({ where: { slug: { in: slugs } }, select: { slug: true, title: true, _count: { select: { flashcards: true } } } })
        .catch(() => null)
    : []
  const lessonOf = new Map<string, ReviewLesson>(
    (rows ?? []).map((t) => [t.slug, {
      title: t.title,
      href: `/topics/${t.slug}`,
      cards: t._count.flashcards,
      cardsHref: topicFlashcardBrowseHref(t.slug),
    }]),
  )
  const recaps: Record<string, Omit<TopicRecap, 'lessons'> & { lessons: ReviewLesson[] }> = {}
  for (const [t, r] of found) recaps[t] = { ...r, lessons: r.lessons.flatMap((s) => lessonOf.get(s) ?? []) }
  return NextResponse.json(
    { recaps },
    // A failed lookup must not be cached without its lessons.
    { headers: { 'Cache-Control': rows ? 'public, s-maxage=3600, stale-while-revalidate=86400' : 'no-store' } },
  )
}
