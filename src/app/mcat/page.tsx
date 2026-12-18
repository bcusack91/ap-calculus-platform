import Link from 'next/link'
import type { Metadata } from 'next'
import MCATOrganSystemChart from '@/components/MCATOrganSystemChart'
import { InArticleAd } from '@/components/ad-banner'
import McatToolGroups from '@/components/mcat/McatToolGroups'
import { McatHubTop, SignedOutOnly } from '@/components/mcat/McatAudience'
import { courseJsonLd } from '@/lib/jsonld'
import CourseHero from '@/components/CourseHero'
import { courseLandingMetadata } from '@/lib/course-landing'
import CourseLessonList from '@/components/CourseLessonList'
import CourseTryQuestion from '@/components/CourseTryQuestion'
import CourseLandingGuide from '@/components/CourseLandingGuide'

export const metadata: Metadata = courseLandingMetadata('mcat')

// The lesson list below reads the database; refresh it hourly.
export const revalidate = 3600

export default function MCATLandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseJsonLd({
          title: 'MCAT Prep',
          description: metadata.description as string,
          slug: 'mcat-prep',
          canonicalPath: '/mcat',
        })) }}
      />
      {/* Top: a visitor gets the hero (owner, 2026-12-04: no intro paragraphs above it); a signed-in student gets their next step and study plan */}
      <McatHubTop
        visitor={
          <>
            <CourseHero
              courseName='MCAT'
              tagline='A free diagnostic, a study plan built from it, lessons and flashcards for every topic, and practice across all 4 sections.'
              primaryCta={{ href: '/mcat-diagnostic', label: 'Start with the free diagnostic' }}
              secondaryCta={{ href: '/mcat-practice', label: 'Practice Questions' }}
              accentFrom="emerald"
              accentTo="teal"
              leadWord='Conquer the'
            />
          </>
        }
      />

      {/* Everything else, in four groups (src/lib/mcat-nav.ts) */}
      <CourseTryQuestion course="mcat" />
      <McatToolGroups />

      <div className="container pb-12">
        <div className="mx-auto max-w-2xl">
          <InArticleAd />
        </div>
      </div>

      {/* For visitors: what the exam covers. A signed-in student's page ends at the four groups. */}
      <SignedOutOnly>
      <CourseLessonList course="mcat" />


      <MCATOrganSystemChart />

      {/* MCAT Info */}
      <section className="container pb-16">
        <div className="mx-auto max-w-3xl rounded-2xl border border-gray-200 bg-white p-5 sm:p-8 dark:border-gray-700 dark:bg-gray-800">
          <h2 className="mb-4 text-xl font-bold text-gray-900 dark:text-white">
            About the MCAT
          </h2>
          <div className="grid gap-6 text-sm text-gray-600 sm:grid-cols-2 dark:text-gray-400">
            <div>
              <h4 className="mb-2 font-semibold text-gray-800 dark:text-gray-200">Format</h4>
              <ul className="space-y-1">
                <li>• 4 sections: Chem/Phys, CARS, Bio/Biochem, Psych/Soc</li>
                <li>• 230 questions total (59 per science section, 53 CARS)</li>
                <li>• Passage-based and discrete questions</li>
                <li>• Total test time: 7 hours 30 minutes (with breaks)</li>
                <li>• Computer-based; no calculator allowed</li>
              </ul>
            </div>
            <div>
              <h4 className="mb-2 font-semibold text-gray-800 dark:text-gray-200">Scoring</h4>
              <ul className="space-y-1">
                <li>• Each section: 118–132</li>
                <li>• Total: 472–528</li>
                <li>• Average score: ~500 (50th percentile)</li>
                <li>• Competitive score: 510+ (80th percentile)</li>
                <li>• No penalty for guessing</li>
              </ul>
            </div>
          </div>
          <div className="mt-6 text-center">
            <Link
              href="/mcat-diagnostic"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-8 py-3 font-semibold text-white shadow transition hover:shadow-lg"
            >
              Get Started Free
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </div>
        </div>
      </section>
      </SignedOutOnly>
      <CourseLandingGuide course="mcat" />
    </div>
  )
}
