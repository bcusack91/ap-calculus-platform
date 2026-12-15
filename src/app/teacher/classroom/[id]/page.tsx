'use client'

import { useState, useEffect, useCallback, useMemo } from 'react'
import { useRouter, useParams, useSearchParams } from 'next/navigation'
import { useSession } from 'next-auth/react'
import Link from 'next/link'
import Gradebook from '@/components/Gradebook'
import { StandardsMastery } from '@/components/StandardsMastery'
import ClassroomAnnouncements from '@/components/ClassroomAnnouncements'
import ClassRecordings from '@/components/ClassRecordings'
import LiveSessionTeacherCard from '@/components/LiveSessionTeacherCard'
import ClassPlan from '@/components/ClassPlan'
import ClassEngagement from '@/components/ClassEngagement'
import StudentReportModal from '@/components/StudentReportModal'
import ConfirmDialog, { type ConfirmRequest } from '@/components/teacher/ConfirmDialog'
import { ClassFlashcardLimitsSummary } from '@/components/teacher/ClassFlashcardLimits'
import ImportRosterModal from '@/components/teacher/ImportRosterModal'
import AssignmentModal, { type CourseGroup } from '@/components/teacher/AssignmentModal'
import ClassGames, { type ClassGamesMode } from '@/components/teacher/ClassGames'
import { DemoClassBanner } from '@/components/teacher/DemoClass'
import ClassHeader from '@/components/teacher/classroom/ClassHeader'
import RosterPanel from '@/components/teacher/classroom/RosterPanel'
import AssignmentsPanel from '@/components/teacher/classroom/AssignmentsPanel'
import PerformancePanel from '@/components/teacher/classroom/PerformancePanel'
import type {
  Assignment,
  AssignmentDetail,
  ClassroomDetail,
  ClassroomPerformanceData,
  PanelContext,
} from '@/components/teacher/classroom/types'
import { topicLabel } from '@/lib/teacher-labels'
import {
  CalendarPlus,
  Activity,
  AlertTriangle,
  BarChart3,
  BookOpenCheck,
  CalendarDays,
  ClipboardList,
  Megaphone,
  Settings as SettingsIcon,
  Swords,
  Target,
  Users,
  Video,
  X,
} from 'lucide-react'

// ---------------------------------------------------------------------------
// Navigation: Roster, Work and Insights tabs here; Settings is its own page
// (/teacher/classroom/[id]/settings). `view` is the leaf surface and keeps the
// legacy tab names so ?tab=performance-style links keep working.
// ---------------------------------------------------------------------------

type ViewType =
  | 'members'
  | 'assignments'
  | 'announcements'
  | 'recordings'
  | 'competitions'
  | 'performance'
  | 'gradebook'
  | 'standards'
  | 'classplan'
  | 'engagement'
type GroupType = 'roster' | 'work' | 'insights'

const VIEW_GROUP: Record<ViewType, GroupType> = {
  members: 'roster',
  assignments: 'work',
  announcements: 'work',
  recordings: 'work',
  competitions: 'work',
  performance: 'insights',
  gradebook: 'insights',
  standards: 'insights',
  classplan: 'insights',
  engagement: 'insights',
}
const GROUP_HOME: Record<GroupType, ViewType> = {
  roster: 'members',
  work: 'assignments',
  insights: 'performance',
}
const isView = (v: string | null): v is ViewType => !!v && v in VIEW_GROUP
const isGroup = (v: string | null): v is GroupType => !!v && v in GROUP_HOME

/** Resolve ?tab= / ?view= (including legacy ?tab=<leaf> links) to a leaf view. */
const resolveView = (tab: string | null, view: string | null): ViewType => {
  if (isView(view)) return view
  if (isView(tab)) return tab // legacy deep links: ?tab=performance, ?tab=gradebook, …
  if (isGroup(tab)) return GROUP_HOME[tab]
  return 'members'
}

const GROUP_TABS: { key: GroupType; label: string; icon: typeof Users }[] = [
  { key: 'roster', label: 'Roster', icon: Users },
  { key: 'work', label: 'Work', icon: ClipboardList },
  { key: 'insights', label: 'Insights', icon: BarChart3 },
]

