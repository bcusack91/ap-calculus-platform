'use client'

import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { CalendarPlus, Gamepad2, Play, Radio, Swords, Trophy } from 'lucide-react'
import FocusTrapDialog from '@/components/FocusTrapDialog'
import VocabMatchPanel from '@/components/competitive/VocabMatchPanel'
import HelpLink, { HELP_ARTICLES } from '@/components/HelpLink'
import ClassGameOptions, {
  DEFAULT_CLASS_GAME,
  classGameRequestBody,
  type ClassGameSettings,
} from '@/components/teacher/ClassGameOptions'
import QuickAssign, { type QuickAssignClass } from '@/components/teacher/QuickAssign'
import type { CourseGroup } from '@/components/teacher/AssignmentModal'
import { SampleDataBadge } from '@/components/teacher/DemoClass'
import {
  CLASS_GAME_KINDS,
  TONE_CHIP,
  competitionStatusLabel,
  gameModeLabel,
  lobbyStatusLabel,
  topicLabel,
} from '@/lib/teacher-labels'

/**
 * Class games (Plan G3): ONE place for every way to play games with a class.
 *
 *   Live       → a live class game now (TeacherLobby), and ranked class
 *                matches (ClassMatchPool, opened from a live lesson)
 *   Scheduled  → a class game on the calendar (ScheduledCompetition), launched
 *                into a live game at game time
 *   Homework   → game practice as an assignment (COMPETITIVE_PRACTICE)
 *
 * Used by the hub (/teacher/games, any class) and by a class page's
 * Work › Class games view (`fixedClassId`), so the two never drift apart.
 */

export type ClassGamesMode = 'live' | 'scheduled'

interface LobbySummary {
  id: string
  joinCode: string
  name: string
  gameMode: string
  numTeams: number
  format?: string | null
  status: string
  createdAt: string
  classroom: { id: string; name: string } | null
  _count: { participants: number }
}

interface ScheduledGame {
  id: string
  classroomId: string
  title: string
  topicSlug: string
  gameMode: string
  status: string
  scheduledAt: string
  endsAt: string
  duration: number
  _count: { participants: number }
}

const inputCls =
  'w-full px-4 py-3 border-2 border-gray-200 dark:border-gray-600 rounded-xl focus:border-accent focus:outline-none dark:bg-gray-700 dark:text-white'

