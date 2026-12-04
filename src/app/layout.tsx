import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
// KaTeX stylesheet must be global: FRQ pages, full exams, and the blog render
// KaTeX HTML via rehype-katex/renderRichText and were unstyled without it.
import "katex/dist/katex.min.css";
import { Providers } from "@/components/providers";
import { Navbar } from "@/components/navbar";
import McatCourseStripGate from "@/components/mcat/McatCourseStripGate";
import { CookieConsent } from "@/components/cookie-consent";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import MicrosoftClarity from "@/components/MicrosoftClarity";
import { Footer } from "@/components/footer";
import { WebVitals } from "@/components/web-vitals";
import { organizationJsonLd, websiteJsonLd } from "@/lib/jsonld";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.studymondo.com"),
  title: "Study Mondo — Free AP, SAT & MCAT Study Platform",
  description:
    "Free notes, flashcards, practice problems & interactive lessons for AP Calculus, Physics, Chemistry, Biology, SAT, and MCAT — created by educators to help you ace your exams.",
  // NOTE: deliberately NO root-level `alternates.canonical` here. Setting it in
  // the root layout propagated a canonical (and hreflang) pointing at the
  // homepage onto every page that doesn't override it — so ~65 client pages
  // without their own metadata were telling Google they're duplicates of the
  // homepage and got dropped from the index. Each page now self-canonicalizes
  // (no tag = Google uses the page's own URL); pages that need an explicit
  // canonical set it in their own metadata/layout. The homepage sets its own
  // canonical in src/app/page.tsx.
  manifest: "/site.webmanifest",
  keywords: [
    "study mondo",
    "studymondo",
    "ap study",
    "calculus",
    "physics",
    "chemistry",
    "biology",
    "math",
    "science",
    "learning",
    "flashcards",
    "free study resources",
  ],
  // NOTE: no `images` arrays here — the file-convention opengraph-image.tsx
  // routes (src/lib/og/share-card.tsx) generate the social card and take
  // precedence over config-based images anyway; listing the old static
  // /og-image.png too just conflicted with them. There is deliberately no
  // root twitter-image.tsx: Next copies each page's og:image into
  // twitter:image, so X shows the page's own card, not the generic site one.
  openGraph: {
    title: "Study Mondo — Free AP, SAT & MCAT Study Platform",
    description:
      "Free interactive lessons, flashcards & competitive practice for AP Calculus, Physics, Chemistry, Biology, SAT, and MCAT — study smarter, free to start.",
    url: "https://www.studymondo.com",
    siteName: "Study Mondo",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Study Mondo — Free AP, SAT & MCAT Study Platform",
    description:
      "Free interactive lessons, flashcards & competitive practice. Study smarter — free to start.",
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" }
    ],
    apple: "/apple-touch-icon.png",
  },
};

// Declaring both schemes tells Chrome the site handles dark mode itself, so
// its "auto dark mode for web contents" doesn't force-invert pages on top of
// our own theme. The active scheme is set by `color-scheme` on :root / .dark
// in globals.css.
export const viewport: Viewport = {
  colorScheme: "light dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID
  const clarityProjectId = process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID
  const isProd = process.env.NODE_ENV === 'production'

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Preconnect to external origins for faster resource loading */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://www.googletagmanager.com" crossOrigin="anonymous" />
        {/* JSON-LD structured data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd()) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd()) }}
        />
        {/* Prevent flash of wrong theme / color scheme. The `.dark` class is
            the single dark-mode switch (see globals.css). With no saved
            choice it follows the OS — including LIVE, when macOS/Chrome flips
            to night mode while a page is open; otherwise the class would go
            stale and clash with the OS. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var saved = localStorage.getItem('theme');
                  var mq = window.matchMedia('(prefers-color-scheme: dark)');
                  if (saved === 'dark' || (!saved && mq.matches)) {
                    document.documentElement.classList.add('dark');
                  }
                  var onOsChange = function(e) {
                    try {
                      if (!localStorage.getItem('theme')) {
                        document.documentElement.classList.toggle('dark', e.matches);
                      }
                    } catch (_) {}
                  };
                  if (mq.addEventListener) mq.addEventListener('change', onOsChange);
                  else if (mq.addListener) mq.addListener(onOsChange);
                  var prefs = localStorage.getItem('user-preferences');
                  if (prefs) {
                    var p = JSON.parse(prefs);
                    if (p.colorScheme && p.colorScheme !== 'default') {
                      document.documentElement.setAttribute('data-scheme', p.colorScheme);
                    }
                  }
                } catch(e) {}
              })();
            `,
          }}
        />
        {/* Register service worker only in production to avoid stale-cache issues in local dev */}
        {process.env.NODE_ENV === 'production' && (
          <script
            dangerouslySetInnerHTML={{
              __html: `
                if ('serviceWorker' in navigator) {
                  window.addEventListener('load', function() {
                    navigator.serviceWorker.register('/sw.js').catch(function() {});
                  });
                }
              `,
            }}
          />
        )}
      </head>
      <body className={`${inter.variable} font-sans antialiased`}>
        <WebVitals />
        <Providers>
          {isProd && gaId && <GoogleAnalytics measurementId={gaId} />}
          {isProd && clarityProjectId && <MicrosoftClarity projectId={clarityProjectId} />}
          <div className="flex min-h-screen flex-col">
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-accent focus:text-accent-foreground focus:rounded"
            >
              Skip to content
            </a>
            <Navbar />
            <McatCourseStripGate />
            <main id="main-content" className="flex-1">{children}</main>
            <Footer />
          </div>
          <CookieConsent />
        </Providers>
        {isProd && <Analytics />}
        {isProd && <SpeedInsights />}
      </body>
    </html>
  );
}
