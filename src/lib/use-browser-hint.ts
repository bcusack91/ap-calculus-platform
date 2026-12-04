'use client'

import { useSyncExternalStore } from 'react'

/**
 * A yes/no flag kept in localStorage, readable on the first client render
 * without a hydration mismatch (the server always renders "no"). Used for
 * "was signed in last visit" and "has an MCAT study plan", so a page can show
 * the right view before the session or plan request returns. A hint only:
 * never a permission check.
 */
const listeners = new Set<() => void>()

function subscribe(cb: () => void) {
  listeners.add(cb)
  window.addEventListener('storage', cb)
  return () => {
    listeners.delete(cb)
    window.removeEventListener('storage', cb)
  }
}

function read(key: string): boolean {
  try {
    return window.localStorage.getItem(key) === '1'
  } catch {
    return false
  }
}

export function setBrowserHint(key: string, on: boolean) {
  try {
    if (read(key) === on) return
    if (on) window.localStorage.setItem(key, '1')
    else window.localStorage.removeItem(key)
  } catch {
    return
  }
  listeners.forEach((cb) => cb())
}

export function useBrowserHint(key: string): boolean {
  return useSyncExternalStore(subscribe, () => read(key), () => false)
}
