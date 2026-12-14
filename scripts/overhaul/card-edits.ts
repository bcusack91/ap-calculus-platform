/**
 * W8 in-place flashcard text fixes on prisma/flashcard-exports + prisma/card-seeds.
 * Card order never changes here (structural changes live in card-structure.ts),
 * so build-card-manifest.ts can pair each card with its HEAD version by index.
 *
 *   npx tsx scripts/overhaul/card-edits.ts [--apply] --rewrites <a.json> [<b.json> …]
 *
 * --rewrites files: [{ file, i, old, new }] front rewrites (MCAT ":" stems turned
 * into questions, cloze fronts that leaked their answer). `old` must equal the
 * current front or the rewrite is refused.
 */
import fs from 'fs'
import { loadCardFiles, saveCardFile, type Card } from './lib/cards'
import { removeEmDashes } from './lib/em-dash'

/** Hand fixes: factual errors and the first half of multi-fact splits (second halves are inserted by card-structure.ts). */
const HAND: { file: string; i: number; expectFront: string; front?: string; back?: string }[] = [
  {
    file: 'prisma/flashcard-exports/ap-physics-1/dynamics.json', i: 15,
    expectFront: 'What is the friction force on an incline?',
    back: 'When only gravity, the normal force and friction act on the block, $N = mg\\cos\\theta$, so maximum static friction is $f_{s,max} = \\mu_s mg\\cos\\theta$ and kinetic friction is $f_k = \\mu_k mg\\cos\\theta$. In general use $f = \\mu N$ with the actual normal force.',
  },
  {
    file: 'prisma/flashcard-exports/ap-physics-1/dynamics.json', i: 17,
    expectFront: 'What is the normal force on an incline?',
    back: '$N = mg\\cos\\theta$ (less than $mg$) only when nothing else pushes or pulls perpendicular to the surface: just gravity, the normal force and friction along the incline. A push, a pull at an angle, or an accelerating incline changes $N$, so sum the perpendicular forces.',
  },
  {
    file: 'prisma/flashcard-exports/ap-physics-1/kinematics.json', i: 21,
    expectFront: 'What is the acceleration at the peak of projectile motion?',
    back: '$a = g$ ($9.8\\ \\text{m/s}^{2}$), directed downward (written $-g$ if up is positive). It is the same throughout the flight; at the peak only the vertical velocity is zero.',
  },
  {
    file: 'prisma/flashcard-exports/ap-physics-1/kinematics.json', i: 30,
    expectFront: 'How do you find the angle of a vector from its components?',
    back: '$\\theta = \\tan^{-1}(v_y / v_x)$ gives the angle only when $v_x > 0$ (quadrants I and IV). If $v_x < 0$, add $180^\\circ$. Check the signs of both components to place the vector in the right quadrant.',
  },
  {
    // split 1/2: pH (the pOH half is inserted by card-structure.ts)
    file: 'prisma/flashcard-exports/ap-chemistry/acids-bases.json', i: 0,
    expectFront: '(a) Calculate the pH of a solution with [H⁺] = 2.5 × 10⁻⁴ M. (b) Calculate the pOH. (c) Is this solution acidic, basic, or neutral?',
    front: 'What is the pH of a solution with [H⁺] = 2.5 × 10⁻⁴ M?',
    back: '**pH = 3.60**\n\npH = -log[H⁺] = -log(2.5 × 10⁻⁴) = 3.60. Below 7, so the solution is acidic.',
  },
  {
    // split 1/2: arithmetic ↔ linear (the geometric half is inserted by card-structure.ts)
    file: 'prisma/flashcard-exports/ap-precalculus/precalc-exponential-logarithmic.json', i: 47,
    expectFront: 'How are arithmetic and geometric sequences related to linear and exponential functions?',
    front: 'How is an arithmetic sequence related to a linear function?',
    back: 'An arithmetic sequence is a linear function whose inputs are whole numbers: the common difference $d$ is the slope. Any two terms determine it.',
  },
]

/** Cards that teach dash punctuation keep their dashes. */
const TEACHES_DASH = /\bdash(es)?\b/i

function main() {
  const args = process.argv.slice(2)
  const apply = args.includes('--apply')
  const rwIdx = args.indexOf('--rewrites')
  const rewriteFiles = rwIdx === -1 ? [] : args.slice(rwIdx + 1).filter((a) => !a.startsWith('--'))
  const files = loadCardFiles()
  const byFile = new Map(files.map((cf) => [cf.file, cf]))
  const touched = new Set<string>()
  const counts = { rewrites: 0, rewriteRefused: 0, hand: 0, emDashCards: 0, emDashes: 0 }
  const refused: string[] = []

  const card = (file: string, i: number): Card | undefined => byFile.get(file)?.cards[i]

  for (const rf of rewriteFiles) {
    for (const r of JSON.parse(fs.readFileSync(rf, 'utf8')) as { file: string; i: number; old: string; new: string }[]) {
      const c = card(r.file, r.i)
      if (!c || c.front !== r.old) { counts.rewriteRefused++; refused.push(`${r.file}#${r.i}`); continue }
      if (r.new === r.old) continue
      c.front = r.new
      touched.add(r.file)
      counts.rewrites++
    }
  }
  for (const h of HAND) {
    const c = card(h.file, h.i)
    if (!c) throw new Error(`hand fix target missing: ${h.file}#${h.i}`)
    if (c.front !== h.expectFront && c.front !== h.front) throw new Error(`hand fix front mismatch: ${h.file}#${h.i}: ${c.front}`)
    if (h.front) c.front = h.front
    if (h.back) c.back = h.back
    touched.add(h.file)
    counts.hand++
  }
  for (const cf of files) {
    for (const c of cf.cards) {
      if (TEACHES_DASH.test(`${c.front} ${c.back} ${c.hint ?? ''}`)) continue
      let hit = false
      for (const k of ['front', 'back', 'hint'] as const) {
        const v = c[k]
        if (typeof v !== 'string' || !v.includes('—')) continue
        const n = (v.match(/—/g) || []).length
        const nv = removeEmDashes(v)
        if (nv === v) continue
        counts.emDashes += n - (nv.match(/—/g) || []).length
        c[k] = nv
        hit = true
      }
      if (hit) { counts.emDashCards++; touched.add(cf.file) }
    }
  }
  if (apply) for (const f of touched) saveCardFile(byFile.get(f)!)
  console.log(`card-edits: ${apply ? 'APPLIED' : 'dry run'}`, JSON.stringify(counts), `files ${touched.size}`)
  if (refused.length) console.log('refused (front no longer matches):', refused.join(', '))
}

main()
