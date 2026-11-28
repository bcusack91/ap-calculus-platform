/**
 * The drawings for the Electrostatics Part 3 checkpoint problems whose
 * geometry is easier to see than to read (keyed by video/example): three
 * charges on a triangle, two charges and a point P on a 3-4-5 triangle, two
 * charges on a line, a pair of plates with points A and B, an equipotential
 * map with a crowded and a spread-out region, and a bead heading for a fixed
 * charge.
 *
 * Same conventions as fluids3-figures.ts and the electrostatics deck figures:
 * outlines and labels take the text colour (currentColor); positive charges
 * RED (fig-accent-2) and negative charges BLUE (fig-accent), as CHARGE draws
 * them; what the problem asks for RED; dimension lines and notes grey
 * (fig-muted). No figure shows an answer (the 0.50 m distance, the zero of V,
 * the field's direction). Output is the lesson-figure shape {svg, alt, size}
 * and must pass isSafeSvg.
 */
import { ARROW, CHARGE, LINE, MASK, SVG_OPEN, T } from '../../src/data/deck-figures/mcat-cp-electrostatics'
import type { QuestionFigure } from '../../src/lib/video-lesson-core'

const muted = (s: string) => `<g class="fig-muted">${s}</g>`
const red = (s: string) => `<g class="fig-accent-2">${s}</g>`
const blue = (s: string) => `<g class="fig-accent">${s}</g>`

/** A horizontal dimension line with end ticks. */
const hdim = (x1: number, x2: number, y: number) =>
  `<path d="M${x1} ${y - 6} L${x1} ${y + 6} M${x1} ${y} L${x2} ${y} M${x2} ${y - 6} L${x2} ${y + 6}" fill="none" stroke="currentColor" stroke-width="2"/>`
/** A vertical dimension line with end ticks. */
const vdim = (x: number, y1: number, y2: number) =>
  `<path d="M${x - 6} ${y1} L${x + 6} ${y1} M${x} ${y1} L${x} ${y2} M${x - 6} ${y2} L${x + 6} ${y2}" fill="none" stroke="currentColor" stroke-width="2"/>`
/** A charge drawn over a line: the background disc hides the line inside it. */
const charge = (x: number, y: number, r: number, sign: '+' | '−') => MASK(x, y, r) + CHARGE(x, y, r, sign)
/** An arrow in the current colour; `id` must be unique in the page. */
const arrow = (id: string, x1: number, y1: number, x2: number, y2: number, sw = 3) =>
  `<defs>${ARROW(id)}</defs><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="currentColor" stroke-width="${sw}" marker-end="url(#${id})"/>`
const point = (x: number, y: number) => `<circle cx="${x}" cy="${y}" r="5" fill="currentColor"/>`

const svg = (w: number, h: number, parts: string[]) => `${SVG_OPEN} viewBox="0 0 ${w} ${h}">${parts.join('')}</svg>`

/* ── video 2, example 2: three charges on an equilateral triangle ────────── */

const triangle = svg(520, 390, [
  muted(LINE(110, 310, 410, 310, 2) + LINE(110, 310, 260, 50, 2) + LINE(410, 310, 260, 50, 2)),
  muted(T(260, 300, 16, '0.30 m', 'middle') + T(172, 182, 16, '0.30 m', 'end') + T(348, 182, 16, '0.30 m')),
  charge(110, 310, 24, '+'),
  charge(410, 310, 24, '+'),
  charge(260, 50, 24, '−'),
  T(110, 362, 17, '+3.0 nC', 'middle', '700'),
  T(410, 362, 17, '+3.0 nC', 'middle', '700'),
  T(296, 56, 17, '−1.0 nC', 'start', '700'),
])

/* ── video 4, example 1: two charges and a point P (a 3-4-5 triangle) ────── */

// 600 px per meter: the origin at (120, 330), x = 0.40 m at 360, y = 0.30 m at 150.
const threeFourFive = svg(560, 420, [
  muted(arrow('arr-es3-41-x', 60, 330, 520, 330, 1.5) + arrow('arr-es3-41-y', 120, 390, 120, 50, 1.5)),
  muted(T(528, 336, 16, 'x') + T(112, 44, 16, 'y', 'end')),
  muted(`<line x1="120" y1="150" x2="360" y2="330" stroke="currentColor" stroke-width="2" stroke-dasharray="7 5"/>`),
  muted(hdim(120, 360, 372) + T(240, 400, 16, '0.40 m', 'middle')),
  muted(vdim(84, 150, 330) + T(74, 246, 16, '0.30 m', 'end')),
  charge(120, 330, 20, '+'),
  charge(360, 330, 20, '−'),
  T(150, 316, 16, '+8.0 nC', 'start', '700'),
  T(380, 316, 16, '−5.0 nC', 'start', '700'),
  point(120, 150),
  T(136, 140, 18, 'P', 'start', '700'),
  red(T(136, 118, 17, 'V = ?', 'start', '700')),
])

/* ── video 4, example 2: two unlike charges on a line ────────────────────── */

