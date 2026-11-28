/**
 * The drawings for the Electrostatics Part 2 checkpoint problems whose layout
 * is easier to see than to read (keyed by video/example): two charges on the
 * x-axis with their midpoint, two charges either side of the y-axis with point
 * P above them, a charged hollow metal sphere with the four points asked
 * about, and an electron at the bottom of two charged plates.
 *
 * Same conventions as electrostatics1-figures.ts and the electrostatics slide
 * figures (src/data/deck-figures/mcat-cp-electrostatics.ts): positive charges
 * RED discs (fig-accent-2), negative charges BLUE (fig-accent), axes, ticks
 * and dimensions grey (fig-muted), labels in the text colour (currentColor).
 * No field or force arrows: those are what the problems ask for. Output is
 * the lesson-figure shape {svg, alt, size} and must pass isSafeSvg.
 */
import { ARROW, CHARGE, CIRC, DIM, LINE, SVG_OPEN, T } from '../../src/data/deck-figures/mcat-cp-electrostatics'
import type { QuestionFigure } from '../../src/lib/video-lesson-core'

const muted = (s: string) => `<g class="fig-muted">${s}</g>`
const svg = (w: number, h: number, parts: string[]) => `${SVG_OPEN} viewBox="0 0 ${w} ${h}">${parts.join('')}</svg>`
/** A grey axis arrow; `id` must be unique in the figure. */
const axis = (id: string, x1: number, y1: number, x2: number, y2: number) =>
  muted(`<defs>${ARROW(id)}</defs><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="currentColor" stroke-width="2" marker-end="url(#${id})"/>`)
/** A grey tick on an axis with its label `below` px under the axis (clear of a charge's disc). */
const tick = (x: number, y: number, label: string, below = 30) => muted(LINE(x, y - 8, x, y + 8, 2) + T(x, y + below, 15, label, 'middle'))
const point = (x: number, y: number, name: string, dx = 0, dy = -14) => `<circle cx="${x}" cy="${y}" r="5" fill="currentColor"/>` + T(x + dx, y + dy, 17, name, 'middle', '700')

/* ── video 4, example 1: two positive charges on the x-axis ──────────────── */

// x = 0 at 110 px; 1 m = 800 px, so 0.30 m sits at 350 px and 0.60 m at 590 px.
const twoOnALine = svg(700, 200, [
  axis('arr-es2-41-x', 40, 90, 670, 90),
  muted(T(676, 96, 16, 'x')),
  tick(110, 90, 'x = 0', 50),
  tick(350, 90, '0.30 m'),
  tick(590, 90, '0.60 m', 46),
  CHARGE(110, 90, 24, '+'),
  T(110, 48, 17, '+9.0 nC', 'middle', '700'),
  CHARGE(590, 90, 20, '+'),
  T(590, 48, 17, '+4.0 nC', 'middle', '700'),
  point(350, 90, 'midpoint', 0, -16),
])

/* ── video 4, example 2: two charges either side of the y-axis, P above ──── */

// Origin at (300, 330); 1 m = 600 px, so ±0.30 m is ±180 px and 0.40 m is 240 px up.
const offTheLine = (rightSign: '+' | '−', rightLabel: string) =>
  svg(600, 410, [
    axis('arr-es2-42-x', 40, 330, 570, 330),
    muted(T(576, 336, 16, 'x')),
    axis('arr-es2-42-y', 300, 370, 300, 40),
    muted(T(300, 30, 16, 'y', 'middle')),
    muted(LINE(120, 330, 300, 90, 2, true) + LINE(480, 330, 300, 90, 2, true)),
    tick(120, 330, '−0.30 m', 46),
    tick(480, 330, '+0.30 m', 46),
    muted(LINE(292, 90, 308, 90, 2) + T(318, 96, 15, '0.40 m')),
    CHARGE(120, 330, 20, '+'),
    T(120, 300, 17, '+5.0 nC', 'middle', '700'),
    CHARGE(480, 330, 20, rightSign),
    T(480, 300, 17, rightLabel, 'middle', '700'),
    point(300, 90, 'P', -22, 6),
  ])

/* ── video 6, example 2: a charged hollow metal sphere ───────────────────── */

// Center at (230, 210); radius 0.20 m = 150 px, so 0.10 m is 75 px and 0.60 m is 450 px.
const hollowSphere = svg(760, 400, [
  `<g class="fig-accent">${CIRC(230, 210, 150, 7, 0)}</g>`,
  CIRC(230, 210, 156, 1.5) + CIRC(230, 210, 144, 1.5),
  point(230, 210, 'center', 0, 26),
  point(305, 210, '0.10 m', 0, 26),
  point(388, 210, 'just outside', 58, -12),
  point(680, 210, '0.60 m', 0, 26),
  muted(LINE(230, 210, 680, 210, 1.5, true)),
  muted(DIM(230, 380, 70) + T(305, 58, 15, 'R = 0.20 m', 'middle')),
  T(230, 395, 17, 'hollow metal sphere, −3.0 nC', 'middle', '700'),
])

/* ── video 8, example 1: an electron between two charged plates ──────────── */

const plates = svg(600, 300, [
  `<g class="fig-accent-2"><rect x="120" y="50" width="400" height="14" rx="3" fill="currentColor" fill-opacity="0.25" stroke="currentColor" stroke-width="2.5"/>${T(540, 63, 20, '+', 'start', '700')}</g>`,
  `<g class="fig-accent"><rect x="120" y="236" width="400" height="14" rx="3" fill="currentColor" fill-opacity="0.25" stroke="currentColor" stroke-width="2.5"/>${T(540, 251, 22, '−', 'start', '700')}</g>`,
  muted(`<path d="M95 64 L95 236 M87 64 L103 64 M87 236 L103 236" fill="none" stroke="currentColor" stroke-width="2"/>` + T(84, 155, 15, '2.0 cm', 'end')),
  T(320, 36, 16, 'ΔV = 400 V across the plates', 'middle'),
  CHARGE(320, 222, 11, '−'),
  T(344, 214, 16, 'electron, at rest', 'start', '700'),
])

export const FIG: Record<string, QuestionFigure> = {
  v4_ex1: {
    svg: twoOnALine,
    alt: 'An x-axis with a +9.0 nC charge at x = 0 and a +4.0 nC charge at x = 0.60 m; the midpoint, x = 0.30 m, is marked between them.',
    size: 'md',
  },
  v4_ex2: {
    svg: offTheLine('+', '+5.0 nC'),
    alt: 'Axes with +5.0 nC charges at (−0.30 m, 0) and (+0.30 m, 0), and point P on the y-axis at (0, 0.40 m); dashed lines from each charge to P form two 3-4-5 right triangles.',
    size: 'md',
  },
  v4_ex2c: {
    svg: offTheLine('−', '−5.0 nC'),
    alt: 'The same axes for part (c): a +5.0 nC charge at (−0.30 m, 0), a −5.0 nC charge at (+0.30 m, 0), and point P at (0, 0.40 m), with dashed lines from each charge to P.',
    size: 'md',
  },
  v6_ex2: {
    svg: hollowSphere,
    alt: 'A cross-section of a hollow metal sphere of radius 0.20 m carrying −3.0 nC. Points are marked at the center, 0.10 m from the center, just outside the surface, and 0.60 m from the center.',
    size: 'md',
  },
  v8_ex1: {
    svg: plates,
    alt: 'Two horizontal parallel plates 2.0 cm apart, the top one positive and the bottom one negative, with 400 V across them; an electron sits at rest on the bottom plate.',
    size: 'md',
  },
}
