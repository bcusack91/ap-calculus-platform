/**
 * SAT math, cut into one topic per one-hour lesson
 * (src/lib/sat-topic-split.ts). Idempotent; a dry run unless APPLY=1.
 *
 *  1. Creates the new Topic rows in their categories and sets every one-hour
 *     topic's title, description and order.
 *  2. Moves each old topic's flashcards to the topic that now teaches them
 *     (prisma/sat-split/cards-map.json; rows are re-pointed, so students'
 *     review progress stays with the card).
 *  3. Copies MASTERED / COMPLETED progress on a retired topic to its lessons.
 *
 * The retired Topic rows stay (their pools, attempts and history are still
 * used); they are hidden and redirected by src/lib/legacy-topic-redirects.ts.
 *
 *   npx tsx prisma/split-sat-math.ts                      # local, dry run
 *   APPLY=1 npx tsx prisma/split-sat-math.ts              # local
 *   PROD=1 CREATE_ONLY=1 APPLY=1 npx tsx prisma/split-sat-math.ts   # prod, step 1 only (before the deploy)
 *   PROD=1 APPLY=1 npx tsx prisma/split-sat-math.ts       # prod, all steps (after the deploy)
 */
import { config } from 'dotenv'
config({ path: process.env.PROD ? '.env' : '.env.local', override: true })
import fs from 'fs'
import { PrismaClient } from '@prisma/client'
// Math only: the Reading and Writing topics have their own script (prisma/split-sat-rw.ts).
import { SAT_MATH_SPLIT_SECTIONS as SAT_SPLIT_SECTIONS, SAT_MATH_SPLIT_TOPICS as SAT_SPLIT_TOPICS, SAT_MATH_SPLIT_TOPIC_LIST as SAT_SPLIT_TOPIC_LIST } from '../src/lib/sat-topic-split'

const APPLY = process.env.APPLY === '1'
const CREATE_ONLY = process.env.CREATE_ONLY === '1'
const prisma = new PrismaClient()

async function main() {
  console.log(`${process.env.PROD ? 'PRODUCTION' : 'local'} database, ${APPLY ? 'APPLYING' : 'dry run'}${CREATE_ONLY ? ' (create only)' : ''}`)
  // 1. Topic rows, section by section.
  for (const section of SAT_SPLIT_SECTIONS) {
    const category = await prisma.category.findUnique({ where: { slug: section.category }, select: { id: true } })
    if (!category) throw new Error(`no category ${section.category}`)
    for (const [i, t] of section.topics.entries()) {
      const order = i + 1
      const existing = await prisma.topic.findUnique({ where: { slug: t.slug }, select: { id: true, title: true, description: true, order: true } })
      if (!existing) {
        console.log(`create  ${t.slug} (${order}) ${t.title}`)
        if (APPLY) await prisma.topic.create({ data: { slug: t.slug, title: t.title, description: t.description, order, categoryId: category.id, textContent: `# ${t.title}\n\n${t.description}` } })
      } else if (existing.title !== t.title || existing.description !== t.description || existing.order !== order) {
        console.log(`update  ${t.slug} (${existing.order} → ${order}) "${existing.title}" → "${t.title}"`)
        if (APPLY) await prisma.topic.update({ where: { id: existing.id }, data: { title: t.title, description: t.description, order } })
      }
    }
  }
  if (CREATE_ONLY) return

  // 2. Cards.
  const cardsMap = JSON.parse(fs.readFileSync('prisma/sat-split/cards-map.json', 'utf8')) as Record<string, Record<string, string>>
  const topicId = new Map((await prisma.topic.findMany({ where: { slug: { in: SAT_SPLIT_TOPIC_LIST.map((t) => t.slug) } }, select: { id: true, slug: true } })).map((t) => [t.slug, t.id]))
  for (const [base, fronts] of Object.entries(cardsMap)) {
    // Cards still on the old topic, and cards already moved (so a changed map re-homes them).
    const here = [base, ...SAT_SPLIT_TOPIC_LIST.map((t) => t.slug)]
    const cards = (await prisma.flashcard.findMany({ where: { topic: { slug: { in: here } }, videoDeck: null }, select: { id: true, front: true, topicId: true, topic: { select: { slug: true } } } }))
      .filter((c) => c.topic.slug === base || fronts[c.front] !== undefined)
    const moved = new Map<string, number>()
    for (const c of cards) {
      const to = fronts[c.front]
      if (!to) { console.log(`  NOT MAPPED, left on ${base}: ${c.front.slice(0, 70)}`); continue }
      const id = topicId.get(to)
      if (!id) { if (APPLY) throw new Error(`no Topic row for ${to}`); continue }
      if (c.topicId === id) continue
      moved.set(to, (moved.get(to) ?? 0) + 1)
      if (APPLY) await prisma.flashcard.update({ where: { id: c.id }, data: { topicId: id } })
    }
    console.log(`cards   ${base}: ${cards.length} → ${[...moved].map(([s, n]) => `${s} ${n}`).join(', ') || 'none to move'}`)
  }

  // 3. Progress earned on a whole topic before it was cut.
  for (const [base, successors] of Object.entries(SAT_SPLIT_TOPICS)) {
    const rows = await prisma.topicProgress.findMany({ where: { topic: { slug: base }, status: { in: ['MASTERED', 'COMPLETED'] } } })
    let copied = 0
    for (const row of rows) {
      for (const slug of successors) {
        const id = topicId.get(slug)
        if (!id) continue
        const has = await prisma.topicProgress.findUnique({ where: { userId_topicId: { userId: row.userId, topicId: id } }, select: { id: true } })
        if (has) continue
        copied++
        if (APPLY) await prisma.topicProgress.create({ data: { userId: row.userId, topicId: id, status: row.status, masteryLevel: row.masteryLevel, timeSpent: 0, lastAccessed: row.lastAccessed, completedAt: row.completedAt, variant: row.variant } })
      }
    }
    console.log(`credit  ${base}: ${rows.length} finished student(s), ${copied} lesson record(s) ${APPLY ? 'created' : 'to create'}`)
  }
}

main().catch((e) => { console.error(e); process.exitCode = 1 }).finally(() => prisma.$disconnect())
