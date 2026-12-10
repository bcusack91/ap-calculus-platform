import { RETIRED_COURSE_CATEGORIES } from '@/lib/course-includes'
import { MetadataRoute } from 'next'
import { isLegacyTopicSlug } from '@/lib/legacy-topic-redirects'
import { prisma } from '@/lib/prisma'
import { isThinTopic, isInteractiveIndexable } from '@/lib/topic-indexing'
import { isDuplicateTopic } from '@/lib/duplicate-topics'
import { hasInteractiveLesson } from '@/data/interactive-lessons/registry'
import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { topicHubs } from '@/data/topic-hubs'
import { CRAM_PLANS, CRAM_PLAN_COURSE_SLUGS } from '@/data/cram-plans'
import { courseHubPaths } from '@/data/course-metadata'
import { HELP_ARTICLE_LIST } from '@/data/help/articles'

export const revalidate = 3600 // Revalidate every hour

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://www.studymondo.com'
  
  // Static pages
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/editorial-standards`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.5,
    },
    // Help center: static, indexable how-to articles.
    {
      url: `${baseUrl}/help`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    ...HELP_ARTICLE_LIST.map((article) => ({
      url: `${baseUrl}/help/${article.slug}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
    {
      url: `${baseUrl}/pricing`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/search`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.6,
    },
    // /competitive redirects signed-out visitors (Googlebot) to /auth/signin —
    // a "Page with redirect" entry, so it is not submitted.
    // NOTE: /competitive/* sub-pages are auth-walled by middleware. Submitting
    // them in the sitemap causes Google to crawl the signin redirect, which
    // generates many "discovered/excluded by noindex" entries. Keep them out.
    {
      url: `${baseUrl}/flashcards`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    // SAT pages
    {
      url: `${baseUrl}/sat`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    // SAT guides + the Bluebook companion (static shells)
    ...['/sat/bluebook', '/sat/desmos-guide', '/sat/digital-sat-guide'].map((p) => ({
      url: `${baseUrl}${p}`,
      lastModified: new Date('2026-10-12'),
      changeFrequency: 'monthly' as const,
      priority: 0.85,
    })),
    {
      url: `${baseUrl}/sat-grid-in`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/sat-reading-practice`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/act-practice/full-length`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    // MCAT passage-based surfaces
    {
      url: `${baseUrl}/mcat-full-length`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/mcat-cars`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    ...['mcat-chem-phys', 'mcat-bio-biochem', 'mcat-psych-soc', 'mcat-reference'].map((slug) => ({
      url: `${baseUrl}/${slug}`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.85,
    })),
    // ASVAB hub + the public AFQT calculator
    ...['/asvab', '/asvab-afqt-calculator'].map((p) => ({
      url: `${baseUrl}${p}`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    })),
    // PSAT landing page
    {
      url: `${baseUrl}/psat`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/psat-selection-index`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    // Chemistry tools
    {
      url: `${baseUrl}/periodic-table`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/ap-chem-labs`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    // Additional pages
    // NOTE: /dashboard, /onboarding, /join-class, /teacher are auth-walled by
    // middleware and noindexed via their layout. Submitting them creates a
    // sitemap-wide "excluded by noindex" warning in Search Console.
    {
      url: `${baseUrl}/topics`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/premium`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/hubs`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    // AP course landing pages
    ...([
      'ap-biology', 'ap-calculus-ab', 'ap-calculus-bc', 'ap-chemistry', 'ap-statistics',
      'ap-psychology', 'ap-physics-1', 'ap-physics-2', 'ap-physics-c-mechanics', 'ap-physics-c-em',
      'ap-human-geography', 'ap-us-government', 'ap-world-history', 'ap-us-history',
      'ap-macroeconomics', 'ap-microeconomics', 'ap-african-american-studies',
      'ap-english-literature', 'ap-english-language', 'ap-environmental-science',
      'ap-computer-science-a', 'ap-cs-principles',
    ] as const).map(slug => ({
      url: `${baseUrl}/${slug}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    })),
    // All diagnostic pages
    // NOTE: the calculus diagnostics are canonically /calcab-diagnostic and
    // /calcbc-diagnostic — next.config.ts 301s the /ap-calc{ab,bc}-diagnostic
    // aliases to them, so the sitemap must emit the canonical targets.
    ...([
      'ap-bio', 'calcab', 'calcbc', 'ap-chem', 'ap-stats', 'ap-psych',
      'ap-physics1', 'ap-physics2', 'ap-physics-c-mech', 'ap-physics-c-em', 'ap-precalculus',
      'ap-human-geo', 'ap-us-gov', 'ap-world-history', 'ap-us-history',
      'ap-macro', 'ap-micro', 'ap-african-american-studies',
      'ap-english-lit', 'ap-english-lang', 'ap-enviro', 'ap-csa', 'ap-csp',
      'sat', 'act', 'mcat', 'asvab', 'algebra1', 'algebra2', 'geometry',
      'grade8-math', 'prealgebra', 'ochem',
    ] as const).map(slug => ({
      url: `${baseUrl}/${slug}-diagnostic`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.85,
    })),
    // All daily question pages
    ...([
      'ap-bio', 'ap-calcab', 'ap-calcbc', 'ap-chem', 'ap-stats', 'ap-psych',
      'ap-physics1', 'ap-physics2', 'ap-physics-c-mech', 'ap-physics-c-em', 'ap-precalculus',
      'ap-human-geo', 'ap-us-gov', 'ap-world-history', 'ap-us-history',
      'ap-macro', 'ap-micro', 'ap-african-american-studies',
      'ap-english-lit', 'ap-english-lang', 'ap-enviro', 'ap-csa', 'ap-csp',
      'sat', 'act', 'mcat', 'asvab', 'algebra1', 'algebra2', 'geometry',
      // grade8-math & prealgebra omitted: no unique SEO body exists for those
      // subjects yet, so their daily-question pages stay out of the sitemap
      // until they have substantive content (avoids thin/scaled-content signal).
      'ochem',
    ] as const).map(slug => ({
      url: `${baseUrl}/${slug}-daily-question`,
      lastModified: new Date(),
      changeFrequency: 'daily' as const,
      priority: 0.8,
    })),
    // All score predictor pages
    ...([
      'ap-bio', 'ap-calcab', 'ap-calcbc', 'ap-chem', 'ap-stats', 'ap-psych',
      'ap-physics1', 'ap-physics2', 'ap-physics-c-mech', 'ap-physics-c-em', 'ap-precalculus',
      'ap-human-geo', 'ap-us-gov', 'ap-world-history', 'ap-us-history',
      'ap-macro', 'ap-micro', 'ap-african-american-studies',
      'ap-english-lit', 'ap-english-lang', 'ap-enviro', 'ap-csa', 'ap-csp',
      'sat', 'act', 'mcat', 'asvab', 'algebra1', 'algebra2', 'geometry',
      'grade8-math', 'prealgebra', 'ochem',
    ] as const).map(slug => ({
      url: `${baseUrl}/${slug}-score-predictor`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    })),
    // Study plan pages
    ...([
      'ap-bio', 'ap-calcab', 'ap-calcbc', 'ap-chem', 'ap-stats', 'ap-psych',
      'ap-physics1', 'ap-physics2', 'ap-physics-c-mech', 'ap-physics-c-em', 'ap-precalc',
      'ap-human-geo', 'ap-us-gov', 'ap-world-history', 'ap-us-history',
      'ap-macro', 'ap-micro', 'ap-african-american-studies',
      'ap-english-lit', 'ap-english-lang', 'ap-enviro', 'ap-csa', 'ap-csp',
      'sat', 'mcat', 'act', 'psat', 'asvab',
      // Non-AP math course plans
      'algebra1', 'algebra2', 'geometry', 'grade8-math', 'prealgebra',
      // Organic chemistry
      'ochem1', 'ochem2',
    ] as const).map(slug => ({
      url: `${baseUrl}/${slug}-study-plans`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    })),
    // Practice test pages
    ...([
      'ap-bio', 'ap-calcab', 'ap-calcbc', 'ap-chem', 'ap-stats', 'ap-psych',
      'ap-physics1', 'ap-physics2', 'ap-physics-c-mech', 'ap-physics-c-em', 'ap-precalc',
      'ap-human-geo', 'ap-us-gov', 'ap-world-history', 'ap-us-history',
      'ap-macro', 'ap-micro', 'ap-african-american-studies',
      'ap-english-lit', 'ap-english-lang', 'ap-enviro', 'ap-csa', 'ap-csp',
      'sat', 'mcat', 'act', 'psat', 'asvab',
      // Non-AP math practice tests
      'algebra1', 'algebra2', 'geometry', 'grade8-math', 'prealgebra',
      // Organic chemistry
      'ochem1', 'ochem2',
    ] as const).map(slug => ({
      url: `${baseUrl}/${slug}-practice`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.85,
    })),
    // FRQ pages
    ...([
      'ap-bio', 'ap-calc-ab', 'ap-calc-bc', 'ap-chem', 'ap-stats', 'ap-psych',
      'ap-physics1', 'ap-physics2', 'ap-physics-c-mech', 'ap-physics-c-em', 'ap-precalc',
      'ap-human-geo', 'ap-us-gov', 'ap-world-history', 'ap-us-history',
      'ap-macro', 'ap-micro', 'ap-african-american-studies',
      'ap-english-lit', 'ap-english-lang', 'ap-enviro', 'ap-csa',
    ] as const).map(slug => ({
      url: `${baseUrl}/${slug}-frq`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.85,
    })),
    // Unit test pages (every *-unit-tests route dir under src/app)
    ...([
      'ap-aas', 'ap-bio', 'ap-calcab', 'ap-calcbc', 'ap-chem', 'ap-csa', 'ap-csp',
      'ap-english-lang', 'ap-english-lit', 'ap-enviro', 'ap-human-geo',
      'ap-macro', 'ap-micro', 'ap-physics1', 'ap-physics2', 'ap-precalc',
      'ap-psych', 'ap-stats', 'ap-us-gov', 'ap-us-history', 'ap-world-history',
      // Newly added: Physics C, non-AP math, and the two flagship test-prep tracks
      'ap-physics-c-mech', 'ap-physics-c-em', 'algebra1', 'algebra2', 'geometry',
      'grade8-math', 'prealgebra', 'sat', 'mcat', 'act', 'psat', 'asvab',
      'ochem1', 'ochem2',
    ] as const).map(slug => ({
      url: `${baseUrl}/${slug}-unit-tests`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.85,
    })),
    // Grade-level / foundational math hub pages
    ...([
      'grade-4-math', 'grade-5-math', 'grade-6-math', 'grade-7-math', 'grade-8-math',
      'pre-algebra', 'geometry', 'algebra-1', 'algebra-2',
    ] as const).map(slug => ({
      url: `${baseUrl}/${slug}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    })),
  ]

  // Course pages
  const courses = await prisma.course.findMany({
    select: { slug: true, updatedAt: true },
    orderBy: { order: 'asc' },
  }).catch((error) => {
    console.warn('Sitemap: courses unavailable, continuing with static pages only.', error)
    return []
  })

  // Only emit /courses/[slug] for courses WITHOUT a dedicated hub page.
  // Courses in courseHubPaths canonicalize to their hub URL (which the static
  // list above already covers), so submitting the /courses/ duplicate would
  // create "duplicate, submitted URL not selected as canonical" noise.
  const coursePages: MetadataRoute.Sitemap = courses
    .filter((course) => !(course.slug in courseHubPaths))
    .map((course) => ({
      url: `${baseUrl}/courses/${course.slug}`,
      lastModified: course.updatedAt,
      changeFrequency: 'weekly',
      priority: 0.9,
    }))

  // Topic pages. We only need each topic's textContent LENGTH (not the body) to
  // apply the thin-content filter, so measure it in SQL rather than streaming
  // every topic's full text into the sitemap build. Counts mirror the relations
  // the typed _count used: ExampleProblem rows and child (sub)topics.
  const topics = await prisma.$queryRaw<
    Array<{ slug: string; updatedAt: Date; textlen: number; examplecount: number; subtopiccount: number }>
  >`
    SELECT t.slug AS slug,
           t."updatedAt" AS "updatedAt",
           length(btrim(t."textContent"))::int AS textlen,
           (SELECT count(*)::int FROM "ExampleProblem" ep WHERE ep."topicId" = t.id) AS examplecount,
           (SELECT count(*)::int FROM "Topic" st WHERE st."parentTopicId" = t.id) AS subtopiccount
    FROM "Topic" t
    ORDER BY t."order" ASC`.catch((error) => {
    console.warn('Sitemap: topics unavailable, continuing with static pages only.', error)
    return [] as Array<{ slug: string; updatedAt: Date; textlen: number; examplecount: number; subtopiccount: number }>
  })

  const countsOf = (topic: { textlen: number; examplecount: number; subtopiccount: number }) => ({
    textLength: topic.textlen ?? 0,
    exampleCount: topic.examplecount,
    subtopicCount: topic.subtopiccount,
  })

  const topicPages: MetadataRoute.Sitemap = topics
    // Redirected legacy slugs still exist as Topic rows; never submit a URL
    // that answers 308 (Search Console: "Page with redirect").
    .filter((topic) => !isLegacyTopicSlug(topic.slug))
    // The weaker twin of a duplicated concept is noindexed by its page.
    .filter((topic) => !isDuplicateTopic(topic.slug))
    // Exclude genuinely thin topics — these are noindexed in the page metadata,
    // so submitting them would create "submitted but excluded by noindex"
    // warnings. Keep this rule in sync with generateMetadata in
    // src/app/topics/[slug]/page.tsx.
    .filter((topic) => !isThinTopic(countsOf(topic)))
    .map((topic) => ({
      url: `${baseUrl}/topics/${topic.slug}`,
      lastModified: topic.updatedAt,
      changeFrequency: 'weekly',
      priority: 0.8,
    }))

  // Category pages
  const categories = await prisma.category.findMany({
    select: { slug: true, updatedAt: true, _count: { select: { topics: true } } },
    orderBy: { order: 'asc' },
  }).catch((error) => {
    console.warn('Sitemap: categories unavailable, continuing with static pages only.', error)
    return []
  })

  // Empty categories are noindexed by their page metadata ("Excluded by
  // noindex" if submitted).
  const categoryPages: MetadataRoute.Sitemap = categories
    .filter((category) => category._count.topics > 0)
    // Retired calculus / precalculus units 308 (next.config.ts) until the
    // restructure scripts delete the rows.
    .filter((category) => !Object.prototype.hasOwnProperty.call(RETIRED_COURSE_CATEGORIES, category.slug))
    .map((category) => ({
    url: `${baseUrl}/categories/${category.slug}`,
    lastModified: category.updatedAt,
    changeFrequency: 'weekly',
    priority: 0.7,
  }))

  // Interactive lesson pages (server-rendered with full SEO content).
  // The interactive route applies `robots: { index: false }` for any topic
  // that has neither a registered interactive lesson nor dynamic textContent
  // (see src/app/topics/[slug]/interactive/page.tsx), so we only include the
  // slugs that actually have content.
  //
  // IMPORTANT: source these from real DB Topic slugs (the `topics` query above),
  // not from the registry keys. Registry keys are internal lesson identifiers
  // that are not guaranteed to match a Topic.slug, so emitting them directly
  // produces /topics/<key>/interactive URLs that 404. Filtering DB slugs by
  // hasInteractiveLesson (which resolveSlug-normalizes) keeps only the ones
  // that actually resolve to a registered, indexable interactive lesson.
  const interactivePages: MetadataRoute.Sitemap = topics
    .filter((topic) => !isLegacyTopicSlug(topic.slug))
    .filter((topic) => !isDuplicateTopic(topic.slug))
    // One indexable URL per topic: the lesson is submitted only where the
    // topic page is a thin stub (src/lib/topic-indexing.ts). Everywhere else
    // the lesson page is noindexed and the topic page above is the entry.
    .filter((topic) => isInteractiveIndexable(hasInteractiveLesson(topic.slug), countsOf(topic)))
    .map((topic) => ({
      url: `${baseUrl}/topics/${topic.slug}/interactive`,
      lastModified: topic.updatedAt,
      changeFrequency: 'weekly',
      priority: 0.85,
    }))

  const topicHubPages: MetadataRoute.Sitemap = topicHubs.map((hub) => ({
    url: `${baseUrl}/hubs/${hub.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 0.78,
  }))

  // Flashcard study pages (/flashcards/[slug]) are noindexed via
  // src/app/flashcards/[slug]/layout.tsx (canonical points back to the topic
  // page). Submitting them in the sitemap would create one
  // "submitted but excluded by noindex" warning per topic.
  const flashcardPages: MetadataRoute.Sitemap = []

  // Leaderboard page
  const leaderboardPage: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/leaderboard`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.6,
    },
  ]

  // Blog pages
  const blogDir = path.join(process.cwd(), 'content/blog')
  let blogPages: MetadataRoute.Sitemap = []
  if (fs.existsSync(blogDir)) {
    const blogFiles = fs.readdirSync(blogDir).filter((f) => f.endsWith('.mdx'))
    blogPages = [
      {
        url: `${baseUrl}/blog`,
        lastModified: new Date(),
        changeFrequency: 'weekly',
        priority: 0.8,
      },
      ...blogFiles.map((filename) => {
        const filePath = path.join(blogDir, filename)
        const fileContent = fs.readFileSync(filePath, 'utf-8')
        const { data } = matter(fileContent)
        return {
          url: `${baseUrl}/blog/${filename.replace(/\.mdx$/, '')}`,
          lastModified: data.date ? new Date(data.date) : new Date(),
          changeFrequency: 'monthly' as const,
          priority: 0.7,
        }
      }),
    ]
  }

  // Cram plan landing pages (only include those with an MDX file present)
  const cramPlanDir = path.join(process.cwd(), 'content/cram-plans')
  const cramPlanPages: MetadataRoute.Sitemap = []
  if (fs.existsSync(cramPlanDir)) {
    for (const courseSlug of CRAM_PLAN_COURSE_SLUGS) {
      for (const plan of CRAM_PLANS) {
        const filePath = path.join(cramPlanDir, courseSlug, `${plan.slug}.mdx`)
        if (fs.existsSync(filePath)) {
          cramPlanPages.push({
            url: `${baseUrl}/courses/${courseSlug}/cram/${plan.slug}`,
            lastModified: new Date(),
            changeFrequency: 'monthly' as const,
            priority: 0.75,
          })
        }
      }
    }
  }

  return [...staticPages, ...coursePages, ...topicPages, ...interactivePages, ...topicHubPages, ...categoryPages, ...flashcardPages, ...leaderboardPage, ...blogPages, ...cramPlanPages]
}
