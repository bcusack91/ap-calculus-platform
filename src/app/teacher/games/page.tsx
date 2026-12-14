'use client'

import { useCallback, useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import ClassGames, { type ClassGamesMode } from '@/components/teacher/ClassGames'
import type { QuickAssignClass } from '@/components/teacher/QuickAssign'

/**
 * Class games hub (Plan G3). Replaces /teacher/lobby (which redirects here):
 * live class games, ranked class matches, scheduled class games and game
 * practice as homework, in one place for every class.
 */
export default function ClassGamesHubPage() {
  const router = useRouter()
  const { status } = useSession()
  const [classes, setClasses] = useState<QuickAssignClass[] | null>(null)
  const [initialMode, setInitialMode] = useState<ClassGamesMode | null>(null)

  useEffect(() => {
    if (status === 'unauthenticated') router.push('/auth/signin?callbackUrl=/teacher/games')
  }, [status, router])

  // ?mode=scheduled opens the Scheduled tab (read from window to avoid a
  // Suspense boundary for useSearchParams).
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reads the URL once on mount
    setInitialMode(new URL(window.location.href).searchParams.get('mode') === 'scheduled' ? 'scheduled' : 'live')
  }, [])

  const load = useCallback(async () => {
    try {
      const res = await fetch('/api/teacher/classrooms')
      if (res.status === 403) {
        router.push('/for-teachers')
        return
      }
      const j = res.ok ? await res.json() : { classrooms: [] }
      setClasses(
        ((j.classrooms ?? []) as (QuickAssignClass & { isActive?: boolean })[])
          .filter((c) => c.isActive !== false)
          .map((c) => ({ id: c.id, name: c.name, isDemo: c.isDemo })),
      )
    } catch {
      setClasses([])
    }
  }, [router])

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- fetch on mount; state is set after the await
    if (status === 'authenticated') void load()
  }, [status, load])

  const setModeInUrl = (m: ClassGamesMode) => {
    const url = new URL(window.location.href)
    if (m === 'scheduled') url.searchParams.set('mode', 'scheduled')
    else url.searchParams.delete('mode')
    window.history.replaceState(null, '', url.toString())
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-accent-subtle via-white to-accent-subtle dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="max-w-5xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <Link href="/teacher" className="inline-flex items-center gap-1 text-accent hover:text-accent-hover text-sm font-medium">
          <ArrowLeft className="h-4 w-4" aria-hidden /> Dashboard
        </Link>
        <h1 className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">Class games</h1>
        <p className="mt-1 mb-6 text-gray-600 dark:text-gray-400">
          Review games for your classes: play live now, put one on the calendar, or set game practice as homework.
        </p>
        {classes === null || initialMode === null ? (
          <div className="h-72 rounded-2xl bg-gray-200 dark:bg-gray-700 animate-pulse" aria-busy="true" />
        ) : (
          <ClassGames classes={classes} initialMode={initialMode} onModeChange={setModeInUrl} />
        )}
      </div>
    </div>
  )
}
