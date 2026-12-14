import type { Metadata } from "next";
import { COURSE_COUNT, TOPIC_COUNT_LABEL } from "@/lib/site-stats";
import { prisma } from "@/lib/prisma";
import { courseMeta, defaultCourseMeta, sectionOrder, sectionAnchor, getCourseHref } from "@/data/course-metadata";
import LandingSocialProof from "@/components/landing/LandingSocialProof";
import TrackedLink from '@/components/TrackedLink'
import {
  GraduationCap, Landmark, PencilRuler, Stethoscope, Medal, Calculator, Target, Route, Trophy, FileText, Layers,
  BookOpen, ClipboardCheck, Award, Swords, Link2, Bot, School, ClipboardList, Users, CheckCircle2,
} from 'lucide-react'

export const revalidate = 3600; // ISR: revalidate every hour

export const metadata: Metadata = {
  title: "StudyMondo: AP, SAT, ACT, MCAT and ASVAB Prep",
  description:
    `Prepare for ${COURSE_COUNT} courses and exams: every AP subject, the SAT, ACT, MCAT and ASVAB, plus math from Grade 4 up. Diagnostics, interactive lessons, flashcards and practice tests across ${TOPIC_COUNT_LABEL} topics. Free to start.`,
  // The homepage's own canonical (the root layout no longer sets one — see the
  // note there). Relative URL resolves against the root metadataBase.
  alternates: { canonical: "/" },
};

const defaultMeta = defaultCourseMeta;

// Goal-first entry tiles: students arrive with an exam in mind, not a course
// catalog. Each tile deep-links into the canonical browse surface (/topics) at
// the matching section anchor, or straight to a dedicated hub. Six tiles so the
// breadth (humanities, ASVAB, middle-school math) is visible at a glance.
const GOAL_TILES = [
  {
    href: `/topics#${sectionAnchor('AP Sciences')}`,
    Icon: GraduationCap,
    title: 'AP math & science',
    desc: 'Calculus, physics, chemistry, biology, statistics and more: lessons, FRQs, unit tests',
  },
  {
    href: `/topics#${sectionAnchor('AP Social Sciences')}`,
    Icon: Landmark,
    title: 'AP history, English & more',
    desc: 'US and World History, Government, Psychology, Economics, English, Computer Science',
  },
  {
    href: `/topics#${sectionAnchor('Test Prep')}`,
    Icon: PencilRuler,
    title: 'SAT® · ACT® · PSAT',
    desc: 'Diagnostics, one-hour topics and full-length practice tests with score estimates',
  },
  {
    href: '/mcat',
    Icon: Stethoscope,
    title: 'MCAT®',
    desc: 'All four sections, passage practice, video lessons and full-length exams',
  },
  {
    href: '/asvab',
    Icon: Medal,
    title: 'ASVAB',
    desc: 'Every subtest, with an AFQT estimate and a study plan',
  },
  {
    href: `/topics#${sectionAnchor('Middle School Math (Grades 4-8)')}`,
    Icon: Calculator,
    title: 'Math, Grades 4 to 12',
    desc: 'From fractions to precalculus, one step at a time',
  },
] as const;

// Curated shortlist for the "Most popular" card grid; the full catalog lives at
// /topics (and as the compact link list below). Order matters; first 8 that
// exist in the DB render.
const POPULAR_SLUGS = [
  'ap-calculus-ab', 'ap-biology', 'sat', 'ap-us-history',
  'ap-chemistry', 'mcat', 'ap-psychology', 'ap-physics-1',
  'ap-calculus-bc', 'ap-statistics',
];

const HOW_IT_WORKS = [
  {
    Icon: Target,
    step: '1',
    title: 'Find your gaps',
    desc: 'A short diagnostic pinpoints exactly what you know and what needs work.',
  },
  {
    Icon: Route,
    step: '2',
    title: 'Follow your plan',
    desc: 'Lessons and spaced-repetition flashcards target your weak spots first.',
  },
  {
    Icon: Trophy,
    step: '3',
    title: 'Prove it',
    desc: 'Exit quizzes, unit tests and full-length practice exams show how ready you are.',
  },
] as const;

const TEACHER_POINTS = [
  { Icon: School, text: 'Create a class and share a join code' },
  { Icon: ClipboardList, text: 'Assign lessons, diagnostics and practice tests' },
  { Icon: Users, text: 'See who needs help, question by question' },
  { Icon: CheckCircle2, text: 'A gradebook that fills itself in' },
] as const;

