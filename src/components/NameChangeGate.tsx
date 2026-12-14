'use client'

import { useCallback, useEffect, useState } from 'react'
import { useSession } from 'next-auth/react'
import { UserPen } from 'lucide-react'
import { DisplayNameForm, type DisplayNameState } from '@/components/profile/DisplayNameForm'

/**
 * Forced-rename gate (owner rule 2026-12-14). When the signed-in student's
 * public name fails the name filter or was flagged, competitive play is
 * blocked (the APIs return 403 NAME_CHANGE_REQUIRED) and this modal asks for
 * a new display name. It cannot be dismissed until the name passes.
 *
 * Mounted once in src/app/competitive/layout.tsx and on the class-race page.
 * Other code can re-open it with window.dispatchEvent(new Event('name-change-required'))
 * after an API returns NAME_CHANGE_REQUIRED.
 */
export const NAME_CHANGE_EVENT = 'name-change-required'

/** True when a competitive API response is the rename gate. */
export async function isNameChangeResponse(res: Response): Promise<boolean> {
  if (res.status !== 403) return false
  try {
    const data = await res.clone().json()
    if (data?.code === 'NAME_CHANGE_REQUIRED') {
      if (typeof window !== 'undefined') window.dispatchEvent(new Event(NAME_CHANGE_EVENT))
      return true
    }
  } catch {
    /* not JSON */
  }
  return false
}

export default function NameChangeGate() {
  const { status } = useSession()
  const [state, setState] = useState<DisplayNameState | null>(null)

  const load = useCallback(async () => {
    try {
      const res = await fetch('/api/user/profile', { cache: 'no-store' })
      if (!res.ok) return
      const data = await res.json()
      if (data?.nameChange?.required) {
        setState({
          firstName: data.firstName ?? '',
          lastName: data.lastName ?? '',
          alias: data.alias ?? null,
          publicName: data.publicName,
          nameChange: data.nameChange,
        })
      } else {
        setState(null)
      }
    } catch {
      /* non-fatal: the server gate still blocks play */
    }
  }, [])

  useEffect(() => {
    if (status !== 'authenticated') return
    const first = setTimeout(() => void load(), 0)
    const onEvent = () => void load()
    window.addEventListener(NAME_CHANGE_EVENT, onEvent)
    return () => {
      clearTimeout(first)
      window.removeEventListener(NAME_CHANGE_EVENT, onEvent)
    }
  }, [status, load])

  if (!state) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="name-change-title"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4"
    >
      <div className="w-full max-w-md rounded-xl bg-white dark:bg-gray-800 p-6 shadow-xl">
        <div className="flex items-center gap-2 mb-2">
          <UserPen className="h-5 w-5 text-accent" aria-hidden />
          <h2 id="name-change-title" className="text-lg font-semibold text-gray-900 dark:text-white">
            Choose a new display name
          </h2>
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-300 mb-1">
          Other students see your display name in matches and on leaderboards. Please pick a new one before
          you play.
        </p>
        {state.nameChange.reason && (
          <p className="text-sm text-amber-700 dark:text-amber-400 mb-4">{state.nameChange.reason}</p>
        )}
        <DisplayNameForm
          compact
          initial={state}
          onSaved={(next) => {
            if (!next.nameChange.required) setState(null)
            else setState((s) => (s ? { ...s, ...next } : s))
          }}
        />
      </div>
    </div>
  )
}
