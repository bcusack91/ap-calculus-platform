import Link from 'next/link'
import { prisma } from '@/lib/prisma'
import { breadcrumbJsonLd, faqJsonLd } from '@/lib/jsonld'
import { fixedLayoutHubSections, visibleTopics } from '@/lib/course-hub-sections'
import { coursesIn } from '@/lib/course-includes'
import { courseLandingIntros } from '@/data/course-landing-intros'
import {
  courseLanding,
  landingBreadcrumbs,
  landingFaqs,
  landingResources,
  landingResourcesHeading,
  relatedLandings,
} from '@/lib/course-landing'

/**
 * The search-facing body of a course landing page (server component).
 *
 * The landing pages earn nearly all of the site's non-brand search clicks, yet
 * until Dec 2026 none of them linked to a single lesson: Google had to go
 * through /courses/<slug> to find the lessons, and about 1,500 lesson URLs had
 * never been crawled. This lists every lesson, section by section, with a direct link, names
 * the course's practice tools the way students search for them, answers the
 * common questions (with FAQPage data) and links the closest courses.
 *
 * The lesson list is exactly what /courses/<slug> shows: the same fixed
 * layouts, with legacy and retired topics left out. A database hiccup drops
 * the lesson list and keeps the rest of the page.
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

const h2 = 'text-2xl font-bold text-gray-900 dark:text-white'
const card = 'rounded-2xl border border-gray-200 bg-white p-5 sm:p-8 dark:border-gray-700 dark:bg-gray-800'
const link = 'font-medium text-accent hover:underline'

export default async function CourseLandingGuide({ course }: { course: string }) {
  const c = courseLanding(course)
  if (!c) return null

  const sections = await lessonSections(c.dbSlug)
  const lessonCount = sections.reduce((n, s) => n + s.topics.length, 0)
  const resources = landingResources(c)
  const faqs = landingFaqs(c, { lessonCount, unitNames: sections.map((s) => s.name) })
  const related = relatedLandings(c)
  const intro = courseLandingIntros[c.key]
  const also = c.short && c.short !== c.name ? ` (${c.short})` : ''

  return (
    <section className="container pb-16" aria-labelledby="course-guide-heading">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(faqs)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd(landingBreadcrumbs(c))) }}
      />
      <div className="mx-auto max-w-5xl space-y-8">
        {sections.length > 0 && (
          <div className={card}>
            <h2 id="course-guide-heading" className={h2}>
              {c.name} study guide: all {lessonCount} lessons
            </h2>
            <p className="mt-2 text-gray-600 dark:text-gray-400">
              {c.name}
              {also} has {lessonCount} lessons here in {sections.length === 1 ? 'one section' : `${sections.length} sections`}.
              Each lesson has worked examples and practice problems, and ends with an exit quiz.{' '}
              <Link href={`/courses/${c.dbSlug}`} className={link}>
                See your progress through the {c.name} lessons
              </Link>
              .
            </p>
            <div className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2">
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
                  <ul className="mt-2 space-y-1 text-sm">
                    {s.topics.map((t) => (
                      <li key={t.slug}>
                        <Link href={`/topics/${t.slug}`} className="text-gray-700 hover:text-accent hover:underline dark:text-gray-300">
                          {t.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}

        {resources.length > 0 && (
          <div className={card}>
            <h2 id={sections.length > 0 ? undefined : 'course-guide-heading'} className={h2}>
              {landingResourcesHeading(c)}
            </h2>
            <ul className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {resources.map((r) => (
                <li key={r.label}>
                  <Link href={r.href} className={link}>
                    {r.label}
                  </Link>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{r.note}</p>
                </li>
              ))}
            </ul>
          </div>
        )}

        {intro && (
          <div className={card}>
            <h2 className={h2}>About {c.name}</h2>
            <p className="mt-2 font-semibold text-gray-900 dark:text-white">{intro.headline}</p>
            {intro.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-3 text-gray-600 dark:text-gray-400">
                {paragraph}
              </p>
            ))}
          </div>
        )}

        <div className={card}>
          <h2 id={sections.length > 0 || resources.length > 0 ? undefined : 'course-guide-heading'} className={h2}>
            {c.name} questions and answers
          </h2>
          <dl className="mt-4 space-y-4">
            {faqs.map((f) => (
              <div key={f.question}>
                <dt className="font-semibold text-gray-900 dark:text-white">{f.question}</dt>
                <dd className="mt-1 text-gray-600 dark:text-gray-400">{f.answer}</dd>
              </div>
            ))}
          </dl>
        </div>

        {related.length > 0 && (
          <nav aria-label="Related courses" className="text-sm text-gray-600 dark:text-gray-400">
            <span className="font-semibold text-gray-900 dark:text-white">Related courses: </span>
            {related.map((r, i) => (
              <span key={r.key}>
                {i > 0 && ' · '}
                <Link href={`/${r.key}`} className={link}>
                  {r.name}
                </Link>
              </span>
            ))}
          </nav>
        )}
      </div>
    </section>
  )
}
