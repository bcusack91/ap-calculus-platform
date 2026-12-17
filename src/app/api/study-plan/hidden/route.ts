import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { CLASS_PLAN_COURSES } from '@/lib/class-plan-config'

const body = z.object({
  courseKey: z.string().refine((k) => CLASS_PLAN_COURSES.some((c) => c.key === k)),
  hidden: z.boolean(),
})

/**
 * POST /api/study-plan/hidden { courseKey, hidden }: take a course off the
 * signed-in student's dashboard, or put it back (src/lib/hidden-plans.ts).
 */
export async function POST(req: NextRequest) {
  const session = await auth()
  const userId = session?.user?.id
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const parsed = body.safeParse(await req.json().catch(() => null))
  if (!parsed.success) return NextResponse.json({ error: 'Unknown course.' }, { status: 400 })
  const { courseKey, hidden } = parsed.data
  try {
    if (hidden) {
      const hiddenAt = new Date()
      await prisma.hiddenStudyPlan.upsert({
        where: { userId_courseKey: { userId, courseKey } },
        create: { userId, courseKey, hiddenAt },
        update: { hiddenAt },
      })
    } else {
      await prisma.hiddenStudyPlan.deleteMany({ where: { userId, courseKey } })
    }
    return NextResponse.json({ courseKey, hidden })
  } catch (error) {
    console.error('[study-plan hidden] failed:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
