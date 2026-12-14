/**
 * Drawing kit for the AP Chemistry, AP Biology and AP Statistics lesson
 * figures (src/data/interactive-lessons/{chem,bio,stats}-figures.ts).
 *
 * Every helper returns an SVG fragment string that follows the rules in
 * src/lib/lesson-figure.ts: drawing tags only, `currentColor` strokes and
 * fills, and the renderer's theme classes for colour (fig-accent = blue,
 * fig-accent-2 = red, fig-muted = grey, fig-bg = the figure background).
 * No hard-coded colours, so every figure works in light and dark mode.
 *
 * Text: use Unicode for chemistry and math (H₂O, Na⁺, Δ, μ, σ, x̄, p̂, °),
 * never markup. `esc()` is applied to every label.
 */

export type Cls = '' | 'fig-accent' | 'fig-accent-2' | 'fig-muted'
export type Pt = [number, number]

export const r1 = (n: number) => Math.round(n * 10) / 10

export const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** A whole figure: `<svg viewBox="0 0 w h">…</svg>`. */
export const svg = (w: number, h: number, ...parts: string[]) =>
  `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">` + parts.join('') + '</svg>'

export const g = (cls: Cls | string, ...inner: string[]) => (cls ? `<g class="${cls}">${inner.join('')}</g>` : inner.join(''))

interface Stroke {
  cls?: Cls
  w?: number
  dash?: string
}
const strokeAttrs = (o: Stroke, defW = 1.5) =>
  ` stroke="currentColor" stroke-width="${o.w ?? defW}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}${o.cls ? ` class="${o.cls}"` : ''}`

export function line(x1: number, y1: number, x2: number, y2: number, o: Stroke = {}): string {
  return `<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}"${strokeAttrs(o)}/>`
}

const ptsStr = (pts: Pt[]) => pts.map(([x, y]) => `${r1(x)},${r1(y)}`).join(' ')

export function polyline(pts: Pt[], o: Stroke = {}): string {
  return `<polyline points="${ptsStr(pts)}" fill="none" stroke-linejoin="round"${strokeAttrs(o, 2.2)}/>`
}

interface Fill extends Stroke {
  /** 'none' (default) | 'solid' (currentColor) | 'bg' (figure background) | 'soft' (currentColor at low opacity) */
  fill?: 'none' | 'solid' | 'bg' | 'soft'
  opacity?: number
  noStroke?: boolean
}
function fillAttrs(o: Fill, defW = 1.5): string {
  const f = o.fill ?? 'none'
  let a = ''
  if (f === 'solid') a += ' fill="currentColor"'
  else if (f === 'soft') a += ` fill="currentColor" fill-opacity="${o.opacity ?? 0.18}"`
  else if (f === 'none') a += ' fill="none"'
  const cls = f === 'bg' ? ['fig-bg', o.cls].filter(Boolean).join(' ') : o.cls
  if (!o.noStroke) a += ` stroke="currentColor" stroke-width="${o.w ?? defW}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}`
  if (cls) a += ` class="${cls}"`
  return a
}

export function polygon(pts: Pt[], o: Fill = {}): string {
  return `<polygon points="${ptsStr(pts)}" stroke-linejoin="round"${fillAttrs(o)}/>`
}

export function rect(x: number, y: number, w: number, h: number, o: Fill & { rx?: number } = {}): string {
  return `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}"${o.rx ? ` rx="${o.rx}"` : ''}${fillAttrs(o)}/>`
}

export function circle(cx: number, cy: number, r: number, o: Fill = {}): string {
  return `<circle cx="${r1(cx)}" cy="${r1(cy)}" r="${r1(r)}"${fillAttrs(o)}/>`
}

export function ellipse(cx: number, cy: number, rx: number, ry: number, o: Fill = {}): string {
  return `<ellipse cx="${r1(cx)}" cy="${r1(cy)}" rx="${r1(rx)}" ry="${r1(ry)}"${fillAttrs(o)}/>`
}

export function path(d: string, o: Fill = {}): string {
  return `<path d="${d}" stroke-linejoin="round"${fillAttrs(o, 2)}/>`
}

export const dot = (x: number, y: number, r = 3.5, cls: Cls = '') => circle(x, y, r, { fill: 'solid', noStroke: true, cls })
export const openDot = (x: number, y: number, r = 4, cls: Cls = '') => circle(x, y, r, { fill: 'bg', w: 1.8, cls })

