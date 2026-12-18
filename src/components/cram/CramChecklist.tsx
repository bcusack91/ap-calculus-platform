'use client'

import { Children, isValidElement, useEffect, useState, useSyncExternalStore, type ReactNode } from 'react'
import { usePathname } from 'next/navigation'
import { Check } from 'lucide-react'

/**
 * A cram plan's bullet lists as a checklist a student ticks off as they go.
 * Ticks are kept in this browser only (localStorage), per page, so there is
 * nothing to sign in for and nothing sent anywhere.
 */

const EVENT = 'cram-checklist-change'
const prefix = (pathname: string) => `cram:${pathname}:`

function textOf(node: ReactNode): string {
  if (node == null || typeof node === 'boolean') return ''
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  if (Array.isArray(node)) return node.map(textOf).join('')
  if (isValidElement(node)) return textOf((node.props as { children?: ReactNode }).children)
  return ''
}

function hash(text: string): string {
  let h = 5381
  for (let i = 0; i < text.length; i++) h = ((h << 5) + h + text.charCodeAt(i)) | 0
  return (h >>> 0).toString(36)
}

function read(key: string): boolean {
  try {
    return window.localStorage.getItem(key) === '1'
  } catch {
    return false
  }
}

function write(key: string, on: boolean) {
  try {
    if (on) window.localStorage.setItem(key, '1')
    else window.localStorage.removeItem(key)
  } catch {
    // Private windows can refuse storage; the tick still shows until reload.
  }
  window.dispatchEvent(new Event(EVENT))
}

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange)
  window.addEventListener('storage', onChange)
  return () => {
    window.removeEventListener(EVENT, onChange)
    window.removeEventListener('storage', onChange)
  }
}

function Item({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const key = prefix(pathname) + hash(textOf(children))
  // localStorage is the one source of truth; unticked on the server render.
  const done = useSyncExternalStore(subscribe, () => read(key), () => false)

  return (
    <li className="list-none">
      <label
        data-cram-item={key}
        className="flex cursor-pointer items-start gap-3 rounded-lg px-2 py-1.5 -mx-2 transition-colors hover:bg-gray-50 dark:hover:bg-gray-800/60"
      >
        <input
          type="checkbox"
          checked={done}
          onChange={(e) => write(key, e.target.checked)}
          className="peer sr-only"
        />
        <span
          aria-hidden
          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-accent ${
            done ? 'border-green-600 bg-green-600 text-white' : 'border-gray-300 bg-white dark:border-gray-600 dark:bg-gray-900'
          }`}
        >
          {done && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
        </span>
        <span className={done ? 'text-gray-500 line-through decoration-gray-400 dark:text-gray-500' : 'text-gray-800 dark:text-gray-200'}>
          {children}
        </span>
      </label>
    </li>
  )
}

/** Replaces <ul> in a cram plan: each bullet becomes a tickable row. */
export function CramChecklist({ children }: { children?: ReactNode }) {
  return (
    <ul className="not-prose my-3 space-y-0.5 pl-0 text-[0.95rem] leading-relaxed">
      {Children.toArray(children)
        .filter(isValidElement)
        .map((child, i) => (
          <Item key={i}>{(child.props as { children?: ReactNode }).children}</Item>
        ))}
    </ul>
  )
}

/** "7 of 31 done" with a bar; counts the rows on the page. */
export function CramProgress() {
  const pathname = usePathname()
  const [state, setState] = useState<{ done: number; total: number } | null>(null)

  useEffect(() => {
    const count = () => {
      const rows = Array.from(document.querySelectorAll<HTMLElement>('[data-cram-item]'))
      const keys = new Set(rows.map((r) => r.dataset.cramItem!))
      let done = 0
      keys.forEach((k) => {
        if (read(k)) done++
      })
      setState({ done, total: keys.size })
    }
    // The plan body can arrive after this bar mounts, so count again once the
    // page has settled.
    const first = window.requestAnimationFrame(count)
    const settled = window.setTimeout(count, 600)
    window.addEventListener(EVENT, count)
    return () => {
      window.cancelAnimationFrame(first)
      window.clearTimeout(settled)
      window.removeEventListener(EVENT, count)
    }
  }, [pathname])

  if (!state || state.total === 0) return null
  const pct = Math.round((state.done / state.total) * 100)
  const reset = () => {
    document.querySelectorAll<HTMLElement>('[data-cram-item]').forEach((r) => {
      try {
        window.localStorage.removeItem(r.dataset.cramItem!)
      } catch {}
    })
    window.location.reload()
  }

  return (
    <div className="sticky top-16 z-10 -mx-2 mb-6 rounded-xl border border-gray-200 bg-white/95 px-4 py-2.5 shadow-sm backdrop-blur dark:border-gray-700 dark:bg-gray-900/95">
      <div className="flex items-center justify-between gap-3 text-sm">
        <span className="font-semibold text-gray-900 dark:text-white">
          {state.done === state.total ? 'All done. Nice work! 🎉' : `${state.done} of ${state.total} checked off`}
        </span>
        <span className="flex items-center gap-3">
          <span className="tabular-nums text-gray-600 dark:text-gray-400">{pct}%</span>
          {state.done > 0 && (
            <button type="button" onClick={reset} className="text-xs font-medium text-gray-600 underline hover:text-gray-900 dark:text-gray-400 dark:hover:text-white">
              Start over
            </button>
          )}
        </span>
      </div>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Plan progress">
        <div className="h-full rounded-full bg-green-600 transition-all" style={{ width: `${pct}%` }} />
      </div>
    </div>
  )
}
