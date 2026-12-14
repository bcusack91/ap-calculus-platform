/**
 * Drawing kit for the AP Physics 1 and AP Physics C lesson figures
 * (src/data/interactive-lessons/physics1-figures.ts, physicsc-mech-figures.ts,
 * physicsc-em-figures.ts). Original drawings generated from geometry, so
 * arrows, graphs and field lines are exact rather than traced.
 *
 * Output follows src/lib/lesson-figure.ts: one <svg> with a viewBox, drawing
 * tags only (no style/href), currentColor strokes and fills, fig-* classes for
 * the theme colours (fig-accent = blue, fig-accent-2 = red, fig-muted = grey,
 * fig-bg = the figure background, for hollow shapes that must hide lines).
 *
 * Coordinates are SVG pixels (y down) unless a helper says "math angle", which
 * is degrees counter-clockwise from +x with y UP (so 90 = straight up).
 */

export type Pt = [number, number]
export type Cls = '' | 'fig-accent' | 'fig-accent-2' | 'fig-muted'

export const r1 = (n: number) => Math.round(n * 10) / 10
const rad = (deg: number) => (deg * Math.PI) / 180

export const svgOpen = (w: number, h: number) =>
  `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">`

/** A whole figure: `svg(360, 200, part1, part2, …)`. */
export const svg = (w: number, h: number, ...parts: string[]) => svgOpen(w, h) + parts.join('') + '</svg>'

export const group = (cls: Cls | string, inner: string) => (cls ? `<g class="${cls}">${inner}</g>` : inner)

/** Unit vector for a math angle, in SVG coordinates (y down). */
export const dirOf = (deg: number): Pt => [Math.cos(rad(deg)), -Math.sin(rad(deg))]

interface StrokeOpts {
  cls?: Cls | string
  w?: number
  dash?: string
}

const strokeAttrs = (o: StrokeOpts, defW = 1.5) =>
  ` stroke="currentColor" stroke-width="${o.w ?? defW}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}`

export function line(x1: number, y1: number, x2: number, y2: number, o: StrokeOpts = {}): string {
  return group(o.cls ?? '', `<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}"${strokeAttrs(o)}/>`)
}

const ptsAttr = (pts: Pt[]) => pts.map(([x, y]) => `${r1(x)},${r1(y)}`).join(' ')

export function polyline(pts: Pt[], o: StrokeOpts = {}): string {
  return group(o.cls ?? '', `<polyline points="${ptsAttr(pts)}" fill="none"${strokeAttrs(o, 2)}/>`)
}

interface FillOpts extends StrokeOpts {
  /** 'none' (outline), 'solid' (currentColor), 'bg' (figure background: hides what is behind), 'tint' (light wash). */
  fill?: 'none' | 'solid' | 'bg' | 'tint'
  /** Draw no outline. */
  noStroke?: boolean
  opacity?: number
}

function fillAttrs(o: FillOpts): { cls: string; attrs: string } {
  const f = o.fill ?? 'none'
  const stroke = o.noStroke ? ' stroke="none"' : strokeAttrs(o)
  if (f === 'bg') return { cls: 'fig-bg', attrs: stroke }
  if (f === 'solid') return { cls: '', attrs: ` fill="currentColor"${stroke}` }
  if (f === 'tint') return { cls: '', attrs: ` fill="currentColor" fill-opacity="${o.opacity ?? 0.15}"${stroke}` }
  return { cls: '', attrs: ` fill="none"${stroke}` }
}

export function polygon(pts: Pt[], o: FillOpts = {}): string {
  const { cls, attrs } = fillAttrs(o)
  return group(o.cls ?? '', `<polygon${cls ? ` class="${cls}"` : ''} points="${ptsAttr(pts)}"${attrs}/>`)
}

export function rect(x: number, y: number, w: number, h: number, o: FillOpts = {}): string {
  const { cls, attrs } = fillAttrs(o)
  return group(o.cls ?? '', `<rect${cls ? ` class="${cls}"` : ''} x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}"${attrs}/>`)
}

export function circle(cx: number, cy: number, r: number, o: FillOpts = {}): string {
  const { cls, attrs } = fillAttrs(o)
  return group(o.cls ?? '', `<circle${cls ? ` class="${cls}"` : ''} cx="${r1(cx)}" cy="${r1(cy)}" r="${r1(r)}"${attrs}/>`)
}

export function ellipse(cx: number, cy: number, rx: number, ry: number, o: FillOpts = {}): string {
  const { cls, attrs } = fillAttrs(o)
  return group(o.cls ?? '', `<ellipse${cls ? ` class="${cls}"` : ''} cx="${r1(cx)}" cy="${r1(cy)}" rx="${r1(rx)}" ry="${r1(ry)}"${attrs}/>`)
}

export function path(d: string, o: FillOpts = {}): string {
  const { cls, attrs } = fillAttrs(o)
  return group(o.cls ?? '', `<path${cls ? ` class="${cls}"` : ''} d="${d}"${attrs}/>`)
}

