'use client'

import { useState } from 'react'
import { CheckCircle2, ChevronDown, Circle, Lock, PlayCircle, SkipForward } from 'lucide-react'
import { displayMinutes, type NavState } from '@/lib/lesson-engine'

export type ModuleNavItem = {
  label: string
  minutes: number
  state: NavState
  /** A check (question) rather than a reading step. */
  isCheck: boolean
}

/**
 * The text lesson's section list, like the video player's clip list: every
 * section of the current part with its done / skipped / locked state and a
 * time estimate (reading at 200 words a minute). Sections up to the first
 * unfinished check can be opened; later ones unlock as the checks are done.
 */
export default function ModuleNavigator({
  items,
  partLabel,
  onSelect,
}: {
  items: ModuleNavItem[]
  /** e.g. "Part 2 of 5", or null for a one-part lesson. */
  partLabel: string | null
  onSelect: (index: number) => void
}) {
  const [open, setOpen] = useState(false)
  const done = items.filter((i) => i.state === 'done').length
  const minutesLeft = items.reduce((n, i) => (i.state === 'done' ? n : n + i.minutes), 0)
  const listId = 'lesson-module-navigator'

  return (
    <nav aria-label="Lesson sections" className="rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-900">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={listId}
        className="flex w-full items-center justify-between gap-3 rounded-2xl px-4 py-3 text-left hover:bg-gray-50 dark:hover:bg-gray-800"
      >
        <span className="min-w-0">
          <span className="block text-sm font-semibold text-gray-900 dark:text-gray-100">
            {partLabel ? `${partLabel} · ` : ''}
            {items.length} sections
          </span>
          <span className="block text-xs text-gray-500 dark:text-gray-400">
            {done} of {items.length} done
            {done < items.length ? ` · about ${displayMinutes(minutesLeft)} min left` : ''}
          </span>
        </span>
        <ChevronDown className={`h-5 w-5 shrink-0 text-gray-500 transition-transform dark:text-gray-400 ${open ? 'rotate-180' : ''}`} aria-hidden />
      </button>
      {open && (
        <ol id={listId} className="space-y-1 px-2 pb-2">
          {items.map((item, i) => {
            const locked = item.state === 'locked'
            const current = item.state === 'current'
            const Icon =
              item.state === 'done' ? CheckCircle2 : locked ? Lock : current ? PlayCircle : item.state === 'skipped' ? SkipForward : Circle
            const stateText =
              item.state === 'done' ? 'done' : item.state === 'skipped' ? 'skipped' : locked ? 'locked' : current ? 'you are here' : ''
            return (
              <li key={i}>
                <button
                  type="button"
                  onClick={() => !locked && onSelect(i)}
                  disabled={locked}
                  aria-current={current ? 'step' : undefined}
                  className={`flex w-full items-start gap-3 rounded-xl px-3 py-2 text-left transition-colors ${
                    current
                      ? 'bg-accent-subtle ring-1 ring-accent-muted dark:bg-accent-light/20 dark:ring-accent-hover'
                      : locked
                        ? 'cursor-not-allowed opacity-50'
                        : 'hover:bg-gray-50 dark:hover:bg-gray-800'
                  }`}
                >
                  <Icon
                    className={`mt-0.5 h-5 w-5 shrink-0 ${
                      item.state === 'done'
                        ? 'text-green-600 dark:text-green-400'
                        : current
                          ? 'text-accent dark:text-accent-muted'
                          : item.state === 'skipped'
                            ? 'text-amber-500 dark:text-amber-400'
                            : 'text-gray-400 dark:text-gray-500'
                    }`}
                    aria-hidden
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-medium text-gray-900 dark:text-gray-100">
                      {i + 1}. {item.label}
                    </span>
                    <span className="block text-xs text-gray-500 dark:text-gray-400">
                      {item.isCheck ? 'Check' : 'Reading'} · {displayMinutes(item.minutes)} min
                      {stateText ? ` · ${stateText}` : ''}
                    </span>
                  </span>
                </button>
              </li>
            )
          })}
        </ol>
      )}
    </nav>
  )
}