export default async function Home() {
  const dbCourses = await prisma.course.findMany({
    select: { slug: true, name: true, icon: true, description: true },
    orderBy: { order: 'asc' },
  }).catch((error) => {
    console.warn('Homepage courses unavailable at build time; rendering without DB courses.', error)
    return []
  });

  // Merge DB data with presentational metadata and group by section
  const coursesBySection: Record<string, { slug: string; name: string; icon: string; description: string; gradient: string }[]> = {};

  for (const course of dbCourses) {
    const meta = courseMeta[course.slug] ?? defaultMeta;
    const section = meta.section;
    if (!coursesBySection[section]) coursesBySection[section] = [];
    coursesBySection[section].push({
      slug: course.slug,
      name: course.name,
      icon: course.icon ?? meta.icon,
      description: course.description || meta.description,
      gradient: meta.gradient,
    });
  }

  // Sort sections in the defined order
  const orderedSections = Object.entries(coursesBySection).sort(
    ([a], [b]) => (sectionOrder.indexOf(a) === -1 ? 999 : sectionOrder.indexOf(a)) - (sectionOrder.indexOf(b) === -1 ? 999 : sectionOrder.indexOf(b))
  );

  const bySlug = new Map(dbCourses.map((c) => [c.slug, c]));
  const popularCourses = POPULAR_SLUGS
    .map((slug) => bySlug.get(slug))
    .filter((c): c is NonNullable<typeof c> => Boolean(c))
    .slice(0, 8)
    .map((course) => {
      const meta = courseMeta[course.slug] ?? defaultMeta;
      return {
        slug: course.slug,
        name: course.name,
        icon: course.icon ?? meta.icon,
        description: course.description || meta.description,
        gradient: meta.gradient,
      };
    });

  const totalCourses = dbCourses.length;
  return (
    <div className="flex flex-col">
      {/* JSON-LD structured data is already injected globally via layout.tsx — no duplicates needed here */}

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-accent-subtle via-white to-accent-subtle dark:from-accent-subtle dark:via-gray-950 dark:to-accent-subtle py-20 sm:py-28">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <span className="flex justify-center mb-6">
              {/* Mascot: Smiling Book SVG */}
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="56" height="56" aria-hidden="true">
                <rect width="64" height="64" rx="14" fill="url(#brandGradHero)"/>
                <defs>
                  <linearGradient id="brandGradHero" x1="0" x2="1" y1="0" y2="1">
                    {/* stop-color must be a CSS property for var() to resolve —
                        as an SVG attribute it is invalid and renders black. */}
                    <stop offset="0%" style={{ stopColor: 'var(--accent)' }}/>
                    <stop offset="100%" style={{ stopColor: 'var(--accent-secondary)' }}/>
                  </linearGradient>
                </defs>
                <rect x="14" y="20" width="36" height="24" rx="5" fill="#fff" stroke="var(--accent)" strokeWidth="2"/>
                <rect x="18" y="24" width="28" height="16" rx="3" style={{ fill: 'var(--accent-light)' }}/>
                <path d="M18 24 Q32 29 46 24" fill="none" stroke="var(--accent)" strokeWidth="1.5"/>
                <ellipse cx="26" cy="33" rx="2.5" ry="3" fill="var(--accent)"/>
                <ellipse cx="38" cy="33" rx="2.5" ry="3" fill="var(--accent)"/>
                <path d="M27 39 Q32 42.5 37 39" stroke="var(--accent)" strokeWidth="1.5" fill="none"/>
              </svg>
            </span>
            <p className="text-sm font-semibold tracking-wide uppercase text-accent-hover dark:text-accent-muted">
              AP® · SAT® · ACT® · MCAT® · ASVAB · Math from Grade 4
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-6xl gradient-text-accessible bg-gradient-to-r from-accent to-accent-secondary">
              One place to prepare for every exam
            </h1>
            <p className="mt-5 text-lg leading-8 text-gray-700 dark:text-gray-300">
              A short diagnostic finds your gaps. Then lessons, flashcards and practice tests take you
              to the score you want. Free, with no ads.
            </p>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
              {COURSE_COUNT} courses · {TOPIC_COUNT_LABEL} topics · free for teachers
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              <TrackedLink
                href="/auth/signup"
                eventName="homepage_cta_click"
                eventParams={{ destination: '/auth/signup', cta_name: 'get_started_free', cta_type: 'primary', page_template: 'homepage', location: 'hero' }}
                className="rounded-lg px-6 py-3 text-base font-semibold text-white bg-gradient-to-r from-accent to-accent-secondary hover:from-accent-hover hover:to-accent-secondary-hover shadow-lg hover:shadow-xl transition-all"
              >
                Get started free
              </TrackedLink>
              <TrackedLink
                href="/topics"
                eventName="homepage_cta_click"
                eventParams={{ destination: '/topics', cta_name: 'browse_courses', cta_type: 'secondary', page_template: 'homepage', location: 'hero' }}
                className="rounded-lg px-6 py-3 text-base font-semibold text-accent-hover dark:text-accent-muted bg-white/70 dark:bg-gray-800/70 border border-accent-light dark:border-accent-light hover:bg-white dark:hover:bg-gray-800 transition-all"
              >
                Browse courses
              </TrackedLink>
            </div>
            {/* Social proof: real usage only (bots excluded server-side); hidden until the numbers are worth showing */}
            <LandingSocialProof />
          </div>
        </div>
      </section>

      {/* Instructor credentials (owner-approved, 2026-12-14) */}
      <section aria-label="Who writes the courses" className="border-y border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 py-5">
        <div className="container">
          <div className="mx-auto flex max-w-4xl flex-col items-center justify-center gap-3 text-center sm:flex-row sm:gap-6 sm:text-left">
            <Award className="h-8 w-8 shrink-0 text-accent dark:text-accent-muted" aria-hidden />
            <p className="text-sm text-gray-700 dark:text-gray-300 sm:text-base">
              <span className="font-semibold text-gray-900 dark:text-white">Written and taught by a working tutor</span>{' '}
              who scored <span className="font-semibold text-gray-900 dark:text-white">517 on the MCAT®</span> and a{' '}
              <span className="font-semibold text-gray-900 dark:text-white">perfect 1600 on the SAT®</span>.
            </p>
          </div>
        </div>
      </section>

      {/* Goal tiles: pick your target exam, skip the catalog */}
      <section className="py-14 sm:py-16 bg-white dark:bg-gray-950">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center mb-10">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
              What are you studying for?
            </h2>
          </div>
          <div className="mx-auto max-w-5xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {GOAL_TILES.map(({ href, Icon, title, desc }) => (
              <TrackedLink
                key={title}
                href={href}
                eventName="homepage_cta_click"
                eventParams={{ destination: href, cta_name: `goal_${title.toLowerCase().replace(/[^a-z]+/g, '_')}`, cta_type: 'goal_tile', page_template: 'homepage', location: 'goal_tiles' }}
                className="group flex flex-col rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 p-6 shadow-sm transition-all hover:shadow-xl hover:-translate-y-0.5 hover:border-transparent"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-gradient-br text-white">
                  <Icon className="w-6 h-6" aria-hidden />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">{title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">{desc}</p>
              </TrackedLink>
            ))}
          </div>
        </div>
      </section>

      {/* How it works: the actual differentiator, told in three steps */}
      <section className="py-14 sm:py-16 bg-gray-50 dark:bg-gray-900">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center mb-10">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
              How it works
            </h2>
          </div>
          <div className="mx-auto max-w-4xl grid grid-cols-1 md:grid-cols-3 gap-6">
            {HOW_IT_WORKS.map(({ Icon, step, title, desc }) => (
              <div key={step} className="relative rounded-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent text-white">
                    <Icon className="w-5 h-5" aria-hidden />
                  </div>
                  <span className="text-sm font-bold uppercase tracking-wide text-accent dark:text-accent-muted">Step {step}</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">{title}</h3>
                <p className="text-sm leading-6 text-gray-600 dark:text-gray-400">{desc}</p>
              </div>
            ))}
          </div>
          {/* Formats strip: folds the old "Features" section into one line */}
          <div className="mx-auto max-w-4xl mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-medium text-gray-700 dark:text-gray-300">
            <span className="inline-flex items-center gap-1.5">
              <FileText className="w-4 h-4 text-accent dark:text-accent-muted" aria-hidden /> Notes and video lessons
            </span>
            <span className="inline-flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-accent dark:text-accent-muted" aria-hidden /> Interactive lessons
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-accent dark:text-accent-muted" aria-hidden /> Spaced-repetition flashcards
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ClipboardCheck className="w-4 h-4 text-accent dark:text-accent-muted" aria-hidden /> Practice problems &amp; full-length tests
            </span>
          </div>
        </div>
      </section>

      {/* Competitive hook: async challenge links work without both players online */}
      <section className="py-14 sm:py-16 bg-white dark:bg-gray-950">
        <div className="container">
          <div className="mx-auto grid max-w-5xl items-center gap-8 rounded-3xl border border-gray-200 dark:border-gray-700 bg-gradient-to-br from-accent-subtle to-white dark:from-gray-900 dark:to-gray-950 p-8 sm:p-10 md:grid-cols-[1.2fr_1fr]">
            <div>
              <p className="text-sm font-bold uppercase tracking-wide text-accent-hover dark:text-accent-muted">Competitive mode</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
                Challenge a friend, no account needed
              </h2>
              <p className="mt-3 text-gray-700 dark:text-gray-300">
                Send a link. Your friend answers the same questions whenever they are free, and you both
                see who won. Nobody online? Race a practice bot right now.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <TrackedLink
                  href="/competitive"
                  eventName="homepage_cta_click"
                  eventParams={{ destination: '/competitive', cta_name: 'challenge_a_friend', cta_type: 'secondary', page_template: 'homepage', location: 'competitive_hook' }}
                  className="inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-accent to-accent-secondary hover:from-accent-hover hover:to-accent-secondary-hover transition-all"
                >
                  <Swords className="h-4 w-4" aria-hidden /> Start a challenge
                </TrackedLink>
              </div>
            </div>
            <ul className="space-y-3 text-sm text-gray-700 dark:text-gray-300">
              <li className="flex items-start gap-3 rounded-xl bg-white/80 dark:bg-gray-800/80 p-4 border border-gray-200 dark:border-gray-700">
                <Link2 className="mt-0.5 h-5 w-5 shrink-0 text-accent dark:text-accent-muted" aria-hidden />
                <span><span className="font-semibold text-gray-900 dark:text-white">Share a link</span> by text or group chat</span>
              </li>
              <li className="flex items-start gap-3 rounded-xl bg-white/80 dark:bg-gray-800/80 p-4 border border-gray-200 dark:border-gray-700">
                <Swords className="mt-0.5 h-5 w-5 shrink-0 text-accent dark:text-accent-muted" aria-hidden />
                <span><span className="font-semibold text-gray-900 dark:text-white">Same questions</span>, played on your own time</span>
              </li>
              <li className="flex items-start gap-3 rounded-xl bg-white/80 dark:bg-gray-800/80 p-4 border border-gray-200 dark:border-gray-700">
                <Bot className="mt-0.5 h-5 w-5 shrink-0 text-accent dark:text-accent-muted" aria-hidden />
                <span><span className="font-semibold text-gray-900 dark:text-white">Practice bots</span> are always there, clearly labelled</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Teachers */}
      <section className="py-14 sm:py-16 bg-gray-50 dark:bg-gray-900" aria-labelledby="teachers-heading">
        <div className="container">
          <div className="mx-auto grid max-w-5xl items-center gap-8 md:grid-cols-2">
            <div>
              <p className="text-sm font-bold uppercase tracking-wide text-accent-hover dark:text-accent-muted">For teachers</p>
              <h2 id="teachers-heading" className="mt-2 text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
                Free for teachers, built for real classes
              </h2>
              <p className="mt-3 text-gray-700 dark:text-gray-300">
                Put your students on the same lessons and practice they would use at home, and see exactly
                where each one is stuck.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <TrackedLink
                  href="/auth/signup?role=teacher"
                  eventName="homepage_cta_click"
                  eventParams={{ destination: '/auth/signup?role=teacher', cta_name: 'teacher_signup', cta_type: 'primary', page_template: 'homepage', location: 'teachers' }}
                  className="rounded-lg px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-accent to-accent-secondary hover:from-accent-hover hover:to-accent-secondary-hover transition-all"
                >
                  Create a teacher account
                </TrackedLink>
                <TrackedLink
                  href="/for-teachers"
                  eventName="homepage_cta_click"
                  eventParams={{ destination: '/for-teachers', cta_name: 'for_teachers', cta_type: 'secondary', page_template: 'homepage', location: 'teachers' }}
                  className="rounded-lg px-5 py-2.5 text-sm font-semibold text-accent-hover dark:text-accent-muted border border-accent-light dark:border-accent-light bg-white dark:bg-gray-800 hover:bg-accent-subtle dark:hover:bg-gray-700 transition-colors"
                >
                  See how it works
                </TrackedLink>
              </div>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {TEACHER_POINTS.map(({ Icon, text }) => (
                <li key={text} className="flex items-start gap-3 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-4 text-sm font-medium text-gray-800 dark:text-gray-200">
                  <Icon className="mt-0.5 h-5 w-5 shrink-0 text-accent dark:text-accent-muted" aria-hidden />
                  {text}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Most popular courses — curated card grid; full catalog lives at /topics */}
      {popularCourses.length > 0 && (
        <section className="py-16 sm:py-20 bg-white dark:bg-gray-950">
          <div className="container">
            <div className="mx-auto max-w-7xl">
              <div className="flex flex-wrap items-end justify-between gap-3 mb-8">
                <div>
                  <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
                    Most popular
                  </h2>
                  <p className="mt-2 text-gray-600 dark:text-gray-400">Where most students start</p>
                </div>
                <TrackedLink
                  href="/topics"
                  eventName="homepage_cta_click"
                  eventParams={{ destination: '/topics', cta_name: 'browse_all_courses', cta_type: 'secondary', page_template: 'homepage', location: 'popular_courses' }}
                  className="text-sm font-semibold text-accent dark:text-accent-muted hover:underline"
                >
                  Browse all {totalCourses} courses →
                </TrackedLink>
              </div>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {popularCourses.map((course) => (
                  <TrackedLink
                    key={course.slug}
                    href={getCourseHref(course.slug)}
                    eventName="homepage_course_card_click"
                    eventParams={{
                      course_slug: course.slug,
                      course_name: course.name,
                      cta_type: 'course_card',
                      page_template: 'homepage',
                      section_name: 'Most popular',
                      destination: getCourseHref(course.slug),
                    }}
                    className="group relative flex flex-col rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 p-6 shadow-sm transition-all hover:shadow-xl hover:-translate-y-0.5 hover:border-transparent"
                  >
                    <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${course.gradient} opacity-0 transition-opacity group-hover:opacity-5`}></div>
                    <div className="relative">
                      <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${course.gradient} text-white text-2xl font-bold`}>
                        {course.icon}
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                        {course.name}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                        {course.description}
                      </p>
                      <div className="mt-3 flex items-center text-sm font-semibold">
                        <span className={`bg-gradient-to-r ${course.gradient} gradient-text-accessible`}>
                          Explore Course →
                        </span>
                      </div>
                    </div>
                  </TrackedLink>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Full catalog — one compact section-level link row each; the card
          browsing experience (and every course link) lives at /topics */}
      {orderedSections.length > 0 && (
        <section className="py-14 sm:py-16 bg-gray-50 dark:bg-gray-900">
          <div className="container">
            <div className="mx-auto max-w-5xl">
              <div className="flex flex-wrap items-end justify-between gap-3 mb-8">
                <h2 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                  All courses
                </h2>
                <TrackedLink
                  href="/topics"
                  eventName="homepage_cta_click"
                  eventParams={{ destination: '/topics', cta_name: 'full_catalog', cta_type: 'secondary', page_template: 'homepage', location: 'all_courses' }}
                  className="text-sm font-semibold text-accent dark:text-accent-muted hover:underline"
                >
                  Browse the full catalog →
                </TrackedLink>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {orderedSections.map(([sectionName, courses]) => (
                  <TrackedLink
                    key={sectionName}
                    href={`/topics#${sectionAnchor(sectionName)}`}
                    eventName="homepage_cta_click"
                    eventParams={{
                      destination: `/topics#${sectionAnchor(sectionName)}`,
                      cta_name: `section_${sectionAnchor(sectionName)}`,
                      cta_type: 'section_link',
                      page_template: 'homepage',
                      location: 'all_courses',
                    }}
                    className="group flex items-center justify-between gap-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-5 py-4 transition-colors hover:border-accent-muted"
                  >
                    <span className="font-semibold text-gray-900 dark:text-white group-hover:text-accent-hover dark:group-hover:text-accent-muted transition-colors">
                      {sectionName}
                    </span>
                    <span className="shrink-0 text-sm font-medium text-accent dark:text-accent-muted">
                      {courses.length} {courses.length === 1 ? 'course' : 'courses'} →
                    </span>
                  </TrackedLink>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

    </div>
  );
}
