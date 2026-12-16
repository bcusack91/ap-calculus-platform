import { prisma } from '@/lib/prisma'
import { filterSectionsForYield, stripLowYield } from '@/lib/lesson-yield'
import { generateExitQuiz } from '@/data/exit-quizzes'
import { shuffleOptions } from '@/lib/shuffle-options'
import { bestSegment, termsOf } from '@/lib/text-terms'
import type { SlideVideo } from '@/lib/slide-video'
export type { SlideVideo } from '@/lib/slide-video'
export { slideVideoProblems } from '@/lib/slide-video'

/**
 * Auto-generated in-class slide decks (owner spec, Aug 2026: ~25 slides ≈ one
 * 45–60 min teaching block following the natural teaching arc — 1–2 intro
 * slides on what will be covered, then repeating beats of 3–4 concept/equation
 * slides → worked example(s) → a poll on what was JUST taught, closing with
 * the exit-quiz handoff).
 *
 * Content slides come from the topic's lesson markdown (Topic.textContent —
 * clean `##`-sectioned markdown with $…$ LaTeX, rendered client-side through
 * MathText). Poll slides draw multiple-choice questions from the SAME
 * exit-quiz pool the topic's credit loop uses, so in-class polling previews
 * exactly what homework will grade.
 *
 * ORDERING INVARIANT: a poll may only appear AFTER the content that teaches
 * its concepts. Each poll/example is term-overlap-scored against every
 * content segment and placed after its best match; anything that can't be
 * confidently matched goes to a "review" run at the END of the deck (by then
 * everything has been presented), never before the material. This replaced
 * the original even-interleave, which could ask about e.g. circuit current
 * before circuits had been introduced.
 */

/**
 * A slide's picture: a hand-drawn inline SVG (same shape and rules as a lesson
 * figure; gated by isSafeSvg at render), or a looping `video`. When `video` is
 * set it is shown instead, and `svg` (may be empty) is only a fallback.
 */
export type SlideFigure = { svg: string; alt: string; caption?: string; video?: SlideVideo }

export type Slide =
  | { kind: 'title'; title: string; subtitle: string }
  | { kind: 'content'; title: string; blocks: string[]; figure?: SlideFigure; layout?: 'side' | 'full' | 'grid' }
  | { kind: 'poll'; question: string; options: string[]; correctIndex: number; explanation: string }
  | { kind: 'quiz'; topicSlug: string; title: string }

// Owner (Oct 2026): ~22 slides left out too much of a 4-part lesson for the
// exit quiz that follows; decks now run to ~35–40 (28 content + up to 8 polls
// + title, agenda, worked examples and the closing quiz slide).
const MAX_CONTENT_SLIDES = 28
const MAX_POLLS = 8
/**
 * Polls per deck, however many parts the lesson has: five-part lessons grew
 * to 24 checks, and with their worked examples a 90-minute class could not
 * get through them (owner, 2026-11-04: cap as physics, 16).
 */
const MAX_DECK_POLLS = 16
/**
 * Owner, 2026-12-07: polls must not be exit-quiz questions (the class would
 * see the quiz and its answers before sitting it). A lesson with at least this
 * many multiple-choice practice questions of its own that are not in the
 * topic's exit-quiz pool takes ALL its polls from them. A lesson with fewer
 * (its exit quiz is built from the lesson's own questions, or it has none)
 * still polls from the pool until it is given practice questions.
 */
export const MIN_OWN_POLLS = 6

/**
 * Owner, 2026-12-07 (reviewing the SAT decks): a poll must come AFTER the
 * slides that teach its problem type, test what was just taught, and arrive
 * as a set of two every 6 to 10 slides.
 *
 * A lesson's own practice questions already sit where the lesson teaches them
 * (each quiz section follows the text it checks), so they are anchored to that
 * place instead of being matched to slides by vocabulary: a question can only
 * appear once the last slide of the text section before it has been shown.
 */
export const POLL_SET_SIZE = 2
export const POLL_GAP_MIN = 6
export const POLL_GAP_MAX = 10

export type AnchoredPoll<P> = {
  poll: P
  /** Index of the lesson text section the question follows. */
  section: number
  /** Position among the lesson's questions. */
  order: number
  /** Restates a worked problem on the slides: used only when nothing else is waiting. */
  twin?: boolean
  /** Words that identify what the question is about (for questions stacked at the end of a part). */
  terms?: ReadonlySet<string>
}

export type AnchoredGroup<S> = {
  /** The lesson text section these slides came from. */
  section: number
  part: number | undefined
  slides: S[]
  /** A recap ("Key Takeaways"): questions go before it, never after. */
  recap?: boolean
  terms?: ReadonlySet<string>
}

/**
 * Interleave anchored polls with the content, in lesson order.
 *  - A set of two is shown once two questions are waiting and at least
 *    POLL_GAP_MIN content slides have passed since the last set.
 *  - No more than POLL_GAP_MAX content slides pass without a check when one
 *    is waiting: a set is shown early (after at least half of POLL_GAP_MIN
 *    slides) when the next section would push past that, and a part never
 *    ends (or reaches its recap) with questions still waiting.
 *  - Questions left over when a set is shown are dropped: they would test
 *    slides the class left behind.
 *  - Questions stacked at the end of a long part (more than POLL_GAP_MAX
 *    slides since the previous question) move back to the section of that
 *    stretch they share the most words with, so they follow what they test.
 */
export function placeAnchoredPolls<S, P>(groups: readonly AnchoredGroup<S>[], polls: readonly AnchoredPoll<P>[]): (S | P)[] {
  const indexOf = new Map(groups.map((g, i) => [g.section, i]))
  const anchored = polls.filter((p) => indexOf.has(p.section)).map((p) => ({ ...p, at: indexOf.get(p.section)! }))
  // Re-anchor stacked questions.
  const anchorsUsed = [...new Set(anchored.map((p) => p.at))].sort((a, b) => a - b)
  for (const at of anchorsUsed) {
    const part = groups[at].part
    const prev = anchorsUsed.filter((x) => x < at && groups[x].part === part).pop()
    let from = at
    while (from - 1 >= 0 && groups[from - 1].part === part && (prev === undefined || from - 1 > prev)) from--
    const stretch = groups.slice(from, at + 1).filter((g) => !g.recap)
    if (stretch.reduce((n, g) => n + g.slides.length, 0) <= POLL_GAP_MAX) continue
    for (const p of anchored.filter((x) => x.at === at)) {
      if (!p.terms || p.terms.size === 0) continue
      let best = -1, bestScore = 0
      for (let i = from; i <= at; i++) {
        const terms = groups[i].terms
        if (!terms || groups[i].recap) continue
        const score = [...p.terms].filter((t) => terms.has(t)).length
        if (score > 0 && score >= bestScore) { best = i; bestScore = score }
      }
      if (best >= 0) p.at = best
    }
  }
  const out: (S | P)[] = []
  let since = 0
  let waiting: typeof anchored = []
  const emit = () => {
    const ranked = [...waiting].sort((a, b) => Number(!!a.twin) - Number(!!b.twin) || b.at - a.at || b.order - a.order)
    const first = ranked[0]
    const second = ranked.find((p) => p !== first && p.at !== first.at && !p.twin) ?? ranked.find((p) => p !== first)
    const set = [first, ...(second ? [second] : [])].slice(0, POLL_SET_SIZE).sort((a, b) => a.at - b.at || a.order - b.order)
    out.push(...set.map((p) => p.poll))
    waiting = []
    since = 0
  }
  groups.forEach((g, i) => {
    out.push(...g.slides)
    if (!g.recap) since += g.slides.length
    waiting.push(...anchored.filter((p) => p.at === i).sort((a, b) => a.order - b.order))
    const next = groups[i + 1]
    const partEnds = !next || next.part !== g.part || !!next.recap
    if (waiting.length === 0) return
    // Waiting for the next section would run past POLL_GAP_MAX slides.
    const tooLongIfWeWait = !partEnds && since + next!.slides.length > POLL_GAP_MAX
    const enough = since >= Math.ceil(POLL_GAP_MIN / 2)
    if (waiting.length >= POLL_SET_SIZE && since >= POLL_GAP_MIN) emit()
    else if (since >= POLL_GAP_MAX) emit()
    else if ((partEnds || tooLongIfWeWait) && enough) emit()
    else if (partEnds) waiting = []
  })
  return out
}

/** The lesson practice questions that are not also exit-quiz items (compared by question text). */
export function ownPolls<T extends { question: string }>(lessonQuestions: readonly T[], exitQuizStems: ReadonlySet<string>): T[] {
  const norm = (q: string) => q.replace(/\s+/g, ' ').trim().toLowerCase()
  const seen = new Set<string>()
  return lessonQuestions.filter((q) => {
    const stem = norm(q.question)
    if (exitQuizStems.has(stem) || seen.has(stem)) return false
    seen.add(stem)
    return true
  })
}
/**
 * Worked problems per lesson part shown on the slides, in lesson order (owner,
 * 2026-11-04). Each lettered problem takes 3–5 slides; lessons with 3–4 per
 * part spent half the class on them. The interactive lesson keeps them all
 * for self-study.
 */
export const MAX_DECK_PROBLEMS_PER_PART = 2
/**
 * Share of a poll's terms drawn from one worked problem above which the poll
 * counts as that problem's twin. Calibrated on reviewer-confirmed twins
 * (2026-11-04: 0.44–0.56, so 0.42 leaves a margin); 0.6 caught none of them. False positives only cost
 * a spare candidate, since twins are dropped only while the budget stays full.
 */
const POLL_TWIN_OVERLAP = 0.42
/** A part's remaining worked-problem allowance; `dropped` collects sections left off the slides. */
export type WorkedBudget = { problems: number; dropped: string[] }
/** Pool questions considered per deck; the best-matching MAX_POLLS are used. */
const MAX_POLL_CANDIDATES = 40
const MAX_BLOCKS_PER_SLIDE = 5
const MAX_CHARS_PER_SLIDE = 700 // a slide must fit one screen (annotation ink is position-locked)

