'use client'

/**
 * /teacher/directory: invite-only "Find a class to battle" (Plan E11.1).
 * Redeem an invite code, keep your own listing, browse other teachers and
 * message one. Listings never show emails or student data.
 */
import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ArrowLeft, KeyRound, Loader2, Mail, MapPin, Search, Users } from 'lucide-react'
import { CLASS_SIZE_BANDS, LISTING_LEVELS, MESSAGE_MAX_CHARS, US_STATES } from '@/lib/battles/constants'
import type { ListingView } from '@/lib/battles/directory'

type Status = 'admin' | 'invited' | 'revoked' | 'none'

const field = 'w-full rounded-xl border border-card-border bg-card px-3 py-2 text-sm text-foreground focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent'
const labelCls = 'mb-1 block text-xs font-semibold uppercase tracking-wide text-muted-foreground'

const COMMON_ZONES = [
  'America/New_York', 'America/Chicago', 'America/Denver', 'America/Phoenix', 'America/Los_Angeles',
  'America/Anchorage', 'Pacific/Honolulu', 'America/Puerto_Rico', 'Europe/London', 'Asia/Kolkata',
]

function levelLabel(v: string) {
  return LISTING_LEVELS.find((l) => l.value === v)?.label ?? v
}
function sizeLabel(v: string) {
  return CLASS_SIZE_BANDS.find((b) => b.value === v)?.label ?? v
}
function zoneLabel(tz: string) {
  return tz.replace(/^.*\//, '').replace(/_/g, ' ')
}

function RedeemCard({ onDone }: { onDone: () => void }) {
  const [code, setCode] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  return (
    <section className="rounded-3xl border border-card-border bg-card p-6 shadow-sm">
      <h2 className="mb-1 flex items-center gap-2 text-lg font-bold text-foreground">
        <KeyRound className="h-5 w-5 text-accent" aria-hidden /> The teacher directory is invite-only for now
      </h2>
      <p className="mb-4 text-sm text-muted-foreground">
        Enter the invite code we sent you. Without one, you can still run battles between your own classes from{' '}
        <Link href="/teacher/battles" className="font-semibold text-accent hover:underline">Class battles</Link>. To ask for a code, email support@studymondo.com from your school address.
      </p>
      <form
        className="flex flex-wrap gap-2"
        onSubmit={async (e) => {
          e.preventDefault()
          setBusy(true)
          setError(null)
          const res = await fetch('/api/teacher-directory/access', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ code }) })
          const j = await res.json().catch(() => ({}))
          setBusy(false)
          if (!res.ok) return setError(j.error ?? 'That code did not work.')
          onDone()
        }}
      >
        <input className={`${field} max-w-xs font-mono uppercase`} placeholder="BTL-ABCD-2345" value={code} onChange={(e) => setCode(e.target.value)} aria-label="Invite code" />
        <button disabled={busy || code.trim().length < 8} className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2 text-sm font-semibold text-white hover:bg-accent-hover disabled:opacity-60">
          {busy && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />} Join
        </button>
      </form>
      {error && <p role="alert" className="mt-2 text-sm text-red-700 dark:text-red-400">{error}</p>}
    </section>
  )
}

