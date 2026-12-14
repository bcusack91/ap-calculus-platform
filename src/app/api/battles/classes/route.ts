import { requireTeacherUser } from '@/lib/battles/access'
import { bjson, sessionUserId } from '@/lib/battles/http'
import { teacherClassOptions } from '@/lib/battles/server'

export const dynamic = 'force-dynamic'

/** GET /api/battles/classes : the teacher's own classes for the battle builder (counts only). */
export async function GET() {
  const base = await requireTeacherUser(await sessionUserId())
  if (!base.ok) return base.response
  return bjson({ classes: await teacherClassOptions(base.user.id) })
}