/** How much goes on one slide, and how many content slides a deck may hold. */
export type DeckLimits = { maxChars: number; maxBlocks: number; maxSlides: number; maxPolls: number }
const DEFAULT_LIMITS: DeckLimits = { maxChars: MAX_CHARS_PER_SLIDE, maxBlocks: MAX_BLOCKS_PER_SLIDE, maxSlides: MAX_CONTENT_SLIDES, maxPolls: MAX_POLLS }
/**
 * Prose lessons (no math anywhere — psych/soc, CARS, history) got walls of
 * text at the equation-sized budget (owner, 2026-10-28: "too cluttered"), so
 * they chunk tighter — and get proportionally more slides, so the same text
 * is spread out rather than cut. A lesson of 3+ parts is more than one
 * teaching block; its deck (and its poll budget) grows by a block per two
 * parts instead of silently dropping the later parts (Learning & Memory lost
 * both memory parts at 28). A lesson whose mined slides still overflow
 * that budget gets extra blocks, up to one per part, so the cut never lands
 * on a whole part (Microbial Genetics, 2026-10-29: four dense parts lost
 * Part 4 entirely at 56). Pass `minedSlides` once the lesson is chunked.
 */
export function deckLimits(prose: boolean, partCount: number, minedSlides = 0): DeckLimits {
  const maxChars = prose ? 520 : MAX_CHARS_PER_SLIDE
  const perBlock = Math.round(MAX_CONTENT_SLIDES * (MAX_CHARS_PER_SLIDE / maxChars))
  const pairBlocks = Math.max(1, Math.ceil(partCount / 2))
  const blocks = Math.min(Math.max(pairBlocks, Math.ceil(minedSlides / perBlock)), Math.max(pairBlocks, partCount))
  return {
    maxChars,
    maxBlocks: prose ? 4 : MAX_BLOCKS_PER_SLIDE,
    maxSlides: perBlock * blocks,
    maxPolls: Math.min(MAX_POLLS * blocks, MAX_DECK_POLLS),
  }
}
/** A mined lesson this long re-teaches everything its topic summary says — the summary slides are dropped. */
const SUMMARY_REDUNDANT_AT = 12
const MAX_EXAMPLES = 2 // each becomes a 2-3 slide progressive-reveal sequence
const SEGMENT_SIZE = 3 // content slides per teaching beat (concepts → example → poll)

/**
 * Sections that are study-guide meta, not teachable content (owner review:
 * "fluffy… a waste of class time"). Stripped before slide parsing — but only
 * when the section body carries no math or tables, so a future topic that
 * puts real content under one of these titles is never silently dropped.
 */
const META_SECTION_TITLES = ['Why This Matters', 'Core Concepts', 'Study Checklist', 'Next Step', 'How to Study This']

