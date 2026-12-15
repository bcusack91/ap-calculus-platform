'use client'

import { useEffect, useMemo, useState } from 'react'
import { Check, ChevronRight, Folder, House, Presentation, Search, SignalHigh, SignalLow, SignalMedium, X } from 'lucide-react'
import {
  TRACK_BLURBS,
  buildDeckTree,
  folderAt,
  folderPathOfDeck,
  isTrackName,
  searchDecks,
  trackLevel,
  type DeckFolder,
  type FolderDeck,
  type TrackName,
} from '@/lib/slide-deck-folders'

/**
 * Folder-style browser for one course's slide decks (src/lib/slide-deck-folders.ts):
 * a breadcrumb, folder tiles, deck cards and a search box. Used by the slide
 * library (/teacher/slides) and the live-lesson "Present slides" launcher.
 * The parent owns the selection; this owns where in the tree the teacher is.
 */
export interface DeckBrowserProps {
  decks: readonly FolderDeck[]
  courseName: string
  selectedSlug?: string | null
  onSelect: (deck: FolderDeck) => void
  /** Open the folder holding this deck (deep links, recommended picks). */
  focusSlug?: string | null
  /** Grid columns at wide widths; 2 suits a side column, 3 a full-width panel. */
  columns?: 2 | 3
}

const GRID: Record<2 | 3, string> = {
  2: 'grid gap-3 sm:grid-cols-2',
  3: 'grid gap-3 sm:grid-cols-2 lg:grid-cols-3',
}

/** Easy / standard / hard, so a track reads at a glance. */
const TRACK_STYLE: Record<0 | 1 | 2, { tile: string; badge: string; Icon: typeof SignalLow; label: string }> = {
  0: {
    tile: 'border-emerald-200 bg-emerald-50/70 hover:border-emerald-400 dark:border-emerald-800 dark:bg-emerald-900/15 dark:hover:border-emerald-600',
    badge: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200',
    Icon: SignalLow,
    label: 'Easier',
  },
  1: {
    tile: 'border-sky-200 bg-sky-50/70 hover:border-sky-400 dark:border-sky-800 dark:bg-sky-900/15 dark:hover:border-sky-600',
    badge: 'bg-sky-100 text-sky-800 dark:bg-sky-900/50 dark:text-sky-200',
    Icon: SignalMedium,
    label: 'Exam level',
  },
  2: {
    tile: 'border-amber-200 bg-amber-50/70 hover:border-amber-400 dark:border-amber-800 dark:bg-amber-900/15 dark:hover:border-amber-600',
    badge: 'bg-amber-100 text-amber-900 dark:bg-amber-900/50 dark:text-amber-200',
    Icon: SignalHigh,
    label: 'Hardest',
  },
}

