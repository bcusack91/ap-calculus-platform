'use client'

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { MathText } from '@/components/MathText'
import { STAGE_H, STAGE_W, fitStepDown, MIN_FIT, stageScale } from '@/lib/slide-stage'
import { FIGURE_THEME_CLASSES, isSafeSvg } from '@/lib/lesson-figure'
import type { SlideFigure } from '@/lib/slide-deck'
import { isSafeSlideVideo, type SlideVideo } from '@/lib/slide-video'

/**
 * Shared visual language for slide decks — used by the live presentation
 * (SlideDeckSection) and the teacher library preview so the two always match.
 *
 * Every slide renders inside SlideStage: a fixed 1280 × 720 logical frame
 * scaled uniformly to the viewer's width (src/lib/slide-stage.ts), so the
 * teacher's laptop, the projector and a student's phone show the identical
 * layout and the teacher's pen strokes land on the same word for everyone.
 * Slide type is therefore sized in em off a 16px base that the stage can step
 * down when a slide's content would overflow the frame — no viewport
 * breakpoints inside a slide, ever.
 *
 * Decks get a deterministic accent palette from their title (same topic =
 * same look every time, different topics vary), a full-bleed gradient title
 * slide, and structured content blocks: display math sits centered in accent
 * cards, bullets get colored markers, tables get real table styling, worked-
 * example/solution lines get tinted callouts. All palette classes are literal
 * strings so Tailwind's JIT keeps them.
 */

export interface DeckPalette {
  grad: string
  titleDeco: string
  chip: string
  dot: string
  mathCard: string
  solutionCard: string
  barFill: string
  ring: string
  accentText: string
}

const PALETTES: DeckPalette[] = [
  {
    grad: 'from-indigo-600 to-violet-600',
    titleDeco: 'bg-violet-400/30',
    chip: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300',
    dot: 'bg-indigo-500',
    mathCard: 'border-indigo-100 bg-indigo-50/70 dark:border-indigo-800 dark:bg-indigo-900/20',
    solutionCard: 'border-indigo-200 bg-indigo-50 dark:border-indigo-800 dark:bg-indigo-900/20',
    barFill: 'bg-indigo-200/70 dark:bg-indigo-700/40',
    ring: 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20',
    accentText: 'text-indigo-600 dark:text-indigo-400',
  },
  {
    grad: 'from-emerald-600 to-teal-600',
    titleDeco: 'bg-teal-400/30',
    chip: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300',
    dot: 'bg-emerald-500',
    mathCard: 'border-emerald-100 bg-emerald-50/70 dark:border-emerald-800 dark:bg-emerald-900/20',
    solutionCard: 'border-emerald-200 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-900/20',
    barFill: 'bg-emerald-200/70 dark:bg-emerald-700/40',
    ring: 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20',
    accentText: 'text-emerald-600 dark:text-emerald-400',
  },
  {
    grad: 'from-rose-600 to-orange-500',
    titleDeco: 'bg-orange-400/30',
    chip: 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300',
    dot: 'bg-rose-500',
    mathCard: 'border-rose-100 bg-rose-50/70 dark:border-rose-800 dark:bg-rose-900/20',
    solutionCard: 'border-rose-200 bg-rose-50 dark:border-rose-800 dark:bg-rose-900/20',
    barFill: 'bg-rose-200/70 dark:bg-rose-700/40',
    ring: 'border-rose-500 bg-rose-50 dark:bg-rose-900/20',
    accentText: 'text-rose-600 dark:text-rose-400',
  },
  {
    grad: 'from-blue-600 to-cyan-500',
    titleDeco: 'bg-cyan-400/30',
    chip: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300',
    dot: 'bg-blue-500',
    mathCard: 'border-blue-100 bg-blue-50/70 dark:border-blue-800 dark:bg-blue-900/20',
    solutionCard: 'border-blue-200 bg-blue-50 dark:border-blue-800 dark:bg-blue-900/20',
    barFill: 'bg-blue-200/70 dark:bg-blue-700/40',
    ring: 'border-blue-500 bg-blue-50 dark:bg-blue-900/20',
    accentText: 'text-blue-600 dark:text-blue-400',
  },
  {
    grad: 'from-amber-500 to-red-500',
    titleDeco: 'bg-amber-400/30',
    chip: 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300',
    dot: 'bg-amber-500',
    mathCard: 'border-amber-100 bg-amber-50/70 dark:border-amber-800 dark:bg-amber-900/20',
    solutionCard: 'border-amber-200 bg-amber-50 dark:border-amber-800 dark:bg-amber-900/20',
    barFill: 'bg-amber-200/70 dark:bg-amber-700/40',
    ring: 'border-amber-500 bg-amber-50 dark:bg-amber-900/20',
    accentText: 'text-amber-600 dark:text-amber-400',
  },
  {
    grad: 'from-fuchsia-600 to-purple-600',
    titleDeco: 'bg-fuchsia-400/30',
    chip: 'bg-fuchsia-100 text-fuchsia-700 dark:bg-fuchsia-900/40 dark:text-fuchsia-300',
    dot: 'bg-fuchsia-500',
    mathCard: 'border-fuchsia-100 bg-fuchsia-50/70 dark:border-fuchsia-800 dark:bg-fuchsia-900/20',
    solutionCard: 'border-fuchsia-200 bg-fuchsia-50 dark:border-fuchsia-800 dark:bg-fuchsia-900/20',
    barFill: 'bg-fuchsia-200/70 dark:bg-fuchsia-700/40',
    ring: 'border-fuchsia-500 bg-fuchsia-50 dark:bg-fuchsia-900/20',
    accentText: 'text-fuchsia-600 dark:text-fuchsia-400',
  },
]

