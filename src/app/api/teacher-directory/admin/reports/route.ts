import { NextRequest } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireAdmin } from '@/lib/auth-guard'
import { PUBLIC_NAME_SELECT, teacherDisplayName } from '@/lib/display-name'
import { berror, bjson, readJsonBody } from '@/lib/battles/http'

export const dynamic = 'force-dynamic'

/**
 * GET /api/teacher-directory/admin/reports?status=OPEN : teacher reports with
 * the reported thread's recent messages for context (ADMIN only).
 */
export async function GET(req: NextRequest) {
  const admin = await requireAdmin()
  if ('error' in admin && admin.error) return admin.error
  const statusParam = req.nextUrl.searchParams.get('status')
  const status = statusParam === 'REVIEWED' || statusParam === 'ACTIONED' || statusParam === 'OPEN' ? statusParam : undefined
  const reports = await prisma.teacherReport.findMany({
    where: status ? { status } : {},
    orderBy: { createdAt: 'desc' },
    take: 200,
  })
  const userIds = [...new Set(reports.flatMap((r) => [r.reporterId, r.reportedId]))]
  const threadIds = [...new Set(reports.map((r) => r.threadId).filter((t): t is string => !!t))]
  const [users, messages, invites] = await Promise.all([
    prisma.user.findMany({ where: { id: { in: userIds } }, select: { id: true, email: true, ...PUBLIC_NAME_SELECT } }),
    prisma.teacherMessage.findMany({
      where: { threadId: { in: threadIds } },
      orderBy: { createdAt: 'desc' },
      take: 1000,
      select: { id: true, threadId: true, senderId: true, body: true, createdAt: true },
    }),
    prisma.teacherBattleInvite.findMany({ where: { usedById: { in: userIds } }, select: { id: true, usedById: true, revokedAt: true } }),
  ])
  const userBy = new Map(users.map((u) => [u.id, { id: u.id, email: u.email, name: teacherDisplayName(u, 'Teacher') }]))
  const inviteBy = new Map(invites.map((i) => [i.usedById!, i]))
  return bjson({
    reports: reports.map((r) => ({
      id: r.id,
      reason: r.reason,
      note: r.note,
      status: r.status,
      adminNote: r.adminNote,
      createdAt: r.createdAt.toISOString(),
      reviewedAt: r.reviewedAt?.toISOString() ?? null,
      messageId: r.messageId,
      reporter: userBy.get(r.reporterId) ?? { id: r.reporterId, email: null, name: 'Deleted account' },
      reported: userBy.get(r.reportedId) ?? { id: r.reportedId, email: null, name: 'Deleted account' },
      reportedInvite: inviteBy.get(r.reportedId)
        ? { id: inviteBy.get(r.reportedId)!.id, revoked: !!inviteBy.get(r.reportedId)!.revokedAt }
        : null,
      messages: messages
        .filter((m) => m.threadId === r.threadId)
        .slice(0, 30)
        .reverse()
        .map((m) => ({ id: m.id, senderId: m.senderId, body: m.body, createdAt: m.createdAt.toISOString() })),
    })),
  })
}

/** PATCH { id, status, adminNote? } : mark a report reviewed or actioned. */
export async function PATCH(req: NextRequest) {
  const admin = await requireAdmin()
  if ('error' in admin && admin.error) return admin.error
  const body = await readJsonBody(req)
  if (typeof body.id !== 'string') return berror(400, 'Missing report id.')
  const status = body.status === 'REVIEWED' || body.status === 'ACTIONED' || body.status === 'OPEN' ? body.status : null
  if (!status) return berror(400, 'Pick a status.')
  const adminNote = typeof body.adminNote === 'string' ? body.adminNote.trim().slice(0, 1000) || null : undefined
  const updated = await prisma.teacherReport.update({
    where: { id: body.id },
    data: { status, reviewedById: admin.user!.id, reviewedAt: new Date(), ...(adminNote !== undefined ? { adminNote } : {}) },
    select: { id: true, status: true },
  }).catch(() => null)
  if (!updated) return berror(404, 'Report not found.')
  return bjson({ ok: true, status: updated.status })
}