export default function ClassGames({
  classes,
  fixedClassId,
  initialMode = 'live',
  onModeChange,
}: {
  /** The teacher's active classes. */
  classes: QuickAssignClass[]
  /** On a class page: every action is for this class, no picker. */
  fixedClassId?: string
  initialMode?: ClassGamesMode
  onModeChange?: (mode: ClassGamesMode) => void
}) {
  const router = useRouter()
  const [mode, setModeState] = useState<ClassGamesMode>(initialMode)
  const setMode = (m: ClassGamesMode) => {
    setModeState(m)
    onModeChange?.(m)
  }
  const scopeIds = fixedClassId ? [fixedClassId] : classes.map((c) => c.id)
  const className = (id: string | null | undefined) => classes.find((c) => c.id === id)?.name ?? ''
  const isDemoClass = (id: string | null | undefined) => !!classes.find((c) => c.id === id)?.isDemo

  const [courses, setCourses] = useState<CourseGroup[]>([])
  const loadCourses = useCallback(() => {
    if (courses.length > 0) return
    fetch('/api/teacher/topics')
      .then((r) => (r.ok ? r.json() : []))
      .then((j) => setCourses(Array.isArray(j) ? j : []))
      .catch(() => {})
  }, [courses.length])
  const titleMap = new Map(courses.flatMap((c) => c.topics.map((t) => [t.slug, t.title] as const)))

  // ── Live games ────────────────────────────────────────────────────────
  const [lobbies, setLobbies] = useState<LobbySummary[] | null>(null)
  const loadLobbies = useCallback(async () => {
    try {
      const res = await fetch('/api/teacher/lobby')
      const j = res.ok ? await res.json() : { lobbies: [] }
      setLobbies(j.lobbies ?? [])
    } catch {
      setLobbies([])
    }
  }, [])

  // ── Scheduled games ───────────────────────────────────────────────────
  const [scheduled, setScheduled] = useState<ScheduledGame[] | null>(null)
  const scopeKey = scopeIds.join(',')
  const loadScheduled = useCallback(async () => {
    const ids = scopeKey ? scopeKey.split(',') : []
    const lists = await Promise.all(
      ids.map((id) =>
        fetch(`/api/teacher/classrooms/${id}/competitions`)
          .then((r) => (r.ok ? r.json() : { competitions: [] }))
          .then((j) => ((j.competitions ?? []) as ScheduledGame[]).map((c) => ({ ...c, classroomId: id })))
          .catch(() => [] as ScheduledGame[]),
      ),
    )
    setScheduled(lists.flat().sort((a, b) => new Date(b.scheduledAt).getTime() - new Date(a.scheduledAt).getTime()))
  }, [scopeKey])

  useEffect(() => {
    if (mode === 'live' && lobbies === null) void loadLobbies()
    if (mode === 'scheduled') {
      void loadScheduled()
      loadCourses()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, scopeKey])

  // ── Start a live game ────────────────────────────────────────────────
  const [liveOpen, setLiveOpen] = useState(false)
  const [liveClass, setLiveClass] = useState(fixedClassId ?? '')
  const [liveSettings, setLiveSettings] = useState<ClassGameSettings>(DEFAULT_CLASS_GAME)
  const [liveBusy, setLiveBusy] = useState(false)
  const [liveError, setLiveError] = useState('')
  const startLive = async () => {
    setLiveBusy(true)
    setLiveError('')
    try {
      const classId = fixedClassId ?? (liveClass || null)
      const res = await fetch('/api/teacher/lobby', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(classGameRequestBody(liveSettings, classId, `${className(classId) || 'Class'} game`)),
      })
      const j = await res.json().catch(() => ({}))
      if (res.ok && j.lobby?.id) {
        router.push(`/teacher/lobby/${j.lobby.id}`)
        return
      }
      setLiveError(j.error || 'Could not start the class game. Please try again.')
    } catch {
      setLiveError('Could not start the class game. Check your connection and try again.')
    }
    setLiveBusy(false)
  }

  // ── Schedule a game ──────────────────────────────────────────────────
  const [schedOpen, setSchedOpen] = useState(false)
  const [schedForm, setSchedForm] = useState({ classId: fixedClassId ?? '', title: '', topicSlug: '', scheduledAt: '', durationMin: '10' })
  const [schedBusy, setSchedBusy] = useState(false)
  const [schedError, setSchedError] = useState('')
  const schedClass = fixedClassId ?? schedForm.classId
  const submitSchedule = async () => {
    if (!schedClass || !schedForm.title.trim() || !schedForm.topicSlug || !schedForm.scheduledAt) return
    setSchedBusy(true)
    setSchedError('')
    try {
      const start = new Date(schedForm.scheduledAt)
      const durationMin = Math.max(1, Math.min(60, Math.floor(Number(schedForm.durationMin) || 10)))
      const res = await fetch(`/api/teacher/classrooms/${schedClass}/competitions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: schedForm.title.trim(),
          topicSlug: schedForm.topicSlug,
          scheduledAt: start.toISOString(),
          endsAt: new Date(start.getTime() + durationMin * 60 * 1000).toISOString(),
          duration: durationMin * 60, // stored in seconds
        }),
      })
      if (res.ok) {
        setSchedOpen(false)
        setSchedForm({ classId: fixedClassId ?? '', title: '', topicSlug: '', scheduledAt: '', durationMin: '10' })
        await loadScheduled()
      } else {
        const j = await res.json().catch(() => ({}))
        setSchedError(j.error || 'Could not schedule the game.')
      }
    } catch {
      setSchedError('Could not schedule the game.')
    } finally {
      setSchedBusy(false)
    }
  }

  // Launching turns the calendar entry into a live game students join by code.
  const [launching, setLaunching] = useState<string | null>(null)
  const [launchError, setLaunchError] = useState('')
  const launch = async (g: ScheduledGame) => {
    setLaunching(g.id)
    setLaunchError('')
    try {
      const res = await fetch(`/api/teacher/classrooms/${g.classroomId}/competitions/${g.id}/launch`, { method: 'POST' })
      const j = await res.json().catch(() => ({}))
      if (res.ok && j.lobby?.id) {
        router.push(`/teacher/lobby/${j.lobby.id}`)
        return
      }
    } catch {
      // fall through
    }
    setLaunchError('Could not launch the class game. Please try again.')
    setLaunching(null)
  }

  // ── Homework ─────────────────────────────────────────────────────────
  const [homeworkOpen, setHomeworkOpen] = useState(false)

  const visibleLobbies = (lobbies ?? []).filter((l) => !fixedClassId || l.classroom?.id === fixedClassId)
  const tabCls = (on: boolean) =>
    `flex-1 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${
      on ? 'bg-accent text-white shadow' : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700'
    }`

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="inline-flex items-center gap-2 text-xl font-bold text-gray-900 dark:text-white">
            <Swords className="h-5 w-5 text-accent" aria-hidden /> Class games
            <HelpLink article={HELP_ARTICLES.classGamesAndLiveLessons} label="How class games work" />
          </h2>
          <button
            onClick={() => setHomeworkOpen(true)}
            className="text-sm font-semibold text-accent hover:text-accent-hover hover:underline"
          >
            Assign {CLASS_GAME_KINDS.homework.label.toLowerCase()}
          </button>
        </div>
        <div role="tablist" aria-label="Class game mode" className="mt-4 flex gap-1 rounded-xl bg-gray-50 p-1 dark:bg-gray-900/40">
          <button role="tab" aria-selected={mode === 'live'} onClick={() => setMode('live')} className={tabCls(mode === 'live')}>
            Live
          </button>
          <button role="tab" aria-selected={mode === 'scheduled'} onClick={() => setMode('scheduled')} className={tabCls(mode === 'scheduled')}>
            Scheduled
          </button>
        </div>

        {mode === 'live' ? (
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-gray-200 dark:border-gray-700 p-5">
              <h3 className="flex items-center gap-2 font-bold text-gray-900 dark:text-white">
                <Gamepad2 className="h-5 w-5 text-accent" aria-hidden /> {CLASS_GAME_KINDS.live.label}
              </h3>
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">{CLASS_GAME_KINDS.live.description}</p>
              <button
                onClick={() => { setLiveError(''); setLiveOpen(true) }}
                className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-green-700 px-4 py-2 text-sm font-semibold text-white hover:bg-green-800"
              >
                <Play className="h-4 w-4" aria-hidden /> Start a live game
              </button>
            </div>
            <div className="rounded-xl border border-gray-200 dark:border-gray-700 p-5">
              <h3 className="flex items-center gap-2 font-bold text-gray-900 dark:text-white">
                <Trophy className="h-5 w-5 text-accent" aria-hidden /> {CLASS_GAME_KINDS.ranked.label}
              </h3>
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">{CLASS_GAME_KINDS.ranked.description}</p>
              <p className="mt-3 flex items-start gap-1.5 text-sm text-gray-700 dark:text-gray-300">
                <Radio className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
                {fixedClassId ? (
                  <span>Start a live lesson at the top of this page, then open ranked matches from the lesson.</span>
                ) : (
                  <span>
                    Start a live lesson from a class page, then open ranked matches from the lesson.
                    {classes.filter((c) => !c.isDemo).length > 0 && (
                      <>
                        {' '}
                        {classes.filter((c) => !c.isDemo).slice(0, 3).map((c, i) => (
                          <span key={c.id}>
                            {i > 0 && ', '}
                            <Link href={`/teacher/classroom/${c.id}`} className="font-semibold text-accent hover:underline">
                              {c.name}
                            </Link>
                          </span>
                        ))}
                      </>
                    )}
                  </span>
                )}
              </p>
            </div>
            {fixedClassId && !isDemoClass(fixedClassId) && (
              <div className="md:col-span-2 empty:hidden">
                <VocabMatchPanel classroomId={fixedClassId} />
              </div>
            )}
            <div className="md:col-span-2">
              <h3 className="mb-2 text-sm font-bold text-gray-700 dark:text-gray-300">Recent live games</h3>
              {lobbies === null ? (
                <div className="h-14 rounded-xl bg-gray-100 dark:bg-gray-700 animate-pulse" aria-busy="true" />
              ) : visibleLobbies.length === 0 ? (
                <p className="rounded-xl border border-dashed border-gray-300 dark:border-gray-600 p-4 text-sm text-gray-600 dark:text-gray-400">
                  No live games yet.
                </p>
              ) : (
                <ul className="space-y-2">
                  {visibleLobbies.slice(0, 8).map((l) => {
                    const st = lobbyStatusLabel(l.status)
                    return (
                      <li key={l.id}>
                        <Link
                          href={`/teacher/lobby/${l.id}`}
                          className="flex items-center justify-between gap-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-3 hover:border-accent transition-colors"
                        >
                          <span className="min-w-0">
                            <span className="block truncate font-semibold text-gray-900 dark:text-white">{l.name}</span>
                            <span className="block text-xs text-gray-600 dark:text-gray-400">
                              Code <span className="font-mono font-bold text-accent">{l.joinCode}</span>
                              {' · '}{l._count.participants} players
                              {' · '}{l.format === 'RACE_FFA' ? 'Free-for-all' : `${l.numTeams} teams`}
                              {l.gameMode === 'CHAOS' ? ' · Chaos' : ''}
                              {!fixedClassId && l.classroom ? ` · ${l.classroom.name}` : ''}
                            </span>
                          </span>
                          <span className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium ${TONE_CHIP[st.tone]}`}>{st.label}</span>
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              )}
            </div>
          </div>
        ) : (
          <div className="mt-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <p className="max-w-2xl text-sm text-gray-600 dark:text-gray-400">{CLASS_GAME_KINDS.scheduled.description}</p>
              <button
                onClick={() => { loadCourses(); setSchedError(''); setSchedOpen(true) }}
                disabled={scopeIds.length === 0}
                className="inline-flex items-center gap-1.5 rounded-xl bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-accent-hover disabled:opacity-50"
              >
                <CalendarPlus className="h-4 w-4" aria-hidden /> Schedule a class game
              </button>
            </div>
            {launchError && <p role="alert" className="mt-3 text-sm text-red-700 dark:text-red-400">{launchError}</p>}
            {scheduled === null ? (
              <div className="mt-4 h-14 rounded-xl bg-gray-100 dark:bg-gray-700 animate-pulse" aria-busy="true" />
            ) : scheduled.length === 0 ? (
              <p className="mt-4 rounded-xl border border-dashed border-gray-300 dark:border-gray-600 p-4 text-sm text-gray-600 dark:text-gray-400">
                No scheduled class games.
              </p>
            ) : (
              <ul className="mt-4 space-y-3">
                {scheduled.map((g) => {
                  const st = competitionStatusLabel(g.status)
                  return (
                    <li key={g.id} className="rounded-xl border border-accent-light dark:border-accent-light/40 bg-accent-subtle dark:bg-accent-light/10 p-4">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <h4 className="font-semibold text-gray-900 dark:text-white">{g.title}</h4>
                          <p className="mt-1 flex flex-wrap gap-x-3 text-xs text-gray-600 dark:text-gray-400">
                            {!fixedClassId && <span>{className(g.classroomId)}</span>}
                            <span>Topic: {topicLabel(g.topicSlug, titleMap)}</span>
                            <span>{gameModeLabel(g.gameMode)}</span>
                            <span>{Math.round(g.duration / 60)} min</span>
                            {isDemoClass(g.classroomId) && <SampleDataBadge />}
                          </p>
                          <p className="mt-1 text-xs text-gray-600 dark:text-gray-400">
                            {new Date(g.scheduledAt).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}
                            {' · '}{g._count.participants} players
                          </p>
                        </div>
                        <span className={`shrink-0 rounded-lg px-2 py-1 text-xs font-semibold ${TONE_CHIP[st.tone]}`}>{st.label}</span>
                      </div>
                      {g.status === 'SCHEDULED' && (
                        <button
                          onClick={() => launch(g)}
                          disabled={launching === g.id}
                          className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-green-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-green-800 disabled:opacity-50"
                          title="Start this class game now. Students join with the game code."
                        >
                          <Play className="h-3.5 w-3.5" aria-hidden /> {launching === g.id ? 'Launching…' : 'Launch now'}
                        </button>
                      )}
                    </li>
                  )
                })}
              </ul>
            )}
          </div>
        )}
      </div>

      {/* Start a live game */}
      <FocusTrapDialog open={liveOpen} onClose={() => setLiveOpen(false)} title="Start a live class game">
        <div className="p-4 sm:p-8">
          <h2 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">Start a live class game</h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
            {CLASS_GAME_KINDS.live.description} Students don&apos;t need Competitive Mode unlocked.
          </p>
          {!fixedClassId && classes.length > 0 && (
            <label className="mb-4 block text-sm" htmlFor="class-games-live-class">
              <span className="mb-1 block font-semibold text-gray-700 dark:text-gray-300">Class</span>
              <select
                id="class-games-live-class"
                value={liveClass}
                onChange={(e) => setLiveClass(e.target.value)}
                className={inputCls}
              >
                <option value="">No class: anyone with the code can join</option>
                {classes.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </label>
          )}
          <ClassGameOptions
            value={liveSettings}
            onChange={setLiveSettings}
            namePlaceholder={`${className(fixedClassId ?? liveClass) || 'Class'} game`}
            idPrefix="class-games-live"
          />
          {liveError && (
            <p role="alert" className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-800 dark:bg-red-900/30 dark:text-red-400">
              {liveError}
            </p>
          )}
          <div className="mt-6 flex gap-3">
            <button
              onClick={() => setLiveOpen(false)}
              className="flex-1 rounded-xl bg-gray-100 px-6 py-3 font-semibold text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
            >
              Cancel
            </button>
            <button
              onClick={startLive}
              disabled={liveBusy}
              className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-green-700 px-6 py-3 font-semibold text-white hover:bg-green-800 disabled:opacity-50"
            >
              <Play className="h-4 w-4" aria-hidden /> {liveBusy ? 'Starting…' : 'Start game'}
            </button>
          </div>
        </div>
      </FocusTrapDialog>

      {/* Schedule a game */}
      <FocusTrapDialog open={schedOpen} onClose={() => setSchedOpen(false)} title="Schedule a class game">
        <div className="p-4 sm:p-8">
          <h2 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">Schedule a class game</h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
            Students see this on their assignments page so they know to be in class. At game time, choose{' '}
            <strong>Launch now</strong> to open it.
          </p>
          <div className="space-y-4">
            {!fixedClassId && (
              <div>
                <label htmlFor="schedule-class" className="mb-1 block text-sm font-semibold text-gray-700 dark:text-gray-300">Class *</label>
                <select
                  id="schedule-class"
                  value={schedForm.classId}
                  onChange={(e) => setSchedForm({ ...schedForm, classId: e.target.value })}
                  className={inputCls}
                >
                  <option value="">Select a class…</option>
                  {classes.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>
            )}
            <div>
              <label htmlFor="schedule-title" className="mb-1 block text-sm font-semibold text-gray-700 dark:text-gray-300">Title *</label>
              <input
                id="schedule-title"
                type="text"
                value={schedForm.title}
                onChange={(e) => setSchedForm({ ...schedForm, title: e.target.value })}
                placeholder="e.g., Friday derivatives showdown"
                className={inputCls}
              />
            </div>
            <div>
              <label htmlFor="schedule-topic" className="mb-1 block text-sm font-semibold text-gray-700 dark:text-gray-300">Topic *</label>
              <select
                id="schedule-topic"
                value={schedForm.topicSlug}
                onChange={(e) => setSchedForm({ ...schedForm, topicSlug: e.target.value })}
                className={inputCls}
              >
                <option value="">{courses.length === 0 ? 'Loading topics…' : 'Select a topic…'}</option>
                {courses.map((c) => (
                  <optgroup key={c.courseSlug} label={c.courseTitle}>
                    {c.topics.map((t) => (
                      <option key={t.slug} value={t.slug}>{t.title}</option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="schedule-when" className="mb-1 block text-sm font-semibold text-gray-700 dark:text-gray-300">When *</label>
                <input
                  id="schedule-when"
                  type="datetime-local"
                  value={schedForm.scheduledAt}
                  onChange={(e) => setSchedForm({ ...schedForm, scheduledAt: e.target.value })}
                  className={inputCls}
                />
              </div>
              <div>
                <label htmlFor="schedule-duration" className="mb-1 block text-sm font-semibold text-gray-700 dark:text-gray-300">Duration (minutes)</label>
                <input
                  id="schedule-duration"
                  type="number"
                  min="1"
                  max="60"
                  value={schedForm.durationMin}
                  onChange={(e) => setSchedForm({ ...schedForm, durationMin: e.target.value })}
                  className={inputCls}
                />
              </div>
            </div>
          </div>
          {schedError && (
            <p role="alert" className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-800 dark:bg-red-900/30 dark:text-red-400">
              {schedError}
            </p>
          )}
          <div className="mt-6 flex gap-3">
            <button
              onClick={() => setSchedOpen(false)}
              className="flex-1 rounded-xl bg-gray-100 px-6 py-3 font-semibold text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
            >
              Cancel
            </button>
            <button
              onClick={submitSchedule}
              disabled={!schedClass || !schedForm.title.trim() || !schedForm.topicSlug || !schedForm.scheduledAt || schedBusy}
              className="flex-1 rounded-xl bg-accent px-6 py-3 font-semibold text-white hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-50"
            >
              {schedBusy ? 'Scheduling…' : 'Schedule'}
            </button>
          </div>
        </div>
      </FocusTrapDialog>

      {/* Game practice as homework: the normal assignment dialog, pre-set. */}
      <QuickAssign
        open={homeworkOpen}
        onClose={() => setHomeworkOpen(false)}
        classrooms={fixedClassId ? classes.filter((c) => c.id === fixedClassId) : classes}
        preset={{ type: 'COMPETITIVE_PRACTICE', title: 'Game practice' }}
      />
    </div>
  )
}