/** Same deck → same palette, always; different decks vary. */
export function deckPalette(seed: string): DeckPalette {
  let h = 0
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) | 0
  return PALETTES[Math.abs(h) % PALETTES.length]
}

/** Entrance animation for slide changes — keyframes injected once per page. */
export function SlideMotionStyles() {
  return (
    <style>{`@keyframes deckSlideIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }`}</style>
  )
}

export const SLIDE_IN: React.CSSProperties = { animation: 'deckSlideIn 0.35s ease' }

/* ------------------------------------------------------------------ */
/*  The stage                                                          */
/* ------------------------------------------------------------------ */

/** Base font size the em-sized slide type hangs off (× the fit factor). */
const STAGE_BASE_FONT_PX = 16
/** Keep the whole stage on screen: the frame's height cap below the window height. */
const STAGE_CHROME_PX = 96
const STAGE_MIN_MAX_HEIGHT = 240

/** Height budget for the stage in this window (whole slide visible, no page scroll to find the bottom). */
function windowStageMaxHeight(): number {
  if (typeof window === 'undefined') return Infinity
  return Math.max(STAGE_MIN_MAX_HEIGHT, window.innerHeight - STAGE_CHROME_PX)
}

/**
 * The fixed logical frame, scaled to the container. `children` lay out at
 * STAGE_W × STAGE_H and are scaled by k; `overlay(k)` renders in VIEWER pixels
 * over the stage box (the pen canvas — see slide-stage.ts for why it can't sit
 * inside the transform); `below(k)` renders under the stage at native size
 * (phone answer buttons). Content that would overflow the frame steps its
 * type down (deterministically, so every viewer agrees) and past the floor
 * scrolls inside the frame — the frame itself never reflows.
 */
