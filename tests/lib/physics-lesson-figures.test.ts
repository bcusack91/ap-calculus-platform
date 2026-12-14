/**
 * Hand-drawn figures for the AP Physics 1 and AP Physics C lessons: every
 * exported drawing passes the lesson-figure rules, keeps to theme colours,
 * avoids em dashes in student-facing text, and is attached to a lesson.
 */
import { describe, it, expect } from 'vitest'
import { readdirSync, readFileSync } from 'fs'
import { join } from 'path'
import { figureProblems, type LessonFigureSpec } from '@/lib/lesson-figure'
import * as physics1 from '@/data/interactive-lessons/physics1-figures'
import * as physicsCMech from '@/data/interactive-lessons/physicsc-mech-figures'
import * as physicsCEm from '@/data/interactive-lessons/physicsc-em-figures'

const MODULES: Record<string, Record<string, unknown>> = {
  'physics1-figures': physics1,
  'physicsc-mech-figures': physicsCMech,
  'physicsc-em-figures': physicsCEm,
}

const LESSON_DIR = join(process.cwd(), 'src/data/interactive-lessons')

function specsOf(value: unknown): LessonFigureSpec[] {
  return (Array.isArray(value) ? value : [value]) as LessonFigureSpec[]
}

describe('physics lesson figures', () => {
  for (const [mod, exports] of Object.entries(MODULES)) {
    describe(mod, () => {
      const entries = Object.entries(exports)

      it('exports figures', () => {
        expect(entries.length).toBeGreaterThan(10)
      })

      for (const [name, value] of entries) {
        it(`${name} passes the figure rules`, () => {
          for (const [i, spec] of specsOf(value).entries()) {
            const where = `${name}[${i}]`
            expect(figureProblems(spec), where).toEqual([])
            expect(spec.alt.length, `${where} alt`).toBeGreaterThanOrEqual(40)
            for (const text of [spec.svg, spec.alt, spec.caption ?? '']) expect(text.includes('\u2014'), `${where} em dash`).toBe(false)
            // Theme colours only: no hex, rgb() or named colours in paint attributes.
            const paints = spec.svg.match(/(?:fill|stroke)="([^"]*)"/g) ?? []
            for (const p of paints) expect(p, where).toMatch(/="(currentColor|none)"$/)
            expect(spec.svg, where).not.toMatch(/#[0-9a-fA-F]{3,6}\b|rgb\(/)
          }
        })
      }

      it('every figure is attached to at least one lesson section', () => {
        const lessonFiles = readdirSync(LESSON_DIR).filter((f) => /^physics(1|c)-.*-part\d+\.ts$/.test(f))
        const used = new Set<string>()
        for (const f of lessonFiles) {
          const src = readFileSync(join(LESSON_DIR, f), 'utf8')
          const imp = src.match(new RegExp(`import \\{([^}]*)\\} from '\\./${mod}'`))
          if (imp) for (const n of imp[1].split(',')) used.add(n.trim())
        }
        const unused = entries.map(([n]) => n).filter((n) => !used.has(n))
        expect(unused).toEqual([])
      })
    })
  }
})
