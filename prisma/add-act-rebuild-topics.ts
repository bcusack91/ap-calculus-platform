/**
 * Create the Topic rows of the rebuilt ACT course: the 46 one-hour topics in
 * src/lib/act-rebuild-topics.ts (ACT_REBUILD_TOPICS), each a top-level topic
 * in its section's category (act-math, act-english, act-reading, act-science),
 * ordered as in the rebuild specs. The old topics are left in place: they are
 * retired as pages in code (src/lib/act-topic-split.ts), not deleted, so their
 * students' progress and cards survive.
 *
 * Also the Foundations and 30+ twins (src/lib/act-topic-split.ts) that have a
 * lesson on disk, each in its track's section category ("Foundations: Math",
 * "30+ Track: Math", ...; created here), and the course's categories are put
 * in ACT test order: English, Math, Reading, Science, then the tracks, then
 * the essay and test-day strategy.
 *
 * Idempotent: an existing row keeps its id; title, description, order, category
 * and textContent are refreshed. Dry run unless APPLY=1.
 *
 *   npx tsx prisma/add-act-rebuild-topics.ts                 # dry run, local (.env.local)
 *   APPLY=1 npx tsx prisma/add-act-rebuild-topics.ts         # write locally
 *   PROD=1 npx tsx prisma/add-act-rebuild-topics.ts          # dry run against production
 *   PROD=1 APPLY=1 npx tsx prisma/add-act-rebuild-topics.ts  # production (owner OK first, BEFORE the deploy)
 */
import { config } from 'dotenv'
import { readFileSync } from 'fs'
import path from 'path'
import { pathToFileURL } from 'url'
import { PrismaClient } from '@prisma/client'
import { ACT_REBUILD_TOPICS, ACT_TWIN_SLUGS, type ActSection } from '../src/lib/act-rebuild-topics'
import { actTrackOf } from '../src/lib/act-topic-split'

const env: Record<string, string> = {}
config({ path: process.env.PROD ? '.env' : '.env.local', processEnv: env })
const host = new URL(env.DATABASE_URL).hostname
if (process.env.PROD ? !host.endsWith('neon.tech') : !/^(localhost|127\.0\.0\.1)$/.test(host)) {
  throw new Error(`Refusing to run: ${process.env.PROD ? 'PROD set but the database is not Neon' : 'database is not local'} (${host})`)
}
const APPLY = process.env.APPLY === '1'
const prisma = new PrismaClient({ datasources: { db: { url: env.DATABASE_URL } } })

const CATEGORY: Record<ActSection, string> = {
  math: 'act-math',
  english: 'act-english',
  reading: 'act-reading',
  science: 'act-science',
}

type Spec = { n: number; name: string; title: string; scope: string }
const PIPE = path.resolve('lesson-yield-pipeline/act-rebuild')
const specs = new Map<string, Spec>()
for (const section of Object.keys(CATEGORY)) {
  for (const s of JSON.parse(readFileSync(path.join(PIPE, `${section}-topics.json`), 'utf8')) as Spec[]) specs.set(`act-${s.name}-act`, s)
}

/** One plain sentence from the spec's scope, for the topic card. */
function describe(scope: string): string {
  const first = scope.split(/\. (?=[A-Z])/)[0].replace(/\s+/g, ' ').trim()
  const s = first.charAt(0).toUpperCase() + first.slice(1)
  return (s.length > 220 ? `${s.slice(0, 217).replace(/[ ,;:]+\S*$/, '')}…` : s).replace(/\.?$/, '.')
}

/** Each part's opening section, as the topic page's text. */
async function textContentFor(slug: string, title: string, description: string): Promise<string> {
  const chunks = [`# ${title}\n\n${description}`]
  for (let p = 1; p <= 3; p++) {
    const file = path.resolve(`src/data/interactive-lessons/act-${slug}-part${p}.ts`)
    const mod = (await import(pathToFileURL(file).href)) as Record<string, { sections?: { type: string; content?: string }[] }>
    const data = Object.values(mod).find((v) => v && Array.isArray(v.sections))
    const first = data?.sections?.find((s) => s.type === 'text' && s.content)
    if (first?.content) chunks.push(first.content.trim())
  }
  return chunks.join('\n\n')
}

const SECTION_NAME: Record<ActSection, string> = { english: 'English', math: 'Math', reading: 'Reading', science: 'Science' }
const SECTION_ORDER: ActSection[] = ['english', 'math', 'reading', 'science']
/** Category order for the whole course (existing categories not listed keep theirs). */
const CATEGORY_ORDER: Record<string, number> = {
  'act-english': 1, 'act-math': 2, 'act-reading': 3, 'act-science': 4,
  'act-writing': 30, 'act-test-strategy': 31,
}
const TRACK_CATS = (['foundations', 'thirty-plus'] as const).flatMap((track, ti) =>
  SECTION_ORDER.map((section, si) => ({
    track,
    section,
    slug: `act-${track}-${section}`,
    name: `${track === 'foundations' ? 'Foundations' : '30+ Track'}: ${SECTION_NAME[section]}`,
    description:
      track === 'foundations'
        ? `Short lessons that build ACT ${SECTION_NAME[section]} from the ground up, for students scoring below about 18.`
        : `The hardest third of ACT ${SECTION_NAME[section]}, for students already scoring about 28 or higher.`,
    order: 10 + ti * 10 + si,
  })),
)