export function SlideStage({
  children,
  overlay,
  below,
  onScale,
  maxHeight,
  className = '',
}: {
  children: ReactNode
  overlay?: (k: number) => ReactNode
  below?: (k: number) => ReactNode
  onScale?: (k: number) => void
  /** Overrides the window-derived height cap (the library preview passes none). */
  maxHeight?: number
  className?: string
}) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const innerRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const [k, setK] = useState(0)
  const [fit, setFit] = useState(1)
  const onScaleRef = useRef(onScale)
  useLayoutEffect(() => {
    onScaleRef.current = onScale
  }, [onScale])

  // Scale: follow the container's width and the window's height.
  useLayoutEffect(() => {
    const el = wrapRef.current
    if (!el) return
    const measure = () => {
      const width = el.getBoundingClientRect().width || el.clientWidth
      const next = stageScale(width, maxHeight ?? windowStageMaxHeight())
      setK(prev => (Math.abs(prev - next) < 1e-4 ? prev : next))
    }
    measure()
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null
    ro?.observe(el)
    window.addEventListener('resize', measure)
    return () => { ro?.disconnect(); window.removeEventListener('resize', measure) }
  }, [maxHeight])

  useLayoutEffect(() => {
    if (k > 0) onScaleRef.current?.(k)
  }, [k])

  // Fit: step the type down while the content overflows the frame. Runs on
  // mount, on every content resize (KaTeX finishing, a poll revealing) and
  // once the web font is in — all deterministic inputs.
  useLayoutEffect(() => {
    const inner = innerRef.current
    const content = contentRef.current
    if (!inner || !content) return
    let alive = true
    const check = () => {
      if (!alive) return
      if (inner.scrollHeight > STAGE_H + 1) setFit(f => (f > MIN_FIT ? fitStepDown(f) : f))
    }
    check()
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(check) : null
    ro?.observe(content)
    const fonts = typeof document !== 'undefined' ? (document as { fonts?: { ready?: Promise<unknown> } }).fonts : undefined
    fonts?.ready?.then(check, () => {})
    return () => { alive = false; ro?.disconnect() }
    // k: the stage mounts only once the scale is measured (k > 0), so the
    // first run finds no refs — without k here the observer was never
    // attached and overflowing slides simply clipped (found 2026-10-28).
  }, [fit, k])

  const atFloor = fit <= MIN_FIT
  return (
    <div ref={wrapRef} className={`relative w-full ${className}`}>
      {k > 0 && (
        <div className="relative mx-auto overflow-hidden" style={{ width: STAGE_W * k, height: STAGE_H * k }} data-slide-stage>
          <div
            ref={innerRef}
            className={`slide-stage absolute left-0 top-0 origin-top-left bg-white dark:bg-gray-800 ${atFloor ? 'overflow-y-auto' : 'overflow-hidden'}`}
            style={{ width: STAGE_W, height: STAGE_H, transform: `scale(${k})`, fontSize: `${STAGE_BASE_FONT_PX * fit}px` }}
          >
            <div ref={contentRef} className="min-h-full">{children}</div>
          </div>
          {overlay?.(k)}
        </div>
      )}
      {k > 0 && below?.(k)}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Slide views (logical units: em off the stage base, fixed px frame) */
/* ------------------------------------------------------------------ */

/** Light markdown niceties the rich-text pipeline doesn't cover (first-party content only). */
function mdLite(text: string): string {
  return text.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
}

export function TitleSlideView({ title, subtitle, palette }: { title: string; subtitle: string; palette: DeckPalette }) {
  return (
    <div style={SLIDE_IN} className={`relative flex h-[720px] flex-col items-center justify-center overflow-hidden bg-gradient-to-br ${palette.grad} px-16 py-16 text-center text-white`}>
      <div className={`absolute -left-16 -top-16 h-72 w-72 rounded-full ${palette.titleDeco} blur-3xl`} />
      <div className={`absolute -bottom-24 -right-16 h-80 w-80 rounded-full ${palette.titleDeco} blur-3xl`} />
      <h2 className="relative mb-6 max-w-[1040px] text-[3.75em] font-extrabold leading-tight tracking-tight"><MathText inline text={title} /></h2>
      <span className="relative rounded-full bg-white/20 px-5 py-2 text-[1.125em] font-medium backdrop-blur"><MathText inline text={subtitle} /></span>
    </div>
  )
}

/**
 * An authored figure on a slide (src/data/deck-figures): sanitized inline SVG
 * in the shared figure theme, caption under it. The drawing's height cap is
 * in em (500 / 380 logical px at fit 1), so when a slide overflows the
 * stage's fit stepping shrinks the figure and the text together — a long
 * caption used to push the words off the frame while the picture stayed
 * full size. An SVG that fails isSafeSvg shows its alt text so the slide is
 * never blank.
 */
/**
 * A looping slide animation (src/lib/slide-video.ts): muted, inline, looping,
 * and playing only while it is on screen (the teacher library renders every
 * slide at once). It honours prefers-reduced-motion and blocked autoplay by
 * waiting on a play button; a click pauses or resumes it on that screen only.
 * Sized like a full-width figure (1600 × 736 frames, the 23.75em height cap)
 * so stage fitting treats it exactly like a drawing.
 */
function SlideLoopVideo({ video, alt, side }: { video: SlideVideo; alt: string; side: boolean }) {
  const ref = useRef<HTMLVideoElement>(null)
  // Mirrors the element's own play/pause events, so the play button shows
  // whenever playback is stopped (reduced motion, blocked autoplay, a click).
  const [paused, setPaused] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    el.muted = true // React does not reflect `muted` into server HTML; autoplay needs it set
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      el.pause()
      return
    }
    const play = () => {
      el.play().catch(() => el.pause())
    }
    if (typeof IntersectionObserver === 'undefined') {
      play()
      return
    }
    const io = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) play()
      else el.pause()
    }, { threshold: 0.4 })
    io.observe(el)
    return () => io.disconnect()
  }, [video.src])
  const toggle = () => {
    const el = ref.current
    if (!el) return
    if (el.paused) el.play().catch(() => el.pause())
    else el.pause()
  }
  return (
    <div
      className="relative mx-auto w-full overflow-hidden rounded-2xl border border-gray-200 bg-[#0b1020] dark:border-gray-700"
      style={{ aspectRatio: '1600 / 736', maxWidth: side ? '67.9em' : '51.6em' }}
    >
      <video
        ref={ref}
        data-testid="slide-figure-video"
        src={video.src}
        poster={video.poster}
        aria-label={alt}
        muted
        loop
        playsInline
        autoPlay
        preload="auto"
        onClick={toggle}
        onPlay={() => setPaused(false)}
        onPause={() => setPaused(true)}
        className="block h-full w-full cursor-pointer object-contain"
      />
      {paused && (
        <button
          type="button"
          onClick={toggle}
          aria-label="Play animation"
          className="absolute inset-0 m-auto flex h-[4em] w-[4em] items-center justify-center rounded-full bg-black/55 text-[1.5em] text-white shadow-lg ring-2 ring-white/70 hover:bg-black/70 focus-visible:outline-none focus-visible:ring-4"
        >
          <span aria-hidden="true" className="ml-[0.15em]">▶</span>
        </button>
      )}
    </div>
  )
}

