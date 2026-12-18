import Link from 'next/link'
import { InArticleAd } from '@/components/ad-banner'
import { courseJsonLd } from '@/lib/jsonld'
import type { Metadata } from 'next'
import CourseToolGrid from '@/components/CourseToolGrid'
import CourseHero from '@/components/CourseHero'
import { apDiagnosticStats } from '@/lib/ap-diagnostic-courses'
import { AP_CALCULUS_BC_UNIT_TESTS_CONFIG } from '@/data/unit-tests/ap-calculus-bc'
import { variantCountFor } from '@/lib/unit-tests/engine'
import { apCalcBCFRQs } from '@/data/ap-calc-bc-frq/questions'
import { courseLandingMetadata, landingToolsHeading } from '@/lib/course-landing'
import CourseLessonList from '@/components/CourseLessonList'
import CourseTryQuestion from '@/components/CourseTryQuestion'
import { toolDetails } from '@/lib/course-nav'
import CourseLandingGuide from '@/components/CourseLandingGuide'

// Counts come from the data the linked pages serve, so the copy cannot drift.
const UNIT_COUNT = AP_CALCULUS_BC_UNIT_TESTS_CONFIG.units.length
const UNIT_TEST_VARIANTS = variantCountFor(AP_CALCULUS_BC_UNIT_TESTS_CONFIG)
const FRQ_COUNT = apCalcBCFRQs.length

export const metadata: Metadata = courseLandingMetadata('ap-calculus-bc')

// The lesson list below reads the database; refresh it hourly.
export const revalidate = 3600

const features = [
  {
    title: 'Interactive Lessons',
    description: 'Step-by-step lessons covering all Calc AB topics plus series, parametrics, polar, and advanced integration.',
    href: '/courses/ap-calculus-bc',
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
    color: 'from-emerald-500 to-teal-500',
    stats: `AB + BC topics · ${UNIT_COUNT} units`,
  },
  {
    title: 'Diagnostic Test',
    description: 'Quick assessment across all Calc BC topics including BC-only material with AP score prediction.',
    href: '/ap-calcbc-diagnostic',
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
      </svg>
    ),
    color: 'from-blue-500 to-indigo-500',
    stats: apDiagnosticStats('ap-calculus-bc'),
  },
  {
    title: 'Unit Tests',
    description: `Drill a single AP unit at a time. ${UNIT_COUNT} units · ${UNIT_TEST_VARIANTS} different variations each — perfect for end-of-unit review.`,
    href: '/ap-calcbc-unit-tests',
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2M9 12h6M9 16h6" />
      </svg>
    ),
    color: 'from-fuchsia-500 to-purple-500',
    stats: `${UNIT_COUNT} units · ${UNIT_TEST_VARIANTS} variations`,
  },
  {
    title: 'Flashcards',
    description: 'Review series convergence tests, parametric/polar formulas, advanced integration techniques, and theorems.',
    href: '/flashcards?course=ap-calculus-bc',
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    ),
    color: 'from-purple-500 to-pink-500',
    stats: 'Series · Parametric · Polar',
  },
  {
    title: 'Competitive Mode',
    description: 'Challenge other students in real-time calculus battles — derivatives, integrals, and series.',
    href: '/competitive',
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    color: 'from-red-500 to-orange-500',
    stats: 'Real-time · Leaderboard',
  },
  {
    title: 'Daily question',
    description: 'A fresh AP Calculus BC question every day covering AB and BC-only topics.',
    href: '/ap-calcbc-daily-question',
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    color: 'from-rose-500 to-pink-500',
    stats: 'New daily · AB + BC',
  },
  {
    title: 'Exit Quizzes',
    description: 'Short assessments after each lesson to confirm understanding before moving on.',
    href: '/courses/ap-calculus-bc',
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    color: 'from-cyan-500 to-blue-500',
    stats: 'Per-topic · Instant feedback',
  },
  {
    title: 'FRQ Practice',
    description: 'Practice BC free-response questions (series, parametric and polar, advanced integration, differential equations) with rubrics and timed exam simulation. 50% of the AP exam.',
    href: '/ap-calc-bc-frq',
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
      </svg>
    ),
    color: 'from-indigo-500 to-violet-500',
    stats: `${FRQ_COUNT} FRQs · Auto-graded · Timed`,
  },
  {
    title: 'Full-Length Practice Exam',
    description: '42 MCQs + 6 FRQs in the May 2027 format, across all 10 units (including parametric/polar and series). Calculator + no-calculator sections, timed, with self-graded rubrics.',
    href: '/ap-calcbc-practice',
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    color: 'from-purple-500 to-indigo-500',
    stats: '42 MCQ + 6 FRQ · 3h 10m · Timed',
  },
]

export default function APCalculusBCHub() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900">
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(courseJsonLd({
        title: 'AP Calculus BC',
        description: metadata.description as string,
        slug: 'ap-calculus-bc',
        canonicalPath: '/ap-calculus-bc',
      })) }}
    />
      <CourseHero
        courseName='AP Calculus BC'
        tagline={`Interactive lessons for all ${UNIT_COUNT} units: every AB topic plus series, parametric equations, polar coordinates, and advanced integration — everything you need to score a 5.`}
        primaryCta={{ href: '/calcbc-diagnostic', label: 'Start with the free diagnostic' }}
        secondaryCta={{ href: '/courses/ap-calculus-bc', label: 'Browse Lessons' }}
        accentFrom="emerald"
        accentTo="teal"
      />
      <CourseTryQuestion course="ap-calculus-bc" />
      <CourseToolGrid courseSlug="ap-calculus-bc" heading={landingToolsHeading('ap-calculus-bc')} details={toolDetails(features)} />


      {/* In-article ad: one mid-page placement, between the tools and the lesson list */}
      <InArticleAd />

      <CourseLessonList course="ap-calculus-bc" />


      <section className="container pb-16">
        <div className="mx-auto max-w-3xl rounded-2xl border border-gray-200 bg-white p-5 sm:p-8 dark:border-gray-700 dark:bg-gray-800">
          <h2 className="mb-4 text-xl font-bold text-gray-900 dark:text-white">About the AP Calculus BC Exam</h2>
          <div className="grid gap-6 text-sm text-gray-600 sm:grid-cols-2 dark:text-gray-400">
            <div>
              <h4 className="mb-2 font-semibold text-gray-800 dark:text-gray-200">Format</h4>
              <ul className="space-y-1">
                <li>• Section I: 42 MCQs in 100 minutes</li>
                <li>• Part A: 29 no-calculator (62 min)</li>
                <li>• Part B: 13 graphing calculator (38 min)</li>
                <li>• Section II: 6 FRQs in 90 minutes</li>
                <li>• Also receive an AB sub-score</li>
              </ul>
            </div>
            <div>
              <h4 className="mb-2 font-semibold text-gray-800 dark:text-gray-200">Scoring</h4>
              <ul className="space-y-1">
                <li>• Score range: 1–5</li>
                <li>• 5 = Extremely well qualified</li>
                <li>• ~44% of students score a 5</li>
                <li>• No penalty for guessing</li>
                <li>• Many colleges give 2 semesters credit</li>
              </ul>
            </div>
          </div>
          <div className="mt-6 text-center">
            <Link href="/calcbc-diagnostic" className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-8 py-3 font-semibold text-white shadow transition hover:shadow-lg">
              Get Started Free
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
            </Link>
          </div>
        </div>
      </section>
      <CourseLandingGuide course="ap-calculus-bc" />
    </div>
  )
}
