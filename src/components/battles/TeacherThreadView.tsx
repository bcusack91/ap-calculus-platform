'use client'

/**
 * /teacher/messages/[threadId]: one teacher-to-teacher conversation, its
 * battles, and the battle builder. Block and report live here too.
 */
import { useCallback, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ArrowLeft, Ban, Flag, Loader2, Send, Swords } from 'lucide-react'
import BattleBuilder, { builderPayload } from './BattleBuilder'
import { MESSAGE_MAX_CHARS, TEACHER_REPORT_REASONS } from '@/lib/battles/constants'

interface ThreadData {
  id: string
  otherName: string
  blockedByMe: boolean
  blockedByThem: boolean
  messages: { id: string; mine: boolean; body: string; createdAt: string; readAt: string | null }[]
  battles: {
    id: string
    status: string
    phase: string
    courseName: string
    questionCount: number
    format: string
    myLabel: string
    theirLabel: string
    waitingOnMe: boolean
    opensAt: string | null
    closesAt: string | null
  }[]
}

const PHASE: Record<string, string> = {
  proposed: 'Proposed', declined: 'Declined', cancelled: 'Cancelled', scheduled: 'Scheduled', open: 'Open now', closed: 'Finished',
}

export default function TeacherThreadView({ threadId }: { threadId: string }) {
  const router = useRouter()
  const [thread, setThread] = useState<ThreadData | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [draft, setDraft] = useState('')
  const [sending, setSending] = useState(false)
  const [proposing, setProposing] = useState(false)
  const [reporting, setReporting] = useState(false)
  const [reportReason, setReportReason] = useState('')
  const [reportNote, setReportNote] = useState('')
  const [notice, setNotice] = useState<string | null>(null)
  const bottomRef = useRef<HTMLDivElement>(null)

  const load = useCallback(async () => {
    const res = await fetch(`/api/teacher-messages/${threadId}`, { cache: 'no-store' })
    if (res.status === 401) return router.push(`/auth/signin?callbackUrl=/teacher/messages/${threadId}`)
    const j = await res.json().catch(() => ({}))
    if (!res.ok) return setError(j.error ?? 'Conversation not found.')
    setThread(j.thread)
  }, [threadId, router])

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- fetch on mount; state is set after the await
    void load()
    const t = setInterval(() => void load(), 30_000)
    return () => clearInterval(t)
  }, [load])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ block: 'end' })
  }, [thread?.messages.length])

  const send = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!draft.trim()) return
    setSending(true)
    setError(null)
    const res = await fetch(`/api/teacher-messages/${threadId}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ body: draft }) })
    const j = await res.json().catch(() => ({}))
    setSending(false)
    if (!res.ok) return setError(j.error ?? 'Could not send.')
    setDraft('')
    void load()
  }

  const toggleBlock = async () => {
    if (!thread) return
    if (!thread.blockedByMe && !window.confirm(`Block ${thread.otherName}? Neither of you can message or propose battles, and open proposals are declined.`)) return
    await fetch(`/api/teacher-messages/${threadId}/block`, { method: thread.blockedByMe ? 'DELETE' : 'POST' })
    void load()
  }

  const report = async (e: React.FormEvent) => {
    e.preventDefault()
    const res = await fetch(`/api/teacher-messages/${threadId}/report`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ reason: reportReason, note: reportNote }) })
    const j = await res.json().catch(() => ({}))
    if (!res.ok) return setError(j.error ?? 'Could not send the report.')
    setReporting(false)
    setReportReason('')
    setReportNote('')
    setNotice('Thanks. An admin will review this conversation.')
  }

  if (error && !thread) {
    return (
      <div className="mx-auto max-w-md rounded-3xl border border-card-border bg-card p-8 text-center shadow-sm">
        <p className="mb-4 text-foreground">{error}</p>
        <Link href="/teacher/messages" className="text-sm font-semibold text-accent hover:underline">Back to messages</Link>
      </div>
    )
  }
  if (!thread) return <p className="text-center text-sm text-muted-foreground">Loading...</p>

  const blocked = thread.blockedByMe || thread.blockedByThem
  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <Link href="/teacher/messages" className="inline-flex items-center gap-1 text-sm font-semibold text-muted-foreground hover:text-accent">
        <ArrowLeft className="h-4 w-4" aria-hidden /> Messages
      </Link>
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-foreground">{thread.otherName}</h1>
          <p className="text-xs text-muted-foreground">Email addresses stay hidden unless you share one. Students never see this conversation.</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setReporting((r) => !r)} className="inline-flex items-center gap-1.5 rounded-xl border border-card-border px-3 py-1.5 text-xs font-semibold text-foreground hover:border-accent">
            <Flag className="h-3.5 w-3.5" aria-hidden /> Report
          </button>
          <button onClick={() => void toggleBlock()} className="inline-flex items-center gap-1.5 rounded-xl border border-card-border px-3 py-1.5 text-xs font-semibold text-red-700 hover:border-red-400 dark:text-red-400">
            <Ban className="h-3.5 w-3.5" aria-hidden /> {thread.blockedByMe ? 'Unblock' : 'Block'}
          </button>
        </div>
      </header>

      {notice && <p className="rounded-xl bg-accent-subtle p-3 text-sm text-foreground">{notice}</p>}
      {reporting && (
        <form onSubmit={report} className="space-y-2 rounded-2xl border border-card-border bg-card p-4">
          <select className="w-full rounded-xl border border-card-border bg-card px-3 py-2 text-sm text-foreground" value={reportReason} onChange={(e) => setReportReason(e.target.value)} aria-label="Reason">
            <option value="">Why are you reporting this?</option>
            {TEACHER_REPORT_REASONS.map((r) => <option key={r.value} value={r.value}>{r.label}</option>)}
          </select>
          <textarea className="w-full rounded-xl border border-card-border bg-card px-3 py-2 text-sm text-foreground" rows={2} maxLength={1000} placeholder="Anything else we should know (optional)" value={reportNote} onChange={(e) => setReportNote(e.target.value)} />
          <button disabled={!reportReason} className="rounded-xl bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-accent-hover disabled:opacity-60">Send report</button>
        </form>
      )}

      {thread.battles.length > 0 && (
        <section className="space-y-2">
          <h2 className="text-sm font-bold uppercase tracking-wide text-muted-foreground">Battles</h2>
          {thread.battles.map((b) => (
            <Link key={b.id} href={`/battles/${b.id}`} className="flex items-center gap-3 rounded-2xl border border-card-border bg-card p-3 shadow-sm hover:border-accent">
              <Swords className="h-5 w-5 shrink-0 text-accent" aria-hidden />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-foreground">{b.myLabel} vs {b.theirLabel}</p>
                <p className="truncate text-xs text-muted-foreground">{b.courseName} · {b.questionCount} questions · {b.format === 'LIVE' ? 'Live' : 'Any time'}</p>
              </div>
              <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${b.waitingOnMe ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300' : 'bg-accent-subtle text-accent'}`}>
                {b.waitingOnMe ? 'Your turn' : PHASE[b.phase] ?? b.phase}
              </span>
            </Link>
          ))}
        </section>
      )}

      <section className="rounded-3xl border border-card-border bg-card p-4 shadow-sm">
        <div className="max-h-[50vh] space-y-2 overflow-y-auto pr-1">
          {thread.messages.length === 0 && <p className="text-sm text-muted-foreground">No messages yet.</p>}
          {thread.messages.map((m) => (
            <div key={m.id} className={`flex ${m.mine ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] whitespace-pre-wrap break-words rounded-2xl px-3 py-2 text-sm ${m.mine ? 'bg-accent text-white' : 'bg-gray-100 text-foreground dark:bg-gray-800'}`}>
                {m.body}
                <p className={`mt-1 text-[10px] ${m.mine ? 'text-white/80' : 'text-muted-foreground'}`}>{new Date(m.createdAt).toLocaleString(undefined, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}</p>
              </div>
            </div>
          ))}
          <div ref={bottomRef} />
        </div>
        {blocked ? (
          <p className="mt-3 text-sm text-muted-foreground">{thread.blockedByMe ? 'You blocked this teacher.' : 'You cannot reply in this conversation.'}</p>
        ) : (
          <form onSubmit={send} className="mt-3 flex items-end gap-2">
            <textarea className="min-h-[44px] flex-1 rounded-xl border border-card-border bg-card px-3 py-2 text-sm text-foreground focus:border-accent focus:outline-none" rows={2} maxLength={MESSAGE_MAX_CHARS} placeholder="Write a message" value={draft} onChange={(e) => setDraft(e.target.value)} aria-label="Message" />
            <button disabled={sending || !draft.trim()} className="inline-flex h-11 items-center gap-1.5 rounded-xl bg-accent px-4 text-sm font-semibold text-white hover:bg-accent-hover disabled:opacity-60">
              {sending ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Send className="h-4 w-4" aria-hidden />} Send
            </button>
          </form>
        )}
        {error && <p role="alert" className="mt-2 text-sm text-red-700 dark:text-red-400">{error}</p>}
      </section>

      {!blocked && (
        <section className="rounded-3xl border border-card-border bg-card p-5 shadow-sm">
          {!proposing ? (
            <button onClick={() => setProposing(true)} className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent-hover">
              <Swords className="h-4 w-4" aria-hidden /> Propose a class battle
            </button>
          ) : (
            <>
              <h2 className="mb-3 text-lg font-bold text-foreground">Propose a class battle</h2>
              <BattleBuilder
                mode="thread"
                submitLabel="Send the proposal"
                onCancel={() => setProposing(false)}
                onSubmit={async (v) => {
                  const res = await fetch('/api/battles', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...builderPayload(v), threadId }) })
                  const j = await res.json().catch(() => ({}))
                  if (!res.ok) return j.error ?? 'Could not send the proposal.'
                  setProposing(false)
                  void load()
                  return null
                }}
              />
            </>
          )}
        </section>
      )}
    </div>
  )
}
