'use client'

import { useSyncExternalStore } from 'react'
import { preloadKatex } from '@/lib/katex-lazy'

/**
 * True once the lazily loaded npm KaTeX module is ready. A component that
 * renders math with renderKatexSync calls this so it re-renders when KaTeX
 * arrives, instead of leaving the raw TeX it drew while loading on screen
 * (site review Dec 2026, Plan D). The first subscriber starts the load.
 */
let ready = false
let started = false
const subscribers = new Set<() => void>()

function start() {
  if (started) return
  started = true
  preloadKatex()
    .then(() => {
      ready = true
      for (const fn of Array.from(subscribers)) fn()
    })
    .catch(() => {
      started = false
    })
}

function subscribe(fn: () => void): () => void {
  subscribers.add(fn)
  start()
  return () => {
    subscribers.delete(fn)
  }
}

export function useKatexReady(): boolean {
  return useSyncExternalStore(subscribe, () => ready, () => false)
}
