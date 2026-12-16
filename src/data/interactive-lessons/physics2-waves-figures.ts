/**
 * Hand-drawn SVG figures for the AP Physics 2 waves lessons (CED Unit 14):
 * physics2-wave-properties-part*, physics2-sound-waves-part*,
 * physics2-standing-waves-part*. Original drawings, generated from simple
 * geometry so the waves are exact (true sines, exact node spacing).
 *
 * Every figure follows src/lib/lesson-figure.ts: one <svg> with a viewBox,
 * drawing tags only, currentColor strokes, fig-* classes for theme colours.
 */

const r1 = (n: number) => Math.round(n * 10) / 10

export const open = (w: number, h: number) =>
  `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">`

/** Points of y = y0 - amp * sin(2π(x - x0)/lambda + phase), from x0 to x1. */
export function sinePoints(x0: number, x1: number, y0: number, amp: number, lambda: number, phase = 0): string {
  const pts: string[] = []
  const steps = Math.max(24, Math.ceil((x1 - x0) / 2))
  for (let i = 0; i <= steps; i++) {
    const x = x0 + ((x1 - x0) * i) / steps
    const y = y0 - amp * Math.sin((2 * Math.PI * (x - x0)) / lambda + phase)
    pts.push(`${r1(x)},${r1(y)}`)
  }
  return pts.join(' ')
}

/** Points of any function y(x) sampled from x0 to x1. */
export function curvePoints(x0: number, x1: number, f: (x: number) => number, steps = 120): string {
  const pts: string[] = []
  for (let i = 0; i <= steps; i++) {
    const x = x0 + ((x1 - x0) * i) / steps
    pts.push(`${r1(x)},${r1(f(x))}`)
  }
  return pts.join(' ')
}

export const poly = (points: string, cls = '', width = 2, dash = '') =>
  `<polyline points="${points}" fill="none" stroke="currentColor" stroke-width="${width}"${cls ? ` class="${cls}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

export const line = (x1: number, y1: number, x2: number, y2: number, cls = '', width = 1.5, dash = '') =>
  `<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}" stroke="currentColor" stroke-width="${width}"${cls ? ` class="${cls}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

export function text(x: number, y: number, s: string, opts: { size?: number; anchor?: 'start' | 'middle' | 'end'; cls?: string; italic?: boolean; bold?: boolean } = {}) {
  const { size = 12, anchor = 'middle', cls = '', italic = false, bold = false } = opts
  return `<text x="${r1(x)}" y="${r1(y)}" font-size="${size}" fill="currentColor" text-anchor="${anchor}"${italic ? ' font-style="italic"' : ''}${bold ? ' font-weight="bold"' : ''}${cls ? ` class="${cls}"` : ''}>${s}</text>`
}

/** Arrowhead polygon at (x2, y2) pointing along (x1, y1) to (x2, y2). */
function head(x1: number, y1: number, x2: number, y2: number, size = 7): string {
  const a = Math.atan2(y2 - y1, x2 - x1)
  const p1 = [x2 - size * Math.cos(a - 0.4), y2 - size * Math.sin(a - 0.4)]
  const p2 = [x2 - size * Math.cos(a + 0.4), y2 - size * Math.sin(a + 0.4)]
  return `<polygon points="${r1(x2)},${r1(y2)} ${r1(p1[0])},${r1(p1[1])} ${r1(p2[0])},${r1(p2[1])}" fill="currentColor"/>`
}

export function arrow(x1: number, y1: number, x2: number, y2: number, cls = '', width = 1.8) {
  const inner = line(x1, y1, x2, y2, '', width) + head(x1, y1, x2, y2)
  return cls ? `<g class="${cls}">${inner}</g>` : inner
}

export function dblArrow(x1: number, y1: number, x2: number, y2: number, cls = '', width = 1.5) {
  const inner = line(x1, y1, x2, y2, '', width) + head(x1, y1, x2, y2, 6) + head(x2, y2, x1, y1, 6)
  return cls ? `<g class="${cls}">${inner}</g>` : inner
}

// ── Wave properties ──────────────────────────────────────────────────

/** Coil positions of a longitudinal wave: s(x) = s0 sin(2πx/λ), so compressions sit at x = λ/2 + mλ. */
function coilXs(x0: number, x1: number, spacing: number, s0: number, lambda: number): number[] {
  const xs: number[] = []
  for (let x = x0; x <= x1 + 0.01; x += spacing) xs.push(x + s0 * Math.sin((2 * Math.PI * (x - x0)) / lambda))
  return xs
}

