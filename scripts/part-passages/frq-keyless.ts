/**
 * Writes the end-of-lesson free-response questions of one series WITHOUT
 * scoring guidelines or sample answers, for a blind work-through:
 *   npx tsx scripts/part-passages/frq-keyless.ts <lessonKeyPrefix> <outDir>
 */
import { mkdirSync, writeFileSync } from 'fs'
import { join } from 'path'
import { PART_FRQS } from '../../src/data/ap-physics-2-frq/part-frqs'
import type { PartPassageFigure } from '../../src/data/mcat/part-passages/types'

const [prefix, outDir] = process.argv.slice(2)
if (!prefix || !outDir) throw new Error('usage: frq-keyless.ts <lessonKeyPrefix> <outDir>')
mkdirSync(outDir, { recursive: true })
for (const q of PART_FRQS.filter((x) => x.lessonKey.startsWith(prefix))) {
  let n = 0
  const fig = (f: PartPassageFigure): string[] => {
    const out = [`[${f.label}. ${f.caption}]`]
    if (f.table) out.push(f.table)
    if (f.chart) out.push('CHART DATA: ' + JSON.stringify(f.chart))
    if (f.svg) {
      const file = join(outDir, `${q.id}-fig${++n}.svg`)
      writeFileSync(file, f.svg.replace(/currentColor/g, '#222'))
      out.push(`DIAGRAM (svg file: ${file}). Description: ${f.alt}`)
    }
    return [...out, '']
  }
  const out: string[] = [`# ${q.title}  (${q.id}; type ${q.type}; ${q.parts.reduce((s, p) => s + p.rubric.length, 0)} points; ${q.minutes} min)`, '']
  for (const b of q.blocks) out.push(...('text' in b ? [b.text, ''] : fig(b.figure)))
  for (const p of q.parts) {
    out.push(`## ${p.label}  [${p.rubric.length} point${p.rubric.length === 1 ? '' : 's'}]`, p.prompt, '')
    if (p.figure) out.push(...fig(p.figure))
  }
  writeFileSync(join(outDir, `${q.id}.md`), out.join('\n'))
  console.log(q.id, q.type)
}
