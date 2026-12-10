/**
 * Checks authored MCAT diagnostic discretes (src/data/mcat-practice/diagnostic-discretes/*.json).
 *   npx tsx scripts/mcat-diagnostic-discretes/check.ts [file.json …]   # default: every file
 * Exit 1 on any error. Warnings (length tells, short stems) are printed but do not fail.
 */
import { readFileSync, readdirSync } from 'fs'
import path from 'path'
import katex from 'katex'

const DIR = path.join(process.cwd(), 'src/data/mcat-practice/diagnostic-discretes')
const topics = new Set<string>(JSON.parse(readFileSync(path.join(process.cwd(), 'scripts/mcat-diagnostic-tags/topics.json'), 'utf8')))
const files = process.argv.slice(2).length ? process.argv.slice(2) : readdirSync(DIR).filter((f) => f.endsWith('.json')).map((f) => path.join(DIR, f))

function mathProblems(text: string): string[] {
  const out: string[] = []
  if ((text.match(/(?<!\\)\$/g) ?? []).length % 2) out.push('unbalanced $')
  for (const m of text.matchAll(/\$([^$]+)\$/g)) {
    try { katex.renderToString(m[1], { throwOnError: true }) } catch (e) { out.push(`KaTeX: ${(e as Error).message.slice(0, 80)}`) }
  }
  return out
}

let errors = 0, warnings = 0
const ids = new Set<string>(), stems = new Set<string>()
for (const file of files) {
  const items = JSON.parse(readFileSync(file, 'utf8')) as Record<string, unknown>[]
  const keyPos = [0, 0, 0, 0], byTopic: Record<string, number> = {}, byDiff: Record<string, number> = {}
  const err = (id: unknown, msg: string) => { errors++; console.log(`  ERROR ${id}: ${msg}`) }
  const warn = (id: unknown, msg: string) => { warnings++; console.log(`  warn  ${id}: ${msg}`) }
  console.log(`${path.basename(file)}: ${items.length} items`)
  for (const q of items) {
    const { id, topic, difficulty, question, options, correctAnswer, explanation } = q as { id: string; topic: string; difficulty: string; question: string; options: string[]; correctAnswer: number; explanation: string }
    const extra = Object.keys(q).filter((k) => !['id', 'topic', 'difficulty', 'question', 'options', 'correctAnswer', 'explanation'].includes(k))
    if (extra.length) err(id, `unknown keys ${extra.join(',')}`)
    if (typeof id !== 'string' || !/^dd-[a-z]+-\d{2,3}$/.test(id)) { err(id, 'bad id'); continue }
    if (ids.has(id)) err(id, 'duplicate id'); ids.add(id)
    if (!topics.has(topic)) err(id, `unknown topic ${topic}`)
    if (!['easy', 'medium', 'hard'].includes(difficulty)) err(id, 'bad difficulty')
    if (!Array.isArray(options) || options.length !== 4 || options.some((o) => typeof o !== 'string' || !o.trim())) { err(id, 'needs 4 options'); continue }
    if (new Set(options.map((o) => o.trim().toLowerCase())).size !== 4) err(id, 'duplicate options')
    if (![0, 1, 2, 3].includes(correctAnswer)) { err(id, 'bad correctAnswer'); continue }
    if (typeof question !== 'string' || typeof explanation !== 'string') { err(id, 'missing text'); continue }
    const stem = question.replace(/\s+/g, ' ').trim().toLowerCase()
    if (stems.has(stem)) err(id, 'duplicate stem'); stems.add(stem)
    for (const t of [question, explanation, ...options]) {
      for (const p of mathProblems(t)) err(id, p)
      if (/—/.test(t)) err(id, 'em dash')
    }
    if (/\b(all|none) of the above\b|both [A-D] and [A-D]/i.test(options.join(' | '))) err(id, 'all/none/both option')
    if (/\b(option|choice|answer) [A-D]\b|\b\(?[A-D]\)? is (correct|wrong|incorrect)/.test(explanation)) err(id, 'explanation refers to a letter')
    if (explanation.length < 120) err(id, 'explanation too short')
    if (question.length < 110) warn(id, `short stem (${question.length} chars): is this application, not recall?`)
    const lens = options.map((o) => o.length), sorted = [...lens].sort((a, b) => b - a)
    if (lens[correctAnswer] === sorted[0] && sorted[0] > sorted[1] * 1.25 && sorted[0] - sorted[1] > 8) warn(id, 'key is clearly the longest option')
    if (sorted[0] > sorted[3] * 2.5 && sorted[0] > 40) warn(id, 'option lengths very uneven')
    keyPos[correctAnswer]++
    byTopic[topic] = (byTopic[topic] ?? 0) + 1
    byDiff[difficulty] = (byDiff[difficulty] ?? 0) + 1
  }
  console.log(`  key positions ${keyPos.join('/')}  difficulty ${JSON.stringify(byDiff)}`)
  for (const [t, n] of Object.entries(byTopic).sort()) console.log(`  ${String(n).padStart(3)} ${t}`)
  if (Math.max(...keyPos) > items.length * 0.36 && items.length >= 12) { warnings++; console.log('  warn  key positions are uneven') }
}
console.log(`${errors} error(s), ${warnings} warning(s)`)
if (errors) process.exit(1)
