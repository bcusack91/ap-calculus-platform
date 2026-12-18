'use client'

import { useState } from 'react'
import { AlertTriangle, RotateCcw } from 'lucide-react'
import {
  ALL_SUBJECTS,
  DECK_RESET_CONFIRM_WORD,
  type DeckResetMode,
  deckResetDoneMessage,
  deckResetModeCopy,
  isDeckResetConfirmed,
} from '@/lib/flashcard-deck-reset-shared'

/**
 * "Reset deck" on /flashcards/review (owner, 2026-12-18). Closed by default.
 * Opening it shows the subject to reset (or every subject), the two kinds of
 * reset with neither pre-selected, a warning, and a box where the student
 * types "reset". The confirm button stays off until all three are done. The
 * server checks the typed word too (POST /api/flashcards/reset).
 */

type Subject = { courseSlug: string; name: string; cards: number }

export default function FlashcardDeckReset({ onChanged }: { onChanged?: () => void }) {
  const [open, setOpen] = useState(false)
  const [subjects, setSubjects] = useState<Subject[] | null>(null)
  const [loadError, setLoadError] = useState<string | null>(null)
  const [subject, setSubject] = useState<string | null>(null)
  const [mode, setMode] = useState<DeckResetMode | null>(null)
  const [typed, setTyped] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [done, setDone] = useState<string | null>(null)

  async function openPanel() {
    setOpen(true)
    setDone(null)
    setError(null)
    setLoadError(null)
    try {
      const res = await fetch('/api/flashcards/reset')
      if (!res.ok) throw new Error()
      const data = (await res.json()) as { subjects: Subject[]; defaultSubject: string | null }
      setSubjects(data.subjects)
      setSubject(data.defaultSubject)
    } catch {
      setLoadError('Your subjects did not load. Close this and try again.')
    }
  }

  function close() {
    setOpen(false)
    setMode(null)
    setTyped('')
    setError(null)
  }

  const chosen =
    subject === ALL_SUBJECTS
      ? { name: 'all subjects', all: true, cards: (subjects ?? []).reduce((n, s) => n + s.cards, 0) }
      : subjects?.find((s) => s.courseSlug === subject) ?? null
  const ready = chosen !== null && mode !== null && isDeckResetConfirmed(typed) && !busy

  async function confirm() {
    if (!ready || !chosen || mode === null || subject === null) return
    setBusy(true)
    setError(null)
    try {
      const res = await fetch('/api/flashcards/reset', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ courseSlug: subject, mode, confirm: typed }),
      })
      const data = await res.json().catch(() => null)
      if (!res.ok) throw new Error(data?.error || 'The reset did not go through. Nothing was changed. Please try again.')
      setDone(deckResetDoneMessage(mode, chosen.name, data?.cards ?? chosen.cards, 'all' in chosen))
      close()
      setSubjects(null)
      onChanged?.()
    } catch (e) {
      setError(e instanceof Error ? e.message : 'The reset did not go through. Please try again.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="mb-8 rounded-xl border-2 border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
      <h2 className="flex items-center gap-2 font-bold text-gray-900 dark:text-white">
        <RotateCcw className="h-4 w-4 text-accent" aria-hidden />
        Reset deck
      </h2>
      <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
        Starting a subject over? You can clear its cards, or keep them and start each one again from new.
      </p>
      {done && (
        <p role="status" className="mt-3 text-sm font-semibold text-green-700 dark:text-green-400">
          {done}
        </p>
      )}

      {!open ? (
        <button
          type="button"
          onClick={() => void openPanel()}
          className="mt-4 rounded-lg border-2 border-rose-300 px-4 py-2 text-sm font-semibold text-rose-700 hover:bg-rose-50 focus:outline-none focus:ring-2 focus:ring-rose-300 dark:border-rose-700 dark:text-rose-300 dark:hover:bg-rose-900/20"
        >
          Reset deck…
        </button>
      ) : (
        <div className="mt-4 space-y-5">
          {loadError && <p className="text-sm text-rose-700 dark:text-rose-300">{loadError}</p>}
          {!subjects && !loadError && <p className="text-sm text-gray-500 dark:text-gray-400">Loading your subjects…</p>}
          {subjects && subjects.length === 0 && (
            <p className="text-sm text-gray-600 dark:text-gray-400">You have no cards to reset yet.</p>
          )}

          {subjects && subjects.length > 0 && (
            <>
              <div>
                <label htmlFor="deck-reset-subject" className="mb-1 block text-sm font-semibold text-gray-900 dark:text-white">
                  1. Which subject?
                </label>
                <select
                  id="deck-reset-subject"
                  value={subject === null ? 'none' : subject}
                  onChange={(e) => setSubject(e.target.value === 'none' ? null : e.target.value)}
                  className="w-full rounded-lg border-2 border-gray-200 bg-white px-3 py-2 text-gray-900 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent-light dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                >
                  {subject === null && <option value="none">Choose a subject</option>}
                  {subjects.map((s) => (
                    <option key={s.courseSlug} value={s.courseSlug}>
                      {s.name} ({s.cards.toLocaleString('en-US')} {s.cards === 1 ? 'card' : 'cards'})
                    </option>
                  ))}
                  <option value={ALL_SUBJECTS}>All subjects</option>
                </select>
              </div>

              <fieldset>
                <legend className="mb-2 text-sm font-semibold text-gray-900 dark:text-white">2. How do you want to reset it?</legend>
                <div className="grid gap-3 sm:grid-cols-2">
                  {(['empty', 'fresh'] as const).map((m) => {
                    const copy = deckResetModeCopy(m, chosen?.name ?? 'this subject', chosen?.cards ?? 0, chosen !== null && 'all' in chosen)
                    const selected = mode === m
                    return (
                      <label
                        key={m}
                        className={`flex cursor-pointer gap-3 rounded-lg border-2 p-3 text-sm ${
                          selected
                            ? 'border-rose-400 bg-rose-50 dark:border-rose-500 dark:bg-rose-900/20'
                            : 'border-gray-200 hover:border-gray-300 dark:border-gray-600 dark:hover:border-gray-500'
                        }`}
                      >
                        <input
                          type="radio"
                          name="deck-reset-mode"
                          value={m}
                          checked={selected}
                          onChange={() => setMode(m)}
                          className="mt-1 h-4 w-4 shrink-0 text-rose-600 focus:ring-rose-400"
                        />
                        <span>
                          <span className="block font-semibold text-gray-900 dark:text-white">{copy.title}</span>
                          <span className="mt-1 block text-gray-600 dark:text-gray-300">{copy.detail}</span>
                        </span>
                      </label>
                    )
                  })}
                </div>
              </fieldset>

              <div className="flex gap-3 rounded-lg border-2 border-amber-300 bg-amber-50 p-3 text-sm text-amber-900 dark:border-amber-700 dark:bg-amber-900/20 dark:text-amber-100">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                <p>
                  This resets all of your deck progress for <span className="font-semibold">{chosen?.name ?? 'the subject you choose'}</span>, in every deck
                  that holds those cards: Personal, the subject deck and your class decks. It cannot be undone. Your review history and study time are kept.
                </p>
              </div>

              <div>
                <label htmlFor="deck-reset-confirm" className="mb-1 block text-sm font-semibold text-gray-900 dark:text-white">
                  3. Type <span className="font-mono">{DECK_RESET_CONFIRM_WORD}</span> to confirm
                </label>
                <input
                  id="deck-reset-confirm"
                  type="text"
                  autoComplete="off"
                  spellCheck={false}
                  value={typed}
                  onChange={(e) => setTyped(e.target.value)}
                  className="w-full rounded-lg border-2 border-gray-200 bg-white px-3 py-2 text-gray-900 focus:border-rose-400 focus:outline-none focus:ring-2 focus:ring-rose-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white sm:w-64"
                />
              </div>

              {error && (
                <p role="alert" className="text-sm text-rose-700 dark:text-rose-300">
                  {error}
                </p>
              )}
            </>
          )}

          <div className="flex flex-wrap gap-3">
            {subjects && subjects.length > 0 && (
              <button
                type="button"
                onClick={() => void confirm()}
                disabled={!ready}
                className="rounded-lg bg-rose-600 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-700 focus:outline-none focus:ring-2 focus:ring-rose-300 disabled:cursor-not-allowed disabled:bg-gray-300 disabled:text-gray-600 dark:disabled:bg-gray-600 dark:disabled:text-gray-300"
              >
                {busy ? 'Resetting…' : mode && chosen ? deckResetModeCopy(mode, chosen.name, chosen.cards, 'all' in chosen).button : 'Reset'}
              </button>
            )}
            <button
              type="button"
              onClick={close}
              className="rounded-lg border-2 border-gray-200 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-200 dark:hover:bg-gray-700"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
