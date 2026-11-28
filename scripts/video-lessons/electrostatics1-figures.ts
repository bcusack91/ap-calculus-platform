/**
 * The drawings for the Electrostatics Part 1 checkpoint problems whose layout
 * is easier to see than to read (keyed by video/example): three charges on the
 * x-axis, and a charge at the origin with neighbors on the two axes.
 *
 * Same conventions as the electrostatics slide figures
 * (src/data/deck-figures/mcat-cp-electrostatics.ts): positive charges are RED
 * discs (fig-accent-2), negative charges BLUE (fig-accent), axes, ticks and
 * coordinates grey (fig-muted), labels in the text colour (currentColor). No
 * force arrows: the forces are what the problem asks for. Output is the
 * lesson-figure shape {svg, alt, size} and must pass isSafeSvg.
 */
import { ARROW, CHARGE, LINE, SVG_OPEN, T } from '../../src/data/deck-figures/mcat-cp-electrostatics'
import type { QuestionFigure } from '../../src/lib/video-lesson-core'

const muted = (s: string) => `<g class="fig-muted">${s}</g>`
const svg = (w: number, h: number, parts: string[]) => `${SVG_OPEN} viewBox="0 0 ${w} ${h}">${parts.join('')}</svg>`
/** A grey axis arrow; `id` must be unique in the figure. */
const axis = (id: string, x1: number, y1: number, x2: number, y2: number) =>
  muted(`<defs>${ARROW(id)}</defs><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="currentColor" stroke-width="2" marker-end="url(#${id})"/>`)
const tick = (x: number, y: number, label: string) => muted(LINE(x, y - 8, x, y + 8, 2) + T(x, y - 18, 15, label, 'middle'))

/* ── video 8, example 1: three charges on the x-axis ─────────────────────── */

// x = 0 at 100 px; 1 m = 1500 px, so 0.20 m sits at 400 px and 0.30 m at 550 px.
const lineOfThree = svg(700, 200, [
  axis('arr-es1-81-x', 40, 100, 670, 100),
  muted(T(676, 106, 16, 'x')),
  tick(100, 100, 'x = 0'),
  tick(400, 100, '0.20 m'),
  tick(550, 100, '0.30 m'),
  CHARGE(100, 100, 22, '+', 'A: +4.0 μC'),
  CHARGE(400, 100, 22, '−', 'B: −2.0 μC'),
  CHARGE(550, 100, 22, '+', 'C: +1.0 μC'),
])

/* ── video 8, example 2: a charge at the origin, neighbors on both axes ──── */

// Origin at (130, 380); 1 m = 800 px, so (0.30 m, 0) sits at 370 px and (0, 0.40 m) at 60 px.
const rightAngle = svg(560, 450, [
  axis('arr-es1-82-x', 60, 380, 530, 380),
  axis('arr-es1-82-y', 130, 430, 130, 20),
  muted(T(536, 386, 16, 'x') + T(140, 26, 16, 'y')),
  muted(LINE(370, 372, 370, 388, 2) + T(370, 418, 15, '0.30 m', 'middle')),
  muted(LINE(122, 60, 138, 60, 2) + T(112, 65, 15, '0.40 m', 'end')),
  CHARGE(130, 380, 22, '+'),
  T(140, 425, 16, '+2.0 μC at the origin', 'start', '700'),
  CHARGE(370, 380, 22, '+'),
  T(370, 344, 16, '+3.0 μC', 'middle', '700'),
  CHARGE(130, 60, 22, '−'),
  T(166, 66, 16, '−4.0 μC', 'start', '700'),
])

export const FIG: Record<string, QuestionFigure> = {
  v8_ex1: {
    svg: lineOfThree,
    alt: 'Three charges on the x-axis: A, +4.0 microcoulombs, at x = 0; B, −2.0 microcoulombs, at x = 0.20 meters; and C, +1.0 microcoulomb, at x = 0.30 meters.',
    size: 'md',
  },
  v8_ex2: {
    svg: rightAngle,
    alt: 'A +2.0 microcoulomb charge at the origin of x- and y-axes. A +3.0 microcoulomb charge sits on the x-axis at 0.30 meters, and a −4.0 microcoulomb charge sits on the y-axis at 0.40 meters.',
    size: 'md',
  },
}