export const transverseLongitudinalFigure = {
  svg:
    open(360, 240) +
    text(10, 18, 'Transverse wave on a rope', { anchor: 'start', bold: true }) +
    line(20, 70, 340, 70, 'fig-muted', 1, '4 4') +
    poly(sinePoints(20, 340, 70, 28, 160), 'fig-accent', 2.5) +
    [60, 140, 220].map((x) => dblArrow(x, 52, x, 88, 'fig-accent-2')).join('') +
    `<circle cx="60" cy="${r1(70 - 28 * Math.sin((2 * Math.PI * 40) / 160))}" r="4" fill="currentColor"/>` +
    arrow(250, 118, 330, 118) +
    text(290, 112, 'wave travels', { size: 11 }) +
    text(140, 118, 'rope pieces move up and down', { size: 11, cls: 'fig-accent-2' }) +
    text(10, 148, 'Longitudinal wave on a spring', { anchor: 'start', bold: true }) +
    coilXs(20, 340, 8, 15, 160)
      .map((x) => line(x, 162, x, 196, 'fig-accent', 1.6))
      .join('') +
    text(100, 212, 'C', { bold: true }) +
    text(260, 212, 'C', { bold: true }) +
    text(20, 212, 'R', { bold: true }) +
    text(180, 212, 'R', { bold: true }) +
    text(340, 212, 'R', { bold: true }) +
    dblArrow(60, 226, 92, 226, 'fig-accent-2') +
    text(100, 230, 'coils move back and forth along the travel direction', { size: 11, anchor: 'start', cls: 'fig-accent-2' }) +
    '</svg>',
  alt: 'Top: a rope with a sine-shaped wave; small double arrows show pieces of rope moving straight up and down while an arrow shows the wave traveling to the right. Bottom: a spring drawn as vertical coil lines that are bunched together at points marked C (compressions) and spread apart at points marked R (rarefactions); a double arrow shows the coils moving back and forth parallel to the direction of travel.',
  caption: 'Figure 1. Transverse: the medium moves perpendicular to the wave. Longitudinal: the medium moves parallel to it (C = compression, R = rarefaction).',
  size: 'lg' as const,
}

export const labelledWaveFigure = {
  svg:
    open(360, 190) +
    arrow(30, 95, 345, 95, '', 1.2) +
    arrow(30, 175, 30, 12, '', 1.2) +
    text(345, 112, 'x', { italic: true, anchor: 'end' }) +
    text(40, 16, 'y', { italic: true, anchor: 'start' }) +
    poly(sinePoints(30, 330, 95, 50, 120, 0), 'fig-accent', 2.5) +
    // crest at x = 60, next crest at x = 180
    line(60, 45, 60, 28, 'fig-muted', 1, '3 3') +
    line(180, 45, 180, 28, 'fig-muted', 1, '3 3') +
    dblArrow(60, 32, 180, 32, 'fig-accent-2') +
    text(120, 26, 'wavelength λ', { cls: 'fig-accent-2' }) +
    dblArrow(240, 95, 240, 145, 'fig-accent-2') +
    text(248, 128, 'amplitude A', { anchor: 'start', cls: 'fig-accent-2' }) +
    text(300, 38, 'crest', { size: 11 }) +
    text(120, 162, 'trough', { size: 11 }) +
    text(36, 110, 'equilibrium', { size: 11, anchor: 'start', cls: 'fig-muted' }) +
    '</svg>',
  alt: 'A sine wave drawn on y versus x axes. A double arrow between two neighboring crests is labelled wavelength lambda. A vertical double arrow from the equilibrium line (the x axis) down to a trough is labelled amplitude A. One crest and one trough are labelled.',
  caption: 'Figure 2. Wavelength is crest to crest; amplitude is equilibrium to crest (not crest to trough).',
  size: 'md' as const,
}

/** Grid graph helper: x from 0..xMax with tick labels, y from -yMax..yMax. */
function gridGraph(opts: {
  xMax: number
  xStep: number
  xLabel: string
  yMax: number
  yStep: number
  yLabel: string
  curve: (x: number) => number
  xFmt?: (v: number) => string
}) {
  const { xMax, xStep, xLabel, yMax, yStep, yLabel, curve } = opts
  const fmt = opts.xFmt ?? ((v: number) => String(v))
  const L = 50
  const R = 340
  const T = 20
  const B = 170
  const mid = (T + B) / 2
  const sx = (x: number) => L + ((R - L) * x) / xMax
  const sy = (y: number) => mid - ((mid - T) * y) / yMax
  let g = ''
  for (let x = 0; x <= xMax + 1e-9; x += xStep) g += line(sx(x), T, sx(x), B, 'fig-muted', 0.6)
  for (let y = -yMax; y <= yMax + 1e-9; y += yStep) g += line(L, sy(y), R, sy(y), 'fig-muted', 0.6)
  g += line(L, mid, R, mid, '', 1.4) + line(L, T, L, B, '', 1.4)
  for (let x = 0; x <= xMax + 1e-9; x += xStep) g += text(sx(x), B + 13, fmt(Math.round(x * 1000) / 1000), { size: 10 })
  for (let y = -yMax; y <= yMax + 1e-9; y += yStep) g += text(L - 5, sy(y) + 4, String(y), { size: 10, anchor: 'end' })
  g += poly(curvePoints(L, R, (px) => sy(curve(((px - L) * xMax) / (R - L))), 240), 'fig-accent', 2.5)
  g += text(R, B + 27, xLabel, { size: 11, anchor: 'end' })
  g += text(L - 8, T - 6, yLabel, { size: 11, anchor: 'start' })
  return open(360, 205) + g + '</svg>'
}