// 600 px per meter: x = 0 at 120, x = 0.80 m at 600.
const lineOfTwo = svg(720, 230, [
  muted(arrow('arr-es3-42-x', 40, 120, 690, 120, 1.5) + T(698, 126, 16, 'x')),
  charge(120, 120, 22, '+'),
  charge(600, 120, 22, '−'),
  T(120, 78, 17, '+6.0 nC', 'middle', '700'),
  T(600, 78, 17, '−2.0 nC', 'middle', '700'),
  muted(T(120, 168, 15, 'x = 0', 'middle') + T(600, 168, 15, 'x = 0.80 m', 'middle')),
  muted(hdim(120, 600, 196) + T(360, 222, 16, '0.80 m', 'middle')),
  red(T(360, 96, 17, 'where is V = 0?', 'middle', '700')),
])

/* ── video 6, example 1: parallel plates with points A and B ─────────────── */

// 120 px per centimeter: the 0 V plate at x = 120, the +450 V plate at x = 480.
const plates = svg(600, 420, [
  `<rect x="108" y="60" width="12" height="250" fill="currentColor"/>`,
  red(`<rect x="480" y="60" width="12" height="250" fill="currentColor"/>`),
  T(114, 46, 17, '0 V', 'middle', '700'),
  red(T(486, 46, 17, '+450 V', 'middle', '700')),
  point(240, 185),
  point(360, 185),
  T(240, 170, 18, 'A', 'middle', '700'),
  T(360, 170, 18, 'B', 'middle', '700'),
  muted(LINE(240, 192, 240, 334, 1.5, true) + LINE(360, 192, 360, 362, 1.5, true)),
  muted(hdim(120, 240, 334) + T(180, 326, 15, '1.0 cm', 'middle')),
  muted(hdim(120, 360, 362) + T(300, 354, 15, '2.0 cm', 'middle')),
  muted(hdim(120, 480, 392) + T(300, 414, 16, '3.0 cm', 'middle')),
])

/* ── video 6, example 2: an equipotential map, crowded in X, spread in Y ─── */

// Neighboring lines are 40 px apart in region X (left) and 100 px apart in region Y (right).
const LEFT = [140, 180, 220, 260]
const RIGHT = [50, 150, 250, 350]
const VOLTS = ['40 V', '30 V', '20 V', '10 V']
const map = svg(720, 400, [
  blue(LEFT.map((yl, i) => `<path d="M100 ${yl} C 330 ${yl}, 420 ${RIGHT[i]}, 660 ${RIGHT[i]}" fill="none" stroke="currentColor" stroke-width="2.5"/>`).join('')),
  LEFT.map((yl, i) => T(90, yl + 5, 15, VOLTS[i], 'end', '700')).join(''),
  RIGHT.map((yr, i) => T(670, yr + 5, 15, VOLTS[i], 'start', '700')).join(''),
  muted(vdim(170, 140, 180) + T(182, 166, 15, '2.0 cm')),
  muted(vdim(600, 150, 250) + T(588, 205, 15, '5.0 cm', 'end')),
  T(200, 330, 20, 'region X', 'middle', '700'),
  T(520, 395, 20, 'region Y', 'middle', '700'),
])

/* ── video 8, example 2: a bead sliding toward a fixed charge ────────────── */

const bead = svg(720, 250, [
  muted(LINE(40, 150, 680, 150, 3)),
  muted(T(60, 186, 15, 'frictionless horizontal track')),
  charge(130, 150, 18, '+'),
  T(130, 110, 16, '5.0 g bead · +2.0 μC', 'middle', '700'),
  arrow('arr-es3-82-v', 160, 150, 250, 150, 3),
  T(206, 138, 16, '6.0 m/s', 'middle'),
  charge(600, 150, 26, '+'),
  T(600, 104, 16, '+5.0 μC (fixed)', 'middle', '700'),
  red(T(420, 222, 17, 'how close does it get?', 'middle', '700')),
])

export const FIG: Record<string, QuestionFigure> = {
  v2_ex2: {
    svg: triangle,
    alt: 'An equilateral triangle with sides of 0.30 meters. A +3.0 nanocoulomb charge sits at each of the two bottom corners and a −1.0 nanocoulomb charge sits at the top corner.',
    size: 'sm',
  },
  v4_ex1: {
    svg: threeFourFive,
    alt: 'An x–y axis. A +8.0 nanocoulomb charge sits at the origin and a −5.0 nanocoulomb charge sits on the x-axis 0.40 meters away. Point P is on the y-axis 0.30 meters above the origin. A dashed line joins P to the negative charge; its length is not given.',
    size: 'md',
  },
  v4_ex2: {
    svg: lineOfTwo,
    alt: 'An x-axis with a +6.0 nanocoulomb charge at x = 0 and a −2.0 nanocoulomb charge at x = 0.80 meters. The question asks where between them the potential is zero.',
    size: 'md',
  },
  v6_ex1: {
    svg: plates,
    alt: 'Two large vertical parallel plates 3.0 centimeters apart: the left plate at 0 volts and the right plate at +450 volts. Point A is 1.0 centimeter from the 0 volt plate and point B is 2.0 centimeters from it, level with A.',
    size: 'md',
  },
  v6_ex2: {
    svg: map,
    alt: 'An equipotential map with four curved lines labeled 40, 30, 20 and 10 volts from top to bottom. On the left, in region X, neighboring lines are 2.0 centimeters apart; on the right, in region Y, they spread out to 5.0 centimeters apart.',
    size: 'md',
  },
  v8_ex2: {
    svg: bead,
    alt: 'A frictionless horizontal track. On the left, a 5.0 gram bead carrying +2.0 microcoulombs slides to the right at 6.0 meters per second, toward a fixed +5.0 microcoulomb charge on the right of the track.',
    size: 'md',
  },
}