function SlideFigureView({ figure, side }: { figure: SlideFigure; side: boolean }) {
  const alt = typeof figure.alt === 'string' ? figure.alt : ''
  return (
    <figure className="m-0 flex w-full flex-col items-center gap-3">
      {figure.video && isSafeSlideVideo(figure.video) ? (
        <SlideLoopVideo video={figure.video} alt={alt} side={side} />
      ) : isSafeSvg(figure.svg) ? (
        <div
          role="img"
          aria-label={alt}
          data-testid="slide-figure-svg"
          className={`w-full rounded-2xl border border-gray-200 p-4 dark:border-gray-700 [&>svg]:mx-auto [&>svg]:block [&>svg]:h-auto [&>svg]:w-full ${side ? '[&>svg]:max-h-[31.25em]' : '[&>svg]:max-h-[23.75em]'} ${FIGURE_THEME_CLASSES}`}
          dangerouslySetInnerHTML={{ __html: figure.svg }}
        />
      ) : (
        <div role="img" aria-label={alt} className="w-full rounded-2xl border-2 border-dashed border-gray-300 p-6 text-center text-[1.125em] text-gray-600 dark:border-gray-600 dark:text-gray-300">
          {alt || 'Figure unavailable.'}
        </div>
      )}
      {figure.caption && (
        <figcaption className="text-center text-[1.125em] leading-snug text-gray-600 dark:text-gray-300">
          <MathText inline text={mdLite(figure.caption)} />
        </figcaption>
      )}
    </figure>
  )
}

/**
 * A takeaways slide as a 2 × 2 grid of boxes (owner, 2026-11-04: bulleted
 * takeaways read as clutter). Each block is "- **Title.** sentence"; the boxes
 * borrow the next palettes' tints so they differ but stay one family, in both
 * themes.
 */
function GridSlideBody({ blocks, palette }: { blocks: string[]; palette: DeckPalette }) {
  const start = Math.max(0, PALETTES.indexOf(palette))
  return (
    <div className={`grid h-[540px] grid-cols-2 gap-6 ${blocks.length > 2 ? 'grid-rows-2' : 'grid-rows-1'}`}>
      {blocks.map((raw, i) => {
        const text = raw.trim().replace(/^[-*•]\s+/, '')
        const m = text.match(/^\*\*(.+?)\*\*[.:]?\s*([\s\S]*)$/)
        const tone = PALETTES[(start + i) % PALETTES.length]
        return (
          <div key={i} className={`flex flex-col justify-center rounded-2xl border-2 px-8 py-6 ${tone.solutionCard} ${blocks.length % 2 === 1 && i === blocks.length - 1 ? 'col-span-2' : ''}`}>
            {m ? (
              <>
                <MathText inline text={m[1].replace(/[.:]$/, '')} className={`block text-[1.75em] font-bold leading-tight ${tone.accentText}`} />
                <MathText text={mdLite(m[2])} className="mt-3 block text-[1.5em] leading-snug text-gray-800 dark:text-gray-100" />
              </>
            ) : (
              <MathText text={mdLite(text)} className="block text-[1.5em] leading-snug text-gray-800 dark:text-gray-100" />
            )}
          </div>
        )
      })}
    </div>
  )
}