/** Snapshot: A = 3 cm, λ = 4 m. Shape y = 3 sin(2πx/4). */
export const positionGraphFigure = {
  svg: gridGraph({ xMax: 8, xStep: 1, xLabel: 'position x (m)', yMax: 4, yStep: 1, yLabel: 'displacement y (cm)', curve: (x) => 3 * Math.sin((2 * Math.PI * x) / 4) }),
  alt: 'Graph of displacement y in centimeters versus position x in meters, from x = 0 to 8 m. The curve is a sine wave starting at 0, reaching a crest of 3 cm at x = 1 m, back to 0 at 2 m, a trough of minus 3 cm at 3 m, and back to 0 at 4 m; the pattern repeats from 4 m to 8 m.',
  caption: 'Figure 3. Displacement versus **position** at one instant (a snapshot).',
  size: 'md' as const,
}

/** One point on the same wave: T = 0.2 s. y = 3 sin(2πt/0.2). */
export const timeGraphFigure = {
  svg: gridGraph({ xMax: 0.8, xStep: 0.1, xLabel: 'time t (s)', yMax: 4, yStep: 1, yLabel: 'displacement y (cm)', curve: (t) => 3 * Math.sin((2 * Math.PI * t) / 0.2), xFmt: (v) => v.toFixed(1) }),
  alt: 'Graph of displacement y in centimeters versus time t in seconds, from t = 0 to 0.8 s. The curve is a sine wave starting at 0, reaching 3 cm at t = 0.05 s, 0 at 0.1 s, minus 3 cm at 0.15 s, and 0 again at 0.2 s; it repeats four times in 0.8 s.',
  caption: 'Figure 4. Displacement versus **time** for one point on the rope (a movie of one spot).',
  size: 'md' as const,
}

/** Snapshot of a wave moving right, with three marked points P, Q, R. */
export const particleMotionFigure = {
  svg:
    open(360, 170) +
    line(20, 85, 340, 85, 'fig-muted', 1, '4 4') +
    poly(sinePoints(20, 340, 85, 45, 160), 'fig-accent', 2.5) +
    arrow(250, 155, 330, 155) +
    text(240, 159, 'wave moves right', { size: 11, anchor: 'end' }) +
    // P at a crest (x = 60), Q on the falling side ahead of the crest... choose x = 100 (y = 0 going down to trough at 140)
    `<circle cx="60" cy="40" r="5" fill="currentColor"/>` +
    text(60, 28, 'P', { bold: true }) +
    `<circle cx="100" cy="85" r="5" fill="currentColor"/>` +
    text(112, 80, 'Q', { bold: true }) +
    `<circle cx="180" cy="85" r="5" fill="currentColor"/>` +
    text(168, 80, 'R', { bold: true }) +
    '</svg>',
  alt: 'A snapshot of a transverse wave traveling to the right. Point P sits at a crest. Point Q sits on the equilibrium line a quarter wavelength to the right of that crest, where the rope slopes down toward the next trough. Point R sits on the equilibrium line a quarter wavelength to the right of that trough, where the rope slopes up toward the next crest.',
  caption: 'Figure 5. A rope wave moving to the right, with three marked pieces of rope.',
  size: 'md' as const,
}

/** Oscillator, string over a pulley, hanging mass. */
export const stringApparatusFigure = {
  svg:
    open(360, 200) +
    `<rect x="12" y="52" width="50" height="40" rx="4" fill="none" stroke="currentColor" stroke-width="2"/>` +
    text(37, 108, 'oscillator', { size: 11 }) +
    line(62, 72, 300, 72, 'fig-accent', 2.5) +
    `<circle cx="306" cy="80" r="9" fill="none" stroke="currentColor" stroke-width="2"/>` +
    line(300, 86, 288, 112, '', 2) + line(274, 112, 300, 112, '', 3) +
    line(315, 80, 315, 140, 'fig-accent', 2) +
    `<rect x="302" y="140" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2"/>` +
    text(315, 158, 'm', { italic: true }) +
    dblArrow(62, 40, 300, 40, 'fig-accent-2') +
    text(181, 34, 'length L', { cls: 'fig-accent-2' }) +
    text(181, 92, 'string, mass per length μ', { size: 11 }) +
    arrow(336, 150, 336, 185, 'fig-accent-2') +
    text(340, 196, 'F<tspan dy="3" font-size="9">T</tspan><tspan dy="-3"> = mg</tspan>', { size: 11, anchor: 'end', cls: 'fig-accent-2' }) +
    '</svg>',
  alt: 'An oscillator box at the left end of a horizontal string of length L. The string runs over a pulley at the right end and down to a hanging block of mass m. The hanging weight m g sets the tension in the string. The string has mass per unit length mu.',
  caption: 'Figure 6. The hanging weight sets the tension $F_T$; the string itself sets $\\mu$.',
  size: 'md' as const,
}

