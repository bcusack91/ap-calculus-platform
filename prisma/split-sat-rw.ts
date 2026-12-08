/**
 * SAT Reading and Writing, cut into one topic per one-hour lesson
 * (src/lib/sat-topic-split.ts). The Reading and Writing twin of
 * prisma/split-sat-math.ts. Idempotent; a dry run unless APPLY=1.
 *
 *  1. Creates the sixteen new Topic rows in their categories and sets each
 *     one's title, description and order.
 *  2. Moves the old topics' flashcards to the topic that now teaches them
 *     (prisma/sat-split/rw-cards-map.json; rows are re-pointed, so students'
 *     review progress stays with the card). The vocabulary deck goes to
 *     "Words in Context: Completing the Text". A card mapped to null stays on
 *     its retired topic on purpose; a card that is not in the map is listed
 *     and also stays.
 *  3. Copies MASTERED / COMPLETED progress on a retired topic to its lessons.
 *
 * The retired Topic rows stay (their pools, attempts, history and track twins
 * are still used); they are hidden and redirected by
 * src/lib/legacy-topic-redirects.ts.
 *
 *   npx tsx prisma/split-sat-rw.ts                               # local, dry run
 *   APPLY=1 npx tsx prisma/split-sat-rw.ts                       # local
 *   PROD=1 npx tsx prisma/split-sat-rw.ts                        # prod, dry run (read-only)
 *   PROD=1 CREATE_ONLY=1 APPLY=1 npx tsx prisma/split-sat-rw.ts  # prod, step 1 only (BEFORE the deploy)
 *   PROD=1 APPLY=1 npx tsx prisma/split-sat-rw.ts                # prod, all steps (AFTER the deploy)
 *
 * Refuses a database that is not local unless PROD=1. Locally only, a missing
 * category is created (the local database was never reorganized into the
 * four official domains); in production a missing category stops the run.
 */
import { config } from 'dotenv'
config({ path: process.env.PROD ? '.env' : '.env.local', override: true })
// Anything that loads src/lib/prisma re-reads .env.local unless NODE_ENV is
// production (src/lib/load-env.ts), as scripts/backfill-flashcard-decks.ts notes.
if (process.env.PROD) (process.env as Record<string, string>).NODE_ENV = 'production'
import fs from 'fs'
import { PrismaClient } from '@prisma/client'
import { SAT_RW_SPLIT_SECTIONS, SAT_RW_SPLIT_TOPICS, SAT_RW_SPLIT_TOPIC_LIST } from '../src/lib/sat-topic-split'

const APPLY = process.env.APPLY === '1'
const CREATE_ONLY = process.env.CREATE_ONLY === '1'
const PROD = !!process.env.PROD
const prisma = new PrismaClient()

/** Categories the local database may lack: name, and the category whose course and position it takes. */
const LOCAL_CATEGORIES: Record<string, { name: string; beside: string }> = {
  'sat-craft-structure': { name: 'Reading: Craft and Structure', beside: 'sat-reading-info-ideas' },
}

