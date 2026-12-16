/**
 * Social notifications, server side (plan E7). See core.ts for the rules.
 *
 * Every entry point is fire-and-forget safe: it never throws, so a challenge
 * submission can call it without risking the result it just saved.
 */
import { Prisma } from '@prisma/client'
import { prisma } from '@/lib/prisma'
import { sendEmail } from '@/lib/email-provider'
import { getPublicAppUrl } from '@/lib/public-url'
import { makeUnsubscribeToken } from '@/lib/unsubscribe-token'
import { studentPublicName, PUBLIC_NAME_SELECT } from '@/lib/display-name'
import { challengeSubjectLabel } from '@/lib/guest-challenge/topic-label-server'
import { recipientOutcome } from '@/lib/guest-challenge/core'
import { weekStartUTC } from '@/lib/rating/leagues'
import {
  emailBlockReason,
  challengeReceivedCopy,
  challengeCompletedCopy,
  friendPassedCopy,
  friendPassedNudges,
  addFriendPair,
  isoWeekKey,
  FRIEND_WINDOW_DAYS,
  type EmailCopy,
  type SocialKind,
} from './core'

const FROM_ADDRESS = process.env.SMTP_FROM || 'Study Mondo <noreply@studymondo.com>'
const MAILING_ADDRESS = 'Study Mondo · 4713 Cardinal Avenue, Beltsville, MD 20705'

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)

