/**
 * Pure helpers for the interactive text-lesson engine (lessons v2, site
 * review Dec 2026 Plan B). Everything here is render-time only: lesson data
 * files are never rewritten, so the authored content stays the source of truth.
 *
 *  - display transforms: the duplicated "# Topic / **Part N of M — …**" opener,
 *    in-part "Exit Quiz" blocks renamed "Part check" (the real 80% exit quiz
 *    keeps the name), and <details> worked examples turned try-first;
 *  - the module navigator: a label and a reading-time estimate per section;
 *  - the check loop: a missed question first sends the student back to the
 *    reading before it, and reveals the answer only after a second miss;
 *  - warm-ups: two retrieval questions from the previous part;
 *  - section-level resume, saved in localStorage per topic, part and variant.
 */
import { isCheckSectionType, isMcqSectionType, normalizeMcqSection, type NormalizedMcq } from '@/lib/lesson-section-schema'

type AnySection = { id?: string; type?: string; content?: string; title?: string; [key: string]: unknown }

// ── Display transforms ──────────────────────────────────────────────────────

const PART_LINE = /^\*\*\s*Part\s+(\d+)\s+of\s+(\d+)\s*(?:[—–:-]\s*(.*?))?\s*\*\*\s*$/i

/**
 * Most part files open with the topic's H1 and a bold "Part N of M — subtitle"
 * line. The page hero already shows the topic, so at render time the two lines
 * are dropped and the renderer shows a compact "Part N of M" heading instead.
 * Only that exact opener is touched; any other first line is left alone.
 */
export function stripPartOpener(content: string): { content: string; part?: number; of?: number; subtitle?: string } {
  if (!content) return { content }
  const lines = content.split('\n')
  let i = 0
  while (i < lines.length && !lines[i].trim()) i++
  const first = lines[i]?.trim() ?? ''
  let j = i
  let headingLine = -1
  if (/^#{1,2}\s+\S/.test(first)) {
    headingLine = i
    j = i + 1
    while (j < lines.length && !lines[j].trim()) j++
  }
  const m = (lines[j] ?? '').trim().match(PART_LINE)
  if (!m) return { content }
  const rest = lines.slice(j + 1)
  while (rest.length && !rest[0].trim()) rest.shift()
  const before = headingLine >= 0 ? lines.slice(0, headingLine) : lines.slice(0, j)
  const kept = [...before.filter((l) => l.trim()), ...rest].join('\n')
  const subtitle = m[3]?.trim().replace(/\s*[—–]\s*/g, ': ')
  return { content: kept, part: Number(m[1]), of: Number(m[2]), subtitle: subtitle || undefined }
}

