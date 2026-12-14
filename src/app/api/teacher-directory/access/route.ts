import { NextRequest } from 'next/server'
import { prisma } from '@/lib/prisma'
import { directoryStatus, requireTeacherUser } from '@/lib/battles/access'
import { myListing } from '@/lib/battles/directory'
import { berror, bjson, limitMutation, readJsonBody, sessionUserId } from '@/lib/battles/http'
import { normalizeInviteCode } from '@/lib/battles/logic'

export const dynamic = 'force-dynamic'

/** GET /api/teacher-directory/access : the teacher's directory status and own listing. */
export async function GET() {
  const base = await requireTeacherUser(await sessionUserId())
  if (!base.ok) return base.response
  const status = await directoryStatus(base.user)
  const listing = status === 'admin' || status === 'invited' ? await myListing(base.user.id) : null
  return bjson({ status, listing })
}

/** POST /api/teacher-directory/access { code } : redeem an invite code. */
export async function POST(req: NextRequest) {
  const base = await requireTeacherUser(await sessionUserId())
  if (!base.ok) return base.response
  const limited = await limitMutation(base.user.id)
  if (limited) return limited
  const current = await directoryStatus(base.user)
  if (current === 'admin' || current === 'invited') return bjson({ status: current })
  if (current === 'revoked') return berror(403, 'Your access to the teacher directory was turned off. Contact support if this is a mistake.', 'ACCESS_REVOKED')

  const body = await readJsonBody(req)
  const code = normalizeInviteCode(body.code)
  if (!code) return berror(400, 'That code does not look right. Codes look like BTL-ABCD-2345.', 'BAD_CODE')
  const invite = await prisma.teacherBattleInvite.findUnique({ where: { code } })
  if (!invite || invite.revokedAt || (invite.usedById && invite.usedById !== base.user.id)) {
    return berror(400, 'That code is not valid or was already used.', 'BAD_CODE')
  }
  if (invite.email && invite.email.toLowerCase() !== (base.user.email ?? '').toLowerCase()) {
    return berror(400, 'That code was issued for a different email address.', 'BAD_CODE')
  }
  const res = await prisma.teacherBattleInvite.updateMany({
    where: { id: invite.id, usedById: null, revokedAt: null },
    data: { usedById: base.user.id, usedAt: new Date() },
  })
  if (res.count !== 1) return berror(400, 'That code is not valid or was already used.', 'BAD_CODE')
  return bjson({ status: 'invited' })
}
