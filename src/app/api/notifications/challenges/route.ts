import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { recentAnnouncementsFor } from '@/lib/student-announcements'
import { toPublicUser, PUBLIC_USER_SELECT } from '@/lib/display-name'

/**
 * GET /api/notifications/challenges
 * Lightweight notification feed derived from AsyncChallenge.
 * Returns:
 *   incoming  — challenges sent TO the current user that they haven't played yet
 *   completed — challenges the current user SENT that have just finished (recipient played)
 *   announcements — the student's class announcements from the last 14 days
 *                   (`unread` = posted after they last saw that class's)
 *
 * "Seen" state is tracked client-side via localStorage timestamp; the bell shows
 * a dot when any item's createdAt/completedAt is newer than the saved timestamp.
 */
export async function GET() {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }
    const userId = session.user.id

    const [incoming, completedSent, announcements, social] = await Promise.all([
      // Open challenges where the current user is the (designated) recipient and hasn't played
      prisma.asyncChallenge.findMany({
        where: {
          recipientId: userId,
          status: { in: ['WAITING_FOR_OPPONENT', 'RECIPIENT_PLAYING'] },
        },
        select: {
          id: true,
          topicSlug: true,
          status: true,
          createdAt: true,
          challenger: { select: PUBLIC_USER_SELECT },
        },
        orderBy: { createdAt: 'desc' },
        take: 20,
      }),
      // Challenges the current user sent that just finished — show win/loss
      prisma.asyncChallenge.findMany({
        where: { challengerId: userId, status: 'COMPLETED' },
        select: {
          id: true,
          topicSlug: true,
          status: true,
          createdAt: true,
          completedAt: true,
          challengerScore: true,
          recipientScore: true,
          questionCount: true,
          winnerId: true,
          challengerId: true,
          recipient: { select: PUBLIC_USER_SELECT },
        },
        orderBy: { completedAt: 'desc' },
        take: 20,
      }),
      // Never let announcements take the challenge feed down with them.
      recentAnnouncementsFor(userId).catch((err) => {
        console.error('[notifications] announcements failed (ignored):', err)
        return []
      }),
      // W11 (plan E7): a guest played your link, a friend passed your weekly
      // score, a season reward. Names in payloads are public names only.
      prisma.socialNotification
        .findMany({
          where: { userId, channel: 'inapp', createdAt: { gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) } },
          select: { id: true, kind: true, refId: true, payload: true, createdAt: true },
          orderBy: { createdAt: 'desc' },
          take: 20,
        })
        .catch((err) => {
          console.error('[notifications] social failed (ignored):', err)
          return []
        }),
    ])

    const incomingItems = incoming.map(c => ({
      kind: 'incoming' as const,
      id: c.id,
      topicSlug: c.topicSlug,
      createdAt: c.createdAt,
      timestamp: c.createdAt,
      from: toPublicUser(c.challenger),
    }))

    const completedItems = completedSent.map(c => {
      let outcome: 'win' | 'loss' | 'tie'
      if (c.winnerId === c.challengerId) outcome = 'win'
      else if (c.winnerId === null) outcome = 'tie'
      else outcome = 'loss'
      return {
        kind: 'completed' as const,
        id: c.id,
        topicSlug: c.topicSlug,
        createdAt: c.createdAt,
        completedAt: c.completedAt,
        timestamp: c.completedAt ?? c.createdAt,
        opponent: toPublicUser(c.recipient),
        myScore: c.challengerScore,
        opponentScore: c.recipientScore,
        questionCount: c.questionCount,
        outcome,
      }
    })

    const announcementItems = announcements.map(a => ({
      kind: 'announcement' as const,
      id: a.id,
      classroomId: a.classroomId,
      classroomName: a.classroomName,
      authorName: a.authorName,
      title: a.title,
      timestamp: a.createdAt,
      unread: a.unread,
    }))

    const socialItems = social.map(n => ({
      kind: 'social' as const,
      id: n.id,
      type: n.kind,
      refId: n.refId,
      payload: (n.payload ?? {}) as Record<string, unknown>,
      // guest-played rows are updated in place: use the latest play time.
      timestamp: typeof (n.payload as { at?: unknown } | null)?.at === 'string' ? String((n.payload as { at: string }).at) : n.createdAt.toISOString(),
    }))

    return NextResponse.json({
      incoming: incomingItems,
      completed: completedItems,
      announcements: announcementItems,
      social: socialItems,
      latestTimestamp:
        [
          ...incomingItems.map(i => new Date(i.timestamp).getTime()),
          ...completedItems.map(i => new Date(i.timestamp).getTime()),
          ...announcementItems.map(i => new Date(i.timestamp).getTime()),
          ...socialItems.map(i => new Date(i.timestamp).getTime()),
        ].sort((a, b) => b - a)[0] ?? 0,
    }, {
      headers: { 'Cache-Control': 'private, no-store' },
    })
  } catch (error) {
    console.error('[GET /api/notifications/challenges]', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
