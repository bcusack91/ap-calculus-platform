/**
 * W8 structural card fixes. Run AFTER build-card-manifest.ts (it pairs cards
 * by index, which this script changes). Appends delete/insert ops to the
 * manifest so scripts/overhaul/apply-card-fixes.ts can carry them to a database.
 *
 *   npx tsx scripts/overhaul/card-structure.ts            dry run (prints the plan)
 *   npx tsx scripts/overhaul/card-structure.ts --apply    edit the files + manifest
 *
 * 1. MCAT parent/subtopic duplicates: a card whose front AND back (normalized)
 *    also sit on a subtopic of its own topic (slug P-mcat vs P-<sub>-mcat) is
 *    removed from the parent topic; the subtopic copy is kept and receives the
 *    parent copy's review progress in production. Duplicates between sibling
 *    or unrelated topics are left alone (no parent/child relation to decide by).
 * 2. prisma/card-seeds/cards-sat-advanced.json re-holds all 528 cards of the
 *    per-topic cards-sat-adv-*.json / cards-sat-*.json files (same topic, front
 *    and back), so it is emptied to []. Production holds one row per
 *    (topic, front), so there is nothing to change there. The file is kept
 *    because scripts/apply-sat-card-fixes.ts reads it.
 * 3. Split multi-fact cards: the second half of each split card is inserted.
 */
import fs from 'fs'
import path from 'path'
import ts from 'typescript'
import { loadCardFiles, saveCardFile, norm, type CardFile } from './lib/cards'
import { MANIFEST, type CardText, type UpdateOp } from './build-card-manifest'

export interface DeleteOp { op: 'delete'; source: string; topicSlug: string; old: CardText; keep: { topicSlug: string; front: string; back: string } }
export interface InsertOp { op: 'insert'; source: string; topicSlug: string; new: CardText; after: { front: string } }
type Op = UpdateOp | DeleteOp | InsertOp

const SPLITS: { file: string; topicSlug: string; afterFront: string; card: CardText }[] = [
  {
    file: 'prisma/flashcard-exports/ap-chemistry/acids-bases.json',
    topicSlug: 'acid-base-theories-ph',
    afterFront: 'What is the pH of a solution with [H⁺] = 2.5 × 10⁻⁴ M?',
    card: { front: 'A solution has pH 3.60 at 25 °C. What is its pOH?', back: '**pOH = 10.40**\n\npH + pOH = 14.00 at 25 °C, so pOH = 14.00 - 3.60 = 10.40.', hint: null },
  },
  {
    file: 'prisma/flashcard-exports/ap-precalculus/precalc-exponential-logarithmic.json',
    topicSlug: 'sequences-series-precalc',
    afterFront: 'How is an arithmetic sequence related to a linear function?',
    card: { front: 'How is a geometric sequence related to an exponential function?', back: 'A geometric sequence is an exponential function whose inputs are whole numbers: the common ratio $r$ is the base. Any two terms determine it.', hint: null },
  },
]

const isParent = (p: string, s: string) => p !== s && s.startsWith(p.replace(/-mcat$/, '') + '-')

function removeFromTsSeeds(dels: DeleteOp[], apply: boolean): number {
  const dir = 'src/data/flashcards'
  let removed = 0
  for (const f of fs.readdirSync(dir)) {
    if (!f.endsWith('.ts') || f === 'index.ts' || f === 'types.ts') continue
    const file = path.join(dir, f)
    const src = fs.readFileSync(file, 'utf8')
    const sf = ts.createSourceFile(file, src, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS)
    const cuts: [number, number][] = []
    const str = (o: ts.ObjectLiteralExpression, name: string) => {
      const p = o.properties.find((q) => ts.isPropertyAssignment(q) && q.name.getText(sf) === name) as ts.PropertyAssignment | undefined
      return p && (ts.isStringLiteral(p.initializer) || ts.isNoSubstitutionTemplateLiteral(p.initializer)) ? p.initializer.text : undefined
    }
    const visit = (n: ts.Node) => {
      if (ts.isPropertyAssignment(n) && ts.isArrayLiteralExpression(n.initializer)) {
        const slug = ts.isStringLiteral(n.name) || ts.isIdentifier(n.name) ? n.name.text : ''
        for (const el of n.initializer.elements) {
          if (!ts.isObjectLiteralExpression(el)) continue
          const front = str(el, 'front')
          const back = str(el, 'back')
          if (dels.some((d) => d.topicSlug === slug && d.old.front === front && d.old.back === back)) {
            // remove the element, its trailing comma and the rest of its line
            let end = el.getEnd()
            if (src[end] === ',') end++
            const nl = src.indexOf('\n', end)
            if (nl !== -1 && src.slice(end, nl).trim() === '') end = nl + 1
            const lineStart = src.lastIndexOf('\n', el.getStart(sf)) + 1
            const start = src.slice(lineStart, el.getStart(sf)).trim() === '' ? lineStart : el.getStart(sf)
            cuts.push([start, end])
          }
        }
      }
      ts.forEachChild(n, visit)
    }
    visit(sf)
    if (!cuts.length) continue
    removed += cuts.length
    let out = src
    for (const [s, e] of cuts.sort((a, b) => b[0] - a[0])) out = out.slice(0, s) + out.slice(e)
    if (apply) fs.writeFileSync(file, out)
    console.log(`  ${file}: ${cuts.length} removed`)
  }
  return removed
}

