import Link from 'next/link'
import CourseUniqueIntro from '@/components/CourseUniqueIntro'
import { InArticleAd } from '@/components/ad-banner'
import { courseJsonLd } from '@/lib/jsonld'
import type { Metadata } from 'next'
import CourseToolGrid from '@/components/CourseToolGrid'
import CourseHero from '@/components/CourseHero'
import { apDiagnosticStats } from '@/lib/ap-diagnostic-courses'
import { AP_CALCULUS_AB_UNIT_TESTS_CONFIG } from '@/data/unit-tests/ap-calculus-ab'
import { variantCountFor } from '@/lib/unit-tests/engine'
import { apCalcABFRQs } from '@/data/ap-calc-ab-frq/questions'

// Counts come from the data the linked pages serve, so the copy cannot drift.
const UNIT_COUNT = AP_CALCULUS_AB_UNIT_TESTS_CONFIG.units.length
const UNIT_TEST_VARIANTS = variantCountFor(AP_CALCULUS_AB_UNIT_TESTS_CONFIG)
const FRQ_COUNT = apCalcABFRQs.length

export const metadata: Metadata = {
  title: 'AP Calculus AB | Free AP Calc AB Practice & Review',
  description:
    `Comprehensive AP Calculus AB preparation with interactive lessons for all ${UNIT_COUNT} CED units, diagnostic tests, flashcards, daily questions, and competitive challenges. Free for all students.`,
  alternates: { canonical: 'https://www.studymondo.com/ap-calculus-ab' },
  openGraph: {
    title: 'AP Calculus AB | Free AP Calc AB Practice & Review',
    description: `Master AP Calculus AB with interactive lessons for all ${UNIT_COUNT} units, diagnostics, and daily practice.`,
    url: 'https://www.studymondo.com/ap-calculus-ab',
  },
}

const features = [
  {
    title: 'Interactive Lessons',
    description: 'Step-by-step lessons covering limits, derivatives, integrals, and all AP Calc AB topics with practice problems.',
    href: '/courses/ap-calculus-ab',
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
    color: 'from-orange-500 to-amber-500',
    stats: `Every CED topic · ${UNIT_COUNT} units`,
  },
  {
    title: 'Diagnostic Test',
    description: 'Quick assessment across all Calc AB topics to identify your strengths and weak areas with AP score prediction.',
    href: '/ap-calcab-diagnostic',
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
      </svg>
    ),
    color: 'from-green-500 to-teal-500',
    stats: apDiagnosticStats('ap-calculus-ab'),
  },
  {
    title: 'Unit Tests',
    description: `Drill a single AP unit at a time. ${UNIT_COUNT} units · ${UNIT_TEST_VARIANTS} different variations each — perfect for end-of-unit review.`,
    href: '/ap-calcab-unit-tests',
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2M9 12h6M9 16h6" />
      </svg>
    ),
    color: 'from-purple-500 to-pink-500',
    stats: `${UNIT_COUNT} units · ${UNIT_TEST_VARIANTS} variations`,
  },
  {
    title: 'Flashcards',
    description: 'Review derivative rules, integral formulas, theorems, and key AP Calculus AB concepts.',
    href: '/flashcards?course=ap-calculus-ab',
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    ),
    color: 'from-purple-500 to-pink-500',
    stats: 'Formulas · Theorems · Rules',
  },
  {
    title: 'Competitive Mode',
    description: 'Challenge other students in real-time calculus battles — derivatives, limits, and integrals.',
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
    description: 'A fresh AP Calculus AB question every day covering different topics. Build consistency.',
    href: '/ap-calcab-daily-question',
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    color: 'from-rose-500 to-pink-500',
    stats: 'New daily · All units',
  },
  {
    title: 'Exit Quizzes',
    description: 'Short assessments after each lesson to confirm understanding before moving on.',
    href: '/courses/ap-calculus-ab',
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
    description: 'Practice free-response questions with auto-grading, rubrics, and timed exam simulation. 50% of the AP exam.',
    href: '/ap-calc-ab-frq',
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
    description: '42 MCQs + 6 FRQs in the May 2027 format, modeled on the official CB exam. Calculator + no-calculator sections, timed, with self-graded rubrics.',
    href: '/ap-calcab-practice',
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    color: 'from-orange-500 to-red-500',
    stats: '42 MCQ + 6 FRQ · 3h 10m · Timed',
  },
]

