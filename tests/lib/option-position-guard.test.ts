import { describe, expect, it } from 'vitest'
import fs from 'fs'
import path from 'path'
import ts from 'typescript'
import { optionPositionHits } from '../../scripts/act-rebuild/option-position'

/**
 * Options are shuffled on screen, so a stem or explanation may not name an
 * option by its position ("the last choice") or letter ("option B"): quote the
 * option instead. Covers every question pool outside the ACT course, which has
 * its own test (act-option-position.test.ts).
 */
const DATA = path.resolve(__dirname, '../../src/data')
const POOLS = ['competitive-questions', 'exit-quizzes', 'entrance-quizzes', 'ap-diagnostic-v2', 'mcat/full-length', 'mcat/passages', 'unit-tests']

/** Phrases that match the pattern but do not point at an answer option: [file, phrase]. */
const ALLOWED: [string, string][] = [
  ['competitive-questions/ap-calculus-bc-bank.ts', 'inappropriate as a first choice here'],
  ['competitive-questions/ap-english-lang-bank.ts', 'ignoring middle options such as hybrid'],
  ['competitive-questions/ap-us-gov-bank.ts', 'a more viable second choice'],
  ['exit-quizzes/ap-english-language.ts', 'A third answers critics'],
  ['exit-quizzes/ap-microeconomics.ts', 'a park as their second choice'],
  // Wrong answers that are themselves bad advice about answer positions.
  ['exit-quizzes/sat-finding-textual-evidence.ts', 'only the first and last options'],
  ['exit-quizzes/sat-time-management.ts', 'only at the first and last answer choices'],
  // "Option A" is what the people in a survey chose.
  ['exit-quizzes/sat-probability-two-way-tables.ts', 'prefer option A'],
  ['exit-quizzes/sat-probability-two-way-tables.ts', 'chose option A'],
  ['entrance-quizzes/mcat-psychology-behavior-mcat.ts', 'first-choice residency'],
  ['entrance-quizzes/mcat-test-day-strategy-mcat.ts', 'Ruling out a second choice'],
  ['mcat/full-length/fl1-cars-b.ts', 'argues for a third alternative'],
  ['mcat/passages/cars-language-education.ts', 'a third answer'],
  ['mcat/passages/psych-soc-discretes-2.ts', '30-second distractor task'],
  ['interactive-lessons/extra/ratio-root-tests.ts', 'most natural first choice'],
  // These two ask about a worked example whose lettered choices are printed above them.
  ['interactive-lessons/mcat-mcat-cars-passages-mcat-part7.ts', 'Option (D) may be true in reality'],
  ['interactive-lessons/mcat-mcat-cars-passages-mcat-part7.ts', 'why is choice (A)'],
  // Choices that belong to the scenario in the question.
  ['flashcard-checks/generated/mcat-cars-reasoning-fallacies-mcat.json', 'a third choice is available'],
  ['flashcard-checks/generated/mcat-cars-reasoning-mcat.json', 'the chair adopts a third option'],
  ['flashcard-checks/generated/mcat-cars-strategy-elimination-mcat.json', 'the second choice adds a country'],
  ['flashcard-checks/generated/mcat-cars-strategy-elimination-mcat.json', 'The first choice says only what the passage says'],
  ['flashcard-checks/generated/mcat-physics-electricity-optics-mcat.json', 'one-third answer'],
  ['flashcard-checks/generated/mcat-test-day-strategy-format-scoring-mcat.json', 'rule out a third option'],
  ['flashcard-checks/generated/sat-effective-language-use-core-skills.json', 'saw that the first choice was true'],
]

function filesIn(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name)
    if (e.isDirectory()) return filesIn(p)
    return /\.(ts|json)$/.test(e.name) && !e.name.startsWith('act-') ? [p] : []
  })
}

const withoutComments = (src: string) => src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '')

const used = new Set<string>()
const isAllowed = (rel: string, hit: string) => {
  const ok = ALLOWED.find(([f, phrase]) => f === rel && hit.includes(phrase))
  if (ok) used.add(ok.join('|'))
  return !!ok
}

function offenders(pool: string): string[] {
  return filesIn(path.join(DATA, pool)).flatMap((file) => {
    const rel = path.relative(DATA, file)
    return optionPositionHits(withoutComments(fs.readFileSync(file, 'utf8')))
      .filter((hit) => !isAllowed(rel, hit))
      .map((hit) => `${rel}: ${hit}`)
  })
}

/**
 * Hits in the stems and explanations of a lesson's multiple-choice questions.
 * Slides and worked examples keep their order, so only objects with `options`
 * and `correctAnswer` count. Only files with a hit anywhere are parsed (speed).
 */
function lessonOffenders(file: string): string[] {
  const src = fs.readFileSync(file, 'utf8')
  if (optionPositionHits(src).length === 0) return []
  const rel = path.relative(DATA, file)
  const found: string[] = []
  const visit = (node: ts.Node) => {
    if (ts.isObjectLiteralExpression(node)) {
      const field = (name: string) =>
        node.properties.find((p): p is ts.PropertyAssignment => ts.isPropertyAssignment(p) && p.name.getText().replace(/['"]/g, '') === name)?.initializer
      if (field('options') && field('correctAnswer')) {
        for (const name of ['question', 'explanation']) {
          const value = field(name)
          if (value) found.push(...optionPositionHits(value.getText()).filter((h) => !isAllowed(rel, h)).map((h) => `${rel}: ${h}`))
        }
      }
    }
    ts.forEachChild(node, visit)
  }
  visit(ts.createSourceFile(file, src, ts.ScriptTarget.Latest, true))
  return found
}

describe('questions outside the ACT course never name an option by its position', () => {
  for (const pool of POOLS) {
    it(pool, () => {
      expect(filesIn(path.join(DATA, pool)).length).toBeGreaterThan(5)
      expect(offenders(pool)).toEqual([])
    })
  }

  it('interactive lessons', () => {
    const files = filesIn(path.join(DATA, 'interactive-lessons'))
    expect(files.length).toBeGreaterThan(1000)
    expect(files.flatMap(lessonOffenders)).toEqual([])
  }, 30_000)

  it('flashcard checks', () => {
    const dir = 'flashcard-checks/generated'
    const found: string[] = []
    let count = 0
    for (const file of filesIn(path.join(DATA, dir))) {
      if (/-act\.json$|index\.json$/.test(file)) continue
      const rel = path.relative(DATA, file)
      const cards = JSON.parse(fs.readFileSync(file, 'utf8')) as [string, { question: string; explanation: string }[]][]
      for (const [, questions] of cards) {
        for (const q of questions) {
          count++
          for (const h of [q.question, q.explanation].flatMap(optionPositionHits)) if (!isAllowed(rel, h)) found.push(`${rel}: ${h}`)
        }
      }
    }
    expect(count).toBeGreaterThan(10_000)
    expect(found).toEqual([])
  }, 30_000)

  it('the allow-list has no stale entries', () => {
    expect(ALLOWED.map((a) => a.join('|')).filter((k) => !used.has(k))).toEqual([])
  })
})