const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`

export default function DeckBrowser({ decks, courseName, selectedSlug, onSelect, focusSlug, columns = 3 }: DeckBrowserProps) {
  const root = useMemo(() => buildDeckTree(decks, courseName), [decks, courseName])
  const [path, setPath] = useState<string[]>([])
  const [query, setQuery] = useState('')

  // A new course starts at its top level; a focused deck opens its folder.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reset navigation when the course or focus changes
    setPath((focusSlug && folderPathOfDeck(root, focusSlug)) || [])
    setQuery('')
  }, [root, focusSlug])

  const folder = folderAt(root, path)
  const results = query.trim() ? searchDecks(decks, query) : null
  const crumbs = [root, ...folder.path.map((_, i) => folderAt(root, folder.path.slice(0, i + 1)))]

  return (
    <div className="space-y-4">
      {/* Breadcrumb + search */}
      {/* Narrow (side column): search on its own row above the breadcrumb. */}
      <div className={columns === 2 ? 'flex flex-col-reverse gap-3' : 'flex flex-wrap items-center gap-3'}>
        {results ? (
          <p className="flex min-w-0 flex-1 items-center gap-1.5 px-2 py-1 text-sm text-gray-700 dark:text-gray-300" aria-live="polite">
            <Search className="h-3.5 w-3.5 shrink-0" aria-hidden />
            {plural(results.length, 'match', 'matches')} across all {courseName} folders
          </p>
        ) : (
        <nav aria-label="Deck folders" className="flex min-w-0 flex-1 flex-wrap items-center gap-1 text-sm">
          {crumbs.map((c, i) => {
            const last = i === crumbs.length - 1
            return (
              <span key={c.path.join('/') || 'root'} className="flex items-center gap-1">
                {i > 0 && <ChevronRight className="h-4 w-4 shrink-0 text-gray-400" aria-hidden />}
                <button
                  type="button"
                  onClick={() => { setPath(c.path); setQuery('') }}
                  aria-current={last ? 'page' : undefined}
                  className={`flex items-center gap-1.5 rounded-md px-2 py-1 transition ${
                    last
                      ? 'font-semibold text-gray-900 dark:text-white'
                      : 'text-accent hover:bg-accent-subtle hover:text-accent-hover dark:text-accent-muted dark:hover:bg-gray-700/60'
                  }`}
                >
                  {i === 0 && <House className="h-3.5 w-3.5" aria-hidden />}
                  {c.name}
                </button>
              </span>
            )
          })}
        </nav>
        )}
        <label className={`relative w-full ${columns === 2 ? '' : 'sm:w-64'}`}>
          <span className="sr-only">Search {courseName} decks</span>
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" aria-hidden />
          <input
            id="deck-browser-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search ${plural(decks.length, 'deck')}`}
            className="w-full rounded-xl border border-gray-300 bg-white py-2 pl-9 pr-8 text-sm [&::-webkit-search-cancel-button]:appearance-none text-gray-900 placeholder:text-gray-500 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent-ring dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:placeholder:text-gray-400"
          />
          {query && (
            <button type="button" onClick={() => setQuery('')} aria-label="Clear search" className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-gray-500 hover:text-gray-800 dark:hover:text-gray-200">
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </label>
      </div>

      {results ? (
        results.length === 0 ? (
          <p className="rounded-xl border border-dashed border-gray-300 px-4 py-8 text-center text-sm text-gray-600 dark:border-gray-600 dark:text-gray-400">
            No decks match &ldquo;{query.trim()}&rdquo;.
          </p>
        ) : (
          <div className={GRID[columns]}>
            {results.map((d) => (
              <DeckCard key={d.slug} deck={d} selected={d.slug === selectedSlug} onSelect={onSelect} showPath />
            ))}
          </div>
        )
      ) : (
        <>
          {folder.folders.length > 0 && (
            <div className={GRID[columns]}>
              {folder.folders.map((f) => (
                <FolderTile key={f.name} folder={f} onOpen={() => setPath(f.path)} />
              ))}
            </div>
          )}
          {folder.decks.length > 0 && (
            <div className={GRID[columns]}>
              {folder.decks.map((d) => (
                <DeckCard key={d.slug} deck={d} selected={d.slug === selectedSlug} onSelect={onSelect} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  )
}

function FolderTile({ folder, onOpen }: { folder: DeckFolder; onOpen: () => void }) {
  if (isTrackName(folder.name)) {
    const style = TRACK_STYLE[trackLevel(folder.name as TrackName)]
    return (
      <button
        type="button"
        onClick={onOpen}
        className={`group flex flex-col gap-2 rounded-2xl border-2 p-4 text-left transition focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-ring ${style.tile}`}
      >
        <div className="flex items-center justify-between gap-2">
          <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold ${style.badge}`}>
            <style.Icon className="h-3.5 w-3.5" aria-hidden />
            {style.label}
          </span>
          <ChevronRight className="h-4 w-4 text-gray-400 transition group-hover:translate-x-0.5" aria-hidden />
        </div>
        <span className="text-lg font-bold text-gray-900 dark:text-white">{folder.name}</span>
        <span className="text-xs leading-snug text-gray-600 dark:text-gray-300">{TRACK_BLURBS[folder.name as TrackName]}</span>
        <span className="mt-auto text-xs font-medium text-gray-700 dark:text-gray-300">{plural(folder.deckCount, 'deck')}</span>
      </button>
    )
  }
  const preview = folder.folders.map((f) => f.name)
  return (
    <button
      type="button"
      onClick={onOpen}
      className="group flex items-start gap-3 rounded-2xl border border-gray-200 bg-white p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-accent hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-ring dark:border-gray-700 dark:bg-gray-800 dark:hover:border-accent-muted"
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-light text-accent dark:bg-gray-700 dark:text-accent-muted">
        <Folder className="h-5 w-5" aria-hidden />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-semibold leading-snug text-gray-900 dark:text-white">{folder.name}</span>
        <span className="mt-0.5 block text-xs text-gray-600 dark:text-gray-400">
          {plural(folder.deckCount, 'deck')}
          {preview.length > 0 && <> · {preview.length <= 3 ? preview.join(' · ') : plural(preview.length, 'folder')}</>}
        </span>
      </span>
      <ChevronRight className="mt-2.5 h-4 w-4 shrink-0 text-gray-400 transition group-hover:translate-x-0.5" aria-hidden />
    </button>
  )
}

function DeckCard({ deck, selected, onSelect, showPath }: { deck: FolderDeck; selected: boolean; onSelect: (d: FolderDeck) => void; showPath?: boolean }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(deck)}
      aria-pressed={selected}
      className={`group flex items-start gap-3 rounded-2xl border p-4 text-left transition focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-ring ${
        selected
          ? 'border-accent bg-accent-subtle shadow-md ring-1 ring-accent dark:border-accent-muted dark:bg-gray-700/70 dark:ring-accent-muted'
          : 'border-gray-200 bg-white shadow-sm hover:border-accent hover:shadow-md dark:border-gray-700 dark:bg-gray-800 dark:hover:border-accent-muted'
      }`}
    >
      <span
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
          selected ? 'bg-accent text-white' : 'bg-gray-100 text-gray-600 group-hover:bg-accent-light group-hover:text-accent dark:bg-gray-700 dark:text-gray-300'
        }`}
      >
        {selected ? <Check className="h-5 w-5" aria-hidden /> : <Presentation className="h-5 w-5" aria-hidden />}
      </span>
      <span className="min-w-0 flex-1">
        {showPath && deck.path.length > 0 && (
          <span className="mb-1 block text-[11px] font-medium uppercase leading-snug tracking-wide text-gray-500 dark:text-gray-400">{deck.path.join(' › ')}</span>
        )}
        <span className="block font-semibold leading-snug text-gray-900 dark:text-white">{deck.title}</span>
        <span className="mt-1 block text-xs text-gray-600 dark:text-gray-400">
          {plural(deck.slideCount, 'slide')} · {plural(deck.pollCount, 'poll')}
        </span>
      </span>
    </button>
  )
}
