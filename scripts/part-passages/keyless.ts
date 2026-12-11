/**
 * Writes the passages of one series WITHOUT keys or explanations, for a blind
 * solve:  npx tsx scripts/part-passages/keyless.ts <lessonKeyPrefix> <outDir>
 * e.g. `mcat-es` → <outDir>/pp-mcat-es1-a.md … plus each svg as its own file.
 */
import { mkdirSync, writeFileSync } from 'fs'
import { join } from 'path'
import { PART_PASSAGES } from '../../src/data/mcat/part-passages'

const [prefix, outDir] = process.argv.slice(2)
if (!prefix || !outDir) throw new Error('usage: keyless.ts <lessonKeyPrefix> <outDir>')
mkdirSync(outDir, { recursive: true })
for (const p of PART_PASSAGES.filter((x) => x.lessonKey.startsWith(prefix))) {
  const out: string[] = [`# ${p.title}  (${p.id})`, '']
  let n = 0
  for (const b of p.blocks) {
    if ('text' in b) out.push(b.text, '')
    else {
      const f = b.figure
      out.push(`[${f.label}. ${f.caption}]`)
      if (f.table) out.push(f.table)
      if (f.chart) out.push('CHART DATA: ' + JSON.stringify(f.chart))
      if (f.svg) {
        const file = join(outDir, `${p.id}-fig${++n}.svg`)
        writeFileSync(file, f.svg.replace(/currentColor/g, '#222'))
        out.push(`DIAGRAM (svg file: ${file}). Description: ${f.alt}`)
      }
      out.push('')
    }
  }
  p.questions.forEach((q, i) => {
    out.push(`## Question ${i + 1}`, q.question, '', ...q.options.map((o, j) => `${'ABCD'[j]}. ${o}`), '')
  })
  writeFileSync(join(outDir, `${p.id}.md`), out.join('\n'))
  console.log(p.id, p.questions.length, 'questions')
}