export function ContentSlideView({ title, blocks, palette, figure, layout }: { title: string; blocks: string[]; palette: DeckPalette; figure?: SlideFigure; layout?: 'side' | 'full' | 'grid' }) {
  if (layout === 'grid' && !figure) {
    return (
      <div style={SLIDE_IN} className="min-h-full px-14 py-10">
        <div className="mb-7 flex items-center gap-4">
          <span className={`h-[2.25em] w-1.5 shrink-0 rounded-full bg-gradient-to-b ${palette.grad}`} />
          <h2 className="text-[2.25em] font-bold leading-tight text-gray-900 dark:text-white"><MathText inline text={title} /></h2>
        </div>
        <GridSlideBody blocks={blocks} palette={palette} />
      </div>
    )
  }
  // A figure sits beside short text ('side') or above it, full width ('full').
  const side = !!figure && (layout ?? (blocks.length > 0 ? 'side' : 'full')) === 'side'
  // Under a full-width figure the lines are its takeaway, not the lesson
  // text — a step smaller, so two of them still fit beneath the drawing.
  const body = renderBlocks(blocks, palette, figure && !side ? 'text-[1.375em]' : 'text-[1.625em]')
  return (
    <div style={SLIDE_IN} className="min-h-full px-14 py-10">
      <div className="mb-6 flex items-center gap-4">
        <span className={`h-[2.25em] w-1.5 shrink-0 rounded-full bg-gradient-to-b ${palette.grad}`} />
        <h2 className="text-[2.25em] font-bold leading-tight text-gray-900 dark:text-white"><MathText inline text={title} /></h2>
      </div>
      {figure && side ? (
        <div className="grid grid-cols-[560px_minmax(0,1fr)] items-start gap-10">
          <SlideFigureView figure={figure} side />
          <div className="space-y-4">{body}</div>
        </div>
      ) : (
        <div className="max-w-[1120px] space-y-4">
          {figure && <SlideFigureView figure={figure} side={false} />}
          {body}
        </div>
      )}
    </div>
  )
}

function renderBlocks(blocks: string[], palette: DeckPalette, textSize = 'text-[1.625em]') {
  return (
    <>
        {blocks.map((raw, i) => {
          const b = raw.trim()
          // Display math — centered, on an accent card.
          if (b.startsWith('$$')) {
            return (
              <div key={i} className={`rounded-xl border px-5 py-4 text-center ${palette.mathCard}`}>
                <MathText text={b} className="text-[1.5em]" />
              </div>
            )
          }
          // Tables — MathText renders the pipe table; give it real borders.
          if (b.includes('\n') && b.includes('|')) {
            return (
              <div key={i} className="overflow-x-auto">
                <MathText
                  text={b}
                  className="text-[1.125em] [&_table]:w-full [&_table]:border-collapse [&_td]:border [&_td]:border-gray-200 [&_td]:px-3 [&_td]:py-1.5 [&_th]:border [&_th]:border-gray-200 [&_th]:bg-gray-50 [&_th]:px-3 [&_th]:py-1.5 [&_th]:text-left [&_th]:font-semibold dark:[&_td]:border-gray-600 dark:[&_th]:border-gray-600 dark:[&_th]:bg-gray-700/50"
                />
              </div>
            )
          }
          // Worked-example solutions / flashcard answers — tinted callout.
          if (/^(Solution:|→ )/.test(b)) {
            return (
              <div key={i} className={`flex items-start gap-3 rounded-xl border px-5 py-3 ${palette.solutionCard}`}>
                <span className={`mt-1 text-[1em] font-bold ${palette.accentText}`}>✓</span>
                <MathText text={mdLite(b.replace(/^(Solution:|→ )/, ''))} className="text-[1.375em] leading-relaxed text-gray-800 dark:text-gray-200" />
              </div>
            )
          }
          // Bullets — colored dot markers.
          if (/^([-*•]\s+)/.test(b)) {
            return (
              <div key={i} className="flex items-start gap-4">
                <span className={`mt-[0.85em] h-2.5 w-2.5 shrink-0 rounded-full ${palette.dot}`} />
                <MathText text={mdLite(b.replace(/^[-*•]\s+/, ''))} className={`${textSize} leading-snug text-gray-800 dark:text-gray-200`} />
              </div>
            )
          }
          // Plain paragraph.
          return (
            <MathText key={i} text={mdLite(b)} className={`${textSize} leading-snug text-gray-800 dark:text-gray-200`} />
          )
        })}
    </>
  )
}

