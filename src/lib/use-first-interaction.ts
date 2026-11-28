'use client'

import { useEffect, useState } from 'react'

/**
 * Events that only a person produces. Headless scrapers load a page (and run its JavaScript) but
 * don't move a pointer, scroll, type or touch, so analytics gated on these doesn't count them.
 */
export const HUMAN_EVENTS = ['pointermove', 'pointerdown', 'keydown', 'scroll', 'wheel', 'touchstart'] as const

/** False until the visitor first interacts with the page; then true for the rest of the visit. */
export function useFirstInteraction(): boolean {
  const [engaged, setEngaged] = useState(false)
  useEffect(() => {
    if (engaged) return
    const onEvent = () => setEngaged(true)
    for (const e of HUMAN_EVENTS) window.addEventListener(e, onEvent, { passive: true, once: true, capture: true })
    return () => {
      for (const e of HUMAN_EVENTS) window.removeEventListener(e, onEvent, { capture: true })
    }
  }, [engaged])
  return engaged
}
