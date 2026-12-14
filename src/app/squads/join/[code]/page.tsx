'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useParams, useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'
import { Users } from 'lucide-react'
import { isNameChangeResponse } from '@/components/NameChangeGate'

interface Preview {
  id: string
  name: string
  memberCount: number
  maxMembers: number
  alreadyMember: boolean
}

/** /squads/join/ABC234 : the invite link. Shows the squad, then joins on confirm. */
export default function JoinSquadPage() {
  const { code } = useParams<{ code: string }>()
  const router = useRouter()
  const { status } = useSession()
  const [preview, setPreview] = useState<Preview | null>(null)
  const [error, setError] = useState('')
  const [joining, setJoining] = useState(false)

  useEffect(() => {
    if (status !== 'authenticated') return
    let cancelled = false
    fetch(`/api/squads/join?code=${encodeURIComponent(code)}`, { cache: 'no-store' })
      .then(async (res) => {
        const d = await res.json().catch(() => ({}))
        if (cancelled) return
        if (res.ok) setPreview(d.squad)
        else setError(d.error ?? 'That squad code did not work.')
      })
      .catch(() => !cancelled && setError('Something went wrong. Please try again.'))
    return () => {
      cancelled = true
    }
  }, [status, code])

  const join = async () => {
    setJoining(true)
    setError('')
    try {
      const res = await fetch('/api/squads/join', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code }),
      })
      if (res.ok) {
        const d = await res.json()
        router.push(`/squads/${d.squadId}`)
        return
      }
      if (await isNameChangeResponse(res)) setError('Choose a new display name first, then try again.')
      else {
        const d = await res.json().catch(() => ({}))
        setError(d.error ?? 'Could not join the squad.')
      }
    } catch {
      setError('Something went wrong. Please try again.')
    }
    setJoining(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-accent-subtle via-white to-white dark:from-gray-900 dark:via-gray-950 dark:to-gray-900">
      <div className="container max-w-md py-16">
        <div className="rounded-xl border border-gray-200 bg-white p-8 text-center dark:border-gray-700 dark:bg-gray-800">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-gradient-br text-white">
            <Users className="h-7 w-7" aria-hidden />
          </div>

          {status === 'unauthenticated' ? (
            <>
              <h1 className="mb-2 text-2xl font-bold text-gray-900 dark:text-white">You&apos;re invited to a squad</h1>
              <p className="mb-6 text-gray-600 dark:text-gray-400">Sign in or create an account to join your friends.</p>
              <Link
                href={`/auth/signin?callbackUrl=${encodeURIComponent(`/squads/join/${code}`)}`}
                className="inline-block rounded-lg bg-accent px-6 py-2.5 font-semibold text-white hover:bg-accent-hover"
              >
                Sign in to join
              </Link>
            </>
          ) : preview ? (
            <>
              <p className="mb-1 text-sm text-gray-500 dark:text-gray-400">Join the squad</p>
              <h1 className="mb-2 text-2xl font-bold text-gray-900 dark:text-white">{preview.name}</h1>
              <p className="mb-6 text-sm text-gray-600 dark:text-gray-400">
                {preview.memberCount} of {preview.maxMembers} members. Squads share a weekly goal and a group streak, and
                cheer each other on with reactions (no chat).
              </p>
              {preview.alreadyMember ? (
                <Link
                  href={`/squads/${preview.id}`}
                  className="inline-block rounded-lg bg-accent px-6 py-2.5 font-semibold text-white hover:bg-accent-hover"
                >
                  Open your squad
                </Link>
              ) : (
                <button
                  onClick={join}
                  disabled={joining || preview.memberCount >= preview.maxMembers}
                  className="rounded-lg bg-accent px-6 py-2.5 font-semibold text-white hover:bg-accent-hover disabled:opacity-50"
                >
                  {joining ? 'Joining...' : preview.memberCount >= preview.maxMembers ? 'Squad is full' : 'Join squad'}
                </button>
              )}
            </>
          ) : error ? null : (
            <p className="text-gray-500 dark:text-gray-400">Loading...</p>
          )}

          {error && (
            <>
              <p role="alert" className="mt-4 text-sm text-red-700 dark:text-red-300">{error}</p>
              <Link href="/squads" className="mt-4 inline-block text-sm font-medium text-accent hover:text-accent-hover dark:text-accent-muted">
                Go to Squads
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
