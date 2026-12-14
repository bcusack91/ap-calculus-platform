import { NextRequest } from 'next/server'
import { requireDirectoryAccess } from '@/lib/battles/access'
import { browseListings } from '@/lib/battles/directory'
import { bjson, sessionUserId } from '@/lib/battles/http'

export const dynamic = 'force-dynamic'

/**
 * GET /api/teacher-directory?course=&level=&state=&timeZone=&classSizeBand=
 * Invite-only (owner decision 8): an invited TEACHER or an ADMIN.
 */
export async function GET(req: NextRequest) {
  const access = await requireDirectoryAccess(await sessionUserId())
  if (!access.ok) return access.response
  const p = req.nextUrl.searchParams
  const listings = await browseListings(access.user.id, {
    course: p.get('course'),
    level: p.get('level'),
    state: p.get('state'),
    timeZone: p.get('timeZone'),
    classSizeBand: p.get('classSizeBand'),
  })
  return bjson({ listings })
}