// Each sub-view carries a one-line answer to "what does this screen tell me?"
const SUB_VIEWS: Record<'work' | 'insights', { key: ViewType; label: string; icon: typeof Users; desc: string }[]> = {
  work: [
    { key: 'assignments', label: 'Assignments', icon: ClipboardList, desc: 'Create work, set due dates, and see who has actually finished each assignment.' },
    { key: 'announcements', label: 'Announcements', icon: Megaphone, desc: 'Post messages the whole class sees on their dashboard.' },
    { key: 'recordings', label: 'Recordings', icon: Video, desc: 'Lesson videos students can rewatch: record in a live session, upload to YouTube as unlisted, paste the link.' },
    { key: 'competitions', label: 'Class games', icon: Swords, desc: 'Play live or scheduled review games, or set game practice as homework.' },
  ],
  insights: [
    { key: 'performance', label: 'Performance', icon: BarChart3, desc: 'Mastery, assignment averages, streaks, and exit-quiz results for each student.' },
    { key: 'gradebook', label: 'Gradebook', icon: BookOpenCheck, desc: 'Every assignment score in one grid. Edit a score, print it, or export a CSV for your SIS.' },
    { key: 'standards', label: 'Standards', icon: Target, desc: 'Class mastery mapped to curriculum standards.' },
    { key: 'classplan', label: 'Class plan', icon: CalendarDays, desc: 'What your class most needs this week, from their latest diagnostics.' },
    { key: 'engagement', label: 'Engagement', icon: Activity, desc: 'Who is logging in, when, how much time they spend, and their flashcard habits.' },
  ],
}

