/**
 * Carry the overhaul's card edits (scripts/overhaul/card-fixes-manifest.json)
 * into the committed exam-yield labels in prisma/flashcard-yield/<topic>.json,
 * which are keyed by fingerprint(front, back):
 *   update  entry for the old text gets the new front and fingerprint (label kept)
 *   delete  entry removed (the kept subtopic copy has its own entry)
 *   insert  new entry after its anchor card, with the anchor's label
 * Cards outside the yield scope (seeds, TS-only cards) simply match nothing.
 * Idempotent.
 *
 *   npx tsx scripts/overhaul/refresh-yield-artifact.ts [--apply]
 */
import fs from 'fs'
import path from 'path'
import { ARTIFACT_DIR, fingerprint, loadArtifacts, type ArtifactEntry } from '../../src/lib/flashcard-yield-artifact'
import { MANIFEST, type UpdateOp } from './build-card-manifest'
import type { DeleteOp, InsertOp } from './card-structure'

type Op = UpdateOp | DeleteOp | InsertOp

function main() {
  const apply = process.argv.includes('--apply')
  const ops = (JSON.parse(fs.readFileSync(MANIFEST, 'utf8')) as { ops: Op[] }).ops
  const arts = loadArtifacts()
  const dirty = new Set<string>()
  const n = { updated: 0, deleted: 0, inserted: 0 }
  for (const o of ops) {
    const list = arts.get(o.topicSlug)
    if (!list) continue
    if (o.op === 'update') {
      const e = list.find((x) => x.fp === fingerprint(o.old.front, o.old.back))
      if (!e || (o.old.front === o.new.front && o.old.back === o.new.back)) continue // hint-only edit
      e.front = o.new.front
      e.fp = fingerprint(o.new.front, o.new.back)
      dirty.add(o.topicSlug)
      n.updated++
    } else if (o.op === 'delete') {
      const i = list.findIndex((x) => x.fp === fingerprint(o.old.front, o.old.back))
      if (i < 0) continue
      list.splice(i, 1)
      dirty.add(o.topicSlug)
      n.deleted++
    }
  }
  for (const o of ops) {
    if (o.op !== 'insert') continue
    const list = arts.get(o.topicSlug)
    if (!list) continue
    const fp = fingerprint(o.new.front, o.new.back)
    if (list.some((x) => x.fp === fp)) continue
    const at = list.findIndex((x) => x.front === o.after.front)
    if (at < 0) throw new Error(`insert anchor not labeled: ${o.topicSlug} ${o.after.front}`)
    const entry: ArtifactEntry = { front: o.new.front, fp, yield: list[at].yield, why: 'Second half of a split card; same label as its first half' }
    list.splice(at + 1, 0, entry)
    dirty.add(o.topicSlug)
    n.inserted++
  }
  if (apply) for (const t of dirty) fs.writeFileSync(path.join(ARTIFACT_DIR, `${t}.json`), JSON.stringify(arts.get(t), null, 1))
  console.log(`refresh-yield-artifact: ${apply ? 'APPLIED' : 'dry run'} ${JSON.stringify(n)} in ${dirty.size} topic files`)
}

main()
