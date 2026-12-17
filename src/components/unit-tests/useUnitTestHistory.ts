'use client'

import { useCallback, useEffect, useState } from 'react'
import type { TakenVersion } from '@/lib/unit-tests/review'

interface Saved { taken: TakenVersion[]; practiced: string[] }
const EMPTY: Saved = { taken: [], practiced: [] }
const MAX_TAKEN = 200
const MAX_PRACTICED = 1500

const keyFor = (courseSlug: string, viewer: string | null) => `unit-tests:v1:${courseSlug}:${viewer ?? 'guest'}`

function read(key: string): Saved {
  try {
    const v = JSON.parse(localStorage.getItem(key) ?? 'null')
    return { taken: Array.isArray(v?.taken) ? v.taken : [], practiced: Array.isArray(v?.practiced) ? v.practiced : [] }
  } catch {
    return EMPTY
  }
}

/**
 * Which unit-test versions and review questions this student has met in a
 * course. Versions come from the account when signed in, so they follow the
 * student between devices; a guest's, and everyone's review questions, are kept
 * in this browser, separately per account.
 */
export function useUnitTestHistory(courseSlug: string) {
  // undefined until we know who is here: nothing is written under the wrong name.
  const [viewer, setViewer] = useState<string | null | undefined>(undefined)
  const [saved, setSaved] = useState<Saved>(EMPTY)

  useEffect(() => {
    let live = true
    fetch(`/api/unit-tests/history?courseSlug=${encodeURIComponent(courseSlug)}`)
      .then((r) => (r.ok ? r.json() : null))
      .catch(() => null)
      .then((body) => {
        // Failed (offline, or too many requests): we don't know who this is, so
        // read and write nothing rather than file their work under "guest".
        if (!live || !body) return
        const who = typeof body.viewer === 'string' ? body.viewer : null
        const local = read(keyFor(courseSlug, who))
        const taken: TakenVersion[] = who ? body.taken ?? [] : local.taken
        // Keep anything finished while this was loading.
        setSaved((now) => ({ taken: [...now.taken, ...taken], practiced: [...new Set([...local.practiced, ...now.practiced])] }))
        setViewer(who)
      })
    return () => { live = false }
  }, [courseSlug])

  useEffect(() => {
    if (viewer === undefined) return
    try {
      localStorage.setItem(keyFor(courseSlug, viewer), JSON.stringify({
        taken: viewer ? [] : saved.taken.slice(0, MAX_TAKEN),
        practiced: saved.practiced.slice(-MAX_PRACTICED),
      }))
    } catch { /* private window or full storage: labels just start over next visit */ }
  }, [courseSlug, viewer, saved])

  const addTaken = useCallback((t: TakenVersion) => setSaved((s) => ({ ...s, taken: [t, ...s.taken] })), [])
  const addPracticed = useCallback((stems: string[]) => setSaved((s) => ({ ...s, practiced: [...new Set([...s.practiced, ...stems])] })), [])
  return { taken: saved.taken, practiced: saved.practiced, addTaken, addPracticed }
}
