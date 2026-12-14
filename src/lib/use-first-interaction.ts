'use client'

import { useEffect, useState } from 'react'

/**
 * Events that only a person produces. Headless scrapers load a page (and run its JavaScript) but
 * don't move a pointer, type or touch, so analytics gated on these doesn't count them.
 *
 * `scroll` is deliberately NOT here: automated browsers scroll pages to trigger lazy loading
 * (a crawler fleet in Singapore passed the gate that way in Dec 2026), while real visitors
 * almost always move a mouse, tap or type as well. `wheel` stays because it needs a physical
 * wheel or trackpad, unlike a scripted scroll.
 */
export const HUMAN_EVENTS = ['pointermove', 'pointerdown', 'keydown', 'wheel', 'touchstart'] as const

type NavigatorLike = { webdriver?: boolean } | undefined

/**
 * True when this event can count as a person. Rejects events dispatched by page scripts
 * (`isTrusted` false) and any browser that reports it is under automation (`navigator.webdriver`,
 * set by Puppeteer, Playwright and Selenium unless deliberately hidden).
 */
export function countsAsHuman(
  e: Pick<Event, 'isTrusted'>,
  nav: NavigatorLike = typeof navigator === 'undefined' ? undefined : navigator,
): boolean {
  if (nav?.webdriver) return false
  return e.isTrusted
}

/**
 * False until the visitor first interacts with the page; then true for the rest of the visit.
 * `accept` decides whether an event counts (tests pass their own, since script-dispatched test
 * events are never trusted).
 */
export function useFirstInteraction(accept: (e: Event) => boolean = countsAsHuman): boolean {
  const [engaged, setEngaged] = useState(false)
  useEffect(() => {
    if (engaged) return
    const onEvent = (e: Event) => {
      if (accept(e)) setEngaged(true)
    }
    for (const e of HUMAN_EVENTS) window.addEventListener(e, onEvent, { passive: true, capture: true })
    return () => {
      for (const e of HUMAN_EVENTS) window.removeEventListener(e, onEvent, { capture: true })
    }
  }, [engaged, accept])
  return engaged
}