export const dot = (x: number, y: number, r = 3.5, cls: Cls = '') => circle(x, y, r, { fill: 'solid', noStroke: true, cls })
export const openDot = (x: number, y: number, r = 4, cls: Cls = '') => circle(x, y, r, { fill: 'bg', w: 1.8, cls })

// ── Text ────────────────────────────────────────────────────────────────

export interface TextOpts {
  size?: number
  anchor?: 'start' | 'middle' | 'end'
  cls?: Cls | string
  italic?: boolean
  bold?: boolean
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/**
 * Text with simple sub/superscripts: `F_N`, `v_{0x}`, `m_1g`, `r^2`, `x_{max}`.
 * A subscript applies to the next character or a {braced} group.
 */
export function text(x: number, y: number, s: string, o: TextOpts = {}): string {
  const size = o.size ?? 13
  const small = r1(size * 0.72)
  const parts: string[] = []
  let shift = 0 // current baseline offset
  const re = /([_^])(\{[^}]*\}|.)/g
  let last = 0
  let m: RegExpExecArray | null
  const pushPlain = (t: string) => {
    if (!t) return
    if (shift !== 0) {
      // Renderers drop a leading space inside a tspan, so turn it into a dx gap.
      const gap = t.startsWith(' ') ? ` dx="${r1(size * 0.28)}"` : ''
      parts.push(`<tspan dy="${r1(-shift)}"${gap}>${esc(gap ? t.slice(1) : t)}</tspan>`)
      shift = 0
    } else parts.push(esc(t))
  }
  while ((m = re.exec(s))) {
    pushPlain(s.slice(last, m.index))
    const body = m[2].startsWith('{') ? m[2].slice(1, -1) : m[2]
    const target = m[1] === '_' ? size * 0.3 : -size * 0.42
    parts.push(`<tspan font-size="${small}" dy="${r1(target - shift)}">${esc(body)}</tspan>`)
    shift = target
    last = m.index + m[0].length
  }
  pushPlain(s.slice(last))
  if (shift !== 0) parts.push(`<tspan dy="${r1(-shift)}"> </tspan>`)
  const attrs =
    ` font-size="${size}" fill="currentColor" text-anchor="${o.anchor ?? 'middle'}"` +
    (o.italic ? ' font-style="italic"' : '') +
    (o.bold ? ' font-weight="bold"' : '')
  return group(o.cls ?? '', `<text x="${r1(x)}" y="${r1(y)}"${attrs}>${parts.join('')}</text>`)
}

/** Several lines of text, `gap` px apart. */
export function lines(x: number, y: number, rows: string[], o: TextOpts & { gap?: number } = {}): string {
  const gap = o.gap ?? (o.size ?? 13) * 1.3
  return rows.map((row, i) => text(x, y + i * gap, row, o)).join('')
}

// ── Arrows and vectors ──────────────────────────────────────────────────

function headPts(x1: number, y1: number, x2: number, y2: number, size: number): Pt[] {
  const a = Math.atan2(y2 - y1, x2 - x1)
  return [
    [x2, y2],
    [x2 - size * Math.cos(a - 0.38), y2 - size * Math.sin(a - 0.38)],
    [x2 - size * Math.cos(a + 0.38), y2 - size * Math.sin(a + 0.38)],
  ]
}

export interface ArrowOpts extends StrokeOpts {
  head?: number
  /** Arrowheads on both ends. */
  both?: boolean
}

export function arrow(x1: number, y1: number, x2: number, y2: number, o: ArrowOpts = {}): string {
  const head = o.head ?? 9
  const w = o.w ?? 2
  const len = Math.hypot(x2 - x1, y2 - y1)
  if (len < 1e-6) return ''
  const ux = (x2 - x1) / len
  const uy = (y2 - y1) / len
  const back = Math.min(head * 0.8, len)
  const sx = o.both ? x1 + ux * back : x1
  const sy = o.both ? y1 + uy * back : y1
  let inner =
    `<line x1="${r1(sx)}" y1="${r1(sy)}" x2="${r1(x2 - ux * back)}" y2="${r1(y2 - uy * back)}" stroke="currentColor" stroke-width="${w}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>` +
    `<polygon points="${ptsAttr(headPts(x1, y1, x2, y2, head))}" fill="currentColor"/>`
  if (o.both) inner += `<polygon points="${ptsAttr(headPts(x2, y2, x1, y1, head))}" fill="currentColor"/>`
  return group(o.cls ?? '', inner)
}

/** A small arrowhead in the middle of a segment (for field lines and currents). */
export function midHead(x1: number, y1: number, x2: number, y2: number, size = 7, cls: Cls = ''): string {
  const mx = (x1 + x2) / 2
  const my = (y1 + y2) / 2
  const len = Math.hypot(x2 - x1, y2 - y1) || 1
  const tx = mx + ((x2 - x1) / len) * size * 0.5
  const ty = my + ((y2 - y1) / len) * size * 0.5
  return group(cls, `<polygon points="${ptsAttr(headPts(mx - (x2 - x1) / len, my - (y2 - y1) / len, tx, ty, size))}" fill="currentColor"/>`)
}