export interface TextOpts {
  size?: number
  anchor?: 'start' | 'middle' | 'end'
  cls?: Cls
  bold?: boolean
  italic?: boolean
  /** Rotate the label (degrees) about its anchor point. */
  rotate?: number
}
export function text(x: number, y: number, s: string, o: TextOpts = {}): string {
  const { size = 12, anchor = 'middle', cls = '', bold = false, italic = false, rotate } = o
  return (
    `<text x="${r1(x)}" y="${r1(y)}" font-size="${size}" fill="currentColor" text-anchor="${anchor}"` +
    (bold ? ' font-weight="bold"' : '') +
    (italic ? ' font-style="italic"' : '') +
    (cls ? ` class="${cls}"` : '') +
    (rotate ? ` transform="rotate(${rotate} ${r1(x)} ${r1(y)})"` : '') +
    `>${esc(s)}</text>`
  )
}

/** Several lines of text, one under another. */
export function lines(x: number, y: number, rows: string[], o: TextOpts & { gap?: number } = {}): string {
  const gap = o.gap ?? (o.size ?? 12) * 1.25
  return rows.map((r, i) => text(x, y + i * gap, r, o)).join('')
}

function head(x1: number, y1: number, x2: number, y2: number, size: number): string {
  const a = Math.atan2(y2 - y1, x2 - x1)
  const p1: Pt = [x2 - size * Math.cos(a - 0.42), y2 - size * Math.sin(a - 0.42)]
  const p2: Pt = [x2 - size * Math.cos(a + 0.42), y2 - size * Math.sin(a + 0.42)]
  return `<polygon points="${ptsStr([[x2, y2], p1, p2])}" fill="currentColor" stroke="none"/>`
}

export interface ArrowOpts extends Stroke {
  size?: number
  both?: boolean
}
/** Straight arrow with a filled head at (x2, y2) (and at (x1, y1) with `both`). */
export function arrow(x1: number, y1: number, x2: number, y2: number, o: ArrowOpts = {}): string {
  const size = o.size ?? 7
  const a = Math.atan2(y2 - y1, x2 - x1)
  const back = size * 0.8
  const ex = x2 - back * Math.cos(a)
  const ey = y2 - back * Math.sin(a)
  const sx = o.both ? x1 + back * Math.cos(a) : x1
  const sy = o.both ? y1 + back * Math.sin(a) : y1
  const inner = line(sx, sy, ex, ey, { w: o.w ?? 1.6, dash: o.dash }) + head(x1, y1, x2, y2, size) + (o.both ? head(x2, y2, x1, y1, size) : '')
  return o.cls ? `<g class="${o.cls}">${inner}</g>` : inner
}

/** Quadratic-curve arrow from P to Q bending through control point C. */
export function curvedArrow(P: Pt, C: Pt, Q: Pt, o: ArrowOpts = {}): string {
  const size = o.size ?? 7
  const inner =
    `<path d="M ${r1(P[0])} ${r1(P[1])} Q ${r1(C[0])} ${r1(C[1])} ${r1(Q[0])} ${r1(Q[1])}" fill="none" stroke="currentColor" stroke-width="${o.w ?? 1.6}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>` +
    head(C[0], C[1], Q[0], Q[1], size)
  return o.cls ? `<g class="${o.cls}">${inner}</g>` : inner
}

/** A labelled box (flow diagrams). Text rows are centred. */
export function box(cx: number, cy: number, w: number, h: number, rows: string[], o: { cls?: Cls; size?: number; bold?: boolean; rx?: number; fill?: Fill['fill']; dash?: string } = {}): string {
  const size = o.size ?? 12
  const gap = size * 1.2
  const top = cy - ((rows.length - 1) * gap) / 2 + size * 0.36
  const inner =
    rect(cx - w / 2, cy - h / 2, w, h, { rx: o.rx ?? 6, fill: o.fill ?? 'bg', w: 1.5, dash: o.dash }) +
    rows.map((r, i) => text(cx, top + i * gap, r, { size, bold: o.bold && i === 0 })).join('')
  return o.cls ? `<g class="${o.cls}">${inner}</g>` : inner
}

// ── Graph frames ─────────────────────────────────────────────────────

