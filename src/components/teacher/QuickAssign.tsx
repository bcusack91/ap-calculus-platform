'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import FocusTrapDialog from '@/components/FocusTrapDialog'
import AssignmentModal, { type AssignmentPreset, type CourseGroup } from '@/components/teacher/AssignmentModal'
import { School } from 'lucide-react'
import { SAMPLE_DATA_LABEL } from '@/lib/demo-class/constants'

export interface QuickAssignClass {
  id: string
  name: string
  isDemo?: boolean
}

/**
 * "Assign" from anywhere (Plan G2): pick a class, then the usual assignment
 * dialog opens, optionally pre-filled (a topic from its page, game practice
 * from Class games). With one class the picker is skipped.
 *
 * After saving, the teacher lands on that class's Assignments view unless the
 * caller handles `onAssigned` itself.
 */
export default function QuickAssign({
  open,
  onClose,
  classrooms: givenClassrooms,
  preset,
  onAssigned,
}: {
  open: boolean
  onClose: () => void
  /** The teacher's classes; fetched when omitted. */
  classrooms?: QuickAssignClass[]
  preset?: AssignmentPreset | null
  onAssigned?: (classroomId: string) => void
}) {
  const router = useRouter()
  // Given classes win; otherwise they are fetched on first open.
  const [fetched, setFetched] = useState<QuickAssignClass[] | null>(null)
  const classrooms = givenClassrooms ?? fetched
  const [courses, setCourses] = useState<CourseGroup[]>([])
  const [classId, setClassId] = useState<string | null>(null)
  const [classCourses, setClassCourses] = useState<string[] | null>(null)
  const [loadError, setLoadError] = useState('')

  // Load the teacher's classes (when not given) and the topic catalog once.
  useEffect(() => {
    if (!open) return
    setLoadError('')
    if (!givenClassrooms && fetched === null) {
      fetch('/api/teacher/classrooms')
        .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
        .then((j) =>
          setFetched(
            ((j.classrooms ?? []) as (QuickAssignClass & { isActive?: boolean })[])
              .filter((c) => c.isActive !== false)
              .map((c) => ({ id: c.id, name: c.name, isDemo: c.isDemo })),
          ),
        )
        .catch(() => setLoadError('Could not load your classes. Please try again.'))
    }
    if (courses.length === 0) {
      fetch('/api/teacher/topics')
        .then((r) => (r.ok ? r.json() : []))
        .then((j) => setCourses(Array.isArray(j) ? j : []))
        .catch(() => {})
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  // One class: skip the picker. Real classes come before the demo class.
  const onlyClassId = classrooms && classrooms.length === 1 ? classrooms[0].id : null
  useEffect(() => {
    if (!open) {
      setClassId(null)
      setClassCourses(null)
      return
    }
    if (onlyClassId) setClassId(onlyClassId)
  }, [open, onlyClassId])

  useEffect(() => {
    if (!classId) return
    setClassCourses(null)
    fetch(`/api/teacher/classrooms/${classId}/courses`)
      .then((r) => (r.ok ? r.json() : { courseSlugs: [] }))
      .then((j) => setClassCourses(Array.isArray(j.courseSlugs) ? j.courseSlugs : []))
      .catch(() => setClassCourses([]))
  }, [classId])

  const ordered = [...(classrooms ?? [])].sort((a, b) => Number(!!a.isDemo) - Number(!!b.isDemo))
  const pickerOpen = open && !classId

  return (
    <>
      <FocusTrapDialog open={pickerOpen} onClose={onClose} title="Assign to which class?">
        <div className="p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Assign to which class?</h2>
          {preset?.title && (
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
              Assigning: <strong className="text-gray-900 dark:text-white">{preset.title}</strong>
            </p>
          )}
          {loadError ? (
            <p role="alert" className="mt-4 text-sm text-red-600 dark:text-red-400">{loadError}</p>
          ) : classrooms === null ? (
            <div className="mt-4 space-y-2" aria-busy="true">
              {[0, 1].map((i) => <div key={i} className="h-12 rounded-xl bg-gray-100 dark:bg-gray-700 animate-pulse" />)}
            </div>
          ) : ordered.length === 0 ? (
            <div className="mt-4 rounded-xl bg-gray-50 dark:bg-gray-700/40 p-4 text-sm text-gray-700 dark:text-gray-300">
              <School className="mb-2 h-6 w-6 text-accent" aria-hidden />
              You need a class before you can assign work.{' '}
              <Link href="/teacher?create=1" className="font-semibold text-accent hover:underline">
                Create a class
              </Link>
            </div>
          ) : (
            <ul className="mt-4 space-y-2">
              {ordered.map((c) => (
                <li key={c.id}>
                  <button
                    onClick={() => setClassId(c.id)}
                    className="flex w-full items-center justify-between gap-3 rounded-xl border-2 border-gray-200 dark:border-gray-600 px-4 py-3 text-left font-semibold text-gray-900 dark:text-white hover:border-accent transition-colors"
                  >
                    <span className="truncate">{c.name}</span>
                    {c.isDemo && (
                      <span className="shrink-0 rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-800 dark:bg-amber-900/30 dark:text-amber-300">
                        {SAMPLE_DATA_LABEL}
                      </span>
                    )}
                  </button>
                </li>
              ))}
            </ul>
          )}
          <div className="mt-6 flex justify-end">
            <button
              onClick={onClose}
              className="rounded-xl bg-gray-100 dark:bg-gray-700 px-5 py-2.5 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
            >
              Cancel
            </button>
          </div>
        </div>
      </FocusTrapDialog>

      {classId && (
        <AssignmentModal
          open={open && classCourses !== null}
          onClose={() => {
            // Back to the picker when there is a choice to make; else close.
            if ((classrooms?.length ?? 0) > 1) setClassId(null)
            else onClose()
          }}
          classroomId={classId}
          courses={courses}
          classCourses={classCourses}
          editing={null}
          preset={preset}
          onSaved={() => {
            const id = classId
            onClose()
            if (onAssigned) onAssigned(id)
            else router.push(`/teacher/classroom/${id}?tab=work`)
          }}
        />
      )}
    </>
  )
}