const units = [
  { title: 'Unit 1: Limits and Continuity', topics: ['Limits from Graphs, Tables & Algebra', 'Squeeze Theorem', 'Infinite Limits & Limits at Infinity', 'Continuity & the IVT'], color: 'orange' },
  { title: 'Units 2–3: Differentiation', topics: ['Definition of the Derivative', 'Power, Product, Quotient & Trig Rules', 'Chain Rule', 'Implicit Differentiation', 'Inverse Function Derivatives'], color: 'blue' },
  { title: 'Units 4–5: Applications of Derivatives', topics: ['Motion & Related Rates', 'Local Linearity & L’Hospital’s Rule', 'Mean Value & Extreme Value Theorems', 'Extrema, Concavity & Curve Sketching', 'Optimization'], color: 'purple' },
  { title: 'Units 6–8: Integration, Differential Equations & Applications', topics: ['Riemann Sums & the Fundamental Theorem', 'u-Substitution', 'Slope Fields & Separable Equations', 'Exponential Models', 'Area Between Curves', 'Volumes of Revolution'], color: 'green' },
]

const unitColors: Record<string, string> = {
  orange: 'text-orange-700 dark:text-orange-400', blue: 'text-blue-700 dark:text-blue-400',
  purple: 'text-purple-700 dark:text-purple-400', green: 'text-green-700 dark:text-green-400',
}
const checkColors: Record<string, string> = {
  orange: 'text-orange-500', blue: 'text-blue-500', purple: 'text-purple-500', green: 'text-green-500',
}

export default function APCalculusABHub() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-amber-50 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900">
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(courseJsonLd({
        title: 'AP Calculus AB',
        description: metadata.description as string,
        slug: 'ap-calculus-ab',
        canonicalPath: '/ap-calculus-ab',
      })) }}
    />
      <CourseUniqueIntro slug="ap-calculus-ab" />
      <CourseHero
        courseName='AP Calculus AB'
        tagline={`Interactive lessons for all ${UNIT_COUNT} units, diagnostic assessments, flashcards, daily questions, and competitive challenges — everything you need to score a 5.`}
        primaryCta={{ href: '/calcab-diagnostic', label: 'Start with the free diagnostic' }}
        secondaryCta={{ href: '/courses/ap-calculus-ab', label: 'Browse Lessons' }}
        accentFrom="orange"
        accentTo="amber"
      />
      <CourseToolGrid courseSlug="ap-calculus-ab" />

      <section className="container pb-12">
        <div className="mx-auto max-w-5xl"><div className="grid gap-6 sm:grid-cols-2">
          {features.map(f => (
            <Link key={f.title} href={f.href} className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-lg dark:border-gray-700 dark:bg-gray-800">
              <div className="mb-4 flex items-center justify-between">
                <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r text-white ${f.color}`}>{f.icon}</div>
                <span className="text-xs font-medium text-gray-600 dark:text-gray-400">{f.stats}</span>
              </div>
              <h3 className="mb-1 text-lg font-bold text-gray-900 group-hover:text-orange-600 dark:text-white dark:group-hover:text-orange-400">{f.title}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">{f.description}</p>
            </Link>
          ))}
        </div></div>
      </section>

      {/* In-article ad — single, mid-page placement between features and "What's Covered" */}
      <InArticleAd />

      <section className="container pb-12">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-6 text-center text-2xl font-bold text-gray-900 dark:text-white">What&apos;s Covered</h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {units.map(u => (
              <div key={u.title} className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
                <h3 className={`mb-4 text-lg font-bold ${unitColors[u.color]}`}>{u.title}</h3>
                <ul className="grid grid-cols-1 gap-2">
                  {u.topics.map(t => (
                    <li key={t} className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                      <svg className={`h-4 w-4 shrink-0 ${checkColors[u.color]}`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container pb-16">
        <div className="mx-auto max-w-3xl rounded-2xl border border-gray-200 bg-white p-5 sm:p-8 dark:border-gray-700 dark:bg-gray-800">
          <h2 className="mb-4 text-xl font-bold text-gray-900 dark:text-white">About the AP Calculus AB Exam</h2>
          <div className="grid gap-6 text-sm text-gray-600 sm:grid-cols-2 dark:text-gray-400">
            <div>
              <h4 className="mb-2 font-semibold text-gray-800 dark:text-gray-200">Format</h4>
              <ul className="space-y-1">
                <li>• Section I: 42 MCQs in 100 minutes</li>
                <li>• Part A: 29 no-calculator MCQs (62 min)</li>
                <li>• Part B: 13 graphing-calculator MCQs (38 min)</li>
                <li>• Section II: 6 FRQs in 90 minutes</li>
                <li>• Total exam time: 3 hours 10 minutes</li>
              </ul>
            </div>
            <div>
              <h4 className="mb-2 font-semibold text-gray-800 dark:text-gray-200">Scoring</h4>
              <ul className="space-y-1">
                <li>• Score range: 1–5</li>
                <li>• 5 = Extremely well qualified</li>
                <li>• ~24% of students score a 5</li>
                <li>• No penalty for guessing</li>
                <li>• Most colleges accept 4+</li>
              </ul>
            </div>
          </div>
          <div className="mt-6 text-center">
            <Link href="/calcab-diagnostic" className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-600 to-amber-600 px-8 py-3 font-semibold text-white shadow transition hover:shadow-lg">
              Get Started Free
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