/** Point source with a cone of rays crossing spheres at r, 2r, 3r. */
export const inverseSquareFigure = {
  svg:
    open(360, 200) +
    `<circle cx="30" cy="100" r="6" fill="currentColor"/>` +
    text(30, 124, 'source', { size: 11 }) +
    line(30, 100, 340, 22, 'fig-muted', 1, '4 3') +
    line(30, 100, 340, 178, 'fig-muted', 1, '4 3') +
    [100, 200, 300]
      .map((d) => {
        const half = (78 * (d - 0)) / 310
        return line(30 + d, 100 - half, 30 + d, 100 + half, 'fig-accent', 3)
      })
      .join('') +
    text(130, 194, 'r', { italic: true }) +
    text(230, 194, '2r', { italic: true }) +
    text(330, 194, '3r', { italic: true }) +
    text(130, 66, 'I', { cls: 'fig-accent-2', bold: true }) +
    text(230, 42, 'I/4', { cls: 'fig-accent-2', bold: true }) +
    text(318, 16, 'I/9', { cls: 'fig-accent-2', bold: true }) +
    '</svg>',
  alt: 'A point source at the left with two dashed rays spreading out to the right. The same cone of energy crosses patches at distances r, 2r, and 3r; each patch is taller than the last, with areas in the ratio 1 to 4 to 9. The intensities are labelled I, I over 4, and I over 9.',
  caption: 'Figure 7. The same power spreads over 4 times the area at twice the distance.',
  size: 'md' as const,
}

/** Smooth pulse helper (Gaussian bump). */
const bump = (xc: number, h: number, w: number) => (x: number) => h * Math.exp(-(((x - xc) / w) ** 2))

export const reflectionFigure = {
  svg:
    open(360, 250) +
    text(10, 16, 'Fixed end', { anchor: 'start', bold: true }) +
    `<rect x="330" y="22" width="12" height="90" class="fig-muted" fill="currentColor"/>` +
    text(14, 50, 'before', { size: 11, anchor: 'start' }) +
    poly(curvePoints(60, 330, (x) => 55 - bump(150, 22, 18)(x)), 'fig-accent', 2.5) +
    arrow(180, 30, 220, 30) +
    text(14, 98, 'after', { size: 11, anchor: 'start' }) +
    poly(curvePoints(60, 330, (x) => 92 + bump(240, 18, 18)(x)), 'fig-accent', 2.5) +
    arrow(210, 124, 170, 124) +
    text(10, 146, 'Free end (ring slides on a pole)', { anchor: 'start', bold: true }) +
    line(336, 152, 336, 249, '', 3) +
    `<ellipse cx="336" cy="190" rx="5" ry="8" fill="none" stroke="currentColor" stroke-width="2"/>` +
    `<ellipse cx="336" cy="236" rx="5" ry="8" fill="none" stroke="currentColor" stroke-width="2"/>` +
    text(14, 184, 'before', { size: 11, anchor: 'start' }) +
    poly(curvePoints(60, 331, (x) => 190 - bump(150, 22, 18)(x)), 'fig-accent', 2.5) +
    arrow(180, 160, 220, 160) +
    text(14, 232, 'after', { size: 11, anchor: 'start' }) +
    poly(curvePoints(60, 331, (x) => 236 - bump(240, 18, 18)(x)), 'fig-accent', 2.5) +
    arrow(210, 246, 170, 246) +
    '</svg>',
  alt: 'Two panels. Fixed end: an upright pulse travels right toward a wall; after reflecting it travels left and is upside down. Free end: an upright pulse travels right toward a ring that slides freely on a pole; after reflecting it travels left and is still upright.',
  caption: 'Figure 8. A fixed end flips the reflected pulse; a free end does not.',
  size: 'md' as const,
}

