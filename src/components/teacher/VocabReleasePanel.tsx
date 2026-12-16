'use client'

import { useCallback, useEffect, useState } from 'react'
import { BookOpenText } from 'lucide-react'

type Student = { id: string; name: string; held: number; behind?: number; attended: boolean | null }
type Deck = { key: string; label: string; orderNote: string; totalWords: number; suggested: number; max: number; students: Student[] }

const inputCls =
  'w-24 rounded-lg border-2 border-gray-200 bg-white px-3 py-2 text-gray-900 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent-light dark:border-gray-600 dark:bg-gray-900 dark:text-white'

/**
 * Teacher control for the SAT and ASVAB word decks (src/lib/vocab-release.ts):
 * students in a class that teaches the exam get its words only when the
 * teacher releases them. With `sessionId` (the ended live session screen) the
 * words go to the students who attended; without it (Assignments tab) to the
 * whole class. One box per deck the class teaches; nothing for other classes.
 */
export default function VocabReleasePanel({ classroomId, sessionId }: { classroomId: string; sessionId?: string }) {
  const endpoint = `/api/teacher/classrooms/${classroomId}/vocabulary`
  const [decks, setDecks] = useState<Deck[] | null>(null)
  const [error, setError] = useState(false)

  const load = useCallback(async () => {
    try {
      const res = await fetch(sessionId ? `${endpoint}?sessionId=${encodeURIComponent(sessionId)}` : endpoint, { cache: 'no-store' })
      if (!res.ok) throw new Error()
      setDecks(((await res.json()) as { decks: Deck[] }).decks)
      setError(false)
    } catch {
      setError(true)
    }
  }, [endpoint, sessionId])

  useEffect(() => {
    void load()
  }, [load])

  if (error && !decks) {
    return <p className="text-sm text-red-600 dark:text-red-400" role="alert">Couldn’t load the vocabulary counts. Reload the page to try again.</p>
  }
  if (!decks || decks.length === 0) return null
  return (
    <div className="space-y-6">
      {decks.map((d) => <DeckBox key={d.key} deck={d} endpoint={endpoint} sessionId={sessionId} reload={load} />)}
    </div>
  )
}

