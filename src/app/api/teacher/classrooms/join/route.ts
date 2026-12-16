import { NextRequest, NextResponse } from 'next/server'
import { syncStudentDecks } from '@/lib/flashcard-deck-sync'
import { catchUpClassVocab } from '@/lib/vocab-release'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

/**
 * A student who joins late ends up with the same deck as the class: cards they
 * earned before on what it teaches, then every vocabulary word it has been given.
 */
async function updateDecks(classroomId: string, userId: string) {
  await syncStudentDecks(userId).catch((e) => console.error('deck sync failed (non-fatal):', e))
  await catchUpClassVocab(classroomId, [userId], { arriving: true }).catch((e) => console.error('vocabulary catch-up failed (non-fatal):', e))
}

/**
 * POST /api/teacher/classrooms/join — student joins a classroom by code
 * Body: { joinCode: "ABC123" }
 */
export async function POST(req: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

  const { joinCode } = await req.json()

  if (!joinCode || typeof joinCode !== 'string') {
    return NextResponse.json({ error: 'Join code is required' }, { status: 400 })
  }

  const classroom = await prisma.classroom.findUnique({
    where: { joinCode: joinCode.toUpperCase().trim() },
    include: { teacher: { select: { name: true } } },
  })

  // A demo class (sample data) is never joinable: its roster is sample
  // students only, and deleting it removes them.
  if (!classroom || !classroom.isActive || classroom.isDemo) {
    return NextResponse.json({ error: 'Invalid or inactive class code' }, { status: 404 })
  }

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
  })

  if (!user) {
    return NextResponse.json({ error: 'User not found' }, { status: 404 })
  }

  // Check if already a member
  const existing = await prisma.classroomMember.findUnique({
    where: { classroomId_userId: { classroomId: classroom.id, userId: user.id } },
  })

  if (existing) {
    if (existing.isActive) {
      return NextResponse.json({ error: 'Already a member of this class' }, { status: 409 })
    }
    // Re-activate
    await prisma.classroomMember.update({
      where: { id: existing.id },
      data: { isActive: true },
    })
    // Rejoining a class re-enters its study mode unless the student has
    // explicitly chosen another non-personal mode.
    await prisma.user.updateMany({
      where: { id: user.id, studyContext: 'personal' },
      data: { studyContext: `class:${classroom.id}` },
    })
    await updateDecks(classroom.id, user.id)
    return NextResponse.json({
      success: true,
      classroom: { name: classroom.name, teacher: classroom.teacher?.name },
    })
  }

  await prisma.classroomMember.create({
    data: {
      classroomId: classroom.id,
      userId: user.id,
    },
  })

  // Joining a class makes it the active flashcard study mode by default, so
  // lesson unlocks and reviews land in the class deck without any setup —
  // unless the student already chose a non-personal mode deliberately.
  await prisma.user.updateMany({
    where: { id: user.id, studyContext: 'personal' },
    data: { studyContext: `class:${classroom.id}` },
  })
  await updateDecks(classroom.id, user.id)

  return NextResponse.json({
    success: true,
    classroom: { name: classroom.name, teacher: classroom.teacher?.name },
  })
  } catch (error) {
    console.error('[POST /api/teacher/classrooms/join]', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
