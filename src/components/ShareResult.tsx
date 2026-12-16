'use client'

import { useState } from 'react'
import { Share2, Link2, Check } from 'lucide-react'
import type { ShareKind, ShareOutcome } from '@/lib/share/core'

/**
 * Share a result (plan E2): a match, a diagnostic, an exit-quiz pass or a
 * rank-up. Mints a signed /share/<token> link whose preview is a personal
 * card (src/app/share/[token]/opengraph-image.tsx), then opens the phone's
 * share sheet (navigator.share) or copies the link.
 *
 * Names: the card shows the sharer's public name only (none under 13) and the
 * share text has no names at all. The server decides the name from the
 * session; nothing here sends one.
 */
export interface ShareResultProps {
  kind: ShareKind
  /** Practice exam name, used by the server only to look up one of its own labels. */
  subject?: string
  /** match / rank-up: the finished match or challenge. The server reads the result from it. */
  matchId?: string
  challengeId?: string
  /** Diagnostic category ('ap-bio-diagnostic-3'): the server resolves the label. */
  category?: string
  /** match: my score; diagnostic / exit quiz: correct answers. */
  score?: number
  /** match: opponent's score; diagnostic / exit quiz: total questions. */
  other?: number
  outcome?: ShareOutcome
  /** Rank name, estimated score label, ... */
  extra?: string
  courseSlug?: string
  /** Same-site path the card's "try it" button opens. */
  path?: string
  /** Button label (default "Share result"). */
  label?: string
  className?: string
  /** 'full' = share + copy buttons; 'compact' = one share button. */
  variant?: 'full' | 'compact'
}

export default function ShareResult({ label = 'Share result', className = '', variant = 'full', ...input }: ShareResultProps) {
  const [busy, setBusy] = useState(false)
  const [copied, setCopied] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [minted, setMinted] = useState<{ url: string; text: string } | null>(null)

  const mint = async (): Promise<{ url: string; text: string } | null> => {
    if (minted) return minted
    const res = await fetch('/api/share/result', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
    })
    if (!res.ok) return null
    const data = (await res.json()) as { url: string; text: string }
    setMinted(data)
    return data
  }

  const copy = async (m: { url: string; text: string }) => {
    try {
      await navigator.clipboard.writeText(`${m.text}\n${m.url}`)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setError('Could not copy. Long-press the link to copy it.')
    }
  }

  const onShare = async () => {
    if (busy) return
    setBusy(true)
    setError(null)
    try {
      const m = await mint()
      if (!m) {
        setError('Could not make a share link. Try again.')
        return
      }
      if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
        try {
          await navigator.share({ title: 'Study Mondo', text: m.text, url: m.url })
          return
        } catch (err) {
          // The user closed the sheet: nothing to do. Other errors fall back to copy.
          if ((err as { name?: string })?.name === 'AbortError') return
        }
      }
      await copy(m)
    } finally {
      setBusy(false)
    }
  }

  const onCopy = async () => {
    if (busy) return
    setBusy(true)
    setError(null)
    try {
      const m = await mint()
      if (m) await copy(m)
      else setError('Could not make a share link. Try again.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className={className}>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={onShare}
          disabled={busy}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-accent to-accent-secondary px-5 py-2.5 text-sm font-bold text-white shadow-md transition-all hover:from-accent-hover hover:to-accent-secondary-hover disabled:opacity-60"
        >
          <Share2 className="h-4 w-4" aria-hidden="true" />
          {busy ? 'Making your card…' : label}
        </button>
        {variant === 'full' && (
          <button
            type="button"
            onClick={onCopy}
            disabled={busy}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-card-border bg-card px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-accent hover:text-accent disabled:opacity-60"
          >
            {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Link2 className="h-4 w-4" aria-hidden="true" />}
            {copied ? 'Copied' : 'Copy link'}
          </button>
        )}
      </div>
      {copied && variant === 'compact' && (
        <p className="mt-2 text-center text-xs text-muted-foreground" role="status">Link copied</p>
      )}
      {error && (
        <p className="mt-2 text-center text-xs text-red-700 dark:text-red-400" role="alert">{error}</p>
      )}
    </div>
  )
}

/** Share any URL with the share sheet, falling back to copy (used for challenge links). */
export function ShareLinkButton({ url, text, label = 'Share link', className = '' }: { url: string; text: string; label?: string; className?: string }) {
  const [copied, setCopied] = useState(false)
  const onClick = async () => {
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({ title: 'Study Mondo', text, url })
        return
      } catch (err) {
        if ((err as { name?: string })?.name === 'AbortError') return
      }
    }
    try {
      await navigator.clipboard.writeText(`${text}\n${url}`)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      /* the link is shown on the page to copy by hand */
    }
  }
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-accent to-accent-secondary px-5 py-2.5 text-sm font-bold text-white shadow-md transition-all hover:from-accent-hover hover:to-accent-secondary-hover ${className}`}
    >
      {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Share2 className="h-4 w-4" aria-hidden="true" />}
      {copied ? 'Copied' : label}
    </button>
  )
}