export interface VecOpts extends ArrowOpts {
  label?: string
  /** Label offset from the tip (px); defaults to 13 px beyond the tip. */
  lx?: number
  ly?: number
  /** Distance of the label beyond the tip along the arrow. */
  pad?: number
  size?: number
  italic?: boolean
}

/** Arrow from `from` with math angle `deg` and length `len`, optional label beyond the tip. */
export function vec(from: Pt, deg: number, len: number, o: VecOpts = {}): string {
  const [ux, uy] = dirOf(deg)
  const tip: Pt = [from[0] + ux * len, from[1] + uy * len]
  let s = arrow(from[0], from[1], tip[0], tip[1], o)
  if (o.label) {
    // Anchor the label so it grows away from the arrow: start when the arrow
    // points right, end when it points left, centred when it is near vertical.
    const anchor = o.lx !== undefined ? 'middle' : ux > 0.35 ? 'start' : ux < -0.35 ? 'end' : 'middle'
    const pad = o.pad ?? (anchor === 'middle' ? 12 : 7)
    const lx = o.lx ?? tip[0] + ux * pad
    const ly = o.ly ?? tip[1] + uy * pad + 4.5 + (uy > 0.35 ? 6 : uy < -0.35 ? -2 : 0)
    s += text(lx, ly, o.label, { size: o.size ?? 13, cls: o.cls, italic: o.italic ?? true, anchor })
  }
  return s
}

/** Tip of a vector from `from` at math angle `deg`, length `len`. */
export function tipOf(from: Pt, deg: number, len: number): Pt {
  const [ux, uy] = dirOf(deg)
  return [from[0] + ux * len, from[1] + uy * len]
}

export interface Force {
  /** Math angle in degrees (0 = right, 90 = up). */
  ang: number
  len: number
  label: string
  cls?: Cls
  lx?: number
  ly?: number
  pad?: number
  dash?: string
}

/** A dot free-body diagram (AP style): every force drawn from the dot. */
export function fbd(cx: number, cy: number, forces: Force[], o: { box?: number; dotR?: number } = {}): string {
  let s = ''
  for (const f of forces) {
    s += vec([cx, cy], f.ang, f.len, { label: f.label, cls: f.cls, lx: f.lx, ly: f.ly, pad: f.pad, dash: f.dash })
  }
  if (o.box) s += rect(cx - o.box / 2, cy - o.box / 2, o.box, o.box, { fill: 'bg', w: 1.6 })
  s += dot(cx, cy, o.dotR ?? 4.5)
  return s
}

/** Angle arc at (cx, cy) between math angles a1 and a2 (degrees), with optional label at the middle. */
export function angleArc(cx: number, cy: number, r: number, a1: number, a2: number, label = '', o: { cls?: Cls; lr?: number; size?: number } = {}): string {
  const [x1, y1] = tipOf([cx, cy], a1, r)
  const [x2, y2] = tipOf([cx, cy], a2, r)
  const sweep = a2 > a1 ? 0 : 1
  const large = Math.abs(a2 - a1) > 180 ? 1 : 0
  let s = path(`M${r1(x1)},${r1(y1)} A${r},${r} 0 ${large} ${sweep} ${r1(x2)},${r1(y2)}`, { w: 1.2, cls: o.cls })
  if (label) {
    const [lx, ly] = tipOf([cx, cy], (a1 + a2) / 2, o.lr ?? r + 10)
    s += text(lx, ly + 4.5, label, { size: o.size ?? 12, italic: true, cls: o.cls })
  }
  return s
}

/** Right-angle mark at corner (cx, cy) between unit directions d1 and d2 (SVG coords). */
export function rightAngle(cx: number, cy: number, d1: Pt, d2: Pt, s = 8, cls: Cls = ''): string {
  const a: Pt = [cx + d1[0] * s, cy + d1[1] * s]
  const b: Pt = [cx + d1[0] * s + d2[0] * s, cy + d1[1] * s + d2[1] * s]
  const c: Pt = [cx + d2[0] * s, cy + d2[1] * s]
  return polyline([a, b, c], { w: 1, cls })
}

// ── Scenery ─────────────────────────────────────────────────────────────

/** Ground (or ceiling) line with hatching on the far side. */
export function ground(x1: number, x2: number, y: number, o: { below?: boolean; cls?: Cls } = {}): string {
  const below = o.below ?? true
  let s = line(x1, y, x2, y, { w: 1.8, cls: o.cls })
  let h = ''
  for (let x = x1 + 4; x < x2; x += 9) h += `<line x1="${r1(x)}" y1="${r1(y)}" x2="${r1(x - 6)}" y2="${r1(below ? y + 7 : y - 7)}" stroke="currentColor" stroke-width="1"/>`
  s += group('fig-muted', h)
  return s
}

/** Vertical wall with hatching to the left (side = -1) or right (side = 1). */
export function wall(x: number, y1: number, y2: number, side: 1 | -1 = -1): string {
  let h = ''
  for (let y = y1 + 4; y < y2; y += 9) h += `<line x1="${x}" y1="${r1(y)}" x2="${x + side * 7}" y2="${r1(y - 6)}" stroke="currentColor" stroke-width="1"/>`
  return line(x, y1, x, y2, { w: 1.8 }) + group('fig-muted', h)
}

