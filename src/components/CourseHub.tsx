/**
 * Reusable course landing-page (hub) component.
 *
 * Mirrors the visual structure of the AP Chemistry hub at /ap-chemistry:
 *   • Hero with badge + gradient title + dual CTAs
 *   • The tools as Learn / Practice / Test / Track (CourseToolGrid), which
 *     shows each feature's numbers; `features` is data for it, not cards
 *   • Every lesson, linked (CourseLessonList); `units` is no longer rendered
 *   • Optional "About the Exam" panel (AP courses only)
 *
 * Used to bring courses currently rendered through /courses/[slug]
 * (the generic catalog) up to parity with hand-built AP hubs.
 */
import Link from 'next/link'
import CourseStudyPlan from '@/components/CourseStudyPlan'
import { classPlanCourse } from '@/lib/class-plan-config'
import { courseDiagnosticForHref } from '@/lib/student-courses'
import { courseJsonLd } from '@/lib/jsonld'
import { courseHubPaths } from '@/data/course-metadata'
import CourseToolGrid from '@/components/CourseToolGrid'
import CourseLandingGuide from '@/components/CourseLandingGuide'
import CourseLessonList from '@/components/CourseLessonList'
import CourseTryQuestion from '@/components/CourseTryQuestion'
import { courseLanding, landingToolsHeading } from '@/lib/course-landing'
import { toolDetails } from '@/lib/course-nav'

export type HubIconName =
  | 'lessons'
  | 'diagnostic'
  | 'flashcards'
  | 'competitive'
  | 'daily'
  | 'scorePredictor'
  | 'exitQuiz'
  | 'frq'
  | 'practice'
  | 'studyPlan'
  | 'fullExam'
  | 'labs'
  | 'periodicTable'
  | 'reference'
  | 'sparkle'
  | 'chart'
  | 'puzzle'

export interface HubFeature {
  title: string
  description: string
  href: string
  icon: HubIconName
  /** Tailwind gradient classes, e.g. 'from-teal-500 to-cyan-500' */
  color: string
  stats: string
}

export interface HubUnit {
  title: string
  /** Topic labels; an entry with an href renders as a link to that lesson. */
  topics: (string | { label: string; href: string })[]
  /** One of: indigo, blue, purple, green, amber, teal, pink, rose, cyan, orange, violet */
  color: HubUnitColor
}

export type HubUnitColor =
  | 'indigo'
  | 'blue'
  | 'purple'
  | 'green'
  | 'amber'
  | 'teal'
  | 'pink'
  | 'rose'
  | 'cyan'
  | 'orange'
  | 'violet'
  | 'sky'
  | 'red'

export type HubAccent =
  | 'teal'
  | 'cyan'
  | 'blue'
  | 'indigo'
  | 'purple'
  | 'violet'
  | 'pink'
  | 'rose'
  | 'red'
  | 'orange'
  | 'amber'
  | 'green'
  | 'emerald'
  | 'sky'
  | 'fuchsia'

interface AccentClasses {
  pageBg: string
  badgeBg: string
  badgeText: string
  titleGradient: string
  ctaGradient: string
  ctaSecondaryBorder: string
  ctaSecondaryText: string
  ctaSecondaryHover: string
  cardHover: string
}

/**
 * Hard-coded class strings (so Tailwind JIT picks them up reliably).
 */