function ListingEditor({ listing, courses, onSaved }: { listing: ListingView | null; courses: { slug: string; name: string }[]; onSaved: (l: ListingView | null) => void }) {
  const [open, setOpen] = useState(!listing)
  const [v, setV] = useState({
    displayName: listing?.displayName ?? '',
    schoolName: listing?.schoolName ?? '',
    state: listing?.state ?? '',
    timeZone: listing?.timeZone ?? (typeof Intl !== 'undefined' ? Intl.DateTimeFormat().resolvedOptions().timeZone : ''),
    level: listing?.level ?? '',
    classSizeBand: listing?.classSizeBand ?? '',
    courses: listing?.courses.map((c) => c.slug) ?? [],
    note: listing?.note ?? '',
    visible: listing?.visible ?? true,
  })
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const zones = COMMON_ZONES.includes(v.timeZone) || !v.timeZone ? COMMON_ZONES : [v.timeZone, ...COMMON_ZONES]

  if (!open) {
    return (
      <section className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-card-border bg-card p-5 shadow-sm">
        <div>
          <p className="font-semibold text-foreground">Your listing: {listing?.displayName}</p>
          <p className="text-xs text-muted-foreground">{listing?.visible ? 'Visible to invited teachers' : 'Hidden'} · {listing?.courses.map((c) => c.name).join(', ')}</p>
        </div>
        <button onClick={() => setOpen(true)} className="rounded-xl border border-card-border px-4 py-2 text-sm font-semibold text-foreground hover:border-accent">Edit listing</button>
      </section>
    )
  }

  return (
    <section className="rounded-3xl border border-card-border bg-card p-5 shadow-sm">
      <h2 className="mb-1 text-lg font-bold text-foreground">{listing ? 'Edit your listing' : 'List your class'}</h2>
      <p className="mb-4 text-sm text-muted-foreground">Other invited teachers see this. Your email stays hidden, and no student information is ever shown.</p>
      <form
        className="space-y-4"
        onSubmit={async (e) => {
          e.preventDefault()
          setBusy(true)
          setError(null)
          const res = await fetch('/api/teacher-directory/listing', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(v) })
          const j = await res.json().catch(() => ({}))
          setBusy(false)
          if (!res.ok) return setError(j.error ?? 'Could not save.')
          onSaved(j.listing)
          setOpen(false)
        }}
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <label>
            <span className={labelCls}>Name students know you by</span>
            <input className={field} maxLength={60} placeholder="Ms. Rivera" value={v.displayName} onChange={(e) => setV({ ...v, displayName: e.target.value })} />
          </label>
          <label>
            <span className={labelCls}>School (optional)</span>
            <input className={field} maxLength={80} placeholder="Westfield High School" value={v.schoolName} onChange={(e) => setV({ ...v, schoolName: e.target.value })} />
          </label>
          <label>
            <span className={labelCls}>State</span>
            <select className={field} value={v.state} onChange={(e) => setV({ ...v, state: e.target.value })}>
              <option value="">Choose</option>
              {US_STATES.map((s) => <option key={s} value={s}>{s === 'INTL' ? 'Outside the US' : s}</option>)}
            </select>
          </label>
          <label>
            <span className={labelCls}>Time zone</span>
            <select className={field} value={v.timeZone} onChange={(e) => setV({ ...v, timeZone: e.target.value })}>
              {zones.map((z) => <option key={z} value={z}>{z.replace(/_/g, ' ')}</option>)}
            </select>
          </label>
          <label>
            <span className={labelCls}>Level</span>
            <select className={field} value={v.level} onChange={(e) => setV({ ...v, level: e.target.value })}>
              <option value="">Choose</option>
              {LISTING_LEVELS.map((l) => <option key={l.value} value={l.value}>{l.label}</option>)}
            </select>
          </label>
          <label>
            <span className={labelCls}>Typical class size</span>
            <select className={field} value={v.classSizeBand} onChange={(e) => setV({ ...v, classSizeBand: e.target.value })}>
              <option value="">Choose</option>
              {CLASS_SIZE_BANDS.map((b) => <option key={b.value} value={b.value}>{b.label}</option>)}
            </select>
          </label>
        </div>
        <div>
          <span className={labelCls}>Courses you teach</span>
          <div className="grid max-h-48 grid-cols-1 gap-1 overflow-y-auto rounded-xl border border-card-border p-2 sm:grid-cols-2">
            {courses.map((c) => (
              <label key={c.slug} className="flex items-center gap-2 rounded-lg px-2 py-1 text-sm text-foreground hover:bg-accent-subtle">
                <input
                  type="checkbox"
                  checked={v.courses.includes(c.slug)}
                  onChange={() => setV({ ...v, courses: v.courses.includes(c.slug) ? v.courses.filter((x) => x !== c.slug) : [...v.courses, c.slug] })}
                />
                {c.name}
              </label>
            ))}
          </div>
        </div>
        <label className="block">
          <span className={labelCls}>A short note (optional)</span>
          <textarea className={field} rows={2} maxLength={300} placeholder="Looking for a monthly AP Chemistry battle." value={v.note} onChange={(e) => setV({ ...v, note: e.target.value })} />
        </label>
        <label className="flex items-center gap-2 text-sm text-foreground">
          <input type="checkbox" checked={v.visible} onChange={(e) => setV({ ...v, visible: e.target.checked })} /> Show my listing to other invited teachers
        </label>
        {error && <p role="alert" className="text-sm text-red-700 dark:text-red-400">{error}</p>}
        <div className="flex gap-2">
          <button disabled={busy} className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2 text-sm font-semibold text-white hover:bg-accent-hover disabled:opacity-60">
            {busy && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />} Save listing
          </button>
          {listing && <button type="button" onClick={() => setOpen(false)} className="rounded-xl border border-card-border px-5 py-2 text-sm font-semibold text-foreground">Cancel</button>}
        </div>
      </form>
    </section>
  )
}

