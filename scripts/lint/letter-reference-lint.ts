/**
 * Letter-reference lint for multiple-choice banks, pools and forms.
 *
 * Almost every student-facing MC surface shuffles options at display time
 * (competitive matches via competitive-utils.ts, FullLengthPracticeExam.tsx,
 * every *-diagnostic and *-daily-question page, exit/entrance quizzes, unit
 * tests). Once options move, anything that names an option by its LETTER or
 * by its position is wrong:
 *   - composite options: "Both A and C", "Neither A nor B", "All of the above"
 *   - explanations: "Option B is wrong", "choice (C)", "(A) ignores friction",
 *     "the second option"
 * Name options by their content instead.
 *
 * Surfaces that render AUTHORED order are allowlisted (letters are correct
 * there): the MCAT passage runner, MCAT full-length forms and end-of-part
 * passages (src/data/mcat/**), and Assembling Objects items whose options are
 * "Figure 1..4" / "Figure A..D" (keepsAuthoredOrder in shuffle-options.ts).
 *
 * Usage: npx tsx scripts/lint/letter-reference-lint.ts [file|dir ...]
 * With no arguments it scans the default roots below. Exit code 1 on hits.
 */
import fs from 'fs'
import path from 'path'
import ts from 'typescript'

export type LetterRefKind = 'composite-option' | 'explanation-letter'

export interface LetterRefHit {
  /** Path relative to the repo root, forward slashes. */
  file: string
  line: number
  kind: LetterRefKind
  /** The offending option or the matched fragment of the explanation. */
  text: string
}

const REPO_ROOT = path.resolve(__dirname, '..', '..')

/** Where MC banks, pools and forms live (relative to the repo root). */
export const DEFAULT_ROOTS: string[] = [
  'src/data/competitive-questions',
  'src/data/exit-quizzes',
  'src/data/entrance-quizzes',
  'src/data/unit-tests',
  'src/data/mini-boss-questions',
  'src/data/ap-diagnostic-v2',
  'src/data/mcat-practice',
  'src/data/mcat',
  'src/data/flashcard-checks',
]

/** Top-level src/data entries matched by name (practice forms, diagnostics, daily questions, passages). */
const TOP_LEVEL_PATTERNS: RegExp[] = [
  /-practice$/, // directories of practice forms
  /-diagnostic\.ts$/,
  /-daily-question\.ts$/,
  /^sat-passages(-\d+)?\.ts$/,
  /^sat-grid-in\.ts$/,
  /^graphical-questions\.ts$/,
]

/**
 * Surfaces that render options in AUTHORED order, so letter references are
 * correct there. Verified 2026-12-14: MCATPassageRunner, PartBlocks /
 * part-passage.ts and MCATSectionLibrary never shuffle.
 */
export const NON_SHUFFLING_PREFIXES: string[] = ['src/data/mcat/']

// ── patterns ────────────────────────────────────────────────────────────────

const L = '[A-E]'
/** An option that is itself a letter composite or a positional catch-all. */
const COMPOSITE_OPTION: RegExp[] = [
  new RegExp(`\\b(Both|Neither|Either)\\s+\\(?${L}\\)?\\s*(,\\s*\\(?${L}\\)?\\s*)*(and|nor|or|&)\\s+\\(?${L}\\)?(?![\\w'’])`),
  new RegExp(`^\\s*\\(?${L}\\)?\\s*(,\\s*\\(?${L}\\)?\\s*)*(and|&)\\s+\\(?${L}\\)?(\\s+only)?\\s*[.!]?\\s*$`),
  /\b(all|none|both|neither|any) of the (above|previous|preceding)\b/i,
  new RegExp(`\\b(options?|choices?|answers?)\\s+\\(?${L}\\)?(\\s*(,|and|or)\\s*\\(?${L}\\)?)*\\s*(is|are)\\s+(correct|true|right)`, 'i'),
]

/** Explanation fragments that point at an option by letter or position. */
const EXPLANATION_LETTER: RegExp[] = [
  // Case-sensitive letter so "a choice a student makes" never matches.
  new RegExp(`\\b([Oo]ptions?|[Cc]hoices?|[Aa]nswers?|[Aa]nswer [Cc]hoices?|OPTION|CHOICE)\\s+\\(?${L}\\)?(?![\\w'’-])`),
  // A bare "(B)" only where it stands for an option: at the start, after punctuation, or after a
  // verb like "is"/"matches". "adenine (A)" or "f(B)" are content.
  new RegExp(`(?:^|[.;:!?,]\\s*|\\b(?:is|in|and|or|so|not|than|match|matches|picks?|chose|choosing|select|selects)\\s+)\\(${L}\\)(?!\\s*[=+\\-×*/^]|\\w)`),
  // "the first option" is positional; "a second choice" (= another one) is not.
  /(?<!\b[Aa]n? )\b(first|second|third|fourth|last|final) (option|choice|answer choice)\b/i,
  /\b(all|none|both|neither) of the (above|previous|preceding)\b/i,
]

