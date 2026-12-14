'use client'

import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { DisplayNameForm, type DisplayNameState } from '@/components/profile/DisplayNameForm'

/**
 * Profile basics (Plan H): display name and alias, private full name,
 * password, email preferences and "Hide me from public leaderboards".
 * Loads and saves through /api/user/profile, /api/user/alias and
 * /api/user/password.
 */
interface ProfileData extends DisplayNameState {
  email: string | null
  aliasStatus: string
  hasPassword: boolean
  hideFromRankings: boolean
  emailOptIn: boolean
  isUnder13: boolean
}

const cardClass =
  'max-w-md mx-auto mb-8 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm'
const inputClass =
  'w-full px-3 py-2 border-2 border-gray-200 dark:border-gray-600 rounded-lg focus:border-accent focus:outline-none dark:bg-gray-700 dark:text-white text-sm'
const buttonClass =
  'px-4 py-2 bg-accent text-white font-semibold rounded-lg hover:bg-accent-hover disabled:opacity-50 transition-colors text-sm'

function Toggle({
  id,
  label,
  description,
  checked,
  disabled,
  onChange,
}: {
  id: string
  label: string
  description: string
  checked: boolean
  disabled?: boolean
  onChange: (v: boolean) => void
}) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div>
        <label htmlFor={id} className="text-sm font-medium text-gray-900 dark:text-white">
          {label}
        </label>
        <p className="text-xs text-gray-500 dark:text-gray-400">{description}</p>
      </div>
      <input
        id={id}
        type="checkbox"
        role="switch"
        aria-checked={checked}
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-1 h-5 w-5 accent-[var(--accent,#0284c7)]"
      />
    </div>
  )
}

function PasswordCard() {
  const [current, setCurrent] = useState('')
  const [next, setNext] = useState('')
  const [confirm, setConfirm] = useState('')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [msg, setMsg] = useState('')

  const save = async () => {
    setError('')
    setMsg('')
    if (next !== confirm) {
      setError('The new passwords do not match.')
      return
    }
    setSaving(true)
    try {
      const res = await fetch('/api/user/password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ currentPassword: current, newPassword: next }),
      })
      const data = await res.json()
      if (!res.ok) setError(data.error || 'Could not change your password.')
      else {
        setMsg('Password changed.')
        setCurrent('')
        setNext('')
        setConfirm('')
      }
    } catch {
      setError('Could not change your password.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className={cardClass}>
      <h2 className="font-semibold text-gray-900 dark:text-white mb-3">Change password</h2>
      <div className="space-y-2">
        <input
          type="password"
          aria-label="Current password"
          placeholder="Current password"
          value={current}
          onChange={(e) => setCurrent(e.target.value)}
          autoComplete="current-password"
          className={inputClass}
        />
        <input
          type="password"
          aria-label="New password"
          placeholder="New password (8+ characters)"
          value={next}
          onChange={(e) => setNext(e.target.value)}
          autoComplete="new-password"
          className={inputClass}
        />
        <input
          type="password"
          aria-label="Confirm new password"
          placeholder="Confirm new password"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          autoComplete="new-password"
          className={inputClass}
        />
        <button onClick={save} disabled={saving || !current || next.length < 8} className={buttonClass}>
          {saving ? 'Saving…' : 'Change password'}
        </button>
      </div>
      {error && (
        <p role="alert" className="text-sm text-red-600 dark:text-red-400 mt-2">
          {error}
        </p>
      )}
      {msg && <p className="text-sm text-green-700 dark:text-green-400 mt-2">{msg}</p>}
    </div>
  )
}

export function ProfileBasics() {
  const [data, setData] = useState<ProfileData | null>(null)
  const [loadError, setLoadError] = useState('')
  const [prefError, setPrefError] = useState('')
  const [savingPref, setSavingPref] = useState(false)
  const nameCardRef = useRef<HTMLDivElement>(null)
  const searchParams = useSearchParams()
  const renameRequested = searchParams?.get('rename') === '1'

  useEffect(() => {
    fetch('/api/user/profile', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error('load'))))
      .then((d: ProfileData) => setData(d))
      .catch(() => setLoadError('Could not load your profile.'))
  }, [])

  useEffect(() => {
    if (data && (renameRequested || data.nameChange.required)) {
      nameCardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }, [data, renameRequested])

  const savePref = async (patch: Partial<Pick<ProfileData, 'hideFromRankings' | 'emailOptIn'>>) => {
    if (!data) return
    setPrefError('')
    setSavingPref(true)
    const previous = data
    setData({ ...data, ...patch })
    try {
      const res = await fetch('/api/user/profile', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(patch),
      })
      const d = await res.json()
      if (!res.ok) {
        setData(previous)
        setPrefError(d.error || 'Could not save that setting.')
      } else setData(d)
    } catch {
      setData(previous)
      setPrefError('Could not save that setting.')
    } finally {
      setSavingPref(false)
    }
  }

  if (loadError) {
    return (
      <div className={cardClass}>
        <p className="text-sm text-red-600 dark:text-red-400">{loadError}</p>
      </div>
    )
  }
  if (!data) {
    return (
      <div className={cardClass}>
        <p className="text-sm text-gray-500 dark:text-gray-400">Loading your profile…</p>
      </div>
    )
  }

  return (
    <>
      <div
        ref={nameCardRef}
        className={`${cardClass} ${data.nameChange.required ? 'ring-2 ring-amber-500' : ''}`}
      >
        <h2 className="font-semibold text-gray-900 dark:text-white mb-1">Display name</h2>
        <p className="text-sm text-gray-600 dark:text-gray-300 mb-1">
          Other students see you as <span className="font-semibold">{data.publicName}</span>.
        </p>
        {data.isUnder13 && (
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
            Students under 13 are always shown as &quot;Student&quot; and are kept off public leaderboards.
          </p>
        )}
        {data.nameChange.required && (
          <p role="alert" className="text-sm text-amber-700 dark:text-amber-400 mb-2">
            {data.nameChange.reason || 'Please choose a new display name.'} You need a new one before you
            can play competitive games.
          </p>
        )}
        <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">Email: {data.email || 'none'}</p>
        <DisplayNameForm
          initial={data}
          onSaved={(next) => setData((d) => (d ? { ...d, ...next } : d))}
        />
      </div>

      {data.hasPassword && <PasswordCard />}

      <div className={cardClass}>
        <h2 className="font-semibold text-gray-900 dark:text-white mb-3">Privacy and email</h2>
        <div className="space-y-4">
          <Toggle
            id="hide-from-rankings"
            label="Hide me from public leaderboards"
            description="You still play and earn rating. Your own teacher's class views are not affected."
            checked={data.hideFromRankings || data.isUnder13}
            disabled={savingPref || data.isUnder13}
            onChange={(v) => savePref({ hideFromRankings: v })}
          />
          <Toggle
            id="email-opt-in"
            label="Study reminders and weekly summaries"
            description="Streak reminders, weekly progress emails and study tips. Account emails (like password resets) always send."
            checked={data.emailOptIn}
            disabled={savingPref || !data.email}
            onChange={(v) => savePref({ emailOptIn: v })}
          />
        </div>
        {prefError && (
          <p role="alert" className="text-sm text-red-600 dark:text-red-400 mt-2">
            {prefError}
          </p>
        )}
      </div>
    </>
  )
}
