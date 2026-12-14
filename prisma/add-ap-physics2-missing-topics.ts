/**
 * Create the AP Physics 2 Topic rows for the three lessons that had exit
 * quizzes and entrance quizzes but no page: `capacitance`, `rc-circuits`,
 * `kinetic-theory` (lessons: src/data/interactive-lessons/physics2-<slug>-part1..7.ts,
 * registered through lessons-manifest.json). Each topic goes into the category
 * of the existing topic that taught a short version of it, directly after that
 * topic; later topics in the category move down one place.
 *
 * Until these rows exist, src/lib/ap-topic-canonical.ts maps the three slugs to
 * electric-fields-potential / kirchhoffs-laws / temperature-thermal-expansion.
 * After the rows exist in production, remove those three entries there and add
 * the slugs to tests/fixtures/ap-lesson-topic-slugs.json.
 *
 * Also creates the three waves topics, `wave-properties`, `sound-waves` and
 * `standing-waves` (Optics category, after `lenses`). The canonical map sends
 * them to interference-diffraction until then; same follow-up as above.
 *
 * Idempotent: an existing row keeps its id; title, description, category and
 * textContent are refreshed. Dry run unless APPLY=1.
 *
 *   npx tsx prisma/add-ap-physics2-missing-topics.ts                 # dry run, local (.env.local)
 *   APPLY=1 npx tsx prisma/add-ap-physics2-missing-topics.ts         # write locally
 *   PROD=1 npx tsx prisma/add-ap-physics2-missing-topics.ts          # dry run against production
 *   PROD=1 APPLY=1 npx tsx prisma/add-ap-physics2-missing-topics.ts  # production (owner OK first, BEFORE the deploy)
 */
import { config } from 'dotenv'
import path from 'path'
import { pathToFileURL } from 'url'
import { PrismaClient } from '@prisma/client'

const env: Record<string, string> = {}
config({ path: process.env.PROD ? '.env' : '.env.local', processEnv: env })
const host = new URL(env.DATABASE_URL).hostname
if (process.env.PROD ? !host.endsWith('neon.tech') : !/^(localhost|127\.0\.0\.1)$/.test(host)) {
  throw new Error(`Refusing to run: ${process.env.PROD ? 'PROD set but the database is not Neon' : 'database is not local'} (${host})`)
}
const APPLY = process.env.APPLY === '1'
const prisma = new PrismaClient({ datasources: { db: { url: env.DATABASE_URL } } })

const TOPICS = [
  {
    slug: 'capacitance',
    title: 'Capacitance',
    after: 'electric-fields-potential',
    description: 'Capacitors, parallel-plate capacitance, stored energy, series and parallel combinations, and dielectrics.',
    file: 'physics2-capacitance',
  },
  {
    slug: 'rc-circuits',
    title: 'RC Circuits',
    after: 'kirchhoffs-laws',
    description: 'Charging and discharging capacitors through resistors: the time constant, branch currents, and energy.',
    file: 'physics2-rc-circuits',
  },
  {
    slug: 'kinetic-theory',
    title: 'Kinetic Theory of Gases',
    after: 'temperature-thermal-expansion',
    description: 'The ideal gas model, temperature as average kinetic energy, rms speed, pressure from collisions, and the Maxwell-Boltzmann distribution.',
    file: 'physics2-kinetic-theory',
  },
  // Waves and sound (2024+ CED Unit 14). They go into the Optics category
  // after Lenses and BEFORE interference-diffraction, which builds on
  // superposition and standing waves. Each anchors on the one before it, so
  // the order must stay: wave-properties, sound-waves, standing-waves.
  {
    slug: 'wave-properties',
    title: 'Wave Properties',
    after: 'lenses',
    description: 'Transverse and longitudinal waves, period, frequency, and wavelength, wave graphs, what sets wave speed, energy and intensity, and reflection and superposition.',
    file: 'physics2-wave-properties',
  },
  {
    slug: 'sound-waves',
    title: 'Sound Waves',
    after: 'wave-properties',
    description: 'Sound as a pressure wave, the speed of sound, intensity, the Doppler effect for sound and light, and beats.',
    file: 'physics2-sound-waves',
  },
  {
    slug: 'standing-waves',
    title: 'Standing Waves',
    after: 'sound-waves',
    description: 'Nodes and antinodes, harmonics on strings and in open and closed pipes, what sets a string\'s pitch, and resonance.',
    file: 'physics2-standing-waves',
  },
]

type Anchor = { categoryId: string; order: number; category: { name: string; course: { slug: string } } }
/** Dry run only: rows this run would have created, so a later topic can anchor on an earlier one. */
const planned = new Map<string, Anchor>()

/** The opening text section of part 1, as the topic page's text. */
async function textContentFor(file: string, title: string, description: string): Promise<string> {
  const mod = (await import(pathToFileURL(path.resolve(`src/data/interactive-lessons/${file}-part1.ts`)).href)) as Record<
    string,
    { sections?: { type: string; content?: string }[] }
  >
  const data = Object.values(mod).find((v) => v && Array.isArray(v.sections))
  const first = data?.sections?.find((s) => s.type === 'text' && s.content)
  return [`# ${title}\n\n${description}`, first?.content?.trim() ?? ''].filter(Boolean).join('\n\n')
}

async function main() {
  console.log(`${APPLY ? 'APPLY' : 'DRY RUN'} against ${process.env.PROD ? 'PRODUCTION' : 'local'} (${host})`)
  for (const t of TOPICS) {
    const anchor: Anchor | null =
      (await prisma.topic.findUnique({
        where: { slug: t.after },
        select: { categoryId: true, order: true, category: { select: { name: true, course: { select: { slug: true } } } } },
      })) ?? planned.get(t.after) ?? null
    if (!anchor || anchor.category.course.slug !== 'ap-physics-2') throw new Error(`anchor ${t.after} not found in ap-physics-2`)
    const data = {
      title: t.title,
      description: t.description,
      categoryId: anchor.categoryId,
      textContent: await textContentFor(t.file, t.title, t.description),
    }
    const existing = await prisma.topic.findUnique({
      where: { slug: t.slug },
      select: { id: true, category: { select: { course: { select: { slug: true } } } } },
    })
    if (existing) {
      // Topic.slug is globally unique: never repurpose another course's row.
      if (existing.category.course.slug !== 'ap-physics-2') {
        throw new Error(`${t.slug} already exists in ${existing.category.course.slug}; not touching it`)
      }
      console.log(`${t.slug}: refresh (category "${anchor.category.name}")`)
      if (APPLY) await prisma.topic.update({ where: { slug: t.slug }, data })
      continue
    }
    const order = anchor.order + 1
    const shifted = await prisma.topic.count({ where: { categoryId: anchor.categoryId, order: { gte: order } } })
    console.log(`${t.slug}: create in "${anchor.category.name}" at order ${order} (after ${t.after}; ${shifted} later topic(s) move down one)`)
    if (!APPLY) planned.set(t.slug, { ...anchor, order })
    if (APPLY) {
      await prisma.$transaction([
        prisma.topic.updateMany({ where: { categoryId: anchor.categoryId, order: { gte: order } }, data: { order: { increment: 1 } } }),
        prisma.topic.create({ data: { slug: t.slug, order, ...data } }),
      ])
    }
  }
}

main()
  .catch((e) => {
    console.error(e)
    process.exitCode = 1
  })
  .finally(() => prisma.$disconnect())