/**
 * A stem that labels things with capital letters ("Student A", "Sample B",
 * "event A", "matrix A", "points A and B") makes letters content, not
 * positions. Such items are skipped for the ambiguous patterns.
 */
const STEM_LABELS = new RegExp(
  `(\\b[A-Za-z]+\\s+${L}\\b(?!['’])|["']${L}["']|\\b${L}\\s*(and|,|or|&)\\s*${L}\\b|\\b${L}\\s*[=:→]|\\bP\\(\\s*${L})`,
)

// ── file collection ─────────────────────────────────────────────────────────

const toRel = (abs: string) => path.relative(REPO_ROOT, abs).split(path.sep).join('/')

function walk(abs: string, out: string[]) {
  let st: fs.Stats
  try {
    st = fs.statSync(abs)
  } catch {
    return
  }
  if (st.isDirectory()) {
    for (const name of fs.readdirSync(abs)) {
      // iCloud duplicates ("name 2.ts") are never real sources.
      if (name.startsWith('.') || name === 'node_modules' || / 2(\.\w+)?$/.test(name)) continue
      walk(path.join(abs, name), out)
    }
  } else if (/\.(ts|tsx)$/.test(abs) && !/\.(test|spec)\.tsx?$/.test(abs) && !abs.endsWith('.d.ts')) {
    out.push(abs)
  }
}

export function defaultFiles(): string[] {
  const out: string[] = []
  for (const r of DEFAULT_ROOTS) walk(path.join(REPO_ROOT, r), out)
  const dataDir = path.join(REPO_ROOT, 'src/data')
  for (const name of fs.readdirSync(dataDir)) {
    if (TOP_LEVEL_PATTERNS.some((re) => re.test(name))) walk(path.join(dataDir, name), out)
  }
  return [...new Set(out)].sort()
}

// ── scanning ────────────────────────────────────────────────────────────────

const STEM_KEYS = new Set(['question', 'stem', 'prompt', 'q', 'text'])
const EXPLANATION_KEYS = new Set(['explanation', 'rationale', 'solution', 'feedback'])
const OPTION_KEYS = new Set(['options', 'choices', 'answers'])

function literalText(node: ts.Node | undefined): string | null {
  if (!node) return null
  if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) return node.text
  if (ts.isTemplateExpression(node)) {
    return node.head.text + node.templateSpans.map((s) => '${}' + s.literal.text).join('')
  }
  return null
}

function propName(p: ts.ObjectLiteralElementLike): string | null {
  if (!ts.isPropertyAssignment(p)) return null
  const n = p.name
  if (ts.isIdentifier(n) || ts.isStringLiteral(n)) return n.text
  return null
}

function keepsAuthoredOrder(options: string[]): boolean {
  if (options.length < 2) return false
  return (
    options.every((o, i) => o === `Figure ${i + 1}`) ||
    options.every((o, i) => o === `Figure ${String.fromCharCode(65 + i)}`)
  )
}

/** Strip math spans so "$P(A)$" or "$f(B)$" never reads as a letter reference. */
const stripMath = (s: string) => s.replace(/\$\$[\s\S]*?\$\$|\$[^$]*\$/g, ' ')

export function scanSource(relFile: string, source: string): LetterRefHit[] {
  if (NON_SHUFFLING_PREFIXES.some((p) => relFile.startsWith(p))) return []
  const sf = ts.createSourceFile(relFile, source, ts.ScriptTarget.Latest, true)
  const hits: LetterRefHit[] = []
  const lineOf = (n: ts.Node) => sf.getLineAndCharacterOfPosition(n.getStart(sf)).line + 1
  const seen = new Set<ts.Node>()

  const checkOptions = (arr: ts.ArrayLiteralExpression, stem: string) => {
    if (seen.has(arr)) return
    seen.add(arr)
    const texts = arr.elements.map((e) => literalText(e))
    const strs = texts.filter((t): t is string => t !== null)
    if (strs.length < 2 || keepsAuthoredOrder(strs)) return
    const labelled = STEM_LABELS.test(stripMath(stem))
    arr.elements.forEach((el, i) => {
      const t = texts[i]
      if (t === null) return
      const clean = stripMath(t)
      // "of the above" is positional whatever the stem says; letter composites only when the stem has no letter labels.
      const patterns = labelled ? [COMPOSITE_OPTION[2]] : COMPOSITE_OPTION
      if (patterns.some((re) => re.test(clean))) {
        hits.push({ file: relFile, line: lineOf(el), kind: 'composite-option', text: t })
      }
    })
  }

  const visit = (node: ts.Node) => {
    if (ts.isObjectLiteralExpression(node)) {
      let stem = ''
      let optionsArr: ts.ArrayLiteralExpression | null = null
      const explanations: ts.Node[] = []
      for (const p of node.properties) {
        const name = propName(p)
        if (!name || !ts.isPropertyAssignment(p)) continue
        if (STEM_KEYS.has(name)) stem += ' ' + (literalText(p.initializer) ?? '')
        if (OPTION_KEYS.has(name) && ts.isArrayLiteralExpression(p.initializer)) optionsArr = p.initializer
        if (EXPLANATION_KEYS.has(name)) explanations.push(p.initializer)
        // Passage-style items carry the context the letters may refer to.
        if (name === 'passage' || name === 'context' || name === 'setup') stem += ' ' + (literalText(p.initializer) ?? '')
      }
      if (optionsArr) {
        const opts = optionsArr.elements.map((e) => literalText(e)).filter((t): t is string => t !== null)
        if (!keepsAuthoredOrder(opts)) {
          checkOptions(optionsArr, stem)
          const labelled = STEM_LABELS.test(stripMath(stem + ' ' + opts.join(' | ')))
          for (const ex of explanations) {
            const t = literalText(ex)
            if (!t) continue
            const clean = stripMath(t)
            const patterns = labelled ? [EXPLANATION_LETTER[0], EXPLANATION_LETTER[2], EXPLANATION_LETTER[3]] : EXPLANATION_LETTER
            for (const re of patterns) {
              const m = clean.match(re)
              if (m) {
                hits.push({ file: relFile, line: lineOf(ex), kind: 'explanation-letter', text: m[0] })
                break
              }
            }
          }
        }
      }
    } else if (ts.isArrayLiteralExpression(node) && node.elements.length >= 3) {
      // Options passed positionally to a helper, e.g. q('stem', ['a', 'b', 'c', 'd'], 1, '...').
      const parent = node.parent
      if (parent && ts.isCallExpression(parent)) {
        const stemArg = parent.arguments.map((a) => literalText(a)).find((t) => t !== null) ?? ''
        checkOptions(node, stemArg)
      }
    }
    ts.forEachChild(node, visit)
  }
  visit(sf)
  return hits
}

