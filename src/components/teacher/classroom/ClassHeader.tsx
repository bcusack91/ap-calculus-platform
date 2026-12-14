'use client'

import { useState } from 'react'
import Link from 'next/link'
import { QRCodeSVG } from 'qrcode.react'
import { ArrowLeft, Check, Copy, Link as LinkIcon, QrCode, X } from 'lucide-react'
import { markJoinCodeShared } from '@/lib/teacher-getting-started'
import { SampleDataBadge } from '@/components/teacher/DemoClass'
import type { ClassroomDetail } from './types'

const joinLinkFor = (code: string) =>
  `${typeof window !== 'undefined' ? window.location.origin : 'https://www.studymondo.com'}/join-class?code=${code}`

/**
 * Class page header: name, details, join code / link / QR, and the one-time
 * "share this with your students" panel. A demo class has no join code to
 * share, so it shows the Sample data label instead.
 */
export default function ClassHeader({
  classroom,
  studentCount,
  userId,
  share,
  onCloseShare,
  onImport,
}: {
  classroom: ClassroomDetail
  studentCount: number
  userId: string | undefined
  /** 'welcome' right after creating the class, 'share' from the checklist, null = closed. */
  share: 'welcome' | 'share' | null
  onCloseShare: () => void
  onImport: () => void
}) {
  const [copiedCode, setCopiedCode] = useState(false)
  const [copiedLink, setCopiedLink] = useState(false)
  const [showQR, setShowQR] = useState(false)
  const isDemo = !!classroom.isDemo
  const joinLink = joinLinkFor(classroom.joinCode)

  // Sharing happens outside the site, so copying the code or link is the best
  // signal the dashboard checklist can get before a student joins.
  const noteShared = () => {
    if (userId) markJoinCodeShared(userId)
  }
  const copyCode = () => {
    navigator.clipboard?.writeText(classroom.joinCode).catch(() => {})
    noteShared()
    setCopiedCode(true)
    setTimeout(() => setCopiedCode(false), 2000)
  }
  const copyLink = () => {
    navigator.clipboard?.writeText(joinLink).catch(() => {})
    noteShared()
    setCopiedLink(true)
    setTimeout(() => setCopiedLink(false), 2000)
  }

  return (
    <>
      <div className="flex items-center gap-3 mb-2">
        <Link href="/teacher" className="inline-flex items-center gap-1 text-accent hover:text-accent-hover text-sm font-medium">
          <ArrowLeft className="h-4 w-4" aria-hidden /> Dashboard
        </Link>
      </div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div>
          <h1 className="flex flex-wrap items-center gap-3 text-3xl font-bold text-gray-900 dark:text-white">
            {classroom.name}
            {isDemo && <SampleDataBadge className="text-xs" />}
          </h1>
          {classroom.description && <p className="text-gray-600 dark:text-gray-400 mt-1">{classroom.description}</p>}
          <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-gray-600 dark:text-gray-400">
            {classroom.subject && <span>{classroom.subject}</span>}
            {classroom.grade && <span>Grade {classroom.grade}</span>}
            {classroom.section && <span>{classroom.section}</span>}
            <span>{studentCount} {isDemo ? 'sample students' : 'students'}</span>
          </div>
        </div>
        {!isDemo && (
          <div className="flex items-center gap-3 flex-wrap">
            <div className="bg-white dark:bg-gray-800 rounded-xl px-4 py-2 flex items-center gap-2 shadow">
              <span className="text-xs text-gray-600 dark:text-gray-400">Join code:</span>
              <span className="font-mono font-bold text-lg text-accent">{classroom.joinCode}</span>
              <button onClick={copyCode} className="ml-1 text-gray-500 hover:text-accent dark:text-gray-400 transition-colors" title="Copy join code">
                {copiedCode ? <Check className="w-4 h-4" aria-hidden="true" /> : <Copy className="w-4 h-4" aria-hidden="true" />}
                <span className="sr-only">Copy join code</span>
              </button>
            </div>
            <button
              onClick={copyLink}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium bg-accent-subtle dark:bg-accent-light/30 text-accent-dark dark:text-accent-muted rounded-lg hover:bg-accent-light dark:hover:bg-accent-light/50 transition-colors"
              title="Copy shareable invite link"
            >
              {copiedLink ? <Check className="w-3.5 h-3.5" aria-hidden="true" /> : <LinkIcon className="w-3.5 h-3.5" aria-hidden="true" />}
              {copiedLink ? 'Link copied' : 'Copy link'}
            </button>
            <button
              onClick={() => { if (!showQR) noteShared(); setShowQR(!showQR) }}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium bg-accent-subtle dark:bg-accent-light/30 text-accent-dark dark:text-accent-muted rounded-lg hover:bg-accent-light dark:hover:bg-accent-light/50 transition-colors"
              title="Show QR code for students to scan"
            >
              <QrCode className="w-3.5 h-3.5" aria-hidden="true" />
              QR code
            </button>
          </div>
        )}
      </div>

      {share && !isDemo && (
        <section
          aria-labelledby="share-heading"
          className="mb-6 rounded-2xl border-2 border-accent-light dark:border-accent-light/40 bg-white dark:bg-gray-800 p-6 shadow-lg"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 id="share-heading" className="text-xl font-bold text-gray-900 dark:text-white">
                {share === 'welcome' ? 'Your class is ready. Share this with your students' : 'Share this with your students'}
              </h2>
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                Students go to <strong>studymondo.com/join-class</strong> and enter the code, open the link, or scan the
                QR code. They join as soon as they sign in.
              </p>
            </div>
            <button
              onClick={onCloseShare}
              className="shrink-0 rounded-lg p-1.5 text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-gray-200"
              aria-label="Close the share panel"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
          <div className="mt-4 grid gap-6 sm:grid-cols-[1fr_auto] sm:items-center">
            <div className="space-y-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-gray-600 dark:text-gray-400">Join code</p>
                <div className="mt-1 flex flex-wrap items-center gap-3">
                  <span className="font-mono text-4xl font-bold tracking-widest text-accent">{classroom.joinCode}</span>
                  <button
                    onClick={copyCode}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 dark:border-gray-600 px-3 py-1.5 text-sm font-medium text-gray-700 dark:text-gray-200 hover:border-accent hover:text-accent"
                  >
                    {copiedCode ? <Check className="w-4 h-4" aria-hidden="true" /> : <Copy className="w-4 h-4" aria-hidden="true" />}
                    {copiedCode ? 'Copied' : 'Copy code'}
                  </button>
                </div>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-gray-600 dark:text-gray-400">Join link</p>
                <div className="mt-1 flex flex-wrap items-center gap-2">
                  <code className="min-w-0 max-w-full truncate rounded-lg bg-gray-100 dark:bg-gray-700 px-3 py-1.5 text-sm text-gray-800 dark:text-gray-200">
                    {joinLink}
                  </code>
                  <button
                    onClick={copyLink}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 dark:border-gray-600 px-3 py-1.5 text-sm font-medium text-gray-700 dark:text-gray-200 hover:border-accent hover:text-accent"
                  >
                    {copiedLink ? <Check className="w-4 h-4" aria-hidden="true" /> : <LinkIcon className="w-4 h-4" aria-hidden="true" />}
                    {copiedLink ? 'Copied' : 'Copy link'}
                  </button>
                </div>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Have a class list?{' '}
                <button onClick={onImport} className="font-semibold text-accent hover:underline">
                  Import your roster
                </button>{' '}
                from a CSV or pasted emails instead.
              </p>
            </div>
            <div className="justify-self-center rounded-xl bg-white p-3">
              {/* Self-hosted SVG QR: no third-party host (school filters), and the join link never leaves the page */}
              <QRCodeSVG value={joinLink} size={168} title={`QR code to join class ${classroom.name}`} />
            </div>
          </div>
          <div className="mt-4 flex justify-end">
            <button onClick={onCloseShare} className="rounded-xl bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-accent-hover">
              Done
            </button>
          </div>
        </section>
      )}

      {showQR && !isDemo && (
        <div className="mb-6 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm text-center max-w-sm mx-auto">
          <h3 className="font-bold text-gray-900 dark:text-white mb-3">Scan to join</h3>
          <div className="bg-white p-4 rounded-lg inline-block mb-3">
            <QRCodeSVG value={joinLink} size={200} title={`QR code to join class ${classroom.name}`} className="mx-auto" />
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
            Join code: <strong className="font-mono text-accent">{classroom.joinCode}</strong>
          </p>
          <p className="text-xs text-gray-600 dark:text-gray-400">Students can scan this or go to studymondo.com/join-class</p>
          <button
            onClick={() => setShowQR(false)}
            className="mt-3 text-xs text-gray-600 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200 transition-colors"
          >
            Close
          </button>
        </div>
      )}
    </>
  )
}
