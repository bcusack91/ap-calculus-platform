/**
 * Seed the SAT Core Skills track: eight domain categories under sat-prep
 * (prisma/sat-track-categories.ts, owner 2026-12-14) plus the 26
 * `<base>-core-skills` topics, with plain-language summaries as textContent
 * (assembled by scripts/build-sat-core-skills.ts into
 * prisma/sat-core-skills-track-data.json). Idempotent upserts; textContent is
 * only set on create, never clobbered on update.
 *   npx tsx prisma/add-sat-core-skills-track.ts   (NODE_ENV=production for prod)
 */
import '../src/lib/load-env'
import { PrismaClient } from '@prisma/client'
import { placeSatTrackTopics, upsertSatTrackCategories } from './seed-sat-track'
import trackData from './sat-core-skills-track-data.json'

const prisma = new PrismaClient()

async function main() {
  const course = await prisma.course.findUnique({ where: { slug: 'sat-prep' }, select: { id: true } })
  if (!course) throw new Error('sat-prep course not found — seed courses first')

  const categoryIds = await upsertSatTrackCategories(prisma, course.id, 'core-skills')
  const topics = trackData as { slug: string; title: string; summary: string }[]
  const placement = placeSatTrackTopics('core-skills', topics.map((t) => t.slug))

  let created = 0, updated = 0
  for (const topic of topics) {
    const { categorySlug, order } = placement.get(topic.slug)!
    const categoryId = categoryIds.get(categorySlug)!
    const existing = await prisma.topic.findUnique({ where: { slug: topic.slug }, select: { id: true } })
    await prisma.topic.upsert({
      where: { slug: topic.slug },
      update: {
        title: topic.title,
        order,
        categoryId,
      },
      create: {
        slug: topic.slug,
        title: topic.title,
        description: 'The core idea, one worked example, and short practice.',
        order,
        categoryId,
        isPremium: false,
        textContent: topic.summary,
      },
    })
    if (existing) updated++
    else created++
  }
  console.log(`SAT Core Skills track: 8 domain categories ready, topics created ${created}, updated ${updated}`)
  await prisma.$disconnect()
}

main().catch((e) => { console.error(e); process.exit(1) })
