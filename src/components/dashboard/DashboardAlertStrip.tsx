'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { useSession } from 'next-auth/react'
import { CalendarClock, ClipboardCheck, Mail, Megaphone, Radio, X } from 'lucide-react'
import { groupUnread } from '@/components/ClassAnnouncementsBanner'
import {
  dismissKey,
  localDay,
  pruneDismissed,
  visibleAlerts,
  type DashboardAlert,
  type DashboardAlertKind,
} from '@/lib/dashboard-alerts'

const STORAGE_KEY = 'dashboard-alerts-dismissed'

const ICONS: Record<DashboardAlertKind, typeof Mail> = {
  live: Radio,
  session: CalendarClock,
  'card-check': ClipboardCheck,
  announcement: Megaphone,
  'verify-email': Mail,
}

function readDismissed(day: string): Set<string> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const keys = raw ? (JSON.parse(raw) as unknown) : []
    return new Set(Array.isArray(keys) ? pruneDismissed(keys.filter((k): k is string => typeof k === 'string'), day) : [])
  } catch {
    return new Set()
  }
}

function writeDismissed(keys: Set<string>) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...keys]))
  } catch { /* storage unavailable: the dismissal lasts this page view */ }
}

interface AnnouncementItem {
  id: string
  classroomId: string
  classroomName: string
  authorName: string | null
  title: string
  snippet: string
  createdAt: string
  unread: boolean
}

/**
 * One compact, dismissible strip under "Your next step": a live class, the
 * daily card check, unread class announcements and email verification, one
 * line each. Renders nothing when there is nothing to say. Each source loads
 * on its own, so one failing never hides the others.
 */
