import type { Metadata } from 'next'
import Link from 'next/link'
import { readShareToken } from '@/lib/share/token'
import { shareCardCopy, shareMeta } from '@/lib/share/core'

/**
 * /share/<token>: the landing page behind a shared result card (plan E2).
 * Shows the card's content and sends the visitor to try the same thing.
 * The token is signed (src/lib/share/token.ts); a bad token gets a plain page.
 */
export async function generateMetadata({ params }: { params: Promise<{ token: string }> }): Promise<Metadata> {
  const { token } = await params
  const payload = readShareToken(token)
  if (!payload) return { title: 'Study Mondo', robots: { index: false } }
  const { title, description } = shareMeta(payload)
  return {
    title,
    description,
    robots: { index: false, follow: true },
    openGraph: { title, description, type: 'website', siteName: 'Study Mondo' },
    twitter: { card: 'summary_large_image', title, description },
  }
}

function tryHref(kind: string, path: string | undefined): { href: string; label: string } {
  if (path) return { href: path, label: kind === 'diagnostic' ? 'Take the diagnostic' : 'Try it yourself' }
  if (kind === 'match' || kind === 'rank-up') return { href: '/competitive', label: 'Play a match' }
  return { href: '/courses', label: 'Start studying' }
}

export default async function SharePage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params
  const payload = readShareToken(token)
  const copy = payload ? shareCardCopy(payload) : null
  const cta = tryHref(payload?.k ?? '', payload?.p)

  return (
    <main className="min-h-[70vh] bg-gray-50 px-4 py-12 dark:bg-gray-950">
      <div className="mx-auto max-w-lg overflow-hidden rounded-3xl border border-card-border bg-card text-center shadow-sm">
        <div className="bg-brand-gradient-br px-6 py-10 text-white">
          {copy ? (
            <>
              <p className="text-sm font-semibold uppercase tracking-wide text-white/90">{copy.eyebrow}</p>
              <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">{copy.title}</h1>
              <p className="mt-2 text-lg text-white">{copy.tagline}</p>
            </>
          ) : (
            <h1 className="text-3xl font-black tracking-tight">Study Mondo</h1>
          )}
        </div>
        <div className="space-y-3 p-6">
          <p className="text-muted-foreground">
            Lessons, practice tests and head-to-head quizzes for AP®, SAT®, ACT® and more.
          </p>
          <Link
            href={cta.href}
            className="block w-full rounded-xl bg-gradient-to-r from-accent to-accent-secondary py-3 font-bold text-white shadow-md transition-all hover:from-accent-hover hover:to-accent-secondary-hover"
          >
            {cta.label}
          </Link>
          <Link href="/" className="block text-sm font-medium text-muted-foreground hover:text-accent">
            What is Study Mondo?
          </Link>
        </div>
      </div>
    </main>
  )
}