export const transmissionFigure = {
  svg:
    open(360, 190) +
    text(90, 16, 'light rope', { size: 11 }) +
    text(270, 16, 'heavy rope', { size: 11 }) +
    `<circle cx="180" cy="60" r="4" fill="currentColor"/>` +
    line(180, 20, 180, 175, 'fig-muted', 1, '3 3') +
    text(14, 64, 'before', { size: 11, anchor: 'start' }) +
    poly(curvePoints(50, 180, (x) => 60 - bump(110, 24, 16)(x)), 'fig-accent', 2) +
    poly(curvePoints(180, 340, () => 60), 'fig-accent', 4.5) +
    arrow(132, 32, 164, 32) +
    text(14, 142, 'after', { size: 11, anchor: 'start' }) +
    poly(curvePoints(50, 180, (x) => 140 + bump(105, 14, 16)(x)), 'fig-accent', 2) +
    poly(curvePoints(180, 340, (x) => 140 - bump(240, 10, 10)(x)), 'fig-accent', 4.5) +
    arrow(92, 170, 62, 170) +
    arrow(250, 118, 280, 118) +
    text(105, 186, 'reflected: inverted', { size: 10, cls: 'fig-accent-2' }) +
    text(250, 186, 'transmitted: upright, narrower', { size: 10, cls: 'fig-accent-2' }) +
    '</svg>',
  alt: 'A light rope joined to a heavy rope at a knot. Before: an upright pulse on the light rope travels toward the knot. After: a smaller inverted pulse travels back on the light rope, and a smaller upright pulse travels forward on the heavy rope; the transmitted pulse is narrower because the wave is slower in the heavy rope.',
  caption: 'Figure 9. Light rope into heavy rope: part reflects inverted, part transmits upright and slower.',
  size: 'md' as const,
}

/** Triangular pulse of height h (px per unit) and half-width w centred at xc. */
const tri = (xc: number, h: number, w: number) => (x: number) => Math.max(0, h * (1 - Math.abs(x - xc) / w))

export const superpositionFigure = {
  svg:
    open(360, 262) +
    // unit = 12 px; pulse 1 height +3, pulse 2 height -1, half-width 30 px
    text(10, 18, '1. approaching', { anchor: 'start', size: 11 }) +
    line(20, 60, 340, 60, 'fig-muted', 0.8) +
    poly(curvePoints(20, 340, (x) => 60 - tri(110, 36, 30)(x) + tri(250, 12, 30)(x), 160), 'fig-accent', 2.5) +
    arrow(110, 16, 140, 16) +
    arrow(250, 84, 220, 84) +
    text(110, 104, '+3 cm', { size: 10 }) +
    text(250, 104, '−1 cm', { size: 10 }) +
    text(10, 126, '2. fully overlapping', { anchor: 'start', size: 11 }) +
    line(20, 170, 340, 170, 'fig-muted', 0.8) +
    poly(curvePoints(20, 340, (x) => 170 - tri(180, 36, 30)(x) + tri(180, 12, 30)(x), 160), 'fig-accent', 2.5) +
    poly(curvePoints(140, 220, (x) => 170 - tri(180, 36, 30)(x)), 'fig-muted', 1, '3 3') +
    poly(curvePoints(140, 220, (x) => 170 + tri(180, 12, 30)(x)), 'fig-muted', 1, '3 3') +
    text(230, 150, 'sum: +2 cm', { size: 10, anchor: 'start', cls: 'fig-accent-2' }) +
    text(10, 206, '3. after: each pulse unchanged', { anchor: 'start', size: 11 }) +
    line(20, 238, 340, 238, 'fig-muted', 0.8) +
    poly(curvePoints(20, 340, (x) => 238 - tri(250, 36, 30)(x) + tri(110, 12, 30)(x), 160), 'fig-accent', 2.5) +
    '</svg>',
  alt: 'Three snapshots of one string. First: a triangular pulse 3 cm tall moves right while an inverted pulse 1 cm deep moves left. Second: the pulses fully overlap and the string shows a single pulse 2 cm tall, with the two separate pulses drawn dashed. Third: the pulses have passed through each other and each has its original shape and size.',
  caption: 'Figure 10. Superposition: displacements add while pulses overlap, then each pulse continues unchanged.',
  size: 'md' as const,
}

// ── Sound ────────────────────────────────────────────────────────────