export interface Frame {
  L: number
  R: number
  T: number
  B: number
  sx: (x: number) => number
  sy: (y: number) => number
  xr: [number, number]
  yr: [number, number]
}

/** Map a data window onto a pixel box. */
export function frame(box: { L: number; R: number; T: number; B: number }, xr: [number, number], yr: [number, number]): Frame {
  return {
    ...box,
    xr,
    yr,
    sx: (x) => box.L + ((x - xr[0]) / (xr[1] - xr[0])) * (box.R - box.L),
    sy: (y) => box.B - ((y - yr[0]) / (yr[1] - yr[0])) * (box.B - box.T),
  }
}

export interface AxesOpts {
  xTicks?: number[]
  yTicks?: number[]
  xFmt?: (v: number) => string
  yFmt?: (v: number) => string
  xLabel?: string
  yLabel?: string
  /** Faint grid lines at the ticks. */
  grid?: boolean
  /** Draw the y axis (default true). */
  yAxis?: boolean
  /** Rotate the y label up the left side (default) or put it above the axis ('top'). */
  yLabelPos?: 'side' | 'top'
  size?: number
}

/** Axes at the frame's left and bottom edges, with ticks and labels. */
export function axes(f: Frame, o: AxesOpts = {}): string {
  const size = o.size ?? 10
  const xFmt = o.xFmt ?? ((v: number) => fmtNum(v))
  const yFmt = o.yFmt ?? ((v: number) => fmtNum(v))
  let s = ''
  if (o.grid) {
    for (const x of o.xTicks ?? []) s += line(f.sx(x), f.T, f.sx(x), f.B, { cls: 'fig-muted', w: 0.6 })
    for (const y of o.yTicks ?? []) s += line(f.L, f.sy(y), f.R, f.sy(y), { cls: 'fig-muted', w: 0.6 })
  }
  s += line(f.L, f.B, f.R, f.B, { w: 1.4 })
  if (o.yAxis !== false) s += line(f.L, f.T, f.L, f.B, { w: 1.4 })
  for (const x of o.xTicks ?? []) {
    s += line(f.sx(x), f.B, f.sx(x), f.B + 4, { w: 1 })
    s += text(f.sx(x), f.B + 6 + size, xFmt(x), { size })
  }
  if (o.yAxis !== false)
    for (const y of o.yTicks ?? []) {
      s += line(f.L - 4, f.sy(y), f.L, f.sy(y), { w: 1 })
      s += text(f.L - 7, f.sy(y) + size * 0.35, yFmt(y), { size, anchor: 'end' })
    }
  if (o.xLabel) s += text((f.L + f.R) / 2, f.B + 2 * size + 14, o.xLabel, { size: size + 1 })
  if (o.yLabel) {
    if (o.yLabelPos === 'top') s += text(f.L, f.T - 8, o.yLabel, { size: size + 1, anchor: 'start' })
    else s += text(f.L - 2 * size - 22, (f.T + f.B) / 2, o.yLabel, { size: size + 1, rotate: -90 })
  }
  return s
}

/** Points of y = fn(x) over [a, b] in frame coordinates, clipped to the frame's y-range. */
export function fnPts(f: Frame, fn: (x: number) => number, a = f.xr[0], b = f.xr[1], steps = 160): Pt[] {
  const pts: Pt[] = []
  for (let i = 0; i <= steps; i++) {
    const x = a + ((b - a) * i) / steps
    const y = Math.min(Math.max(fn(x), f.yr[0]), f.yr[1])
    pts.push([f.sx(x), f.sy(y)])
  }
  return pts
}

/** A curve y = fn(x). */
export const curve = (f: Frame, fn: (x: number) => number, o: Stroke & { a?: number; b?: number; steps?: number } = {}) =>
  polyline(fnPts(f, fn, o.a, o.b, o.steps), { cls: o.cls, w: o.w ?? 2.4, dash: o.dash })

/** Shaded region between y = fn(x) and y = base over [a, b]. */
export function shadeUnder(f: Frame, fn: (x: number) => number, a: number, b: number, o: { cls?: Cls; opacity?: number; base?: number } = {}): string {
  const base = o.base ?? Math.max(0, f.yr[0])
  const top = fnPts(f, fn, a, b, 120)
  const pts: Pt[] = [[f.sx(a), f.sy(base)], ...top, [f.sx(b), f.sy(base)]]
  return polygon(pts, { fill: 'soft', opacity: o.opacity ?? 0.25, noStroke: true, cls: o.cls ?? 'fig-accent' })
}

