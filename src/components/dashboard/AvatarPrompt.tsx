'use client'

import { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import AvatarDisplay from '@/components/AvatarDisplay'
import { PRESET_AVATARS, type AvatarData } from '@/types/avatar'

const DISMISS_KEY = 'avatar-prompt-dismissed'

/**
 * "Pick an avatar" after the first study session (Plan F onboarding): the
 * picker used to be a sign-up step between a new student and their first
 * question. The dashboard shows this once they have studied something and
 * still have no avatar; it saves through the same endpoint as the profile.
 */
export default function AvatarPrompt({ onSaved }: { onSaved: (avatar: AvatarData) => void }) {
  const [hidden, setHidden] = useState(true)
  const [saving, setSaving] = useState<string | null>(null)
  const [error, setError] = useState(false)

  useEffect(() => {
    try {
      setHidden(localStorage.getItem(DISMISS_KEY) !== null)
    } catch {
      setHidden(false)
    }
  }, [])

  const dismiss = () => {
    setHidden(true)
    try { localStorage.setItem(DISMISS_KEY, '1') } catch { /* non-fatal */ }
  }

  const pick = async (presetId: string, data: AvatarData) => {
    const avatar: AvatarData = { ...data, isPreset: true, preset: presetId }
    setSaving(presetId)
    setError(false)
    try {
      const res = await fetch('/api/user/avatar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(avatar),
      })
      if (!res.ok) throw new Error(String(res.status))
      const body = await res.json().catch(() => null)
      const saved = (body?.avatarData as AvatarData | undefined) ?? avatar
      window.dispatchEvent(new CustomEvent('avatar-updated', { detail: saved }))
      onSaved(saved)
    } catch {
      setError(true)
    } finally {
      setSaving(null)
    }
  }

  if (hidden) return null

  return (
    <section aria-labelledby="avatar-prompt-heading" className="mb-6 rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-800">
      <div className="mb-3 flex items-start justify-between gap-3">
        <div>
          <h2 id="avatar-prompt-heading" className="font-semibold text-gray-900 dark:text-white">Nice work on your first session. Pick an avatar?</h2>
          <p className="text-sm text-gray-600 dark:text-gray-400">It shows on leaderboards and in matches. You can change it any time on your profile.</p>
        </div>
        <button
          type="button"
          onClick={dismiss}
          className="shrink-0 rounded-md p-1 text-gray-500 hover:bg-gray-100 hover:text-gray-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-ring dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-gray-200"
          aria-label="Not now"
        >
          <X className="h-4 w-4" aria-hidden />
        </button>
      </div>
      <div className="flex flex-wrap gap-2">
        {PRESET_AVATARS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => pick(p.id, p.data)}
            disabled={saving !== null}
            className="rounded-xl border-2 border-gray-200 p-1.5 transition hover:border-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-ring disabled:opacity-50 dark:border-gray-700"
            aria-label={`Choose the ${p.name} avatar`}
            title={p.name}
          >
            <AvatarDisplay avatarData={{ ...p.data, isPreset: true, preset: p.id }} size={44} />
          </button>
        ))}
      </div>
      {error && <p role="alert" className="mt-2 text-sm text-red-700 dark:text-red-400">Couldn&apos;t save that avatar. Please try again.</p>}
    </section>
  )
}
