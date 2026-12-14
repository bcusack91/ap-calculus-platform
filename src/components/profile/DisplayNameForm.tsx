'use client'

import { useState } from 'react'

/**
 * Choose the name other students see: an alias (one word, checked by the name
 * filter) or the student's first name. Used by the profile page and by the
 * forced-rename NameChangeGate.
 */
export interface DisplayNameState {
  firstName: string
  lastName: string
  alias: string | null
  publicName: string
  nameChange: { required: boolean; reason?: string }
}

interface Props {
  initial: DisplayNameState
  onSaved: (next: Partial<DisplayNameState> & { publicName: string; nameChange: DisplayNameState['nameChange'] }) => void
  /** Gate mode hides the last-name field (it never shows to others anyway). */
  compact?: boolean
}

const inputClass =
  'w-full px-3 py-2 border-2 border-gray-200 dark:border-gray-600 rounded-lg focus:border-accent focus:outline-none dark:bg-gray-700 dark:text-white text-sm'
const buttonClass =
  'px-4 py-2 bg-accent text-white font-semibold rounded-lg hover:bg-accent-hover disabled:opacity-50 transition-colors text-sm'

export function DisplayNameForm({ initial, onSaved, compact = false }: Props) {
  const [alias, setAlias] = useState(initial.alias ?? '')
  const [firstName, setFirstName] = useState(initial.firstName)
  const [lastName, setLastName] = useState(initial.lastName)
  const [savingAlias, setSavingAlias] = useState(false)
  const [savingName, setSavingName] = useState(false)
  const [aliasError, setAliasError] = useState('')
  const [nameError, setNameError] = useState('')
  const [msg, setMsg] = useState('')

  const saveAlias = async (clear = false) => {
    setSavingAlias(true)
    setAliasError('')
    setMsg('')
    try {
      const res = await fetch('/api/user/alias', {
        method: clear ? 'DELETE' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: clear ? undefined : JSON.stringify({ alias }),
      })
      const data = await res.json()
      if (!res.ok) {
        setAliasError(data.error || 'Could not save that alias.')
        return
      }
      if (clear) setAlias('')
      setMsg(clear ? 'Alias removed.' : 'Alias saved.')
      onSaved({ alias: data.alias, publicName: data.publicName, nameChange: data.nameChange })
    } catch {
      setAliasError('Could not save that alias.')
    } finally {
      setSavingAlias(false)
    }
  }

  const saveName = async () => {
    setSavingName(true)
    setNameError('')
    setMsg('')
    try {
      const res = await fetch('/api/user/profile', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(compact ? { firstName } : { firstName, lastName }),
      })
      const data = await res.json()
      if (!res.ok) {
        setNameError(data.error || 'Could not save your name.')
        return
      }
      setMsg('Name saved.')
      onSaved({
        firstName: data.firstName,
        lastName: data.lastName,
        publicName: data.publicName,
        nameChange: data.nameChange,
      })
    } catch {
      setNameError('Could not save your name.')
    } finally {
      setSavingName(false)
    }
  }

  return (
    <div className="space-y-5">
      <div>
        <label htmlFor="alias-input" className="block text-sm font-medium text-gray-900 dark:text-white">
          Alias (optional)
        </label>
        <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
          One word, 2 to 20 characters. Letters, numbers, &quot;_&quot; and &quot;-&quot;. It must be appropriate for
          students under 18 and can&apos;t include your last name.
        </p>
        <div className="flex gap-2">
          <input
            id="alias-input"
            value={alias}
            onChange={(e) => setAlias(e.target.value)}
            maxLength={20}
            placeholder="e.g. Calc_Champ"
            className={inputClass}
            autoComplete="off"
          />
          <button onClick={() => saveAlias(false)} disabled={savingAlias || !alias.trim()} className={buttonClass}>
            {savingAlias ? 'Saving…' : 'Save'}
          </button>
        </div>
        {initial.alias && (
          <button
            onClick={() => saveAlias(true)}
            disabled={savingAlias}
            className="mt-2 text-xs text-gray-600 dark:text-gray-300 underline"
          >
            Remove alias and use my first name
          </button>
        )}
        {aliasError && (
          <p role="alert" className="text-sm text-red-600 dark:text-red-400 mt-2">
            {aliasError}
          </p>
        )}
      </div>

      <div>
        <p className="block text-sm font-medium text-gray-900 dark:text-white">Your name</p>
        <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
          Without an alias, other students see only your first name. Your last name is private: only your
          own teachers see it.
        </p>
        <div className={compact ? 'flex gap-2' : 'grid grid-cols-2 gap-2'}>
          <input
            aria-label="First name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            maxLength={20}
            placeholder="First name"
            className={inputClass}
            autoComplete="given-name"
          />
          {!compact && (
            <input
              aria-label="Last name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              maxLength={40}
              placeholder="Last name"
              className={inputClass}
              autoComplete="family-name"
            />
          )}
          {compact && (
            <button onClick={saveName} disabled={savingName || !firstName.trim()} className={buttonClass}>
              {savingName ? 'Saving…' : 'Save'}
            </button>
          )}
        </div>
        {!compact && (
          <button onClick={saveName} disabled={savingName || !firstName.trim()} className={`${buttonClass} mt-2`}>
            {savingName ? 'Saving…' : 'Save name'}
          </button>
        )}
        {nameError && (
          <p role="alert" className="text-sm text-red-600 dark:text-red-400 mt-2">
            {nameError}
          </p>
        )}
      </div>
      {msg && <p className="text-sm text-green-700 dark:text-green-400">{msg}</p>}
    </div>
  )
}
