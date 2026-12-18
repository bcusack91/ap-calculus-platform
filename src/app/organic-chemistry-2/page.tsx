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

export const metadata: Metadata = courseLandingMetadata('organic-chemistry-2')

// The lesson list below reads the database; refresh it hourly.
export const revalidate = 3600

const features = [
  { title: 'Interactive Lessons', description: 'Step-by-step coverage of all OChem 2 topics including pericyclic reactions, aldol/Claisen, Michael/Robinson, NAS, phenols, advanced 2D NMR, and retrosynthesis.', href: '/courses/organic-chemistry-2', stats: '6 units · 17 topics', color: 'from-emerald-500 to-teal-500', icon: '📗' },
  { title: 'Diagnostic Test', description: 'Benchmark your performance across the OChem 2 curriculum.', href: '/ochem-diagnostic', stats: '~30 questions · 25 min', color: 'from-blue-500 to-indigo-500', icon: '🎯' },
  { title: 'AP-Equivalent Score Predictor', description: 'Convert your performance into an AP-equivalent 1–5 score, the way AP Chemistry students are scored.', href: '/ochem2-score-predictor', stats: '1–5 scale · live updates', color: 'from-teal-500 to-cyan-500', icon: '⭐' },
  { title: 'Flashcards', description: 'Named reactions, mechanisms, and biomolecule structures for OChem 2.', href: '/flashcards?course=organic-chemistry-2', stats: 'Mechanisms · Biomolecules', color: 'from-purple-500 to-pink-500', icon: '🃏' },
  { title: 'Daily question', description: 'A fresh organic question every day — keep advanced mechanisms sharp.', href: '/ochem-daily-question', stats: 'New daily', color: 'from-rose-500 to-pink-500', icon: '📅' },
  { title: 'Exit Quizzes', description: 'Per-lesson assessments confirm mastery before you advance.', href: '/courses/organic-chemistry-2', stats: 'Per topic · Instant feedback', color: 'from-cyan-500 to-blue-500', icon: '✅' },
]

export default function OrganicChemistry2Hub() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseJsonLd({
          title: 'Organic Chemistry 2',
          description: metadata.description as string,
          slug: 'organic-chemistry-2',
          canonicalPath: '/organic-chemistry-2',
        })) }}
      />
      <CourseHero
        courseName='Organic Chemistry 2'
        badgeIcon={<span>🎓</span>}
        badgeLabel='Second-semester organic chemistry · AP-equivalent rigor'
        tagline={<>Second-semester organic chemistry at AP-equivalent rigor &mdash; pericyclic reactions, the full aromatic/carbonyl/acyl-substitution machinery, enolate condensations, biomolecules, advanced 2D NMR, and full retrosynthetic planning. Includes a <strong>1&ndash;5 AP-equivalent score predictor</strong>.</>}
        primaryCta={{ href: '/ochem-diagnostic', label: 'Start with the free diagnostic' }}
        secondaryCta={{ href: '/ochem2-score-predictor', label: 'View 1\u20135 Score Predictor', accent: 'teal' }}
        extraCtas={[{ href: '/courses/organic-chemistry-2', label: 'Browse Lessons', accent: 'emerald' }]}
        accentFrom="emerald"
        accentTo="teal"
      >
        <div className="mt-6 text-sm text-gray-500 dark:text-gray-400">
          Need to review fundamentals?{' '}
          <Link href="/organic-chemistry-1" className="font-semibold text-lime-600 underline hover:text-lime-700 dark:text-lime-400">
            &larr; Back to Organic Chemistry 1
          </Link>
        </div>
      </CourseHero>
      <CourseTryQuestion course="organic-chemistry-2" />
      <CourseToolGrid courseSlug="organic-chemistry-2" heading={landingToolsHeading('organic-chemistry-2')} details={toolDetails(features)} />


      {/* In-article ad: one mid-page placement, between the tools and the lesson list */}
      <InArticleAd />

      <CourseLessonList course="organic-chemistry-2" />


      <section className="container pb-16">
        <div className="mx-auto max-w-3xl rounded-2xl border border-gray-200 bg-white p-5 sm:p-8 dark:border-gray-700 dark:bg-gray-800">
          <h2 className="mb-4 text-xl font-bold text-gray-900 dark:text-white">About the AP-Equivalent Score (1–5)</h2>
          <p className="mb-4 text-sm text-gray-600 dark:text-gray-400">
            Organic Chemistry 2 is taught at AP-equivalent depth. The score predictor blends <strong>70% quiz performance</strong> and
            <strong> 30% topic mastery rate</strong>, then maps the result onto the same 1–5 scale used for AP Chemistry —
            so you can interpret your standing the way you would for any other AP science.
          </p>
          <ul className="grid gap-2 text-sm text-gray-700 sm:grid-cols-2 dark:text-gray-300">
            <li>• <strong>5</strong> — Top performance (≥ 85%): synthesis-ready, exam-confident.</li>
            <li>• <strong>4</strong> — Strong (≥ 70%): solid mechanisms; refine spectroscopy.</li>
            <li>• <strong>3</strong> — Passing (≥ 55%): foundational; rebuild carbonyl/aromatic chemistry.</li>
            <li>• <strong>2</strong> — Below passing (≥ 35%): focused remediation needed.</li>
            <li>• <strong>1</strong> — Beginning (&lt; 35%): work through the lessons end-to-end.</li>
          </ul>
        </div>
      </section>
      <CourseLandingGuide course="organic-chemistry-2" />
    </div>
  )
}