/** A rectangle rotated by math angle `deg` about its centre; filled with the background. */
export function block(cx: number, cy: number, w: number, h: number, deg = 0, o: { label?: string; cls?: Cls; size?: number } = {}): string {
  const [ux, uy] = dirOf(deg) // along width
  const [nx, ny] = dirOf(deg + 90) // along height (up)
  const hw = w / 2
  const hh = h / 2
  const pts: Pt[] = [
    [cx - ux * hw - nx * hh, cy - uy * hw - ny * hh],
    [cx + ux * hw - nx * hh, cy + uy * hw - ny * hh],
    [cx + ux * hw + nx * hh, cy + uy * hw + ny * hh],
    [cx - ux * hw + nx * hh, cy - uy * hw + ny * hh],
  ]
  let s = polygon(pts, { fill: 'bg', w: 1.8, cls: o.cls })
  if (o.label) s += text(cx, cy + 4.5, o.label, { size: o.size ?? 13, italic: true, cls: o.cls })
  return s
}

export interface Incline {
  svg: string
  /** Point on the slope surface at distance s from the bottom (angle) vertex. */
  at: (s: number) => Pt
  /** Centre of a block of height h resting on the slope at distance s. */
  blockAt: (s: number, h: number) => Pt
  /** Math angle pointing up the slope. */
  upDeg: number
  top: Pt
  bottom: Pt
}

/**
 * Right-triangle ramp. The angle θ is at the bottom vertex (x0, y0); the ramp
 * rises to the right (or to the left with `rightHigh: false`).
 */
export function incline(x0: number, y0: number, base: number, deg: number, o: { rightHigh?: boolean; label?: string; arcR?: number } = {}): Incline {
  const rightHigh = o.rightHigh ?? true
  const sgn = rightHigh ? 1 : -1
  const height = base * Math.tan(rad(deg))
  const A: Pt = [x0, y0]
  const B: Pt = [x0 + sgn * base, y0]
  const C: Pt = [x0 + sgn * base, y0 - height]
  const upDeg = rightHigh ? deg : 180 - deg
  const [ux, uy] = dirOf(upDeg)
  const [nx, ny] = dirOf(upDeg + sgn * 90)
  let s = polygon([A, B, C], { fill: 'tint', opacity: 0.08, w: 1.8 })
  const arcR = o.arcR ?? 34
  s += rightHigh ? angleArc(x0, y0, arcR, 0, deg, o.label ?? 'θ', { lr: arcR + 11 }) : angleArc(x0, y0, arcR, 180 - deg, 180, o.label ?? 'θ', { lr: arcR + 11 })
  return {
    svg: s,
    at: (d) => [x0 + ux * d, y0 + uy * d],
    blockAt: (d, h) => [x0 + ux * d + nx * (h / 2), y0 + uy * d + ny * (h / 2)],
    upDeg,
    top: C,
    bottom: A,
  }
}

/** Pulley wheel with axle; optional bracket line up to (cx, bracketY). */
export function pulley(cx: number, cy: number, r: number, bracketTo?: Pt): string {
  let s = ''
  if (bracketTo) s += line(cx, cy, bracketTo[0], bracketTo[1], { w: 2 })
  s += circle(cx, cy, r, { fill: 'bg', w: 1.8 }) + dot(cx, cy, 2.5)
  return s
}

/** Zig-zag spring from (x1, y1) to (x2, y2). */
export function spring(x1: number, y1: number, x2: number, y2: number, coils = 7, amp = 7, cls: Cls = ''): string {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len
  const uy = (y2 - y1) / len
  const nx = -uy
  const ny = ux
  const lead = Math.min(10, len * 0.12)
  const pts: Pt[] = [[x1, y1], [x1 + ux * lead, y1 + uy * lead]]
  const n = coils * 2
  const step = (len - 2 * lead) / n
  for (let i = 0; i < n; i++) {
    const d = lead + step * (i + 0.5)
    const side = i % 2 === 0 ? 1 : -1
    pts.push([x1 + ux * d + nx * amp * side, y1 + uy * d + ny * amp * side])
  }
  pts.push([x2 - ux * lead, y2 - uy * lead], [x2, y2])
  return polyline(pts, { w: 1.6, cls })
}

// ── Graphs ──────────────────────────────────────────────────────────────

export interface PlotOpts {
  /** Plot box in SVG px. */
  x: number
  y: number
  w: number
  h: number
  xr: [number, number]
  yr: [number, number]
  xLabel?: string
  yLabel?: string
  xTicks?: number[]
  yTicks?: number[]
  xTickFmt?: (v: number) => string
  yTickFmt?: (v: number) => string
  grid?: boolean
  /** Hide tick numbers (shape-only sketch graphs). */
  noNumbers?: boolean
  /** Put x tick numbers above the axis (when the graph dips below it). */
  xNumbersAbove?: boolean
  size?: number
}