async function main() {
  const host = new URL(process.env.DATABASE_URL ?? 'postgres://unknown').hostname
  if (!PROD && !/^(localhost|127\.0\.0\.1)$/.test(host)) throw new Error(`Refusing to run: the database is not local (${host}) and PROD is not set`)
  console.log(`${PROD ? 'PRODUCTION' : 'local'} database (${host}), ${APPLY ? 'APPLYING' : 'dry run'}${CREATE_ONLY ? ' (create only)' : ''}`)

  // 1. Topic rows, domain by domain.
  for (const section of SAT_RW_SPLIT_SECTIONS) {
    let category = await prisma.category.findUnique({ where: { slug: section.category }, select: { id: true } })
    if (!category) {
      const local = LOCAL_CATEGORIES[section.category]
      if (PROD || !local) throw new Error(`no category ${section.category}`)
      const beside = await prisma.category.findUnique({ where: { slug: local.beside }, select: { courseId: true, order: true } })
      if (!beside) throw new Error(`no category ${section.category}, and none named ${local.beside} to place it beside`)
      console.log(`create  category ${section.category} "${local.name}" (local only)`)
      if (APPLY) category = await prisma.category.create({ data: { slug: section.category, name: local.name, order: beside.order, courseId: beside.courseId }, select: { id: true } })
    }
    for (const [i, t] of section.topics.entries()) {
      const order = i + 1
      const existing = await prisma.topic.findUnique({ where: { slug: t.slug }, select: { id: true, title: true, description: true, order: true, categoryId: true } })
      if (!existing) {
        console.log(`create  ${t.slug} (${section.category} ${order}) ${t.title}`)
        if (APPLY && category) await prisma.topic.create({ data: { slug: t.slug, title: t.title, description: t.description, order, categoryId: category.id, textContent: `# ${t.title}\n\n${t.description}` } })
      } else if (existing.title !== t.title || existing.description !== t.description || existing.order !== order || (category && existing.categoryId !== category.id)) {
        console.log(`update  ${t.slug} (${existing.order} → ${order}) "${existing.title}" → "${t.title}"`)
        if (APPLY) await prisma.topic.update({ where: { id: existing.id }, data: { title: t.title, description: t.description, order, ...(category ? { categoryId: category.id } : {}) } })
      }
    }
  }
  if (CREATE_ONLY) return

  // 2. Cards.
  const raw = JSON.parse(fs.readFileSync('prisma/sat-split/rw-cards-map.json', 'utf8')) as Record<string, unknown>
  const cardsMap = Object.fromEntries(Object.entries(raw).filter(([k]) => !k.startsWith('_'))) as Record<string, Record<string, string | null>>
  const newSlugs = SAT_RW_SPLIT_TOPIC_LIST.map((t) => t.slug)
  for (const [base, fronts] of Object.entries(cardsMap)) {
    if (!SAT_RW_SPLIT_TOPICS[base]) throw new Error(`${base} in rw-cards-map.json is not a retired Reading and Writing topic`)
    for (const to of Object.values(fronts)) if (to !== null && !newSlugs.includes(to)) throw new Error(`${base}: ${to} is not a Reading and Writing one-hour topic`)
  }
  const topicId = new Map((await prisma.topic.findMany({ where: { slug: { in: newSlugs } }, select: { id: true, slug: true } })).map((t) => [t.slug, t.id]))
  // Every retired base, so cards on a base the map does not mention are listed too.
  for (const base of Object.keys(SAT_RW_SPLIT_TOPICS)) {
    const fronts = cardsMap[base] ?? {}
    const target = (front: string): string | null | undefined => (Object.prototype.hasOwnProperty.call(fronts, front) ? fronts[front] : fronts['*'])
    // Cards still on the old topic. (Unlike the math script, a card already
    // moved is not looked for again: the same front can sit on two bases with
    // different rulings, and the "*" rule would claim every card of a new topic.)
    const cards = await prisma.flashcard.findMany({ where: { topic: { slug: base }, videoDeck: null }, select: { id: true, front: true } })
    const moved = new Map<string, number>()
    let stays = 0
    for (const c of cards) {
      const to = target(c.front)
      if (to === null) { stays++; continue }
      if (to === undefined) { console.log(`  NOT MAPPED, left on ${base}: ${c.front.slice(0, 70).replace(/\n/g, ' ')}`); continue }
      const id = topicId.get(to)
      if (!id) { if (APPLY) throw new Error(`no Topic row for ${to}`) }
      moved.set(to, (moved.get(to) ?? 0) + 1)
      if (APPLY && id) await prisma.flashcard.update({ where: { id: c.id }, data: { topicId: id } })
    }
    if (cards.length) console.log(`cards   ${base}: ${cards.length} → ${[...moved].map(([s, n]) => `${s} ${n}`).join(', ') || 'none to move'}${stays ? `; ${stays} stay on purpose` : ''}`)
  }

  // 3. Progress earned on a whole topic before it was cut.
  for (const [base, successors] of Object.entries(SAT_RW_SPLIT_TOPICS)) {
    const rows = await prisma.topicProgress.findMany({ where: { topic: { slug: base }, status: { in: ['MASTERED', 'COMPLETED'] } } })
    let copied = 0
    for (const row of rows) {
      for (const slug of successors) {
        const id = topicId.get(slug)
        if (!id) { copied++; continue }
        const has = await prisma.topicProgress.findUnique({ where: { userId_topicId: { userId: row.userId, topicId: id } }, select: { id: true } })
        if (has) continue
        copied++
        if (APPLY) await prisma.topicProgress.create({ data: { userId: row.userId, topicId: id, status: row.status, masteryLevel: row.masteryLevel, timeSpent: 0, lastAccessed: row.lastAccessed, completedAt: row.completedAt, variant: row.variant } })
      }
    }
    if (rows.length) console.log(`credit  ${base}: ${rows.length} finished student(s), ${copied} lesson record(s) ${APPLY ? 'created' : 'to create'}`)
  }
}

main().catch((e) => { console.error(e); process.exitCode = 1 }).finally(() => prisma.$disconnect())