const ACCENTS: Record<HubAccent, AccentClasses> = {
  teal: {
    pageBg: 'bg-gradient-to-br from-teal-50 via-white to-cyan-50 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900',
    badgeBg: 'bg-teal-100 dark:bg-teal-900/40',
    badgeText: 'text-teal-700 dark:text-teal-300',
    titleGradient: 'bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent',
    ctaGradient: 'bg-gradient-to-r from-teal-600 to-cyan-600',
    ctaSecondaryBorder: 'border-teal-300 dark:border-teal-600',
    ctaSecondaryText: 'text-teal-700 dark:text-teal-400',
    ctaSecondaryHover: 'hover:bg-teal-50 dark:hover:bg-teal-900/20',
    cardHover: 'group-hover:text-teal-600 dark:group-hover:text-teal-400',
  },
  cyan: {
    pageBg: 'bg-gradient-to-br from-cyan-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900',
    badgeBg: 'bg-cyan-100 dark:bg-cyan-900/40',
    badgeText: 'text-cyan-700 dark:text-cyan-300',
    titleGradient: 'bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent',
    ctaGradient: 'bg-gradient-to-r from-cyan-600 to-blue-600',
    ctaSecondaryBorder: 'border-cyan-300 dark:border-cyan-600',
    ctaSecondaryText: 'text-cyan-700 dark:text-cyan-400',
    ctaSecondaryHover: 'hover:bg-cyan-50 dark:hover:bg-cyan-900/20',
    cardHover: 'group-hover:text-cyan-600 dark:group-hover:text-cyan-400',
  },
  blue: {
    pageBg: 'bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900',
    badgeBg: 'bg-blue-100 dark:bg-blue-900/40',
    badgeText: 'text-blue-700 dark:text-blue-300',
    titleGradient: 'bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent',
    ctaGradient: 'bg-gradient-to-r from-blue-600 to-indigo-600',
    ctaSecondaryBorder: 'border-blue-300 dark:border-blue-600',
    ctaSecondaryText: 'text-blue-700 dark:text-blue-400',
    ctaSecondaryHover: 'hover:bg-blue-50 dark:hover:bg-blue-900/20',
    cardHover: 'group-hover:text-blue-600 dark:group-hover:text-blue-400',
  },
  indigo: {
    pageBg: 'bg-gradient-to-br from-indigo-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900',
    badgeBg: 'bg-indigo-100 dark:bg-indigo-900/40',
    badgeText: 'text-indigo-700 dark:text-indigo-300',
    titleGradient: 'bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent',
    ctaGradient: 'bg-gradient-to-r from-indigo-600 to-blue-600',
    ctaSecondaryBorder: 'border-indigo-300 dark:border-indigo-600',
    ctaSecondaryText: 'text-indigo-700 dark:text-indigo-400',
    ctaSecondaryHover: 'hover:bg-indigo-50 dark:hover:bg-indigo-900/20',
    cardHover: 'group-hover:text-indigo-600 dark:group-hover:text-indigo-400',
  },
  purple: {
    pageBg: 'bg-gradient-to-br from-accent-subtle via-white to-violet-50 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900',
    badgeBg: 'bg-accent-light dark:bg-accent-light/40',
    badgeText: 'text-accent-hover dark:text-accent-muted',
    titleGradient: 'bg-gradient-to-r from-accent to-violet-600 bg-clip-text text-transparent',
    ctaGradient: 'bg-gradient-to-r from-accent to-violet-600',
    ctaSecondaryBorder: 'border-accent-muted dark:border-accent',
    ctaSecondaryText: 'text-accent-hover dark:text-accent-muted',
    ctaSecondaryHover: 'hover:bg-accent-subtle dark:hover:bg-accent-light/20',
    cardHover: 'group-hover:text-accent dark:group-hover:text-accent-muted',
  },
  violet: {
    pageBg: 'bg-gradient-to-br from-violet-50 via-white to-accent-subtle dark:from-gray-900 dark:via-gray-950 dark:to-gray-900',
    badgeBg: 'bg-violet-100 dark:bg-violet-900/40',
    badgeText: 'text-violet-700 dark:text-violet-300',
    titleGradient: 'bg-gradient-to-r from-violet-600 to-accent bg-clip-text text-transparent',
    ctaGradient: 'bg-gradient-to-r from-violet-600 to-accent',
    ctaSecondaryBorder: 'border-violet-300 dark:border-violet-600',
    ctaSecondaryText: 'text-violet-700 dark:text-violet-400',
    ctaSecondaryHover: 'hover:bg-violet-50 dark:hover:bg-violet-900/20',
    cardHover: 'group-hover:text-violet-600 dark:group-hover:text-violet-400',
  },
  pink: {
    pageBg: 'bg-gradient-to-br from-pink-50 via-white to-rose-50 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900',
    badgeBg: 'bg-pink-100 dark:bg-pink-900/40',
    badgeText: 'text-pink-700 dark:text-pink-300',
    titleGradient: 'bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent',
    ctaGradient: 'bg-gradient-to-r from-pink-600 to-rose-600',
    ctaSecondaryBorder: 'border-pink-300 dark:border-pink-600',
    ctaSecondaryText: 'text-pink-700 dark:text-pink-400',
    ctaSecondaryHover: 'hover:bg-pink-50 dark:hover:bg-pink-900/20',
    cardHover: 'group-hover:text-pink-600 dark:group-hover:text-pink-400',
  },
  rose: {
    pageBg: 'bg-gradient-to-br from-rose-50 via-white to-pink-50 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900',
    badgeBg: 'bg-rose-100 dark:bg-rose-900/40',
    badgeText: 'text-rose-700 dark:text-rose-300',
    titleGradient: 'bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent',
    ctaGradient: 'bg-gradient-to-r from-rose-600 to-pink-600',
    ctaSecondaryBorder: 'border-rose-300 dark:border-rose-600',
    ctaSecondaryText: 'text-rose-700 dark:text-rose-400',
    ctaSecondaryHover: 'hover:bg-rose-50 dark:hover:bg-rose-900/20',
    cardHover: 'group-hover:text-rose-600 dark:group-hover:text-rose-400',
  },
  red: {
    pageBg: 'bg-gradient-to-br from-red-50 via-white to-orange-50 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900',
    badgeBg: 'bg-red-100 dark:bg-red-900/40',
    badgeText: 'text-red-700 dark:text-red-300',
    titleGradient: 'bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent',
    ctaGradient: 'bg-gradient-to-r from-red-600 to-orange-600',
    ctaSecondaryBorder: 'border-red-300 dark:border-red-600',
    ctaSecondaryText: 'text-red-700 dark:text-red-400',
    ctaSecondaryHover: 'hover:bg-red-50 dark:hover:bg-red-900/20',
    cardHover: 'group-hover:text-red-600 dark:group-hover:text-red-400',
  },
  orange: {
    pageBg: 'bg-gradient-to-br from-orange-50 via-white to-amber-50 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900',
    badgeBg: 'bg-orange-100 dark:bg-orange-900/40',
    badgeText: 'text-orange-700 dark:text-orange-300',
    titleGradient: 'bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent',
    ctaGradient: 'bg-gradient-to-r from-orange-600 to-amber-600',
    ctaSecondaryBorder: 'border-orange-300 dark:border-orange-600',
    ctaSecondaryText: 'text-orange-700 dark:text-orange-400',
    ctaSecondaryHover: 'hover:bg-orange-50 dark:hover:bg-orange-900/20',
    cardHover: 'group-hover:text-orange-600 dark:group-hover:text-orange-400',
  },
  amber: {
    pageBg: 'bg-gradient-to-br from-amber-50 via-white to-yellow-50 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900',
    badgeBg: 'bg-amber-100 dark:bg-amber-900/40',
    badgeText: 'text-amber-700 dark:text-amber-300',
    titleGradient: 'bg-gradient-to-r from-amber-600 to-yellow-600 bg-clip-text text-transparent',
    ctaGradient: 'bg-gradient-to-r from-amber-600 to-yellow-600',
    ctaSecondaryBorder: 'border-amber-300 dark:border-amber-600',
    ctaSecondaryText: 'text-amber-700 dark:text-amber-400',
    ctaSecondaryHover: 'hover:bg-amber-50 dark:hover:bg-amber-900/20',
    cardHover: 'group-hover:text-amber-600 dark:group-hover:text-amber-400',
  },
  green: {
    pageBg: 'bg-gradient-to-br from-green-50 via-white to-emerald-50 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900',
    badgeBg: 'bg-green-100 dark:bg-green-900/40',
    badgeText: 'text-green-700 dark:text-green-300',
    titleGradient: 'bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent',
    ctaGradient: 'bg-gradient-to-r from-green-600 to-emerald-600',
    ctaSecondaryBorder: 'border-green-300 dark:border-green-600',
    ctaSecondaryText: 'text-green-700 dark:text-green-400',
    ctaSecondaryHover: 'hover:bg-green-50 dark:hover:bg-green-900/20',
    cardHover: 'group-hover:text-green-600 dark:group-hover:text-green-400',
  },
  emerald: {
    pageBg: 'bg-gradient-to-br from-emerald-50 via-white to-teal-50 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900',
    badgeBg: 'bg-emerald-100 dark:bg-emerald-900/40',
    badgeText: 'text-emerald-700 dark:text-emerald-300',
    titleGradient: 'bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent',
    ctaGradient: 'bg-gradient-to-r from-emerald-600 to-teal-600',
    ctaSecondaryBorder: 'border-emerald-300 dark:border-emerald-600',
    ctaSecondaryText: 'text-emerald-700 dark:text-emerald-400',
    ctaSecondaryHover: 'hover:bg-emerald-50 dark:hover:bg-emerald-900/20',
    cardHover: 'group-hover:text-emerald-600 dark:group-hover:text-emerald-400',
  },
  sky: {
    pageBg: 'bg-gradient-to-br from-sky-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900',
    badgeBg: 'bg-sky-100 dark:bg-sky-900/40',
    badgeText: 'text-sky-700 dark:text-sky-300',
    titleGradient: 'bg-gradient-to-r from-sky-600 to-blue-600 bg-clip-text text-transparent',
    ctaGradient: 'bg-gradient-to-r from-sky-600 to-blue-600',
    ctaSecondaryBorder: 'border-sky-300 dark:border-sky-600',
    ctaSecondaryText: 'text-sky-700 dark:text-sky-400',
    ctaSecondaryHover: 'hover:bg-sky-50 dark:hover:bg-sky-900/20',
    cardHover: 'group-hover:text-sky-600 dark:group-hover:text-sky-400',
  },
  fuchsia: {
    pageBg: 'bg-gradient-to-br from-fuchsia-50 via-white to-pink-50 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900',
    badgeBg: 'bg-fuchsia-100 dark:bg-fuchsia-900/40',
    badgeText: 'text-fuchsia-700 dark:text-fuchsia-300',
    titleGradient: 'bg-gradient-to-r from-fuchsia-600 to-pink-600 bg-clip-text text-transparent',
    ctaGradient: 'bg-gradient-to-r from-fuchsia-600 to-pink-600',
    ctaSecondaryBorder: 'border-fuchsia-300 dark:border-fuchsia-600',
    ctaSecondaryText: 'text-fuchsia-700 dark:text-fuchsia-400',
    ctaSecondaryHover: 'hover:bg-fuchsia-50 dark:hover:bg-fuchsia-900/20',
    cardHover: 'group-hover:text-fuchsia-600 dark:group-hover:text-fuchsia-400',
  },
}