export interface Plot {
  svg: string
  X: (v: number) => number
  Y: (v: number) => number
  /** Sampled curve y = f(x) on [a, b]. */
  curve: (f: (x: number) => number, a: number, b: number, o?: StrokeOpts & { n?: number }) => string
  /** Straight segments through data points. */
  seg: (pts: Pt[], o?: StrokeOpts) => string
  /** Shaded area between y = f(x) and the x axis on [a, b]. */
  area: (f: (x: number) => number, a: number, b: number, o?: { cls?: Cls; opacity?: number; n?: number }) => string
  /** Point marker at data coordinates. */
  pt: (x: number, y: number, o?: { open?: boolean; cls?: Cls; r?: number }) => string
  /** Text at data coordinates (offset in px). */
  label: (x: number, y: number, s: string, o?: TextOpts & { dx?: number; dy?: number }) => string
  /** Dashed guide from a data point to both axes. */
  guide: (x: number, y: number, o?: { toX?: boolean; toY?: boolean }) => string
}

/** Axes with ticks; the x axis sits at y = 0 when 0 is in range, else at the bottom. */
export function plot(o: PlotOpts): Plot {
  const { x, y, w, h, xr, yr } = o
  const fs = o.size ?? 11
  const X = (v: number) => x + ((v - xr[0]) / (xr[1] - xr[0])) * w
  const Y = (v: number) => y + h - ((v - yr[0]) / (yr[1] - yr[0])) * h
  const axisY = yr[0] <= 0 && yr[1] >= 0 ? Y(0) : y + h
  const axisX = xr[0] <= 0 && xr[1] >= 0 ? X(0) : x
  let s = ''
  if (o.grid) {
    let g = ''
    for (const t of o.xTicks ?? []) g += `<line x1="${r1(X(t))}" y1="${y}" x2="${r1(X(t))}" y2="${y + h}" stroke="currentColor" stroke-width="0.6"/>`
    for (const t of o.yTicks ?? []) g += `<line x1="${x}" y1="${r1(Y(t))}" x2="${x + w}" y2="${r1(Y(t))}" stroke="currentColor" stroke-width="0.6"/>`
    s += group('fig-muted', g)
  }
  s += arrow(x, axisY, x + w + 12, axisY, { w: 1.4, head: 7 })
  s += arrow(axisX, y + h + (axisY < y + h ? 0 : 0), axisX, y - 12, { w: 1.4, head: 7 })
  if (yr[0] < 0) s += line(axisX, y + h, axisX, axisY, { w: 1.4 })
  const xf = o.xTickFmt ?? ((v: number) => String(v))
  const yf = o.yTickFmt ?? ((v: number) => String(v))
  for (const t of o.xTicks ?? []) {
    s += line(X(t), axisY - 3, X(t), axisY + 3, { w: 1 })
    if (!o.noNumbers && t !== 0) s += text(X(t), o.xNumbersAbove ? axisY - 6 : axisY + fs + 4, xf(t), { size: fs })
  }
  for (const t of o.yTicks ?? []) {
    s += line(axisX - 3, Y(t), axisX + 3, Y(t), { w: 1 })
    if (!o.noNumbers && t !== 0) s += text(axisX - 6, Y(t) + 4, yf(t), { size: fs, anchor: 'end' })
  }
  if (!o.noNumbers && (o.xTicks?.includes(0) || o.yTicks?.includes(0)) && xr[0] === 0) s += text(axisX - 6, axisY + fs + 4, '0', { size: fs, anchor: 'end' })
  if (o.xLabel) s += text(x + w + 17, axisY + 4.5, o.xLabel, { size: fs + 1, anchor: 'start' })
  if (o.yLabel) s += text(axisX + 6, y - 6, o.yLabel, { size: fs + 1, anchor: 'start' })
  const curve: Plot['curve'] = (f, a, b, co = {}) => {
    const n = co.n ?? 160
    const pts: Pt[] = []
    for (let i = 0; i <= n; i++) {
      const xv = a + ((b - a) * i) / n
      pts.push([X(xv), Y(f(xv))])
    }
    return polyline(pts, { w: co.w ?? 2.4, cls: co.cls ?? 'fig-accent', dash: co.dash })
  }
  const seg: Plot['seg'] = (pts, so = {}) => polyline(pts.map(([a, b]) => [X(a), Y(b)] as Pt), { w: so.w ?? 2.4, cls: so.cls ?? 'fig-accent', dash: so.dash })
  const area: Plot['area'] = (f, a, b, ao = {}) => {
    const n = ao.n ?? 80
    const pts: Pt[] = [[X(a), Y(0)]]
    for (let i = 0; i <= n; i++) {
      const xv = a + ((b - a) * i) / n
      pts.push([X(xv), Y(f(xv))])
    }
    pts.push([X(b), Y(0)])
    return polygon(pts, { fill: 'tint', opacity: ao.opacity ?? 0.2, noStroke: true, cls: ao.cls ?? 'fig-accent' })
  }
  const pt: Plot['pt'] = (px, py, po = {}) => (po.open ? openDot(X(px), Y(py), po.r ?? 4, po.cls) : dot(X(px), Y(py), po.r ?? 4, po.cls))
  const label: Plot['label'] = (px, py, str, lo = {}) => text(X(px) + (lo.dx ?? 0), Y(py) + (lo.dy ?? 0), str, { size: lo.size ?? fs, ...lo })
  const guide: Plot['guide'] = (px, py, go = {}) =>
    (go.toX === false ? '' : line(X(px), Y(py), X(px), axisY, { w: 1, dash: '3 3', cls: 'fig-muted' })) +
    (go.toY === false ? '' : line(X(px), Y(py), axisX, Y(py), { w: 1, dash: '3 3', cls: 'fig-muted' }))
  return { svg: s, X, Y, curve, seg, area, pt, label, guide }
}

