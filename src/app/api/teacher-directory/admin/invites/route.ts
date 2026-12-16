import { NextRequest } from 'next/server'
import { Prisma } from '@prisma/client'
import { prisma } from '@/lib/prisma'
import { requireAdmin } from '@/lib/auth-guard'
import { PUBLIC_NAME_SELECT, teacherDisplayName } from '@/lib/display-name'
import { berror, bjson, readJsonBody } from '@/lib/battles/http'
import { generateInviteCode } from '@/lib/battles/logic'

export const dynamic = 'force-dynamic'

/** GET /api/teacher-directory/admin/invites : every invite code (ADMIN). */
export async function GET() {
  const admin = await requireAdmin()
  if ('error' in admin && admin.error) return admin.error
  const invites = await prisma.teacherBattleInvite.findMany({
    orderBy: { createdAt: 'desc' },
    take: 500,
    include: { usedBy: { select: { id: true, email: true, ...PUBLIC_NAME_SELECT } } },
  })
  return bjson({
    invites: invites.map((i) => ({
      id: i.id,
      code: i.code,
      email: i.email,
      note: i.note,
      createdAt: i.createdAt.toISOString(),
      usedAt: i.usedAt?.toISOString() ?? null,
      revokedAt: i.revokedAt?.toISOString() ?? null,
      usedBy: i.usedBy ? { id: i.usedBy.id, email: i.usedBy.email, name: teacherDisplayName(i.usedBy, 'Teacher'), role: i.usedBy.role } : null,
    })),
  })
}

/** POST { email?, note?, count? } : issue 1-20 codes (ADMIN). */
export async function POST(req: NextRequest) {
  const admin = await requireAdmin()
  if ('error' in admin && admin.error) return admin.error
  const body = await readJsonBody(req)
  const email = typeof body.email === 'string' && body.email.trim() ? body.email.trim().toLowerCase().slice(0, 200) : null
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return berror(400, 'That email address does not look right.')
  const note = typeof body.note === 'string' && body.note.trim() ? body.note.trim().slice(0, 200) : null
  const count = email ? 1 : Math.max(1, Math.min(20, Number(body.count) || 1))
  const created: string[] = []
  for (let i = 0; i < count; i++) {
    for (let attempt = 0; attempt < 5; attempt++) {
      try {
        const inv = await prisma.teacherBattleInvite.create({
          data: { code: generateInviteCode(), email, note, createdById: admin.user!.id },
          select: { code: true },
        })
        created.push(inv.code)
        break
      } catch (err) {
        if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === 'P2002') continue
        throw err
      }
    }
  }
  return bjson({ codes: created }, 201)
}

/** PATCH { id, revoked: boolean } : revoke or restore an invite (and with it directory access). */
export async function PATCH(req: NextRequest) {
  const admin = await requireAdmin()
  if ('error' in admin && admin.error) return admin.error
  const body = await readJsonBody(req)
  if (typeof body.id !== 'string') return berror(400, 'Missing invite id.')
  const invite = await prisma.teacherBattleInvite.update({
    where: { id: body.id },
    data: { revokedAt: body.revoked === false ? null : new Date() },
    select: { id: true, usedById: true, revokedAt: true },
  }).catch(() => null)
  if (!invite) return berror(404, 'Invite not found.')
  // A revoked teacher drops out of the directory too.
  if (invite.revokedAt && invite.usedById) {
    await prisma.teacherDirectoryListing.updateMany({ where: { teacherId: invite.usedById }, data: { visible: false } })
  }
  return bjson({ ok: true, revokedAt: invite.revokedAt?.toISOString() ?? null })
}
