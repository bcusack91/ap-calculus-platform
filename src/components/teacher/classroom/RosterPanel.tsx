'use client'

import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import { BarChart3, Search, Swords, Upload, UserPlus, Users } from 'lucide-react'
import GroupsPanel from '@/components/teacher/GroupsPanel'
import HelpLink, { HELP_ARTICLES } from '@/components/HelpLink'
import type { Member, PanelContext } from './types'

/** Roster status line: who has actually signed in, and how recently they studied. */
export function memberStatus(m: Member): { label: string; tone: 'muted' | 'warn' } {
  if (m.lastActiveAt) return { label: `Active ${new Date(m.lastActiveAt).toLocaleDateString()}`, tone: 'muted' }
  if (m.signedIn === false) return { label: 'Never signed in', tone: 'warn' }
  return { label: `Joined ${new Date(m.joinedAt).toLocaleDateString()} · no activity yet`, tone: 'muted' }
}

/**
 * Roster › Students and groups. Owns the competitive-access grants (only this
 * view uses them).
 */
export default function RosterPanel({
  ctx,
  members,
  joinCode,
  isOwner,
  isDemo,
  onImport,
  onOpenReport,
  onChanged,
}: {
  ctx: PanelContext
  members: Member[]
  joinCode: string
  isOwner: boolean
  isDemo: boolean
  onImport: () => void
  onOpenReport: (student: { id: string; name: string }) => void
  /** Reload the classroom after a roster change. */
  onChanged: () => void
}) {
  const { classroomId, confirm, reportError } = ctx
  const [memberQuery, setMemberQuery] = useState('')
  const [grants, setGrants] = useState<Record<string, boolean>>({})
  const [grantingAccess, setGrantingAccess] = useState<string | null>(null)
  const [bulkGranting, setBulkGranting] = useState(false)

  const loadGrants = useCallback(async () => {
    try {
      const res = await fetch(`/api/teacher/classrooms/${classroomId}/competitive-grants`)
      if (!res.ok) return
      const data = await res.json()
      const map: Record<string, boolean> = {}
      for (const grant of data.grants ?? []) map[grant.student.id] = true
      setGrants(map)
    } catch {
      reportError('Could not load competitive-access status. Refresh to retry.')
    }
  }, [classroomId, reportError])

  useEffect(() => {
    void loadGrants()
  }, [loadGrants])

  const toggleGrant = async (studentId: string) => {
    const has = grants[studentId]
    setGrantingAccess(studentId)
    try {
      const res = await fetch(`/api/teacher/classrooms/${classroomId}/competitive-grants`, {
        method: has ? 'DELETE' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ studentId }),
      })
      if (!res.ok) throw new Error()
      setGrants((prev) => {
        const next = { ...prev }
        if (has) delete next[studentId]
        else next[studentId] = true
        return next
      })
    } catch {
      reportError('Could not update competitive access. Please try again.')
    } finally {
      setGrantingAccess(null)
    }
  }

  // One batch request instead of a serial per-student loop.
  const grantAll = async (studentIds: string[]) => {
    if (studentIds.length === 0) return
    setBulkGranting(true)
    try {
      const res = await fetch(`/api/teacher/classrooms/${classroomId}/competitive-grants`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ studentIds }),
      })
      if (!res.ok) throw new Error()
      setGrants((prev) => ({ ...prev, ...Object.fromEntries(studentIds.map((id) => [id, true])) }))
    } catch {
      reportError('Could not grant competitive access. Please try again.')
    } finally {
      setBulkGranting(false)
    }
  }

  const revokeAll = (studentIds: string[]) => {
    confirm({
      title: 'Revoke competitive access',
      message: 'Revoke competitive access for all students in this class?',
      confirmLabel: 'Revoke all',
      danger: true,
      onConfirm: async () => {
        setBulkGranting(true)
        try {
          const res = await fetch(`/api/teacher/classrooms/${classroomId}/competitive-grants`, {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ studentIds }),
          })
          if (!res.ok) throw new Error()
          setGrants((prev) => {
            const next = { ...prev }
            for (const id of studentIds) delete next[id]
            return next
          })
        } catch {
          reportError('Could not revoke competitive access. Please try again.')
        } finally {
          setBulkGranting(false)
        }
      },
    })
  }

  const removeMember = (member: Member) => {
    confirm({
      title: 'Remove student',
      message: `Remove ${member.user.name || member.user.email || 'this student'} from the class? They can rejoin with the class code, and their grades are kept.`,
      confirmLabel: 'Remove',
      danger: true,
      onConfirm: async () => {
        const res = await fetch(`/api/teacher/classrooms/${classroomId}/members/${member.id}`, { method: 'DELETE' })
        if (res.ok) onChanged()
        else reportError('Could not remove the student. Please try again.')
      },
    })
  }

  const query = memberQuery.trim().toLowerCase()
  const filtered = query
    ? members.filter(
        (m) => (m.user.name || '').toLowerCase().includes(query) || (m.user.email || '').toLowerCase().includes(query),
      )
    : members
  const allGranted = members.length > 0 && members.every((m) => grants[m.user.id])

  return (
    <>
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
        <div className="flex flex-wrap justify-between items-center gap-y-2 mb-4">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            {isDemo ? 'Sample students' : 'Students'} ({members.length})
          </h2>
          <div className="flex flex-wrap items-center gap-3 gap-y-2">
            <a
              href="#groups"
              className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:border-accent hover:text-accent transition-colors"
            >
              <Users className="w-3.5 h-3.5" aria-hidden="true" />
              Groups
            </a>
            {!isDemo && (
              <span className="inline-flex items-center gap-1">
                <button
                  onClick={onImport}
                  className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-accent-subtle dark:bg-accent-light/30 text-accent-dark dark:text-accent-muted hover:bg-accent-light dark:hover:bg-accent-light/50 transition-colors"
                  title="Bulk-add students from a CSV or pasted list of emails"
                >
                  <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                  Import students
                </button>
                <HelpLink article={HELP_ARTICLES.rosterImport} label="How roster import works" size={14} />
              </span>
            )}
            {/* Competitive grants are owner-only (the endpoint refuses a
                co-teacher), so co-teachers don't get a button that errors. */}
            {isOwner && !isDemo && members.length > 0 && (
              <button
                onClick={() => {
                  if (allGranted) revokeAll(members.map((m) => m.user.id))
                  else grantAll(members.filter((m) => !grants[m.user.id]).map((m) => m.user.id))
                }}
                disabled={bulkGranting}
                className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-accent-light dark:bg-accent-light/30 text-accent-dark dark:text-accent-muted hover:bg-accent-light dark:hover:bg-accent-light/50 transition-colors disabled:opacity-50"
              >
                <Swords className="w-3.5 h-3.5" aria-hidden="true" />
                {bulkGranting ? 'Working…' : allGranted ? 'Revoke competitive for all' : 'Grant competitive to all'}
              </button>
            )}
            {!isDemo && (
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Join code: <span className="font-mono font-bold text-accent">{joinCode}</span>
              </div>
            )}
          </div>
        </div>
        {members.length > 0 && !isDemo && (
          <p className="-mt-2 mb-4 text-xs text-gray-600 dark:text-gray-400">
            {isOwner ? (
              <>
                <strong className="font-semibold text-gray-700 dark:text-gray-300">Grant competitive</strong> lets a
                student play Competitive Mode before they unlock it by clearing topics. Class games don&apos;t need it.
              </>
            ) : (
              <>Only the class owner can grant Competitive Mode access. Class games don&apos;t need it.</>
            )}
          </p>
        )}
        {members.length === 0 ? (
          <div className="text-center py-12">
            <Users className="w-12 h-12 mx-auto mb-4 text-gray-300 dark:text-gray-600" aria-hidden="true" />
            <h3 className="text-lg font-bold mb-2 text-gray-900 dark:text-white">No students yet</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-2">
              Share the join code <strong>{joinCode}</strong> with your students
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              Students can enter it at <strong>studymondo.com/join-class</strong>
            </p>
            <button
              onClick={onImport}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-accent text-white text-sm font-semibold rounded-xl hover:bg-accent-hover transition-all"
            >
              <UserPlus className="w-4 h-4" aria-hidden="true" />
              Import a roster (CSV or pasted emails)
            </button>
          </div>
        ) : (
          <>
            {members.length > 3 && (
              <div className="relative mb-3">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 dark:text-gray-400" aria-hidden="true" />
                <input
                  type="search"
                  value={memberQuery}
                  onChange={(e) => setMemberQuery(e.target.value)}
                  placeholder="Search students by name or email…"
                  aria-label="Search students"
                  className="w-full pl-9 pr-4 py-2 border-2 border-gray-200 dark:border-gray-600 rounded-xl text-sm focus:border-accent focus:outline-none dark:bg-gray-700 dark:text-white"
                />
              </div>
            )}
            {filtered.length === 0 ? (
              <p className="text-sm text-gray-600 dark:text-gray-400 py-6 text-center">
                No students match &ldquo;{memberQuery}&rdquo;.
              </p>
            ) : (
              <div className="space-y-2">
                {filtered.map((m) => {
                  const st = memberStatus(m)
                  const name = m.user.name || m.user.email || 'Student'
                  return (
                    <div
                      key={m.id}
                      className="flex flex-wrap items-center justify-between gap-y-2 p-4 rounded-xl bg-gray-50 dark:bg-gray-700/30"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        {m.user.image ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={m.user.image} alt="" className="w-10 h-10 rounded-full" />
                        ) : (
                          <div className="w-10 h-10 rounded-full bg-accent-subtle dark:bg-accent-light/30 flex items-center justify-center text-accent font-bold">
                            {name[0].toUpperCase()}
                          </div>
                        )}
                        <button
                          onClick={() => onOpenReport({ id: m.user.id, name })}
                          className="min-w-0 text-left group"
                          title="View full student report"
                        >
                          <p className="font-medium text-gray-900 dark:text-white group-hover:text-accent-hover group-hover:underline">
                            {m.user.name || 'Unnamed student'}
                          </p>
                          {/* Sample students' reserved addresses are noise. */}
                          {!isDemo && <p className="text-xs text-gray-600 dark:text-gray-400 truncate">{m.user.email}</p>}
                        </button>
                      </div>
                      <div className="flex flex-wrap items-center gap-3 gap-y-2">
                        <span
                          className={`text-xs ${
                            st.tone === 'warn'
                              ? 'rounded-full bg-amber-100 dark:bg-amber-900/30 px-2 py-0.5 font-medium text-amber-800 dark:text-amber-300'
                              : 'text-gray-600 dark:text-gray-400'
                          }`}
                          title={
                            st.tone === 'warn'
                              ? `Added ${new Date(m.joinedAt).toLocaleDateString()}. They join as soon as they sign in with this email.`
                              : undefined
                          }
                        >
                          {st.label}
                        </span>
                        {isOwner && !isDemo && (
                          <button
                            onClick={() => toggleGrant(m.user.id)}
                            disabled={grantingAccess === m.user.id}
                            className={`inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg transition-colors ${
                              grants[m.user.id]
                                ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400 hover:bg-green-200 dark:hover:bg-green-900/50'
                                : 'bg-gray-100 dark:bg-gray-600 text-gray-700 dark:text-gray-300 hover:bg-accent-light dark:hover:bg-accent-light/30 hover:text-accent-hover dark:hover:text-accent-muted'
                            }`}
                            title={grants[m.user.id] ? 'Click to revoke competitive access' : 'Grant competitive mode access (bypasses mastery requirement)'}
                          >
                            <Swords className="w-3.5 h-3.5" aria-hidden="true" />
                            {grantingAccess === m.user.id ? '…' : grants[m.user.id] ? 'Competitive ✓' : 'Grant competitive'}
                          </button>
                        )}
                        {!isOwner && grants[m.user.id] && (
                          <span className="inline-flex items-center gap-1 text-xs font-medium text-green-800 dark:text-green-400">
                            <Swords className="w-3.5 h-3.5" aria-hidden="true" /> Competitive granted
                          </span>
                        )}
                        <Link
                          href={`/teacher/classroom/${classroomId}/student/${m.user.id}`}
                          className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:text-accent-hover hover:underline"
                          title="Full study report: active time, flashcards, questions by source"
                        >
                          <BarChart3 className="w-3.5 h-3.5" aria-hidden="true" />
                          Report
                        </Link>
                        {!isDemo && (
                          <button onClick={() => removeMember(m)} className="text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300 text-sm font-medium">
                            Remove
                          </button>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </>
        )}
      </div>

      {/* Groups: named subsets of the roster (table groups, lab partners).
          GroupsPanel hides itself behind a subtle note when the API reports
          the migration hasn't been applied yet (available: false). */}
      <GroupsPanel
        classroomId={classroomId}
        members={members.map((m) => ({ id: m.id, name: m.user.name || m.user.email || 'Unnamed student' }))}
        onError={reportError}
      />
    </>
  )
}