/** Air molecules (coil lines) above a gauge-pressure graph aligned to them. */
export const compressionPressureFigure = {
  svg:
    open(360, 220) +
    coilXs(20, 340, 6, 13, 160)
      .map((x) => line(x, 14, x, 64, 'fig-accent', 1.3))
      .join('') +
    text(100, 80, 'C', { bold: true }) +
    text(260, 80, 'C', { bold: true }) +
    text(20, 80, 'R', { bold: true }) +
    text(180, 80, 'R', { bold: true }) +
    text(340, 80, 'R', { bold: true }) +
    line(20, 150, 345, 150, '', 1.2) +
    line(20, 95, 20, 205, '', 1.2) +
    text(26, 97, 'gauge pressure', { size: 11, anchor: 'start' }) +
    text(345, 166, 'x', { italic: true, anchor: 'end' }) +
    poly(curvePoints(20, 340, (x) => 150 + 38 * Math.cos((2 * Math.PI * (x - 20)) / 160)), 'fig-accent-2', 2.5) +
    line(100, 104, 100, 112, 'fig-muted', 1, '3 3') +
    line(180, 84, 180, 188, 'fig-muted', 1, '3 3') +
    '</svg>',
  alt: 'Top: air molecules drawn as vertical lines, bunched together at compressions labelled C and spread apart at rarefactions labelled R. Bottom: a graph of gauge pressure versus position aligned with the top row. The pressure is highest at each compression and lowest at each rarefaction.',
  caption: 'Figure 1. Compressions are high-pressure regions; rarefactions are low-pressure regions.',
  size: 'md' as const,
}

/** Wavefronts from a source moving right at half the wave speed. */
export const dopplerFigure = {
  svg:
    open(360, 220) +
    [1, 2, 3, 4, 5]
      .map((k) => {
        const d = 18
        const cx = 190 - 0.5 * k * d
        return `<circle cx="${r1(cx)}" cy="110" r="${k * d}" fill="none" stroke="currentColor" stroke-width="1.6" class="fig-accent"/>`
      })
      .join('') +
    `<circle cx="190" cy="110" r="5" fill="currentColor"/>` +
    arrow(190, 110, 225, 110, 'fig-accent-2', 2) +
    text(177, 115, 'S', { bold: true }) +
    text(241, 114, 'v<tspan dy="3" font-size="9">s</tspan>', { size: 11, anchor: 'start', cls: 'fig-accent-2' }) +
    `<circle cx="330" cy="110" r="5" class="fig-bg" stroke="currentColor" stroke-width="2"/>` +
    text(330, 96, 'A', { bold: true }) +
    `<circle cx="30" cy="110" r="5" class="fig-bg" stroke="currentColor" stroke-width="2"/>` +
    text(30, 96, 'B', { bold: true }) +
    text(330, 140, 'ahead', { size: 11 }) +
    text(30, 140, 'behind', { size: 11 }) +
    '</svg>',
  alt: 'Five circular wavefronts from a source S that is moving to the right. Each older wavefront is larger and centered farther to the left, where the source was when it was emitted. The wavefronts are crowded together on the right side, toward listener A ahead of the source, and spread far apart on the left side, toward listener B behind it.',
  caption: 'Figure 2. A moving source crowds the wavefronts ahead of it and spreads them out behind it.',
  size: 'md' as const,
}

/** Two tones of close frequency and their sum, with the beat envelope. */
export const beatsFigure = {
  svg:
    open(360, 250) +
    text(10, 16, 'tone 1', { size: 11, anchor: 'start' }) +
    poly(curvePoints(50, 345, (x) => 40 - 16 * Math.sin((2 * Math.PI * 10 * (x - 50)) / 295), 400), 'fig-accent', 1.4) +
    text(10, 76, 'tone 2', { size: 11, anchor: 'start' }) +
    poly(curvePoints(50, 345, (x) => 100 - 16 * Math.sin((2 * Math.PI * 12 * (x - 50)) / 295), 400), 'fig-accent', 1.4) +
    text(10, 146, 'sum', { size: 11, anchor: 'start' }) +
    poly(
      curvePoints(50, 345, (x) => 190 - 16 * (Math.sin((2 * Math.PI * 10 * (x - 50)) / 295) + Math.sin((2 * Math.PI * 12 * (x - 50)) / 295)), 600),
      'fig-accent',
      1.4,
    ) +
    poly(curvePoints(50, 345, (x) => 190 - 32 * Math.abs(Math.cos((2 * Math.PI * 1 * (x - 50)) / 295))), 'fig-accent-2', 1.4, '4 3') +
    poly(curvePoints(50, 345, (x) => 190 + 32 * Math.abs(Math.cos((2 * Math.PI * 1 * (x - 50)) / 295))), 'fig-accent-2', 1.4, '4 3') +
    text(50, 244, 'loud', { size: 10 }) +
    text(124, 244, 'quiet', { size: 10 }) +
    text(197, 244, 'loud', { size: 10 }) +
    text(271, 244, 'quiet', { size: 10 }) +
    text(345, 244, 'loud', { size: 10, anchor: 'end' }) +
    '</svg>',
  alt: 'Three graphs against time. The top two are sine waves with slightly different frequencies: 10 cycles and 12 cycles across the same width. The bottom graph is their sum: its amplitude swells and fades, loud where the two tones are in step and nearly silent where they are out of step. A dashed outline traces the swelling and fading.',
  caption: 'Figure 3. Two close frequencies drift in and out of step, so the loudness pulses: beats.',
  size: 'md' as const,
}

