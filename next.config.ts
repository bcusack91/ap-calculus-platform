import type { NextConfig } from "next";
import { LEGACY_TOPIC_REDIRECTS } from "./src/lib/legacy-topic-redirects";
import { RETIRED_ROUTE_REDIRECTS } from "./src/lib/retired-route-redirects";
import { RETIRED_AP_UNITS } from "./src/data/retired-ap-topics";
import { RETIRED_COURSE_CATEGORIES } from "./src/lib/course-includes";
import { withSentryConfig } from "@sentry/nextjs";
import withBundleAnalyzer from "@next/bundle-analyzer";
import createMDX from "@next/mdx";
import remarkMath from "remark-math";
import remarkGfm from "remark-gfm";
import remarkFrontmatter from "remark-frontmatter";
import rehypeKatex from "rehype-katex";

const analyzeBundles = withBundleAnalyzer({
  enabled: process.env.ANALYZE === "true",
});

// Live relay (live-relay/): the browser opens a WebSocket to it during slide
// presentations, so its host must be allowed by connect-src. Empty when unset.
// Video-lesson clips (video-cdn/): served from the R2 Worker when
// NEXT_PUBLIC_VIDEO_BASE_URL is set, so media-src must allow its origin.
const videoOrigin = (() => {
  const url = process.env.NEXT_PUBLIC_VIDEO_BASE_URL;
  if (!url) return "";
  try {
    return ` ${new URL(url).origin}`;
  } catch {
    return "";
  }
})();

const liveRelayOrigin = (() => {
  const url = process.env.NEXT_PUBLIC_LIVE_RELAY_URL;
  if (!url) return "";
  try {
    const u = new URL(url);
    // Plain ws:// only for a local worker (wrangler dev); production is wss://.
    const scheme = u.protocol === "ws:" || u.protocol === "http:" ? "ws" : "wss";
    return ` ${scheme}://${u.host}`;
  } catch {
    return "";
  }
})();