export function QuizSlideView({ title, palette, children }: { title: string; palette: DeckPalette; children?: React.ReactNode }) {
  return (
    <div style={SLIDE_IN} className={`relative flex h-[720px] flex-col items-center justify-center overflow-hidden bg-gradient-to-br ${palette.grad} px-16 py-14 text-center text-white`}>
      <div className={`absolute -right-14 -top-14 h-72 w-72 rounded-full ${palette.titleDeco} blur-3xl`} />
      <p className="relative mb-4 text-[3em]">🎯</p>
      <h2 className="relative mb-4 text-[2.25em] font-bold leading-tight">Your turn: <MathText inline text={title} /></h2>
      <p className="relative mb-8 max-w-[640px] text-[1.25em] text-white/85">
        Take the exit quiz to lock in what we covered — it unlocks this topic&apos;s flashcards, and passing counts toward homework.
      </p>
      <div className="relative">{children}</div>
    </div>
  )
}

/** Letter badge for poll options (A/B/C/D). */
export function OptionBadge({ index, active, palette }: { index: number; active?: boolean; palette: DeckPalette }) {
  return (
    <span className={`flex h-[1.9em] w-[1.9em] shrink-0 items-center justify-center rounded-full text-[0.95em] font-bold ${active ? palette.chip : 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300'}`}>
      {String.fromCharCode(65 + index)}
    </span>
  )
}

export interface PollOptionState {
  /** Highlighted as this viewer's own answer. */
  mine?: boolean
  /** Shown as the correct option (after reveal, or in the teacher's prep view). */
  correct?: boolean
  /** Tally for this option — shown only when the view has tallies. */
  count?: number
  pct?: number
}

const TABLE_LINE = /^\s*\|.*\|\s*$/

/**
 * A poll question that carries ONE pipe table (SAT tables-and-graphs items):
 * the table, with the bold caption line above it if there is one, and the rest
 * of the question. The poll slide sets them side by side, because stacked they
 * overflow the frame once the explanation is revealed. Null when the question
 * has no table or more than one.
 */
export function splitPollTable(question: string): { text: string; table: string } | null {
  const lines = question.split('\n')
  const first = lines.findIndex(l => TABLE_LINE.test(l))
  if (first < 0) return null
  let last = first
  while (last + 1 < lines.length && TABLE_LINE.test(lines[last + 1])) last++
  if (lines.slice(last + 1).some(l => TABLE_LINE.test(l))) return null
  let start = first
  let above = first - 1
  while (above >= 0 && !lines[above].trim()) above--
  if (above >= 0 && /^\*\*[^*]+\*\*$/.test(lines[above].trim())) start = above
  const table = lines.slice(start, last + 1).join('\n')
  const text = [...lines.slice(0, start), '', ...lines.slice(last + 1)].join('\n').replace(/\n{3,}/g, '\n\n').trim()
  return text ? { text, table } : null
}

/**
 * Smallest share of full type size a one-column poll may shrink to before it
 * is laid out in two columns instead: 0.8 keeps answer choices at 16 px or
 * more on the 1,280 px frame.
 */
const ONE_COLUMN_MIN_FIT = 0.8

