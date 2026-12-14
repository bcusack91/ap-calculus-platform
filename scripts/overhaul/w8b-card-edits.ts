/**
 * W8b flashcard follow-ups (Dec 2026 overhaul), in place on
 * prisma/flashcard-exports + prisma/card-seeds. Card order never changes, so
 * append-card-updates.ts can pair each card with its pre-edit copy by index.
 *
 *   npx tsx scripts/overhaul/w8b-card-edits.ts [--apply] [--backs <dir>]
 *
 * 1. Two hand fixes (total internal reflection needs the angle to EXCEED the
 *    critical angle; the testosterone/uterus card had more than one answer).
 * 2. --backs <dir>: SAT/ACT card backs cut to a bold answer of 25 words or
 *    fewer plus at most one line of why. <dir>/in/*.json holds the original
 *    cards ({ id: "<seed stem>#<index>", back }) and <dir>/out/*.json the new
 *    backs ({ id, back }); a back is replaced only while it still equals the
 *    original.
 */
import fs from 'fs'
import path from 'path'
import { loadCardFiles, saveCardFile } from './lib/cards'

const HAND: { file: string; topicSlug: string; expectFront: string; front?: string; back: string }[] = [
  {
    file: 'prisma/flashcard-exports/mcat-prep/mcat-chem-phys-foundations.json',
    topicSlug: 'mcat-physics-electricity-optics-mcat',
    expectFront: 'Under what conditions does total internal reflection occur?',
    back: '**Light travels from a higher to a lower refractive index and the angle of incidence exceeds the critical angle**\n\nAt exactly the critical angle (sin θc = $n_{2}/n_{1}$) the refracted ray grazes the surface; beyond it, all light reflects.',
  },
  {
    file: 'prisma/flashcard-exports/mcat-prep/mcat-bio-biochem-foundations.json',
    topicSlug: 'mcat-anatomy-physiology-reproductive-mcat',
    expectFront: "Which reproductive organ's development is NOT driven by testosterone, arising instead from a separate duct pathway?",
    front: 'The uterus develops with no need for testosterone. Which embryonic duct system forms it?',
    back: '**The Müllerian (paramesonephric) ducts**\n\nThey persist whenever anti-Müllerian hormone is absent; testosterone acts on the Wolffian ducts instead.',
  },
]

function main() {
  const args = process.argv.slice(2)
  const apply = args.includes('--apply')
  const backsDir = args.includes('--backs') ? args[args.indexOf('--backs') + 1] : null
  const files = loadCardFiles()
  const byFile = new Map(files.map((cf) => [cf.file, cf]))
  const touched = new Set<string>()
  const counts = { hand: 0, backs: 0, backsAlready: 0 }

  for (const h of HAND) {
    const cf = byFile.get(h.file)
    const c = cf?.cards.find((x) => x.topicSlug === h.topicSlug && (x.front === h.expectFront || x.front === h.front))
    if (!cf || !c) throw new Error(`hand fix target missing: ${h.file} ${h.expectFront}`)
    if ((h.front ?? c.front) === c.front && c.back === h.back) continue
    if (h.front) c.front = h.front
    c.back = h.back
    touched.add(h.file)
    counts.hand++
  }

  if (backsDir) {
    const orig = new Map<string, string>()
    for (const f of fs.readdirSync(path.join(backsDir, 'in'))) for (const c of JSON.parse(fs.readFileSync(path.join(backsDir, 'in', f), 'utf8')) as { id: string; back: string }[]) orig.set(c.id, c.back)
    for (const f of fs.readdirSync(path.join(backsDir, 'out')).filter((x) => x.endsWith('.json'))) {
      for (const o of JSON.parse(fs.readFileSync(path.join(backsDir, 'out', f), 'utf8')) as { id: string; back: string }[]) {
        const [stem, i] = o.id.split('#')
        const file = `prisma/card-seeds/cards-${stem}.json`
        const c = byFile.get(file)?.cards[Number(i)]
        if (!c) throw new Error(`no card ${o.id}`)
        if (c.back === o.back) { counts.backsAlready++; continue }
        if (c.back !== orig.get(o.id)) throw new Error(`${o.id}: back changed since the rewrite was made`)
        c.back = o.back
        touched.add(file)
        counts.backs++
      }
    }
  }

  if (apply) for (const f of touched) saveCardFile(byFile.get(f)!)
  console.log(`w8b-card-edits: ${apply ? 'APPLIED' : 'dry run'}`, JSON.stringify(counts), `files ${touched.size}`)
}

main()
