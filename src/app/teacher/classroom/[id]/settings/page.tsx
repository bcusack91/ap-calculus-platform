'use client'

import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import { useParams, useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'
import { ArrowLeft } from 'lucide-react'
import ClassSettings from '@/components/teacher/classroom/ClassSettings'
import type { ClassroomDetail } from '@/components/teacher/classroom/types'

/** Class settings, on their own page (Plan G4). Old ?tab=settings links redirect here. */
export default function ClassSettingsPage() {
  const router = useRouter()
  const params = useParams()
  const classroomId = params.id as string
  const { data: session, status } = useSession()
  const [classroom, setClassroom] = useState<ClassroomDetail | null>(null)

  useEffect(() => {
    if (status === 'unauthenticated') router.push(`/auth/signin?callbackUrl=/teacher/classroom/${classroomId}/settings`)
  }, [status, router, classroomId])

  const load = useCallback(async () => {
    try {
      const res = await fetch(`/api/teacher/classrooms/${classroomId}`)
      if (!res.ok) {
        router.push('/teacher')
        return
      }
      setClassroom(await res.json())
    } catch {
      router.push('/teacher')
    }
  }, [classroomId, router])

  const sessionUserId = session?.user?.id
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- fetch on mount; state is set after the await
    if (sessionUserId) void load()
  }, [sessionUserId, load])

  // Scroll to a section deep link (#flashcard-limits) once it has rendered.
  useEffect(() => {
    if (!classroom || !window.location.hash) return
    const t = setTimeout(
      () => document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: 'smooth', block: 'start' }),
      150,
    )
    return () => clearTimeout(t)
  }, [classroom])

  return (
    <div className="min-h-screen bg-gradient-to-br from-accent-subtle via-white to-accent-subtle dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <Link
          href={`/teacher/classroom/${classroomId}`}
          className="inline-flex items-center gap-1 text-accent hover:text-accent-hover text-sm font-medium"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden /> Back to {classroom?.name ?? 'class'}
        </Link>
        <h1 className="mt-2 mb-6 text-3xl font-bold text-gray-900 dark:text-white">Class settings</h1>
        {!classroom ? (
          <div className="max-w-2xl space-y-4" aria-busy="true">
            <div className="h-80 rounded-2xl bg-gray-200 dark:bg-gray-700 animate-pulse" />
            <div className="h-40 rounded-2xl bg-gray-200 dark:bg-gray-700 animate-pulse" />
          </div>
        ) : (
          <ClassSettings classroom={classroom} onSaved={load} />
        )}
      </div>
    </div>
  )
}
