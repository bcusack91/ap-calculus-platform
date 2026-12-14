import { NextRequest } from 'next/server'
import { prisma } from '@/lib/prisma'
import { proposeBattle } from '@/lib/battles/actions'
import { berror, bjson, limitMutation, readJsonBody, sessionUserId } from '@/lib/battles/http'
import { studentBattles, teacherBattles } from '@/lib/battles/list'
import { courseName } from '@/lib/battles/server'
import { notifyTeacherOfMessage } from '@/lib/battles/notify'
import { teacherNames } from '@/lib/battles/directory'

export const dynamic = 'force-dynamic'

/**
 * GET /api/battles : a teacher's battles (both kinds), or for a student the
 * battles open, upcoming or recently finished for their classes.
 * ?as=student lists a teacher's own student view (empty for most teachers).
 */
export async function GET(req: NextRequest) {
  const userId = await sessionUserId()
  if (!userId) return berror(401, 'Please sign in.')
  const user = await prisma.user.findUnique({ where: { id: userId }, select: { role: true } })
  const isTeacher = user?.role === 'TEACHER' || user?.role === 'ADMIN'
  if (isTeacher && req.nextUrl.searchParams.get('as') !== 'student') {
    return bjson({ role: 'teacher', battles: await teacherBattles(userId) })
  }
  return bjson({ role: 'student', battles: await studentBattles(userId) })
}

/** POST /api/battles : propose a battle (in a thread) or start one between your own classes. */
export async function POST(req: NextRequest) {
  const userId = await sessionUserId()
  if (!userId) return berror(401, 'Please sign in.')
  const limited = await limitMutation(userId)
  if (limited) return limited
  const body = await readJsonBody(req)
  const res = await proposeBattle(userId, body)
  if (!res.ok) return res.response
  const battle = res.value
  if (battle.threadId) {
    // A short note in the thread so the other teacher sees it (and is emailed).
    try {
      const m = await prisma.teacherMessage.create({
        data: {
          threadId: battle.threadId,
          senderId: userId,
          body: `I proposed a class battle: ${courseName(battle.courseSlug)}, ${battle.questionCount} questions. Open it below to accept, change or decline.`,
        },
      })
      const other = battle.sides.find((s) => s.teacherId !== userId)?.teacherId
      if (other) {
        const names = await teacherNames([userId])
        await notifyTeacherOfMessage({ threadId: battle.threadId, messageId: m.id, recipientId: other, senderName: names.get(userId) ?? 'A teacher' })
      }
    } catch (err) {
      console.error('[battles] proposal note failed (ignored):', err)
    }
  }
  return bjson({ battleId: battle.id, status: battle.status }, 201)
}
