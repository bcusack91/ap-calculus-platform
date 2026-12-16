'use client'

import { useCallback, useEffect, useState } from 'react'
import { BookOpenText, Check, Link2, Swords } from 'lucide-react'
import { OpenPoolPanel, MODE_CHOICES } from '@/components/competitive/ClassMatchLive'
import { POOL_MODE_LABELS, type PoolMode } from '@/lib/class-pool'
import { MIN_CLASS_VOCAB_WORDS, type ClassVocabDeck } from '@/lib/class-vocab-slug'

type Counts = { sat?: number; asvab?: number }

const card = 'rounded-xl border border-gray-200 p-5 dark:border-gray-700'

/**
 * Start a head-to-head vocabulary match for a class: pick SAT words, ASVAB
 * words or both (only words already released to the class), pick a mode, Start.
 * Renders nothing for a class that teaches neither exam.
 */
export function VocabMatchStarter({ classroomId, liveSessionId, onStarted }: { classroomId: string; liveSessionId?: string; onStarted: () => void }) {
  const [counts, setCounts] = useState<Counts | null>(null)
  const [deck, setDeck] = useState<ClassVocabDeck | null>(null)
  const [mode, setMode] = useState<PoolMode>('SPEED_RACE')
  const [joinAsPlayer, setJoinAsPlayer] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let active = true
    fetch(`/api/competitive/class-pool?classroomId=${encodeURIComponent(classroomId)}&vocab=1`, { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => { if (active) setCounts(d?.vocab ?? {}) })
      .catch(() => { if (active) setCounts({}) })
    return () => { active = false }
  }, [classroomId])

  if (!counts) return null
  const choices: { key: ClassVocabDeck; label: string; words: number }[] = [
    ...(counts.sat !== undefined ? [{ key: 'sat' as const, label: 'SAT', words: counts.sat }] : []),
    ...(counts.asvab !== undefined ? [{ key: 'asvab' as const, label: 'ASVAB', words: counts.asvab }] : []),
  ]
  if (choices.length === 0) return null
  if (choices.length === 2 && choices.every((c) => c.words > 0)) choices.push({ key: 'all', label: 'Both', words: choices[0].words + choices[1].words })
  const playable = choices.filter((c) => c.words >= MIN_CLASS_VOCAB_WORDS)
  const picked = playable.find((c) => c.key === deck) ?? playable[playable.length - 1]

  const start = async () => {
    if (!picked) return
    setBusy(true)
    setError(null)
    try {
      const r = await fetch('/api/competitive/class-pool', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ classroomId, liveSessionId, vocabDeck: picked.key, gameMode: mode, joinAsPlayer }),
      })
      const d = await r.json().catch(() => ({}))
      if (!r.ok) { setError(d.error || 'Could not start the match. Try again.'); return }
      onStarted()
    } catch {
      setError('Could not start the match. Try again.')
    } finally {
      setBusy(false)
    }
  }

  const pill = (on: boolean) =>
    `flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-2 text-sm transition ${on ? 'border-accent bg-accent-subtle font-semibold text-accent' : 'border-card-border text-foreground hover:border-accent'}`
  return (
    <div className={card}>
      <h3 className="flex items-center gap-2 font-bold text-gray-900 dark:text-white">
        <BookOpenText className="h-5 w-5 text-accent" aria-hidden /> Vocabulary head-to-head
      </h3>
      <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
        Classmates race one-on-one on the words you have released to this class. First to 10 correct wins, then they are matched again.
      </p>
      {playable.length === 0 ? (
        <p className="mt-3 text-sm text-gray-700 dark:text-gray-300">
          Release at least {MIN_CLASS_VOCAB_WORDS} words to the class first, in the vocabulary box under Assignments.
        </p>
      ) : (
        <>
          <fieldset className="mt-4">
            <legend className="mb-1 text-sm font-medium text-foreground">Words</legend>
            <div className="flex flex-wrap gap-2">
              {playable.map((c) => (
                <label key={c.key} className={pill(picked?.key === c.key)}>
                  <input type="radio" name={`vocab-deck-${classroomId}`} checked={picked?.key === c.key} onChange={() => setDeck(c.key)} className="sr-only" />
                  {c.label} ({c.words} words)
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset className="mt-3">
            <legend className="mb-1 text-sm font-medium text-foreground">Mode</legend>
            <div className="flex flex-wrap gap-2">
              {MODE_CHOICES.map((m) => (
                <label key={m} className={pill(mode === m)}>
                  <input type="radio" name={`vocab-mode-${classroomId}`} checked={mode === m} onChange={() => setMode(m)} className="sr-only" />
                  <span aria-hidden>{POOL_MODE_LABELS[m].icon}</span> {POOL_MODE_LABELS[m].short}
                </label>
              ))}
            </div>
            {mode === 'TEAM_BATTLE' && <p className="mt-1 text-xs text-muted-foreground">Each 2v2 match needs four free players.</p>}
          </fieldset>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button
              onClick={() => void start()}
              disabled={busy}
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-accent-hover disabled:opacity-50"
            >
              <Swords className="h-4 w-4" aria-hidden /> {busy ? 'Starting…' : 'Start vocabulary match'}
            </button>
            <label className="flex items-center gap-2 text-sm text-foreground">
              <input type="checkbox" checked={joinAsPlayer} onChange={(e) => setJoinAsPlayer(e.target.checked)} className="h-4 w-4 accent-[var(--accent)]" />
              I&apos;ll play too
            </label>
          </div>
        </>
      )}
      {error && <p className="mt-2 text-sm text-red-700 dark:text-red-400" role="alert">{error}</p>}
    </div>
  )
}

/**
 * The class page's vocabulary match (no live session needed): the starter, or
 * the open match with its live roster and a link to share.
 */
export default function VocabMatchPanel({ classroomId }: { classroomId: string }) {
  const [poolId, setPoolId] = useState<string | null | undefined>(undefined)
  const [copied, setCopied] = useState(false)

  const load = useCallback(async () => {
    try {
      const r = await fetch(`/api/competitive/class-pool?classroomId=${encodeURIComponent(classroomId)}`, { cache: 'no-store' })
      if (r.ok) setPoolId((await r.json()).pool?.id ?? null)
    } catch { /* keep what is shown */ }
  }, [classroomId])
  useEffect(() => {
    const first = setTimeout(() => void load(), 0)
    return () => clearTimeout(first)
  }, [load])

  if (poolId === undefined) return null
  if (poolId === null) return <VocabMatchStarter classroomId={classroomId} onStarted={() => void load()} />
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}/competitive/class/${poolId}`)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch { /* clipboard blocked */ }
  }
  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center gap-3 text-sm text-gray-700 dark:text-gray-300">
        <span>Students: open your dashboard and press <strong>Join the match</strong>.</span>
        <button onClick={() => void copy()} className="inline-flex items-center gap-1.5 font-semibold text-accent hover:underline">
          {copied ? <Check className="h-4 w-4" aria-hidden /> : <Link2 className="h-4 w-4" aria-hidden />} {copied ? 'Copied' : 'Copy link'}
        </button>
      </div>
      <OpenPoolPanel poolId={poolId} onClosed={() => void load()} />
    </div>
  )
}
