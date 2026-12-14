import { NextRequest } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireDirectoryAccess } from '@/lib/battles/access'
import { knownBattleCourse, myListing } from '@/lib/battles/directory'
import { berror, bjson, limitMutation, readJsonBody, sessionUserId } from '@/lib/battles/http'
import { parseListing } from '@/lib/battles/logic'

export const dynamic = 'force-dynamic'

/** GET /api/teacher-directory/listing : the teacher's own listing (or null). */
export async function GET() {
  const access = await requireDirectoryAccess(await sessionUserId())
  if (!access.ok) return access.response
  return bjson({ listing: await myListing(access.user.id) })
}

/** PUT /api/teacher-directory/listing : create or update the teacher's listing. */
export async function PUT(req: NextRequest) {
  const access = await requireDirectoryAccess(await sessionUserId())
  if (!access.ok) return access.response
  const limited = await limitMutation(access.user.id)
  if (limited) return limited
  const parsed = parseListing(await readJsonBody(req), knownBattleCourse)
  if (!parsed.ok) return berror(400, parsed.reason, 'BAD_LISTING')
  await prisma.teacherDirectoryListing.upsert({
    where: { teacherId: access.user.id },
    create: { teacherId: access.user.id, ...parsed.value },
    update: parsed.value,
  })
  return bjson({ listing: await myListing(access.user.id) })
}

/** DELETE /api/teacher-directory/listing : remove the listing (threads stay). */
export async function DELETE() {
  const access = await requireDirectoryAccess(await sessionUserId())
  if (!access.ok) return access.response
  await prisma.teacherDirectoryListing.deleteMany({ where: { teacherId: access.user.id } })
  return bjson({ listing: null })
}