function ListingCard({ l }: { l: ListingView }) {
  const router = useRouter()
  const [composing, setComposing] = useState(false)
  const [body, setBody] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  return (
    <article className="rounded-2xl border border-card-border bg-card p-4 shadow-sm">
      <p className="font-semibold text-foreground">{l.displayName}</p>
      {l.schoolName && <p className="text-sm text-muted-foreground">{l.schoolName}</p>}
      <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5" aria-hidden />{l.state === 'INTL' ? 'Outside the US' : l.state} · {zoneLabel(l.timeZone)}</span>
        <span className="inline-flex items-center gap-1"><Users className="h-3.5 w-3.5" aria-hidden />{sizeLabel(l.classSizeBand)}</span>
        <span>{levelLabel(l.level)}</span>
      </p>
      <div className="mt-2 flex flex-wrap gap-1">
        {l.courses.map((c) => <span key={c.slug} className="rounded-full bg-accent-subtle px-2 py-0.5 text-xs font-semibold text-accent">{c.name}</span>)}
      </div>
      {l.note && <p className="mt-2 text-sm text-foreground">{l.note}</p>}
      {!composing ? (
        <button onClick={() => setComposing(true)} className="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-accent-hover">
          <Mail className="h-4 w-4" aria-hidden /> Message
        </button>
      ) : (
        <form
          className="mt-3 space-y-2"
          onSubmit={async (e) => {
            e.preventDefault()
            setBusy(true)
            setError(null)
            const res = await fetch('/api/teacher-messages', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ toTeacherId: l.teacherId, body }) })
            const j = await res.json().catch(() => ({}))
            setBusy(false)
            if (!res.ok) return setError(j.error ?? 'Could not send.')
            router.push(`/teacher/messages/${j.threadId}`)
          }}
        >
          <textarea className={field} rows={3} maxLength={MESSAGE_MAX_CHARS} placeholder="Hi! Would your class like a battle in two weeks?" value={body} onChange={(e) => setBody(e.target.value)} />
          {error && <p role="alert" className="text-sm text-red-700 dark:text-red-400">{error}</p>}
          <div className="flex gap-2">
            <button disabled={busy || !body.trim()} className="rounded-xl bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-accent-hover disabled:opacity-60">Send</button>
            <button type="button" onClick={() => setComposing(false)} className="rounded-xl border border-card-border px-4 py-2 text-sm font-semibold text-foreground">Cancel</button>
          </div>
        </form>
      )}
    </article>
  )
}