function renderEmail(copy: EmailCopy, to: string): { html: string; text: string } {
  const app = getPublicAppUrl()
  const url = `${app}${copy.path}`
  const token = makeUnsubscribeToken(to)
  const unsub = token ? `${app}/api/unsubscribe?token=${encodeURIComponent(token)}` : null
  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 480px; margin: 0 auto; padding: 32px 24px; background-color: #ffffff;">
      <div style="text-align: center; margin-bottom: 24px;">
        <a href="${app}" style="text-decoration: none; font-size: 22px; font-weight: 700; color: #7c3aed;">Study Mondo</a>
      </div>
      <h1 style="font-size: 22px; font-weight: 700; margin-bottom: 12px; color: #111827;">${esc(copy.heading)}</h1>
      <p style="color: #4b5563; font-size: 16px; line-height: 1.5; margin-bottom: 24px;">${esc(copy.body)}</p>
      <a href="${url}" style="display: inline-block; background-color: #7c3aed; color: #ffffff; font-weight: 600; font-size: 16px; padding: 12px 28px; border-radius: 8px; text-decoration: none;">${esc(copy.cta)}</a>
      <div style="margin-top: 40px; padding-top: 20px; border-top: 1px solid #e5e7eb; text-align: center;">
        <p style="color: #9ca3af; font-size: 12px; margin: 0;">
          <a href="${app}/settings" style="color: #9ca3af;">Email preferences</a> ·
          ${unsub ? `<a href="${unsub}" style="color: #9ca3af;">Unsubscribe</a> · ` : ''}
          <a href="${app}" style="color: #9ca3af;">Study Mondo</a>
        </p>
        <p style="color: #9ca3af; font-size: 12px; margin: 8px 0 0;">${MAILING_ADDRESS}</p>
      </div>
    </div>`
  const text = `${copy.heading}\n\n${copy.body}\n\n${copy.cta}: ${url}\n\nUnsubscribe: ${unsub ?? `${app}/settings`}\n${MAILING_ADDRESS}`
  return { html, text }
}

/** Store an in-app notification once per (user, kind, ref). */
export async function recordInApp(userId: string, kind: SocialKind, refId: string, payload: Record<string, unknown>): Promise<void> {
  try {
    await prisma.socialNotification.upsert({
      where: { userId_kind_refId_channel: { userId, kind, refId, channel: 'inapp' } },
      create: { userId, kind, refId, channel: 'inapp', payload: payload as Prisma.InputJsonValue },
      update: { payload: payload as Prisma.InputJsonValue },
    })
  } catch (err) {
    console.error('[social-notify] in-app write failed (ignored):', err)
  }
}

/**
 * Send one social email when the rules allow it. The send is logged as a
 * SocialNotification(channel 'email') row FIRST, so a (kind, ref) pair is
 * emailed at most once even if two requests race.
 */
export async function sendSocialEmail(userId: string, kind: SocialKind, refId: string, copy: EmailCopy): Promise<'sent' | string> {
  try {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { email: true, birthYear: true, isDemo: true, isBot: true },
    })
    if (!user) return 'no-user'
    const [optOut, sentInLastDay] = await Promise.all([
      user.email
        ? prisma.emailSubscriber.findFirst({ where: { email: { equals: user.email, mode: 'insensitive' }, unsubscribed: true }, select: { id: true } })
        : null,
      prisma.socialNotification.count({
        where: { userId, channel: 'email', createdAt: { gte: new Date(Date.now() - 24 * 60 * 60 * 1000) } },
      }),
    ])
    const blocked = emailBlockReason({ ...user, unsubscribed: !!optOut }, sentInLastDay)
    if (blocked) return blocked
    if (!process.env.RESEND_API_KEY) return 'no-provider'

    try {
      await prisma.socialNotification.create({ data: { userId, kind, refId, channel: 'email' } })
    } catch (err) {
      if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === 'P2002') return 'duplicate'
      throw err
    }
    const { html, text } = renderEmail(copy, user.email!)
    await sendEmail({ from: FROM_ADDRESS, to: user.email!, subject: copy.subject, html, text })
    return 'sent'
  } catch (err) {
    console.error('[social-notify] email failed (ignored):', err)
    return 'error'
  }
}

/**
 * The challenger finished their round of a challenge reserved for one player
 * (a rematch): tell that player. The bell already lists it (derived from
 * AsyncChallenge); this adds the email.
 */
export async function notifyChallengeReceived(challengeId: string): Promise<void> {
  try {
    const c = await prisma.asyncChallenge.findUnique({
      where: { id: challengeId },
      select: { id: true, topicSlug: true, recipientId: true, status: true, challenger: { select: PUBLIC_NAME_SELECT } },
    })
    if (!c?.recipientId || c.status !== 'WAITING_FOR_OPPONENT') return
    const fromName = studentPublicName(c.challenger, 'A friend')
    const subject = await challengeSubjectLabel(c.topicSlug)
    await sendSocialEmail(c.recipientId, 'challenge-received', c.id, challengeReceivedCopy(fromName, subject, c.id))
  } catch (err) {
    console.error('[social-notify] challenge-received failed (ignored):', err)
  }
}

/** Someone finished the challenger's challenge: email the challenger (the bell derives it). */
export async function notifyChallengeCompleted(challengeId: string): Promise<void> {
  try {
    const c = await prisma.asyncChallenge.findUnique({
      where: { id: challengeId },
      select: {
        id: true,
        topicSlug: true,
        status: true,
        challengerId: true,
        challengerScore: true,
        challengerTime: true,
        recipientScore: true,
        recipientTime: true,
        recipient: { select: PUBLIC_NAME_SELECT },
      },
    })
    if (!c || c.status !== 'COMPLETED' || c.recipientScore == null) return
    const opponentName = studentPublicName(c.recipient, 'Your opponent')
    const subject = await challengeSubjectLabel(c.topicSlug)
    // From the challenger's side: invert the recipient's outcome.
    const rOutcome = recipientOutcome(
      { score: c.recipientScore, timeMs: c.recipientTime },
      { score: c.challengerScore, timeMs: c.challengerTime },
    )
    const outcome = rOutcome === 'win' ? 'loss' : rOutcome === 'loss' ? 'win' : 'tie'
    await sendSocialEmail(
      c.challengerId,
      'challenge-completed',
      c.id,
      challengeCompletedCopy(opponentName, subject, c.id, outcome, c.challengerScore, c.recipientScore),
    )
  } catch (err) {
    console.error('[social-notify] challenge-completed failed (ignored):', err)
  }
}

/**
 * A guest played the challenger's link. In-app only (one row per challenge,
 * updated with the latest guest count): guests are anonymous, so there is
 * nobody to rematch until they sign up.
 */
export async function notifyGuestPlayed(challengeId: string, challengerId: string, guestScore: number, total: number): Promise<void> {
  try {
    const plays = await prisma.guestChallengePlay.count({ where: { challengeId, finishedAt: { not: null } } })
    await recordInApp(challengerId, 'guest-played', challengeId, { guestScore, total, plays, at: new Date().toISOString() })
  } catch (err) {
    console.error('[social-notify] guest-played failed (ignored):', err)
  }
}

/**
 * Weekly nudge (cron): "a friend passed your score this week". Friends are
 * players you finished an async challenge with in the last 120 days, plus
 * your squad mates. Weekly score = league points this week (W2's weekly
 * leagues), summed over ladders. In-app for everyone; email when allowed
 * (never under-13). One nudge per user per ISO week.
 */
export async function runFriendNudges(now: Date = new Date()): Promise<{ candidates: number; inApp: number; emailed: number }> {
  const weekStart = weekStartUTC(now)
  const week = isoWeekKey(now)
  const since = new Date(now.getTime() - FRIEND_WINDOW_DAYS * 24 * 60 * 60 * 1000)

  const memberRows = await prisma.weeklyLeagueMember.groupBy({
    by: ['userId'],
    where: { weekStart },
    _sum: { points: true },
  })
  const scores = new Map<string, number>()
  for (const r of memberRows) scores.set(r.userId, r._sum.points ?? 0)
  if (scores.size === 0) return { candidates: 0, inApp: 0, emailed: 0 }

  const friends = new Map<string, Set<string>>()
  const pairs = await prisma.asyncChallenge.findMany({
    where: { status: 'COMPLETED', completedAt: { gte: since }, recipientId: { not: null } },
    select: { challengerId: true, recipientId: true },
  })
  for (const p of pairs) addFriendPair(friends, p.challengerId, p.recipientId!)
  const squadRows = await prisma.squadMember.findMany({
    where: { squad: { archived: false }, userId: { in: [...scores.keys()] } },
    select: { squadId: true },
  })
  const squadIds = [...new Set(squadRows.map((r) => r.squadId))]
  if (squadIds.length > 0) {
    const members = await prisma.squadMember.findMany({ where: { squadId: { in: squadIds } }, select: { squadId: true, userId: true } })
    const bySquad = new Map<string, string[]>()
    for (const m of members) bySquad.set(m.squadId, [...(bySquad.get(m.squadId) ?? []), m.userId])
    for (const ids of bySquad.values()) for (const a of ids) for (const b of ids) if (a < b) addFriendPair(friends, a, b)
  }

  const nudges = friendPassedNudges(scores, friends)
  if (nudges.length === 0) return { candidates: 0, inApp: 0, emailed: 0 }

  const friendUsers = await prisma.user.findMany({
    where: { id: { in: [...new Set(nudges.map((n) => n.friendId))] } },
    select: { id: true, ...PUBLIC_NAME_SELECT, hideFromRankings: true, isDemo: true },
  })
  const friendById = new Map(friendUsers.map((u) => [u.id, u]))

  let inApp = 0
  let emailed = 0
  for (const n of nudges) {
    const friend = friendById.get(n.friendId)
    // A student who hid from rankings is never named in a score comparison.
    if (!friend || friend.isBot || friend.isDemo || friend.hideFromRankings) continue
    const friendName = studentPublicName(friend, 'A friend')
    const already = await prisma.socialNotification.findUnique({
      where: { userId_kind_refId_channel: { userId: n.userId, kind: 'friend-passed', refId: week, channel: 'inapp' } },
      select: { id: true },
    })
    if (already) continue
    await recordInApp(n.userId, 'friend-passed', week, { friendName, mine: n.mine, theirs: n.theirs })
    inApp++
    const r = await sendSocialEmail(n.userId, 'friend-passed', week, friendPassedCopy(friendName, n.mine, n.theirs))
    if (r === 'sent') emailed++
  }
  return { candidates: nudges.length, inApp, emailed }
}
