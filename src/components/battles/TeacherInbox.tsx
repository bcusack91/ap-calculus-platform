'use client'

/** /teacher/messages: the teacher's conversations with other teachers. */
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ArrowLeft, Mail, Search, Swords } from 'lucide-react'
import type { ThreadSummary } from '@/lib/battles/directory'

export default function TeacherInbox() {
  const router = useRouter()
  const [threads, setThreads] = useState<ThreadSummary[] | null>(null)
  const [error, setError] = useState<{ text: string; code?: string } | null>(null)

  useEffect(() => {
    fetch('/api/teacher-messages', { cache: 'no-store' })
      .then(async (r) => {
        if (r.status === 401) return router.push('/auth/signin?callbackUrl=/teacher/messages')
        const j = await r.json().catch(() => ({}))
        if (!r.ok) return setError({ text: j.error ?? 'Could not load messages.', code: j.code })
        setThreads(j.threads ?? [])
      })
      .catch(() => setError({ text: 'Could not load messages.' }))
  }, [router])

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Link href="/teacher/battles" className="inline-flex items-center gap-1 text-sm font-semibold text-muted-foreground hover:text-accent">
        <ArrowLeft className="h-4 w-4" aria-hidden /> Class battles
      </Link>
      <header>
        <h1 className="flex items-center gap-2 text-2xl font-bold text-foreground sm:text-3xl">
          <Mail className="h-7 w-7 text-accent" aria-hidden /> Messages
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">Private conversations with other teachers. Email addresses stay hidden, and students never see these.</p>
      </header>
      {error && (
        <div className="rounded-2xl border border-card-border bg-card p-5 text-sm text-foreground">
          <p>{error.text}</p>
          {error.code === 'INVITE_REQUIRED' && (
            <Link href="/teacher/directory" className="mt-2 inline-block font-semibold text-accent hover:underline">Enter an invite code</Link>
          )}
        </div>
      )}
      {threads === null && !error && <p className="text-sm text-muted-foreground">Loading...</p>}
      {threads?.length === 0 && (
        <p className="rounded-2xl border border-dashed border-card-border p-6 text-center text-sm text-muted-foreground">
          No conversations yet.{' '}
          <Link href="/teacher/directory" className="inline-flex items-center gap-1 font-semibold text-accent hover:underline">
            <Search className="h-4 w-4" aria-hidden /> Find a class to battle
          </Link>
        </p>
      )}
      <div className="space-y-2">
        {threads?.map((t) => (
          <Link key={t.id} href={`/teacher/messages/${t.id}`} className="flex items-center gap-3 rounded-2xl border border-card-border bg-card p-4 shadow-sm hover:border-accent">
            <div className="min-w-0 flex-1">
              <p className={`truncate text-foreground ${t.unread ? 'font-bold' : 'font-semibold'}`}>{t.otherName}{t.blocked ? ' (blocked)' : ''}</p>
              {t.lastSnippet && <p className="truncate text-sm text-muted-foreground">{t.lastSnippet}</p>}
            </div>
            {t.openBattles > 0 && (
              <span className="inline-flex items-center gap-1 rounded-full bg-accent-subtle px-2 py-0.5 text-xs font-semibold text-accent">
                <Swords className="h-3.5 w-3.5" aria-hidden /> {t.openBattles}
              </span>
            )}
            {t.unread > 0 && <span className="rounded-full bg-accent px-2 py-0.5 text-xs font-bold text-white">{t.unread}</span>}
            <span className="hidden text-xs text-muted-foreground sm:inline">{new Date(t.lastMessageAt).toLocaleDateString()}</span>
          </Link>
        ))}
      </div>
    </div>
  )
}