function DeckBox({ deck, endpoint, sessionId, reload }: { deck: Deck; endpoint: string; sessionId?: string; reload: () => Promise<void> }) {
  const [value, setValue] = useState(String(deck.suggested))
  const [error, setError] = useState<string | null>(null)
  const [notice, setNotice] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  // Students the teacher unticked: they are skipped on the next release.
  const [skipped, setSkipped] = useState<ReadonlySet<string>>(new Set())
  const inputId = `vocab-count-${deck.key}-${sessionId ?? 'class'}`

  const eligible = deck.students.filter((s) => s.attended !== false)
  const recipients = eligible.filter((s) => !skipped.has(s.id))
  const toggle = (id: string) =>
    setSkipped((prev) => {
      const next = new Set(prev)
      if (!next.delete(id)) next.add(id)
      return next
    })
  const n = Number(value)
  const valid = Number.isInteger(n) && n >= 1 && n <= deck.max
  const who =
    recipients.length < eligible.length
      ? `${recipients.length} selected student${recipients.length === 1 ? '' : 's'}`
      : sessionId
        ? `the ${recipients.length === 1 ? 'student' : `${recipients.length} students`} who attended`
        : recipients.length === 1 ? 'your student' : recipients.length === 2 ? 'both students' : `all ${recipients.length} students`

  const release = async () => {
    setSaving(true)
    setError(null)
    setNotice(null)
    try {
      const res = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ deck: deck.key, count: n, sessionId, studentIds: recipients.map((s) => s.id) }) })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data.error || 'Couldn’t release the words. Try again.')
      const results = data.results as { released: number }[]
      const got = results.filter((r) => r.released > 0).length
      const words = Math.max(0, ...results.map((r) => r.released))
      setNotice(
        got === 0
          ? 'Nobody got new words: they already have the whole deck.'
          : `Released ${words} word${words === 1 ? '' : 's'} to ${got} student${got === 1 ? '' : 's'}. They’re in their flashcards now.`,
      )
      await reload()
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Couldn’t release the words. Try again.')
    } finally {
      setSaving(false)
    }
  }

  // Students who joined late (before joining caught them up) or missed a batch.
  const behind = deck.students.filter((s) => (s.behind ?? 0) > 0).length
  const catchUp = async () => {
    setSaving(true)
    setError(null)
    setNotice(null)
    try {
      const res = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ deck: deck.key, catchUp: true }) })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data.error || 'Couldn’t catch them up. Try again.')
      setNotice(`Caught up ${data.caughtUp} student${data.caughtUp === 1 ? '' : 's'}.`)
      await reload()
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Couldn’t catch them up. Try again.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="rounded-2xl bg-white p-6 text-left shadow-lg dark:bg-gray-800">
      <h2 className="mb-1 flex items-center gap-2 text-xl font-bold text-gray-900 dark:text-white">
        <BookOpenText className="h-5 w-5 text-accent" aria-hidden /> {deck.label} vocabulary
      </h2>
      <p className="mb-4 text-sm text-gray-600 dark:text-gray-300">
        Students in this class get vocabulary flashcards only when you release them, a batch at a time, in the deck&apos;s order ({deck.orderNote}). Each student gets the next words they don&apos;t have yet.
      </p>
      <form
        className="flex flex-wrap items-end gap-3"
        onSubmit={(e) => {
          e.preventDefault()
          if (valid && recipients.length > 0) void release()
        }}
      >
        <div>
          <label htmlFor={inputId} className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-200">
            Words to release
          </label>
          <input
            id={inputId}
            type="number"
            inputMode="numeric"
            min={1}
            max={deck.max}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className={inputCls}
          />
        </div>
        <button
          type="submit"
          disabled={!valid || saving || recipients.length === 0}
          className="rounded-lg bg-accent px-4 py-2 font-semibold text-white hover:bg-accent-hover disabled:opacity-50"
        >
          {saving ? 'Releasing…' : `Give ${valid ? n : ''} words to ${who}`}
        </button>
      </form>
      {eligible.length === 0 ? (
        <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">{sessionId ? 'No students attended this session.' : 'No students in this class yet.'}</p>
      ) : recipients.length === 0 ? (
        <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">Tick at least one student below.</p>
      ) : null}
      {deck.students.length > 0 && (
        <ul className="mt-4 divide-y divide-gray-100 text-sm dark:divide-gray-700">
          {deck.students.map((s) => (
            <li key={s.id} className="flex items-center justify-between gap-3 py-1.5">
              {s.attended === false ? (
                <span className="pl-6 text-gray-600 dark:text-gray-400">{s.name} (not at this session)</span>
              ) : (
                <label className="flex cursor-pointer items-center gap-2 text-gray-800 dark:text-gray-200">
                  <input
                    type="checkbox"
                    checked={!skipped.has(s.id)}
                    onChange={() => toggle(s.id)}
                    className="h-4 w-4 rounded border-gray-300 text-accent focus:ring-accent"
                  />
                  {s.name}
                </label>
              )}
              <span className="tabular-nums text-gray-600 dark:text-gray-300">
                {s.held} of {deck.totalWords} words
              </span>
            </li>
          ))}
        </ul>
      )}
      {behind > 0 && (
        <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-gray-700 dark:text-gray-200">
          <span>{behind === 1 ? '1 student is' : `${behind} students are`} missing words the rest of the class has.</span>
          <button type="button" onClick={() => void catchUp()} disabled={saving} className="font-semibold text-accent hover:underline disabled:opacity-50">
            Catch {behind === 1 ? 'them' : 'all of them'} up
          </button>
        </div>
      )}
      {error && <p className="mt-3 text-sm text-red-600 dark:text-red-400" role="alert">{error}</p>}
      {notice && <p className="mt-3 text-sm text-green-700 dark:text-green-400" role="status">{notice}</p>}
    </div>
  )
}