function main() {
  const apply = process.argv.includes('--apply')
  const manifest = JSON.parse(fs.readFileSync(MANIFEST, 'utf8')) as { updates?: UpdateOp[]; ops?: Op[] }
  if (manifest.ops) throw new Error('manifest already has structural ops; card-structure.ts was already applied')
  const files = loadCardFiles()
  const byFile = new Map(files.map((f) => [f.file, f]))
  const ops: Op[] = []
  const dirty = new Set<CardFile>()

  // 1. MCAT parent copies
  const mcat = files.filter((f) => f.file.startsWith('prisma/flashcard-exports/mcat-prep/'))
  const groups = new Map<string, { cf: CardFile; i: number }[]>()
  for (const cf of mcat) cf.cards.forEach((c, i) => {
    const k = norm(c.front) + '||' + norm(c.back)
    groups.set(k, [...(groups.get(k) ?? []), { cf, i }])
  })
  const drop = new Map<CardFile, Set<number>>()
  for (const g of groups.values()) {
    if (g.length < 2) continue
    for (const m of g) {
      const p = m.cf.cards[m.i].topicSlug
      const child = g.find((o) => isParent(p, o.cf.cards[o.i].topicSlug))
      if (!child) continue
      const c = m.cf.cards[m.i]
      const k = child.cf.cards[child.i]
      ops.push({ op: 'delete', source: `${m.cf.file}#${m.i}`, topicSlug: p, old: { front: c.front, back: c.back, hint: (c.hint as string | undefined) ?? null }, keep: { topicSlug: k.topicSlug, front: k.front, back: k.back } })
      drop.set(m.cf, (drop.get(m.cf) ?? new Set()).add(m.i))
    }
  }
  for (const [cf, idx] of drop) {
    cf.cards.splice(0, cf.cards.length, ...cf.cards.filter((_, i) => !idx.has(i)))
    dirty.add(cf)
  }
  const dels = ops.filter((o): o is DeleteOp => o.op === 'delete')
  console.log(`MCAT parent copies removed: ${dels.length}`)
  for (const d of dels) console.log(`  ${d.topicSlug} → keep on ${d.keep.topicSlug}: ${d.old.front.slice(0, 70)}`)
  const tsRemoved = removeFromTsSeeds(dels, apply)
  console.log(`  of which also removed from src/data/flashcards: ${tsRemoved}`)

  // 2. SAT advanced seed duplicate
  const sat = byFile.get('prisma/card-seeds/cards-sat-advanced.json')
  if (sat && sat.cards.length) {
    console.log(`cards-sat-advanced.json emptied (${sat.cards.length} duplicate cards)`)
    sat.cards.splice(0)
    dirty.add(sat)
  }

  // 3. split inserts
  for (const s of SPLITS) {
    const cf = byFile.get(s.file)
    if (!cf) throw new Error(`missing ${s.file}`)
    if (cf.cards.some((c) => c.topicSlug === s.topicSlug && c.front === s.card.front)) { console.log(`split already present: ${s.card.front}`); continue }
    const at = cf.cards.findIndex((c) => c.topicSlug === s.topicSlug && c.front === s.afterFront)
    if (at < 0) throw new Error(`split anchor not found: ${s.afterFront}`)
    const { front: _f, back: _b, hint: _h, ...rest } = cf.cards[at]
    const card = { ...rest, front: s.card.front, back: s.card.back } as (typeof cf.cards)[number]
    cf.cards.splice(at + 1, 0, card)
    dirty.add(cf)
    ops.push({ op: 'insert', source: `${s.file}#${at + 1}`, topicSlug: s.topicSlug, new: s.card, after: { front: s.afterFront } })
    console.log(`split inserted after "${s.afterFront}"`)
  }

  if (apply) {
    for (const cf of dirty) saveCardFile(cf)
    fs.writeFileSync(MANIFEST, JSON.stringify({ generated: 'build-card-manifest.ts + card-structure.ts', ops: [...(manifest.updates ?? []), ...ops] }, null, 1) + '\n')
    console.log(`wrote ${dirty.size} card files and ${MANIFEST}`)
  } else console.log('dry run: nothing written')
}

main()
