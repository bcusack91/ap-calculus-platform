import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { MCAT_SECTION_LABELS, mcatSectionHref, type McatSectionSummary } from '@/lib/mcat-sections'

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`

/**
 * The MCAT Learn page (/courses/mcat-prep): a heading and one card per exam
 * section, nothing else. A card opens the section's page, which lists its
 * subjects and lessons (McatSectionLessons).
 */
export function McatLessonsHome({ sections }: { sections: McatSectionSummary[] }) {
  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="text-3xl font-black tracking-tight text-gray-900 sm:text-4xl dark:text-white">MCAT lessons</h1>
      <p className="mt-2 text-gray-600 dark:text-gray-400">Choose a section of the exam.</p>
      <ul className="mt-6 space-y-3">
        {sections.map((s) => {
          const label = MCAT_SECTION_LABELS[s.slug]
          return (
            <li key={s.slug}>
              <Link
                href={mcatSectionHref(s.slug)}
                className="group flex items-center gap-4 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm transition hover:border-emerald-400 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 sm:p-5 dark:border-gray-700 dark:bg-gray-800 dark:hover:border-emerald-500"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-2xl dark:bg-emerald-900/40" aria-hidden>
                  {s.icon || '📘'}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-lg font-bold text-gray-900 group-hover:text-emerald-700 dark:text-white dark:group-hover:text-emerald-400">
                    {s.name}
                  </span>
                  <span className="block text-sm text-gray-600 dark:text-gray-400">{label?.blurb ?? ''}</span>
                  <span className="mt-1 block text-xs font-medium text-gray-500 dark:text-gray-400">
                    {plural(s.subjects, 'subject')} · {plural(s.lessons, 'lesson')}
                  </span>
                </span>
                <ArrowRight className="h-5 w-5 shrink-0 text-gray-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400" aria-hidden />
              </Link>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export interface McatSubject {
  slug: string
  title: string
  lessons: { slug: string; title: string }[]
}

/**
 * One MCAT section's page (/categories/<slug>): the five sections as tabs,
 * then each subject with its lessons listed under it, so a lesson is one
 * click from here. A subject with no lessons of its own is the lesson.
 */
export function McatSectionLessons({
  current,
  name,
  description,
  sections,
  subjects,
}: {
  current: string
  name: string
  description: string | null
  sections: { slug: string; name: string }[]
  subjects: McatSubject[]
}) {
  return (
    <div className="mx-auto max-w-3xl">
      <Link href="/courses/mcat-prep" className="text-sm font-medium text-emerald-700 hover:underline dark:text-emerald-400">
        ← All MCAT sections
      </Link>
      <h1 className="mt-3 text-3xl font-black tracking-tight text-gray-900 sm:text-4xl dark:text-white">{name}</h1>
      {description && <p className="mt-2 text-gray-600 dark:text-gray-400">{description}</p>}

      <nav aria-label="MCAT sections" className="mt-5 flex flex-wrap gap-2">
        {sections.map((s) => {
          const on = s.slug === current
          return (
            <Link
              key={s.slug}
              href={mcatSectionHref(s.slug)}
              aria-current={on ? 'page' : undefined}
              className={`rounded-full border px-3 py-1 text-sm font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                on
                  ? 'border-emerald-600 bg-emerald-600 text-white'
                  : 'border-gray-300 bg-white text-gray-700 hover:border-emerald-400 hover:text-emerald-700 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:border-emerald-500'
              }`}
            >
              {MCAT_SECTION_LABELS[s.slug]?.short ?? s.name}
            </Link>
          )
        })}
      </nav>

      <div className="mt-8 space-y-6">
        {subjects.map((subject) => (
          <section key={subject.slug} aria-labelledby={`subject-${subject.slug}`} className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-800">
            {subject.lessons.length > 0 ? (
              <>
                <h2 id={`subject-${subject.slug}`} className="flex items-baseline justify-between gap-3 text-lg font-bold text-gray-900 dark:text-white">
                  {subject.title}
                  <span className="shrink-0 text-xs font-medium text-gray-500 dark:text-gray-400">{plural(subject.lessons.length, 'lesson')}</span>
                </h2>
                <ul className="mt-2 divide-y divide-gray-100 dark:divide-gray-700">
                  {subject.lessons.map((lesson) => (
                    <li key={lesson.slug}>
                      <Link
                        href={`/topics/${lesson.slug}`}
                        className="group flex items-center justify-between gap-3 py-2.5 text-gray-800 hover:text-emerald-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:text-gray-200 dark:hover:text-emerald-400"
                      >
                        <span>{lesson.title}</span>
                        <ArrowRight className="h-4 w-4 shrink-0 text-gray-300 group-hover:text-emerald-600 dark:text-gray-600 dark:group-hover:text-emerald-400" aria-hidden />
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <h2 id={`subject-${subject.slug}`} className="text-lg font-bold">
                <Link
                  href={`/topics/${subject.slug}`}
                  className="group flex items-center justify-between gap-3 text-gray-900 hover:text-emerald-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:text-white dark:hover:text-emerald-400"
                >
                  {subject.title}
                  <ArrowRight className="h-4 w-4 shrink-0 text-gray-300 group-hover:text-emerald-600 dark:text-gray-600 dark:group-hover:text-emerald-400" aria-hidden />
                </Link>
              </h2>
            )}
          </section>
        ))}
      </div>
    </div>
  )
}
