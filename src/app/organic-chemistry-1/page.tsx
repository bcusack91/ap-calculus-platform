import Link from 'next/link'
import { InArticleAd } from '@/components/ad-banner'
import { courseJsonLd } from '@/lib/jsonld'
import type { Metadata } from 'next'
import CourseToolGrid from '@/components/CourseToolGrid'
import CourseHero from '@/components/CourseHero'
import { courseLandingMetadata, landingToolsHeading } from '@/lib/course-landing'
import CourseLessonList from '@/components/CourseLessonList'
import CourseTryQuestion from '@/components/CourseTryQuestion'
import { toolDetails } from '@/lib/course-nav'
import CourseLandingGuide from '@/components/CourseLandingGuide'

export const metadata: Metadata = courseLandingMetadata('organic-chemistry-1')

// The lesson list below reads the database; refresh it hourly.
export const revalidate = 3600

const features = [
  { title: 'Interactive Lessons', description: 'Step-by-step coverage of all 13 OChem 1 topics with mechanism walkthroughs and worked examples.', href: '/courses/organic-chemistry-1', stats: '5 units · 13 topics', color: 'from-lime-500 to-emerald-500', icon: '📘' },
  { title: 'Diagnostic Test', description: 'Benchmark your performance across the OChem 1 curriculum and surface the topics to prioritize.', href: '/ochem-diagnostic', stats: '~30 questions · 25 min', color: 'from-blue-500 to-indigo-500', icon: '🎯' },
  { title: 'AP-Equivalent Score Predictor', description: 'Convert your quiz performance and topic mastery into an AP-equivalent 1–5 score, the way AP Chemistry students are scored.', href: '/ochem1-score-predictor', stats: '1–5 scale · live updates', color: 'from-emerald-500 to-teal-500', icon: '⭐' },
  { title: 'Flashcards', description: 'Reagents, named reactions, and key spectroscopy data for OChem 1.', href: '/flashcards?course=organic-chemistry-1', stats: 'Reagents · Named reactions', color: 'from-purple-500 to-pink-500', icon: '🃏' },
  { title: 'Daily question', description: 'A fresh organic question every day — keep mechanisms sharp.', href: '/ochem-daily-question', stats: 'New daily', color: 'from-rose-500 to-pink-500', icon: '📅' },
  { title: 'Exit Quizzes', description: 'Per-lesson assessments confirm mastery before you advance.', href: '/courses/organic-chemistry-1', stats: 'Per topic · Instant feedback', color: 'from-cyan-500 to-blue-500', icon: '✅' },
]

export default function OrganicChemistry1Hub() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-lime-50 via-white to-emerald-50 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseJsonLd({
          title: 'Organic Chemistry 1',
          description: metadata.description as string,
          slug: 'organic-chemistry-1',
          canonicalPath: '/organic-chemistry-1',
        })) }}
      />
      <CourseHero
        courseName='Organic Chemistry 1'
        tagline={<>Structure and bonding, stereochemistry, substitution and elimination, alkene/alkyne/radical reactions, alcohols, and 1D spectroscopy. Includes a <strong>1&ndash;5 AP-equivalent score predictor</strong>.</>}
        badgeIcon={<span>🎓</span>}
        badgeLabel='First-semester organic chemistry · AP-equivalent rigor'
        primaryCta={{ href: '/ochem-diagnostic', label: 'Start with the free diagnostic' }}
        secondaryCta={{ href: '/ochem1-score-predictor', label: 'View 1\u20135 Score Predictor', accent: 'emerald' }}
        extraCtas={[{ href: '/courses/organic-chemistry-1', label: 'Browse Lessons', accent: 'lime' }]}
        accentFrom="lime"
        accentTo="emerald"
      >
        <div className="mt-6 text-sm text-gray-500 dark:text-gray-400">
          Continuing the sequence?{' '}
          <Link href="/organic-chemistry-2" className="font-semibold text-emerald-600 underline hover:text-emerald-700 dark:text-emerald-400">
            Jump to Organic Chemistry 2 &rarr;
          </Link>
        </div>
      </CourseHero>
      <CourseTryQuestion course="organic-chemistry-1" />
      <CourseToolGrid courseSlug="organic-chemistry-1" heading={landingToolsHeading('organic-chemistry-1')} details={toolDetails(features)} />


      {/* In-article ad: one mid-page placement, between the tools and the lesson list */}
      <InArticleAd />

      <CourseLessonList course="organic-chemistry-1" />


      <section className="container pb-16">
        <div className="mx-auto max-w-3xl rounded-2xl border border-gray-200 bg-white p-5 sm:p-8 dark:border-gray-700 dark:bg-gray-800">
          <h2 className="mb-4 text-xl font-bold text-gray-900 dark:text-white">About the AP-Equivalent Score (1–5)</h2>
          <p className="mb-4 text-sm text-gray-600 dark:text-gray-400">
            Organic Chemistry isn&apos;t an official AP subject, but Organic Chemistry 1 is taught at AP-equivalent depth. The score predictor blends
            <strong> 70% quiz performance</strong> and <strong>30% topic mastery rate</strong> and maps the result onto the same 1–5 scale used for AP Chemistry —
            so you can intuit your standing the way you would for any other AP science.
          </p>
          <ul className="grid gap-2 text-sm text-gray-700 sm:grid-cols-2 dark:text-gray-300">
            <li>• <strong>5</strong> — Top performance (≥ 85%): on track for honors-level mastery.</li>
            <li>• <strong>4</strong> — Strong (≥ 70%): solid grasp; refine weak topics.</li>
            <li>• <strong>3</strong> — Passing (≥ 55%): foundational understanding; rebuild a few units.</li>
            <li>• <strong>2</strong> — Below passing (≥ 35%): focused remediation needed.</li>
            <li>• <strong>1</strong> — Beginning (&lt; 35%): work through the lessons end-to-end.</li>
          </ul>
        </div>
      </section>
      <CourseLandingGuide course="organic-chemistry-1" />
    </div>
  )
}