export function fmtNum(v: number): string {
  if (Number.isInteger(v)) return v < 0 ? `−${Math.abs(v)}` : String(v)
  const s = String(Math.round(v * 1000) / 1000)
  return s.startsWith('-') ? `−${s.slice(1)}` : s
}

/** Evenly spaced ticks from a to b by step (inclusive, float-safe). */
export function ticks(a: number, b: number, step: number): number[] {
  const out: number[] = []
  const n = Math.round((b - a) / step)
  for (let i = 0; i <= n; i++) out.push(Math.round((a + i * step) * 1e6) / 1e6)
  return out
}

/** Vertical dashed guide from the x axis up to a point, with an optional label under the axis. */
export function vGuide(f: Frame, x: number, y: number, o: { cls?: Cls; label?: string; size?: number } = {}): string {
  return line(f.sx(x), f.B, f.sx(x), f.sy(y), { cls: o.cls || 'fig-muted', w: 1.2, dash: '4 3' }) +
    (o.label ? text(f.sx(x), f.B + 2 * (o.size ?? 10) + 8, o.label, { size: o.size ?? 10, cls: o.cls }) : '')
}

/** Horizontal dashed guide from the y axis across to a point. */
export function hGuide(f: Frame, x: number, y: number, o: { cls?: Cls; label?: string; size?: number } = {}): string {
  return line(f.L, f.sy(y), f.sx(x), f.sy(y), { cls: o.cls || 'fig-muted', w: 1.2, dash: '4 3' }) +
    (o.label ? text(f.L + 4, f.sy(y) - 4, o.label, { size: o.size ?? 10, anchor: 'start', cls: o.cls }) : '')
}

// ── Statistics ───────────────────────────────────────────────────────

/** Standard normal density. */
export const phi = (z: number) => Math.exp(-0.5 * z * z) / Math.sqrt(2 * Math.PI)
/** Normal density with mean mu and sd sigma. */
export const normalPdf = (x: number, mu = 0, sigma = 1) => phi((x - mu) / sigma) / sigma

/** Standard normal CDF (Abramowitz and Stegun 7.1.26 erf, error < 1.5e-7). */
export function normalCdf(z: number): number {
  const t = 1 / (1 + 0.3275911 * (Math.abs(z) / Math.SQRT2))
  const y = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-(z * z) / 2)
  return z >= 0 ? 0.5 * (1 + y) : 0.5 * (1 - y)
}

function lnGamma(x: number): number {
  const c = [76.18009172947146, -86.50532032941677, 24.01409824083091, -1.231739572450155, 0.1208650973866179e-2, -0.5395239384953e-5]
  let y = x
  const t = x + 5.5 - (x + 0.5) * Math.log(x + 5.5)
  let s = 1.000000000190015
  for (const ci of c) s += ci / ++y
  return -t + Math.log((2.5066282746310005 * s) / x)
}

/** Student's t density with df degrees of freedom. */
export function tPdf(t: number, df: number): number {
  return Math.exp(lnGamma((df + 1) / 2) - lnGamma(df / 2) - 0.5 * Math.log(df * Math.PI) - ((df + 1) / 2) * Math.log(1 + (t * t) / df))
}

/** Chi-square density with k degrees of freedom. */
export function chiSqPdf(x: number, k: number): number {
  if (x <= 0) return 0
  return Math.exp((k / 2 - 1) * Math.log(x) - x / 2 - (k / 2) * Math.log(2) - lnGamma(k / 2))
}

/** Binomial probability P(X = k). */
export function binomPmf(n: number, p: number, k: number): number {
  let c = 1
  for (let i = 1; i <= k; i++) c = (c * (n - k + i)) / i
  return c * p ** k * (1 - p) ** (n - k)
}

