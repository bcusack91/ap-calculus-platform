/**
 * One-time move (owner, 2026-12-11): every video lesson and clip on the
 * instructor "brendan-cusack" moves to the instructor "brendan" (display name
 * "Brendan C", linked to the owner's account), and the old row is deleted, so
 * no web address carries the owner's full name.
 *
 * Run AFTER the deploy that ships public/instructors/brendan.png and the
 * /video/brendan-cusack → /video/brendan redirect:
 *   NODE_ENV=production npx tsx scripts/video-lessons/merge-instructor-brendan.ts          (dry run)
 *   NODE_ENV=production APPLY=1 npx tsx scripts/video-lessons/merge-instructor-brendan.ts
 */
import { config } from 'dotenv'
config({ path: '.env', override: true })
import { prisma } from '../../src/lib/prisma'

const FROM = 'brendan-cusack'
const TO = 'brendan'
const PHOTO = '/instructors/brendan.png'

async function main() {
  const apply = process.env.APPLY === '1'
  const from = await prisma.instructor.findUnique({ where: { slug: FROM }, select: { id: true, courses: true, photoUrl: true } })
  const to = await prisma.instructor.findUnique({ where: { slug: TO }, select: { id: true, courses: true, photoUrl: true, name: true } })
  if (!to) throw new Error(`No instructor "${TO}"`)
  if (!from) {
    console.log(`Nothing to do: no instructor "${FROM}".`)
    return
  }
  const [lessons, clips, choices, clash] = await Promise.all([
    prisma.videoLesson.count({ where: { instructorId: from.id } }),
    prisma.videoClip.count({ where: { instructorId: from.id } }),
    prisma.userInstructorChoice.count({ where: { instructorId: from.id } }),
    // A topic can hold one lesson per instructor.
    prisma.videoLesson.findMany({
      where: { instructorId: to.id, topicSlug: { in: (await prisma.videoLesson.findMany({ where: { instructorId: from.id }, select: { topicSlug: true } })).map((l) => l.topicSlug) } },
      select: { topicSlug: true },
    }),
  ])
  const courses = [...new Set([...to.courses, ...from.courses])]
  console.log(`Move ${lessons} lessons, ${clips} clips, ${choices} saved choices: "${FROM}" → "${TO}" (${to.name}); photo ${PHOTO}; courses ${to.courses.length} → ${courses.length}`)
  if (clash.length) throw new Error(`"${TO}" already has lessons on: ${clash.map((c) => c.topicSlug).join(', ')}`)
  if (!apply) {
    console.log('Dry run: nothing written. Set APPLY=1 to write.')
    return
  }
  await prisma.$transaction(async (tx) => {
    await tx.videoLesson.updateMany({ where: { instructorId: from.id }, data: { instructorId: to.id } })
    await tx.videoClip.updateMany({ where: { instructorId: from.id }, data: { instructorId: to.id } })
    // A student who saved the old row for a course keeps that choice (one per course).
    const saved = await tx.userInstructorChoice.findMany({ where: { instructorId: from.id }, select: { id: true, userId: true, courseSlug: true } })
    for (const c of saved) {
      const has = await tx.userInstructorChoice.findFirst({ where: { userId: c.userId, courseSlug: c.courseSlug, instructorId: to.id } })
      if (has) await tx.userInstructorChoice.delete({ where: { id: c.id } })
      else await tx.userInstructorChoice.update({ where: { id: c.id }, data: { instructorId: to.id } })
    }
    await tx.instructor.update({ where: { id: to.id }, data: { courses, photoUrl: to.photoUrl ?? PHOTO } })
    await tx.instructor.delete({ where: { id: from.id } })
  })
  const left = await prisma.instructor.findUnique({ where: { slug: FROM } })
  const now = await prisma.videoLesson.count({ where: { instructorId: to.id } })
  console.log(`Done. "${FROM}" ${left ? 'STILL EXISTS' : 'deleted'}; "${TO}" now has ${now} lessons.`)
}
main().finally(() => prisma.$disconnect())