const nextConfig: NextConfig = {
  outputFileTracingRoot: __dirname,
  // The share-card routes read their fonts from disk at request time
  // (src/lib/og/share-card.tsx); make sure Vercel ships the files with them.
  outputFileTracingIncludes: {
    '/opengraph-image': ['./src/lib/og/fonts/*.ttf'],
    '/**/opengraph-image': ['./src/lib/og/fonts/*.ttf'],
    '/**/twitter-image': ['./src/lib/og/fonts/*.ttf'],
    // Card-check questions are read from JSON at run time (src/data/flashcard-checks/index.ts),
    // not compiled into the bundle, so the routes that read them must ship the files.
    '/api/flashcards/check': ['./src/data/flashcard-checks/generated/*.json'],
    '/api/teacher/classrooms/[id]/engagement': ['./src/data/flashcard-checks/generated/*.json'],
  },
  // Vercel's 16 GB build container is OOM-killed in "Linting and checking
  // validity of types" (2026-10-20 and -21, with the default and a 12 GB heap
  // alike), while CI runs tsc, eslint and a full `next build` on every push
  // and passes the same step in ~8 min. So on Vercel only (VERCEL=1 is set by
  // its build env, never locally or in CI) skip that one step; CI stays the
  // gate. Check CI before trusting a deploy.
  typescript: { ignoreBuildErrors: process.env.VERCEL === '1' },
  eslint: { ignoreDuringBuilds: process.env.VERCEL === '1' },
  pageExtensions: ['js', 'jsx', 'md', 'mdx', 'ts', 'tsx'],
  experimental: {
    staleTimes: {
      dynamic: 30,
      static: 180,
    },
  },
  webpack(config) {
    config.ignoreWarnings = [
      ...(config.ignoreWarnings ?? []),
      {
        module: /@opentelemetry\/instrumentation/,
        message: /Critical dependency: the request of a dependency is an expression/,
      },
    ]

    return config
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
      },
    ],
  },
  async headers() {
    const isDev = process.env.NODE_ENV === 'development'
    const scriptSrc = [
      "script-src 'self' 'unsafe-inline'",
      isDev ? "'unsafe-eval'" : '',
      'https://pagead2.googlesyndication.com',
      'https://www.googletagmanager.com',
      'https://adservice.google.com',
      'https://ep1.adtrafficquality.google',
      'https://ep2.adtrafficquality.google',
      'https://va.vercel-scripts.com',
      'https://cdn.jsdelivr.net',
      // YouTube IFrame Player API (video lessons: play/pause/progress events).
      'https://www.youtube.com',
      'https://s.ytimg.com',
      'https://www.clarity.ms',
      'https://*.clarity.ms',
      // JaaS external_api.js — loaded by the embedded conference room in live
      // class sessions (see src/app/live/[id]/page.tsx).
      'https://8x8.vc',
    ]
      .filter(Boolean)
      .join(' ')

    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=31536000; includeSubDomains; preload'
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff'
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY'
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block'
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin'
          },
          {
            // Camera/mic/screen-share are for the embedded JaaS conference room
            // (8x8.vc) in live class sessions. `self` MUST be in these
            // allowlists: Chrome treats delegation as a chain, so a feature the
            // top-level document is not allowed for its own origin is disabled
            // for every child frame too — allow attributes notwithstanding.
            // Delegation-only lists like camera=("https://8x8.vc") silently
            // deny the camera INSIDE the 8x8 iframe with no prompt (Safari
            // doesn't enforce this header, which is how the gap hid).
            // autoplay/fullscreen are delegated to the video embeds so the
            // webcast player and conference behave normally.
            key: 'Permissions-Policy',
            value: [
              'camera=(self "https://8x8.vc")',
              'microphone=(self "https://8x8.vc")',
              'display-capture=(self "https://8x8.vc")',
              'autoplay=(self "https://8x8.vc" "https://www.youtube-nocookie.com" "https://www.youtube.com")',
              'fullscreen=(self "https://8x8.vc" "https://www.youtube-nocookie.com" "https://www.youtube.com")',
              'geolocation=()',
              'interest-cohort=()',
              'payment=(self)',
            ].join(', ')
          },
          {
            key: 'Content-Security-Policy',
            value: [
              "default-src 'self'",
              scriptSrc,
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://cdn.jsdelivr.net",
              "img-src 'self' data: blob: https: http:",
              `media-src 'self' blob:${videoOrigin}`,
              "font-src 'self' https://fonts.gstatic.com https://cdn.jsdelivr.net https://esm.sh",
              `connect-src 'self' https://pagead2.googlesyndication.com https://www.google-analytics.com https://analytics.google.com https://www.google.com https://*.google-analytics.com https://www.googletagmanager.com https://stats.g.doubleclick.net https://ep1.adtrafficquality.google https://*.adtrafficquality.google https://*.sentry.io https://www.clarity.ms https://*.clarity.ms https://8x8.vc${liveRelayOrigin}`,
              // Live class sessions frame video: YouTube for webcast mode,
              // 8x8.vc for the embedded JaaS conference room. Without these the
              // browser refuses the iframe ("This content is blocked").
              "frame-src 'self' https://googleads.g.doubleclick.net https://www.google.com https://tpc.googlesyndication.com https://ep2.adtrafficquality.google https://www.youtube-nocookie.com https://www.youtube.com https://8x8.vc",
              // Excalidraw (live-session whiteboards) spawns same-origin/blob
              // web workers; without this they fall back to default-src.
              "worker-src 'self' blob:",
              "object-src 'none'",
              "base-uri 'self'",
              "form-action 'self'",
              "frame-ancestors 'none'",
            ].join('; ')
          },
        ],
      },
      {
        source: '/ads.txt',
        headers: [
          {
            key: 'Content-Type',
            value: 'text/plain; charset=utf-8'
          },
        ],
      },
    ]
  },
  async rewrites() {
    return [
      {
        source: '/ads.txt',
        destination: '/ads.txt',
      },
    ]
  },
  async redirects() {
    // Legacy AP Calculus micro-lesson topics → consolidated standard parent topics.
    // Each pair below redirects both /topics/{micro} and /topics/{micro}/interactive
    // to the corresponding parent standard topic, which has a hand-crafted 7-part
    // interactive lesson and entrance quiz (AP Chemistry standard).
    const microLessonRedirects: Record<string, string> = LEGACY_TOPIC_REDIRECTS

    const redirects: {
      source: string
      destination: string
      permanent: true
      has?: { type: 'host'; value: string }[]
    }[] = [
      // There is no /courses index (course pages live at /courses/[slug]); the
      // course listing is /topics. Google reported /courses as a 404 and two
      // internal pages linked to it.
      { source: '/courses', destination: '/topics', permanent: true },
      // The old AP Chemistry full exam (assembled from exit-quiz items, with
      // keyword-matched FRQs and no saving) was retired for the shared AP
      // practice exam, which is saved, reviewable and teacher-visible.
      { source: '/ap-chem-full-exam', destination: '/ap-chem-practice', permanent: true },
      // Canonical-host redirect as a permanent 308. The live apex currently
      // answers with a 307 (temporary), which tells Google both hosts are real
      // and splits ranking signals. If Vercel's dashboard-level domain redirect
      // intercepts apex traffic before it reaches the app, this rule is a
      // no-op — the dashboard setting must also be flipped to permanent.
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'studymondo.com' }],
        destination: 'https://www.studymondo.com/:path*',
        permanent: true,
      },
      // Video lessons moved from the instructor "brendan-cusack" to "brendan"
      // (Dec 2026, owner: no full name in addresses). Old links keep working.
      {
        source: '/topics/:slug/video/brendan-cusack',
        destination: '/topics/:slug/video/brendan',
        permanent: true,
      },
      // The project's default Vercel address serves the whole site as a second
      // copy. Googlebot was crawling and rendering pages there (Dec 2026 request
      // logs), which spends crawl on a duplicate host. Pages go to the real
      // domain; /api (cron jobs, webhooks), /_next and /_vercel stay reachable.
      {
        source: '/:path((?!api/|_next/|_vercel/).*)',
        has: [{ type: 'host', value: 'ap-calculus-platform.vercel.app' }],
        destination: 'https://www.studymondo.com/:path',
        permanent: true,
      },
    ]
    for (const [micro, parent] of Object.entries(microLessonRedirects)) {
      redirects.push(
        { source: `/topics/${micro}`, destination: `/topics/${parent}`, permanent: true },
        { source: `/topics/${micro}/interactive`, destination: `/topics/${parent}/interactive`, permanent: true },
      )
    }

    // Search Console 404 cleanup (May 2026): legacy topic slugs that were
    // deleted or renamed. Targets verified to exist in the database.
    const renamedTopicRedirects: Record<string, string> = {
      'subject-verb-agreement': 'sat-subject-verb-agreement',
      'conditional-probability-stats': 'conditional-probability',
      'measures-of-center-stats': 'measures-of-center',
      // Re-pointed Oct 2026: transformations-functions-precalc itself 308s now.
      'function-notation-transformations': 'transformations-precalc',
      'pronoun-usage': 'sat-pronoun-agreement',
      'analyzing-arguments': 'englang-argument-structure',
      'data-representation-science': 'act-data-representation',
      'sentence-structure-formation': 'sat-sentence-structure',
      'statistical-claims-studies': 'bias-sampling-surveys',
    }
    for (const [from, to] of Object.entries(renamedTopicRedirects)) {
      redirects.push(
        { source: `/topics/${from}`, destination: `/topics/${to}`, permanent: true },
        { source: `/topics/${from}/interactive`, destination: `/topics/${to}/interactive`, permanent: true },
      )
    }

    // Topics with no 1:1 replacement -> closest live category page.
    redirects.push(
      { source: '/topics/act-modeling-problem-solving', destination: '/categories/act-math', permanent: true },
      { source: '/topics/act-modeling-problem-solving/interactive', destination: '/categories/act-math', permanent: true },
    )

    // Deleted category slugs.
    redirects.push(
      { source: '/categories/probability-stats', destination: '/categories/intro-statistics', permanent: true },
      // SAT tracks split into eight domain categories each (owner, 2026-12-14; prisma/split-sat-track-categories.ts).
      { source: '/categories/sat-700-800-track', destination: '/courses/sat-prep#sat-700-800-algebra', permanent: true },
      { source: '/categories/sat-core-skills-track', destination: '/courses/sat-prep#sat-core-skills-algebra', permanent: true },
      { source: '/categories/linear-equations', destination: '/categories/algebra1-quadratics', permanent: true },
    )
    // AP units retired because the May 2027 exam does not test them (topics: LEGACY_TOPIC_REDIRECTS).
    for (const [from, { redirect }] of Object.entries(RETIRED_AP_UNITS)) {
      redirects.push({ source: `/categories/${from}`, destination: `/categories/${redirect}`, permanent: true })
    }
    // Legacy AP Calculus and AP Precalculus units retired by the Oct 2026 CED
    // restructures (prisma/restructure-calc.ts and restructure-precalc.ts
    // delete the Category rows; RETIRED_CALC_CATEGORIES + RETIRED_PRECALC_CATEGORIES).
    for (const [from, { redirect }] of Object.entries(RETIRED_COURSE_CATEGORIES)) {
      redirects.push({ source: `/categories/${from}`, destination: `/categories/${redirect}`, permanent: true })
    }

    // Deleted course slug (legacy combined AB/BC landing).
    redirects.push(
      { source: '/courses/ap-calculus-ab-bc', destination: '/ap-calculus-ab', permanent: true },
    )

    // AP CS Principles: hub route uses /ap-cs-principles but DB course slug is
    // ap-computer-science-principles. Redirect any external/cached links.
    redirects.push(
      { source: '/courses/ap-cs-principles', destination: '/courses/ap-computer-science-principles', permanent: true },
      { source: '/courses/ap-csp', destination: '/courses/ap-computer-science-principles', permanent: true },
    )

    // Duplicate-content cleanup: the /ap-calc{ab,bc}-diagnostic routes only
    // re-export the canonical /calc{ab,bc}-diagnostic pages, so collapse the
    // aliases into the canonical URLs instead of serving identical content twice.
    redirects.push(
      { source: '/ap-calcab-diagnostic', destination: '/calcab-diagnostic', permanent: true },
      { source: '/ap-calcbc-diagnostic', destination: '/calcbc-diagnostic', permanent: true },
    )

    // Duplicate-content cleanup: /ap-precalc-score-predictor duplicates
    // /ap-precalculus-score-predictor (with a conflicting score scale). The
    // -precalculus- route is canonical; redirect the abbreviated alias to it.
    redirects.push(
      { source: '/ap-precalc-score-predictor', destination: '/ap-precalculus-score-predictor', permanent: true },
    )

    // Retired whole routes (the non-AP Precalculus track) → the page that
    // replaced each one. Map: src/lib/retired-route-redirects.ts.
    for (const [source, destination] of Object.entries(RETIRED_ROUTE_REDIRECTS)) {
      redirects.push({ source, destination, permanent: true })
    }

    return redirects
  },
};

const withMDX = createMDX({
  extension: /\.mdx?$/,
  options: {
    // remarkFrontmatter must run first so the YAML frontmatter block is parsed
    // and removed from the rendered output (otherwise it shows up as body text).
    // remarkGfm enables GitHub-flavored markdown (tables, strikethrough, etc.).
    remarkPlugins: [remarkFrontmatter, remarkGfm, remarkMath],
    rehypePlugins: [rehypeKatex],
  },
});

const baseConfig = analyzeBundles(withMDX(nextConfig))
const shouldEnableSentry = Boolean(process.env.NEXT_PUBLIC_SENTRY_DSN)

const sentryWebpackOptions = {
  // Sentry options
  org: process.env.SENTRY_ORG,
  project: process.env.SENTRY_PROJECT,
  silent: !process.env.CI,
  widenClientFileUpload: true,
}

export default shouldEnableSentry
  ? withSentryConfig(baseConfig, sentryWebpackOptions)
  : baseConfig
