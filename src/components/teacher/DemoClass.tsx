'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { FlaskConical, Trash2 } from 'lucide-react'
import { SAMPLE_DATA_LABEL } from '@/lib/demo-class/constants'

/** The small "Sample data" chip shown on every demo-class row. */
export function SampleDataBadge({ className = '' }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-800 dark:bg-amber-900/30 dark:text-amber-300 ${className}`}
    >
      <FlaskConical className="h-3 w-3" aria-hidden />
      {SAMPLE_DATA_LABEL}
    </span>
  )
}

/** Create the demo class, then open it. */
export async function createDemoClassRequest(): Promise<string> {
  const res = await fetch('/api/teacher/demo-class', { method: 'POST' })
  const j = await res.json().catch(() => ({}))
  if (!res.ok || !j?.demo?.id) throw new Error(j?.error || 'Could not create the demo class. Please try again.')
  return j.demo.id as string
}

/**
 * Dashboard card for a teacher with no real students yet (Plan G1): one click
 * opens a demo class with sample students, so they see the product working
 * before inviting anyone.
 */
export function DemoClassOffer() {
  const router = useRouter()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const open = async () => {
    setBusy(true)
    setError('')
    try {
      const id = await createDemoClassRequest()
      router.push(`/teacher/classroom/${id}`)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not create the demo class.')
      setBusy(false)
    }
  }
  return (
    <section
      aria-labelledby="demo-offer-heading"
      className="mb-8 flex flex-col gap-4 rounded-2xl border-2 border-amber-200 bg-white p-6 shadow-lg dark:border-amber-800/60 dark:bg-gray-800 sm:flex-row sm:items-center sm:justify-between"
    >
      <div className="flex items-start gap-3">
        <FlaskConical className="mt-0.5 h-6 w-6 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden />
        <div>
          <h2 id="demo-offer-heading" className="text-lg font-bold text-gray-900 dark:text-white">
            See it working before you invite anyone
          </h2>
          <p className="mt-0.5 text-sm text-gray-600 dark:text-gray-400">
            Open a demo class with 12 sample students: progress, a gradebook, overdue work and a Needs Attention list.
            It is clearly marked as sample data, and you can delete it in one click.
          </p>
          {error && <p role="alert" className="mt-2 text-sm text-red-600 dark:text-red-400">{error}</p>}
        </div>
      </div>
      <button
        onClick={open}
        disabled={busy}
        className="shrink-0 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-accent-foreground hover:bg-accent-hover disabled:opacity-60"
      >
        {busy ? 'Building your demo class…' : 'Open the demo class'}
      </button>
    </section>
  )
}

/** Banner across the top of the demo class, with one-click delete. */
export function DemoClassBanner({ canDelete = true }: { canDelete?: boolean }) {
  const router = useRouter()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const remove = async () => {
    setBusy(true)
    setError('')
    try {
      const res = await fetch('/api/teacher/demo-class', { method: 'DELETE' })
      if (!res.ok) throw new Error()
      router.push('/teacher')
    } catch {
      setError('Could not delete the demo class. Please try again.')
      setBusy(false)
    }
  }
  return (
    <div
      role="note"
      className="mb-6 flex flex-col gap-3 rounded-2xl border-2 border-amber-300 bg-amber-50 px-5 py-4 dark:border-amber-700 dark:bg-amber-900/20 sm:flex-row sm:items-center sm:justify-between"
    >
      <div className="flex items-start gap-3">
        <FlaskConical className="mt-0.5 h-5 w-5 shrink-0 text-amber-700 dark:text-amber-400" aria-hidden />
        <p className="text-sm text-amber-900 dark:text-amber-100">
          <strong className="font-semibold">{SAMPLE_DATA_LABEL}.</strong> These students are made up so you can explore
          every tab. They can&apos;t sign in, nobody can join this class, and nothing here is emailed to anyone.
          {error && <span role="alert" className="block text-red-700 dark:text-red-300">{error}</span>}
        </p>
      </div>
      {canDelete && (
        <button
          onClick={remove}
          disabled={busy}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border-2 border-amber-400 px-4 py-2 text-sm font-semibold text-amber-900 hover:bg-amber-100 disabled:opacity-60 dark:border-amber-600 dark:text-amber-100 dark:hover:bg-amber-900/40"
        >
          <Trash2 className="h-4 w-4" aria-hidden />
          {busy ? 'Deleting…' : 'Delete demo class'}
        </button>
      )}
    </div>
  )
}