/** Estimated height, in logical px at type scale `fit`, of a poll in one column. */
function onePollColumnHeight(question: string, options: readonly string[], fit: number): number {
  const plain = (t: string) => t.replace(/\*\*/g, '').replace(/\\[a-zA-Z]+/g, 'x').replace(/[{}$^_]/g, '')
  let h = 80 + 8 + 20 * fit + 20 // frame padding, chip, gap under the question
  let inTable = false
  for (const line of question.split('\n')) {
    if (TABLE_LINE.test(line)) {
      h += (inTable ? 0 : 60) + (/^\s*\|[\s:|-]+\|\s*$/.test(line) ? 0 : 13 + 24 * fit)
      inTable = true
    } else {
      inTable = false
      const matrixRows = (line.match(/\\begin\{/g) ?? []).length + (line.match(/\\\\/g) ?? []).length
      h += (38.5 * Math.max(1, Math.ceil((plain(line).length * 15.2 * fit) / 1168)) + 34 * matrixRows) * fit
    }
  }
  for (const o of options) h += 38 + Math.max(36, 27.5 * Math.ceil((plain(o).length * 10.4 * fit) / 980)) * fit
  return h + 12 + 26 * fit + 12 + 88 // status line and the explanation panel's reserved space
}

/**
 * A poll whose passage or data tables would overflow the frame, or shrink the
 * type below ONE_COLUMN_MIN_FIT, in the usual one-column layout: what to read
 * (left) and what is asked (right, above the choices). Null for every poll
 * that fits as it is, so short polls are laid out exactly as before. Decided
 * from the text alone, so every viewer gets the same layout and the teacher's
 * pen strokes keep landing on the same words.
 */
export function splitLongPoll(question: string, options: readonly string[]): { context: string; ask: string } | null {
  let paragraphs = question.trim().split(/\n\s*\n/)
  if (paragraphs.length < 2) {
    // One paragraph: what is asked is its last sentence.
    const at = question.trim().search(/(?<=[.!?]["”]?)\s+(?=[A-Z][^.!?]*\?$)/)
    if (at < 0 || question.includes('\n')) return null
    paragraphs = [question.trim().slice(0, at), question.trim().slice(at).trim()]
  }
  const ask = paragraphs[paragraphs.length - 1]
  if (TABLE_LINE.test(ask.split('\n')[0]) || TABLE_LINE.test(ask.split('\n').pop()!)) return null
  // One table already sits beside its question (splitPollTable): judge the taller side.
  const beside = splitPollTable(question)
  const height = beside
    ? Math.max(
        onePollColumnHeight(beside.table, options, ONE_COLUMN_MIN_FIT),
        // The text shares the row with a table of up to 600 px.
        onePollColumnHeight(beside.text.split('\n').map((l) => l.repeat(2)).join('\n'), options, ONE_COLUMN_MIN_FIT),
      )
    : onePollColumnHeight(question, options, ONE_COLUMN_MIN_FIT)
  if (height <= STAGE_H) return null
  return { context: paragraphs.slice(0, -1).join('\n\n'), ask }
}

const POLL_TABLE_CLASSES =
  'text-gray-900 dark:text-white [&_p]:mb-2 [&_p]:mt-0 [&_table]:my-0 [&_table]:border-collapse [&_td]:border [&_td]:border-gray-200 [&_td]:px-3 [&_td]:py-1.5 [&_th]:border [&_th]:border-gray-200 [&_th]:bg-gray-50 [&_th]:px-3 [&_th]:py-1.5 [&_th]:font-semibold dark:[&_td]:border-gray-600 dark:[&_th]:border-gray-600 dark:[&_th]:bg-gray-700/50'

/** The reading side of a two-column poll: paragraphs and tables, each with its own spacing. */
function PollContext({ text }: { text: string }) {
  const blocks: { table: boolean; text: string }[] = []
  for (const part of text.split(/\n\s*\n/)) {
    const lines = part.split('\n')
    let run: string[] = []
    let table = false
    const flush = () => { if (run.join('').trim()) blocks.push({ table, text: run.join('\n').trim() }); run = [] }
    for (const line of lines) {
      const isTable = TABLE_LINE.test(line)
      if (isTable !== table) { flush(); table = isTable }
      run.push(line)
    }
    flush()
  }
  const show = (b: { table: boolean; text: string }, i: number) =>
    b.table ? (
      <MathText key={i} text={b.text} className={`text-[1.2em] leading-snug [&_table]:!my-0 [&_td]:!py-1 [&_th]:!py-1 ${POLL_TABLE_CLASSES}`} />
    ) : (
      <MathText key={i} text={b.text} className="text-[1.375em] leading-snug text-gray-900 dark:text-white" />
    )
  // Two small tables in a row ("Table 1", "Table 2") go side by side: stacked,
  // their rows alone can fill the frame.
  const isPair = (i: number) => !blocks[i]?.table && (blocks[i]?.text.length ?? 99) <= 40 && !!blocks[i + 1]?.table
  const headWidth = (i: number) => blocks[i].text.split('\n')[0].length
  const pairAt = blocks.findIndex((_, i) => isPair(i) && isPair(i + 2) && headWidth(i + 1) + headWidth(i + 3) <= 64)
  if (pairAt < 0) return <div className="space-y-3">{blocks.map(show)}</div>
  return (
    <div className="space-y-3">
      {blocks.slice(0, pairAt).map(show)}
      <div className="flex gap-6">
        <div className="space-y-3">{blocks.slice(pairAt, pairAt + 2).map(show)}</div>
        <div className="space-y-3">{blocks.slice(pairAt + 2, pairAt + 4).map(show)}</div>
      </div>
      {blocks.slice(pairAt + 4).map(show)}
    </div>
  )
}

/**
 * The poll slide, identical for everyone so pen strokes line up: the teacher's
 * tallies and the student's "your answer" marker are overlaid without taking
 * layout space, the status line is a fixed one-line slot whatever it says,
 * and the explanation panel is always in the layout (it fills the rest of the
 * frame; the text appears on reveal and scrolls inside the panel if long), so
 * nothing above it moves when the answer is revealed.
 */
export function PollSlideView({
  question,
  options,
  palette,
  chipText,
  states,
  showTallies,
  statusText,
  explanation,
  onPick,
  disabled,
}: {
  question: string
  options: string[]
  palette: DeckPalette
  chipText: string
  states: PollOptionState[]
  showTallies: boolean
  statusText?: string | null
  /** Shown when non-empty; the panel keeps its place either way. */
  explanation?: string | null
  /** Student taps; absent → options are not interactive. */
  onPick?: (i: number) => void
  disabled?: boolean
}) {
  const long = splitLongPoll(question, options)
  const withTable = long ? null : splitPollTable(question)
  // Sentence-long choices under a short text need the wider column.
  const longChoices = !!long && !long.context.includes('|') && options.join('').length > long.context.length * 0.6
  const optionList = (
      <div className="space-y-2.5">
        {options.map((opt, i) => {
          const st = states[i] ?? {}
          const pct = st.pct ?? 0
          return (
            <button
              key={i}
              type="button"
              onClick={onPick ? () => onPick(i) : undefined}
              disabled={!onPick || disabled}
              aria-pressed={!!st.mine}
              className={`relative block w-full overflow-hidden rounded-xl border-2 px-4 py-3 text-left transition ${
                st.correct
                  ? 'border-green-500 bg-green-50 dark:bg-green-900/20'
                  : st.mine
                  ? palette.ring
                  : 'border-gray-200 hover:border-gray-300 dark:border-gray-600'
              } ${onPick ? '' : 'cursor-default'}`}
            >
              {showTallies && (
                <div
                  className={`absolute inset-y-0 left-0 transition-all duration-500 ${st.correct ? 'bg-green-200/60 dark:bg-green-800/30' : palette.barFill}`}
                  style={{ width: `${pct}%` }}
                />
              )}
              <span className="relative flex items-center gap-3 pr-28 text-[1.25em] leading-snug">
                <OptionBadge index={i} active={!!(st.mine || st.correct)} palette={palette} />
                <MathText inline text={opt} />
              </span>
              {/* Per-viewer marks sit over the row's right edge — no layout effect. */}
              <span className="absolute inset-y-0 right-4 flex items-center gap-2 text-[0.85em] font-semibold">
                {st.mine && !st.correct && <span className="text-indigo-600 dark:text-indigo-400">your answer</span>}
                {st.correct && <span className="text-green-600 dark:text-green-400">✓ correct</span>}
                {showTallies && <span className="text-gray-500 dark:text-gray-400">{st.count ?? 0} · {pct}%</span>}
              </span>
            </button>
          )
        })}
      </div>
  )
  return (
    <div style={SLIDE_IN} className="flex min-h-full flex-col px-14 py-10">
      <p className={`mb-2 inline-block self-start rounded-full px-3 py-1 text-[0.75em] font-bold uppercase tracking-wide ${palette.chip}`}>
        {chipText}
      </p>
      {long ? (
        <div className={`grid items-start gap-10 ${longChoices ? 'grid-cols-[2fr_3fr]' : 'grid-cols-2'}`} data-poll-columns>
          <PollContext text={long.context} />
          <div>
            <MathText text={long.ask} className="mb-4 text-[1.5em] font-semibold leading-snug text-gray-900 dark:text-white" />
            {optionList}
          </div>
        </div>
      ) : withTable ? (
        <div className="mb-5 grid grid-cols-[minmax(0,1fr)_auto] items-start gap-8" data-poll-table>
          <MathText text={withTable.text} className="text-[1.75em] font-semibold leading-snug text-gray-900 dark:text-white" />
          <MathText
            text={withTable.table}
            className="max-w-[600px] text-[1.3em] text-gray-900 dark:text-white [&_p]:mb-2 [&_p]:mt-0 [&_table]:my-0 [&_table]:border-collapse [&_td]:border [&_td]:border-gray-200 [&_td]:px-3 [&_td]:py-1.5 [&_th]:border [&_th]:border-gray-200 [&_th]:bg-gray-50 [&_th]:px-3 [&_th]:py-1.5 [&_th]:font-semibold dark:[&_td]:border-gray-600 dark:[&_th]:border-gray-600 dark:[&_th]:bg-gray-700/50"
          />
        </div>
      ) : (
        <MathText text={question} className="mb-5 text-[1.75em] font-semibold leading-snug text-gray-900 dark:text-white" />
      )}
      {!long && optionList}
      <p className="mt-3 h-[1.6em] text-[1em] text-gray-500 dark:text-gray-400">{statusText ?? ''}</p>
      <div
        className={`mt-3 min-h-[88px] flex-1 overflow-y-auto rounded-xl border p-4 ${
          explanation ? 'border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-900/20' : 'border-transparent'
        }`}
        aria-live="polite"
      >
        {explanation && <MathText text={explanation} className="text-[1.125em] leading-relaxed text-gray-800 dark:text-gray-200" />}
      </div>
    </div>
  )
}
