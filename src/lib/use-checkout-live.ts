'use client'

import { useEffect, useState } from 'react'

const CACHE_KEY = 'checkout-live'
let inflight: Promise<boolean> | null = null

function readCached(): boolean | null {
  try {
    const v = sessionStorage.getItem(CACHE_KEY)
    return v === '1' ? true : v === '0' ? false : null
  } catch {
    return null
  }
}

function fetchLive(): Promise<boolean> {
  if (!inflight) {
    inflight = fetch('/api/premium/checkout-status')
      .then((r) => (r.ok ? r.json() : { live: false }))
      .then((d: { live?: unknown }) => d.live === true)
      .catch(() => false)
      .then((live) => {
        try { sessionStorage.setItem(CACHE_KEY, live ? '1' : '0') } catch { /* non-fatal */ }
        return live
      })
  }
  return inflight
}

export type CheckoutStatus = 'unknown' | 'live' | 'off'

/**
 * Premium checkout status: 'unknown' until fetched (once per browser session).
 * Plan A13: while checkout is off every upsell is hidden, and locks on a
 * feature OPEN (the server does the same, see checkoutIsConfigured()).
 */
export function useCheckoutStatus(): CheckoutStatus {
  const [status, setStatus] = useState<CheckoutStatus>('unknown')
  useEffect(() => {
    const cached = readCached()
    if (cached !== null) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- reading a session cache once on mount
      setStatus(cached ? 'live' : 'off')
      return
    }
    let active = true
    void fetchLive().then((v) => { if (active) setStatus(v ? 'live' : 'off') })
    return () => { active = false }
  }, [])
  return status
}

/** True only once checkout is known to be live: upsells never flash in and vanish. */
export function useCheckoutLive(): boolean {
  return useCheckoutStatus() === 'live'
}