const EXIT_QUIZ_TITLE = /^([ \t]*(?:#{1,6}[ \t]+)?(?:\*\*)?[ \t]*)(Final[ \t]+)?Exit[ \t]+Quiz\b(?:[ \t]*[—–:-][ \t]*)?/gim

/**
 * In-part blocks titled "Exit Quiz…" clash with the topic's real exit quiz
 * (the 80% gate), so they are shown as "Part check" ("Final part check" for
 * "Final Exit Quiz"). Only a line that STARTS with the title is renamed; a
 * dash after it becomes a colon.
 */
export function renamePartCheckTitles(text: string): string {
  if (!text || !/exit\s+quiz/i.test(text)) return text
  return text.replace(EXIT_QUIZ_TITLE, (match, lead: string, final: string | undefined) => {
    const rest = match.slice(lead.length).replace(/^(Final[ \t]+)?Exit[ \t]+Quiz/i, '')
    const sep = /[—–:-]/.test(rest) ? ': ' : rest.length > 0 && /\s$/.test(rest) ? ' ' : ''
    return `${lead}${final ? 'Final part check' : 'Part check'}${sep}`
  })
}

/**
 * ACT and MCAT worked examples are authored as
 *   <details><summary>Example 1: …</summary> **Question:** … **Solution:** … </details>
 * which hides the QUESTION too. Try-first: the title and question are shown,
 * and only the solution (everything from "**Solution:**" on) stays collapsed
 * behind "Show solution". A <details> block with no Question/Solution split is
 * left as it is (the renderer still styles it as a collapsible).
 */
export function tryFirstWorkedExamples(content: string): string {
  if (!content || !content.includes('<details')) return content
  return content.replace(/<details>\s*<summary>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/g, (whole, summary: string, body: string) => {
    const sol = body.search(/\*\*\s*(Solution|Answer|Worked solution)\s*:?\s*\*\*/i)
    if (sol < 0 || !/\*\*\s*Question\s*:?\s*\*\*/i.test(body.slice(0, sol))) return whole
    const title = summary.replace(/<\/?(b|strong)>/gi, '').trim()
    const question = body.slice(0, sol).trim()
    const solution = body.slice(sol).trim()
    return `\n<div class="lesson-worked-example">\n\n**${title}**\n\n${question}\n\n<details class="lesson-solution">\n<summary>Show solution</summary>\n\n${solution}\n\n</details>\n\n</div>\n`
  })
}

/** Every render-time content transform for one section, in order. */
export function prepareSectionForDisplay<S extends AnySection>(section: S): { section: S; opener?: { part?: number; of?: number; subtitle?: string } } {
  let opener: { part?: number; of?: number; subtitle?: string } | undefined
  let content = typeof section.content === 'string' ? section.content : section.content
  if (typeof content === 'string') {
    const stripped = stripPartOpener(content)
    if (stripped.part !== undefined) {
      opener = { part: stripped.part, of: stripped.of, subtitle: stripped.subtitle }
      content = stripped.content
    }
    content = tryFirstWorkedExamples(renamePartCheckTitles(content))
  }
  const title = typeof section.title === 'string' ? renamePartCheckTitles(section.title) : section.title
  if (content === section.content && title === section.title) return { section, opener }
  return { section: { ...section, content, title } as S, opener }
}

// ── Module navigator ────────────────────────────────────────────────────────

const WORDS_PER_MINUTE = 200

function plainWords(text: string): number {
  const t = text
    .replace(/<[^>]+>/g, ' ')
    .replace(/\$\$[\s\S]*?\$\$|\$[^$\n]*\$/g, ' math ')
    .replace(/[#*_`|>[\]()-]+/g, ' ')
    .trim()
  return t ? t.split(/\s+/).length : 0
}

/** Words a student reads in a section: its content plus any question text and options. */
export function sectionWords(section: AnySection): number {
  let words = typeof section.content === 'string' ? plainWords(section.content) : 0
  const mcq = normalizeMcqSection(section)
  if (mcq) for (const q of mcq.questions) words += plainWords(q.question) + plainWords(q.options.join(' '))
  const ex = section.exercise as { inputs?: { label?: string }[]; questions?: { question?: string; prompt?: string }[]; question?: string; dropdowns?: unknown[] } | undefined
  if (ex && !mcq) {
    for (const r of ex.inputs ?? []) words += plainWords(r?.label ?? '')
    for (const q of ex.questions ?? []) words += plainWords(q?.question ?? q?.prompt ?? '')
    if (typeof ex.question === 'string') words += plainWords(ex.question)
    for (const d of ex.dropdowns ?? []) words += plainWords(typeof d === 'string' ? d : String((d as { label?: string })?.label ?? ''))
  }
  return words
}

/**
 * Minutes for a section: reading at 200 words a minute, plus about half a
 * minute per question to answer.
 */
export function sectionMinutes(section: AnySection): number {
  const reading = sectionWords(section) / WORDS_PER_MINUTE
  const mcq = normalizeMcqSection(section)
  const ex = section.exercise as { inputs?: unknown[]; questions?: unknown[]; boxes?: number; dropdowns?: unknown[] } | undefined
  const questions = mcq
    ? mcq.questions.length
    : isCheckSectionType(section.type)
      ? Math.max(1, ex?.inputs?.length ?? ex?.questions?.length ?? ex?.dropdowns?.length ?? ex?.boxes ?? 1)
      : 0
  return reading + questions * 0.5
}

/** Whole minutes for display, never 0 for a non-empty list. */
export function displayMinutes(minutes: number): number {
  return Math.max(1, Math.round(minutes))
}

function cleanLabel(line: string): string {
  return line
    .replace(/^#{1,6}\s+/, '')
    .replace(/\*\*|__|`/g, '')
    .replace(/<[^>]+>/g, '')
    .replace(/\$([^$]*)\$/g, '$1')
    .replace(/\\[a-zA-Z]+/g, '')
    .replace(/[{}]/g, '')
    .replace(/\p{Extended_Pictographic}|️|‍/gu, '')
    .replace(/\s*[—–]\s*/g, ': ')
    .replace(/\s+/g, ' ')
    .trim()
}

/** A short label for a section in the navigator. */
export function sectionLabel(section: AnySection, index: number): string {
  const max = 60
  const clip = (s: string) => (s.length > max ? `${s.slice(0, max - 1).trimEnd()}…` : s)
  if (typeof section.title === 'string' && section.title.trim()) return clip(cleanLabel(renamePartCheckTitles(section.title)))
  const content = typeof section.content === 'string' ? stripPartOpener(renamePartCheckTitles(section.content)).content : ''
  const lines = content.split('\n').map((l) => l.trim()).filter(Boolean)
  const heading = lines.find((l) => /^#{1,6}\s+\S/.test(l))
  const bold = lines.length > 0 && /^\*\*[^*]+\*\*/.test(lines[0]) ? lines[0].match(/^\*\*([^*]+)\*\*/)?.[1] : undefined
  const pick = heading ?? bold
  if (pick && cleanLabel(pick)) return clip(cleanLabel(pick))
  if (isMcqSectionType(section.type)) {
    const q = normalizeMcqSection(section)?.questions[0]?.question
    if (q && cleanLabel(q)) return clip(`Check: ${cleanLabel(q)}`)
    return 'Check'
  }
  if (isCheckSectionType(section.type)) return 'Practice'
  if (lines[0] && cleanLabel(lines[0])) return clip(cleanLabel(lines[0]))
  return `Section ${index + 1}`
}

export type NavState = 'done' | 'current' | 'skipped' | 'todo' | 'locked'

/**
 * The navigator state of every section. A section past the first unfinished
 * check is locked (the Next button would not get there either); a reading
 * step left behind without being finished is "skipped".
 */
export function navStates(sections: readonly AnySection[], completed: ReadonlySet<number>, current: number): NavState[] {
  let gate = sections.length
  for (let i = 0; i < sections.length; i++) {
    if (isCheckSectionType(sections[i].type) && !completed.has(i)) { gate = i; break }
  }
  return sections.map((_, i) => {
    if (i === current) return 'current'
    if (completed.has(i)) return 'done'
    if (i > gate && i > current) return 'locked'
    if (i < current) return 'skipped'
    return 'todo'
  })
}

// ── Check loop ──────────────────────────────────────────────────────────────

/**
 * One multiple-choice question's state in the check loop (the video
 * player's rule): a first miss offers "Reread this section" and a second
 * try; a second miss reveals the answer. The answer and explanation show only
 * once the question is `correct` or `revealed`, and only those two states let
 * the section complete.
 */
export interface McqCheckState {
  status: 'open' | 'retry' | 'correct' | 'revealed'
  /** Options picked wrong so far (crossed out on the retry). */
  wrong: number[]
  /** The last option picked. */
  picked: number | null
  /** Right on the very first pick. */
  firstTry: boolean
}

export const MCQ_OPEN: McqCheckState = { status: 'open', wrong: [], picked: null, firstTry: false }

export function answerMcq(state: McqCheckState, picked: number, correctIndex: number): McqCheckState {
  if (state.status === 'correct' || state.status === 'revealed') return state
  if (state.wrong.includes(picked)) return state
  if (picked === correctIndex) return { status: 'correct', wrong: state.wrong, picked, firstTry: state.status === 'open' }
  if (state.status === 'open') return { status: 'retry', wrong: [picked], picked, firstTry: false }
  return { status: 'revealed', wrong: [...state.wrong, picked], picked, firstTry: false }
}

export function mcqSettled(state: McqCheckState | undefined): boolean {
  return !!state && (state.status === 'correct' || state.status === 'revealed')
}

/** The reading to go back to from a check: the nearest earlier text or figure step. */
export function rereadTarget(sections: readonly AnySection[], index: number): number | null {
  for (let i = index - 1; i >= 0; i--) {
    const t = sections[i]?.type
    if (t === 'text' || t === 'figure') return i
  }
  return null
}

// ── Warm-up ─────────────────────────────────────────────────────────────────

function hash(seed: string): number {
  let h = 5381
  for (let i = 0; i < seed.length; i++) h = ((h << 5) + h + seed.charCodeAt(i)) | 0
  return h >>> 0
}

/**
 * Up to `count` retrieval questions for the start of a part, drawn from the
 * PREVIOUS part's own multiple-choice checks (stable per seed, so a reload
 * asks the same ones). Questions that lean on a figure or on "the passage" are
 * skipped, because the warm-up shows the stem alone.
 */
export function pickWarmupQuestions(previousSections: readonly AnySection[], seed: string, count = 2): NormalizedMcq[] {
  const pool: NormalizedMcq[] = []
  for (const s of previousSections) {
    if (s.figure) continue
    const mcq = normalizeMcqSection(s)
    if (!mcq) continue
    for (const q of mcq.questions) {
      if (!q.question.trim() || q.options.length < 2) continue
      if (/\b(figure|graph|diagram|table|passage|excerpt|above|below|shown)\b/i.test(q.question)) continue
      pool.push(q)
    }
  }
  if (pool.length <= count) return pool
  let h = hash(seed)
  const idx = pool.map((_, i) => i)
  for (let i = idx.length - 1; i > 0; i--) {
    h = (Math.imul(h, 1664525) + 1013904223) >>> 0
    const j = h % (i + 1)
    ;[idx[i], idx[j]] = [idx[j], idx[i]]
  }
  return idx.slice(0, count).sort((a, b) => a - b).map((i) => pool[i])
}

// ── Section-level resume (localStorage) ─────────────────────────────────────

const RESUME_PREFIX = 'lessonSections:'

/** `owner`: the student's id, or null signed out. A shared computer holds one place per student. */
export function sectionProgressKey(topicSlug: string, part: number, variant: number, owner: string | null): string {
  return `${RESUME_PREFIX}${owner ?? 'guest'}:${topicSlug}:p${part}:v${variant}`
}

/** Stable keys for sections: the authored id, else the position. */
export function sectionKeys(sections: readonly AnySection[]): string[] {
  return sections.map((s, i) => (typeof s.id === 'string' && s.id ? s.id : `#${i}`))
}

export function loadSectionProgress(key: string): string[] {
  try {
    const raw = typeof window !== 'undefined' ? window.localStorage.getItem(key) : null
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : []
  } catch {
    return []
  }
}

/** Adds finished sections to the saved set (never removes; see clearSectionProgress). */
export function saveSectionProgress(key: string, doneKeys: readonly string[]): void {
  if (doneKeys.length === 0) return
  try {
    const merged = Array.from(new Set([...loadSectionProgress(key), ...doneKeys]))
    window.localStorage.setItem(key, JSON.stringify(merged))
  } catch {}
}

/** Forget a topic's saved sections (all parts and variants), e.g. before a review run. */
export function clearSectionProgress(topicSlug: string, owner: string | null): void {
  try {
    const prefix = `${RESUME_PREFIX}${owner ?? 'guest'}:${topicSlug}:`
    for (let i = window.localStorage.length - 1; i >= 0; i--) {
      const k = window.localStorage.key(i)
      if (k && k.startsWith(prefix)) window.localStorage.removeItem(k)
    }
  } catch {}
}

/** Where to resume: the first section not finished (0 when none or all are). */
export function resumeIndex(sectionCount: number, done: ReadonlySet<number>): number {
  if (done.size === 0) return 0
  for (let i = 0; i < sectionCount; i++) if (!done.has(i)) return i
  return 0
}

/** Where the parts an entrance quiz tested out are kept on this device, per student. */
export function entranceMasteryKey(topicSlug: string, owner: string | null): string {
  return `entranceQuiz_${owner ?? 'guest'}_${topicSlug}`
}

// ── Read aloud ──────────────────────────────────────────────────────────────

/** The text a section reads aloud: its content, then any question and options. */
export function sectionSpeechText(section: AnySection): string {
  const parts: string[] = []
  if (typeof section.content === 'string') parts.push(section.content)
  const mcq = normalizeMcqSection(section)
  if (mcq) {
    for (const q of mcq.questions) {
      // Options are shuffled on screen, so they are read without letters.
      parts.push(q.question, ...q.options)
    }
  }
  return parts.filter(Boolean).join('\n\n')
}
