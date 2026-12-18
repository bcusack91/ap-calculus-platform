import Link from 'next/link'
import { prisma } from '@/lib/prisma'
import { fixedLayoutHubSections, visibleTopics } from '@/lib/course-hub-sections'
import { coursesIn } from '@/lib/course-includes'
import { courseLanding } from '@/lib/course-landing'

/**
 * Every lesson in a course, section by section, each with a direct link
 * (server component). This is a landing page's one "what the course covers"
 * block: it replaced the hand-written "What's Covered" panels in Dec 2026.
 *
 * Why it matters for search: the landing pages earn nearly all of the site's
 * non-brand clicks, yet none of them used to link to a single lesson, and
 * about 1,500 lesson URLs had never been crawled.
 *
 * The list is exactly what /courses/<slug> shows: the same fixed layouts, with
 * legacy and retired topics left out. A database hiccup renders nothing and
 * leaves the rest of the page standing.
 *
 * Pages that render this read the database, so each carries
 * `export const revalidate = 3600`.
 */

interface Section {
  id: string
  name: string
  slug: string | null
  topics: { slug: string; title: string }[]
}

async function lessonSections(dbSlug: string): Promise<Section[]> {
  try {
    const fixed = await fixedLayoutHubSections(dbSlug)
    if (fixed) return fixed.filter((s) => s.topics.length > 0)
    const categories = await prisma.category.findMany({
      where: { course: { slug: { in: coursesIn(dbSlug) } } },
      orderBy: { order: 'asc' },
      select: {
        id: true,
        name: true,
        slug: true,
        topics: {
          where: { parentTopicId: null },
          orderBy: { order: 'asc' },
          select: { slug: true, title: true },
        },
      },
    })
    return categories
      .map((c) => ({ id: c.id, name: c.name, slug: c.slug, topics: visibleTopics(c.topics) }))
      .filter((c) => c.topics.length > 0)
  } catch {
    return []
  }
}

function lessonLinks(s: Section) {
  return (
    <ul className="mt-2 space-y-1 text-sm">
      {s.topics.map((t) => (
        <li key={t.slug}>
          <Link href={`/topics/${t.slug}`} className="text-gray-700 hover:text-accent hover:underline dark:text-gray-300">
            {t.title}
          </Link>
        </li>
      ))}
    </ul>
  )
}

/** Above this many lessons the sections start collapsed. */
const LONG_COURSE = 60

export default async function CourseLessonList({ course }: { course: string }) {
  const c = courseLanding(course)
  if (!c) return null
  const sections = await lessonSections(c.dbSlug)
  if (sections.length === 0) return null
  const lessonCount = sections.reduce((n, s) => n + s.topics.length, 0)
  const long = lessonCount > LONG_COURSE
  const also = c.short && c.short !== c.name ? ` (${c.short})` : ''

  return (
    <section className="container pb-12" aria-labelledby="course-lessons-heading">
      <div className="mx-auto max-w-5xl rounded-2xl border border-gray-200 bg-white p-5 sm:p-8 dark:border-gray-700 dark:bg-gray-800">
        <h2 id="course-lessons-heading" className="text-2xl font-bold text-gray-900 dark:text-white">
          {c.name} study guide: all {lessonCount} lessons
        </h2>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          Every {c.name}
          {also} lesson has worked examples and practice problems, and ends with an exit quiz.{' '}
          <Link href={`/courses/${c.dbSlug}`} className="font-medium text-accent hover:underline">
            See your progress through the lessons
          </Link>
          .
        </p>
        {long ? (
          // A long course (the SAT and ACT list three tracks) opens as section
          // names only, so the page is not a wall of 100 links. The links are
          // still in the page for search engines.
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {sections.map((s) => (
              <details key={s.id} className="group rounded-xl border border-gray-200 px-4 py-3 dark:border-gray-700">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-semibold text-gray-900 dark:text-white">
                  <span>
                    {s.name}{' '}
                    <span className="font-normal text-gray-600 dark:text-gray-400">({s.topics.length})</span>
                  </span>
                  <span aria-hidden className="text-gray-500 transition group-open:rotate-45">+</span>
                </summary>
                {lessonLinks(s)}
              </details>
            ))}
          </div>
        ) : (
          <div className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {sections.map((s) => (
              <div key={s.id}>
                <h3 className="text-base font-semibold text-gray-900 dark:text-white">
                  {s.slug ? (
                    <Link href={`/categories/${s.slug}`} className="hover:text-accent">
                      {s.name}
                    </Link>
                  ) : (
                    s.name
                  )}
                </h3>
                {lessonLinks(s)}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