export interface HubExamSection {
  /** e.g., "Format" */
  heading: string
  bullets: string[]
}

export interface HubExamInfo {
  title: string
  sections: HubExamSection[]
}

export interface CourseHubProps {
  courseSlug: string
  courseName: string
  courseDescription: string
  /** Hero subtitle / marketing line */
  tagline: string
  /** Optional badge text. Defaults to "Free for All Students" */
  badgeLabel?: string
  /** Hero CTAs */
  primaryCta: { href: string; label: string }
  secondaryCta?: { href: string; label: string }
  /** Final "get started" CTA href; defaults to primaryCta.href */
  finalCtaHref?: string
  finalCtaLabel?: string
  accent: HubAccent
  features: HubFeature[]
  units: HubUnit[]
  /** Optional exam info panel; show "About the … Exam" when provided */
  exam?: HubExamInfo
}

/**
 * Derive a guided "Start Here" path from the hub's own features. Each step
 * reuses a real feature's href, so links are always valid; steps whose feature
 * is absent are simply skipped. Order: assess → learn → practice.
 */
function deriveStartHereSteps(features: HubFeature[]) {
  const byIcon = (icon: HubIconName) => features.find(f => f.icon === icon)
  const firstOf = (...icons: HubIconName[]) => {
    for (const i of icons) {
      const f = byIcon(i)
      if (f) return f
    }
    return undefined
  }

  const assess = firstOf('diagnostic')
  const learn = firstOf('lessons', 'studyPlan')
  const practice = firstOf('practice', 'frq', 'exitQuiz', 'daily', 'fullExam')

  const steps: Array<{ label: string; sub: string; href: string }> = []
  if (assess) steps.push({ label: 'Take the diagnostic', sub: 'Find your starting point', href: assess.href })
  if (learn) steps.push({ label: 'Learn the material', sub: 'Work through the lessons', href: learn.href })
  if (practice) steps.push({ label: 'Practice & test yourself', sub: 'Lock in what you learned', href: practice.href })
  return steps
}