// ── Standing waves ───────────────────────────────────────────────────

/** Envelope (two extremes) of a string standing wave with n loops between xa and xb. */
function stringEnvelope(xa: number, xb: number, y0: number, amp: number, n: number) {
  const L = xb - xa
  const f = (x: number) => amp * Math.sin((n * Math.PI * (x - xa)) / L)
  return (
    poly(curvePoints(xa, xb, (x) => y0 - f(x), 160), 'fig-accent', 2.2) +
    poly(curvePoints(xa, xb, (x) => y0 + f(x), 160), 'fig-accent', 1.2, '4 3') +
    `<circle cx="${xa}" cy="${y0}" r="3.5" fill="currentColor"/><circle cx="${xb}" cy="${y0}" r="3.5" fill="currentColor"/>`
  )
}

export const standingWaveFormationFigure = {
  svg:
    open(360, 170) +
    line(30, 80, 330, 80, 'fig-muted', 0.8) +
    [1, 0.5, -0.5, -1]
      .map((c, i) => poly(curvePoints(30, 330, (x) => 80 - 50 * c * Math.sin((2 * Math.PI * (x - 30)) / 200), 160), i === 0 ? 'fig-accent' : 'fig-muted', i === 0 ? 2.2 : 1.2, i === 0 ? '' : '4 3'))
      .join('') +
    [30, 130, 230, 330].map((x) => `<circle cx="${x}" cy="80" r="4" fill="currentColor"/>` + text(x, 102, 'N', { bold: true, size: 11 })).join('') +
    [80, 180, 280].map((x) => text(x, 18, 'A', { bold: true, size: 11, cls: 'fig-accent-2' })).join('') +
    dblArrow(30, 150, 130, 150, 'fig-accent-2') +
    text(80, 166, 'λ/2', { size: 11, cls: 'fig-accent-2' }) +
    dblArrow(130, 150, 180, 150, '') +
    text(155, 166, 'λ/4', { size: 11 }) +
    '</svg>',
  alt: 'Several snapshots of a standing wave drawn on top of each other. Points labelled N (nodes) never move; they are half a wavelength apart. Halfway between nodes are points labelled A (antinodes), where the string swings between the largest upward and downward displacements. A node and the next antinode are a quarter wavelength apart.',
  caption: 'Figure 1. Snapshots of one standing wave: nodes (N) stay still, antinodes (A) swing the most.',
  size: 'md' as const,
}

export const stringHarmonicsFigure = {
  svg:
    open(360, 250) +
    [1, 2, 3]
      .map((n, i) => {
        const y0 = 40 + i * 78
        return (
          stringEnvelope(60, 330, y0, 24, n) +
          text(10, y0 + 4, `n = ${n}`, { anchor: 'start', size: 12, bold: true }) +
          text(195, y0 + 40, n === 1 ? 'λ₁ = 2L,  f₁' : n === 2 ? 'λ₂ = L,  f₂ = 2f₁' : 'λ₃ = 2L/3,  f₃ = 3f₁', { size: 11, cls: 'fig-accent-2' })
        )
      })
      .join('') +
    '</svg>',
  alt: 'Three standing-wave patterns on a string fixed at both ends. n = 1: one loop, wavelength 2L, frequency f1. n = 2: two loops with a node in the middle, wavelength L, frequency 2 f1. n = 3: three loops, wavelength 2L over 3, frequency 3 f1. Both ends are nodes in every pattern.',
  caption: 'Figure 2. The first three harmonics of a string of length $L$ fixed at both ends.',
  size: 'md' as const,
}

/** A pipe outline from xa to xb with optional closed left end, and displacement envelope. */
function pipe(xa: number, xb: number, y0: number, halfH: number, closedLeft: boolean, f: (u: number) => number) {
  // u runs 0..1 along the pipe; f(u) is the displacement amplitude shape (-1..1)
  const amp = halfH - 5
  return (
    line(xa, y0 - halfH, xb, y0 - halfH, '', 2.2) +
    line(xa, y0 + halfH, xb, y0 + halfH, '', 2.2) +
    (closedLeft ? line(xa, y0 - halfH, xa, y0 + halfH, '', 5) : '') +
    poly(curvePoints(xa, xb, (x) => y0 - amp * f((x - xa) / (xb - xa)), 160), 'fig-accent', 2) +
    poly(curvePoints(xa, xb, (x) => y0 + amp * f((x - xa) / (xb - xa)), 160), 'fig-accent', 1.2, '4 3')
  )
}

