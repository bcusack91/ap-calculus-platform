import { isValidElement, type ReactNode } from 'react'
import { BookOpen, PenLine, Clock } from 'lucide-react'
import type { MDXComponents } from 'mdx/types'
import { CramChecklist } from '@/components/cram/CramChecklist'

/**
 * How a cram plan's markdown is drawn (passed to the MDX body as `components`).
 *
 * The plans are plain markdown with a regular shape: "## Day 1: Title (4
 * hrs)", "### What to review (90 min)", bullet lists, and a quoted tip. Drawn
 * as ordinary prose that shape was invisible, so here a day heading becomes a
 * numbered banner, a timed sub-heading gets an icon and a time chip, bullets
 * become a checklist and a quote becomes a tip box. The markdown files are
 * unchanged.
 */

export function textOf(node: ReactNode): string {
  if (node == null || typeof node === 'boolean') return ''
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  if (Array.isArray(node)) return node.map(textOf).join('')
  if (isValidElement(node)) return textOf((node.props as { children?: ReactNode }).children)
  return ''
}

export interface StepHeading {
  /** Small word on the badge: "Day", "Week", or "" for a weekday heading. */
  kind: string
  /** Large text on the badge: "1", "2-3", or "Mon". */
  number: string
  /** Name used in the jump links: "Day 1", "Week 2", "Monday". */
  label: string
  title: string
  time: string | null
}

const WEEKDAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

/**
 * "Day 1: The Big 3 (4 hrs)", "Day 1 (Monday): Periods 1–3" or "Monday —
 * Period 4" → its parts; null for any other heading.
 */
export function parseStepHeading(raw: string): StepHeading | null {
  const text = raw.replace(/\*\*/g, '').trim()
  const timed = text.match(/^(.*?)\s*\(([^()]*\d[^()]*(?:hr|min|hour)[^()]*)\)$/i)
  const body = timed ? timed[1] : text
  const time = timed ? timed[2].trim() : null

  const m = body.match(/^(Day|Week)\s+(\d+(?:\s*[–-]\s*\d+)?)(?:\s*\(([^()]*)\))?\s*(?:[:—–-]\s*(.+))?$/)
  if (m) {
    const number = m[2].replace(/\s/g, '')
    const title = [m[3], m[4]].filter(Boolean).join(': ') || `${m[1]} ${number}`
    return { kind: m[1], number, label: `${m[1]} ${number}`, title, time }
  }
  const w = body.match(new RegExp(`^(${WEEKDAYS.join('|')})\\s*(?:[:—–-]\\s*(.+))?$`))
  if (w) return { kind: '', number: w[1].slice(0, 3), label: w[1], title: w[2] ?? w[1], time }
  return null
}

/** Anchor id for a step heading, e.g. "day-1" or "monday". */
export function stepId(step: StepHeading): string {
  return step.label.toLowerCase().replace(/[^a-z0-9]+/g, '-')
}

/** "What to review (90 min)" → label + time; a heading with no time is left whole. */
export function parseTimedHeading(text: string): { label: string; time: string | null } {
  const m = text.trim().match(/^(.+?)\s*\(([^()]*\d[^()]*)\)$/)
  return m ? { label: m[1].trim(), time: m[2].trim() } : { label: text.trim(), time: null }
}

/** The plan's day or week headings, read from the markdown source, for the jump links. */
export function planSteps(markdown: string): { id: string; label: string }[] {
  const out: { id: string; label: string }[] = []
  for (const line of markdown.split('\n')) {
    if (!line.startsWith('## ')) continue
    const step = parseStepHeading(line.slice(3))
    if (step && !out.some((o) => o.id === stepId(step))) out.push({ id: stepId(step), label: step.label })
  }
  return out
}

const tidy = (s: string) => s.replace(/\s+—\s+/g, ': ')

function TimeChip({ time }: { time: string }) {
  return (
    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-semibold text-gray-700 dark:bg-gray-800 dark:text-gray-300">
      <Clock className="h-3.5 w-3.5" aria-hidden />
      {tidy(time)}
    </span>
  )
}

export const cramComponents: MDXComponents = {
  h2: ({ children }) => {
    const step = parseStepHeading(textOf(children))
    if (!step) {
      return (
        <h2 className="not-prose mt-12 mb-3 scroll-mt-24 border-t border-gray-200 pt-8 text-xl font-bold text-gray-900 dark:border-gray-700 dark:text-white">
          {children}
        </h2>
      )
    }
    return (
      <h2
        id={stepId(step)}
        className="not-prose mt-12 mb-4 flex scroll-mt-32 flex-wrap items-center gap-x-4 gap-y-2 rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 dark:border-gray-700 dark:bg-gray-800/60"
      >
        <span className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-xl bg-brand-gradient text-white">
          {step.kind && <span className="text-[0.6rem] font-bold uppercase leading-none tracking-wider">{step.kind}</span>}
          <span className={step.kind ? 'text-lg font-black leading-tight' : 'text-sm font-black uppercase'}>{step.number}</span>
        </span>
        <span className="min-w-0 flex-1 text-lg font-bold leading-snug text-gray-900 sm:text-xl dark:text-white">{tidy(step.title)}</span>
        {step.time && <TimeChip time={step.time} />}
      </h2>
    )
  },
  h3: ({ children }) => {
    const { label, time } = parseTimedHeading(textOf(children))
    const Icon = /practice|quiz|prompt|drill|timed/i.test(label) ? PenLine : /review|read|instruction|topics|checklist/i.test(label) ? BookOpen : null
    return (
      <h3 className="not-prose mt-6 mb-1 flex flex-wrap items-center gap-2 text-base font-bold text-gray-900 dark:text-white">
        {Icon && <Icon className="h-4 w-4 text-accent" aria-hidden />}
        <span>{time ? label : children}</span>
        {time && <TimeChip time={time} />}
      </h3>
    )
  },
  ul: ({ children }) => <CramChecklist>{children}</CramChecklist>,
  blockquote: ({ children }) => (
    <aside className="not-prose my-5 rounded-xl border-l-4 border-amber-400 bg-amber-50 px-4 py-3 text-[0.95rem] leading-relaxed text-gray-800 dark:border-amber-500 dark:bg-amber-900/20 dark:text-gray-200 [&_p]:m-0">
      {children}
    </aside>
  ),
  table: ({ children }) => (
    <div className="my-5 overflow-x-auto">
      <table>{children}</table>
    </div>
  ),
}
