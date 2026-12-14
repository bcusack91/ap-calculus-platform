import { NextResponse } from 'next/server'
import { requireTeacher } from '@/lib/teacher-auth'
import { createDemoClass, deleteDemoClass, findDemoClass, teacherHasRealStudents } from '@/lib/demo-class/server'

/**
 * The teacher's "Demo class (sample data)" (Plan G1, src/lib/demo-class).
 *
 * GET    → { demo: { id, name, studentCount } | null, hasRealStudents }
 * POST   → create it (idempotent: returns the existing one)
 * DELETE → delete it and its sample students
 */

export async function GET() {
  try {
    const result = await requireTeacher()
    if ('error' in result && result.error) return result.error
    const teacherId = result.user!.id
    const [demo, hasRealStudents] = await Promise.all([findDemoClass(teacherId), teacherHasRealStudents(teacherId)])
    return NextResponse.json({ demo, hasRealStudents })
  } catch (error) {
    console.error('[GET /api/teacher/demo-class]', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function POST() {
  try {
    const result = await requireTeacher()
    if ('error' in result && result.error) return result.error
    const demo = await createDemoClass(result.user!.id)
    return NextResponse.json({ demo }, { status: 201 })
  } catch (error) {
    console.error('[POST /api/teacher/demo-class]', error)
    return NextResponse.json({ error: 'Could not create the demo class. Please try again.' }, { status: 500 })
  }
}

export async function DELETE() {
  try {
    const result = await requireTeacher()
    if ('error' in result && result.error) return result.error
    const { deleted } = await deleteDemoClass(result.user!.id)
    return NextResponse.json({ success: true, deleted })
  } catch (error) {
    console.error('[DELETE /api/teacher/demo-class]', error)
    return NextResponse.json({ error: 'Could not delete the demo class. Please try again.' }, { status: 500 })
  }
}