export function CourseHub(props: CourseHubProps) {
  const a = ACCENTS[props.accent]
  const finalCtaHref = props.finalCtaHref ?? props.primaryCta.href
  const finalCtaLabel = props.finalCtaLabel ?? 'Get Started Free'
  const startHereSteps = deriveStartHereSteps(props.features)
  // A course with a diagnostic gets the one personalized "Start here" block
  // (client-fetched, so this page stays static); others keep the static steps.
  const diagnosticCourse = courseDiagnosticForHref(props.primaryCta.href)

  return (
    <div className={`min-h-screen ${a.pageBg}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            courseJsonLd({
              title: props.courseName,
              description: props.courseDescription,
              slug: props.courseSlug,
              canonicalPath: courseHubPaths[props.courseSlug],
            }),
          ),
        }}
      />

      <section className="container py-12 sm:py-20">
        <div className="mx-auto max-w-4xl text-center">
          <div className={`mb-4 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-semibold ${a.badgeBg} ${a.badgeText}`}>
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            {props.badgeLabel ?? 'Free for All Students'}
          </div>
          <h1 className="mb-4 text-4xl font-black tracking-tight text-gray-900 sm:text-5xl md:text-6xl dark:text-white">
            Master <span className={a.titleGradient}>{props.courseName}</span>
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-gray-600 sm:text-xl dark:text-gray-400">{props.tagline}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href={props.primaryCta.href}
              className={`rounded-xl px-8 py-3.5 text-lg font-semibold text-white shadow-lg transition hover:shadow-xl ${a.ctaGradient}`}
            >
              {props.primaryCta.label}
            </Link>
            {props.secondaryCta ? (
              <Link
                href={props.secondaryCta.href}
                className={`rounded-xl border-2 px-8 py-3.5 text-lg font-semibold transition ${a.ctaSecondaryBorder} ${a.ctaSecondaryText} ${a.ctaSecondaryHover}`}
              >
                {props.secondaryCta.label}
              </Link>
            ) : null}
          </div>
        </div>
      </section>

      {diagnosticCourse && (
        <CourseStudyPlan
          courseKey={diagnosticCourse.key}
          courseSlug={classPlanCourse(diagnosticCourse.key)?.courseSlug}
          diagnosticHref={props.primaryCta.href}
        />
      )}

      {/* Guided "Start Here" path — gives a new student an obvious first move
          instead of a wall of feature cards. Only for hubs without a
          diagnostic, and only when we can resolve at least two ordered steps
          from the hub's features. */}
      {!diagnosticCourse && startHereSteps.length >= 2 && (
        <section className="container pb-4">
          <div className="mx-auto max-w-5xl">
            <div className={`rounded-2xl border ${a.ctaSecondaryBorder} bg-white/60 p-6 dark:bg-gray-800/40`}>
              <div className="mb-5 flex items-center gap-2">
                <span className="text-xl">🧭</span>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">New here? Start in {startHereSteps.length} steps</h2>
              </div>
              <ol className="grid gap-4 sm:grid-cols-3">
                {startHereSteps.map((step, i) => (
                  <li key={step.href}>
                    <Link
                      href={step.href}
                      className="group flex h-full items-start gap-3 rounded-xl border border-gray-200 bg-white p-4 transition hover:shadow-md dark:border-gray-700 dark:bg-gray-900"
                    >
                      <span className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full text-sm font-bold text-white ${a.ctaGradient}`}>
                        {i + 1}
                      </span>
                      <span>
                        <span className={`block font-semibold text-gray-900 dark:text-white ${a.cardHover}`}>{step.label}</span>
                        <span className="block text-sm text-gray-600 dark:text-gray-400">{step.sub}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>
      )}

      {/* The course's tools as Learn / Practice / Test / Track (src/lib/course-nav.ts). */}
      <CourseTryQuestion course={props.courseSlug} />
      <CourseToolGrid
        courseSlug={props.courseSlug}
        heading={landingToolsHeading(courseLanding(props.courseSlug)?.key ?? '')}
        details={toolDetails(props.features)}
      />


      <CourseLessonList course={props.courseSlug} />


      {props.exam ? (
        <section className="container pb-16">
          <div className="mx-auto max-w-3xl rounded-2xl border border-gray-200 bg-white p-8 dark:border-gray-700 dark:bg-gray-800">
            <h2 className="mb-4 text-xl font-bold text-gray-900 dark:text-white">{props.exam.title}</h2>
            <div className="grid gap-6 text-sm text-gray-600 sm:grid-cols-2 dark:text-gray-400">
              {props.exam.sections.map(s => (
                <div key={s.heading}>
                  <h4 className="mb-2 font-semibold text-gray-800 dark:text-gray-200">{s.heading}</h4>
                  <ul className="space-y-1">
                    {s.bullets.map(b => (
                      <li key={b}>• {b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="mt-6 text-center">
              <Link
                href={finalCtaHref}
                className={`inline-flex items-center gap-2 rounded-xl px-8 py-3 font-semibold text-white shadow transition hover:shadow-lg ${a.ctaGradient}`}
              >
                {finalCtaLabel}
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
            </div>
          </div>
        </section>
      ) : (
        <section className="container pb-16">
          <div className="mx-auto max-w-3xl text-center">
            <Link
              href={finalCtaHref}
              className={`inline-flex items-center gap-2 rounded-xl px-8 py-3 font-semibold text-white shadow transition hover:shadow-lg ${a.ctaGradient}`}
            >
              {finalCtaLabel}
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </div>
        </section>
      )}
      <CourseLandingGuide course={props.courseSlug} />
    </div>
  )
}