function stripMetaSections(markdown: string): string {
  const parts = markdown.split(/^(?=##\s)/m)
  return parts
    .filter((part) => {
      const m = part.match(/^##+\s+(.*)/)
      if (!m) return true
      const title = m[1].trim()
      if (!META_SECTION_TITLES.includes(title)) return true
      const body = part.slice(m[0].length)
      return body.includes('$') || body.includes('|') // real content — keep
    })
    .join('')
}

/**
 * Inline enumerations ("1. Isolate… 2. Draw… 3. Choose…") crammed into one
 * paragraph overflow slides and read poorly — split them into list blocks.
 */
function splitNumberedRun(block: string): string[] {
  // "**Step 1.** … **Step 2.** …" written as one paragraph: a line per step.
  const steps = block.split(/\s+(?=\*\*Step \d+\b)/)
  if (steps.length >= 3 || (steps.length === 2 && /^\*\*Step \d/.test(steps[0]))) return steps
  if (block.length < 160 || block.startsWith('|') || block.startsWith('$$')) return [block]
  const parts = block.split(/\s+(?=\d{1,2}\.\s+(?:\*\*|[A-Z$]))/)
  if (parts.length < 3) return [block] // need ≥2 numbered items to be an enumeration
  const [head, ...items] = parts[0].match(/^\d{1,2}\.\s/) ? ['', ...parts] : parts
  const out = head.trim() ? [head.trim()] : []
  // The item's own number marks it; a bullet dot beside it was a second marker.
  for (const item of items) out.push(item.trim())
  return out
}

/**
 * A single wall-of-text paragraph can exceed a screen all by itself — split it
 * into ~450-char blocks at sentence seams so the slide chunker can distribute
 * them. Tables and display math are never split.
 */
function splitLongParagraph(block: string): string[] {
  if (block.length <= 550 || block.startsWith('|') || block.startsWith('$$')) return [block]
  const out: string[] = []
  let rest = block
  while (rest.length > 550) {
    const re = /[.!?]\s+/g
    let best = -1
    for (let m = re.exec(rest); m; m = re.exec(rest)) {
      const pos = m.index + 1
      if (pos > 600) break
      if (pos >= 200) best = pos
    }
    if (best <= 0) break
    out.push(rest.slice(0, best).trim())
    rest = rest.slice(best).trim()
  }
  if (rest) out.push(rest)
  return out
}

/**
 * A worked example as a progressive-reveal sequence (owner spec): question
 * first so students think, then the teacher's Next uncovers the solution in
 * stages. Consecutive slides = the reveal mechanism, so deck sync and slide
 * annotations work unchanged. Structured multi-line solutions are parsed
 * through the same markdown-block chunker as lesson content so every solution
 * stage fits one screen.
 */
function exampleRevealSlides(question: string, solution: string): ContentSlide[] {
  const slides: ContentSlide[] = [{
    kind: 'content',
    title: 'Worked Example — Try It First',
    blocks: [
      question.trim(),
      '→ Before the next slide: inventory what is given (explicit and implicit) and what is asked.',
    ],
  }]
  const sol = solution.trim().replace(/^(\*\*Solution:?\*\*|Solution:)\s*/i, '')
  if (sol.length <= 350 && !sol.includes('\n')) {
    slides.push({ kind: 'content', title: 'Worked Example — Solution', blocks: [`Solution: ${sol}`] })
    return slides
  }
  const parsed = contentSlidesFrom(sol, 'Worked Example — Solution').slice(0, 4)
  const n = parsed.length
  parsed.forEach((s, i) => {
    slides.push({
      kind: 'content',
      title: n > 1 ? `Worked Example — Solution (${i + 1} of ${n})` : 'Worked Example — Solution',
      blocks: s.blocks,
    })
  })
  return slides
}

type ContentSlide = Extract<Slide, { kind: 'content' }>

/** A takeaway written as a box: "- **Short title.** One sentence." */
const BOX_BULLET = /^[-*]\s+\*\*[^*]+\*\*/
const TRAPS_LINE = /^\*\*Common traps:?\*\*:?$/i

/**
 * A "Key Takeaways" section whose bullets are all "- **Title.** sentence"
 * becomes 2 × 2 grids of boxes (layout 'grid'): the takeaways, then its
 * "**Common traps**" list under its own title, each split evenly into slides
 * of at most four boxes. Any other line (a "Next up" pointer) follows on a
 * plain slide. Owner, 2026-11-04: bulleted takeaways read as clutter.
 * Returns null when any bullet is not in box form (the section is then
 * chunked as before).
 */
export function takeawayGridSlides(title: string, blocks: string[]): ContentSlide[] | null {
  const groups: { title: string; items: string[] }[] = [{ title, items: [] }]
  const rest: string[] = []
  for (const b of blocks) {
    const line = b.trim()
    if (TRAPS_LINE.test(line)) { groups.push({ title: 'Common Traps', items: [] }); continue }
    if (/^[-*]\s+/.test(line)) {
      if (!BOX_BULLET.test(line)) return null
      groups[groups.length - 1].items.push(line)
      continue
    }
    // "Next up" / "Where this fits" navigation lines belong to the lesson, not the deck.
    if (/^\**(Next up|Where this fits)\b/i.test(line)) continue
    rest.push(line)
  }
  if (groups[0].items.length === 0) return null
  const out: ContentSlide[] = []
  for (const g of groups) {
    const n = Math.ceil(g.items.length / 4)
    for (let i = 0; i < n; i++) {
      const items = g.items.slice(Math.ceil((i * g.items.length) / n), Math.ceil(((i + 1) * g.items.length) / n))
      out.push({ kind: 'content', title: i === 0 ? g.title : `${g.title} (cont.)`, blocks: items, layout: 'grid' })
    }
  }
  if (rest.length) out.push({ kind: 'content', title: `${title} (cont.)`, blocks: rest })
  return out
}

const PROBLEM_BLOCK = /^\*\*Problem\b/i
const QUESTION_BLOCK = /^[-*]\s+\*\*\(([a-z])\)\*\*/i
const PART_BLOCK = /^\*\*\(([a-z])\)/i
/** The " · Part (a)" / " · Problem 2" / " · Problem 2 (a)" suffix of a worked-example slide. */
const PART_SUFFIX = /\s*·\s*(?:Part \([a-z]\)|Problem \d+(?: \([a-z]\))?)\s*$/i

/**
 * Minutes a live class spends per slide kind: students try worked parts and
 * answer polls, so those cost most. Calibrated on the owner's reaction to a
 * 108-slide deck ("way too much material for 1.5 h"): ≈140 min here.
 */
export const SLIDE_MINUTES = { title: 0.5, agenda: 0.75, content: 0.9, workedOverview: 1.0, workedPart: 1.6, poll: 2.0, grid: 1.2, quiz: 0 } as const
/** A class deck should fit this many minutes (owner, 2026-11-04: 1.5–2 hours). */
export const CLASS_MINUTES_MAX = 120

export function slideMinutesKind(s: Slide): keyof typeof SLIDE_MINUTES {
  if (s.kind !== 'content') return s.kind
  const base = s.title.replace(/\s*\(cont\.\)\s*$/i, '')
  if (s.layout === 'grid') return 'grid'
  // Part slides keep their "· Problem N (a)" suffix whether or not the
  // displayed title still carries the "Worked Example — " prefix.
  if (PART_SUFFIX.test(base)) return /\([a-z]\)\s*$/.test(base) ? 'workedPart' : 'workedOverview'
  if (/^Worked Examples?\b/i.test(base)) return 'workedOverview'
  if (/^What We'll Cover$/.test(base)) return 'agenda'
  return 'content'
}

/** Estimated class minutes for a deck's content slides plus `pollCount` polls. */
export function estimateMinutes(slides: readonly Slide[], pollCount: number): number {
  let m = SLIDE_MINUTES.title + SLIDE_MINUTES.agenda + pollCount * SLIDE_MINUTES.poll
  for (const s of slides) if (s.kind === 'content') m += SLIDE_MINUTES[slideMinutesKind(s)]
  return m
}

/**
 * A lesson worked example written as a setup, lettered questions and one
 * solution paragraph per letter —
 *
 *   **Problem 1.** A 9 V battery delivers 0.50 A for 1 minute.
 *   - **(a)** How much charge passes through it?
 *   - **(b)** How many electrons is that?
 *   **(a) Charge moved.** ΔQ = IΔt = 30 C
 *   **(b) Electrons.** N = 30 / 1.6 × 10⁻¹⁹ ≈ 1.9 × 10²⁰
 *
 * — becomes an overview slide (the setup and every question, so the class
 * can try it first), then one slide per part: the setup again, that part's
 * question, and its solution. Owner, 2026-11-04: four steps on one slide was
 * overwhelming in an online class, and a problem must ask its question.
 * Returns null when the section is not in this shape; it is then chunked
 * like any other section.
 */
export function workedExampleSlides(title: string, blocks: string[], limits: DeckLimits, budget?: WorkedBudget): ContentSlide[] | null {
  type Problem = { setup: string[]; questions: Map<string, string>; parts: { letter: string; blocks: string[] }[] }
  const problems: Problem[] = []
  const intro: string[] = []
  let cur: Problem | null = null
  const open = (setup: string[]) => {
    cur = { setup, questions: new Map(), parts: [] }
    problems.push(cur)
    return cur
  }
  for (const b of blocks) {
    if (PROBLEM_BLOCK.test(b)) { open([b]); continue }
    const q = b.match(QUESTION_BLOCK)
    if (q) {
      // A problem without a "**Problem N.**" label: the lines before its
      // first question are its setup.
      const p = cur ?? open(intro.splice(0))
      p.questions.set(q[1].toLowerCase(), b.replace(/^[-*]\s+/, ''))
      continue
    }
    const part = b.match(PART_BLOCK)
    if (part && cur) { (cur as Problem).parts.push({ letter: part[1].toLowerCase(), blocks: [b] }); continue }
    if (!cur) { intro.push(b); continue }
    const c: Problem = cur
    if (c.parts.length) c.parts[c.parts.length - 1].blocks.push(b)
    else c.setup.push(b)
  }
  if (problems.length === 0) return null
  for (const p of problems) {
    if (p.questions.size === 0 || p.parts.length === 0) return null
    if (p.parts.some((part) => !p.questions.has(part.letter))) return null
  }
  if (budget) {
    const keep = Math.max(0, Math.min(problems.length, budget.problems))
    budget.problems -= keep
    if (keep === 0) {
      budget.dropped.push(title)
      return []
    }
    problems.length = keep
  }

  const out: ContentSlide[] = []
  const push = (t: string, b: string[]) => out.push({ kind: 'content', title: out.length === 0 ? title : t, blocks: b })
  // A part slide that would not fit one screen continues on a second slide
  // that repeats the question (never the setup — the first slide just showed it).
  const pushFitting = (t: string, head: string[], question: string, body: string[]) => {
    let chunk = [...head, question]
    let chars = chunk.join('').length
    let cont = false
    for (const b of body) {
      if (chunk.length > head.length + 1 && (chunk.length >= limits.maxBlocks + 1 || chars + b.length > limits.maxChars * 1.25)) {
        push(cont ? `${t} (cont.)` : t, chunk)
        cont = true
        chunk = [question]
        chars = question.length
      }
      chunk.push(b)
      chars += b.length
    }
    push(cont ? `${t} (cont.)` : t, chunk)
  }
  if (intro.length) push(title, intro)
  problems.forEach((p, i) => {
    const label = problems.length > 1 ? `Problem ${i + 1}` : ''
    const overviewTitle = label ? `${title} · ${label}` : title
    push(overviewTitle, [...p.setup, ...p.questions.values(), '→ Try each part before the next slide.'])
    for (const part of p.parts) {
      const t = `${title} · ${label ? `${label} (${part.letter})` : `Part (${part.letter})`}`
      pushFitting(t, p.setup, p.questions.get(part.letter)!, part.blocks)
    }
  })
  return out
}

/**
 * The unit a content slide belongs to: its title without "(cont.)" / "(2 of
 * 3)" suffixes, with every worked-example slide ("Try It First", "Solution")
 * of a reveal sequence folded together. Slides of one unit are taught as one
 * piece, so a poll must never sit between them.
 */
export function slideUnitKey(title: string): string {
  // A worked example's part slides ("… · Part (a)", "… · Problem 2 (b)") belong
  // to the example, so their suffix goes too (after any "(cont.)").
  const base = title.replace(/\s*\((?:cont\.|\d+ of \d+)\)\s*$/i, '').replace(PART_SUFFIX, '').trim()
  // Progressive-reveal steps get their own key so a reveal sequence is never
  // confused with a lesson section that happens to be titled "Worked Example".
  return /^Worked Example — (Try It First|Solution)$/.test(base) ? 'Worked Example (reveal)' : base
}

/** True when `next` continues the unit `prev` belongs to. A "Try It First"
 *  slide always opens a NEW worked example, even right after another one. */
export function sameSlideUnit(prevTitle: string, nextTitle: string): boolean {
  if (/^Worked Example — Try It First$/.test(nextTitle.trim())) return false
  // A part's Common Traps grid finishes its Key Takeaways — one recap, no poll between.
  if (/^Common Traps\b/.test(nextTitle.trim()) && /^(Key Takeaways|Common Traps)\b/i.test(slideUnitKey(prevTitle))) return true
  return slideUnitKey(prevTitle) === slideUnitKey(nextTitle)
}

/**
 * Content split into teaching beats of about `size` slides, cutting only at
 * unit boundaries: a multi-slide worked example (or any "(cont.)" run) is
 * never divided, so the polls placed after a beat come after the whole
 * example, never in the middle of it.
 */
export function segmentContent<T extends { title: string }>(content: T[], size: number, cutBefore?: (unitFirst: T, prevLast: T) => boolean): T[][] {
  const units: T[][] = []
  for (const slide of content) {
    const last = units[units.length - 1]
    if (last && sameSlideUnit(last[last.length - 1].title, slide.title)) last.push(slide)
    else units.push([slide])
  }
  const segments: T[][] = []
  let current: T[] = []
  for (const unit of units) {
    // A beat never crosses a lesson-part boundary or runs into a part's
    // recap: the poll placed after a beat must sit inside its own part and
    // before the Key Takeaways that state its answer (reviews, 2026-11-04).
    if (current.length && cutBefore?.(unit[0], current[current.length - 1])) {
      segments.push(current)
      current = []
    }
    current.push(...unit)
    if (current.length >= size) {
      segments.push(current)
      current = []
    }
  }
  if (current.length) segments.push(current)
  // Never leave a lonely 1-slide beat at the end — fold it into the previous.
  if (segments.length >= 2 && segments[segments.length - 1].length === 1 && !cutBefore?.(segments[segments.length - 1][0], segments[segments.length - 2].slice(-1)[0])) {
    segments[segments.length - 2].push(...segments.pop()!)
  }
  return segments
}

/** A slide that opens a part's recap (its Key Takeaways grid, or the traps grid that follows). */
export const isRecapSlide = (title: string): boolean => /^(Key Takeaways|Common Traps)\b/i.test(slideUnitKey(title))

const SLUG_NOISE = new Set(['mcat', 'sat', 'act', 'psat', 'ap', 'prep'])
const slugTerms = (slug: string) => slug.split('-').filter((t) => t && !SLUG_NOISE.has(t))

/**
 * Pool questions with those from a SIBLING topic dropped when enough remain.
 * Blended pools tag each question with its source pool's slug in `category`;
 * for "mcat-cars-reasoning-mcat" a question from
 * "mcat-cars-foundations-comprehension-mcat" shares only the course-wide
 * "cars" with the topic, so it isn't what this lesson taught. Questions from
 * the topic itself, an umbrella pool ("mcat-cars") or a related sub-pool
 * ("mcat-cars-reasoning-within-text-mcat") are kept. Non-slug categories
 * (display names) are never filtered.
 */
export function onTopicFirst<T extends { category?: string }>(pool: readonly T[], topicSlug: string, minKeep: number): T[] {
  const topic = slugTerms(topicSlug)
  const cats = [...new Set(pool.map((q) => q.category).filter((c): c is string => !!c && /^[a-z0-9-]+$/.test(c)))]
  if (cats.length < 2) return [...pool]
  const common = new Set(slugTerms(cats[0]).filter((t) => cats.every((c) => slugTerms(c).includes(t))))
  const offTopic = (q: T) => {
    const c = q.category
    if (!c || !/^[a-z0-9-]+$/.test(c) || c === topicSlug) return false
    const terms = slugTerms(c)
    if (terms.every((t) => topic.includes(t))) return false // umbrella pool
    return !terms.some((t) => topic.includes(t) && !common.has(t))
  }
  const kept = pool.filter((q) => !offTopic(q))
  return kept.length >= minKeep ? kept : [...kept, ...pool.filter(offTopic)]
}

/** Polls that interrupt a unit (a poll between two slides of the same unit). */
export function pollsInsideUnits(slides: readonly Slide[]): number[] {
  const bad: number[] = []
  slides.forEach((s, i) => {
    if (s.kind !== 'poll') return
    let before = i - 1
    while (before >= 0 && slides[before].kind === 'poll') before--
    let after = i + 1
    while (after < slides.length && slides[after].kind === 'poll') after++
    const a = slides[before]
    const b = slides[after]
    if (a?.kind !== 'content' || b?.kind !== 'content') return
    // A slide that carries no "(cont.)" or part suffix opens a section. Two
    // lesson parts can share a heading; a poll between them interrupts nothing.
    const opensSection = b.title.trim() === slideUnitKey(b.title)
    if (!opensSection && sameSlideUnit(a.title, b.title)) bad.push(i)
  })
  return bad
}
type PollSlide = { kind: 'poll'; question: string; options: string[]; correctIndex: number; explanation: string }

// ---------- Relevance matching (poll/example → the segment that taught it) ----------

function slideText(s: ContentSlide): string {
  return `${s.title} ${s.blocks.join(' ')} ${s.figure?.alt ?? ''}`
}

const isTableBlock = (b: string) => b.includes('\n') && b.includes('|')
const CONT = ' (cont.)'

/**
 * Put a topic's authored figures (src/data/deck-figures) into its content
 * slides — see DeckFigurePlacement there for the modes. Pure; throws when a
 * placement matches no section so a renamed lesson heading fails the
 * regeneration run instead of silently losing its picture. The matched slide
 * is the FIRST slide of a section (never a continuation page), so a figure
 * leads its section; lead/after slides share the section's unit key, which
 * keeps the picture and its words on the same side of every poll.
 */
export function applyDeckFigures<T extends Slide>(
  slides: readonly T[],
  placements: readonly { at: string; exact?: boolean; figure: SlideFigure; mode?: 'lead' | 'after' | 'replace' | 'replace-table' | 'beside'; blocks?: string[] }[] | undefined,
): T[] {
  if (!placements?.length) return [...slides]
  // Works on a pure content list (the generator) and on a whole deck (a
  // curated deck, where title/poll/quiz slides sit between the content).
  const out = [...slides] as Slide[]
  for (const p of placements) {
    const needle = p.at.trim().toLowerCase()
    // `exact`: the section must be NAMED `at`, not merely start with it —
    // "Coulomb's Law" has to lead its own section, not the part-intro slide
    // "Coulomb's Law & Superposition" that comes first (2026-11-25).
    const idx = out.findIndex((s) => {
      if (s.kind !== 'content' || s.title.endsWith(CONT.trim())) return false
      const key = slideUnitKey(s.title).toLowerCase()
      return p.exact ? key === needle : key.startsWith(needle)
    })
    if (idx < 0) throw new Error(`deck figure "${p.at}" matches no section`)
    const target = out[idx] as ContentSlide
    const base = slideUnitKey(target.title)
    const mode = p.mode ?? 'lead'
    if (mode === 'lead') {
      const lead = { ...target, title: base, blocks: p.blocks ?? [], figure: p.figure, layout: 'full' as const }
      out.splice(idx, 1, lead, { ...target, title: `${base}${CONT}` })
    } else if (mode === 'after') {
      const after = { ...target, title: `${base}${CONT}`, blocks: p.blocks ?? [], figure: p.figure, layout: 'full' as const }
      // Behind the WHOLE section: a worked example's intro, overview and
      // part slides (the picture usually shows the solution), or a plain
      // section's continuation pages. It used to skip only suffixed part
      // slides, so an example that opened with an intro slide got its
      // answer figure between the intro and the overview (2026-11-04).
      let at = idx + 1
      while (at < out.length && out[at].kind === 'content' && slideUnitKey((out[at] as ContentSlide).title) === base) at++
      out.splice(at, 0, after)
    } else if (mode === 'replace') {
      // The figure and its short lines ARE the section on the slides; the
      // lesson keeps the full text. Continuation pages of the section go too.
      out[idx] = { ...target, title: base, blocks: p.blocks ?? [], figure: p.figure, layout: 'full' as const }
      while (idx + 1 < out.length && out[idx + 1].kind === 'content' && (out[idx + 1] as ContentSlide).title === `${base}${CONT}`) out.splice(idx + 1, 1)
    } else if (mode === 'replace-table') {
      const blocks = p.blocks ?? target.blocks.filter((b) => !isTableBlock(b))
      out[idx] = { ...target, blocks, figure: p.figure, layout: 'side' as const }
    } else {
      out[idx] = { ...target, blocks: p.blocks ?? target.blocks, figure: p.figure, layout: 'side' as const }
    }
  }
  return out as T[]
}

/* ---- Where a long section is cut into slides ---- */

/** Logical px a content slide has for its blocks: the 720 px frame less padding and title. */
const SLIDE_BODY_HEIGHT = 555
const BLOCK_GAP = 16
/** Characters a reader sees: LaTeX source counted by what it prints. */
const visibleLength = (t: string) =>
  t
    .replace(/\*\*/g, '')
    .replace(/\\(?:overline|text|mathrm|vec|sqrt)\b|\\[,;! ]/g, '')
    .replace(/\\[dt]?frac/g, '')
    .replace(/\\[a-zA-Z]+/g, 'x')
    .replace(/[{}$^_]/g, '').length
/** Rough height of a block at full type size (26 px text on a 1,120 px line). */
export function blockHeight(block: string): number {
  const isTable = block.includes('\n') && block.includes('|')
  if (isTable) {
    const rows = block.split('\n').filter((r) => !/^\s*\|[\s:|-]+\|\s*$/.test(r))
    return 24 + rows.reduce((n, r) => {
      const cells = r.split('|').slice(1, -1).map(visibleLength)
      const perLine = 125 / Math.max(1, cells.length)
      // One long cell takes width from the others, so judge it on twice its share.
      return n + 13 + 28 * Math.max(1, Math.ceil(visibleLength(r) / 118), Math.ceil(Math.max(0, ...cells) / (perLine * 2)))
    }, 0)
  }
  if (block.startsWith('$$')) return /\\(?:d?frac|begin)/.test(block) ? 150 : 105
  const lines = Math.max(1, Math.ceil(visibleLength(block) / (/^[-*•]\s/.test(block) ? 80 : 84)))
  if (/^(Solution:|→ )/.test(block)) return 26 + 36 * lines
  return 36 * lines + (/\\(?:d?frac|begin)/.test(block) ? 14 * lines : 0)
}
const stackHeight = (blocks: readonly string[]) => blocks.reduce((n, b) => n + blockHeight(b), 0) + BLOCK_GAP * Math.max(0, blocks.length - 1)

const isBullet = (b: string) => /^[-*•]\s/.test(b)
const isStep = (b: string) => /^(?:[-*•]\s+)?\d{1,2}\.\s/.test(b)
/** Answer choices written on one line: "NO CHANGE / let / will let / has let". */
const isChoiceLine = (b: string) => b.length < 400 && !b.includes('\n') && !/^(?:[-*•]\s|\*\*(?:Step|Trap|Why|Answer))/.test(b) && b.split(' / ').length >= 4

/**
 * The block index after which a worked example's QUESTION ends (quoted text,
 * stem and answer choices), or -1. The class should see all of it on one
 * slide, with the solution on the next.
 */
export function questionEnd(title: string, blocks: readonly string[], quoted: ReadonlySet<number>): number {
  const example = /example/i.test(title)
  for (let i = 0; i < blocks.length; i++) {
    if (isChoiceLine(blocks[i]) && (example || quoted.has(i - 1) || /NO CHANGE/.test(blocks[i]))) return i
    if (!isBullet(blocks[i]) || isStep(blocks[i])) continue
    let j = i
    while (j + 1 < blocks.length && isBullet(blocks[j + 1]) && !isStep(blocks[j + 1])) j++
    const n = j - i + 1
    const lead = i > 0 ? blocks[i - 1] : ''
    const noChange = blocks.slice(i, j + 1).some((b) => /NO CHANGE/.test(b))
    if ((n === 4 || (noChange && n >= 3)) && (noChange || quoted.has(i - 1) || quoted.has(i - 2) || (example && /[?:][*"”]*$/.test(lead)))) return j
    return -1
  }
  return -1
}

/**
 * Split a section's blocks into slides. Filling each slide to the block and
 * character budget (the old rule) cut wherever the count ran out: answer
 * choices landed half on one slide and half on the next beside the solution, a
 * line ending in ":" was parted from its list, and one leftover sentence got a
 * slide to itself. That split is still used when it has none of those faults;
 * otherwise the cheapest set of cuts that fits the frame replaces it.
 */
export function splitSection(title: string, blocks: readonly string[], limits: Pick<DeckLimits, 'maxBlocks' | 'maxChars'>, quoted: ReadonlySet<number> = new Set()): string[][] {
  if (blocks.length === 0) return []
  const greedy: number[] = [] // index each slide after the first starts at
  for (let i = 0, count = 0, chars = 0; i < blocks.length; i++) {
    if (count > 0 && (count >= limits.maxBlocks || chars + blocks[i].length > limits.maxChars)) { greedy.push(i); count = 0; chars = 0 }
    count++
    chars += blocks[i].length
  }
  const qEnd = questionEnd(title, blocks, quoted)
  const cutCost = (i: number): number => { // cutting between blocks i-1 and i
    const before = blocks[i - 1]
    // Inside a question: between its text and its stem if it must be cut at
    // all, never in the middle of the text or of the choices.
    if (qEnd >= 0 && i <= qEnd) return quoted.has(i - 1) && !quoted.has(i) ? 45 : 80
    if (qEnd >= 0 && i === qEnd + 1) return -40
    if (quoted.has(i - 1)) return 40
    // … or a bare label ("**Worked example.**") is parted from what it names.
    if (/:[*"”]*$/.test(before) || /^\*\*[^*]+\*\*[.:]?$/.test(before)) return 50
    if (/^\*\*Worked example/i.test(before) && /\?[*"”]*$/.test(before)) return 40
    // A question stays with the table, figure or passage it is asked about.
    if (/^\*[^*].*[?:]\*$/.test(blocks[i]) && (before.includes('\n') || /^\*{1,2}(?:Table|Figure|Passage|Experiment|Study)\b/.test(before))) return 30
    // Two tables or figures read together stay together.
    if (before.includes('\n') && /^\*\*(?:Table|Figure)\b/.test(blocks[i])) return 30
    if (isStep(before) && isStep(blocks[i])) return 14
    if (isBullet(before) && isBullet(blocks[i])) return 8
    return 0
  }
  const chunkCost = (from: number, to: number): number => {
    const part = blocks.slice(from, to)
    const chars = part.reduce((n, b) => n + visibleLength(b), 0)
    const height = stackHeight(part)
    const isQuestion = qEnd >= 0 && to === qEnd + 1
    let cost = 6
    if (part.length > 1) {
      const overBlocks = Math.max(0, part.length - limits.maxBlocks)
      const overChars = Math.max(0, chars - limits.maxChars)
      if (height > SLIDE_BODY_HEIGHT && (overBlocks > 0 || overChars > 0 || height > SLIDE_BODY_HEIGHT * 1.15)) return Infinity
      if (!isQuestion && (overChars > limits.maxChars * 0.15 || overBlocks > 4)) return Infinity
      if (!isQuestion) cost += overBlocks * 2 + (overChars > 0 ? 5 : 0)
    }
    if (part.length < blocks.length && height < (part.length === 1 ? 130 : 90)) cost += 25 // a leftover line on its own slide
    return cost
  }
  const total = (starts: readonly number[]) => {
    const edges = [0, ...starts, blocks.length]
    let cost = 0
    for (let k = 1; k < edges.length; k++) {
      const c = chunkCost(edges[k - 1], edges[k])
      cost += (Number.isFinite(c) ? c : 60) + (edges[k] < blocks.length ? cutCost(edges[k]) : 0)
    }
    return cost
  }
  const toSlides = (starts: readonly number[]) => [0, ...starts].map((from, k) => blocks.slice(from, starts[k] ?? blocks.length))
  const best: { cost: number; prev: number }[] = [{ cost: 0, prev: -1 }]
  for (let to = 1; to <= blocks.length; to++) {
    best[to] = { cost: Infinity, prev: to - 1 }
    for (let from = to - 1; from >= 0; from--) {
      const cost = best[from].cost + (from > 0 ? cutCost(from) : 0) + chunkCost(from, to)
      if (cost <= best[to].cost) best[to] = { cost, prev: from }
    }
  }
  const starts: number[] = []
  for (let at = best[blocks.length].prev; at > 0; at = best[at].prev) starts.unshift(at)
  return toSlides(best[blocks.length].cost <= total(greedy) - 12 ? starts : greedy)
}

/** Lesson markdown → content slides: one per `##` section, long sections split. */
export function contentSlidesFrom(markdown: string, fallbackTitle: string, limits: DeckLimits = DEFAULT_LIMITS, budget?: WorkedBudget): ContentSlide[] {
  const slides: ContentSlide[] = []
  const lines = markdown.split('\n')
  let currentTitle = fallbackTitle
  let blocks: string[] = []
  let paragraph: string[] = []
  let table: string[] = []
  let quoted = new Set<number>() // indexes in `blocks` that were quoted text (a passage, a sentence to fix)
  let quoting = false

  const flushParagraph = () => {
    if (paragraph.length > 0) {
      const made = splitNumberedRun(paragraph.join(' ')).flatMap(splitLongParagraph)
      if (quoting) made.forEach((_, i) => quoted.add(blocks.length + i))
      blocks.push(...made)
      paragraph = []
    }
  }
  const flushTable = () => {
    if (table.length > 0) {
      // One block with newlines intact — MathText/renderRichText renders
      // pipe tables, but only when the rows stay on separate lines. A TALL
      // table (seven rows or more, over the slide budget) is cut into row
      // groups with the header repeated, so it reads at normal size over a
      // few slides instead of shrinking to fit one. Short tables with long
      // cells stay whole: three rows read better together than one per slide.
      const [head, sep, ...rows] = table
      const headLen = head.length + (sep?.length ?? 0)
      if (table.join('\n').length <= limits.maxChars || rows.length < 7 || !/^\s*\|[\s:|-]+\|\s*$/.test(sep ?? '')) {
        blocks.push(table.join('\n'))
      } else {
        let group: string[] = []
        let chars = headLen
        for (const r of rows) {
          if (group.length >= 3 && chars + r.length > limits.maxChars) {
            blocks.push([head, sep, ...group].join('\n'))
            group = []
            chars = headLen
          }
          group.push(r)
          chars += r.length
        }
        if (group.length) blocks.push([head, sep, ...group].join('\n'))
      }
      table = []
    }
  }
  const flushSlide = () => {
    flushTable()
    flushParagraph()
    const marks = quoted
    quoted = new Set()
    if (/^Key Takeaways\b/i.test(currentTitle)) {
      const grid = takeawayGridSlides(currentTitle, blocks)
      if (grid) {
        slides.push(...grid)
        blocks = []
        return
      }
    }
    if (/^Worked Examples?\b/i.test(currentTitle)) {
      const parts = workedExampleSlides(currentTitle, blocks, limits, budget)
      if (parts) {
        slides.push(...parts)
        blocks = []
        return
      }
    }
    // A slide must fit one screen (teacher ink overlays are position-locked;
    // scrolling would break them).
    splitSection(currentTitle, blocks, limits, marks).forEach((chunk, i) => {
      slides.push({ kind: 'content', title: i > 0 ? `${currentTitle} (cont.)` : currentTitle, blocks: chunk })
    })
    blocks = []
  }

  let inFence = false
  for (const raw of lines) {
    // Quoted text ("> …", a passage or a sentence to fix) is slide text like
    // any other; its markers used to print as literal ">" signs.
    const isQuote = /^\s{0,3}>/.test(raw) && !inFence
    const line = (isQuote ? raw.replace(/^\s{0,3}>\s?/, '') : raw).trimEnd()
    if (isQuote !== quoting) { flushTable(); flushParagraph(); quoting = isQuote }
    // Fenced code blocks are usually ASCII diagrams — they don't survive
    // slide rendering (and their pipes masquerade as table rows). Skip them.
    if (/^\s*```/.test(line)) { inFence = !inFence; continue }
    if (inFence) continue
    if (/^# [^#]/.test(line)) continue // the H1 becomes the deck title slide
    // Rules and "Up Next: Part 2 …" pointers belong to the lesson page.
    if (/^\s*-{3,}\s*$/.test(line) || /^\s*\**(?:Up next|Next up)\b[:*]/i.test(line)) { flushTable(); flushParagraph(); continue }
    const isTableRow = /^\s*\|.*\|\s*$/.test(line)
    if (!isTableRow) flushTable()
    const h2 = line.match(/^##+\s+(.*)/)
    if (h2) {
      flushSlide()
      currentTitle = h2[1].trim()
      continue
    }
    if (line.trim() === '') { flushParagraph(); continue }
    if (isTableRow) {
      flushParagraph()
      table.push(line.trim())
      continue
    }
    // A numbered step starts its own block ("1. Swap … 2. Solve …" used to run
    // together on one line); wrapped lines after it still join it.
    if (/^\s*\d{1,2}\.\s+\S/.test(line)) flushParagraph()
    // Bullets, display math, and bold "Example:" lines are standalone blocks.
    if (/^\s*[-*]\s+/.test(line) || /^\$\$/.test(line.trim()) || /^\*\*/.test(line.trim())) {
      flushParagraph()
      blocks.push(line.trim())
    } else {
      paragraph.push(line.trim())
    }
  }
  flushTable()
  flushSlide()
  return slides.slice(0, limits.maxSlides)
}

/**
 * Build the full deck for a topic. Structure: title → repeating
 * [~3 content, 1 poll] → closing exit-quiz slide.
 */
export async function generateSlideDeck(topicSlug: string): Promise<{ title: string; slides: Slide[] }> {
  // Owner-reviewed decks override auto-generation entirely.
  try {
    const { CURATED_DECKS } = await import('@/data/curated-decks')
    const curated = CURATED_DECKS[topicSlug]
    if (curated) {
      // Figures apply to a curated deck too (Kinematics, 2026-10-29).
      const { DECK_FIGURES } = await import('@/data/deck-figures')
      return { title: curated.title, slides: applyDeckFigures(curated.slides, DECK_FIGURES[topicSlug]) }
    }
  } catch (e) {
    if (e instanceof Error && /matches no section/.test(e.message)) throw e
    /* registry unavailable — fall through to generation */
  }

  const topic = await prisma.topic.findUnique({
    where: { slug: topicSlug },
    select: {
      title: true, textContent: true,
      category: { select: { course: { select: { name: true } } } },
      flashcards: { select: { front: true, back: true }, take: 12 },
      exampleProblems: { select: { question: true, solution: true }, take: 4 },
    },
  })
  if (!topic) throw new Error(`Unknown topic: ${topicSlug}`)

  const summaryMd = stripMetaSections(topic.textContent ?? '')
  let content = contentSlidesFrom(summaryMd, topic.title)

  // The INTERACTIVE LESSON registry holds the real teaching content for most
  // topics (Topic.textContent is often just a summary). When the markdown is
  // thin, mine the lesson's text sections for slides — and keep its embedded
  // multiple-choice exercises as a poll source for topics whose exit-quiz
  // pool is missing. Loaded lazily; lesson chunks load per topic.
  // Polls from the topic's exit-quiz pool — tried FIRST so lesson mining
  // knows whether it also needs to hunt for poll material.
  let polls: Slide[] = []
  // Lesson part each pool question tests (lesson-built pools tag every item),
  // and the part each lesson slide came from: a poll is placed inside its own
  // part, never in a neighbouring part that happens to share vocabulary.
  const pollPart = new Map<PollSlide, number>()
  const slidePart = new Map<Slide, number>()
  try {
    // Seeded by the slug: regenerating a deck draws the same poll candidates,
    // so a reviewed deck is the deck that gets stored.
    let seed = 0x811c9dc5
    for (let i = 0; i < topicSlug.length; i++) seed = Math.imul(seed ^ topicSlug.charCodeAt(i), 0x01000193)
    const pool = await generateExitQuiz(topicSlug, MAX_POLL_CANDIDATES, undefined, seed >>> 0)
    const seen = new Set<string>()
    for (const q of onTopicFirst(pool, topicSlug, MAX_POLLS)) {
      const raw = q as unknown as Record<string, unknown>
      const correctIndex = (raw.correctAnswer ?? raw.correctIndex ?? 0) as number
      const stem = q.question.trim().toLowerCase()
      if (seen.has(stem)) continue
      seen.add(stem)
      // Poll sources store options in authored order — most exit-quiz pools key
      // option B, lesson exercises key option A — and the deck shows them as
      // given. Seeded by the stem so a pre-built deck and a live rebuild agree.
      const shuffled = shuffleOptions(q.options, correctIndex, q.question)
      const poll: PollSlide = { kind: 'poll', question: q.question, options: shuffled.options, correctIndex: shuffled.correctIndex, explanation: q.explanation }
      polls.push(poll)
      if (typeof raw.partNumber === 'number' && raw.partNumber > 0) pollPart.set(poll, raw.partNumber)
      if (polls.length >= MAX_POLL_CANDIDATES) break
    }
  } catch { polls = [] }

  const lessonPolls: PollSlide[] = []
  const lessonPollPart = new Map<PollSlide, number>()
  const lessonPollSection = new Map<PollSlide, number>() // index into lessonMd of the text section a question follows
  const slideSection = new Map<Slide, number>()
  let anchoredPolls = false
  // Lesson text is gathered first and chunked once the whole lesson is known:
  // the slide budget depends on whether the lesson is prose or math and on
  // how many parts it has (deckLimits). A registered lesson is ALWAYS mined
  // (2026-10-28): it used to be skipped when the summary alone filled six
  // slides, so a topic with a long hand-written summary (Disorders, 5,700
  // chars) taught from the summary and never showed its lesson sections.
  const lessonMd: string[] = []
  const lessonMdPart: number[] = [] // the lesson part each lessonMd entry came from
  const lessonMdTitle: string[] = [] // that part's title: a part's text before its first heading is titled by it
  let partCount = 0
  let limits = DEFAULT_LIMITS
  const droppedSections: string[] = [] // worked examples past the per-part slide allowance
  {
    try {
      const reg = await import('@/data/interactive-lessons/registry')
      const cfg = reg.getInteractiveTopicConfig(topicSlug)
      partCount = cfg?.parts.length ?? 0
      for (let part = 1; part <= partCount; part++) {
        const data = await reg.getInteractiveLessonData(topicSlug, part).catch(() => null)
        // Decks present the default view: low-yield sections and questions
        // are left out (lesson-yield.ts), as they are for students by default.
        for (const sec of filterSectionsForYield(data?.sections ?? [], false)) {
          const secType = (sec as { type?: string }).type
          if (secType === 'text' && typeof sec.content === 'string') {
            // Drop lesson-navigation lines ("Part 3 of 7 — …") — deck pacing
            // is the teacher's, not the lesson's.
            lessonMd.push(stripMetaSections(stripLowYield(sec.content).replace(/^\*\*Part \d+ of \d+.*$/gm, '')))
            lessonMdPart.push(part)
            lessonMdTitle.push(cfg?.parts[part - 1]?.title || topic.title)
          }
          const exercise = (sec as { exercise?: { questions?: unknown[] } }).exercise
          // A 'quiz' section carries one question on the section itself.
          const sectionQuestions = secType === 'quiz' ? [sec] : (exercise?.questions ?? [])
          for (const q of sectionQuestions) {
            if (lessonPolls.length >= MAX_POLL_CANDIDATES) break
            const qq = q as { question?: unknown; options?: unknown; correctAnswer?: unknown; explanation?: unknown }
            if (
              typeof qq.question === 'string' &&
              Array.isArray(qq.options) && qq.options.length >= 2 && qq.options.every(o => typeof o === 'string') &&
              typeof qq.correctAnswer === 'number' && qq.correctAnswer >= 0 && qq.correctAnswer < qq.options.length
            ) {
              const shuffled = shuffleOptions(qq.options as string[], qq.correctAnswer, qq.question)
              const lessonPoll: PollSlide = {
                kind: 'poll',
                question: qq.question,
                options: shuffled.options,
                correctIndex: shuffled.correctIndex,
                explanation: typeof qq.explanation === 'string' ? qq.explanation : '',
              }
              lessonPolls.push(lessonPoll)
              lessonPollPart.set(lessonPoll, part)
              lessonPollSection.set(lessonPoll, lessonMd.length - 1)
            }
          }
        }
      }
    } catch (e) {
      // A registered lesson that fails to load is a broken deck, not a missing
      // one: say so instead of silently teaching from the topic summary.
      console.warn(`[slide-deck] ${topicSlug}: lesson mining failed, deck falls back to the topic summary:`, e instanceof Error ? e.message : e)
    }
  }
  // Polls come from the lesson's own practice questions when it has enough
  // that are not exit-quiz items (MIN_OWN_POLLS); each is placed in its part.
  {
    const stems = new Set<string>()
    try {
      // The whole pool: every static item (templated items differ per draw).
      for (const q of await generateExitQuiz(topicSlug, 1000)) stems.add(q.question.replace(/\s+/g, ' ').trim().toLowerCase())
    } catch { /* no pool: every lesson question is the lesson's own */ }
    const own = ownPolls(lessonPolls, stems)
    if (own.length >= MIN_OWN_POLLS) {
      polls = own
      pollPart.clear()
      for (const p of own) pollPart.set(p, lessonPollPart.get(p)!)
      anchoredPolls = true
      if (process.env.DECK_DEBUG) console.error(`[deck] ${topicSlug}: polls from ${own.length} lesson practice questions (no exit-quiz items)`)
    } else if (process.env.DECK_DEBUG) {
      console.error(`[deck] ${topicSlug}: only ${own.length} lesson practice questions of its own; polls still come from the exit-quiz pool`)
    }
  }
  // Figures and the topic's legacy reveal examples are added after mining;
  // the class-time estimate counts them now so the trim lands on budget.
  const { DECK_FIGURES } = await import('@/data/deck-figures')
  const extraSlides = (DECK_FIGURES[topicSlug]?.length ?? 0) + Math.min(topic.exampleProblems.length, MAX_EXAMPLES) * 3
  if (lessonMd.length > 0) {
    const prose = !/\$/.test(summaryMd + lessonMd.join(''))
    limits = deckLimits(prose, partCount)
    // Problems shown per part, trimmed from the last part backwards until
    // the deck fits a class (CLASS_MINUTES_MAX). The lesson keeps every
    // problem; the deck shows the ones there is time for.
    const problemsFor = new Map<number, number>()
    const mine = () => {
      const budgets = new Map<number, WorkedBudget>()
      const budgetFor = (part: number) => {
        if (!budgets.has(part)) budgets.set(part, { problems: problemsFor.get(part) ?? MAX_DECK_PROBLEMS_PER_PART, dropped: [] })
        return budgets.get(part)!
      }
      const made = lessonMd.flatMap((md, i) => {
        const out = contentSlidesFrom(md, lessonMdTitle[i] ?? topic.title, limits, budgetFor(lessonMdPart[i]))
        for (const s of out) slidePart.set(s, lessonMdPart[i])
        for (const s of out) slideSection.set(s, i)
        return out
      }).filter((s) => s.blocks.length > 0)
      return { slides: made, dropped: [...budgets.values()].flatMap((b) => b.dropped) }
    }
    // Polls by lesson length, not by a slide-count cliff: deckLimits grows
    // the poll budget in 28-slide blocks, so trimming four orphan slides from
    // a two-part lesson halved its checks (16 → 8). A two-part lesson gets 12,
    // three or more get the full 16.
    const pollFloor = Math.min(MAX_DECK_POLLS, MAX_POLLS + 4 * (partCount - 1))
    let mined = mine()
    const pollsPlanned = Math.min(polls.length, Math.max(limits.maxPolls, pollFloor))
    const classMinutes = () => estimateMinutes(mined.slides, pollsPlanned) + extraSlides * SLIDE_MINUTES.content
    for (let part = partCount; part >= 1 && classMinutes() > CLASS_MINUTES_MAX; part--) {
      if ((problemsFor.get(part) ?? MAX_DECK_PROBLEMS_PER_PART) <= 1) continue
      problemsFor.set(part, 1)
      mined = mine()
    }
    const lessonSlides = mined.slides
    droppedSections.push(...mined.dropped)
    if (process.env.DECK_DEBUG) console.error(`[deck] ${topicSlug}: ${partCount} parts, ${lessonMd.length} lesson sections mined → ${lessonSlides.length} slides (summary ${content.length}); ≈${classMinutes().toFixed(0)} min${problemsFor.size ? `, one problem in part${problemsFor.size > 1 ? 's' : ''} ${[...problemsFor.keys()].sort().join(', ')}` : ''}`)
    // Topic.textContent is a summary of the same lesson; once the lesson
    // itself is on the slides, the summary only repeats it (a second "Key
    // Takeaways" early in the deck). The agenda slide still previews the arc.
    const summary = lessonSlides.length >= SUMMARY_REDUNDANT_AT ? [] : content
    // A worked example's part slides re-present a problem one question at a
    // time; they never count against the budget, so they cannot push the end
    // of the lesson off the deck.
    const partSlides = lessonSlides.filter((s) => PART_SUFFIX.test(s.title.replace(/\s*\(cont\.\)\s*$/i, ''))).length
    limits = deckLimits(prose, partCount, summary.length + lessonSlides.length - partSlides)
    limits = { ...limits, maxPolls: Math.max(limits.maxPolls, pollFloor) }
    content = [...summary, ...lessonSlides].slice(0, limits.maxSlides + partSlides)
  }

  // Still thin after lesson mining: fall back to material every topic
  // reliably has — the audited flashcard bank. (Worked examples are no longer
  // folded in here; they get their own relevance-placed slides below.)
  if (content.length < 6) {
    const cards = topic.flashcards
    for (let i = 0; i < cards.length && content.length < MAX_CONTENT_SLIDES; i += 3) {
      const chunk = cards.slice(i, i + 3)
      if (chunk.length === 0) break
      content.push({
        kind: 'content',
        title: cards.length > 3 ? `Key Concepts (${Math.floor(i / 3) + 1})` : 'Key Concepts',
        blocks: chunk.flatMap(c => [`• ${c.front}`, `→ ${c.back}`]),
      })
      if (content.length >= 9) break // enough for a full block; keep pace brisk
    }
  }

  if (polls.length < 2 && lessonPolls.length > 0) {
    const seen = new Set(polls.map(p => (p as { question: string }).question.trim().toLowerCase()))
    for (const lp of lessonPolls) {
      if (polls.length >= MAX_POLLS) break
      const stem = (lp as { question: string }).question.trim().toLowerCase()
      if (!seen.has(stem)) { seen.add(stem); polls.push(lp) }
    }
  }

  // ---- Worked examples: progressive-reveal sequences (question → solution) ----
  const exampleGroups: ContentSlide[][] = topic.exampleProblems
    .slice(0, MAX_EXAMPLES)
    .map((ex) => exampleRevealSlides(ex.question, ex.solution))

  // A topic with no prose content teaches from its examples instead.
  if (content.length === 0 && exampleGroups.length > 0) {
    content.push(...exampleGroups.flat())
    exampleGroups.length = 0
  }

  // ---- Authored figures lead their sections (src/data/deck-figures) ----
  // Not wrapped in try/catch on purpose: a figure file that fails to import
  // (a half-edited sibling, a type error) used to be swallowed here, and the
  // deck was silently stored with NO figures (found 2026-10-29). A broken
  // registry must fail the regeneration run instead.
  // A figure drawn for a worked example that is now past its part's slide
  // allowance goes with it; any other unmatched figure still fails loudly.
  const figures = DECK_FIGURES[topicSlug]?.filter((p) => {
    const needle = p.at.trim().toLowerCase()
    const matches = content.some((s) => slideUnitKey(s.title).toLowerCase().startsWith(needle))
    return matches || !droppedSections.some((t) => t.toLowerCase().startsWith(needle))
  })
  content = applyDeckFigures(content, figures)
  // Figure slides are new objects: give each the part of its section (the
  // next parted slide for a lead figure, the previous one otherwise).
  content.forEach((s, i) => {
    if (slidePart.has(s)) return
    const key = slideUnitKey(s.title)
    const near = content.slice(i + 1).find((t) => slidePart.has(t) && slideUnitKey(t.title) === key)
      ?? content.slice(0, i).reverse().find((t) => slidePart.has(t))
      ?? content.slice(i + 1).find((t) => slidePart.has(t))
    if (near) slidePart.set(s, slidePart.get(near)!)
  })

  // ---- Segment the content into teaching beats of ~3 slides (whole units) ----
  const segments: ContentSlide[][] = segmentContent(content, SEGMENT_SIZE, (next, prev) => {
    const a = slidePart.get(prev), b = slidePart.get(next)
    if (a !== undefined && b !== undefined && a !== b) return true
    return isRecapSlide(next.title) !== isRecapSlide(prev.title)
  })
  // Recap beats take no polls: a check belongs before the takeaways that
  // answer it, so a poll matched here moves to the part's last teaching beat.
  const recapSeg = segments.map((seg) => isRecapSlide(seg[0].title))

  // ---- Place worked examples after the segment whose concepts they apply ----
  const segTerms = segments.map((seg) => {
    const t = new Set<string>()
    for (const s of seg) for (const term of termsOf(slideText(s))) t.add(term)
    return t
  })
  const examplesBySeg = new Map<number, ContentSlide[]>()
  const tailExamples: ContentSlide[] = []
  for (const group of exampleGroups) {
    const groupTerms = termsOf(group.map(slideText).join(' '))
    const idx = bestSegment(groupTerms, segTerms)
    if (idx >= 0) {
      examplesBySeg.set(idx, [...(examplesBySeg.get(idx) ?? []), ...group])
      for (const term of groupTerms) segTerms[idx].add(term) // polls may match the example itself
    } else {
      tailExamples.push(...group)
    }
  }

  // ---- Place each poll after the segment that taught it (never before) ----
  // Words found across most of the deck ("passage", "author", "CARS" in a CARS
  // deck) say nothing about WHICH beat taught a question, so they don't count
  // toward a match — otherwise a generic strategy question attaches itself to
  // whatever beat happens to share two common words. Within a beat, the
  // closest-matching questions are used first.
  const deckCommon = new Set(
    [...new Set(segTerms.flatMap((t) => [...t]))].filter((term) => segTerms.filter((t) => t.has(term)).length > Math.max(1, segTerms.length / 2)),
  )
  // A poll that restates a worked problem the class just solved is not a
  // check — and polls rank by overlap, so that twin is exactly the one that
  // lands right after the problem (reviews, 2026-11-04). Polls whose terms
  // mostly come from one worked problem on the slides rank last in their beat
  // and are used only when no other question can fill the budget. Dropping
  // them outright cost chemistry decks up to a third of their polls, because
  // shared vocabulary makes many of their questions score as twins.
  const problemTerms = new Map<string, Set<string>>()
  for (const s of content) {
    if (!/^Worked Examples?\b/i.test(s.title)) continue
    const key = s.title.replace(/\s*\(cont\.\)\s*$/i, '').replace(/\s*·\s*Part \([a-z]\)$/i, '').replace(/\s*\([a-z]\)$/i, '')
    const set = problemTerms.get(key) ?? new Set<string>()
    for (const t of termsOf(slideText(s))) set.add(t)
    problemTerms.set(key, set)
  }
  const restatesProblem = (p: PollSlide) => {
    const terms = [...termsOf(`${p.question} ${p.options.join(' ')}`)].filter((t) => !deckCommon.has(t))
    if (terms.length < 4) return false
    return [...problemTerms.values()].some((set) => terms.filter((t) => set.has(t)).length / terms.length >= POLL_TWIN_OVERLAP)
  }
  const twins = new Set((polls as PollSlide[]).filter(restatesProblem))
  if (process.env.DECK_DEBUG === 'twins') {
    for (const p of polls as PollSlide[]) {
      const terms = [...termsOf(`${p.question} ${p.options.join(' ')}`)].filter((t) => !deckCommon.has(t))
      const best = Math.max(0, ...[...problemTerms.values()].map((set) => terms.filter((t) => set.has(t)).length / Math.max(1, terms.length)))
      console.error(`[twin] ${best.toFixed(2)} n=${terms.length} ${p.question.slice(0, 90)}`)
    }
  }
  if (process.env.DECK_DEBUG) console.error(`[deck] ${topicSlug}: ${twins.size} of ${polls.length} poll candidates restate a worked problem`, [...twins].map((p) => p.question.slice(0, 70)))
  const pollsBySeg = new Map<number, { poll: PollSlide; score: number }[]>()
  const reviewPolls: PollSlide[] = []
  // Each beat belongs to the lesson part most of its slides came from (figure
  // and summary slides carry no part). A part-tagged poll is matched only
  // against its own part's beats; when none shares its vocabulary it goes
  // after that part's last beat, once the whole part has been taught. Reviews
  // (2026-11-04) found polls landing a part early or late on shared words.
  const segPart = segments.map((seg) => {
    const counts = new Map<number, number>()
    for (const s of seg) {
      const p = slidePart.get(s)
      if (p !== undefined) counts.set(p, (counts.get(p) ?? 0) + 1)
    }
    let best: number | undefined
    for (const [p, n] of counts) if (best === undefined || n > counts.get(best)!) best = p
    return best
  })
  const teachTerms = segTerms.map((t, i) => (recapSeg[i] ? new Set<string>() : t))
  // Inside its own part a poll goes to the beat that shares the MOST of its
  // words (ties to the later beat), not the rarity-weighted match used across
  // a whole deck: a cascade poll was landing on the hormone-classes beat two
  // slides before the cascade was taught, because "hormone" was rarer there.
  // … and among beats sharing a substantial part of its words, the LATEST
  // one: an intro beat often names a concept that a later beat teaches, and
  // a poll placed after the later beat can never come before its lesson.
  const mostOverlap = (terms: Set<string>, cands: number[]): number => {
    const counts = cands.map((i) => { let n = 0; for (const t of terms) if (teachTerms[i].has(t)) n++; return n })
    const max = Math.max(0, ...counts)
    if (max < 2) return -1
    const floor = Math.max(2, Math.ceil(max * 0.6))
    for (let k = cands.length - 1; k >= 0; k--) if (counts[k] >= floor) return cands[k]
    return -1
  }
  const placePoll = (p: PollSlide, terms: Set<string>): number => {
    const part = pollPart.get(p)
    const own = part === undefined ? [] : segPart.flatMap((sp, i) => (sp === part && !recapSeg[i] ? [i] : []))
    if (own.length === 0) return bestSegment(terms, teachTerms)
    const local = mostOverlap(terms, own)
    return local >= 0 ? local : own[own.length - 1]
  }
  for (const p of polls as PollSlide[]) {
    const terms = new Set([...termsOf(`${p.question} ${p.options.join(' ')}`)].filter((t) => !deckCommon.has(t)))
    const idx = placePoll(p, terms)
    if (idx >= 0) {
      const score = [...terms].filter((t) => segTerms[idx].has(t)).length
      pollsBySeg.set(idx, [...(pollsBySeg.get(idx) ?? []), { poll: p, score }])
    } else reviewPolls.push(p)
  }

  // Budget: same scaling as before (rich deck → up to 5 checks, thin → ≥2).
  // Matched polls spend the budget first; unmatched review polls only top a
  // deck up to its 2-poll minimum. When more beats have a matching question
  // than the budget allows, the polled beats are spread evenly through the
  // deck (one each) rather than taken front to back — a two-block deck used
  // to put all 16 checks in its first half. Any budget left after that pass
  // adds a second poll to beats that have one, again in lesson order.
  const pollTarget = content.length === 0
    ? polls.length
    : Math.min(polls.length, limits.maxPolls, Math.max(2, Math.ceil(content.length / 2)))
  let pollBudget = pollTarget
  const chosenBySeg = new Map<number, PollSlide[]>()
  let matchedChosen = 0
  const rankedBySeg = new Map(
    [...pollsBySeg].map(([i, ms]) => [
      i,
      [...ms].sort((a, b) => Number(twins.has(a.poll)) - Number(twins.has(b.poll)) || b.score - a.score).map((m) => m.poll),
    ] as const),
  )
  const matchedBeats = [...rankedBySeg.keys()].sort((a, b) => a - b)
  // Spend `budget` over `beats`: one poll per beat spread evenly, then a
  // second per beat in lesson order, then twins fill any gap. Twins sort last,
  // so the non-twin list is a prefix of each beat's ranking and `have` always
  // indexes into it. Returns what it spent.
  const fill = (beats: number[], budget: number): number => {
    let left = budget
    const spread = beats.length > left && left > 1
      ? [...new Set(Array.from({ length: left }, (_, k) => beats[Math.round((k * (beats.length - 1)) / (left - 1))]))]
      : beats
    for (const [perBeat, allowTwins] of [[1, false], [2, false], [2, true]] as const) {
      for (const i of perBeat === 1 ? spread : beats) {
        if (left <= 0) break
        const have = chosenBySeg.get(i) ?? []
        const ranked = (rankedBySeg.get(i) ?? []).filter((p) => allowTwins || !twins.has(p))
        const take = ranked.slice(have.length, Math.min(perBeat, have.length + left))
        if (take.length === 0) continue
        chosenBySeg.set(i, [...have, ...take])
        left -= take.length
      }
    }
    return budget - left
  }
  // Lessons with parts share the budget evenly across parts (a part that runs
  // out of questions hands its share on), so one long part cannot take most
  // of the checks. Beats without a part form their own group.
  const groups = [...new Set(matchedBeats.map((i) => segPart[i] ?? -1))].map((p) => matchedBeats.filter((i) => (segPart[i] ?? -1) === p))
  if (groups.length <= 1) {
    const spent = fill(matchedBeats, pollBudget)
    pollBudget -= spent
    matchedChosen += spent
  } else {
    let open = groups
    while (pollBudget > 0 && open.length > 0) {
      const share = Math.max(1, Math.floor(pollBudget / open.length))
      const next: number[][] = []
      for (const g of open) {
        if (pollBudget <= 0) break
        const want = Math.min(share, pollBudget)
        const spent = fill(g, want)
        pollBudget -= spent
        matchedChosen += spent
        if (spent === want) next.push(g)
      }
      open = next
    }
  }
  const chosenReview = reviewPolls.slice(0, Math.min(pollBudget, Math.max(0, 2 - matchedChosen)))
  if (process.env.DECK_DEBUG === 'parts') {
    for (const [i, ps] of [...chosenBySeg].sort((a, b) => a[0] - b[0])) {
      for (const p of ps) console.error(`[part] beat ${i} (part ${segPart[i] ?? '-'}) ← poll part ${pollPart.get(p) ?? '-'}${twins.has(p) ? ' TWIN' : ''}: ${p.question.slice(0, 60)}`)
    }
  }

  // ---- Intro: title + "what we'll cover" agenda built from section titles ----
  const slides: Slide[] = [{
    kind: 'title',
    title: topic.title,
    subtitle: topic.category?.course?.name ? `${topic.category.course.name} · in-class lesson` : 'In-class lesson',
  }]
  // One teaching heading per lesson part first, then a second round, up to
  // six — not the first six headings, which were all Part 1's (and its recap).
  // Headings that name a step of the teaching, not a subject ("The trap", "How
  // to spot it"), tell the class nothing on the agenda.
  const genericHeading = /^(The (?:\w+ )?(?:traps?|method|check)\b|(?:How|Where) to spot\b|Worked\b.*\bexample|Reasoning$|Working it$|Sorting the choices$|Before the exit quiz$)/i
  const skipAgenda = (t: string) => t === topic.title || /^(Key Concepts|Worked Examples?|Key Takeaways|Common Traps)\b/i.test(t) || genericHeading.test(t) || t.endsWith('(cont.)')
  const onAgenda = new Set<string>()
  const headingsByPart = new Map<number, string[]>()
  for (const c of content) {
    if (skipAgenda(c.title)) continue
    const list = headingsByPart.get(slidePart.get(c) ?? 0) ?? []
    if (!onAgenda.has(c.title)) { onAgenda.add(c.title); list.push(c.title) }
    headingsByPart.set(slidePart.get(c) ?? 0, list)
  }
  // Shares are dealt round-robin so every part is represented, then the
  // agenda is written in lesson order (Part 1's headings, then Part 2's…).
  const agendaParts = [...headingsByPart.keys()].sort((a, b) => a - b)
  const share = new Map(agendaParts.map((p) => [p, 0]))
  for (let round = 0, total = 0, added = true; added && total < 6; round++) {
    added = false
    for (const p of agendaParts) {
      if (total < 6 && headingsByPart.get(p)![round]) { share.set(p, round + 1); total++; added = true }
    }
  }
  const agendaTitles = agendaParts.flatMap((p) => headingsByPart.get(p)!.slice(0, share.get(p)))
  if (agendaTitles.length >= 2) {
    slides.push({
      kind: 'content',
      title: "What We'll Cover",
      blocks: agendaTitles.map((t) => `- ${displayTitle(t)}`),
    })
  }

  // ---- Assemble: beats of concepts → worked example(s) → matched poll ----
  if (anchoredPolls && content.some((c) => slideSection.has(c))) {
    // The lesson's own questions, shown where the lesson asks them
    // (placeAnchoredPolls). A slide added after mining (a figure) belongs to
    // the section of the unit it sits in, else to the section before it.
    const sectionOf = content.map((c, i) => {
      if (slideSection.has(c)) return slideSection.get(c)!
      const key = slideUnitKey(c.title)
      const next = content.slice(i + 1).find((t) => slideSection.has(t) && slideUnitKey(t.title) === key)
      const prev = content.slice(0, i).reverse().find((t) => slideSection.has(t))
      return slideSection.get(next ?? prev ?? content.find((t) => slideSection.has(t))!)!
    })
    const groups: AnchoredGroup<ContentSlide>[] = []
    content.forEach((c, i) => {
      const last = groups[groups.length - 1]
      if (last && last.section === sectionOf[i]) last.slides.push(c)
      else groups.push({ section: sectionOf[i], part: lessonMdPart[sectionOf[i]], slides: [c] })
    })
    for (const g of groups) {
      g.recap = g.slides.every((x) => isRecapSlide(x.title))
      const terms = new Set<string>()
      for (const x of g.slides) for (const t of termsOf(slideText(x))) if (!deckCommon.has(t)) terms.add(t)
      g.terms = terms
    }
    const anchored: AnchoredPoll<PollSlide>[] = (polls as PollSlide[]).map((p, order) => ({
      poll: p,
      section: lessonPollSection.get(p) ?? -1,
      order,
      twin: twins.has(p),
      terms: new Set([...termsOf(`${p.question} ${p.options.join(' ')}`)].filter((t) => !deckCommon.has(t))),
    }))
    slides.push(...placeAnchoredPolls<ContentSlide, PollSlide>(groups, anchored))
    // A lesson this long carries its own worked examples; the topic's older
    // stand-alone examples would only trail in after its recap.
    if (content.length < SUMMARY_REDUNDANT_AT) slides.push(...exampleGroups.flat())
  } else {
    segments.forEach((seg, i) => {
      slides.push(...seg)
      slides.push(...(examplesBySeg.get(i) ?? []))
      slides.push(...(chosenBySeg.get(i) ?? []))
    })
    slides.push(...tailExamples)
    slides.push(...chosenReview) // review checks — everything has been covered by now
  }
  slides.push({ kind: 'quiz', topicSlug, title: topic.title })

  return { title: topic.title, slides: slides.map(displayTitled) }
}

/**
 * The title a slide SHOWS, applied once the deck is assembled (figure
 * placement, unit grouping and poll placement all key on the full title):
 * a worked example's part slides drop the "Worked Example — " prefix, and a
 * long section heading drops its parenthetical subtitle, so titles fit one
 * line at 1280 px instead of wrapping over the slide (owner: clutter).
 */
export function displayTitle(title: string): string {
  const cont = /\s*\(cont\.\)\s*$/i.test(title) ? ' (cont.)' : ''
  let base = title.replace(/\s*\(cont\.\)\s*$/i, '').trim()
  const suffix = base.match(PART_SUFFIX)?.[0] ?? ''
  let name = suffix ? base.slice(0, base.length - suffix.length).replace(/^Worked Examples?\s*(?:—|–|-|:)\s*/i, '') : base
  if (name.length + suffix.length > 56) {
    const m = name.match(/^(.{12,}?)\s*\(([^()$]{8,})\)$/)
    if (m) name = m[1].trim()
  }
  base = name + suffix
  return base + cont
}
function displayTitled(s: Slide): Slide {
  return s.kind === 'content' ? { ...s, title: displayTitle(s.title) } : s
}

/** Read the revealed-slide list off a deck row's Json column. */
export function revealedList(revealed: unknown): number[] {
  return Array.isArray(revealed) ? revealed.filter((x): x is number => typeof x === 'number') : []
}
