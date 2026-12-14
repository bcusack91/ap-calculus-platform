/**
 * Fold later card-file edits (W8b follow-ups) into the W8 production manifest
 * scripts/overhaul/card-fixes-manifest.json, so apply-card-fixes.ts carries
 * them in the same run. Card order must be unchanged since the base snapshot.
 *
 *   npx tsx scripts/overhaul/append-card-updates.ts --base <dir> [--apply]
 *
 * <dir> holds a copy of prisma/flashcard-exports and prisma/card-seeds taken
 * before the edits (same relative paths). Each card is paired with its base
 * copy by index; a changed card becomes:
 *   - a CHAINED edit when a manifest op already turns some row INTO the base
 *     text (update.new / insert.new): that op's new text is replaced, because
 *     apply-card-fixes.ts reads every row once and cannot apply two updates
 *     to one row in sequence (an insert's anchor front follows too);
 *   - otherwise a new update op (old = base text, new = current text).
 * Front changes rekey the card checks (src/data/flashcard-checks) from the
 * base front to the new one. Idempotent: an op already carrying the current
 * text is left alone.
 */
import fs from 'fs'
import path from 'path'
import { loadCardFiles, type Card } from './lib/cards'
import { MANIFEST, rekeyChecks, type CardText, type UpdateOp } from './build-card-manifest'
import type { DeleteOp, InsertOp } from './card-structure'

type Op = UpdateOp | DeleteOp | InsertOp
const text = (c: Partial<Card>): CardText => ({ front: c.front ?? '', back: c.back ?? '', hint: (c.hint as string | undefined) ?? null })
const same = (a: CardText, b: CardText) => a.front === b.front && a.back === b.back && a.hint === b.hint

function main() {
  const args = process.argv.slice(2)
  const apply = args.includes('--apply')
  const base = args[args.indexOf('--base') + 1]
  if (!args.includes('--base') || !base || !fs.existsSync(base)) throw new Error('--base <dir> required')
  const manifest = JSON.parse(fs.readFileSync(MANIFEST, 'utf8')) as { generated: string; ops: Op[] }
  if (!Array.isArray(manifest.ops)) throw new Error('manifest has no ops; run card-structure.ts first')
  const ops = manifest.ops
  const counts = { chainedUpdate: 0, chainedInsert: 0, added: 0, already: 0 }
  const frontChanges: UpdateOp[] = []
  const seen = new Set<string>()

  for (const cf of loadCardFiles()) {
    const bp = path.join(base, cf.file)
    if (!fs.existsSync(bp)) continue
    const bd = JSON.parse(fs.readFileSync(bp, 'utf8'))
    const before = (Array.isArray(bd) ? bd : bd.cards) as Card[]
    if (before.length !== cf.cards.length) throw new Error(`${cf.file}: card count changed since the base snapshot`)
    before.forEach((b, i) => {
      const slug = b.topicSlug
      const o = text(b)
      const n = text(cf.cards[i])
      if (cf.cards[i].topicSlug !== slug) throw new Error(`${cf.file}#${i}: topicSlug changed`)
      if (same(o, n)) return
      const rowKey = `${slug}\u0000${o.front}\u0000${o.back}`
      if (seen.has(rowKey)) return // same row held by a second file
      seen.add(rowKey)
      if (o.front !== n.front) frontChanges.push({ op: 'update', source: `${cf.file}#${i}`, topicSlug: slug, old: o, new: n })
      if (ops.some((x) => (x.op === 'update' || x.op === 'insert') && x.topicSlug === slug && same(x.new, n))) { counts.already++; return }
      const prev = ops.find((x): x is UpdateOp | InsertOp => (x.op === 'update' || x.op === 'insert') && x.topicSlug === slug && same(x.new, o))
      // a card re-edited after an earlier run of this script: its op already starts from the base text
      const rerun = ops.find((x): x is UpdateOp | InsertOp => (x.op === 'update' || x.op === 'insert') && x.topicSlug === slug && x.source.includes(`${cf.file}#${i} (w8b)`))
      if (rerun && !prev) {
        rerun.new = n
        counts.chainedUpdate++
      } else if (prev) {
        prev.new = n
        prev.source += ` + ${cf.file}#${i} (w8b)`
        if (prev.op === 'update') counts.chainedUpdate++
        else counts.chainedInsert++
      } else {
        ops.push({ op: 'update', source: `${cf.file}#${i} (w8b)`, topicSlug: slug, old: o, new: n })
        counts.added++
      }
      // a split card inserted after this one names it by front
      if (o.front !== n.front) for (const x of ops) if (x.op === 'insert' && x.topicSlug === slug && x.after.front === o.front) x.after.front = n.front
    })
  }

  const rekeyed = rekeyChecks(frontChanges, apply)
  if (apply) fs.writeFileSync(MANIFEST, JSON.stringify({ generated: 'build-card-manifest.ts + card-structure.ts + append-card-updates.ts', ops }, null, 1) + '\n')
  console.log(`append-card-updates: ${apply ? 'APPLIED' : 'dry run'} ${JSON.stringify(counts)}; ${frontChanges.length} front changes, check keys rekeyed ${rekeyed.done}, without a check ${rekeyed.missing}; manifest ops ${ops.length}`)
}

main()
