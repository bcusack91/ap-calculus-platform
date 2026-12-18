import Link from 'next/link'
import { breadcrumbJsonLd, faqJsonLd } from '@/lib/jsonld'
import { courseLanding, landingBreadcrumbs, landingFaqs, relatedLandings } from '@/lib/course-landing'

/**
 * The foot of a course landing page: the common questions (collapsed, with
 * FAQPage data), the closest courses, and breadcrumb data.
 *
 * The page's five blocks, in order (Dec 2026 layout, one of each so nothing is
 * listed twice): hero · tools (CourseToolGrid) · lessons (CourseLessonList) ·
 * exam panel · this.
 */
export default function CourseLandingGuide({ course }: { course: string }) {
  const c = courseLanding(course)
  if (!c) return null
  const faqs = landingFaqs(c)
  const related = relatedLandings(c)

  return (
    <section className="container pb-16" aria-labelledby="course-faq-heading">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(faqs)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd(landingBreadcrumbs(c))) }}
      />
      <div className="mx-auto max-w-3xl">
        <h2 id="course-faq-heading" className="text-xl font-bold text-gray-900 dark:text-white">
          {c.name} questions and answers
        </h2>
        <div className="mt-3 divide-y divide-gray-200 rounded-2xl border border-gray-200 bg-white dark:divide-gray-700 dark:border-gray-700 dark:bg-gray-800">
          {faqs.map((f) => (
            <details key={f.question} className="group px-5 py-3">
              <summary className="cursor-pointer list-none font-semibold text-gray-900 marker:hidden dark:text-white">
                <span className="flex items-center justify-between gap-3">
                  {f.question}
                  <span aria-hidden className="text-gray-500 transition group-open:rotate-45">+</span>
                </span>
              </summary>
              <p className="mt-2 text-gray-600 dark:text-gray-400">{f.answer}</p>
            </details>
          ))}
        </div>

        {related.length > 0 && (
          <nav aria-label="Related courses" className="mt-6 text-sm text-gray-600 dark:text-gray-400">
            <span className="font-semibold text-gray-900 dark:text-white">Related courses: </span>
            {related.map((r, i) => (
              <span key={r.key}>
                {i > 0 && ' · '}
                <Link href={`/${r.key}`} className="font-medium text-accent hover:underline">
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