export default function ClassroomDetailPage() {
  const router = useRouter()
  const params = useParams()
  const classroomId = params.id as string
  const { data: session } = useSession()
  const searchParams = useSearchParams()

  const [classroom, setClassroom] = useState<ClassroomDetail | null>(null)
  const [loading, setLoading] = useState(true)
  // Tab state lives in the URL so a teacher can be linked straight to the view
  // that matters, and back/forward behave as expected.
  const [activeView, setActiveViewState] = useState<ViewType>(
    resolveView(searchParams.get('tab'), searchParams.get('view')),
  )
  const activeGroup = VIEW_GROUP[activeView]
  const [reportFor, setReportFor] = useState<{ id: string; name: string } | null>(null)
  const [pageError, setPageError] = useState('')
  const [confirmReq, setConfirmReq] = useState<ConfirmRequest | null>(null)

  // Settings moved to its own page: old ?tab=settings links land there.
  useEffect(() => {
    if (searchParams.get('tab') === 'settings' || searchParams.get('view') === 'settings') {
      router.replace(`/teacher/classroom/${classroomId}/settings`)
    }
  }, [searchParams, router, classroomId])

  // Keep the URL in step with the view, without pushing a history entry per click.
  const setActiveView = useCallback((view: ViewType) => {
    setActiveViewState(view)
    const url = new URL(window.location.href)
    const group = VIEW_GROUP[view]
    if (view === 'members') {
      url.searchParams.delete('tab')
      url.searchParams.delete('view')
    } else {
      url.searchParams.set('tab', group)
      if (view === GROUP_HOME[group]) url.searchParams.delete('view')
      else url.searchParams.set('view', view)
    }
    window.history.replaceState(null, '', url.toString())
  }, [])

  // Follow back/forward and in-app links that change ?tab=/?view= while mounted.
  useEffect(() => {
    const next = resolveView(searchParams.get('tab'), searchParams.get('view'))
    if (next !== activeView) setActiveViewState(next)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams])

  // "Share this with your students": opened once right after the class is
  // created (?welcome=1) and from the dashboard checklist (?share=1).
  const [share, setShare] = useState<'welcome' | 'share' | null>(
    searchParams.get('welcome') === '1' ? 'welcome' : searchParams.get('share') === '1' ? 'share' : null,
  )
  const closeShare = useCallback(() => {
    setShare(null)
    const url = new URL(window.location.href)
    url.searchParams.delete('welcome')
    url.searchParams.delete('share')
    window.history.replaceState(null, '', url.toString())
  }, [])

  // Bumping this opens the class diagnostics' assign form and scrolls to it.
  const [diagnosticSignal, setDiagnosticSignal] = useState(0)

  // Assignment creation / editing (form lives in AssignmentModal)
  const [showAssignmentModal, setShowAssignmentModal] = useState(false)
  const [editingAssignment, setEditingAssignment] = useState<Assignment | null>(null)
  const [courses, setCourses] = useState<CourseGroup[]>([])
  const [classCourses, setClassCourses] = useState<string[] | null>(null)
  const [assignmentDetails, setAssignmentDetails] = useState<Record<string, AssignmentDetail> | null>(null)
  const [perfData, setPerfData] = useState<ClassroomPerformanceData | null>(null)
  const [loadingPerf, setLoadingPerf] = useState(false)
  const [showImport, setShowImport] = useState(false)

  const loadClassroom = useCallback(async () => {
    try {
      const res = await fetch(`/api/teacher/classrooms/${classroomId}`)
      if (!res.ok) {
        router.push('/teacher')
        return
      }
      setClassroom(await res.json())
    } catch {
      router.push('/teacher')
    } finally {
      setLoading(false)
    }
  }, [classroomId, router])

  // Keyed on the user id, not the session object: every session refetch makes
  // a new object, which reloaded the classroom each time.
  const sessionUserId = session?.user?.id
  useEffect(() => {
    if (sessionUserId) void loadClassroom()
  }, [sessionUserId, loadClassroom])

  // Refresh when the teacher returns to the tab, so a student who joined or
  // submitted shows up without a reload. Never redirects on failure.
  const refreshClassroom = useCallback(async () => {
    try {
      const res = await fetch(`/api/teacher/classrooms/${classroomId}`)
      if (res.ok) setClassroom(await res.json())
    } catch {
      // transient: ignore
    }
  }, [classroomId])

  useEffect(() => {
    const onVisible = () => {
      if (document.visibilityState === 'visible') void refreshClassroom()
    }
    document.addEventListener('visibilitychange', onVisible)
    window.addEventListener('focus', refreshClassroom)
    return () => {
      document.removeEventListener('visibilitychange', onVisible)
      window.removeEventListener('focus', refreshClassroom)
    }
  }, [refreshClassroom])

  const loadTopics = useCallback(async () => {
    if (courses.length === 0) {
      const res = await fetch('/api/teacher/topics')
      if (res.ok) setCourses(await res.json())
    }
    if (classCourses === null) {
      const res = await fetch(`/api/teacher/classrooms/${classroomId}/courses`)
      if (res.ok) {
        const j = await res.json()
        setClassCourses(Array.isArray(j.courseSlugs) ? j.courseSlugs : [])
      }
    }
  }, [courses.length, classCourses, classroomId])

  // Real submission-status counts per assignment: the classroom payload's
  // _count can't tell "started" from "finished".
  const loadAssignmentDetails = useCallback(async () => {
    try {
      const res = await fetch(`/api/teacher/classrooms/${classroomId}/assignments`)
      if (!res.ok) return
      const j = await res.json()
      const map: Record<string, AssignmentDetail> = {}
      for (const a of j.assignments ?? []) {
        if (a.stats) map[a.id] = { stats: a.stats, submissions: a.submissions ?? [] }
      }
      setAssignmentDetails(map)
    } catch {
      // the per-assignment bar shows its own loading placeholder
    }
  }, [classroomId])

  const loadPerformance = useCallback(async () => {
    if (perfData) return
    setLoadingPerf(true)
    void loadTopics() // human topic titles for the review suggestions
    try {
      const res = await fetch(`/api/teacher/classrooms/${classroomId}/performance`)
      if (res.ok) setPerfData(await res.json())
    } finally {
      setLoadingPerf(false)
    }
  }, [perfData, classroomId, loadTopics])

  // Load what each view needs when it opens.
  useEffect(() => {
    if (activeView === 'performance') void loadPerformance()
    if (activeView === 'assignments') {
      void loadTopics()
      if (assignmentDetails === null) void loadAssignmentDetails()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeView])

  // Deep links from the dashboard checklist: ?assign=diagnostic opens the
  // diagnostic form in Work › Assignments; ?assign=lesson opens a new
  // assignment. One-shot: the flag is dropped from the URL once handled.
  const [assignIntent] = useState(searchParams.get('assign'))
  useEffect(() => {
    if (!classroom || !assignIntent) return
    const url = new URL(window.location.href)
    url.searchParams.delete('assign')
    window.history.replaceState(null, '', url.toString())
    if (assignIntent === 'diagnostic') {
      setActiveView('assignments')
      setDiagnosticSignal((n) => n + 1)
    } else if (assignIntent === 'lesson') {
      setActiveView('assignments')
      void loadTopics()
      setEditingAssignment(null)
      setShowAssignmentModal(true)
    }
    // Run once, when the classroom first arrives.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [!!classroom])

  // Topic slug → human title (never show a slug).
  const titleMap = useMemo(
    () => new Map(courses.flatMap((c) => c.topics.map((t) => [t.slug, t.title] as const))),
    [courses],
  )
  const topicTitle = useCallback((slug: string) => topicLabel(slug, titleMap), [titleMap])

  const ctx: PanelContext = useMemo(
    () => ({ classroomId, confirm: setConfirmReq, reportError: setPageError }),
    [classroomId],
  )

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-2xl text-gray-600 dark:text-gray-400">Loading class…</div>
      </div>
    )
  }

  if (!classroom) return null

  const activeMembers = classroom.members.filter((m) => m.isActive)
  // Co-teachers can view everything but not owner-only controls.
  const isOwner = classroom.isOwner !== false
  const isDemo = !!classroom.isDemo

  const openNewAssignment = () => {
    void loadTopics()
    setEditingAssignment(null)
    setShowAssignmentModal(true)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-accent-subtle via-white to-accent-subtle dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <ClassHeader
          classroom={classroom}
          studentCount={activeMembers.length}
          userId={sessionUserId}
          share={share}
          onCloseShare={closeShare}
          onImport={() => setShowImport(true)}
        />

        {isDemo && <DemoClassBanner canDelete={isOwner} />}

        {/* Visible surface for background failures (grants, launches, removals) */}
        {pageError && (
          <div
            role="alert"
            className="mb-4 flex items-start justify-between gap-3 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 px-4 py-3 rounded-xl text-sm"
          >
            <span className="flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
              {pageError}
            </span>
            <button onClick={() => setPageError('')} className="shrink-0 hover:text-red-900 dark:hover:text-red-300" aria-label="Dismiss error">
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}

        {/* Live class sessions: conference or webcast (LiveSessionTeacherCard) */}
        {!isDemo && <LiveSessionTeacherCard classroomId={classroomId} />}
        {!isDemo && isOwner && session?.user?.role === 'ADMIN' && (
          <p className="-mt-3 mb-6 text-sm">
            <Link href={`/teacher/sessions?new=1&class=${classroomId}`} className="inline-flex items-center gap-1.5 font-semibold text-accent-hover hover:underline dark:text-accent-muted">
              <CalendarPlus className="h-4 w-4" aria-hidden="true" /> Schedule a session and send calendar invites
            </Link>
          </p>
        )}

        {/* Primary tabs, with Settings as a link to its own page */}
        <div className="grid grid-cols-4 gap-1 mb-2 bg-white dark:bg-gray-800 rounded-xl p-1 shadow">
          {GROUP_TABS.map((tab) => {
            const Icon = tab.icon
            const active = activeGroup === tab.key
            return (
              <button
                key={tab.key}
                onClick={() => setActiveView(GROUP_HOME[tab.key])}
                aria-current={active ? 'page' : undefined}
                className={`flex items-center justify-center gap-2 px-2 sm:px-4 py-3 rounded-lg text-sm font-semibold transition-all ${
                  active ? 'bg-accent text-white shadow' : 'text-gray-700 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="truncate">{tab.label}</span>
              </button>
            )
          })}
          <Link
            href={`/teacher/classroom/${classroomId}/settings`}
            className="flex items-center justify-center gap-2 px-2 sm:px-4 py-3 rounded-lg text-sm font-semibold text-gray-700 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
          >
            <SettingsIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="truncate">Settings</span>
          </Link>
        </div>

        {/* Secondary tabs for the grouped surfaces, each with a one-line "what this view answers". */}
        {(activeGroup === 'work' || activeGroup === 'insights') && (
          <div className="mb-6">
            <div className="flex flex-wrap gap-1.5 max-sm:hidden pointer-coarse:hidden">
              {SUB_VIEWS[activeGroup].map((sub) => {
                const Icon = sub.icon
                const active = activeView === sub.key
                return (
                  <button
                    key={sub.key}
                    onClick={() => setActiveView(sub.key)}
                    aria-current={active ? 'page' : undefined}
                    title={sub.desc}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                      active
                        ? 'bg-accent-light dark:bg-accent-light/30 text-accent-dark dark:text-accent-muted ring-1 ring-accent'
                        : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 shadow-sm'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                    {sub.label}
                  </button>
                )
              })}
            </div>
            <p className="mt-1.5 text-xs text-gray-600 dark:text-gray-400 max-sm:hidden pointer-coarse:hidden">
              {SUB_VIEWS[activeGroup].find((s) => s.key === activeView)?.desc}
            </p>
            {/* Touch and small screens have no hover, so every option carries its description inline. */}
            <div className="hidden max-sm:grid pointer-coarse:grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {SUB_VIEWS[activeGroup].map((sub) => {
                const Icon = sub.icon
                const active = activeView === sub.key
                return (
                  <button
                    key={sub.key}
                    onClick={() => setActiveView(sub.key)}
                    aria-current={active ? 'page' : undefined}
                    className={`flex items-start gap-2 rounded-xl px-3 py-2 text-left transition-all ${
                      active ? 'bg-accent-light dark:bg-accent-light/30 ring-1 ring-accent' : 'bg-white dark:bg-gray-800 shadow-sm hover:bg-gray-100 dark:hover:bg-gray-700'
                    }`}
                  >
                    <Icon className={`mt-0.5 w-4 h-4 shrink-0 ${active ? 'text-accent-dark dark:text-accent-muted' : 'text-gray-600 dark:text-gray-400'}`} aria-hidden="true" />
                    <span>
                      <span className={`block text-sm font-semibold ${active ? 'text-accent-dark dark:text-accent-muted' : 'text-gray-800 dark:text-gray-200'}`}>
                        {sub.label}
                      </span>
                      <span className="block text-xs text-gray-600 dark:text-gray-400">{sub.desc}</span>
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        )}
        {activeGroup === 'roster' && <div className="mb-4" />}

        {activeView === 'members' && (
          <RosterPanel
            ctx={ctx}
            members={activeMembers}
            joinCode={classroom.joinCode}
            isOwner={isOwner}
            isDemo={isDemo}
            onImport={() => setShowImport(true)}
            onOpenReport={setReportFor}
            onChanged={loadClassroom}
          />
        )}

        {activeView === 'assignments' && (
          <AssignmentsPanel
            ctx={ctx}
            assignments={classroom.assignments}
            details={assignmentDetails}
            topicTitle={topicTitle}
            diagnosticSignal={diagnosticSignal}
            onAssignDiagnostic={() => setDiagnosticSignal((n) => n + 1)}
            onNew={openNewAssignment}
            onEdit={(a) => {
              void loadTopics()
              setEditingAssignment(a)
              setShowAssignmentModal(true)
            }}
            onChanged={() => void refreshClassroom()}
            onDetailsChanged={() => void loadAssignmentDetails()}
          />
        )}

        {activeView === 'competitions' && (
          <ClassGames
            classes={[{ id: classroom.id, name: classroom.name, isDemo }]}
            fixedClassId={classroom.id}
            initialMode={(searchParams.get('mode') as ClassGamesMode | null) === 'scheduled' ? 'scheduled' : 'live'}
          />
        )}

        {activeView === 'performance' && (
          <PerformancePanel
            ctx={ctx}
            perf={perfData}
            loading={loadingPerf}
            assignments={classroom.assignments}
            topicTitle={topicTitle}
            onAssigned={async () => {
              await loadClassroom() // the topic drops out of the suggestions
              void loadAssignmentDetails()
            }}
          />
        )}

        {activeView === 'gradebook' && (
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Gradebook</h2>
            <Gradebook classroomId={classroomId} classroomName={classroom.name} />
          </div>
        )}

        {activeView === 'classplan' && <ClassPlan classroomId={classroomId} />}

        {/* Insights › Engagement is read-only; the flashcard-limit control is a
            setting, so it lives on the Settings page and this links there. */}
        {activeView === 'engagement' && (
          <div className="space-y-6">
            <ClassEngagement classroomId={classroomId} />
            <ClassFlashcardLimitsSummary
              classroomId={classroomId}
              onOpenSettings={() => router.push(`/teacher/classroom/${classroomId}/settings#flashcard-limits`)}
            />
          </div>
        )}

        {activeView === 'recordings' && <ClassRecordings classroomId={classroomId} isTeacher={true} />}

        {activeView === 'announcements' && (
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Announcements</h2>
            <ClassroomAnnouncements classroomId={classroomId} isTeacher={true} />
          </div>
        )}

        {activeView === 'standards' && (
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Standards mastery</h2>
            <StandardsMastery classroomId={classroomId} />
          </div>
        )}
      </div>

      <AssignmentModal
        open={showAssignmentModal}
        onClose={() => {
          setShowAssignmentModal(false)
          setEditingAssignment(null)
        }}
        classroomId={classroomId}
        courses={courses}
        classCourses={classCourses}
        editing={editingAssignment}
        onSaved={() => {
          void loadClassroom()
          void loadAssignmentDetails()
        }}
      />

      {!isDemo && (
        <ImportRosterModal
          open={showImport}
          onClose={() => setShowImport(false)}
          classroomId={classroomId}
          joinCode={classroom.joinCode}
          onImported={loadClassroom}
        />
      )}

      <ConfirmDialog request={confirmReq} onClose={() => setConfirmReq(null)} />

      <StudentReportModal
        open={!!reportFor}
        onClose={() => setReportFor(null)}
        studentId={reportFor?.id ?? null}
        classroomId={classroomId}
        studentName={reportFor?.name}
      />
    </div>
  )
}
