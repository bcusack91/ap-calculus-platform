/**
 * Seed the SAT 700-800 advanced track: eight domain categories under sat-prep
 * (prisma/sat-track-categories.ts, owner 2026-12-14) plus the 26 `<base>-advanced` topics, with real study summaries as textContent
 * (assembled from the authored lessons by scripts/build-sat-advanced.ts into
 * prisma/sat-advanced-track-data.json). Idempotent upserts; textContent is
 * only set on create, never clobbered on update.
 *   npx tsx prisma/add-sat-advanced-track.ts   (NODE_ENV=production for prod)
 */
import '../src/lib/load-env'
import { PrismaClient } from '@prisma/client'
import { placeSatTrackTopics, upsertSatTrackCategories } from './seed-sat-track'
import trackData from './sat-advanced-track-data.json'

const prisma = new PrismaClient()

async function main() {
  const course = await prisma.course.findUnique({ where: { slug: 'sat-prep' }, select: { id: true } })
  if (!course) throw new Error('sat-prep course not found — seed courses first')

  const categoryIds = await upsertSatTrackCategories(prisma, course.id, 'advanced')
  const topics = trackData as { slug: string; title: string; summary: string }[]
  const placement = placeSatTrackTopics('advanced', topics.map((t) => t.slug))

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
        description: `700-800 level patterns, traps, and speed techniques.`,
        order,
        categoryId,
        isPremium: false,
        textContent: topic.summary,
      },
    })
    if (existing) updated++
    else created++
  }
  console.log(`SAT 700-800 track: 8 domain categories ready, topics created ${created}, updated ${updated}`)
  await prisma.$disconnect()
}

main().catch((e) => { console.error(e); process.exit(1) })
