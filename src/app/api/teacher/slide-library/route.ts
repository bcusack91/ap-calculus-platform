import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { courseCategoryLayout, coursesIn, excludedTopicsOf } from '@/lib/course-includes'
import { groupByLayout, visibleTopics } from '@/lib/course-hub-sections'
import { requireTeacher } from '@/lib/teacher-auth'
import { deckFolderPath, type FolderDeck } from '@/lib/slide-deck-folders'

/**
 * GET /api/teacher/slide-library — the pre-generated slide deck catalog.
 *   (no params)        → courses that have decks, with counts
 *   ?course=<slug>     → that course's decks grouped by curriculum category,
 *                        and the same decks flat with their folder paths
 *                        (`decks`; SAT section → domain → track, and so on)
 *   ?topic=<slug>      → one full deck (slides included — teacher-only route,
 *                        so poll answer keys are fine here)
 */
export async function GET(req: NextRequest) {
  const result = await requireTeacher()
  if ('error' in result && result.error) return result.error

  const topicSlug = req.nextUrl.searchParams.get('topic')
  if (topicSlug) {
    const deck = await prisma.topicSlideDeck.findUnique({ where: { topicSlug } })
    if (!deck) return NextResponse.json({ error: 'No deck for this topic yet' }, { status: 404 })
    return NextResponse.json({ deck }, { headers: { 'Cache-Control': 'private, no-store' } })
  }

  const courseSlug = req.nextUrl.searchParams.get('course')
  if (courseSlug) {
    // A course's catalog includes the courses it contains: a BC class sees the
    // AB decks too, filed under the CED unit that teaches them
    // (src/lib/course-includes.ts). Legacy and retired rows never show.
    const courses = coursesIn(courseSlug)
    const [course, included, decks] = await Promise.all([
      prisma.course.findUnique({ where: { slug: courseSlug }, select: { name: true } }),
      prisma.category.findMany({
        where: { course: { slug: { in: courses } } },
        orderBy: { order: 'asc' },
        select: { name: true, slug: true, course: { select: { slug: true } }, topics: { orderBy: { order: 'asc' }, select: { slug: true, title: true } } },
      }),
      prisma.topicSlideDeck.findMany({
        where: { courseSlug: { in: courses } },
        select: { topicSlug: true, slideCount: true, pollCount: true, generatedAt: true },
      }),
    ])
    if (!course) return NextResponse.json({ error: 'Course not found' }, { status: 404 })
    const deckBySlug = new Map(decks.map(d => [d.topicSlug, d]))
    const excluded = excludedTopicsOf(courseSlug)
    const withDeck = (t: { slug: string }) => deckBySlug.has(t.slug) && !excluded.includes(t.slug)
    const layout = courseCategoryLayout(courseSlug)
    const groups: { slug: string; name: string; topics: { slug: string; title: string }[] }[] = layout
      ? groupByLayout(
          layout,
          included.flatMap(c => c.topics.filter(withDeck).map(t => ({ ...t, categorySlug: c.slug }))),
          t => t.categorySlug,
        ).map(({ section, rows }) => ({ slug: '', name: section.name, topics: rows }))
      : included
          .filter(c => c.course.slug === courseSlug)
          .map(c => ({ slug: c.slug, name: c.name, topics: visibleTopics(c.topics).filter(withDeck) }))
    const categories = groups
      .map(c => ({
        slug: c.slug,
        name: c.name,
        topics: c.topics.map(t => ({ slug: t.slug, title: t.title, ...deckBySlug.get(t.slug)! })),
      }))
      .filter(c => c.topics.length > 0)
    // The same decks, flat, each with its folder path (src/lib/slide-deck-folders.ts).
    const folderDecks: FolderDeck[] = categories.flatMap(c => c.topics.map(t => ({
      slug: t.slug,
      title: t.title,
      slideCount: t.slideCount,
      pollCount: t.pollCount,
      path: deckFolderPath(courseSlug, c.slug, c.name, t.slug),
    })))
    return NextResponse.json({
      courseName: course.name,
      categories: categories.map(({ name, topics }) => ({ name, topics })),
      decks: folderDecks,
    }, { headers: { 'Cache-Control': 'private, no-store' } })
  }

  const grouped = await prisma.topicSlideDeck.groupBy({ by: ['courseSlug'], _count: { _all: true } })
  const courses = await prisma.course.findMany({
    where: { slug: { in: grouped.map(g => g.courseSlug) } },
    select: { slug: true, name: true },
  })
  const nameBySlug = new Map(courses.map(c => [c.slug, c.name]))
  return NextResponse.json({
    courses: grouped
      .map(g => ({
        slug: g.courseSlug,
        name: nameBySlug.get(g.courseSlug) ?? g.courseSlug,
        // Included courses' decks are part of this course's catalog (BC lists AB's).
        deckCount: coursesIn(g.courseSlug).reduce((n, c) => n + (grouped.find(x => x.courseSlug === c)?._count._all ?? 0), 0),
      }))
      .sort((a, b) => a.name.localeCompare(b.name)),
  }, { headers: { 'Cache-Control': 'private, no-store' } })
}
