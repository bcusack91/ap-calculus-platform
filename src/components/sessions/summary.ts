import type { SendSummary } from '@/lib/scheduled-sessions/server'

const people = (n: number) => `${n} student${n === 1 ? '' : 's'}`
const REASONS = { 'no-email': 'no usable email', unsubscribed: 'opted out of emails', 'left-class': 'no longer in the class' } as const

/** What happened to the emails, in plain words. */
export function describeSend(done: string, email: SendSummary | null): { text: string; problem: boolean } {
  if (!email) return { text: done, problem: false }
  if (!email.emailOn) return { text: `${done} No emails were sent: email is not set up on this server.`, problem: true }
  const parts = [done, email.sent ? `Emailed ${people(email.sent)}.` : 'No students were emailed.']
  if (email.failed.length) parts.push(`Not delivered to ${email.failed.join(', ')}. Use "Send again" under People.`)
  if (email.pending) parts.push(`${people(email.pending)} still to send. Use "Send again" under People.`)
  if (email.skipped.length) parts.push(`Not emailed: ${email.skipped.map((s) => `${s.name} (${REASONS[s.reason]})`).join(', ')}.`)
  return { text: parts.filter(Boolean).join(' '), problem: email.failed.length > 0 || email.pending > 0 || email.skipped.length > 0 }
}