export const openPipeFigure = {
  svg:
    open(360, 250) +
    [1, 2, 3]
      .map((n, i) => {
        const y0 = 40 + i * 80
        return (
          pipe(70, 320, y0, 24, false, (u) => Math.cos(n * Math.PI * u)) +
          text(10, y0 + 4, `n = ${n}`, { anchor: 'start', bold: true }) +
          text(195, y0 + 42, n === 1 ? 'λ₁ = 2L,  f₁' : n === 2 ? 'λ₂ = L,  f₂ = 2f₁' : 'λ₃ = 2L/3,  f₃ = 3f₁', { size: 11, cls: 'fig-accent-2' })
        )
      })
      .join('') +
    '</svg>',
  alt: 'A pipe open at both ends, drawn three times. Inside, curves show how far the air moves along the pipe. In every pattern both open ends are displacement antinodes. n = 1 has one node in the middle and wavelength 2L. n = 2 has two nodes and wavelength L. n = 3 has three nodes and wavelength 2L over 3.',
  caption: 'Figure 3. Pipe open at both ends: antinodes at both ends, every harmonic present.',
  size: 'md' as const,
}

export const closedPipeFigure = {
  svg:
    open(360, 250) +
    [1, 3, 5]
      .map((n, i) => {
        const y0 = 40 + i * 80
        return (
          pipe(70, 320, y0, 24, true, (u) => Math.sin((n * Math.PI * u) / 2)) +
          text(10, y0 + 4, `n = ${n}`, { anchor: 'start', bold: true }) +
          text(195, y0 + 42, n === 1 ? 'λ₁ = 4L,  f₁' : n === 3 ? 'λ₃ = 4L/3,  f₃ = 3f₁' : 'λ₅ = 4L/5,  f₅ = 5f₁', { size: 11, cls: 'fig-accent-2' })
        )
      })
      .join('') +
    '</svg>',
  alt: 'A pipe closed at its left end and open at its right end, drawn three times. The closed end is always a displacement node and the open end is always a displacement antinode. n = 1 fits a quarter wavelength, so wavelength 4L. n = 3 fits three quarters of a wavelength, wavelength 4L over 3. n = 5 fits five quarters, wavelength 4L over 5. Only odd harmonics appear.',
  caption: 'Figure 4. Pipe closed at one end: node at the closed end, antinode at the open end, odd harmonics only.',
  size: 'md' as const,
}

/** Resonance tube in water: two resonant air-column lengths. */
export const resonanceTubeFigure = {
  svg:
    open(360, 250) +
    [
      { x: 90, L: 60, n: 1, label: 'first resonance: L₁ = λ/4' },
      { x: 250, L: 180, n: 3, label: 'second resonance: L₂ = 3λ/4' },
    ]
      .map(({ x, L, n, label }) => {
        const top = 40
        const water = top + L
        const amp = 14
        const f = (y: number) => amp * Math.sin((n * Math.PI * (water - y)) / (2 * L))
        return (
          line(x - 20, top, x - 20, 235, '', 2) +
          line(x + 20, top, x + 20, 235, '', 2) +
          `<rect x="${x - 19}" y="${water}" width="38" height="${235 - water}" class="fig-muted" fill="currentColor" opacity="0.35"/>` +
          poly(curvePoints(top, water, (y) => y, 120).split(' ').map((p) => {
            const yy = Number(p.split(',')[0])
            return `${r1(x + f(yy))},${r1(yy)}`
          }).join(' '), 'fig-accent', 2) +
          poly(curvePoints(top, water, (y) => y, 120).split(' ').map((p) => {
            const yy = Number(p.split(',')[0])
            return `${r1(x - f(yy))},${r1(yy)}`
          }).join(' '), 'fig-accent', 1.2, '4 3') +
          // tuning fork
          line(x - 6, 8, x - 6, 30, '', 2.5) + line(x + 6, 8, x + 6, 30, '', 2.5) + line(x - 6, 30, x + 6, 30, '', 2.5) + line(x, 30, x, 36, '', 2.5) +
          text(x, 248, label, { size: 10, cls: 'fig-accent-2' }) +
          dblArrow(x + 30, top, x + 30, water, 'fig-accent-2', 1.2)
        )
      })
      .join('') +
    text(90, 200, 'water', { size: 11 }) +
    '</svg>',
  alt: 'Two glass tubes standing in water with a vibrating tuning fork held above each open top. The water surface acts as a closed end. In the left tube the air column is short and holds one quarter wavelength: a node at the water and an antinode at the top. In the right tube the air column is three times as long and holds three quarters of a wavelength.',
  caption: 'Figure 5. A resonance tube: the air column resonates at $L = \\lambda/4$, $3\\lambda/4$, $5\\lambda/4$, …',
  size: 'md' as const,
}
