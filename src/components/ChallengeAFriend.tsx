'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Swords } from 'lucide-react'
import { COMPETITIVE_COURSES } from '@/lib/competitive-catalog'
import { buildMultiSlug } from '@/lib/competitive-utils'

/**
 * Challenge a Friend (plan E1): a real, playable challenge link.
 *
 * The challenger picks a course and a topic, plays a fixed set of 10
 * questions, and then shares /competitive/async/<id>. Anyone with the link
 * plays the SAME 10 questions, signed in or not (guests play without an
 * account: src/lib/guest-challenge), and sees who scored higher.
 *
 * (Replaces the old query-string link, which only unlocked a subject.)
 */

const QUESTION_COUNT = 10
const MIX = '__mix__'

interface Topic { slug: string; title: string; completed: boolean }
interface Unit { name: string; slug: string; topics: Topic[] }

/**
 * W19 squad challenges reuse this picker: `create` posts the round somewhere
 * else (a squad) and returns the page to open; `title` and `blurb` replace
 * the friend-link copy.
 */
export interface ChallengeTargetProps {
  create?: (args: { topicSlug: string; courseSlug: string }) => Promise<string>
  title?: string
  blurb?: string
}

export function ChallengeAFriend({ initialCourse, note, create: createOverride, title, blurb }: { initialCourse?: string; note?: string } & ChallengeTargetProps = {}) {
  const router = useRouter()
  const [course, setCourse] = useState(() =>
    COMPETITIVE_COURSES.some(c => c.slug === initialCourse) ? initialCourse! : COMPETITIVE_COURSES[0]?.slug ?? 'ap-calculus-ab',
  )
  const [units, setUnits] = useState<Unit[] | null>(null)
  const [topic, setTopic] = useState<string>('')
  const [loadingTopics, setLoadingTopics] = useState(false)
  const [creating, setCreating] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    const load = async () => {
      setLoadingTopics(true)
      setError(null)
      setUnits(null)
      setTopic('')
      try {
        const res = await fetch(`/api/competitive/course-topics?course=${encodeURIComponent(course)}`)
        if (!res.ok) throw new Error()
        const data = (await res.json()) as { units?: Unit[] }
        if (cancelled) return
        const u = (data.units ?? []).filter(x => x.topics.length > 0)
        setUnits(u)
        const completed = u.flatMap(x => x.topics.filter(t => t.completed))
        setTopic(completed.length >= 2 ? MIX : completed[0]?.slug ?? u[0]?.topics[0]?.slug ?? '')
      } catch {
        if (!cancelled) setError('Could not load topics for this course.')
      } finally {
        if (!cancelled) setLoadingTopics(false)
      }
    }
    void load()
    return () => { cancelled = true }
  }, [course])

  const completedSlugs = (units ?? []).flatMap(u => u.topics.filter(t => t.completed).map(t => t.slug))

  const create = async () => {
    if (creating || !topic) return
    const topicSlug = topic === MIX ? buildMultiSlug(completedSlugs) : topic
    setCreating(true)
    setError(null)
    try {
      if (createOverride) {
        router.push(await createOverride({ topicSlug, courseSlug: course }))
        return
      }
      const res = await fetch('/api/competitive/async-challenge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topicSlug, questionCount: QUESTION_COUNT }),
      })
      const data = await res.json()
      if (!res.ok || !data.challengeId) throw new Error(data.error || 'Could not create the challenge')
      // The challenger plays first; the results page then offers the share sheet.
      router.push(`/competitive/async/${data.challengeId}`)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not create the challenge')
      setCreating(false)
    }
  }

  const selectClass = 'w-full rounded-lg border border-card-border bg-card px-3 py-2 text-sm text-foreground'

  return (
    <div className="rounded-3xl border border-card-border bg-card p-6 shadow-sm">
      <h3 className="flex items-center gap-2 text-xl font-bold text-foreground">
        <Swords className="h-5 w-5 text-accent" aria-hidden="true" /> {title ?? 'Challenge a friend'}
      </h3>
      <p className="mt-1 mb-5 text-sm text-muted-foreground">
        {blurb ?? `Play ${QUESTION_COUNT} questions, then send the link. Your friend answers the same ${QUESTION_COUNT}, even without an account, and you both see who scored higher.`}
      </p>
      {note && <p className="mb-4 rounded-xl bg-accent-subtle p-3 text-sm text-foreground ring-1 ring-accent-light">{note}</p>}

      <div className="space-y-4">
        <div>
          <label htmlFor="caf-course" className="mb-1 block text-sm font-medium text-foreground">Course</label>
          <select id="caf-course" value={course} onChange={e => setCourse(e.target.value)} className={selectClass}>
            {COMPETITIVE_COURSES.map(c => (
              <option key={c.slug} value={c.slug}>{c.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="caf-topic" className="mb-1 block text-sm font-medium text-foreground">Topic</label>
          <select
            id="caf-topic"
            value={topic}
            onChange={e => setTopic(e.target.value)}
            disabled={loadingTopics || !units}
            className={selectClass}
          >
            {loadingTopics && <option value="">Loading topics…</option>}
            {!loadingTopics && completedSlugs.length >= 2 && (
              <option value={MIX}>Mix of the topics I&apos;ve finished ({completedSlugs.length})</option>
            )}
            {(units ?? []).map(u => (
              <optgroup key={u.slug} label={u.name}>
                {u.topics.map(t => (
                  <option key={t.slug} value={t.slug}>{t.completed ? `${t.title} ✓` : t.title}</option>
                ))}
              </optgroup>
            ))}
          </select>
        </div>

        <button
          type="button"
          onClick={create}
          disabled={creating || !topic}
          className="w-full rounded-xl bg-gradient-to-r from-accent to-accent-secondary py-3 font-bold text-white shadow-md transition-all hover:from-accent-hover hover:to-accent-secondary-hover disabled:opacity-60"
        >
          {creating ? 'Setting up your questions…' : 'Play my round'}
        </button>
        {error && <p className="text-sm text-red-700 dark:text-red-400" role="alert">{error}</p>}
      </div>
    </div>
  )
}
