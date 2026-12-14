/**
 * One-off (owner, 2026-12-14): split the SAT 700-800 track and the Core Skills track, each one
 * 26-topic category, into eight domain categories apiece ("700–800 Track: Algebra", ...), matching
 * the regular SAT categories. Moves the topics, then removes the two old categories once empty.
 *
 * Idempotent. Topics keep their ids, so progress, cards, quizzes and lessons are untouched; only
 * Topic.categoryId and Topic.order change.
 *
 *   npx tsx prisma/split-sat-track-categories.ts            local DB (.env.local), dry run
 *   APPLY=1 npx tsx prisma/split-sat-track-categories.ts    local DB, writes
 *   PROD=1 npx tsx prisma/split-sat-track-categories.ts     production (.env), dry run
 *   PROD=1 APPLY=1 npx tsx prisma/split-sat-track-categories.ts   production, writes
 *
 * SAFETY: deleting a Category cascades to its Topics. An old category is deleted only inside the
 * same transaction, after a count proves it has no topics left.
 */
import { config } from 'dotenv'
import { PrismaClient } from '@prisma/client'
import { SAT_DOMAINS, SAT_TRACK_BASE_DOMAIN, SAT_TRACKS, type SatTrack } from './sat-track-categories'
import { placeSatTrackTopics, upsertSatTrackCategories } from './seed-sat-track'

const PROD = process.env.PROD === '1'
const APPLY = process.env.APPLY === '1'

const env: Record<string, string> = {}
config({ path: PROD ? '.env' : '.env.local', processEnv: env })
const url = env.DATABASE_URL
const host = new URL(url).hostname
if (PROD ? !host.endsWith('neon.tech') : !['localhost', '127.0.0.1'].includes(host)) {
  throw new Error(`refusing: ${PROD ? 'PROD=1' : 'local run'} but DATABASE_URL host is ${host}`)
}
const prisma = new PrismaClient({ datasources: { db: { url } } })

async function main() {
  console.log(`${PROD ? 'PRODUCTION' : 'local'} ${APPLY ? 'APPLY' : 'DRY RUN'}`)
  const course = await prisma.course.findUnique({ where: { slug: 'sat-prep' }, select: { id: true } })
  if (!course) throw new Error('sat-prep course not found')

  // Check the domain map against where the regular base topics actually live.
  const regular = await prisma.category.findMany({
    where: { slug: { in: SAT_DOMAINS.map((d) => d.regularCategorySlug) } },
    select: { slug: true, topics: { select: { slug: true } } },
  })
  const baseHome = new Map(regular.flatMap((c) => c.topics.map((t) => [t.slug, c.slug] as const)))
  for (const [base, domain] of Object.entries(SAT_TRACK_BASE_DOMAIN)) {
    const expected = SAT_DOMAINS.find((d) => d.key === domain)!.regularCategorySlug
    const actual = baseHome.get(base)
    if (actual && actual !== expected) {
      // Production must agree with the map (checked 2026-12-14: all 26 do). The local DB can lag.
      const msg = `${base} is in ${actual} but the map says ${expected}`
      if (PROD) throw new Error(msg)
      console.warn(`  note (local data differs from prod): ${msg}`)
    }
    if (!actual) console.warn(`  note: base ${base} not found in a regular category (filed by the map: ${domain})`)
  }

  // Every track topic in the course, in its current track order.
  const plans: { track: SatTrack; topics: { id: string; slug: string; categoryId: string; order: number }[] }[] = []
  for (const track of Object.keys(SAT_TRACKS) as SatTrack[]) {
    const topics = await prisma.topic.findMany({
      where: { slug: { endsWith: SAT_TRACKS[track].suffix }, category: { courseId: course.id } },
      select: { id: true, slug: true, categoryId: true, order: true, category: { select: { order: true } } },
    })
    topics.sort((a, b) => a.category.order - b.category.order || a.order - b.order || a.slug.localeCompare(b.slug))
    plans.push({ track, topics })
  }

  await prisma.$transaction(async (tx) => {
    for (const { track, topics } of plans) {
      const t = SAT_TRACKS[track]
      const placement = placeSatTrackTopics(track, topics.map((x) => x.slug))
      const ids = APPLY ? await upsertSatTrackCategories(tx, course.id, track) : new Map<string, string>()
      const counts = new Map<string, number>()
      for (const topic of topics) {
        const p = placement.get(topic.slug)!
        counts.set(p.categorySlug, (counts.get(p.categorySlug) ?? 0) + 1)
        if (APPLY) await tx.topic.update({ where: { id: topic.id }, data: { categoryId: ids.get(p.categorySlug)!, order: p.order } })
      }
      console.log(`\n${t.label}: ${topics.length} topics`)
      for (const [slug, n] of counts) console.log(`  ${slug}: ${n}`)

      const legacy = await tx.category.findUnique({ where: { slug: t.legacyCategorySlug }, select: { id: true, _count: { select: { topics: true } } } })
      if (!legacy) { console.log(`  old category ${t.legacyCategorySlug}: already gone`); continue }
      if (!APPLY) { console.log(`  old category ${t.legacyCategorySlug}: would be removed once empty (now ${legacy._count.topics} topics)`); continue }
      const left = await tx.topic.count({ where: { categoryId: legacy.id } })
      if (left > 0) throw new Error(`${t.legacyCategorySlug} still has ${left} topics; not deleting (would cascade)`)
      await tx.category.delete({ where: { id: legacy.id } })
      console.log(`  old category ${t.legacyCategorySlug}: removed (empty)`)
    }
  }, { timeout: 120_000 })
  await prisma.$disconnect()
}

main().catch(async (e) => { console.error(e); await prisma.$disconnect(); process.exit(1) })