// ── Energy bar charts (LOL diagrams) ────────────────────────────────────

export interface Bars {
  title: string
  bars: { label: string; value: number }[]
}

/**
 * One energy bar chart: baseline at `y`, bars of `unit` px per energy unit.
 * Values may be negative (drawn below the line). Each bar is labelled under the axis.
 */
export function barChart(x: number, y: number, chart: Bars, o: { unit?: number; barW?: number; gap?: number; maxUnits?: number; showValues?: boolean } = {}): string {
  const unit = o.unit ?? 16
  const bw = o.barW ?? 26
  const gap = o.gap ?? 14
  const width = chart.bars.length * (bw + gap) + gap
  const maxU = o.maxUnits ?? 6
  let s = chart.title ? text(x + width / 2, y - maxU * unit - 10, chart.title, { size: 12, bold: true }) : ''
  // unit grid
  let g = ''
  for (let k = 1; k <= maxU; k++) g += `<line x1="${x}" y1="${r1(y - k * unit)}" x2="${r1(x + width)}" y2="${r1(y - k * unit)}" stroke="currentColor" stroke-width="0.5" stroke-dasharray="2 3"/>`
  s += group('fig-muted', g)
  chart.bars.forEach((b, i) => {
    const bx = x + gap + i * (bw + gap)
    if (b.value !== 0) {
      const top = b.value > 0 ? y - b.value * unit : y
      s += rect(bx, top, bw, Math.abs(b.value) * unit, { fill: 'tint', opacity: 0.35, w: 1.4, cls: 'fig-accent' })
    }
    s += text(bx + bw / 2, y + 16, b.label, { size: 12, italic: true })
    if (o.showValues) s += text(bx + bw / 2, (b.value >= 0 ? y - b.value * unit : y) - 4, String(b.value), { size: 10, cls: 'fig-accent' })
  })
  s += line(x, y, x + width, y, { w: 1.6 })
  return s
}

export const barChartWidth = (n: number, o: { barW?: number; gap?: number } = {}) => n * ((o.barW ?? 26) + (o.gap ?? 14)) + (o.gap ?? 14)

// ── Circuits ────────────────────────────────────────────────────────────

const unitAlong = (x1: number, y1: number, x2: number, y2: number) => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  return { len, ux: (x2 - x1) / len, uy: (y2 - y1) / len }
}

/** Label beside the middle of a component; `side` 1 = left of travel direction (above a left-to-right part). */
function partLabel(x1: number, y1: number, x2: number, y2: number, label: string, side: 1 | -1, off: number): string {
  if (!label) return ''
  const { ux, uy } = unitAlong(x1, y1, x2, y2)
  const nx = uy * side
  const ny = -ux * side
  const mx = (x1 + x2) / 2 + nx * off
  const my = (y1 + y2) / 2 + ny * off + 4.5
  const anchor = Math.abs(nx) > 0.5 ? (nx > 0 ? 'start' : 'end') : 'middle'
  return text(mx, my, label, { size: 13, italic: false, anchor })
}

export const wire = (pts: Pt[], cls: Cls = '') => polyline(pts, { w: 1.8, cls })

/** Resistor (zig-zag) between two points, wire leads to the ends. */
export function resistor(x1: number, y1: number, x2: number, y2: number, label = '', side: 1 | -1 = 1): string {
  const { len, ux, uy } = unitAlong(x1, y1, x2, y2)
  const body = Math.min(44, len * 0.6)
  const lead = (len - body) / 2
  const nx = -uy
  const ny = ux
  const pts: Pt[] = [[x1, y1], [x1 + ux * lead, y1 + uy * lead]]
  const n = 6
  for (let i = 0; i < n; i++) {
    const d = lead + (body * (i + 0.5)) / n
    const sgn = i % 2 === 0 ? 1 : -1
    pts.push([x1 + ux * d + nx * 7 * sgn, y1 + uy * d + ny * 7 * sgn])
  }
  pts.push([x2 - ux * lead, y2 - uy * lead], [x2, y2])
  return polyline(pts, { w: 1.8 }) + partLabel(x1, y1, x2, y2, label, side, 16)
}

