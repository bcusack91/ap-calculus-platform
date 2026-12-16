/**
 * Signed share tokens: base64url(JSON payload) + '.' + HMAC-SHA256 (first
 * 16 bytes, base64url). No database row: the card's content travels in the
 * link, and the signature means a card's name and words are ones this site
 * chose (server.ts). It does not prove a diagnostic or quiz score, which the
 * browser reports. Server only.
 */
import { createHmac, timingSafeEqual } from 'node:crypto'
import type { SharePayload } from './core'

function secret(): string | null {
  return process.env.AUTH_SECRET || process.env.NEXTAUTH_SECRET || null
}

function sign(body: string, key: string): string {
  return createHmac('sha256', `share-card:${key}`).update(body, 'utf8').digest().subarray(0, 16).toString('base64url')
}

export function makeShareToken(p: SharePayload, key: string | null = secret()): string | null {
  if (!key) return null
  const body = Buffer.from(JSON.stringify(p), 'utf8').toString('base64url')
  return `${body}.${sign(body, key)}`
}

export function readShareToken(token: string, key: string | null = secret()): SharePayload | null {
  if (!key || typeof token !== 'string' || token.length > 1200) return null
  const dot = token.lastIndexOf('.')
  if (dot <= 0) return null
  const body = token.slice(0, dot)
  const sig = token.slice(dot + 1)
  const expected = sign(body, key)
  const a = Buffer.from(sig)
  const b = Buffer.from(expected)
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null
  try {
    const p = JSON.parse(Buffer.from(body, 'base64url').toString('utf8')) as SharePayload
    return p && typeof p === 'object' && typeof p.k === 'string' && typeof p.t === 'string' ? p : null
  } catch {
    return null
  }
}
