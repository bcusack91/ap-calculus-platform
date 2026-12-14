'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import dynamic from 'next/dynamic'
import { useSession } from 'next-auth/react'
import { Bookmark, CalendarDays, NotebookPen, Wrench, X } from 'lucide-react'
import EmptyState from '@/components/dashboard/EmptyState'
import ChallengesWidget from '@/components/ChallengesWidget'
import { ChallengeAFriend } from '@/components/ChallengeAFriend'
import RandomPracticeButton from '@/components/RandomPracticeButton'

// The planner and timer are heavier widgets: load them after first paint.
const StudyPlanner = dynamic(() => import('@/components/StudyPlanner'), { ssr: false })
const PomodoroTimer = dynamic(() => import('@/components/PomodoroTimer'), { ssr: false })

interface BookmarkEntry {
  id: string
  topicSlug: string
  title: string
  part: number
}

interface NoteEntry {
  topicSlug: string
  topicTitle: string
  content: string
  drawing?: string | null
}

const card = 'rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-800 sm:p-6'

/**
 * /tools: the study extras that used to be dashboard tabs (Plan F). Study
 * schedules, weekly challenges, saved lessons, notes, the focus timer and a
 * friend challenge, reusing the same widgets.
 */
export default function ToolsPageClient() {
  const { status } = useSession()
  const [bookmarks, setBookmarks] = useState<BookmarkEntry[]>([])
  const [notes, setNotes] = useState<NoteEntry[]>([])

  useEffect(() => {
    if (status !== 'authenticated') return
    let active = true
    Promise.allSettled([fetch('/api/bookmarks'), fetch('/api/notes')]).then(async ([b, n]) => {
      try {
        if (active && b.status === 'fulfilled' && b.value.ok) setBookmarks((await b.value.json()).bookmarks || [])
      } catch { /* silent */ }
      try {
        if (active && n.status === 'fulfilled' && n.value.ok) setNotes((await n.value.json()).notes || [])
      } catch { /* silent */ }
    })
    return () => { active = false }
  }, [status])

  const removeBookmark = async (topicSlug: string, part: number) => {
    setBookmarks((prev) => prev.filter((b) => !(b.topicSlug === topicSlug && b.part === part)))
    try {
      await fetch('/api/bookmarks', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topicSlug, part }),
      })
    } catch { /* silent */ }
  }

  if (status === 'unauthenticated') {
    return (
      <div className="min-h-screen bg-gray-50 px-4 py-12 dark:bg-gray-900">
        <div className="mx-auto max-w-md rounded-2xl border border-gray-200 bg-white p-8 text-center dark:border-gray-700 dark:bg-gray-800">
          <Wrench className="mx-auto mb-4 h-10 w-10 text-accent" aria-hidden />
          <h1 className="mb-2 text-2xl font-bold text-gray-900 dark:text-white">Study tools</h1>
          <p className="mb-6 text-gray-600 dark:text-gray-400">Sign in to see your schedules, saved lessons and notes.</p>
          <Link href="/auth/signin?callbackUrl=/tools" className="inline-block rounded-lg bg-accent px-6 py-2.5 font-semibold text-white hover:bg-accent-hover">Sign in</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8 dark:bg-gray-900">
      <div className="mx-auto max-w-5xl">
        <div className="mb-6">
          <h1 className="flex items-center gap-2 text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl">
            <Wrench className="h-6 w-6 text-accent" aria-hidden /> Study tools
          </h1>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
            Schedules, weekly challenges, saved lessons, notes and a focus timer.{' '}
            <Link href="/calendar" className="inline-flex items-center gap-1 font-medium text-accent-hover hover:underline dark:text-accent-muted">
              <CalendarDays className="h-4 w-4" aria-hidden /> Your calendar
            </Link>
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <div id="schedules" className="scroll-mt-20"><StudyPlanner /></div>
            <div id="challenges" className="scroll-mt-20"><ChallengesWidget /></div>
            <ChallengeAFriend />
          </div>
          <div className="space-y-6">
            <PomodoroTimer />

            <section id="saved" aria-labelledby="saved-heading" className={card}>
              <h2 id="saved-heading" className="mb-4 flex items-center gap-1.5 font-bold text-gray-900 dark:text-white">
                <Bookmark className="h-4 w-4 text-accent" aria-hidden /> Saved lessons
              </h2>
              {bookmarks.length === 0 ? (
                <EmptyState icon={Bookmark} message="Bookmark a lesson while studying and it will show up here." ctaHref="/topics" ctaLabel="Browse topics" compact />
              ) : (
                <ul className="space-y-1">
                  {bookmarks.map((b) => (
                    <li key={`${b.topicSlug}-${b.part}`} className="flex items-center justify-between gap-2">
                      <Link href={`/topics/${b.topicSlug}?part=${b.part}`} className="min-w-0 flex-1 truncate rounded-lg px-2 py-1.5 text-sm font-medium text-gray-800 hover:bg-accent-subtle hover:text-accent-hover dark:text-gray-200 dark:hover:bg-accent-light/20">
                        {b.title}
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeBookmark(b.topicSlug, b.part)}
                        className="shrink-0 rounded-md p-1 text-gray-500 hover:text-red-600 dark:text-gray-400"
                        aria-label={`Remove bookmark for ${b.title}`}
                      >
                        <X className="h-4 w-4" aria-hidden />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            <section id="notes" aria-labelledby="notes-heading" className={card}>
              <div className="mb-4 flex items-center justify-between">
                <h2 id="notes-heading" className="flex items-center gap-1.5 font-bold text-gray-900 dark:text-white">
                  <NotebookPen className="h-4 w-4 text-accent" aria-hidden /> My notes
                </h2>
                {notes.length > 0 && <Link href="/notes" className="text-xs font-medium text-accent-hover hover:underline dark:text-accent-muted">View all →</Link>}
              </div>
              {notes.length === 0 ? (
                <EmptyState icon={NotebookPen} message="Notes you take on any topic are saved here." ctaHref="/topics" ctaLabel="Find a topic" compact />
              ) : (
                <ul className="space-y-1">
                  {notes.slice(0, 6).map((n) => (
                    <li key={n.topicSlug}>
                      <Link href={`/topics/${n.topicSlug}`} className="block rounded-lg px-2 py-1.5 hover:bg-accent-subtle dark:hover:bg-accent-light/20">
                        <span className="block truncate text-sm font-medium text-gray-800 dark:text-gray-200">{n.topicTitle}</span>
                        <span className="block truncate text-xs text-gray-600 dark:text-gray-400">
                          {n.content.replace(/\s+/g, ' ').trim().slice(0, 90) || (n.drawing ? 'Hand-drawn sketch' : 'Empty note')}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            <div className={card}>
              <RandomPracticeButton />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