/** Battery: long plate (+) toward (x2, y2) when `plusAtEnd` (default), short plate (−). */
export function battery(x1: number, y1: number, x2: number, y2: number, label = '', o: { plusAtEnd?: boolean; side?: 1 | -1; signs?: boolean } = {}): string {
  const { len, ux, uy } = unitAlong(x1, y1, x2, y2)
  const nx = -uy
  const ny = ux
  const mid = len / 2
  const g = 4
  const plusAtEnd = o.plusAtEnd ?? true
  const dShort = plusAtEnd ? mid - g : mid + g
  const dLong = plusAtEnd ? mid + g : mid - g
  const P = (d: number): Pt => [x1 + ux * d, y1 + uy * d]
  const [sx, sy] = P(dShort)
  const [lx, ly] = P(dLong)
  let s = line(x1, y1, ...P(mid - g), { w: 1.8 }) + line(...P(mid + g), x2, y2, { w: 1.8 })
  s += line(lx - nx * 13, ly - ny * 13, lx + nx * 13, ly + ny * 13, { w: 2 })
  s += line(sx - nx * 6.5, sy - ny * 6.5, sx + nx * 6.5, sy + ny * 6.5, { w: 3.4 })
  if (o.signs ?? true) {
    const side = o.side ?? 1
    const off = -18 * side
    s += text(lx + ux * 7 + nx * off, ly + uy * 7 + ny * off + 4, '+', { size: 11 })
    s += text(sx - ux * 7 + nx * off, sy - uy * 7 + ny * off + 4, '−', { size: 11 })
  }
  return s + partLabel(x1, y1, x2, y2, label, o.side ?? 1, 20)
}

/** Capacitor: two equal plates. */
export function capacitor(x1: number, y1: number, x2: number, y2: number, label = '', side: 1 | -1 = 1): string {
  const { len, ux, uy } = unitAlong(x1, y1, x2, y2)
  const nx = -uy
  const ny = ux
  const g = 4.5
  const P = (d: number): Pt => [x1 + ux * d, y1 + uy * d]
  const [ax, ay] = P(len / 2 - g)
  const [bx, by] = P(len / 2 + g)
  let s = line(x1, y1, ax, ay, { w: 1.8 }) + line(bx, by, x2, y2, { w: 1.8 })
  s += line(ax - nx * 12, ay - ny * 12, ax + nx * 12, ay + ny * 12, { w: 2.4 })
  s += line(bx - nx * 12, by - ny * 12, bx + nx * 12, by + ny * 12, { w: 2.4 })
  return s + partLabel(x1, y1, x2, y2, label, side, 20)
}

/** Inductor: a row of loops. */
export function inductor(x1: number, y1: number, x2: number, y2: number, label = '', side: 1 | -1 = 1): string {
  const { len, ux, uy } = unitAlong(x1, y1, x2, y2)
  const body = Math.min(52, len * 0.7)
  const lead = (len - body) / 2
  const n = 4
  const r = body / n / 2
  const P = (d: number): Pt => [x1 + ux * d, y1 + uy * d]
  let d = `M${r1(x1)},${r1(y1)} L${r1(P(lead)[0])},${r1(P(lead)[1])}`
  // bumps on the label side (side 1 = left of travel)
  const sweep = side === 1 ? 1 : 0
  for (let i = 0; i < n; i++) {
    const [ex, ey] = P(lead + (i + 1) * 2 * r)
    d += ` A${r1(r)},${r1(r)} 0 0 ${sweep} ${r1(ex)},${r1(ey)}`
  }
  d += ` L${r1(x2)},${r1(y2)}`
  return path(d, { w: 1.8 }) + partLabel(x1, y1, x2, y2, label, side, 18)
}

/** Open switch: a blade hinged at (x1, y1) lifted 25 degrees. */
export function switchOpen(x1: number, y1: number, x2: number, y2: number, label = 'S', side: 1 | -1 = 1): string {
  const { len, ux, uy } = unitAlong(x1, y1, x2, y2)
  const g = Math.min(14, len * 0.3)
  const P = (d: number): Pt => [x1 + ux * d, y1 + uy * d]
  const [ax, ay] = P(len / 2 - g)
  const [bx, by] = P(len / 2 + g)
  const a = Math.atan2(uy, ux) - side * 0.45
  const bl = 2 * g
  let s = line(x1, y1, ax, ay, { w: 1.8 }) + line(bx, by, x2, y2, { w: 1.8 })
  s += line(ax, ay, ax + Math.cos(a) * bl, ay + Math.sin(a) * bl, { w: 1.8 })
  s += dot(ax, ay, 2.6) + openDot(bx, by, 2.6)
  return s + partLabel(x1, y1, x2, y2, label, side, 18)
}

/** Light bulb / generic load drawn as a circle with a cross. */
export function bulb(cx: number, cy: number, r = 10): string {
  const k = r * 0.7
  return circle(cx, cy, r, { fill: 'bg', w: 1.8 }) + line(cx - k, cy - k, cx + k, cy + k, { w: 1.4 }) + line(cx - k, cy + k, cx + k, cy - k, { w: 1.4 })
}

// ── Charges and fields ──────────────────────────────────────────────────

/** A point charge: circle with + or − inside; `label` beside it. */
export function charge(x: number, y: number, sign: 1 | -1, o: { r?: number; label?: string; lx?: number; ly?: number } = {}): string {
  const r = o.r ?? 11
  const cls: Cls = sign > 0 ? 'fig-accent-2' : 'fig-accent'
  let s = group(cls, circle(x, y, r, { fill: 'tint', opacity: 0.25, w: 1.8 }) + line(x - r * 0.5, y, x + r * 0.5, y, { w: 2 }) + (sign > 0 ? line(x, y - r * 0.5, x, y + r * 0.5, { w: 2 }) : ''))
  if (o.label) s += text(o.lx ?? x, o.ly ?? y + r + 15, o.label, { size: 12, italic: true })
  return s
}

