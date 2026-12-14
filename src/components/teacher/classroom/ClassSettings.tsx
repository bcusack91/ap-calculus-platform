'use client'

import { useCallback, useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'
import { Check } from 'lucide-react'
import ConfirmDialog, { type ConfirmRequest } from '@/components/teacher/ConfirmDialog'
import ClassFlashcardLimits from '@/components/teacher/ClassFlashcardLimits'
import ClassCardCheckSetting from '@/components/teacher/ClassCardCheckSetting'
import ClassFlashcardSchedulerSetting from '@/components/teacher/ClassFlashcardSchedulerSetting'
import type { CourseGroup } from '@/components/teacher/AssignmentModal'
import { DemoClassBanner } from '@/components/teacher/DemoClass'
import { inputCls, type ClassroomDetail } from './types'

/**
 * Class settings (Plan G4: its own page, /teacher/classroom/[id]/settings).
 * Details, co-teachers, class courses, flashcard rules, and archive.
 */
export default function ClassSettings({
  classroom,
  onSaved,
}: {
  classroom: ClassroomDetail
  /** Reload the classroom after a change. */
  onSaved: () => Promise<void> | void
}) {
  const router = useRouter()
  const { data: session } = useSession()
  const classroomId = classroom.id
  const isOwner = classroom.isOwner !== false
  const isDemo = !!classroom.isDemo

  const [editName, setEditName] = useState(classroom.name)
  const [editDesc, setEditDesc] = useState(classroom.description || '')
  const [editSubject, setEditSubject] = useState(classroom.subject || '')
  const [editGrade, setEditGrade] = useState(classroom.grade || '')
  const [editSection, setEditSection] = useState(classroom.section || '')
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState('')
  const [confirmReq, setConfirmReq] = useState<ConfirmRequest | null>(null)

  const [courses, setCourses] = useState<CourseGroup[]>([])
  const [classCourses, setClassCourses] = useState<string[] | null>(null)
  const [courseSaveState, setCourseSaveState] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle')

  const [coTeacherEmail, setCoTeacherEmail] = useState('')
  const [addingCoTeacher, setAddingCoTeacher] = useState(false)
  const [coTeacherError, setCoTeacherError] = useState('')

  useEffect(() => {
    fetch('/api/teacher/topics')
      .then((r) => (r.ok ? r.json() : []))
      .then((j) => setCourses(Array.isArray(j) ? j : []))
      .catch(() => {})
    fetch(`/api/teacher/classrooms/${classroomId}/courses`)
      .then((r) => (r.ok ? r.json() : { courseSlugs: [] }))
      .then((j) => setClassCourses(Array.isArray(j.courseSlugs) ? j.courseSlugs : []))
      .catch(() => setClassCourses([]))
  }, [classroomId])

  const dirty =
    editName !== classroom.name ||
    editDesc !== (classroom.description || '') ||
    editSubject !== (classroom.subject || '') ||
    editGrade !== (classroom.grade || '') ||
    editSection !== (classroom.section || '')

  const save = async () => {
    setSaving(true)
    setError('')
    try {
      const res = await fetch(`/api/teacher/classrooms/${classroomId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: editName,
          description: editDesc || null,
          subject: editSubject || null,
          grade: editGrade || null,
          section: editSection || null,
        }),
      })
      if (!res.ok) throw new Error()
      await onSaved()
      setSaved(true)
      setTimeout(() => setSaved(false), 2500)
    } catch {
      setError('Could not save settings. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  const saveClassCourses = async (slugs: string[]) => {
    setCourseSaveState('saving')
    setClassCourses(slugs) // optimistic: the checkbox flips immediately
    try {
      const res = await fetch(`/api/teacher/classrooms/${classroomId}/courses`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ courseSlugs: slugs }),
      })
      if (!res.ok) throw new Error()
      setCourseSaveState('saved')
      setTimeout(() => setCourseSaveState((s) => (s === 'saved' ? 'idle' : s)), 2500)
    } catch {
      setCourseSaveState('error')
    }
  }

  const addCoTeacher = useCallback(async () => {
    if (!coTeacherEmail.trim()) return
    setAddingCoTeacher(true)
    setCoTeacherError('')
    try {
      const res = await fetch(`/api/teacher/classrooms/${classroomId}/co-teachers`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: coTeacherEmail.trim() }),
      })
      const data = await res.json()
      if (!res.ok) setCoTeacherError(data.error || 'Could not add co-teacher')
      else {
        setCoTeacherEmail('')
        await onSaved()
      }
    } catch {
      setCoTeacherError('Could not add co-teacher')
    } finally {
      setAddingCoTeacher(false)
    }
  }, [coTeacherEmail, classroomId, onSaved])

  const removeCoTeacher = (userId: string) =>
    setConfirmReq({
      title: 'Remove co-teacher',
      message: 'Remove this co-teacher? They will lose access to this class.',
      confirmLabel: 'Remove',
      danger: true,
      onConfirm: async () => {
        const res = await fetch(`/api/teacher/classrooms/${classroomId}/co-teachers/${userId}`, { method: 'DELETE' })
        if (res.ok) await onSaved()
        else setError('Could not remove the co-teacher. Please try again.')
      },
    })

  const leaveClass = () => {
    const userId = session?.user?.id
    if (!userId) return
    setConfirmReq({
      title: 'Leave class',
      message: 'Leave this class? You will lose access to it.',
      confirmLabel: 'Leave class',
      danger: true,
      onConfirm: async () => {
        const res = await fetch(`/api/teacher/classrooms/${classroomId}/co-teachers/${userId}`, { method: 'DELETE' })
        if (res.ok) router.push('/teacher')
        else setError('Could not leave the class. Please try again.')
      },
    })
  }

  const archive = () =>
    setConfirmReq({
      title: 'Archive class',
      message:
        'Archive this class? Students will lose access and it will be removed from your active list. Grades are preserved; contact support to restore it.',
      confirmLabel: 'Archive',
      danger: true,
      onConfirm: async () => {
        const res = await fetch(`/api/teacher/classrooms/${classroomId}`, { method: 'DELETE' })
        if (res.ok) router.push('/teacher')
        else setError('Could not archive the class. Please try again.')
      },
    })

  const label = 'block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1'

  return (
    <div className="space-y-6 max-w-2xl">
      {isDemo && <DemoClassBanner canDelete={isOwner} />}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
        <h2 className="text-xl font-bold mb-6 text-gray-900 dark:text-white">Class details</h2>
        <div className="space-y-4">
          <div>
            <label htmlFor="settings-name" className={label}>Name</label>
            <input id="settings-name" type="text" value={editName} onChange={(e) => setEditName(e.target.value)} className={inputCls} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="settings-subject" className={label}>Subject</label>
              <input id="settings-subject" type="text" value={editSubject} onChange={(e) => setEditSubject(e.target.value)} className={inputCls} />
            </div>
            <div>
              <label htmlFor="settings-grade" className={label}>Grade</label>
              <input id="settings-grade" type="text" value={editGrade} onChange={(e) => setEditGrade(e.target.value)} className={inputCls} />
            </div>
          </div>
          <div>
            <label htmlFor="settings-section" className={label}>
              Section / period <span className="font-normal text-gray-600 dark:text-gray-400">(optional)</span>
            </label>
            <input
              id="settings-section"
              type="text"
              maxLength={60}
              value={editSection}
              onChange={(e) => setEditSection(e.target.value)}
              placeholder="e.g., Period 3 or Section A"
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="settings-description" className={label}>Description</label>
            <textarea
              id="settings-description"
              value={editDesc}
              onChange={(e) => setEditDesc(e.target.value)}
              rows={3}
              className={`${inputCls} resize-none`}
            />
          </div>
          {error && <p className="text-sm text-red-700 dark:text-red-400" role="alert">{error}</p>}
          {isOwner ? (
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={save}
                disabled={saving || !editName.trim()}
                className="px-6 py-3 bg-accent text-white font-semibold rounded-xl hover:bg-accent-hover disabled:opacity-50 transition-all"
              >
                {saving ? 'Saving…' : 'Save changes'}
              </button>
              {dirty && !saving && (
                <span className="text-xs font-medium text-amber-800 dark:text-amber-400">
                  Unsaved changes. These fields save only when you click Save.
                </span>
              )}
              {saved && !dirty && (
                <span className="inline-flex items-center gap-1 text-xs font-medium text-green-700 dark:text-green-400">
                  <Check className="w-3.5 h-3.5" aria-hidden="true" /> Saved
                </span>
              )}
            </div>
          ) : (
            <div className="space-y-3">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                You’re a co-teacher of this class. Only the class owner can change settings, manage co-teachers, or archive it.
              </p>
              <button
                onClick={leaveClass}
                className="px-5 py-2.5 border-2 border-red-300 dark:border-red-800 text-red-700 dark:text-red-400 font-semibold rounded-xl hover:bg-red-50 dark:hover:bg-red-900/20 transition-all text-sm"
              >
                Leave class
              </button>
            </div>
          )}

          {isOwner && !isDemo && (
            <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
              <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-1">Co-teachers</h3>
              <p className="text-xs text-gray-600 dark:text-gray-400 mb-3">
                Co-teachers can view the roster, post assignments, grade, and run the class, but can’t change these
                settings or archive it. They need their own teacher account first.
              </p>
              {classroom.coTeachers && classroom.coTeachers.length > 0 && (
                <div className="space-y-2 mb-3">
                  {classroom.coTeachers.map((ct) => (
                    <div key={ct.user.id} className="flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-gray-700/30">
                      <div>
                        <p className="text-sm font-medium text-gray-900 dark:text-white">{ct.user.name || 'Teacher'}</p>
                        <p className="text-xs text-gray-600 dark:text-gray-400">{ct.user.email}</p>
                      </div>
                      <button onClick={() => removeCoTeacher(ct.user.id)} className="text-red-700 hover:text-red-800 dark:text-red-400 text-sm font-medium">
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              )}
              <div className="flex gap-2">
                <input
                  type="email"
                  aria-label="Co-teacher email"
                  value={coTeacherEmail}
                  onChange={(e) => setCoTeacherEmail(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') void addCoTeacher() }}
                  placeholder="teacher@school.org"
                  className="flex-1 px-4 py-2.5 border-2 border-gray-200 dark:border-gray-600 rounded-xl focus:border-accent focus:outline-none dark:bg-gray-700 dark:text-white text-sm"
                />
                <button
                  onClick={() => void addCoTeacher()}
                  disabled={!coTeacherEmail.trim() || addingCoTeacher}
                  className="px-4 py-2.5 bg-accent text-white font-semibold rounded-xl hover:bg-accent-hover disabled:opacity-50 transition-all text-sm whitespace-nowrap"
                >
                  {addingCoTeacher ? 'Adding…' : 'Add co-teacher'}
                </button>
              </div>
              {coTeacherError && <p className="text-sm text-red-700 dark:text-red-400 mt-2">{coTeacherError}</p>}
            </div>
          )}

          <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
            <h3 className="flex items-center gap-2 text-sm font-bold text-gray-900 dark:text-white mb-1">
              Class courses
              {/* Saves on toggle, so the indicator is the only save UI. */}
              {courseSaveState === 'saving' && <span className="text-xs font-normal text-gray-600 dark:text-gray-400">Saving…</span>}
              {courseSaveState === 'saved' && (
                <span className="inline-flex items-center gap-1 text-xs font-normal text-green-700 dark:text-green-400">
                  <Check className="w-3.5 h-3.5" aria-hidden="true" /> Saved
                </span>
              )}
              {courseSaveState === 'error' && (
                <span className="text-xs font-normal text-red-700 dark:text-red-400" role="alert">
                  Save failed. Toggle again to retry.
                </span>
              )}
            </h3>
            <p className="text-xs text-gray-600 dark:text-gray-400 mb-3">
              Pick the courses this class uses. Changes here save automatically. Assignment creation shows these first
              instead of every course on the platform.
            </p>
            {courses.length === 0 ? (
              <p className="text-sm text-gray-600 dark:text-gray-400">Loading courses…</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 max-h-64 overflow-y-auto pr-1">
                {courses.map((c) => {
                  const checked = (classCourses ?? []).includes(c.courseSlug)
                  return (
                    <label
                      key={c.courseSlug}
                      className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-sm cursor-pointer transition ${
                        checked
                          ? 'border-accent bg-accent-subtle dark:bg-accent-light/20 text-accent-dark dark:text-accent-muted'
                          : 'border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:border-accent-muted'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => {
                          const cur = classCourses ?? []
                          void saveClassCourses(checked ? cur.filter((x) => x !== c.courseSlug) : [...cur, c.courseSlug])
                        }}
                        className="accent-accent"
                      />
                      <span className="truncate">{c.courseTitle}</span>
                    </label>
                  )
                })}
              </div>
            )}
          </div>

          {isOwner && !isDemo && (
            <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
              <h3 className="text-sm font-bold text-red-700 dark:text-red-400 mb-1">Danger zone</h3>
              <p className="text-xs text-gray-600 dark:text-gray-400 mb-3">
                Archiving removes this class from your active list and revokes student access. Grades are preserved.
              </p>
              <button
                onClick={archive}
                className="px-5 py-2.5 border-2 border-red-300 dark:border-red-800 text-red-700 dark:text-red-400 font-semibold rounded-xl hover:bg-red-50 dark:hover:bg-red-900/20 transition-all text-sm"
              >
                Archive class
              </button>
            </div>
          )}
        </div>
      </div>
      {/* Class-wide flashcard rules: they change what students get, so they are settings. */}
      <ClassFlashcardLimits classroomId={classroomId} />
      <ClassCardCheckSetting classroomId={classroomId} />
      <ClassFlashcardSchedulerSetting classroomId={classroomId} />
      <ConfirmDialog request={confirmReq} onClose={() => setConfirmReq(null)} />
    </div>
  )
}