export default function TeacherDirectory() {
  const router = useRouter()
  const [status, setStatus] = useState<Status | null>(null)
  const [listing, setListing] = useState<ListingView | null>(null)
  const [listings, setListings] = useState<ListingView[] | null>(null)
  const [courses, setCourses] = useState<{ slug: string; name: string }[]>([])
  const [filters, setFilters] = useState({ course: '', level: '', state: '', classSizeBand: '' })
  const [error, setError] = useState<string | null>(null)

  const loadAccess = useCallback(async () => {
    const res = await fetch('/api/teacher-directory/access', { cache: 'no-store' })
    if (res.status === 401) return router.push('/auth/signin?callbackUrl=/teacher/directory')
    if (res.status === 403) return router.push('/for-teachers')
    const j = await res.json().catch(() => ({}))
    setStatus(j.status ?? 'none')
    setListing(j.listing ?? null)
  }, [router])

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- fetch on mount; state is set after the await
    void loadAccess()
    fetch('/api/teacher/lobby/courses').then((r) => (r.ok ? r.json() : { courses: [] })).then((j) => setCourses(j.courses ?? [])).catch(() => setCourses([]))
  }, [loadAccess])

  const canBrowse = status === 'admin' || status === 'invited'
  useEffect(() => {
    if (!canBrowse) return
    const p = new URLSearchParams(Object.entries(filters).filter(([, v]) => v))
    fetch(`/api/teacher-directory?${p}`, { cache: 'no-store' })
      .then(async (r) => {
        const j = await r.json().catch(() => ({}))
        if (!r.ok) throw new Error(j.error ?? 'Could not load the directory.')
        setListings(j.listings ?? [])
      })
      .catch((e: Error) => setError(e.message))
  }, [canBrowse, filters])

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <Link href="/teacher/battles" className="inline-flex items-center gap-1 text-sm font-semibold text-muted-foreground hover:text-accent">
        <ArrowLeft className="h-4 w-4" aria-hidden /> Class battles
      </Link>
      <header>
        <h1 className="flex items-center gap-2 text-2xl font-bold text-foreground sm:text-3xl">
          <Search className="h-7 w-7 text-accent" aria-hidden /> Find a class to battle
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">Teachers who list a class here can message each other and set up a battle. Students never see this page or your messages.</p>
      </header>

      {status === null && <p className="text-sm text-muted-foreground">Loading...</p>}
      {status === 'none' && <RedeemCard onDone={() => void loadAccess()} />}
      {status === 'revoked' && (
        <p className="rounded-2xl border border-card-border bg-card p-5 text-sm text-foreground">Your access to the teacher directory was turned off. Email support@studymondo.com if you think this is a mistake.</p>
      )}

      {canBrowse && (
        <>
          <ListingEditor listing={listing} courses={courses} onSaved={setListing} />
          <section className="space-y-3">
            <div className="grid gap-2 sm:grid-cols-4">
              <select className={field} aria-label="Course" value={filters.course} onChange={(e) => setFilters({ ...filters, course: e.target.value })}>
                <option value="">Any course</option>
                {courses.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
              </select>
              <select className={field} aria-label="Level" value={filters.level} onChange={(e) => setFilters({ ...filters, level: e.target.value })}>
                <option value="">Any level</option>
                {LISTING_LEVELS.map((l) => <option key={l.value} value={l.value}>{l.label}</option>)}
              </select>
              <select className={field} aria-label="State" value={filters.state} onChange={(e) => setFilters({ ...filters, state: e.target.value })}>
                <option value="">Any state</option>
                {US_STATES.map((s) => <option key={s} value={s}>{s === 'INTL' ? 'Outside the US' : s}</option>)}
              </select>
              <select className={field} aria-label="Class size" value={filters.classSizeBand} onChange={(e) => setFilters({ ...filters, classSizeBand: e.target.value })}>
                <option value="">Any class size</option>
                {CLASS_SIZE_BANDS.map((b) => <option key={b.value} value={b.value}>{b.label}</option>)}
              </select>
            </div>
            {error && <p role="alert" className="text-sm text-red-700 dark:text-red-400">{error}</p>}
            {listings === null ? (
              <p className="text-sm text-muted-foreground">Loading...</p>
            ) : listings.length === 0 ? (
              <p className="rounded-2xl border border-dashed border-card-border p-6 text-center text-sm text-muted-foreground">No teachers match yet. The directory is small while it is invite-only.</p>
            ) : (
              <div className="grid gap-3 sm:grid-cols-2">{listings.map((l) => <ListingCard key={l.teacherId} l={l} />)}</div>
            )}
          </section>
        </>
      )}
    </div>
  )
}
