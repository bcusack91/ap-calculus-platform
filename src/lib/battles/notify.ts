/**
 * Notifications for teacher messaging and class battles.
 *
 *  - Email (Resend, via sendEmail) when a teacher gets a new message, at most
 *    once per unread run in a thread, never to an unsubscribed address
 *    (EmailSubscriber.unsubscribed). The email never includes the message text
 *    or the sender's email address.
 *  - In-app: when a battle is agreed, each class gets a class announcement from
 *    its own teacher. Announcements already feed the student bell and the
 *    dashboard banner (src/lib/student-announcements.ts).
 */
import { prisma } from '@/lib/prisma'
import { sendEmail } from '@/lib/email-provider'
import { getPublicAppUrl } from '@/lib/public-url'
import { makeUnsubscribeToken } from '@/lib/unsubscribe-token'

const FROM_ADDRESS = process.env.SMTP_FROM || 'Study Mondo <noreply@studymondo.com>'
const MAILING_ADDRESS = 'Study Mondo · 4713 Cardinal Avenue, Beltsville, MD 20705'

function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)
}

export function buildTeacherMessageEmail(params: { to: string; senderName: string; threadUrl: string; appUrl: string }) {
  const { to, senderName, threadUrl, appUrl } = params
  const token = makeUnsubscribeToken(to)
  const unsub = token ? `${appUrl}/api/unsubscribe?token=${encodeURIComponent(token)}` : null
  const safeName = escapeHtml(senderName)
  const subject = `${senderName} sent you a message on Study Mondo`
  const text = `${senderName} sent you a message about a class battle on Study Mondo.\n\nRead and reply: ${threadUrl}\n\nYour email address is never shown to other teachers.${unsub ? `\n\nUnsubscribe: ${unsub}` : ''}\n${MAILING_ADDRESS}`
  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 480px; margin: 0 auto; padding: 32px 24px; background-color: #ffffff;">
      <div style="text-align: center; margin-bottom: 24px;">
        <a href="${appUrl}" style="text-decoration: none; font-size: 22px; font-weight: 700; color: #7c3aed;">Study Mondo</a>
      </div>
      <h1 style="font-size: 20px; font-weight: 700; color: #111827; margin-bottom: 8px;">New message from ${safeName}</h1>
      <p style="color: #4b5563; font-size: 15px; line-height: 1.5; margin-bottom: 24px;">
        ${safeName} sent you a message about a class battle. Read it and reply on Study Mondo.
      </p>
      <a href="${threadUrl}" style="display: inline-block; background-color: #7c3aed; color: #ffffff; font-weight: 600; font-size: 16px; padding: 12px 28px; border-radius: 8px; text-decoration: none;">Open the conversation</a>
      <p style="color: #6b7280; font-size: 13px; margin-top: 24px;">Your email address is never shown to other teachers.</p>
      <div style="margin-top: 32px; padding-top: 16px; border-top: 1px solid #e5e7eb; text-align: center;">
        <p style="color: #9ca3af; font-size: 12px; margin: 0;">
          ${unsub ? `<a href="${unsub}" style="color: #9ca3af;">Unsubscribe</a> · ` : ''}<a href="${appUrl}" style="color: #9ca3af;">Study Mondo</a>
        </p>
        <p style="color: #9ca3af; font-size: 12px; margin: 8px 0 0;">${MAILING_ADDRESS}</p>
      </div>
    </div>`
  return { subject, text, html }
}

/**
 * Email the recipient about a new message, unless they unsubscribed or they
 * already have older unread messages in this thread (one email per unread run).
 * Never throws.
 */
export async function notifyTeacherOfMessage(params: {
  threadId: string
  messageId: string
  recipientId: string
  senderName: string
}): Promise<boolean> {
  try {
    if (!process.env.RESEND_API_KEY) return false
    const { threadId, messageId, recipientId, senderName } = params
    const earlierUnread = await prisma.teacherMessage.count({
      where: { threadId, senderId: { not: recipientId }, readAt: null, id: { not: messageId } },
    })
    if (earlierUnread > 0) return false
    const recipient = await prisma.user.findUnique({ where: { id: recipientId }, select: { email: true } })
    const to = recipient?.email
    if (!to || to.endsWith('.invalid')) return false
    const sub = await prisma.emailSubscriber.findUnique({ where: { email: to }, select: { unsubscribed: true } })
    if (sub?.unsubscribed) return false
    const appUrl = getPublicAppUrl()
    const mail = buildTeacherMessageEmail({ to, senderName, threadUrl: `${appUrl}/teacher/messages/${threadId}`, appUrl })
    await sendEmail({ from: FROM_ADDRESS, to, ...mail })
    return true
  } catch (err) {
    console.error('[battles] message email failed (ignored):', err)
    return false
  }
}

function formatWhen(d: Date, timeZone?: string): string {
  try {
    return d.toLocaleString('en-US', {
      weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit',
      timeZone: timeZone || 'America/New_York', timeZoneName: 'short',
    })
  } catch {
    return d.toUTCString()
  }
}

/**
 * Post a class announcement in each side's classroom when a battle is agreed.
 * Text only: the other class's label and the aggregate format, no names.
 */
export async function announceBattle(battle: {
  id: string
  format: 'ASYNC' | 'LIVE'
  questionCount: number
  opensAt: Date
  closesAt: Date
  courseName: string
  sides: { teacherId: string; classroomId: string | null; label: string }[]
  timeZones?: Record<string, string | undefined>
}): Promise<void> {
  const [a, b] = battle.sides
  if (!a || !b) return
  const rows = [
    { side: a, other: b },
    { side: b, other: a },
  ].filter((r) => r.side.classroomId)
  // Same classroom on both sides never happens (validated), but never post twice.
  const seen = new Set<string>()
  try {
    for (const { side, other } of rows) {
      if (seen.has(side.classroomId!)) continue
      seen.add(side.classroomId!)
      const tz = battle.timeZones?.[side.teacherId]
      const when =
        battle.format === 'LIVE'
          ? `Live on ${formatWhen(battle.opensAt, tz)}, for ${Math.round((battle.closesAt.getTime() - battle.opensAt.getTime()) / 60_000)} minutes.`
          : `Play any time until ${formatWhen(battle.closesAt, tz)}.`
      await prisma.announcement.create({
        data: {
          classroomId: side.classroomId!,
          authorId: side.teacherId,
          title: `Class battle: your class vs ${other.label}`,
          content:
            `${battle.courseName}, ${battle.questionCount} questions. ${when} ` +
            `Everyone's best score counts, and so does how many of you play. ` +
            `Open it from Class battles or go to /battles/${battle.id}`,
        },
      })
    }
  } catch (err) {
    console.error('[battles] announcement failed (ignored):', err)
  }
}
