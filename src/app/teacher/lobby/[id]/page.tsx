'use client'

import { use, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'
import { isFreeForAll, lobbyTimeIsUp, rankPlayers } from '@/lib/lobby-standings'
import { lobbyStatusLabel } from '@/lib/teacher-labels'
import RemovedPlayers from '@/components/RemovedPlayers'
import NameChangeGate, { isNameChangeResponse } from '@/components/NameChangeGate'

interface Participant {
  id: string
  userId: string
  team: number | null
  mmrAtJoin: number
  joinedAt: string
  score: number
  questionsAnswered: number
  questionsCorrect: number
  user: { id: string; name: string | null; email: string | null; image: string | null }
}

interface LobbyDetail {
  id: string
  joinCode: string
  name: string
  topicSlug: string | null
  gameMode: string
  chaosIntensity?: string
  numTeams: number
  status: 'OPEN' | 'IN_PROGRESS' | 'CLOSED'
  createdAt: string
  startedAt: string | null
  closedAt: string | null
  endsAt: string | null
  courseSlug: string | null
  topicSlugs: string[]
  durationSec: number
  studentHosted?: boolean
  format?: string | null
  maxPlayers?: number | null
  teacher: { id: string; name: string | null; email: string | null }
  classroom: { id: string; name: string } | null
  participants: Participant[]
  /** Host only: players they removed. */
  removed?: { id: string; name: string }[]
}

interface CourseInfo { slug: string; name: string }
interface TopicInfo { slug: string; title: string }

const TEAM_COLORS = [
  'bg-rose-100 text-rose-900 border-rose-300',
  'bg-sky-100 text-sky-900 border-sky-300',
  'bg-emerald-100 text-emerald-900 border-emerald-300',
  'bg-amber-100 text-amber-900 border-amber-300',
  'bg-violet-100 text-violet-900 border-violet-300',
  'bg-orange-100 text-orange-900 border-orange-300',
  'bg-teal-100 text-teal-900 border-teal-300',
  'bg-pink-100 text-pink-900 border-pink-300',
]

const PRESET_DURATIONS = [
  { label: '5 min', sec: 300 },
  { label: '10 min', sec: 600 },
  { label: '15 min', sec: 900 },
]

export default function TeacherLobbyDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const router = useRouter()
  const { status } = useSession()
  const [lobby, setLobby] = useState<LobbyDetail | null>(null)
  const [isTeacher, setIsTeacher] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  // Match settings (teacher-only)
  const [courses, setCourses] = useState<CourseInfo[]>([])
  const [topics, setTopics] = useState<TopicInfo[]>([])
  const [selCourse, setSelCourse] = useState<string>('')
  const [selTopics, setSelTopics] = useState<string[]>([])
  const [selDuration, setSelDuration] = useState<number>(600)
  const [customDurationMin, setCustomDurationMin] = useState<string>('')
  const [savingSettings, setSavingSettings] = useState(false)

  // Live countdown
  const [now, setNow] = useState(() => Date.now())
  // Device clock minus server clock, so a wrong clock cannot end the match early here.
  const clockSkew = useRef(0)
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now() - clockSkew.current), 500)
    return () => clearInterval(t)
  }, [])

  // Opening the lobby's link joins it, once. Someone who has already been in
  // it is never pulled back in: the poll can still fire after they leave.
  const closed = useRef(false)
  const linkJoin = useRef<'ready' | 'joining' | 'done'>('ready')

  const load = useCallback(async () => {
    if (linkJoin.current === 'joining') return
    try {
      let res = await fetch(`/api/teacher/lobby/${id}`)
      if (res.status === 403) {
        const why = await res.json().catch(() => null)
        if (why?.code === 'REMOVED') {
          closed.current = true // stop polling
          setLobby(null)
          setError(why.error)
          return
        }
        if (linkJoin.current !== 'ready') return
        linkJoin.current = 'joining'
        const join = await fetch('/api/teacher/lobby/join', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ lobbyId: id }),
        }).catch(() => null)
        // A dropped connection or the display-name check can be tried again.
        const retry = !join || (await isNameChangeResponse(join))
        linkJoin.current = join?.ok || retry ? 'ready' : 'done'
        if (!join?.ok) {
          const reason = await join?.json().catch(() => null)
          setError(reason?.error || 'Could not join this lobby. Trying again…')
          return
        }
        res = await fetch(`/api/teacher/lobby/${id}`)
      }
      const json = await res.json()
      if (!res.ok) {
        setError(json.error || 'Failed to load')
        return
      }
      if (linkJoin.current !== 'done') setError(null)
      linkJoin.current = 'done'
      if (typeof json.serverNow === 'number') clockSkew.current = Date.now() - json.serverNow
      closed.current = json.lobby.status === 'CLOSED'
      setLobby(json.lobby)
      setIsTeacher(json.isTeacher)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed')
    }
  }, [id])

  useEffect(() => {
    if (status === 'unauthenticated') router.push(`/auth/signin?callbackUrl=/teacher/lobby/${id}`)
  }, [status, router, id])

  useEffect(() => {
    if (status === 'authenticated') {
      void load()
      const t = setInterval(() => {
        // A finished match never changes: stop asking.
        if (!closed.current) void load()
      }, 1500)
      return () => clearInterval(t)
    }
  }, [status, load])

  // Student-hosted open lobbies close when the host abandons an empty waiting
  // room (nobody in it but themselves). Teacher lobbies are exempt, and a
  // lobby with other players present survives a host refresh — the 10-minute
  // heartbeat sweep handles a genuinely vanished host there.
  useEffect(() => {
    const onPageHide = () => {
      if (
        isTeacher &&
        lobby?.studentHosted &&
        lobby.status === 'OPEN' &&
        lobby.participants.length <= 1
      ) {
        navigator.sendBeacon(`/api/teacher/lobby/${id}/close`)
      }
    }
    window.addEventListener('pagehide', onPageHide)
    return () => window.removeEventListener('pagehide', onPageHide)
  }, [isTeacher, lobby?.studentHosted, lobby?.status, lobby?.participants.length, id])

  // Redirect participants into the play view once the match starts.
  useEffect(() => {
    // A student host plays their own game — unlike a teacher, who referees
    // from this control view, they follow everyone else into /play on start.
    // Once the timer has run out the match is over even if the stored status
    // has not caught up yet, and this page IS the leaderboard — bouncing a
    // player back into /play here is what hid the final scores.
    if (
      lobby?.status === 'IN_PROGRESS' &&
      !lobbyTimeIsUp(lobby, Date.now() - clockSkew.current) &&
      (!isTeacher || lobby.studentHosted)
    ) {
      router.replace(`/teacher/lobby/${id}/play`)
    }
  }, [lobby?.status, lobby?.endsAt, lobby?.studentHosted, isTeacher, router, id, lobby])

  // Initialize settings UI from lobby once loaded
  useEffect(() => {
    if (!lobby) return
    if (selCourse === '' && lobby.courseSlug) setSelCourse(lobby.courseSlug)
    if (selTopics.length === 0 && lobby.topicSlugs?.length) setSelTopics(lobby.topicSlugs)
    if (lobby.durationSec && [300, 600, 900].includes(lobby.durationSec)) {
      setSelDuration(lobby.durationSec)
    } else if (lobby.durationSec) {
      setSelDuration(0)
      setCustomDurationMin(String(Math.round(lobby.durationSec / 60)))
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lobby?.id])

  // Load supported courses (teacher only)
  useEffect(() => {
    if (!isTeacher) return
    void (async () => {
      const res = await fetch('/api/teacher/lobby/courses')
      const json = await res.json()
      if (res.ok) setCourses(json.courses || [])
    })()
  }, [isTeacher])

  // Load topics for selected course
  useEffect(() => {
    if (!isTeacher || !selCourse) {
      setTopics([])
      return
    }
    void (async () => {
      const res = await fetch(`/api/teacher/lobby/courses?course=${encodeURIComponent(selCourse)}`)
      const json = await res.json()
      if (res.ok) setTopics(json.topics || [])
    })()
  }, [isTeacher, selCourse])

  function toggleTopic(slug: string) {
    setSelTopics(prev => (prev.includes(slug) ? prev.filter(s => s !== slug) : [...prev, slug]))
  }

  async function saveSettings() {
    setSavingSettings(true)
    setError(null)
    try {
      const durationSec =
        selDuration > 0
          ? selDuration
          : Math.max(60, Math.min(60 * 60, Math.round((Number(customDurationMin) || 10) * 60)))
      const res = await fetch(`/api/teacher/lobby/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          courseSlug: selCourse || null,
          topicSlugs: selTopics,
          durationSec,
        }),
      })
      const json = await res.json()
      if (!res.ok) throw new Error(json.error || 'Failed')
      await load()
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed')
    } finally {
      setSavingSettings(false)
    }
  }

  async function balance() {
    setBusy(true); setError(null)
    try {
      const res = await fetch(`/api/teacher/lobby/${id}/balance`, { method: 'POST' })
      const json = await res.json()
      if (!res.ok) throw new Error(json.error || 'Failed')
      await load()
    } catch (e) { setError(e instanceof Error ? e.message : 'Failed') } finally { setBusy(false) }
  }

  async function start() {
    if (!selCourse || selTopics.length === 0) {
      setError('Pick a course and at least one topic before starting.')
      return
    }
    setBusy(true); setError(null)
    try {
      // Save settings first to make sure latest are persisted
      await saveSettings()
      const res = await fetch(`/api/teacher/lobby/${id}/start`, { method: 'POST' })
      const json = await res.json()
      if (!res.ok) throw new Error(json.error || 'Failed')
      await load()
    } catch (e) { setError(e instanceof Error ? e.message : 'Failed') } finally { setBusy(false) }
  }

  async function close() {
    if (!confirm('End / close this match?')) return
    setBusy(true)
    try {
      const res = await fetch(`/api/teacher/lobby/${id}/close`, { method: 'POST' })
      if (!res.ok) {
        const json = await res.json().catch(() => ({}))
        throw new Error(json.error || 'Failed')
      }
      await load()
    } catch (e) { setError(e instanceof Error ? e.message : 'Failed') } finally { setBusy(false) }
  }

  async function removePlayer(player: { id: string; name: string | null }, letBackIn = false) {
    if (!letBackIn && !confirm(`Remove ${player.name || 'this player'}? They can't rejoin unless you let them back in.`)) return
    setBusy(true); setError(null)
    let problem: string | null = null
    try {
      const res = await fetch(`/api/teacher/lobby/${id}/remove`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: player.id, letBackIn }),
      })
      if (!res.ok) problem = (await res.json().catch(() => null))?.error || 'That did not go through. Please try again.'
      await load()
    } catch {
      problem = 'That did not go through. Please try again.'
    }
    if (problem) setError(problem)
    setBusy(false)
  }

  async function leave() {
    if (!confirm('Leave this lobby?')) return
    try {
      await fetch(`/api/teacher/lobby/join?lobbyId=${id}`, { method: 'DELETE' })
      router.push('/competitive')
    } catch {}
  }

  const teamGroups = useMemo<Participant[][]>(() => {
    if (!lobby) return []
    const arr: Participant[][] = Array.from({ length: lobby.numTeams }, () => [])
    for (const p of lobby.participants) {
      if (p.team !== null && p.team !== undefined) arr[p.team]?.push(p)
    }
    return arr
  }, [lobby])

  const unassigned = useMemo<Participant[]>(() => {
    if (!lobby) return []
    return lobby.participants.filter(p => p.team === null || p.team === undefined)
  }, [lobby])

  const teamScores = useMemo(() => {
    return teamGroups.map((group, i) => ({
      team: i,
      score: group.reduce((s, p) => s + (p.score || 0), 0),
      answered: group.reduce((s, p) => s + (p.questionsAnswered || 0), 0),
      avgMMR: group.length ? Math.round(group.reduce((s, p) => s + p.mmrAtJoin, 0) / group.length) : 0,
      count: group.length,
    }))
  }, [teamGroups])

  if (status === 'loading' || !lobby) {
    return (
      <>
        <NameChangeGate />
        <div className="p-8 text-gray-600">
          <p>{error || 'Loading…'}</p>
          {error && (
            <button onClick={() => router.push('/competitive')} className="mt-3 font-semibold text-indigo-700 underline">
              Back to Competitive
            </button>
          )}
        </div>
      </>
    )
  }

  // Free-for-all: no sides, no balancing, one leaderboard. (Each player still
  // gets a team index at start so the Chaos engine's targeting works.)
  const isFfa = isFreeForAll(lobby)
  const ranked = rankPlayers(
    lobby.participants.map(p => ({
      id: p.id,
      name: p.user.name || p.user.email || 'Anonymous',
      team: p.team,
      score: p.score || 0,
      questionsCorrect: p.questionsCorrect || 0,
      questionsAnswered: p.questionsAnswered || 0,
    })),
  )
  // A student host auto-drafts at start (2v2) or plays free-for-all, so only
  // the teacher's classic team game still needs everyone placed first.
  const needsBalancing = !isFfa && !lobby.studentHosted

  const removeButton = (p: Participant) =>
    isTeacher && p.userId !== lobby.teacher.id ? (
      <button
        type="button"
        onClick={() => removePlayer(p.user)}
        disabled={busy}
        aria-label={`Remove ${p.user.name || 'player'}`}
        className="ml-3 px-2 py-1 font-sans text-sm font-medium text-rose-700 hover:underline disabled:opacity-50"
      >
        Remove
      </button>
    ) : null

  const endsAtMs = lobby.endsAt ? new Date(lobby.endsAt).getTime() : null
  const remainingSec = endsAtMs ? Math.max(0, Math.floor((endsAtMs - now) / 1000)) : null
  const remainingMin = remainingSec !== null ? Math.floor(remainingSec / 60) : null
  const remainingS = remainingSec !== null ? remainingSec % 60 : null

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-white p-6 text-gray-900">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{lobby.name}</h1>
            <p className="text-sm text-gray-500">
              {lobby.classroom ? `${lobby.classroom.name} · ` : ''}
              {isFfa ? 'Free-for-all' : `${lobby.numTeams} teams`} · {lobby.participants.length} participants
              {lobby.courseSlug ? ` · ${lobby.courseSlug}` : ''}
              {lobby.topicSlugs?.length ? ` · ${lobby.topicSlugs.length} topics` : ''}
            </p>
            {lobby.gameMode === 'CHAOS' && (
              <p className="mt-1 text-sm font-medium text-fuchsia-700">
                🎲 Chaos Mode ·{' '}
                {lobby.chaosIntensity === 'full'
                  ? 'Full effects (screen shake, blackout, flip)'
                  : 'Gentle effects (no shake, flash or blackout)'}
              </p>
            )}
          </div>
          <span
            className={
              'rounded-full px-3 py-1 text-xs font-medium ' +
              (lobby.status === 'OPEN'
                ? 'bg-green-100 text-green-800'
                : lobby.status === 'IN_PROGRESS'
                  ? 'bg-amber-100 text-amber-800'
                  : 'bg-gray-100 text-gray-700')
            }
          >
            {lobbyStatusLabel(lobby.status).label}
          </span>
        </div>

        <div className="rounded-lg border border-indigo-200 bg-white p-4 mb-5">
          <div className="text-sm text-gray-600">Share this code with students:</div>
          <div className="mt-1 text-3xl font-mono font-bold tracking-widest text-indigo-700">
            {lobby.joinCode}
          </div>
          <div className="mt-1 text-xs text-gray-500">
            Students go to <code>/competitive/join</code> and enter the code.
          </div>
        </div>

        {error && <div className="mb-4 rounded bg-red-50 p-3 text-sm text-red-700">{error}</div>}

        {/* Match settings — teacher only, while OPEN */}
        {isTeacher && lobby.status === 'OPEN' && (
          <div className="mb-5 rounded-lg border border-gray-200 bg-white p-5">
            <h2 className="text-lg font-semibold mb-3">Match settings</h2>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">Course</label>
              <select
                className="w-full rounded border-gray-300 sm:w-72"
                value={selCourse}
                onChange={e => { setSelCourse(e.target.value); setSelTopics([]) }}
              >
                <option value="">Select a course</option>
                {courses.map(c => (
                  <option key={c.slug} value={c.slug}>{c.name}</option>
                ))}
              </select>
            </div>

            {selCourse && (
              <div className="mb-4">
                <div className="flex items-baseline justify-between mb-1">
                  <label className="block text-sm font-medium text-gray-700">
                    Topics ({selTopics.length} selected)
                  </label>
                  <div className="flex gap-3 text-xs">
                    <button
                      type="button"
                      className="text-indigo-600 hover:underline"
                      onClick={() => setSelTopics(topics.map(t => t.slug))}
                    >
                      Select all
                    </button>
                    <button
                      type="button"
                      className="text-gray-500 hover:underline"
                      onClick={() => setSelTopics([])}
                    >
                      Clear
                    </button>
                  </div>
                </div>
                <div className="max-h-64 overflow-y-auto rounded border border-gray-200 p-2 grid sm:grid-cols-2 gap-1">
                  {topics.length === 0 && (
                    <div className="text-sm text-gray-500 p-2">Loading topics…</div>
                  )}
                  {topics.map(t => (
                    <label key={t.slug} className="flex items-center gap-2 text-sm p-1 rounded hover:bg-gray-50">
                      <input
                        type="checkbox"
                        checked={selTopics.includes(t.slug)}
                        onChange={() => toggleTopic(t.slug)}
                      />
                      <span>{t.title}</span>
                    </label>
                  ))}
                </div>
              </div>
            )}

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">Match length</label>
              <div className="flex flex-wrap items-center gap-2">
                {PRESET_DURATIONS.map(p => (
                  <button
                    key={p.sec}
                    type="button"
                    onClick={() => { setSelDuration(p.sec); setCustomDurationMin('') }}
                    className={
                      'rounded-md px-3 py-1.5 text-sm border ' +
                      (selDuration === p.sec
                        ? 'bg-indigo-600 text-white border-indigo-600'
                        : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50')
                    }
                  >
                    {p.label}
                  </button>
                ))}
                <div className="flex items-center gap-1">
                  <input
                    type="number"
                    min={1}
                    max={60}
                    placeholder="custom"
                    className="w-24 rounded border-gray-300 text-sm"
                    value={customDurationMin}
                    onChange={e => { setCustomDurationMin(e.target.value); setSelDuration(0) }}
                  />
                  <span className="text-sm text-gray-500">min</span>
                </div>
              </div>
            </div>

            <button
              onClick={saveSettings}
              disabled={savingSettings}
              className="rounded-md border border-indigo-600 px-3 py-1.5 text-sm font-medium text-indigo-700 hover:bg-indigo-50 disabled:opacity-50"
            >
              {savingSettings ? 'Saving…' : 'Save settings'}
            </button>
          </div>
        )}

        {isTeacher && lobby.status === 'OPEN' && (
          <div className="mb-5 flex flex-wrap gap-2">
            {!isFfa && (
              <button
                onClick={balance}
                disabled={busy || lobby.participants.length < lobby.numTeams}
                className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
              >
                Balance teams (snake-draft by MMR)
              </button>
            )}
            <button
              onClick={start}
              disabled={busy || (needsBalancing && unassigned.length > 0) || lobby.participants.length === 0 || !selCourse || selTopics.length === 0}
              className="rounded-md bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700 disabled:opacity-50"
            >
              Start match
            </button>
            <button
              onClick={close}
              disabled={busy}
              className="rounded-md border border-gray-300 px-4 py-2 text-sm hover:bg-gray-50 disabled:opacity-50"
            >
              Close lobby
            </button>
          </div>
        )}

        {lobby.status === 'IN_PROGRESS' && remainingSec !== null && (
          <div className="mb-5 rounded-lg border-2 border-amber-300 bg-amber-50 p-4 flex items-center justify-between">
            <div>
              <div className="text-xs uppercase tracking-wide text-amber-700">Time remaining</div>
              <div className="text-3xl font-mono font-bold text-amber-900">
                {String(remainingMin).padStart(2, '0')}:{String(remainingS).padStart(2, '0')}
              </div>
            </div>
            {isTeacher ? (
              <button
                onClick={close}
                disabled={busy}
                className="rounded-md bg-rose-600 px-4 py-2 text-sm font-medium text-white hover:bg-rose-700 disabled:opacity-50"
              >
                End match now
              </button>
            ) : (
              <a
                href={`/teacher/lobby/${id}/play`}
                className="rounded-md bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700"
              >
                Enter match →
              </a>
            )}
          </div>
        )}

        {!isTeacher && lobby.status === 'OPEN' && (
          <div className="mb-5">
            <button
              onClick={leave}
              className="rounded-md border border-gray-300 px-4 py-2 text-sm hover:bg-gray-50"
            >
              Leave lobby
            </button>
          </div>
        )}

        {(lobby.status === 'IN_PROGRESS' || lobby.status === 'CLOSED') && isFfa && (
          <>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              {lobby.status === 'CLOSED' ? 'Final leaderboard' : 'Leaderboard'}
            </h2>
            <ul className="rounded-lg border border-gray-200 bg-white divide-y mb-6">
              {ranked.map(p => (
                <li key={p.id} className="flex justify-between items-center p-3 text-sm">
                  <span>
                    <span className="font-mono text-gray-600 dark:text-gray-400 mr-2">#{p.rank}</span>
                    {p.rank === 1 && lobby.status === 'CLOSED' && <span className="mr-1">🏆</span>}
                    {p.name}
                  </span>
                  <span className="font-mono">
                    <span className="font-bold">{p.score}</span>
                    <span className="text-xs text-gray-500 ml-2">
                      {p.questionsCorrect}/{p.questionsAnswered}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </>
        )}

        {(lobby.status === 'IN_PROGRESS' || lobby.status === 'CLOSED') && !isFfa && (
          <>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">Team scoreboard</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-6">
              {teamScores
                .slice()
                .sort((a, b) => b.score - a.score)
                .map(s => (
                  <div
                    key={s.team}
                    className={'rounded-lg border-2 p-4 ' + TEAM_COLORS[s.team % TEAM_COLORS.length]}
                  >
                    <div className="flex items-baseline justify-between">
                      <div className="font-bold">Team {s.team + 1}</div>
                      <div className="text-2xl font-bold">{s.score}</div>
                    </div>
                    <div className="text-xs opacity-80">{s.answered} answered · {s.count} players</div>
                  </div>
                ))}
            </div>

            <h2 className="text-lg font-semibold text-gray-900 mb-2">Top players</h2>
            <ul className="rounded-lg border border-gray-200 bg-white divide-y mb-6">
              {lobby.participants
                .slice()
                .sort((a, b) => (b.score || 0) - (a.score || 0))
                .slice(0, 10)
                .map((p, i) => (
                  <li key={p.id} className="flex justify-between items-center p-3 text-sm">
                    <span>
                      <span className="font-mono text-gray-600 dark:text-gray-400 mr-2">#{i + 1}</span>
                      {p.user.name || p.user.email || 'Anonymous'}
                      {p.team !== null && p.team !== undefined && (
                        <span className="ml-2 text-xs text-gray-500">Team {p.team + 1}</span>
                      )}
                    </span>
                    <span className="font-mono">
                      <span className="font-bold">{p.score || 0}</span>
                      <span className="text-xs text-gray-500 ml-2">
                        {p.questionsCorrect || 0}/{p.questionsAnswered || 0}
                      </span>
                    </span>
                  </li>
                ))}
            </ul>
          </>
        )}

        {lobby.status === 'OPEN' && !!lobby.removed?.length && (
          <RemovedPlayers players={lobby.removed} onLetBackIn={p => removePlayer(p, true)} />
        )}

        {lobby.status === 'OPEN' && isFfa && (
          <>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              Players ({lobby.participants.length}{lobby.maxPlayers ? `/${lobby.maxPlayers}` : ''})
            </h2>
            <ul className="rounded-lg border border-gray-200 bg-white divide-y mb-6">
              {lobby.participants.map(p => (
                <li key={p.id} className="flex justify-between p-3 text-sm">
                  <span>{p.user.name || p.user.email || 'Anonymous'}</span>
                  <span className="shrink-0 font-mono text-gray-500">MMR {p.mmrAtJoin}{removeButton(p)}</span>
                </li>
              ))}
              {lobby.participants.length === 0 && (
                <li className="p-3 text-sm italic text-gray-500">No players yet</li>
              )}
            </ul>
            <p className="mb-6 text-xs text-gray-500">
              Everyone plays for themselves. The leaderboard appears once the match starts.
            </p>
          </>
        )}

        {lobby.status === 'OPEN' && !isFfa && (
          <>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">Teams</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-6">
              {teamScores.map(s => (
                <div
                  key={s.team}
                  className={'rounded-lg border-2 p-4 ' + TEAM_COLORS[s.team % TEAM_COLORS.length]}
                >
                  <div className="flex items-baseline justify-between">
                    <div className="font-bold">Team {s.team + 1}</div>
                    <div className="text-sm">avg MMR {s.avgMMR}</div>
                  </div>
                  <div className="text-xs mb-2">{s.count} players</div>
                  <ul className="space-y-1">
                    {teamGroups[s.team].map(p => (
                      <li key={p.id} className="flex items-center justify-between text-sm">
                        <span className="truncate">{p.user.name || p.user.email || 'Anonymous'}</span>
                        <span className="shrink-0 font-mono text-xs"><span className="opacity-70">{p.mmrAtJoin}</span>{removeButton(p)}</span>
                      </li>
                    ))}
                    {teamGroups[s.team].length === 0 && (
                      <li className="text-xs italic opacity-60">No players yet</li>
                    )}
                  </ul>
                </div>
              ))}
            </div>

            {unassigned.length > 0 && (
              <>
                <h2 className="text-lg font-semibold text-gray-900 mb-2">Waiting room</h2>
                <ul className="rounded-lg border border-gray-200 bg-white divide-y">
                  {unassigned.map(p => (
                    <li key={p.id} className="flex justify-between p-3 text-sm">
                      <span>{p.user.name || p.user.email || 'Anonymous'}</span>
                      <span className="shrink-0 font-mono text-gray-500">MMR {p.mmrAtJoin}{removeButton(p)}</span>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </>
        )}
      </div>
    </div>
  )
}