export default function DashboardAlertStrip({ refreshKey }: { refreshKey?: unknown }) {
  const { data: session, status } = useSession()
  const [day] = useState(() => localDay())
  const [dismissed, setDismissed] = useState<Set<string>>(() => new Set())
  const [live, setLive] = useState<DashboardAlert[]>([])
  const [nextSession, setNextSession] = useState<DashboardAlert | null>(null)
  const [cardCheck, setCardCheck] = useState<DashboardAlert | null>(null)
  const [announcements, setAnnouncements] = useState<(DashboardAlert & { upTo: string })[]>([])
  const [verification, setVerification] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  useEffect(() => {
    setDismissed(readDismissed(day))
  }, [day])

  // Live class sessions, polled so a class that starts mid-visit still shows.
  useEffect(() => {
    if (status !== 'authenticated') return
    let active = true
    const check = () => {
      fetch('/api/live-sessions/active', { cache: 'no-store' })
        .then((r) => (r.ok ? r.json() : null))
        .then((d: { sessions?: { id: string; mode: string; classroomName: string }[] } | null) => {
          if (!active || !Array.isArray(d?.sessions)) return
          setLive(d.sessions.map((s) => ({
            kind: 'live' as const,
            id: s.id,
            text: `${s.classroomName} is live now`,
            detail: s.mode === 'CONFERENCE' ? 'Class video call' : 'Class webcast',
            href: `/live/${s.id}`,
            cta: 'Join',
          })))
        })
        .catch(() => {})
    }
    check()
    const t = setInterval(check, 60_000)
    return () => { active = false; clearInterval(t) }
  }, [status])

  // The next scheduled session with a teacher, up to a week ahead.
  useEffect(() => {
    if (status !== 'authenticated') return
    let active = true
    fetch('/api/sessions/upcoming', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { session?: { id: string; title: string; startsAt: string; needsReply: boolean } | null } | null) => {
        if (!active) return
        const s = d?.session
        setNextSession(s ? {
          kind: 'session',
          id: s.id,
          text: s.title,
          detail: new Date(s.startsAt).toLocaleString(undefined, { weekday: 'long', hour: 'numeric', minute: '2-digit' }),
          href: `/sessions/${s.id}`,
          cta: s.needsReply ? 'Reply' : 'Open',
        } : null)
      })
      .catch(() => {})
    return () => { active = false }
  }, [status])

  // The daily card check, only once it can be taken.
  useEffect(() => {
    if (status !== 'authenticated') return
    let active = true
    fetch('/api/flashcards/check', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { required?: boolean; eligible?: boolean; doneRecently?: boolean; questions?: number } | null) => {
        if (!active) return
        if (d?.required && d.eligible && !d.doneRecently) {
          const n = d.questions ?? 0
          setCardCheck({
            kind: 'card-check',
            id: 'today',
            text: 'One step left: today’s card check',
            detail: n > 0 ? `${n} question${n === 1 ? '' : 's'} on the cards you reviewed` : undefined,
            href: '/flashcards/check',
            cta: 'Take it',
          })
        } else {
          setCardCheck(null)
        }
      })
      .catch(() => {})
    return () => { active = false }
  }, [status, refreshKey])

  // Unread class announcements, one row per class.
  useEffect(() => {
    if (status !== 'authenticated') return
    let active = true
    fetch('/api/announcements/recent', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { announcements?: AnnouncementItem[] } | null) => {
        if (!active || !Array.isArray(d?.announcements)) return
        setAnnouncements(groupUnread(d.announcements).slice(0, 3).map((g) => ({
          kind: 'announcement' as const,
          id: g.classroomId,
          text: `${g.classroomName}: ${g.newest.title}`,
          detail: `From ${g.newest.authorName || 'your teacher'}${g.more > 0 ? ` · ${g.more} more` : ''}`,
          href: `/assignments#class-${g.classroomId}`,
          cta: 'Read',
          upTo: g.newest.createdAt,
        })))
      })
      .catch(() => {})
    return () => { active = false }
  }, [status])

  const email = session?.user?.email
  const needsVerify = !!email && !session?.user?.emailVerified

  const alerts = useMemo(() => {
    const all: DashboardAlert[] = [...live]
    if (nextSession) all.push(nextSession)
    if (cardCheck) all.push(cardCheck)
    all.push(...announcements)
    if (needsVerify) all.push({ kind: 'verify-email', id: 'account', text: `Verify ${email} to secure your account` })
    return visibleAlerts(all, dismissed, day)
  }, [live, nextSession, cardCheck, announcements, needsVerify, email, dismissed, day])

  const dismiss = useCallback((alert: DashboardAlert) => {
    setDismissed((prev) => {
      const next = new Set(prev)
      next.add(dismissKey(alert, day))
      writeDismissed(next)
      return next
    })
    if (alert.kind === 'announcement') {
      const a = announcements.find((x) => x.id === alert.id)
      if (a) {
        void fetch('/api/announcements/seen', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ classroomId: a.id, upTo: a.upTo }),
        }).catch(() => {})
      }
    }
  }, [announcements, day])

  const sendVerification = async () => {
    setVerification('sending')
    try {
      const res = await fetch('/api/auth/verify-email', { method: 'POST' })
      setVerification(res.ok ? 'sent' : 'error')
    } catch {
      setVerification('error')
    }
  }

  if (alerts.length === 0) return null

  return (
    <section aria-label="Alerts" className="mb-6 divide-y divide-gray-200 overflow-hidden rounded-xl border border-gray-200 bg-white text-sm shadow-sm dark:divide-gray-700 dark:border-gray-700 dark:bg-gray-800">
      {alerts.map((a) => {
        const Icon = ICONS[a.kind]
        const isLive = a.kind === 'live'
        return (
          <div key={`${a.kind}:${a.id}`} className={`flex items-center gap-3 px-4 py-2.5 ${isLive ? 'bg-red-50 dark:bg-red-950/30' : ''}`}>
            <Icon className={`h-4 w-4 shrink-0 ${isLive ? 'text-red-600 dark:text-red-400' : a.kind === 'verify-email' ? 'text-amber-700 dark:text-amber-400' : 'text-accent dark:text-accent-muted'}`} aria-hidden />
            <p className="min-w-0 flex-1 text-gray-800 dark:text-gray-200">
              {isLive && <span className="mr-2 rounded bg-red-600 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">Live</span>}
              <span className="font-medium">{a.text}</span>
              {a.detail && <span className="text-gray-600 dark:text-gray-400"> · {a.detail}</span>}
            </p>
            {a.kind === 'verify-email' ? (
              verification === 'sent' ? (
                <span className="shrink-0 font-medium text-green-700 dark:text-green-400">Email sent</span>
              ) : (
                <button
                  type="button"
                  onClick={sendVerification}
                  disabled={verification === 'sending'}
                  className="shrink-0 font-semibold text-amber-800 underline underline-offset-2 hover:text-amber-900 disabled:opacity-50 dark:text-amber-300 dark:hover:text-amber-200"
                >
                  {verification === 'sending' ? 'Sending...' : verification === 'error' ? 'Try again' : 'Send email'}
                </button>
              )
            ) : a.href ? (
              <Link
                href={a.href}
                className={`shrink-0 font-semibold hover:underline ${isLive ? 'text-red-700 dark:text-red-300' : 'text-accent-hover dark:text-accent-muted'}`}
              >
                {a.cta ?? 'Open'} →
              </Link>
            ) : null}
            <button
              type="button"
              onClick={() => dismiss(a)}
              className="shrink-0 rounded-md p-1 text-gray-500 hover:bg-gray-100 hover:text-gray-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-ring dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-gray-200"
              aria-label={`Dismiss: ${a.text}`}
            >
              <X className="h-4 w-4" aria-hidden />
            </button>
          </div>
        )
      })}
      {verification === 'error' && (
        <p role="alert" className="px-4 py-1.5 text-xs font-medium text-red-700 dark:text-red-400">
          Couldn&apos;t send the verification email. Please try again.
        </p>
      )}
    </section>
  )
}
