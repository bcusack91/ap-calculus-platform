'use client'

/** /admin/teacher-battles: issue directory invite codes and review teacher reports. */
import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, Copy, KeyRound, ShieldAlert } from 'lucide-react'

interface Invite {
  id: string
  code: string
  email: string | null
  note: string | null
  createdAt: string
  usedAt: string | null
  revokedAt: string | null
  usedBy: { id: string; email: string | null; name: string; role: string } | null
}

interface Report {
  id: string
  reason: string
  note: string | null
  status: string
  adminNote: string | null
  createdAt: string
  messageId: string | null
  reporter: { id: string; email: string | null; name: string }
  reported: { id: string; email: string | null; name: string }
  reportedInvite: { id: string; revoked: boolean } | null
  messages: { id: string; senderId: string; body: string; createdAt: string }[]
}

const input = 'rounded-xl border border-card-border bg-card px-3 py-2 text-sm text-foreground'

export default function AdminTeacherBattles() {
  const [invites, setInvites] = useState<Invite[]>([])
  const [reports, setReports] = useState<Report[]>([])
  const [email, setEmail] = useState('')
  const [note, setNote] = useState('')
  const [count, setCount] = useState(1)
  const [fresh, setFresh] = useState<string[]>([])
  const [statusFilter, setStatusFilter] = useState('OPEN')
  const [error, setError] = useState<string | null>(null)

  const load = useCallback(async () => {
    const [i, r] = await Promise.all([
      fetch('/api/teacher-directory/admin/invites', { cache: 'no-store' }).then((x) => x.json()),
      fetch(`/api/teacher-directory/admin/reports${statusFilter ? `?status=${statusFilter}` : ''}`, { cache: 'no-store' }).then((x) => x.json()),
    ])
    setInvites(i.invites ?? [])
    setReports(r.reports ?? [])
  }, [statusFilter])

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- fetch on mount; state is set after the await
    void load()
  }, [load])

  const issue = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    const res = await fetch('/api/teacher-directory/admin/invites', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, note, count }) })
    const j = await res.json().catch(() => ({}))
    if (!res.ok) return setError(j.error ?? 'Could not issue codes.')
    setFresh(j.codes ?? [])
    setEmail('')
    setNote('')
    void load()
  }

  const setRevoked = async (id: string, revoked: boolean) => {
    await fetch('/api/teacher-directory/admin/invites', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id, revoked }) })
    void load()
  }

  const review = async (id: string, status: string, adminNote?: string) => {
    await fetch('/api/teacher-directory/admin/reports', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id, status, adminNote }) })
    void load()
  }

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8">
      <Link href="/admin" className="inline-flex items-center gap-1 text-sm font-semibold text-muted-foreground hover:text-accent">
        <ArrowLeft className="h-4 w-4" aria-hidden /> Admin
      </Link>
      <h1 className="text-3xl font-bold text-foreground">Teacher directory and class battles</h1>

      <section className="space-y-3 rounded-3xl border border-card-border bg-card p-5 shadow-sm">
        <h2 className="flex items-center gap-2 text-lg font-bold text-foreground"><KeyRound className="h-5 w-5 text-accent" aria-hidden /> Invite codes</h2>
        <form onSubmit={issue} className="flex flex-wrap items-end gap-2">
          <label className="text-xs font-semibold text-muted-foreground">Teacher email (optional, locks the code)
            <input className={`${input} mt-1 block w-64`} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="teacher@school.org" />
          </label>
          <label className="text-xs font-semibold text-muted-foreground">Note
            <input className={`${input} mt-1 block w-56`} value={note} onChange={(e) => setNote(e.target.value)} placeholder="UMD pilot" />
          </label>
          {!email && (
            <label className="text-xs font-semibold text-muted-foreground">How many
              <input type="number" min={1} max={20} className={`${input} mt-1 block w-20`} value={count} onChange={(e) => setCount(Number(e.target.value))} />
            </label>
          )}
          <button className="rounded-xl bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-accent-hover">Issue</button>
        </form>
        {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
        {fresh.length > 0 && (
          <div className="rounded-xl bg-accent-subtle p-3 text-sm">
            <p className="mb-1 font-semibold text-foreground">New codes (send them to the teachers):</p>
            <p className="font-mono text-foreground">{fresh.join('  ')}</p>
            <button onClick={() => void navigator.clipboard.writeText(fresh.join('\n'))} className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-accent"><Copy className="h-3.5 w-3.5" aria-hidden /> Copy</button>
          </div>
        )}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="text-left text-xs text-muted-foreground"><th className="py-1 pr-3">Code</th><th className="py-1 pr-3">For</th><th className="py-1 pr-3">Used by</th><th className="py-1 pr-3">Note</th><th className="py-1 pr-3">Status</th><th /></tr></thead>
            <tbody>
              {invites.map((i) => (
                <tr key={i.id} className="border-t border-card-border">
                  <td className="py-1.5 pr-3 font-mono">{i.code}</td>
                  <td className="py-1.5 pr-3">{i.email ?? 'Anyone'}</td>
                  <td className="py-1.5 pr-3">{i.usedBy ? `${i.usedBy.name} (${i.usedBy.email ?? 'no email'})` : 'Not used'}</td>
                  <td className="py-1.5 pr-3 text-muted-foreground">{i.note}</td>
                  <td className="py-1.5 pr-3">{i.revokedAt ? 'Revoked' : i.usedAt ? 'Active' : 'Unused'}</td>
                  <td className="py-1.5">
                    <button onClick={() => void setRevoked(i.id, !i.revokedAt)} className="text-xs font-semibold text-accent hover:underline">{i.revokedAt ? 'Restore' : 'Revoke'}</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-3 rounded-3xl border border-card-border bg-card p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 text-lg font-bold text-foreground"><ShieldAlert className="h-5 w-5 text-accent" aria-hidden /> Reports</h2>
          <select className={input} value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} aria-label="Status">
            <option value="OPEN">Open</option>
            <option value="REVIEWED">Reviewed</option>
            <option value="ACTIONED">Actioned</option>
            <option value="">All</option>
          </select>
        </div>
        {reports.length === 0 && <p className="text-sm text-muted-foreground">No reports.</p>}
        {reports.map((r) => (
          <article key={r.id} className="space-y-2 rounded-2xl border border-card-border p-4">
            <p className="text-sm text-foreground">
              <strong>{r.reporter.name}</strong> ({r.reporter.email}) reported <strong>{r.reported.name}</strong> ({r.reported.email}) for <strong>{r.reason}</strong> on {new Date(r.createdAt).toLocaleString()}. Status: {r.status}.
            </p>
            {r.note && <p className="text-sm text-muted-foreground">&ldquo;{r.note}&rdquo;</p>}
            <details>
              <summary className="cursor-pointer text-xs font-semibold text-accent">Conversation ({r.messages.length} recent messages)</summary>
              <div className="mt-2 max-h-64 space-y-1 overflow-y-auto text-sm">
                {r.messages.map((m) => (
                  <p key={m.id} className={m.id === r.messageId ? 'rounded bg-amber-50 p-1 dark:bg-amber-900/20' : ''}>
                    <span className="font-semibold">{m.senderId === r.reported.id ? r.reported.name : r.reporter.name}:</span> {m.body}
                  </p>
                ))}
              </div>
            </details>
            <div className="flex flex-wrap gap-2">
              <button onClick={() => void review(r.id, 'REVIEWED')} className="rounded-xl border border-card-border px-3 py-1.5 text-xs font-semibold">Mark reviewed</button>
              <button onClick={() => void review(r.id, 'ACTIONED')} className="rounded-xl border border-card-border px-3 py-1.5 text-xs font-semibold">Mark actioned</button>
              {r.reportedInvite && (
                <button onClick={() => void setRevoked(r.reportedInvite!.id, !r.reportedInvite!.revoked)} className="rounded-xl border border-red-300 px-3 py-1.5 text-xs font-semibold text-red-700">
                  {r.reportedInvite.revoked ? 'Restore their access' : 'Revoke their directory access'}
                </button>
              )}
            </div>
          </article>
        ))}
      </section>
    </div>
  )
}
