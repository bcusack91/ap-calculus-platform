import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { REAL_USER } from '@/lib/ai-opponent'

/**
 * "You're ahead of N% of students" for the dashboard. Compares against real
 * students only (no bots, hidden or demo accounts), and uses counts instead of
 * loading every row: the percentile is (students strictly below you) / (all
 * students with any completed topic).
 */
const DONE = { status: { in: ['COMPLETED', 'MASTERED'] as ('COMPLETED' | 'MASTERED')[] } }

export async function GET() {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }
    const userId = session.user.id

    const [userCompleted, userStreak] = await Promise.all([
      prisma.topicProgress.count({ where: { userId, ...DONE } }),
      prisma.dailyStreak.findUnique({ where: { userId }, select: { currentStreak: true } }),
    ])

    // Per-user completed counts, counted in the database (one row per user is
    // aggregated, never shipped). Real students only.
    const [{ total, below }] = await prisma.$queryRaw<Array<{ total: bigint; below: bigint }>>`
      SELECT COUNT(*)::bigint AS total,
             COUNT(*) FILTER (WHERE c.n < ${userCompleted})::bigint AS below
      FROM (
        SELECT tp."userId", COUNT(*) AS n
        FROM "TopicProgress" tp
        JOIN "User" u ON u.id = tp."userId"
        WHERE tp.status IN ('COMPLETED', 'MASTERED')
          AND u."isBot" = false AND u."hideFromRankings" = false AND u."isDemo" = false
          AND (u.email IS NULL OR u.email NOT ILIKE '%@studyai.com')
        GROUP BY tp."userId"
      ) c
    `
    const totalUsers = Number(total)
    if (totalUsers === 0) {
      // Match the success-path shape so the client never computes
      // `100 - undefined` (= NaN) for the streak percentile in this empty window.
      return NextResponse.json({
        percentile: 100,
        totalUsers: 0,
        userCompleted: 0,
        streakPercentile: 100,
        currentStreak: 0,
      })
    }
    const percentile = Math.round((Number(below) / totalUsers) * 100)

    const currentStreak = userStreak?.currentStreak ?? 0
    const realStreak = { user: REAL_USER }
    const [streakTotal, streakAbove] = await Promise.all([
      prisma.dailyStreak.count({ where: realStreak }),
      prisma.dailyStreak.count({ where: { ...realStreak, currentStreak: { gt: currentStreak } } }),
    ])
    // Same reading as before: share of students whose streak is below yours.
    const streakPercentile = streakTotal > 0
      ? Math.round(((streakTotal - (streakAbove + 1)) / streakTotal) * 100)
      : 0

    return NextResponse.json({
      percentile: Math.max(1, percentile),
      totalUsers,
      userCompleted,
      streakPercentile: Math.max(1, streakPercentile),
      currentStreak,
    })
  } catch (error) {
    console.error('[progress-comparison] Error:', error)
    return NextResponse.json({ error: 'Internal error' }, { status: 500 })
  }
}