/** Five-number summary with the 1.5×IQR fences (quartiles as medians of halves, the AP convention). */
export function fiveNum(data: number[]) {
  const s = [...data].sort((a, b) => a - b)
  const med = (a: number[]) => (a.length % 2 ? a[(a.length - 1) / 2] : (a[a.length / 2 - 1] + a[a.length / 2]) / 2)
  const n = s.length
  const lower = s.slice(0, Math.floor(n / 2))
  const upper = s.slice(Math.ceil(n / 2))
  const q1 = med(lower)
  const q3 = med(upper)
  const iqr = q3 - q1
  const lo = q1 - 1.5 * iqr
  const hi = q3 + 1.5 * iqr
  const inside = s.filter((v) => v >= lo && v <= hi)
  return { min: s[0], q1, median: med(s), q3, max: s[n - 1], iqr, lo, hi, whiskerLo: inside[0], whiskerHi: inside[inside.length - 1], outliers: s.filter((v) => v < lo || v > hi) }
}

/** Horizontal boxplot of `data` at pixel height y (box height h), with outliers as open dots. */
export function boxplot(f: Frame, data: number[], y: number, h = 26, cls: Cls = 'fig-accent'): string {
  const b = fiveNum(data)
  const X = f.sx
  return g(
    cls,
    line(X(b.whiskerLo), y, X(b.q1), y, { w: 1.6 }),
    line(X(b.q3), y, X(b.whiskerHi), y, { w: 1.6 }),
    line(X(b.whiskerLo), y - h / 4, X(b.whiskerLo), y + h / 4, { w: 1.6 }),
    line(X(b.whiskerHi), y - h / 4, X(b.whiskerHi), y + h / 4, { w: 1.6 }),
    rect(X(b.q1), y - h / 2, X(b.q3) - X(b.q1), h, { fill: 'soft', opacity: 0.15, w: 1.8 }),
    line(X(b.median), y - h / 2, X(b.median), y + h / 2, { w: 2.6 }),
    ...b.outliers.map((v) => openDot(X(v), y, 3.5)),
  )
}

/** Dotplot: stacked dots for each value (values must sit on the grid `unit`). */
export function dotplot(f: Frame, data: number[], o: { r?: number; gap?: number; cls?: Cls } = {}): string {
  const r = o.r ?? 4
  const gap = o.gap ?? 2 * r + 1.5
  const counts = new Map<number, number>()
  let s = ''
  for (const v of [...data].sort((a, b) => a - b)) {
    const k = counts.get(v) ?? 0
    counts.set(v, k + 1)
    s += circle(f.sx(v), f.B - r - 2 - k * gap, r, { fill: 'solid', noStroke: true })
  }
  return g(o.cls ?? 'fig-accent', s)
}

/** Histogram bars from bin edges and counts (frame y = count). */
export function histogram(f: Frame, edges: number[], counts: number[], cls: Cls = 'fig-accent'): string {
  let s = ''
  counts.forEach((c, i) => {
    if (c <= 0) return
    s += rect(f.sx(edges[i]), f.sy(c), f.sx(edges[i + 1]) - f.sx(edges[i]), f.sy(0) - f.sy(c), { fill: 'soft', opacity: 0.3, w: 1.3 })
  })
  return g(cls, s)
}

/** Histogram counts of data in the given bins: [edges[i], edges[i+1]). */
export function binCounts(data: number[], edges: number[]): number[] {
  const c = new Array(edges.length - 1).fill(0)
  for (const v of data) {
    for (let i = 0; i < edges.length - 1; i++) {
      const last = i === edges.length - 2
      if (v >= edges[i] && (v < edges[i + 1] || (last && v <= edges[i + 1]))) {
        c[i]++
        break
      }
    }
  }
  return c
}

/** Deterministic pseudo-random numbers (mulberry32) so seeded scatter data never changes between builds. */
export function rng(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Standard normal draws from a seeded generator (Box–Muller). */
export function gauss(rand: () => number): number {
  const u = Math.max(rand(), 1e-12)
  const v = rand()
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v)
}

/** Least-squares line through points: { a (intercept), b (slope), r }. */
export function lsrl(pts: Pt[]) {
  const n = pts.length
  const mx = pts.reduce((s, p) => s + p[0], 0) / n
  const my = pts.reduce((s, p) => s + p[1], 0) / n
  let sxy = 0
  let sxx = 0
  let syy = 0
  for (const [x, y] of pts) {
    sxy += (x - mx) * (y - my)
    sxx += (x - mx) ** 2
    syy += (y - my) ** 2
  }
  const b = sxy / sxx
  return { a: my - b * mx, b, r: sxy / Math.sqrt(sxx * syy), mx, my }
}