export interface PointQ {
  x: number
  y: number
  q: number
}

/** Field (3D point charges, 1/r^2) at an SVG point. */
export function fieldAt(qs: PointQ[], x: number, y: number): Pt {
  let ex = 0
  let ey = 0
  for (const c of qs) {
    const dx = x - c.x
    const dy = y - c.y
    const r2 = dx * dx + dy * dy
    const r3 = Math.pow(r2, 1.5) || 1e-9
    ex += (c.q * dx) / r3
    ey += (c.q * dy) / r3
  }
  return [ex, ey]
}

/**
 * Traced field lines of point charges in the drawing plane. Lines start at
 * evenly spaced angles around each positive charge (count ∝ q) and are
 * followed along E until they reach a negative charge or leave the box.
 * With no positive charges, lines are traced backwards from the negatives.
 */
export function fieldLines(
  qs: PointQ[],
  o: { perUnit?: number; box: [number, number, number, number]; r0?: number; step?: number; cls?: Cls; arrowsAt?: number[]; offset?: number },
): string {
  const [bx0, by0, bx1, by1] = o.box
  const r0 = o.r0 ?? 13
  const step = o.step ?? 2
  const per = o.perUnit ?? 8
  const pos = qs.filter((c) => c.q > 0)
  const sources = pos.length ? pos : qs.filter((c) => c.q < 0)
  const dirSign = pos.length ? 1 : -1
  let out = ''
  for (const c of sources) {
    const n = Math.max(1, Math.round(Math.abs(c.q) * per))
    for (let k = 0; k < n; k++) {
      const a = (2 * Math.PI * (k + (o.offset ?? 0.5))) / n
      let x = c.x + r0 * Math.cos(a)
      let y = c.y + r0 * Math.sin(a)
      const pts: Pt[] = [[x, y]]
      for (let i = 0; i < 2500; i++) {
        // RK2 step along ±E
        const [e1x, e1y] = fieldAt(qs, x, y)
        const m1 = Math.hypot(e1x, e1y) || 1e-12
        const mx = x + (dirSign * e1x * step) / m1 / 2
        const my = y + (dirSign * e1y * step) / m1 / 2
        const [e2x, e2y] = fieldAt(qs, mx, my)
        const m2 = Math.hypot(e2x, e2y) || 1e-12
        x += (dirSign * e2x * step) / m2
        y += (dirSign * e2y * step) / m2
        pts.push([x, y])
        if (x < bx0 || x > bx1 || y < by0 || y > by1) break
        if (qs.some((d) => d !== c && Math.sign(d.q) === -Math.sign(c.q) && Math.hypot(x - d.x, y - d.y) < r0)) break
      }
      // decimate
      const thin = pts.filter((_, i) => i % 3 === 0 || i === pts.length - 1)
      out += polyline(thin, { w: 1.3 })
      // arrowheads in the direction of E
      for (const fr of o.arrowsAt ?? [0.3]) {
        const i = Math.min(thin.length - 2, Math.max(0, Math.floor(thin.length * fr)))
        if (thin.length < 4) continue
        const [ax, ay] = thin[i]
        const [bx, by] = thin[i + 1]
        out += dirSign > 0 ? midHead(ax, ay, bx, by, 7) : midHead(bx, by, ax, ay, 7)
      }
    }
  }
  return group(o.cls ?? 'fig-muted', out)
}

/** Grid of field-out-of-page dots (⊙) or into-page crosses (×). */
export function bField(x0: number, y0: number, x1: number, y1: number, dir: 'in' | 'out', spacing = 30, cls: Cls = 'fig-muted'): string {
  let s = ''
  for (let x = x0; x <= x1 + 0.1; x += spacing)
    for (let y = y0; y <= y1 + 0.1; y += spacing) {
      if (dir === 'out') s += `<circle cx="${r1(x)}" cy="${r1(y)}" r="4.5" fill="none" stroke="currentColor" stroke-width="1.1"/><circle cx="${r1(x)}" cy="${r1(y)}" r="1.4" fill="currentColor"/>`
      else s += `<line x1="${r1(x - 4)}" y1="${r1(y - 4)}" x2="${r1(x + 4)}" y2="${r1(y + 4)}" stroke="currentColor" stroke-width="1.3"/><line x1="${r1(x - 4)}" y1="${r1(y + 4)}" x2="${r1(x + 4)}" y2="${r1(y - 4)}" stroke="currentColor" stroke-width="1.3"/>`
    }
  return group(cls, s)
}

/** Sampled points of a parametric curve. */
export function param(f: (t: number) => Pt, a: number, b: number, n = 120): Pt[] {
  const pts: Pt[] = []
  for (let i = 0; i <= n; i++) pts.push(f(a + ((b - a) * i) / n))
  return pts
}