export function scanFiles(absFiles: string[]): LetterRefHit[] {
  const hits: LetterRefHit[] = []
  for (const abs of absFiles) hits.push(...scanSource(toRel(abs), fs.readFileSync(abs, 'utf8')))
  return hits
}

/** Stable identity for a hit that survives line shifts. */
export const hitKey = (h: LetterRefHit) => `${h.file}::${h.kind}::${h.text}`

// ── baseline (known hits, shrink-only) ──────────────────────────────────────

/**
 * Hits that existed when the lint landed (2026-12-14), in files other
 * workstreams own. The test fails only on hits BEYOND this list; fixing a
 * listed hit never fails it. Regenerate (shrinking only) with --write-baseline.
 */
export const BASELINE_PATH = path.join(__dirname, 'letter-reference-baseline.json')

export function loadBaseline(): Record<string, number> {
  if (!fs.existsSync(BASELINE_PATH)) return {}
  return (JSON.parse(fs.readFileSync(BASELINE_PATH, 'utf8')) as { counts: Record<string, number> }).counts
}

function countByKey(hits: LetterRefHit[]): Record<string, number> {
  const counts: Record<string, number> = {}
  for (const h of hits) counts[hitKey(h)] = (counts[hitKey(h)] ?? 0) + 1
  return counts
}

/** Hits not covered by the baseline (a key seen more often than its baseline count is new). */
export function newHits(hits: LetterRefHit[], baseline: Record<string, number>): LetterRefHit[] {
  const used: Record<string, number> = {}
  return hits.filter((h) => {
    const k = hitKey(h)
    used[k] = (used[k] ?? 0) + 1
    return used[k] > (baseline[k] ?? 0)
  })
}

// ── CLI ─────────────────────────────────────────────────────────────────────

if (require.main === module) {
  const args = process.argv.slice(2)
  const writeBaseline = args.includes('--write-baseline')
  const paths = args.filter((a) => !a.startsWith('--'))
  const files: string[] = []
  if (paths.length === 0) files.push(...defaultFiles())
  else for (const a of paths) walk(path.resolve(a), files)
  const hits = scanFiles(files)
  if (writeBaseline) {
    const counts = countByKey(hits)
    const sorted = Object.fromEntries(Object.entries(counts).sort(([a], [b]) => a.localeCompare(b)))
    fs.writeFileSync(
      BASELINE_PATH,
      JSON.stringify({ note: 'Known letter references to fix; shrink-only. See scripts/lint/letter-reference-lint.ts.', counts: sorted }, null, 2) + '\n',
    )
    console.log(`Wrote ${hits.length} baseline hit(s) to ${toRel(BASELINE_PATH)}.`)
    process.exit(0)
  }
  const fresh = new Set(newHits(hits, loadBaseline()))
  for (const h of hits) console.log(`${fresh.has(h) ? 'NEW ' : '    '}${h.file}:${h.line}  [${h.kind}]  ${h.text.slice(0, 140)}`)
  console.log(
    `\n${hits.length} letter reference(s) in ${new Set(hits.map((h) => h.file)).size} file(s), ${fresh.size} not in the baseline; scanned ${files.length} file(s).`,
  )
  process.exit(fresh.size ? 1 : 0)
}
