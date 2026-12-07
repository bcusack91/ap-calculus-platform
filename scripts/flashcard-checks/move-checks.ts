/**
 * Move a topic's card-check questions to the topics its cards moved to
 * (a topic split). Reads <map.json> = { "<old topic>": { "<card front>":
 * "<new topic>" } }, rewrites src/data/flashcard-checks/topics/<new>.ts and
 * variants/<new>.p1.ts (merging with what is already there), and deletes the
 * old topic's files. Questions are copied, never changed. Run register.ts after.
 *
 *   npx tsx scripts/flashcard-checks/move-checks.ts prisma/sat-split/cards-map.json
 */
import { existsSync, readFileSync, readdirSync, unlinkSync, writeFileSync } from 'fs'
import { join } from 'path'
import type { CardCheck, CardCheckVariants } from '../../src/lib/flashcard-check-core'

const dir = join(__dirname, '../../src/data/flashcard-checks')
const lit = (v: unknown) => JSON.stringify(v)

function checkSource(set: string, checks: Record<string, CardCheck>): string {
  const body = Object.entries(checks).map(([front, c]) =>
    `  [${lit(front)}]: {\n    question: ${lit(c.question)},\n    options: [${c.options.map(lit).join(', ')}],\n    correctAnswer: ${c.correctAnswer},\n    explanation: ${lit(c.explanation)},\n  },`).join('\n')
  return `import type { CardCheck } from '@/lib/flashcard-check-core'\n\n/**\n * Card-check questions for the cards of \`${set}\`: one per card, keyed by the\n * card's exact front text. Moved here with the cards when the topic was cut\n * (scripts/flashcard-checks/move-checks.ts).\n */\nexport const checks: Record<string, CardCheck> = {\n${body}\n}\n`
}

function variantSource(set: string, variants: Record<string, CardCheckVariants>): string {
  const body = Object.entries(variants).map(([front, v]) =>
    `  [${lit(front)}]: {\n    kind: ${lit(v.kind)},\n    more: [\n${v.more.map((c) => `      {\n        question: ${lit(c.question)},\n        options: [${c.options.map(lit).join(', ')}],\n        correctAnswer: ${c.correctAnswer},\n        explanation: ${lit(c.explanation)},\n      },`).join('\n')}\n    ],\n  },`).join('\n')
  return `import type { CardCheckVariants } from '@/lib/flashcard-check-core'\n\n/**\n * Further card-check questions for \`${set}\`, keyed by the card's exact front\n * text. Moved here with the cards when the topic was cut\n * (scripts/flashcard-checks/move-checks.ts).\n */\nexport const variants: Record<string, CardCheckVariants> = {\n${body}\n}\n`
}

async function main() {
  const map = JSON.parse(readFileSync(process.argv[2], 'utf8')) as Record<string, Record<string, string>>
  const newChecks = new Map<string, Record<string, CardCheck>>()
  const newVariants = new Map<string, Record<string, CardCheckVariants>>()
  const remove: string[] = []
  for (const [old, fronts] of Object.entries(map)) {
    const file = join(dir, 'topics', `${old}.ts`)
    if (!existsSync(file)) continue
    const { checks } = (await import(file)) as { checks: Record<string, CardCheck> }
    for (const [front, c] of Object.entries(checks)) {
      const to = fronts[front]
      if (!to) throw new Error(`${old}: no new topic for card ${front}`)
      newChecks.set(to, { ...(newChecks.get(to) ?? {}), [front]: c })
    }
    remove.push(file)
    for (const f of readdirSync(join(dir, 'variants')).filter((x) => x.startsWith(`${old}.p`) && x.endsWith('.ts')).sort((a, b) => Number(a.split('.p')[1].slice(0, -3)) - Number(b.split('.p')[1].slice(0, -3)))) {
      const { variants } = (await import(join(dir, 'variants', f))) as { variants: Record<string, CardCheckVariants> }
      for (const [front, v] of Object.entries(variants)) {
        const to = fronts[front]
        if (!to) throw new Error(`${old}: no new topic for card ${front}`)
        newVariants.set(to, { ...(newVariants.get(to) ?? {}), [front]: v })
      }
      remove.push(join(dir, 'variants', f))
    }
  }
  for (const [set, checks] of newChecks) {
    const file = join(dir, 'topics', `${set}.ts`)
    const had = existsSync(file) && !remove.includes(file) ? ((await import(file)) as { checks: Record<string, CardCheck> }).checks : {}
    writeFileSync(file, checkSource(set, { ...had, ...checks }))
    console.log(`${set}: ${Object.keys(checks).length} first questions`)
  }
  for (const [set, variants] of newVariants) {
    const file = join(dir, 'variants', `${set}.p1.ts`)
    const had = existsSync(file) && !remove.includes(file) ? ((await import(file)) as { variants: Record<string, CardCheckVariants> }).variants : {}
    writeFileSync(file, variantSource(set, { ...had, ...variants }))
    console.log(`${set}: further questions for ${Object.keys(variants).length} cards`)
  }
  for (const f of remove) { unlinkSync(f); console.log('removed', f.split('flashcard-checks/')[1]) }
}
main().catch((e) => { console.error(e); process.exit(1) })
