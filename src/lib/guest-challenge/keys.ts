import { createHash, randomBytes } from 'node:crypto'

/** A new random guest key (URL-safe, 256 bits). Server only. */
export function newGuestKey(): string {
  return randomBytes(32).toString('base64url')
}

/** What the database stores for a guest key: never the key itself. */
export function hashGuestKey(key: string): string {
  return createHash('sha256').update(`guest-challenge:${key}`, 'utf8').digest('hex')
}