async function main() {
  console.log(`${APPLY ? 'APPLY' : 'DRY RUN'} against ${process.env.PROD ? 'PRODUCTION' : 'local'} (${host})`)
  const course = await prisma.course.findUnique({ where: { slug: 'act-prep' }, select: { id: true } })
  if (!course) throw new Error('no act-prep course')
  for (const c of TRACK_CATS) {
    const exists = await prisma.category.findUnique({ where: { slug: c.slug }, select: { id: true } })
    console.log(`category ${c.slug}: ${exists ? 'refresh' : 'create'}`)
    if (APPLY) {
      await prisma.category.upsert({
        where: { slug: c.slug },
        update: { name: c.name, description: c.description, order: c.order, courseId: course.id },
        create: { slug: c.slug, name: c.name, description: c.description, order: c.order, courseId: course.id },
      })
    }
  }
  for (const [slug, order] of Object.entries(CATEGORY_ORDER)) {
    if (APPLY) await prisma.category.updateMany({ where: { slug, courseId: course.id }, data: { order } })
  }
  const cats = await prisma.category.findMany({ where: { courseId: course.id }, select: { id: true, slug: true } })
  const catId = new Map(cats.map((c) => [c.slug, c.id]))
  const missing = Object.values(CATEGORY).filter((s) => !catId.has(s))
  if (missing.length) throw new Error(`missing categories: ${missing.join(', ')}`)

  let created = 0
  let updated = 0
  for (const t of ACT_REBUILD_TOPICS) {
    const spec = specs.get(t.slug)
    if (!spec) throw new Error(`no spec for ${t.slug}`)
    const description = describe(spec.scope)
    const data = {
      title: t.title,
      description,
      order: spec.n,
      categoryId: catId.get(CATEGORY[t.section])!,
      textContent: await textContentFor(t.slug, t.title, description),
    }
    const existing = await prisma.topic.findUnique({ where: { slug: t.slug }, select: { id: true } })
    if (existing) {
      updated++
      if (APPLY) await prisma.topic.update({ where: { slug: t.slug }, data })
    } else {
      created++
      if (APPLY) await prisma.topic.create({ data: { slug: t.slug, ...data } })
    }
  }
  console.log(`topics: ${APPLY ? '' : 'would '}create ${created}, ${APPLY ? '' : 'would '}refresh ${updated} (of ${ACT_REBUILD_TOPICS.length})`)

  // Twins: one per track per base topic that has a twin lesson.
  let tCreated = 0
  let tUpdated = 0
  const bySlug = new Map(ACT_REBUILD_TOPICS.map((t) => [t.slug, t]))
  for (const twin of ACT_TWIN_SLUGS) {
    const tr = actTrackOf(twin)!
    const base = bySlug.get(tr.base)
    const spec = specs.get(tr.base)
    if (!base || !spec) throw new Error(`no base topic for ${twin}`)
    const cat = TRACK_CATS.find((c) => c.track === tr.track && c.section === base.section)!
    const title = `${base.title}${tr.track === 'foundations' ? ': Foundations' : ': 30+'}`
    const description = tr.track === 'foundations' ? `The basics of ${base.title.toLowerCase()}, slowly and from zero.` : `The hardest ACT questions on ${base.title.toLowerCase()}.`
    const parts = tr.track === 'foundations' ? 2 : 3
    const chunks = [`# ${title}\n\n${description}`]
    for (let p = 1; p <= parts; p++) {
      const mod = (await import(pathToFileURL(path.resolve(`src/data/interactive-lessons/act-${twin}-part${p}.ts`)).href)) as { lessonData?: { sections: { type: string; content?: string }[] } }
      const first = mod.lessonData?.sections.find((x) => x.type === 'text' && x.content)
      if (first?.content) chunks.push(first.content.trim())
    }
    const data = { title, description, order: spec.n, categoryId: APPLY ? catId.get(cat.slug)! : 'dry-run', textContent: chunks.join('\n\n') }
    const existing = await prisma.topic.findUnique({ where: { slug: twin }, select: { id: true } })
    if (existing) {
      tUpdated++
      if (APPLY) await prisma.topic.update({ where: { slug: twin }, data })
    } else {
      tCreated++
      if (APPLY) await prisma.topic.create({ data: { slug: twin, ...data } })
    }
  }
  console.log(`twins: ${APPLY ? '' : 'would '}create ${tCreated}, ${APPLY ? '' : 'would '}refresh ${tUpdated} (of ${ACT_TWIN_SLUGS.size})`)
}

main().finally(() => prisma.$disconnect())
