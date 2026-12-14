/**
 * Hand-drawn SVG figures for the AP Chemistry text lessons
 * (chemistry-*-partN.ts). Original drawings generated in code from the
 * chemistry itself: titration curves are solved from the charge balance,
 * Maxwell-Boltzmann curves from the real distributions, energy profiles from
 * the lesson's own numbers, PES peaks at measured binding energies, periodic
 * trends from tabulated data. Nothing is traced from a textbook or exam.
 *
 * Every figure follows src/lib/lesson-figure.ts: currentColor + fig-* theme
 * classes only (light and dark mode), and alt text that states the science.
 */
import type { LessonFigureSpec } from '@/lib/lesson-figure'
import {
  type Cls,
  type Frame,
  type Pt,
  arrow,
  axes,
  circle,
  curve,
  dot,
  ellipse,
  fmtNum,
  fnPts,
  frame,
  g,
  hGuide,
  line,
  lines,
  lsrl,
  openDot,
  path,
  polygon,
  polyline,
  r1,
  rect,
  rng,
  shadeUnder,
  svg,
  text,
  ticks,
  vGuide,
} from '@/data/lesson-figures/sci-draw'

const KW = 1e-14

/** Like sci-draw's curve(), but the line stops where it leaves the y range instead of running flat along the edge. */
function clipCurve(f: Frame, fn: (x: number) => number, o: { a?: number; b?: number; cls?: Cls; w?: number; dash?: string; steps?: number } = {}): string {
  const a = o.a ?? f.xr[0]
  const b = o.b ?? f.xr[1]
  const steps = o.steps ?? 240
  const pts: Pt[] = []
  for (let i = 0; i <= steps; i++) {
    const x = a + ((b - a) * i) / steps
    const y = fn(x)
    if (y >= f.yr[0] && y <= f.yr[1]) pts.push([f.sx(x), f.sy(y)])
    else if (pts.length) break
  }
  return polyline(pts, { cls: o.cls, w: o.w ?? 2.2, dash: o.dash })
}

// ── Acid–base titration solver ──────────────────────────────────────────

/** Solve a charge balance residual(h) = 0 for [H⁺]; residual must increase with h. */
function solveH(residual: (h: number) => number): number {
  let lo = -15
  let hi = 1.5
  for (let i = 0; i < 80; i++) {
    const mid = (lo + hi) / 2
    if (residual(10 ** mid) > 0) hi = mid
    else lo = mid
  }
  return 10 ** ((lo + hi) / 2)
}

/** pH of acid (monoprotic Ka, or diprotic Ka1/Ka2) after adding vB mL of strong base. */
function acidTitrationPH(vB: number, o: { Ca: number; Va: number; Cb: number; Ka: number; Ka2?: number }): number {
  const Vt = o.Va + vB
  const CT = (o.Ca * o.Va) / Vt
  const Na = (o.Cb * vB) / Vt
  const h = solveH((h) => {
    let anion: number
    if (o.Ka2) {
      const d = h * h + o.Ka * h + o.Ka * o.Ka2
      anion = (CT * (o.Ka * h + 2 * o.Ka * o.Ka2)) / d
    } else anion = (CT * o.Ka) / (o.Ka + h)
    return Na + h - KW / h - anion
  })
  return -Math.log10(h)
}

/** pH of weak base B (conjugate acid Ka) after adding vA mL of strong acid. */
function baseTitrationPH(vA: number, o: { Cb: number; Vb: number; Ca: number; KaBH: number }): number {
  const Vt = o.Vb + vA
  const CT = (o.Cb * o.Vb) / Vt
  const Cl = (o.Ca * vA) / Vt
  const h = solveH((h) => h + (CT * h) / (h + o.KaBH) - KW / h - Cl)
  return -Math.log10(h)
}

/** Volumes to sample: even steps plus dense points around each equivalence volume. */
function titrationVs(vMax: number, eqs: number[]): number[] {
  const vs = new Set<number>()
  for (let v = 0; v <= vMax + 1e-9; v += 0.25) vs.add(Math.round(v * 1000) / 1000)
  for (const e of eqs) for (let v = e - 2; v <= e + 2 + 1e-9; v += 0.01) if (v >= 0 && v <= vMax) vs.add(Math.round(v * 1000) / 1000)
  return [...vs].sort((a, b) => a - b)
}

function titrationLine(f: Frame, vs: number[], ph: (v: number) => number, o: { cls?: Cls; w?: number; dash?: string } = {}): string {
  const pts: Pt[] = vs.map((v) => [f.sx(v), f.sy(Math.min(14, Math.max(0, ph(v))))])
  return polyline(pts, { cls: o.cls ?? 'fig-accent', w: o.w ?? 2.4, dash: o.dash })
}

const PH_BOX = { L: 56, R: 400, T: 26, B: 236 }
const phAxes = (f: Frame, xMax: number, step: number, xLabel = 'Volume of NaOH added (mL)') =>
  axes(f, { xTicks: ticks(0, xMax, step), yTicks: ticks(0, 14, 2), xLabel, yLabel: 'pH', grid: true })

const HAc = { Ca: 0.1, Va: 50, Cb: 0.1, Ka: 1.8e-5 }
const HCl = { Ca: 0.1, Va: 50, Cb: 0.1, Ka: 1e8 }
const phHAc = (v: number) => acidTitrationPH(v, HAc)
const phHCl = (v: number) => acidTitrationPH(v, HCl)

/** at2-regions: 50.0 mL of 0.100 M HCl with 0.100 M NaOH. */
export const strongStrongTitrationFig: LessonFigureSpec = (() => {
  const f = frame(PH_BOX, [0, 80], [0, 14])
  const vs = titrationVs(80, [50])
  return {
    svg: svg(
      420,
      290,
      phAxes(f, 80, 10),
      titrationLine(f, vs, phHCl),
      vGuide(f, 50, 7, { cls: 'fig-accent-2' }),
      hGuide(f, 50, 7, { cls: 'fig-accent-2' }),
      g('fig-accent-2', dot(f.sx(50), f.sy(7), 4.5)),
      text(f.sx(48.5), f.sy(7) - 6, 'equivalence: 50.0 mL, pH 7.00', { size: 11, anchor: 'end', cls: 'fig-accent-2' }),
      g('', dot(f.sx(10), f.sy(1.18), 3.5), text(f.sx(10), f.sy(1.18) - 9, '10.0 mL, pH 1.18', { size: 10 })),
      g('', dot(f.sx(75), f.sy(12.3), 3.5), text(f.sx(75), f.sy(12.3) - 9, '75.0 mL, pH 12.30', { size: 10 })),
      text(f.sx(22), f.sy(3.6), 'Region 1: excess H⁺', { size: 10, cls: 'fig-muted' }),
      text(f.sx(52), f.sy(4.4), 'Region 2:', { size: 10, cls: 'fig-muted', anchor: 'start' }),
      text(f.sx(52), f.sy(3.5), 'steep jump', { size: 10, cls: 'fig-muted', anchor: 'start' }),
      text(f.sx(67), f.sy(10.3), 'Region 4: excess OH⁻', { size: 10, cls: 'fig-muted' }),
    ),
    alt: 'Titration curve of pH versus volume of NaOH added, for 50.0 mL of 0.100 M HCl titrated with 0.100 M NaOH. The pH starts at 1.00, rises slowly (1.18 at 10.0 mL), then jumps almost vertically from about pH 3 to pH 11 near 50 mL. The equivalence point is marked at 50.0 mL and pH 7.00. After it the curve levels off near pH 12.3 at 75 mL.',
    caption: 'Computed curve for the lesson example: a long flat start, a vertical jump centered on pH 7.00 at 50.0 mL, then a high plateau.',
    size: 'md',
  }
})()

/** at3-regions: 50.0 mL of 0.100 M acetic acid with 0.100 M NaOH, strong acid curve dashed for comparison. */
export const weakAcidTitrationFig: LessonFigureSpec = (() => {
  const f = frame(PH_BOX, [0, 80], [0, 14])
  const vs = titrationVs(80, [50])
  const eqPH = phHAc(50)
  return {
    svg: svg(
      420,
      290,
      phAxes(f, 80, 10),
      titrationLine(f, vs, phHCl, { cls: 'fig-muted', w: 1.8, dash: '6 4' }),
      titrationLine(f, vs, phHAc),
      g('fig-accent', dot(f.sx(0), f.sy(phHAc(0)), 4)),
      text(f.sx(2), f.sy(2.1), 'start: pH 2.87', { size: 10, anchor: 'start', cls: 'fig-accent' }),
      text(f.sx(32), f.sy(0.5), 'HCl starts at pH 1.00', { size: 10, cls: 'fig-muted' }),
      g('fig-accent-2', dot(f.sx(50), f.sy(eqPH), 4.5)),
      vGuide(f, 50, eqPH, { cls: 'fig-accent-2' }),
      text(f.sx(48.5), f.sy(eqPH) + 4, `equivalence: pH ${eqPH.toFixed(2)} (above 7)`, { size: 10.5, anchor: 'end', cls: 'fig-accent-2' }),
      text(f.sx(25), f.sy(6.9), 'buffer region', { size: 10.5, cls: 'fig-accent' }),
      text(f.sx(25), f.sy(6.9) + 13, 'CH₃COOH and CH₃COO⁻', { size: 9.5, cls: 'fig-accent' }),
      text(f.sx(66), f.sy(10.2), 'excess OH⁻', { size: 10, cls: 'fig-muted' }),
    ),
    alt: 'Two titration curves on pH versus volume of NaOH added (0 to 80 mL). The solid curve is 50.0 mL of 0.100 M acetic acid: it starts at pH 2.87, rises quickly at first, then rises gently through a buffer region, jumps steeply near 50 mL, and has its equivalence point at pH 8.72, above 7. A dashed curve for 0.100 M HCl starts lower, at pH 1.00, and has its equivalence point at pH 7. After equivalence the two curves merge.',
    caption: 'Computed from $K_a = 1.8 \\times 10^{-5}$. The weak acid starts higher, has a buffer region, a shorter jump, and a basic equivalence point.',
    size: 'md',
  }
})()

/** at3-half-equivalence: the half-equivalence point, pH = pKa = 4.74. */
export const halfEquivalenceFig: LessonFigureSpec = (() => {
  const f = frame(PH_BOX, [0, 70], [0, 14])
  const vs = titrationVs(70, [50])
  const pKa = -Math.log10(HAc.Ka)
  return {
    svg: svg(
      420,
      290,
      phAxes(f, 70, 10),
      titrationLine(f, vs, phHAc),
      vGuide(f, 25, phHAc(25), { cls: 'fig-accent-2' }),
      hGuide(f, 25, phHAc(25), { cls: 'fig-accent-2' }),
      g('fig-accent-2', dot(f.sx(25), f.sy(phHAc(25)), 4.5)),
      text(f.sx(25) + 6, f.sy(3.5), 'half-equivalence', { size: 10, anchor: 'start', cls: 'fig-accent-2' }),
      text(f.sx(25) + 6, f.sy(3.5) + 13, `pH = pKₐ = ${pKa.toFixed(2)}`, { size: 10, anchor: 'start', cls: 'fig-accent-2' }),
      vGuide(f, 50, phHAc(50), { cls: 'fig-muted' }),
      g('', dot(f.sx(50), f.sy(phHAc(50)), 3.5)),
      text(f.sx(49), f.sy(phHAc(50)) - 4, 'equivalence, 50.0 mL', { size: 10, anchor: 'end' }),
      text(f.sx(25) + 6, f.sy(3.5) + 26, '[HA] = [A⁻] here', { size: 10, anchor: 'start', cls: 'fig-accent-2' }),
    ),
    alt: 'Titration curve of 0.100 M acetic acid with 0.100 M NaOH. The equivalence point is at 50.0 mL. Dashed guide lines mark the half-equivalence point at 25.0 mL, where the curve is at pH 4.74, which equals the pKa of acetic acid, because the concentrations of HA and A minus are equal there.',
    caption: 'Read the pH at half the equivalence volume to find $pK_a$, then $K_a = 10^{-pK_a}$.',
    size: 'md',
  }
})()

/** at4-weak-base-strong-acid: 50.0 mL 0.100 M NH₃ with 0.100 M HCl. */
export const weakBaseTitrationFig: LessonFigureSpec = (() => {
  const o = { Cb: 0.1, Vb: 50, Ca: 0.1, KaBH: 5.6e-10 }
  const ph = (v: number) => baseTitrationPH(v, o)
  const f = frame(PH_BOX, [0, 80], [0, 14])
  const vs = titrationVs(80, [50])
  return {
    svg: svg(
      420,
      290,
      phAxes(f, 80, 10, 'Volume of HCl added (mL)'),
      titrationLine(f, vs, ph),
      text(f.sx(1.5), f.sy(ph(0)) - 8, `start: pH ${ph(0).toFixed(2)}`, { size: 10, anchor: 'start', cls: 'fig-accent' }),
      vGuide(f, 25, ph(25), { cls: 'fig-accent-2' }),
      hGuide(f, 25, ph(25), { cls: 'fig-accent-2' }),
      g('fig-accent-2', dot(f.sx(25), f.sy(ph(25)), 4.5)),
      text(f.sx(26.5), f.sy(ph(25)) - 7, `half-equivalence: pH = pKₐ(NH₄⁺) = ${ph(25).toFixed(2)}`, { size: 10, anchor: 'start', cls: 'fig-accent-2' }),
      g('fig-accent-2', dot(f.sx(50), f.sy(ph(50)), 4.5)),
      vGuide(f, 50, ph(50), { cls: 'fig-muted' }),
      text(f.sx(51.5), f.sy(ph(50)) + 4, `equivalence: pH ${ph(50).toFixed(2)} (below 7)`, { size: 10, anchor: 'start', cls: 'fig-accent-2' }),
      text(f.sx(66), f.sy(2.6), 'excess H⁺', { size: 10, cls: 'fig-muted' }),
    ),
    alt: 'Titration curve of pH versus volume of HCl added for 50.0 mL of 0.100 M ammonia. The curve starts high, at pH 11.1, falls gently through a buffer region, passes pH 9.25 at the half-equivalence point (25.0 mL), drops steeply near 50 mL, has its equivalence point at pH 5.28 (below 7), and then levels off at a low pH from excess HCl.',
    caption: 'Weak base titrated with strong acid: the curve runs from high pH to low pH, and the equivalence point is acidic.',
    size: 'md',
  }
})()

/** at4-polyprotic: a hypothetical diprotic acid H₂A (pKa1 3.5, pKa2 8.0). */
export const diproticTitrationFig: LessonFigureSpec = (() => {
  const o = { Ca: 0.1, Va: 25, Cb: 0.1, Ka: 10 ** -3.5, Ka2: 10 ** -8 }
  const ph = (v: number) => acidTitrationPH(v, o)
  const f = frame(PH_BOX, [0, 65], [0, 14])
  const vs = titrationVs(65, [25, 50])
  const mark = (v: number, label: string, dy: number, anchor: 'start' | 'end' = 'start') =>
    g('fig-accent-2', dot(f.sx(v), f.sy(ph(v)), 4)) + text(f.sx(v) + (anchor === 'start' ? 7 : -7), f.sy(ph(v)) + dy, label, { size: 10, anchor, cls: 'fig-accent-2' })
  return {
    svg: svg(
      420,
      290,
      phAxes(f, 65, 5),
      titrationLine(f, vs, ph),
      mark(12.5, `pH ≈ pKₐ₁ (${ph(12.5).toFixed(1)})`, 16),
      mark(25, '1st equivalence (HA⁻)', -6, 'end'),
      mark(37.5, `pH = pKₐ₂ (${ph(37.5).toFixed(1)})`, 16),
      mark(50, '2nd equivalence (A²⁻)', -2, 'end'),
      text(f.sx(12.5), f.sy(1.2), 'mostly H₂A', { size: 9.5, cls: 'fig-muted' }),
      text(f.sx(37.5), f.sy(4.6), 'mostly HA⁻ / A²⁻', { size: 9.5, cls: 'fig-muted' }),
      line(f.sx(25), f.B, f.sx(25), f.T, { cls: 'fig-muted', w: 1, dash: '3 3' }),
      line(f.sx(50), f.B, f.sx(50), f.T, { cls: 'fig-muted', w: 1, dash: '3 3' }),
    ),
    alt: 'Titration curve of 25.0 mL of a 0.100 M diprotic acid H2A with 0.100 M NaOH, showing two S-shaped rises. The first equivalence point is at 25.0 mL and the second at 50.0 mL, exactly twice the volume. The pH at 12.5 mL is close to pKa1 and the pH at 37.5 mL, halfway between the two equivalence points, equals pKa2 of 8.0.',
    caption: 'A hypothetical diprotic acid ($pK_{a1} = 3.5$, $pK_{a2} = 8.0$): two jumps, and the second equivalence volume is twice the first.',
    size: 'md',
  }
})()

/** at5-common-indicators: indicator ranges laid over a strong and a weak acid curve. */
export const indicatorChoiceFig: LessonFigureSpec = (() => {
  const f = frame({ L: 56, R: 330, T: 26, B: 236 }, [0, 80], [0, 14])
  const vs = titrationVs(80, [50])
  const band = (lo: number, hi: number, name: string, cls: Cls) =>
    g(cls, rect(f.L, f.sy(hi), f.R - f.L, f.sy(lo) - f.sy(hi), { fill: 'soft', opacity: 0.16, noStroke: true })) +
    text(f.R + 6, (f.sy(lo) + f.sy(hi)) / 2 + 4, `${name} ${lo}–${hi}`, { size: 9.5, anchor: 'start', cls })
  return {
    svg: svg(
      450,
      290,
      band(4.4, 6.2, 'methyl red', 'fig-muted'),
      band(6.0, 7.6, 'bromothymol blue', 'fig-accent-2'),
      band(8.2, 10.0, 'phenolphthalein', 'fig-accent'),
      phAxes(f, 80, 10),
      titrationLine(f, vs, phHCl, { cls: '', w: 1.8, dash: '6 4' }),
      titrationLine(f, vs, phHAc),
      text(f.sx(25), f.sy(2.7), 'HCl (dashed)', { size: 10 }),
      text(f.sx(18), f.sy(phHAc(18)) - 10, 'CH₃COOH (solid)', { size: 10, cls: 'fig-accent' }),
    ),
    alt: 'Two titration curves with 0.100 M NaOH, overlaid by three shaded pH bands for indicators: methyl red 4.4 to 6.2, bromothymol blue 6.0 to 7.6, and phenolphthalein 8.2 to 10.0. The dashed strong acid (HCl) curve is vertical through all three bands at 50 mL, so any of them works. The solid weak acid (acetic acid) curve is vertical only from about pH 7.5 to 11, so phenolphthalein changes color on the jump, while methyl red would change color early, in the buffer region.',
    caption: 'Pick the indicator whose color-change range sits on the vertical part of the curve, around the equivalence pH.',
    size: 'md',
  }
})()

/** bf4-effective-range: the buffer range pKa ± 1 shaded on the acetic acid curve. */
export const bufferRangeFig: LessonFigureSpec = (() => {
  const f = frame(PH_BOX, [0, 70], [0, 14])
  const vs = titrationVs(70, [50])
  const pKa = 4.74
  // Volumes where [A⁻]/[HA] = 0.1 and 10: V = 50·r/(1+r)
  const v1 = (50 * 0.1) / 1.1
  const v2 = (50 * 10) / 11
  return {
    svg: svg(
      420,
      290,
      g('fig-accent', rect(f.L, f.sy(pKa + 1), f.R - f.L, f.sy(pKa - 1) - f.sy(pKa + 1), { fill: 'soft', opacity: 0.14, noStroke: true })),
      phAxes(f, 70, 10),
      line(f.L, f.sy(pKa), f.R, f.sy(pKa), { cls: 'fig-muted', w: 1, dash: '4 3' }),
      titrationLine(f, vs, phHAc),
      g('fig-accent-2', dot(f.sx(v1), f.sy(phHAc(v1)), 4), dot(f.sx(v2), f.sy(phHAc(v2)), 4)),
      text(f.sx(v1) + 6, f.sy(phHAc(v1)) + 16, '[A⁻]/[HA] = 0.1', { size: 10, anchor: 'start', cls: 'fig-accent-2' }),
      text(f.sx(v2) - 10, f.sy(phHAc(v2)) - 20, '[A⁻]/[HA] = 10', { size: 10, anchor: 'end', cls: 'fig-accent-2' }),
      text(f.R - 4, f.sy(pKa - 1) + 15, 'effective range: pH 3.74 to 5.74', { size: 10.5, anchor: 'end', cls: 'fig-accent' }),
      text(f.R - 4, f.sy(pKa) - 5, 'pKₐ = 4.74', { size: 10, anchor: 'end', cls: 'fig-muted' }),
    ),
    alt: 'Titration curve of acetic acid with NaOH with a shaded horizontal band from pH 3.74 to 5.74, which is pKa 4.74 plus or minus 1. The curve is nearly flat inside this band, between the point where the ratio of A minus to HA is 0.1 (about 4.5 mL) and the point where it is 10 (about 45.5 mL). Outside the band the pH changes quickly.',
    caption: 'The flat part of the curve is the buffer. It stays flat while $[A^-]/[HA]$ is between 0.1 and 10, that is, pH $= pK_a \\pm 1$.',
    size: 'md',
  }
})()

// ── Particle diagrams ───────────────────────────────────────────────────

/** A labelled particle: outlined circle (or soft-filled) with a short label inside. */
function particle(x: number, y: number, r: number, label: string, o: { cls?: Cls; filled?: boolean; size?: number } = {}): string {
  return g(
    o.cls ?? '',
    circle(x, y, r, { fill: o.filled ? 'soft' : 'bg', opacity: 0.28, w: 1.4 }),
    text(x, y + (o.size ?? 8.5) * 0.36, label, { size: o.size ?? 8.5 }),
  )
}

/** Scatter n positions inside a box without overlap (seeded, deterministic). */
function scatter(n: number, x0: number, y0: number, w: number, h: number, minD: number, seed: number): Pt[] {
  const rand = rng(seed)
  const pts: Pt[] = []
  let tries = 0
  while (pts.length < n && tries < 20000) {
    tries++
    const p: Pt = [x0 + rand() * w, y0 + rand() * h]
    if (pts.every((q) => Math.hypot(q[0] - p[0], q[1] - p[1]) >= minD)) pts.push(p)
  }
  return pts
}

/** Beaker outline (open top) with a liquid line. */
function beaker(x: number, y: number, w: number, h: number, liquidFrac = 0.82): string {
  const ly = y + h * (1 - liquidFrac)
  return (
    path(`M ${x - 6} ${y} L ${x} ${y + 4} L ${x} ${y + h} L ${x + w} ${y + h} L ${x + w} ${y + 4} L ${x + w + 6} ${y}`, { w: 1.8 }) +
    line(x + 2, ly, x + w - 2, ly, { cls: 'fig-muted', w: 1.2 })
  )
}

/** bf2-particle-counts: 10 HA + 10 A⁻, then after 2 H₃O⁺, and after 2 OH⁻. */
export const bufferParticlesFig: LessonFigureSpec = (() => {
  const panel = (x: number, ha: number, a: number, title: string, sub: string, seed: number) => {
    const pts = scatter(ha + a, x + 20, 64, 120, 136, 23.5, seed)
    if (pts.length < ha + a) throw new Error('bufferParticlesFig: could not place all particles')
    return (
      text(x + 80, 18, title, { size: 12, bold: true }) +
      text(x + 80, 34, sub, { size: 10.5, cls: 'fig-muted' }) +
      beaker(x + 6, 40, 148, 176, 0.93) +
      pts.map((p, i) => (i < ha ? particle(p[0], p[1], 11, 'HA') : particle(p[0], p[1], 11, 'A⁻', { cls: 'fig-accent', filled: true }))).join('') +
      text(x + 80, 236, `${ha} HA, ${a} A⁻`, { size: 11.5, bold: true }) +
      text(x + 80, 252, `ratio [A⁻]/[HA] = ${(a / ha).toFixed(2).replace(/0$/, '')}`, { size: 10.5 })
    )
  }
  return {
    svg: svg(
      540,
      266,
      panel(0, 10, 10, 'Start', 'pH = pKₐ', 11),
      panel(185, 12, 8, 'Add 2 H₃O⁺', 'A⁻ + H₃O⁺ → HA + H₂O', 23),
      panel(370, 8, 12, 'Add 2 OH⁻', 'HA + OH⁻ → A⁻ + H₂O', 37),
    ),
    alt: 'Three beakers of buffer drawn as particles. Start: 10 HA and 10 A minus, ratio 1. After adding 2 hydronium ions: 2 A minus have become HA, giving 12 HA and 8 A minus, ratio 0.67. After adding 2 hydroxide ions to the original: 2 HA have become A minus, giving 8 HA and 12 A minus, ratio 1.5. No free hydronium or hydroxide remains in either case.',
    caption: 'Each added $H_3O^+$ or $OH^-$ is consumed by a buffer component, so the ratio, and the pH, change only a little.',
    size: 'lg',
  }
})()

/** wk1-strong-vs-weak: 0.10 M HCl (all ions) vs 0.10 M CH₃COOH (mostly intact). */
export const strongWeakAcidParticlesFig: LessonFigureSpec = (() => {
  const left = scatter(12, 30, 60, 180, 140, 27, 5)
  const right = scatter(8, 280, 60, 180, 140, 30, 9)
  if (left.length < 12 || right.length < 8) throw new Error('strongWeakAcidParticlesFig: could not place all particles')
  return {
    svg: svg(
      500,
      262,
      text(120, 20, 'Strong acid: HCl(aq)', { size: 12, bold: true }),
      text(370, 20, 'Weak acid: CH₃COOH(aq)', { size: 12, bold: true }),
      beaker(14, 34, 212, 180, 0.95),
      beaker(264, 34, 212, 180, 0.95),
      left.map((p, i) => (i % 2 ? particle(p[0], p[1], 12, 'Cl⁻', { size: 8 }) : particle(p[0], p[1], 12, 'H₃O⁺', { cls: 'fig-accent-2', filled: true, size: 7.5 }))).join(''),
      right.map((p, i) => (i === 0 ? particle(p[0], p[1], 12, 'H₃O⁺', { cls: 'fig-accent-2', filled: true, size: 7.5 }) : i === 1 ? particle(p[0], p[1], 12, 'A⁻', { cls: 'fig-accent', filled: true }) : particle(p[0], p[1], 12, 'HA'))).join(''),
      text(120, 234, 'every HCl has ionized', { size: 11 }),
      text(120, 250, 'pH 1.00 at 0.10 M', { size: 10.5, cls: 'fig-muted' }),
      text(370, 234, 'most HA molecules stay intact', { size: 11 }),
      text(370, 250, 'pH 2.87 at 0.10 M (about 1% ionized)', { size: 10.5, cls: 'fig-muted' }),
    ),
    alt: 'Two beakers drawn as particles. Left, hydrochloric acid: only H3O plus and Cl minus ions, six of each, and no intact HCl molecules, because a strong acid ionizes completely. Right, acetic acid: six intact HA molecules with only one H3O plus and one acetate ion, because a weak acid ionizes only slightly.',
    caption: 'Not to scale: real 0.10 M acetic acid has about 1 ionized molecule per 75.',
    size: 'md',
  }
})()

// ── Energy diagrams and Maxwell-Boltzmann ───────────────────────────────

/**
 * Smooth reaction profile through alternating levels [R, TS1, I1, TS2, ..., P]
 * (cosine interpolation, zero slope at each level), with flat lead-in/out.
 * Returns the points and the x position of every level.
 */
function profile(f: Frame, levels: number[], x0 = 0.08, x1 = 0.92): { pts: Pt[]; xs: number[] } {
  const n = levels.length
  const xs = levels.map((_, i) => x0 + ((x1 - x0) * i) / (n - 1))
  const pts: Pt[] = [[f.sx(0), f.sy(levels[0])]]
  for (let i = 0; i < n - 1; i++) {
    for (let k = 0; k <= 30; k++) {
      const t = k / 30
      const x = xs[i] + (xs[i + 1] - xs[i]) * t
      const y = levels[i] + (levels[i + 1] - levels[i]) * (1 - Math.cos(Math.PI * t)) / 2
      pts.push([f.sx(x), f.sy(y)])
    }
  }
  pts.push([f.sx(1), f.sy(levels[n - 1])])
  return { pts, xs }
}

const energyAxes = (f: Frame, yLabel = 'Potential energy') =>
  arrow(f.L, f.B, f.R + 6, f.B, { w: 1.4, size: 6 }) +
  arrow(f.L, f.B, f.L, f.T - 8, { w: 1.4, size: 6 }) +
  text((f.L + f.R) / 2, f.B + 18, 'Reaction progress', { size: 11 }) +
  text(f.L - 14, (f.T + f.B) / 2, yLabel, { size: 11, rotate: -90 })

/** Vertical double arrow between two energies at x (data units), with a label. */
function gap(f: Frame, x: number, e1: number, e2: number, label: string, cls: Cls, side: 'start' | 'end' = 'start'): string {
  return (
    arrow(f.sx(x), f.sy(e1), f.sx(x), f.sy(e2), { cls, w: 1.5, size: 6 }) +
    text(f.sx(x) + (side === 'start' ? 6 : -6), (f.sy(e1) + f.sy(e2)) / 2 + 4, label, { size: 10.5, anchor: side, cls })
  )
}

const levelLine = (f: Frame, xa: number, xb: number, e: number) => line(f.sx(xa), f.sy(e), f.sx(xb), f.sy(e), { cls: 'fig-muted', w: 1, dash: '4 3' })

/** ae2-energy-diagram: one-step exothermic profile with Ea(forward), Ea(reverse) and ΔH. */
export const energyDiagramAnatomyFig: LessonFigureSpec = (() => {
  const f = frame({ L: 40, R: 400, T: 24, B: 230 }, [0, 1], [0, 100])
  const [R, TS, P] = [45, 88, 15]
  const { pts, xs } = profile(f, [R, TS, P], 0.18, 0.82)
  return {
    svg: svg(
      420,
      250,
      energyAxes(f),
      levelLine(f, 0, 0.98, R),
      levelLine(f, xs[1], 0.98, P),
      polyline(pts, { cls: 'fig-accent', w: 2.6 }),
      arrow(f.sx(xs[1] - 0.012), f.sy(R), f.sx(xs[1] - 0.012), f.sy(TS) + 2, { cls: 'fig-accent-2', w: 1.5, size: 6 }),
      text(f.sx(xs[1] - 0.012) - 6, f.sy(57) + 4, 'Eₐ (fwd)', { size: 10, anchor: 'end', cls: 'fig-accent-2' }),
      arrow(f.sx(xs[1] + 0.012), f.sy(P), f.sx(xs[1] + 0.012), f.sy(TS) + 2, { cls: 'fig-accent', w: 1.5, size: 6 }),
      text(f.sx(xs[1] + 0.012) + 6, f.sy(30) + 4, 'Eₐ (rev)', { size: 10, anchor: 'start', cls: 'fig-accent' }),
      gap(f, 0.97, R, P, 'ΔH', '', 'end'),
      text(f.sx(xs[1]), f.sy(TS) - 8, 'transition state', { size: 10.5 }),
      text(f.sx(0.03), f.sy(R) + 15, 'reactants', { size: 10.5, anchor: 'start' }),
      text(f.sx(0.84), f.sy(P) + 15, 'products', { size: 10.5, anchor: 'start' }),
    ),
    alt: 'Potential energy versus reaction progress for a one-step exothermic reaction. The curve starts at the reactant level, rises to a single peak labelled transition state, and falls to a product level below the reactants. Arrows show Ea forward from the reactant level up to the peak, Ea reverse from the product level up to the peak, and Delta H from the reactant level down to the product level, so Delta H = Ea forward minus Ea reverse.',
    caption: 'Every barrier is measured from the level where that direction starts: $\\Delta H = E_a(\\text{fwd}) - E_a(\\text{rev})$.',
    size: 'md',
  }
})()

function exoEndoPanel(x0: number, R: number, TS: number, P: number, title: string, note: string): string {
  const f = frame({ L: x0 + 30, R: x0 + 220, T: 40, B: 200 }, [0, 1], [0, 100])
  const { pts, xs } = profile(f, [R, TS, P], 0.2, 0.8)
  return (
    text(x0 + 125, 18, title, { size: 12, bold: true }) +
    energyAxes(f, 'Energy') +
    levelLine(f, 0, 0.98, R) +
    polyline(pts, { cls: 'fig-accent', w: 2.4 }) +
    arrow(f.sx(xs[1]), f.sy(R), f.sx(xs[1]), f.sy(TS) + 2, { cls: 'fig-accent-2', w: 1.5, size: 6 }) +
    text(f.sx(xs[1]) - 5, (f.sy(R) + f.sy(TS)) / 2 + 4, 'Eₐ', { size: 10.5, anchor: 'end', cls: 'fig-accent-2' }) +
    gap(f, 0.95, R, P, 'ΔH', '', 'end') +
    text(f.sx(0.03), f.sy(R) + 14, 'reactants', { size: 10, anchor: 'start' }) +
    text(f.sx(0.99), f.sy(P) + (P < R ? 14 : -6), 'products', { size: 10, anchor: 'end' }) +
    text(x0 + 125, 238, note, { size: 10.5, cls: 'fig-muted' })
  )
}

/** ae2-exo-endo: exothermic and endothermic profiles side by side. */
export const exoEndoProfilesFig: LessonFigureSpec = {
  svg: svg(
    480,
    248,
    exoEndoPanel(0, 50, 85, 18, 'Exothermic (ΔH < 0)', 'products lower: Eₐ(fwd) < Eₐ(rev)'),
    exoEndoPanel(245, 22, 82, 58, 'Endothermic (ΔH > 0)', 'products higher: Eₐ(fwd) > Eₐ(rev)'),
  ),
  alt: 'Two energy diagrams. Left, exothermic: the product level is below the reactant level, Delta H points down, and the climb from the products to the peak is larger than the climb from the reactants. Right, endothermic: the product level is above the reactant level, Delta H points up, and the forward activation energy is larger than the reverse. In both, Ea is a positive barrier from the reactants up to the peak.',
  size: 'lg',
}

/** eh1-energy-diagrams: enthalpy level diagrams (no barrier) for exo and endo. */
export const enthalpyLevelsFig: LessonFigureSpec = (() => {
  const panel = (x0: number, hi: string, lo: string, down: boolean, title: string, note: string) => {
    const yHi = 70
    const yLo = 170
    return (
      text(x0 + 110, 20, title, { size: 12, bold: true }) +
      arrow(x0 + 20, 210, x0 + 20, 36, { w: 1.4, size: 6 }) +
      text(x0 + 10, 125, 'Enthalpy, H', { size: 10.5, rotate: -90 }) +
      line(x0 + 50, yHi, x0 + 170, yHi, { w: 2.4 }) +
      line(x0 + 50, yLo, x0 + 170, yLo, { w: 2.4 }) +
      text(x0 + 110, yHi - 8, hi, { size: 11 }) +
      text(x0 + 110, yLo + 18, lo, { size: 11 }) +
      (down
        ? arrow(x0 + 190, yHi, x0 + 190, yLo, { cls: 'fig-accent-2', w: 2 })
        : arrow(x0 + 190, yLo, x0 + 190, yHi, { cls: 'fig-accent', w: 2 })) +
      text(x0 + 198, 124, down ? 'ΔH < 0' : 'ΔH > 0', { size: 11, anchor: 'start', cls: down ? 'fig-accent-2' : 'fig-accent' }) +
      text(x0 + 110, 228, note, { size: 10.5, cls: 'fig-muted' })
    )
  }
  return {
    svg: svg(
      500,
      240,
      panel(0, 'Reactants', 'Products', true, 'Exothermic', 'energy released to surroundings'),
      panel(255, 'Products', 'Reactants', false, 'Endothermic', 'energy absorbed from surroundings'),
    ),
    alt: 'Two enthalpy level diagrams. Exothermic: the reactants line is above the products line and a red Delta H arrow points down, Delta H less than zero, energy released. Endothermic: the reactants line is below the products line and a blue Delta H arrow points up, Delta H greater than zero, energy absorbed.',
    size: 'md',
  }
})()

/** ae5-slowest-step: the lesson's two-step profile, 40 → 120 → 70 → 95 → 10 kJ. */
export const twoStepProfileFig: LessonFigureSpec = (() => {
  const lv = [40, 120, 70, 95, 10]
  const f = frame({ L: 58, R: 420, T: 20, B: 236 }, [0, 1], [-14, 130])
  const { pts, xs } = profile(f, lv, 0.12, 0.88)
  return {
    svg: svg(
      440,
      262,
      arrow(f.L, f.B, f.R + 6, f.B, { w: 1.4, size: 6 }),
      line(f.L, f.B, f.L, f.T, { w: 1.4 }),
      ...ticks(0, 120, 20).map((e) => line(f.L - 4, f.sy(e), f.L, f.sy(e), { w: 1 }) + text(f.L - 7, f.sy(e) + 3.5, String(e), { size: 9.5, anchor: 'end' })),
      text(f.L - 36, (f.T + f.B) / 2, 'Energy (kJ)', { size: 11, rotate: -90 }),
      text((f.L + f.R) / 2, f.B + 18, 'Reaction progress', { size: 11 }),
      levelLine(f, 0, 1, 40),
      levelLine(f, xs[2], xs[3], 70),
      polyline(pts, { cls: 'fig-accent', w: 2.6 }),
      arrow(f.sx(xs[1]), f.sy(40), f.sx(xs[1]), f.sy(120) + 2, { cls: 'fig-accent-2', w: 1.5, size: 6 }),
      text(f.sx(xs[1]) + 6, f.sy(48), 'Eₐ₁ = 80 kJ', { size: 10.5, anchor: 'start', cls: 'fig-accent-2' }),
      arrow(f.sx(xs[3]), f.sy(70), f.sx(xs[3]), f.sy(95) + 2, { cls: 'fig-accent', w: 1.5, size: 6 }),
      text(f.sx(xs[3]) + 8, f.sy(104), 'Eₐ₂ = 25 kJ', { size: 10.5, anchor: 'start', cls: 'fig-accent' }),
      text(f.sx(xs[1]), f.sy(120) - 7, 'TS 1', { size: 10.5 }),
      text(f.sx(xs[3]) - 8, f.sy(95) - 7, 'TS 2', { size: 10.5, anchor: 'end' }),
      text(f.sx(xs[2]), f.sy(70) + 16, 'intermediate', { size: 10.5 }),
      text(f.sx(0.02), f.sy(40) - 6, 'reactants', { size: 10, anchor: 'start' }),
      text(f.sx(0.985), f.sy(10) + 15, 'products', { size: 10, anchor: 'end' }),
      gap(f, 0.995, 40, 10, '', ''),
      text(f.sx(0.985), f.sy(33), 'ΔH =', { size: 10.5, anchor: 'end' }),
      text(f.sx(0.985), f.sy(33) + 13, '−30 kJ', { size: 10.5, anchor: 'end' }),
    ),
    alt: 'Energy profile drawn to scale from the worked example: reactants at 40 kJ, transition state 1 at 120 kJ, an intermediate valley at 70 kJ, transition state 2 at 95 kJ, and products at 10 kJ. Arrows show Ea1 = 80 kJ from reactants to TS 1, and Ea2 = 25 kJ from the intermediate to TS 2. The overall Delta H from 40 kJ down to 10 kJ is minus 30 kJ. Step 1 has the larger barrier, so it is the slowest step.',
    caption: 'Measure each barrier from the level that step starts at: step 1 (80 kJ) is slower than step 2 (25 kJ).',
    size: 'md',
  }
})()

/** rm2-energy-diagram-intermediates: a two-step mechanism, step 1 rate-determining. */
export const mechanismProfileFig: LessonFigureSpec = (() => {
  const lv = [30, 95, 55, 75, 15]
  const f = frame({ L: 40, R: 420, T: 26, B: 220 }, [0, 1], [0, 105])
  const { pts, xs } = profile(f, lv, 0.12, 0.88)
  return {
    svg: svg(
      440,
      244,
      energyAxes(f),
      polyline(pts, { cls: 'fig-accent', w: 2.6 }),
      text(f.sx(xs[1]), f.sy(95) - 8, 'TS₁ (step 1)', { size: 10.5 }),
      text(f.sx(xs[3]), f.sy(75) - 8, 'TS₂ (step 2)', { size: 10.5 }),
      g('fig-accent-2', dot(f.sx(xs[2]), f.sy(55), 4.5)),
      text(f.sx(xs[2]), f.sy(55) + 18, 'intermediate', { size: 10.5, cls: 'fig-accent-2' }),
      text(f.sx(xs[2]), f.sy(55) + 31, '(valley)', { size: 10, cls: 'fig-accent-2' }),
      text(f.sx(0.02), f.sy(30) - 6, 'reactants', { size: 10, anchor: 'start' }),
      text(f.sx(0.99), f.sy(15) - 6, 'products', { size: 10, anchor: 'end' }),
      text(f.sx(xs[1]), f.sy(95) - 22, 'highest barrier: rate-determining', { size: 10, cls: 'fig-muted' }),
    ),
    alt: 'Energy profile of a two-step mechanism: two peaks, labelled TS1 for step 1 and TS2 for step 2, separated by one valley labelled intermediate. The first peak is the tallest and also the largest climb, marking step 1 as rate-determining. The products end below the reactants.',
    caption: 'Two steps give two peaks (transition states) and one valley (the intermediate).',
    size: 'md',
  }
})()

/** ae6-how-catalysts-work: uncatalyzed single hump vs catalyzed lower two-hump path. */
export const catalystProfileFig: LessonFigureSpec = (() => {
  const f = frame({ L: 40, R: 420, T: 24, B: 226 }, [0, 1], [0, 110])
  const un = profile(f, [40, 100, 15], 0.15, 0.85)
  const cat = profile(f, [40, 68, 48, 62, 15], 0.15, 0.85)
  return {
    svg: svg(
      440,
      248,
      energyAxes(f),
      levelLine(f, 0, 0.5, 40),
      polyline(un.pts, { cls: 'fig-accent-2', w: 2.4 }),
      polyline(cat.pts, { cls: 'fig-accent', w: 2.4, dash: '7 4' }),
      arrow(f.sx(0.5), f.sy(40), f.sx(0.5), f.sy(100) + 2, { cls: 'fig-accent-2', w: 1.5, size: 6 }),
      text(f.sx(0.5) - 5, f.sy(76), 'Eₐ', { size: 10.5, anchor: 'end', cls: 'fig-accent-2' }),
      arrow(f.sx(0.325), f.sy(40), f.sx(0.325), f.sy(68) + 2, { cls: 'fig-accent', w: 1.5, size: 6 }),
      text(f.sx(0.325) + 5, f.sy(40) - 4, 'Eₐ (cat)', { size: 10, anchor: 'start', cls: 'fig-accent' }),
      text(f.sx(0.99), f.T + 6, 'solid: uncatalyzed', { size: 10, anchor: 'end', cls: 'fig-accent-2' }),
      text(f.sx(0.99), f.T + 20, 'dashed: catalyzed', { size: 10, anchor: 'end', cls: 'fig-accent' }),
      gap(f, 0.97, 40, 15, 'ΔH (same)', '', 'end'),
      levelLine(f, 0.5, 0.97, 40),
      text(f.sx(0.02), f.sy(40) - 6, 'reactants', { size: 10, anchor: 'start' }),
      text(f.sx(0.88), f.sy(15) + 15, 'products', { size: 10, anchor: 'end' }),
    ),
    alt: 'Energy diagram with two paths between the same reactant and product levels. The solid uncatalyzed path has one tall peak. The dashed catalyzed path has two lower peaks with a small valley between them, where the catalyst is bound to a reactant. The catalyzed activation energy is much smaller, but Delta H, from reactants to products, is the same for both paths.',
    caption: 'The catalyst opens a new pathway with lower barriers; the start, the finish and $\\Delta H$ do not change.',
    size: 'md',
  }
})()

/** Maxwell-Boltzmann kinetic-energy distribution, f(E) with kT as the energy unit. */
const mbE = (E: number, kT: number) => (E <= 0 ? 0 : (2 / Math.sqrt(Math.PI)) * kT ** -1.5 * Math.sqrt(E) * Math.exp(-E / kT))

/** ae1-maxwell-boltzmann: two temperatures, Ea line, shaded tails. */
export const mbTemperatureFig: LessonFigureSpec = (() => {
  const f = frame({ L: 40, R: 420, T: 26, B: 220 }, [0, 7], [0, 0.95])
  const Ea = 3.6
  const t1 = (E: number) => mbE(E, 0.75)
  const t2 = (E: number) => mbE(E, 1.1)
  return {
    svg: svg(
      440,
      250,
      shadeUnder(f, t2, Ea, 7, { cls: 'fig-accent-2', opacity: 0.22 }),
      shadeUnder(f, t1, Ea, 7, { cls: 'fig-accent', opacity: 0.45 }),
      arrow(f.L, f.B, f.R + 6, f.B, { w: 1.4, size: 6 }),
      arrow(f.L, f.B, f.L, f.T - 6, { w: 1.4, size: 6 }),
      text((f.L + f.R) / 2, f.B + 18, 'Kinetic energy', { size: 11 }),
      text(f.L - 14, (f.T + f.B) / 2, 'Fraction of molecules', { size: 11, rotate: -90 }),
      curve(f, t1, { cls: 'fig-accent', w: 2.6 }),
      curve(f, t2, { cls: 'fig-accent-2', w: 2.6, dash: '7 4' }),
      line(f.sx(Ea), f.B, f.sx(Ea), f.T + 10, { w: 1.6 }),
      text(f.sx(Ea) + 5, f.T + 22, 'Eₐ', { size: 12, anchor: 'start', bold: true }),
      text(f.sx(0.55) + 30, f.sy(t1(0.4)) - 6, 'T₁ (lower)', { size: 10.5, anchor: 'start', cls: 'fig-accent' }),
      text(f.sx(2.5), f.sy(t2(2.5)) - 12, 'T₂ (higher)', { size: 10.5, anchor: 'start', cls: 'fig-accent-2' }),
      text(f.sx(5.2), f.sy(0.2), 'shaded: molecules with', { size: 10 }),
      text(f.sx(5.2), f.sy(0.2) + 13, 'KE ≥ Eₐ (can react)', { size: 10 }),
    ),
    alt: 'Maxwell-Boltzmann distributions of kinetic energy at two temperatures. The lower-temperature curve T1 has a taller, narrower peak at low energy. The higher-temperature curve T2 is lower, broader and shifted to higher energy; both enclose the same total area. A vertical line marks Ea far out in the tail. The shaded area to the right of Ea, the fraction of molecules that can react, is much larger under the T2 curve.',
    caption: 'Illustrative curves from the Maxwell-Boltzmann formula. Heating moves more of the tail past $E_a$.',
    size: 'md',
  }
})()

/** ae4-temp-vs-catalyst: catalyst moves the Ea line; temperature changes the curve. */
export const mbCatalystVsTempFig: LessonFigureSpec = (() => {
  const panel = (x0: number, title: string, mode: 'cat' | 'temp') => {
    const f = frame({ L: x0 + 26, R: x0 + 222, T: 40, B: 196 }, [0, 6.5], [0, 0.95])
    const t1 = (E: number) => mbE(E, 0.75)
    const t2 = (E: number) => mbE(E, 0.95)
    const Ea = 3.4
    const EaCat = 2.2
    let s = text(x0 + 124, 18, title, { size: 12, bold: true })
    if (mode === 'cat') {
      s += shadeUnder(f, t1, EaCat, 6.5, { cls: 'fig-accent', opacity: 0.22 }) + shadeUnder(f, t1, Ea, 6.5, { cls: 'fig-accent', opacity: 0.4 })
      s += curve(f, t1, { cls: 'fig-accent', w: 2.4 })
      s += line(f.sx(Ea), f.B, f.sx(Ea), f.T, { w: 1.5 }) + text(f.sx(Ea) + 4, f.T + 10, 'Eₐ', { size: 11, anchor: 'start' })
      s += g('fig-accent-2', line(f.sx(EaCat), f.B, f.sx(EaCat), f.T, { w: 1.6, dash: '5 3' }), text(f.sx(EaCat) - 3, f.T + 10, 'Eₐ,cat', { size: 11, anchor: 'end' }))
      s += text(x0 + 124, 230, 'same curve, Eₐ line moves left', { size: 10.5, cls: 'fig-muted' })
    } else {
      s += shadeUnder(f, t2, Ea, 6.5, { cls: 'fig-accent-2', opacity: 0.25 }) + shadeUnder(f, t1, Ea, 6.5, { cls: 'fig-accent', opacity: 0.45 })
      s += curve(f, t1, { cls: 'fig-accent', w: 2.4 }) + curve(f, t2, { cls: 'fig-accent-2', w: 2.4, dash: '6 4' })
      s += line(f.sx(Ea), f.B, f.sx(Ea), f.T, { w: 1.5 }) + text(f.sx(Ea) + 4, f.T + 10, 'Eₐ', { size: 11, anchor: 'start' })
      s += text(f.sx(1.25), f.sy(t1(0.6)) - 4, '300 K', { size: 10, anchor: 'start', cls: 'fig-accent' })
      s += text(f.sx(2.3), f.sy(t2(2.3)) - 10, '330 K', { size: 10, anchor: 'start', cls: 'fig-accent-2' })
      s += text(x0 + 124, 230, 'same Eₐ line, curve flattens and shifts', { size: 10.5, cls: 'fig-muted' })
    }
    s += arrow(f.L, f.B, f.R + 4, f.B, { w: 1.3, size: 5 }) + arrow(f.L, f.B, f.L, f.T - 6, { w: 1.3, size: 5 })
    s += text((f.L + f.R) / 2, f.B + 15, 'Kinetic energy', { size: 10 })
    return s
  }
  return {
    svg: svg(490, 240, panel(0, 'Catalyst at 300 K', 'cat'), panel(250, 'Heat to 330 K', 'temp')),
    alt: 'Two Maxwell-Boltzmann graphs. Left, adding a catalyst at 300 K: one unchanged curve, the original Ea line, and a second dashed line labelled Ea,cat further left; the shaded area to the right of the new line is larger. Right, heating to 330 K: the Ea line stays in place, and a second curve that is shorter, broader and shifted to higher energy has more area beyond Ea.',
    caption: 'Both changes enlarge the shaded fraction of collisions that can react, but in different ways.',
    size: 'lg',
  }
})()

/** ae3-temperature-effects: k(T)/k(300 K) from the Arrhenius equation for two Ea values. */
export const arrheniusFig: LessonFigureSpec = (() => {
  const R = 8.314
  const ratio = (Ea: number) => (T: number) => Math.exp((Ea / R) * (1 / 300 - 1 / T))
  const f = frame({ L: 52, R: 400, T: 20, B: 210 }, [300, 320], [0, 13])
  const k50 = ratio(50000)
  const k100 = ratio(100000)
  return {
    svg: svg(
      420,
      262,
      axes(f, { xTicks: ticks(300, 320, 5), yTicks: ticks(0, 12, 2), xLabel: 'Temperature (K)', yLabel: 'k ÷ k at 300 K', grid: true }),
      clipCurve(f, k100, { cls: 'fig-accent-2', w: 2.6 }),
      clipCurve(f, k50, { cls: 'fig-accent', w: 2.6, dash: '7 4' }),
      g('fig-accent-2', dot(f.sx(310), f.sy(k100(310)), 4)),
      g('fig-accent', dot(f.sx(310), f.sy(k50(310)), 4)),
      text(f.sx(310) - 6, f.sy(k100(310)) - 6, `×${k100(310).toFixed(1)}`, { size: 10.5, anchor: 'end', cls: 'fig-accent-2' }),
      text(f.sx(310) + 6, f.sy(k50(310)) + 15, `×${k50(310).toFixed(1)}`, { size: 10.5, anchor: 'start', cls: 'fig-accent' }),
      text(f.sx(315.3), f.sy(10.5), 'Eₐ = 100 kJ/mol', { size: 10.5, anchor: 'end', cls: 'fig-accent-2' }),
      text(f.sx(319), f.sy(k50(319)) - 10, 'Eₐ = 50 kJ/mol', { size: 10.5, anchor: 'end', cls: 'fig-accent' }),
    ),
    alt: 'Graph of the rate constant relative to its value at 300 K, computed from the Arrhenius equation, from 300 to 320 K. Both curves bend upward. For Ea = 50 kJ/mol a 10 K rise multiplies k by about 1.9, close to doubling. For Ea = 100 kJ/mol the same 10 K rise multiplies k by about 3.6, and the curve rises much more steeply.',
    caption: 'From $k = Ae^{-E_a/RT}$: k vs. T curves upward, and the larger $E_a$, the more heating helps.',
    size: 'md',
  }
})()

// ── Kinetics graphs ─────────────────────────────────────────────────────

/** rr1-average-vs-instantaneous: secant (average) vs tangent (instantaneous) on [A] vs t. */
export const rateSlopesFig: LessonFigureSpec = (() => {
  const k = 1 / 30
  const A = (t: number) => 0.8 * Math.exp(-k * t)
  const dA = (t: number) => -k * A(t)
  const f = frame({ L: 56, R: 410, T: 20, B: 210 }, [0, 100], [0, 0.9])
  const t1 = 10
  const t2 = 60
  const tt = 30
  const tan = (t0: number, a: number, b: number) => line(f.sx(a), f.sy(A(t0) + dA(t0) * (a - t0)), f.sx(b), f.sy(A(t0) + dA(t0) * (b - t0)), { w: 1.8 })
  return {
    svg: svg(
      430,
      262,
      axes(f, { xTicks: ticks(0, 100, 20), yTicks: ticks(0, 0.8, 0.2), yFmt: (v) => v.toFixed(1), xLabel: 'Time (s)', yLabel: '[A] (M)' }),
      curve(f, A, { cls: 'fig-accent', w: 2.6 }),
      g('fig-muted', tan(0, 0, 14)),
      text(f.sx(1.5), f.sy(0.33), 'initial rate:', { size: 10, cls: 'fig-muted', anchor: 'start' }),
      text(f.sx(1.5), f.sy(0.33) + 12, 'tangent at t = 0', { size: 10, cls: 'fig-muted', anchor: 'start' }),
      g('fig-accent-2', line(f.sx(t1 - 6), f.sy(A(t1) + ((A(t2) - A(t1)) / (t2 - t1)) * -6), f.sx(t2 + 8), f.sy(A(t2) + ((A(t2) - A(t1)) / (t2 - t1)) * 8), { w: 1.8, dash: '6 4' }), dot(f.sx(t1), f.sy(A(t1)), 4), dot(f.sx(t2), f.sy(A(t2)), 4)),
      text(f.sx(t2) + 10, f.sy(A(t2)) - 12, 'secant: average rate', { size: 10.5, anchor: 'start', cls: 'fig-accent-2' }),
      text(f.sx(t2) + 10, f.sy(A(t2)) + 1, 'from 10 s to 60 s', { size: 10, anchor: 'start', cls: 'fig-accent-2' }),
      g('', tan(tt, tt - 22, tt + 22), dot(f.sx(tt), f.sy(A(tt)), 4)),
      text(f.sx(31), f.sy(0.5), 'tangent: instantaneous', { size: 10.5, anchor: 'start' }),
      text(f.sx(31), f.sy(0.5) + 12, 'rate at 30 s', { size: 10, anchor: 'start' }),
    ),
    alt: 'Graph of reactant concentration [A] in molarity versus time in seconds: a curve that falls steeply at first and then levels off. A dashed red secant line joins the points at 10 s and 60 s; the negative of its slope is the average rate over that interval. A solid tangent line touches the curve at 30 s; the negative of its slope is the instantaneous rate at 30 s. A grey tangent at t = 0 gives the initial rate, the steepest of the three.',
    caption: 'Rate is the negative slope: of a secant for an average rate, of a tangent for an instantaneous rate.',
    size: 'md',
  }
})()

/** Three small plots ([A], ln[A], 1/[A] vs t) for a data set; the linear one is highlighted. */
function threePlots(t: number[], A: number[], linear: 0 | 1 | 2): string {
  const transforms: [string, (a: number) => number][] = [
    ['[A] (M)', (a) => a],
    ['ln[A]', (a) => Math.log(a)],
    ['1/[A] (M⁻¹)', (a) => 1 / a],
  ]
  const names = ['zero-order test', 'first-order test', 'second-order test']
  return transforms
    .map(([lab, tf], i) => {
      const x0 = i * 172
      const ys = A.map(tf)
      let lo = Math.min(...ys)
      let hi = Math.max(...ys)
      const pad = (hi - lo) * 0.12 || 0.1
      lo -= pad
      hi += pad
      const f = frame({ L: x0 + 42, R: x0 + 160, T: 40, B: 160 }, [t[0], t[t.length - 1]], [lo, hi])
      const pts = t.map((ti, j) => [ti, ys[j]] as Pt)
      const fit = lsrl(pts)
      const isLin = i === linear
      const cls: Cls = isLin ? 'fig-accent' : ''
      const yt = [lo + pad, (lo + hi) / 2, hi - pad]
      return (
        text(x0 + 100, 16, `${lab} vs t`, { size: 11.5, bold: true }) +
        text(x0 + 100, 30, names[i], { size: 10, cls: 'fig-muted' }) +
        axes(f, { xTicks: [t[0], t[t.length - 1]], yTicks: yt, yFmt: (v) => (Math.abs(v) < 10 ? v.toFixed(2) : v.toFixed(1)).replace('-', '−'), size: 8.5 }) +
        (isLin ? g('fig-accent', line(f.sx(t[0]), f.sy(fit.a + fit.b * t[0]), f.sx(t[t.length - 1]), f.sy(fit.a + fit.b * t[t.length - 1]), { w: 1.6, dash: '5 3' })) : polyline(pts.map(([x, y]) => [f.sx(x), f.sy(y)] as Pt), { cls: 'fig-muted', w: 1.2 })) +
        g(cls, ...pts.map(([x, y]) => dot(f.sx(x), f.sy(y), 3.6))) +
        text(x0 + 100, 186, 't (s)', { size: 9.5 }) +
        text(x0 + 100, 204, isLin ? 'straight line ✓' : 'curved ✗', { size: 11, bold: isLin, cls: isLin ? 'fig-accent' : 'fig-accent-2' })
      )
    })
    .join('')
}

/** ir4-data-analysis-1: the lesson's first-order data set. */
export const threePlotFirstOrderFig: LessonFigureSpec = {
  svg: svg(516, 214, threePlots([0, 10, 20, 30, 40], [1.0, 0.607, 0.368, 0.223, 0.135], 1)),
  alt: 'Three small graphs of the worked-example data (t = 0 to 40 s). [A] versus t curves downward and flattens. ln[A] versus t is a straight line falling 0.500 every 10 s, so the reaction is first order with k = 0.0500 per second. 1/[A] versus t curves upward.',
  caption: 'Only the $\\ln[A]$ plot is straight, so the reaction is first order; $k = -\\text{slope} = 0.0500\\ \\text{s}^{-1}$.',
  size: 'lg',
}

/** ir1-identifying-order: the lesson's zero-order data set. */
export const threePlotZeroOrderFig: LessonFigureSpec = {
  svg: svg(516, 214, threePlots([0, 10, 20, 30], [0.5, 0.45, 0.4, 0.35], 0)),
  alt: 'Three small graphs of the data test (t = 0 to 30 s). [A] versus t is a straight line falling 0.050 M every 10 s, so the reaction is zero order. ln[A] versus t and 1/[A] versus t both bend slightly.',
  caption: 'Only $[A]$ vs. $t$ is straight, so the reaction is zero order; $k = 0.005$ M/s. (Over a short time range the other two plots bend only gently.)',
  size: 'lg',
}

/** ir2-half-life: first-order decay with equal half-lives marked. */
export const halfLifeFig: LessonFigureSpec = (() => {
  const th = 10
  const A = (t: number) => Math.pow(0.5, t / th)
  const f = frame({ L: 52, R: 410, T: 20, B: 210 }, [0, 45], [0, 1.05])
  let marks = ''
  for (let n = 1; n <= 3; n++) {
    const t = n * th
    marks += vGuide(f, t, A(t), { cls: 'fig-muted' }) + hGuide(f, t, A(t), { cls: 'fig-muted' }) + g('fig-accent-2', dot(f.sx(t), f.sy(A(t)), 4))
    marks += text(f.sx(t) + 5, f.sy(A(t)) - 7, `${[50, 25, 12.5][n - 1]}%`, { size: 10.5, anchor: 'start', cls: 'fig-accent-2' })
  }
  for (let n = 0; n < 3; n++) marks += arrow(f.sx(n * th) + 2, f.sy(0.94), f.sx((n + 1) * th) - 2, f.sy(0.94), { both: true, w: 1.2, size: 5 }) + text(f.sx(n * th + th / 2), f.sy(0.94) - 6, 't½', { size: 10.5 })
  return {
    svg: svg(
      430,
      262,
      axes(f, { xTicks: ticks(0, 40, 10), yTicks: [0, 0.25, 0.5, 0.75, 1], yFmt: (v) => `${Math.round(v * 100)}%`, xLabel: 'Time (in units where t½ = 10)', yLabel: 'Fraction of A remaining' }),
      curve(f, A, { cls: 'fig-accent', w: 2.6 }),
      marks,
    ),
    alt: 'First-order decay curve of the fraction of A remaining versus time. The curve falls from 100 percent to 50 percent at one half-life (t = 10), to 25 percent at two half-lives (t = 20), and to 12.5 percent at three half-lives (t = 30). Double arrows show that each half-life is the same length of time.',
    caption: 'In a first-order reaction every half-life takes the same time, whatever the starting concentration.',
    size: 'md',
  }
})()

// ── Atomic structure, spectra and PES ───────────────────────────────────

/** as2-continuous-vs-line: continuous, emission and absorption spectra of hydrogen (visible lines). */
export const lineSpectraFig: LessonFigureSpec = (() => {
  const L = 70
  const R = 470
  const sx = (nm: number) => L + ((nm - 400) / 300) * (R - L)
  const Hlines = [410.2, 434.0, 486.1, 656.3]
  const strip = (y: number, kind: 'cont' | 'emit' | 'abs', label: string) => {
    let s = text(L - 8, y + 21, label, { size: 11, anchor: 'end', bold: true })
    if (kind === 'emit') s += rect(L, y, R - L, 32, { fill: 'bg', w: 1.2 }) + Hlines.map((nm) => line(sx(nm), y + 1, sx(nm), y + 31, { w: 3.2 })).join('')
    else {
      s += rect(L, y, R - L, 32, { fill: 'soft', opacity: 0.35, w: 1.2 })
      if (kind === 'abs') s += Hlines.map((nm) => rect(sx(nm) - 1.6, y + 1, 3.2, 30, { fill: 'bg', noStroke: true })).join('')
    }
    return s
  }
  let tk = ''
  for (let nm = 400; nm <= 700; nm += 50) tk += line(sx(nm), 162, sx(nm), 167, { w: 1 }) + text(sx(nm), 179, String(nm), { size: 10 })
  return {
    svg: svg(
      490,
      200,
      strip(14, 'cont', 'Continuous'),
      strip(62, 'emit', 'Emission'),
      strip(110, 'abs', 'Absorption'),
      line(L, 162, R, 162, { w: 1.2 }),
      tk,
      text((L + R) / 2, 196, 'Wavelength (nm), visible region', { size: 10.5 }),
      ...Hlines.map((nm) => text(sx(nm), 58, String(Math.round(nm)), { size: 9, cls: 'fig-muted' })),
    ),
    alt: 'Three spectrum strips over the visible range, 400 to 700 nm. Continuous: an unbroken band covering every wavelength. Emission spectrum of hydrogen gas: an empty band with only four bright lines, at 410, 434, 486 and 656 nm. Absorption spectrum of hydrogen: an unbroken band with four dark gaps at exactly the same four wavelengths.',
    caption: 'Hydrogen emits and absorbs at the same wavelengths: its four visible lines.',
    size: 'md',
  }
})()

/** Energy-level diagram: levels (data units), labels, and downward transition arrows. */
function levelDiagram(o: {
  w: number
  h: number
  yr: [number, number]
  levels: { e: number; label: string; show?: boolean }[]
  yLabel: string
  yTicks: number[]
  arrows: { from: number; to: number; x: number; label: string[]; cls: Cls }[]
  extra?: (f: Frame) => string
}): string {
  const f = frame({ L: 64, R: o.w - 20, T: 16, B: o.h - 16 }, [0, 1], o.yr)
  let s = line(f.L, f.T, f.L, f.B, { w: 1.4 })
  for (const v of o.yTicks) s += line(f.L - 4, f.sy(v), f.L, f.sy(v), { w: 1 }) + text(f.L - 7, f.sy(v) + 3.5, fmtNum(v), { size: 9.5, anchor: 'end' })
  s += text(14, (f.T + f.B) / 2, o.yLabel, { size: 10.5, rotate: -90 })
  for (const lv of o.levels) {
    s += line(f.L + 6, f.sy(lv.e), f.R, f.sy(lv.e), { w: lv.show === false ? 1 : 2, cls: lv.show === false ? 'fig-muted' : '' })
    if (lv.label) s += text(f.R, f.sy(lv.e) - 4, lv.label, { size: 10, anchor: 'end' })
  }
  for (const a of o.arrows) {
    s += arrow(f.sx(a.x), f.sy(a.from), f.sx(a.x), f.sy(a.to), { cls: a.cls, w: 2, size: 6.5 })
    a.label.forEach((l, i) => (s += text(f.sx(a.x) + 5, (f.sy(a.from) + f.sy(a.to)) / 2 + i * 12, l, { size: 9.5, anchor: 'start', cls: a.cls })))
  }
  if (o.extra) s += o.extra(f)
  return s
}

/** as3-energy-levels: hydrogen levels to scale, with the 3 → 2 (656 nm) transition. */
export const hydrogenLevelsFig: LessonFigureSpec = {
  svg: svg(
    420,
    300,
    levelDiagram({
      w: 420,
      h: 300,
      yr: [-23, 0.6],
      levels: [
        { e: -21.8, label: 'n = 1 (ground state)' },
        { e: -5.45, label: 'n = 2' },
        { e: -2.42, label: 'n = 3' },
        { e: -1.36, label: '' },
        { e: -0.872, label: '', show: false },
        { e: -0.606, label: '', show: false },
        { e: 0, label: 'n = ∞, E = 0 (ionized)' },
      ],
      yLabel: 'Energy (× 10⁻¹⁹ J)',
      yTicks: [-20, -15, -10, -5, 0],
      arrows: [{ from: -2.42, to: -5.45, x: 0.22, label: ['3 → 2: 3.03 × 10⁻¹⁹ J', 'emits 656 nm (red)'], cls: 'fig-accent-2' }],
      extra: (f) =>
        g(
          'fig-muted',
          text(f.R, f.sy(-3.75), 'n = 4, 5, 6 … crowd toward 0', { size: 9.5, anchor: 'end' }),
          arrow(f.R - 150, f.sy(-3.3), f.R - 150, f.sy(-1.12), { w: 1.2, size: 5 }),
        ),
    }),
  ),
  alt: 'Energy-level diagram of hydrogen drawn to scale, energy in units of 10 to the minus 19 joules. The ground state n = 1 sits far down at minus 21.8. Level n = 2 is at minus 5.45 and n = 3 at minus 2.42; levels 4, 5 and 6 crowd closer and closer below zero, which is the ionization level n = infinity. A red downward arrow from n = 3 to n = 2 is labelled 3.03 times 10 to the minus 19 J, emitting 656 nm red light.',
  caption: 'The gaps shrink as $n$ grows, and every bound level has negative energy.',
  size: 'md',
}

/** as4-series: the lesson's hypothetical atom X, all six emission lines. */
export const atomXLevelsFig: LessonFigureSpec = {
  svg: svg(
    480,
    290,
    levelDiagram({
      w: 480,
      h: 290,
      yr: [-9.6, -1.4],
      levels: [
        { e: -9, label: 'level 1 (ground)' },
        { e: -5, label: 'level 2' },
        { e: -3, label: 'level 3' },
        { e: -2, label: 'level 4' },
      ],
      yLabel: 'Energy (× 10⁻¹⁹ J)',
      yTicks: [-9, -8, -7, -6, -5, -4, -3, -2],
      arrows: [
        { from: -2, to: -3, x: 0.08, label: ['1990 nm', 'IR'], cls: 'fig-muted' },
        { from: -3, to: -5, x: 0.21, label: ['994 nm', 'IR'], cls: 'fig-muted' },
        { from: -2, to: -5, x: 0.34, label: ['663 nm', 'visible'], cls: 'fig-accent' },
        { from: -5, to: -9, x: 0.47, label: ['497 nm', 'visible'], cls: 'fig-accent' },
        { from: -3, to: -9, x: 0.6, label: ['331 nm', 'UV'], cls: 'fig-accent-2' },
        { from: -2, to: -9, x: 0.73, label: ['284 nm', 'UV'], cls: 'fig-accent-2' },
      ],
    }),
  ),
  alt: 'Energy-level diagram of atom X with levels at minus 9, minus 5, minus 3 and minus 2 times 10 to the minus 19 J. Six downward arrows show every possible emission: 4 to 3 at 1990 nm and 3 to 2 at 994 nm (infrared, the two shortest arrows), 4 to 2 at 663 nm and 2 to 1 at 497 nm (visible), 3 to 1 at 331 nm and 4 to 1 at 284 nm (ultraviolet, the two longest arrows).',
  caption: 'Longer arrow, bigger energy gap, shorter wavelength.',
  size: 'md',
}

/** ec2-aufbau-order: the diagonal rule drawn as a grid with arrows. */
export const aufbauDiagonalFig: LessonFigureSpec = (() => {
  const rows: string[][] = [['1s'], ['2s', '2p'], ['3s', '3p', '3d'], ['4s', '4p', '4d', '4f'], ['5s', '5p', '5d', '5f'], ['6s', '6p', '6d'], ['7s', '7p']]
  const dx = 52
  const dy = 34
  const x0 = 46
  const y0 = 42
  const pos = (n: number, l: number): Pt => [x0 + l * dx, y0 + (n - 1) * dy]
  // every diagonal n + l = m is parallel: one step is (−dx, +dy)
  const len = Math.hypot(dx, dy)
  const ux = -dx / len
  const uy = dy / len
  let arrows = ''
  let order = 1
  for (let m = 1; m <= 8; m++) {
    const cells: [number, number][] = []
    for (let l = 3; l >= 0; l--) {
      const n = m - l
      if (n >= 1 && n <= 7 && l < rows[n - 1].length) cells.push([n, l])
    }
    if (!cells.length) continue
    const [a, b] = [pos(cells[0][0], cells[0][1]), pos(cells[cells.length - 1][0], cells[cells.length - 1][1])]
    const cls: Cls = m % 2 ? 'fig-accent' : 'fig-accent-2'
    arrows += arrow(a[0] - 16 * ux, a[1] - 16 * uy, b[0] + 22 * ux, b[1] + 22 * uy, { cls, w: 1.5, size: 6 })
    arrows += text(a[0] - 25 * ux, a[1] - 25 * uy + 3, String(order++), { size: 10.5, bold: true, cls })
  }
  let labels = ''
  rows.forEach((r, i) =>
    r.forEach((lab, l) => {
      const [x, y] = pos(i + 1, l)
      labels += rect(x - 11, y - 8, 22, 15, { fill: 'bg', noStroke: true, rx: 3 }) + text(x, y + 5, lab, { size: 14, bold: true })
    }),
  )
  const s = arrows + labels
  return {
    svg: svg(260, 290, s),
    alt: 'The diagonal rule. Subshells are written in rows: 1s; 2s 2p; 3s 3p 3d; 4s 4p 4d 4f; 5s 5p 5d 5f; 6s 6p 6d; 7s 7p. Numbered diagonal arrows run from upper right to lower left: 1s, then 2s, then 2p 3s, then 3p 4s, then 3d 4p 5s, then 4d 5p 6s, then 4f 5d 6p 7s, then 5f 6d 7p. Reading arrow by arrow gives the filling order, with 4s before 3d.',
    caption: 'Follow the arrows in number order, reading each one from its tail to its head.',
    size: 'sm',
  }
})()

/**
 * PES spectrum on a log binding-energy axis (high energy on the left).
 * Peaks: [binding energy MJ/mol, electrons, label].
 */
function pes(x0: number, y0: number, w: number, h: number, peaks: [number, number, string][], o: { maxE?: number; cls?: Cls; title?: string; yMax?: number } = {}): string {
  const lo = Math.log10(0.3)
  const hi = Math.log10(o.maxE ?? 300)
  const f = frame({ L: x0 + 34, R: x0 + w - 8, T: y0 + 22, B: y0 + h - 34 }, [hi, lo], [0, o.yMax ?? 6.8])
  let s = o.title ? text(x0 + w / 2, y0 + 12, o.title, { size: 12, bold: true }) : ''
  s += line(f.L, f.B, f.R, f.B, { w: 1.4 }) + line(f.L, f.B, f.L, f.T, { w: 1.4 })
  for (const v of [100, 10, 1]) if (Math.log10(v) <= hi) s += line(f.sx(Math.log10(v)), f.B, f.sx(Math.log10(v)), f.B + 4, { w: 1 }) + text(f.sx(Math.log10(v)), f.B + 15, String(v), { size: 9.5 })
  s += text((f.L + f.R) / 2, f.B + 28, 'Binding energy (MJ/mol), log scale', { size: 10 })
  s += text(x0 + 12, (f.T + f.B) / 2, 'Relative # of electrons', { size: 9.5, rotate: -90 })
  const sig = 0.03
  const spec = (lx: number) => peaks.reduce((acc, [e, n]) => acc + n * Math.exp(-0.5 * ((lx - Math.log10(e)) / sig) ** 2), 0)
  s += polyline(fnPts(f, spec, hi, lo, 500), { cls: o.cls ?? 'fig-accent', w: 2 })
  for (const [e, n, lab] of peaks) s += text(f.sx(Math.log10(e)), f.sy(n) - 6, lab, { size: 9.5, cls: o.cls ?? 'fig-accent' })
  return s
}

/** ps2-nitrogen: N, 1s² 2s² 2p³. */
export const pesNitrogenFig: LessonFigureSpec = {
  svg: svg(
    440,
    214,
    pes(0, 0, 440, 214, [
      [39.6, 2, '1s² (39.6)'],
      [2.45, 2, '2s² (2.45)'],
      [1.4, 3, '2p³ (1.40)'],
    ], { maxE: 100, yMax: 3.8 }),
  ),
  alt: 'Photoelectron spectrum of nitrogen with binding energy decreasing from left to right on a log scale. Three peaks: the 1s peak far to the left at 39.6 MJ/mol with height 2, the 2s peak at 2.45 MJ/mol with height 2, and the 2p peak at 1.40 MJ/mol with height 3, the tallest. The heights add to 7 electrons.',
  caption: 'Position = binding energy (core 1s far left); height = number of electrons in the subshell.',
  size: 'md',
}

/** ps4-example: Si, the lesson's five peaks. */
export const pesSiliconFig: LessonFigureSpec = {
  svg: svg(
    480,
    214,
    pes(0, 0, 480, 214, [
      [178, 2, '1s²'],
      [15.1, 2, '2s²'],
      [10.3, 6, '2p⁶'],
      [1.46, 2, '3s²'],
      [0.79, 2, '3p²'],
    ], { maxE: 400, yMax: 7.2 }),
    text(165, 110, 'core (n = 1, 2)', { size: 10.5, cls: 'fig-muted' }),
    text(410, 110, 'valence (n = 3)', { size: 10.5, cls: 'fig-accent-2' }),
  ),
  alt: 'Photoelectron spectrum of silicon on a log binding-energy axis, high energy on the left. Five peaks: 1s at 178 MJ/mol (height 2), 2s at 15.1 (height 2), 2p at 10.3 (height 6, the tallest), 3s at 1.46 (height 2) and 3p at 0.79 (height 2). The first three are core electrons; the two n = 3 peaks on the right are the valence electrons.',
  caption: 'Valence electrons are the peaks of the highest shell ($n = 3$), not simply the peaks after the biggest gap.',
  size: 'md',
}

/** ps5-comparing: Na vs Mg, stacked on the same axis. */
export const pesNaMgFig: LessonFigureSpec = {
  svg: svg(
    480,
    360,
    pes(0, 0, 480, 180, [
      [104, 2, '1s'],
      [6.84, 2, '2s'],
      [3.67, 6, '2p'],
      [0.5, 1, '3s¹'],
    ], { maxE: 400, title: 'Sodium, Na (Z = 11)', yMax: 7.4 }),
    pes(0, 180, 480, 180, [
      [126, 2, '1s'],
      [9.07, 2, '2s'],
      [5.31, 6, '2p'],
      [0.74, 2, '3s²'],
    ], { maxE: 400, title: 'Magnesium, Mg (Z = 12)', cls: 'fig-accent-2', yMax: 7.4 }),
  ),
  alt: 'Two photoelectron spectra on the same log binding-energy axis. Sodium: peaks at 104 (1s, height 2), 6.84 (2s, height 2), 3.67 (2p, height 6) and 0.50 MJ/mol (3s, height 1). Magnesium: peaks at 126 (1s), 9.07 (2s), 5.31 (2p) and 0.74 MJ/mol (3s, height 2). Every magnesium peak sits further left, at higher binding energy, than the matching sodium peak, and magnesium’s 3s peak is twice as tall.',
  caption: 'One more proton pulls on every electron: all of Mg’s peaks shift left, and its 3s peak doubles in height.',
  size: 'md',
}

// ── Periodic trends ─────────────────────────────────────────────────────

/** pt2-definition: atomic radii of periods 2 and 3 drawn as circles to scale. */
export const atomicRadiiFig: LessonFigureSpec = (() => {
  const p2: [string, number][] = [['Li', 152], ['Be', 112], ['B', 87], ['C', 77], ['N', 75], ['O', 73], ['F', 72]]
  const p3: [string, number][] = [['Na', 186], ['Mg', 160], ['Al', 143], ['Si', 117], ['P', 110], ['S', 104], ['Cl', 99]]
  const k = 0.165
  const row = (els: [string, number][], cy: number, label: string) =>
    text(8, cy + 4, label, { size: 11, anchor: 'start', bold: true }) +
    els.map(([el, r], i) => {
      const cx = 100 + i * 64
      return g(i === 0 ? 'fig-accent' : '', circle(cx, cy, r * k, { fill: 'soft', opacity: 0.18, w: 1.4 })) + text(cx, cy + 4, el, { size: 11, bold: true }) + text(cx, cy + 42, `${r}`, { size: 9.5, cls: 'fig-muted' })
    }).join('')
  return {
    svg: svg(
      520,
      232,
      row(p2, 50, 'Period 2'),
      row(p3, 150, 'Period 3'),
      arrow(90, 222, 480, 222, { cls: 'fig-accent-2', w: 1.5, size: 6 }),
      text(285, 214, 'radius (pm) decreases across a period', { size: 10.5, cls: 'fig-accent-2' }),
    ),
    alt: 'Atoms of period 2 (Li, Be, B, C, N, O, F) and period 3 (Na, Mg, Al, Si, P, S, Cl) drawn as circles to scale with their radii in picometers: Li 152 down to F 72, and Na 186 down to Cl 99. Each row shrinks from left to right, and every period 3 atom is larger than the period 2 atom above it.',
    caption: 'Drawn to scale from the table: smaller across a period, larger down a group.',
    size: 'md',
  }
})()

/** pt3-across-period: first ionization energies of period 2, with the two dips marked. */
export const firstIEFig: LessonFigureSpec = (() => {
  const d: [string, number][] = [['Li', 520], ['Be', 900], ['B', 801], ['C', 1086], ['N', 1402], ['O', 1314], ['F', 1681], ['Ne', 2081]]
  const f = frame({ L: 60, R: 410, T: 22, B: 210 }, [-0.5, 7.5], [0, 2200])
  const pts: Pt[] = d.map(([, v], i) => [f.sx(i), f.sy(v)])
  return {
    svg: svg(
      430,
      250,
      axes(f, { yTicks: ticks(0, 2000, 500), xLabel: '', yLabel: 'First IE (kJ/mol)', grid: true }),
      ...d.map(([el], i) => text(f.sx(i), f.B + 16, el, { size: 11, bold: true })),
      polyline(pts, { cls: 'fig-accent', w: 2 }),
      ...d.map(([, v], i) => g(i === 2 || i === 5 ? 'fig-accent-2' : 'fig-accent', dot(f.sx(i), f.sy(v), i === 2 || i === 5 ? 5 : 4))),
      ...d.map(([, v], i) => text(f.sx(i), f.sy(v) - 9, String(v), { size: 9.5 })),
      text(f.sx(2), f.sy(801) + 22, 'B < Be: 2p', { size: 10, cls: 'fig-accent-2' }),
      text(f.sx(5), f.sy(1314) + 22, 'O < N: paired 2p', { size: 10, cls: 'fig-accent-2' }),
      text((f.L + f.R) / 2, f.B + 34, 'Period 2, left to right', { size: 10.5 }),
    ),
    alt: 'First ionization energies across period 2, in kJ/mol: Li 520, Be 900, B 801, C 1086, N 1402, O 1314, F 1681, Ne 2081. The line rises overall from Li to Ne, with two dips marked in red: boron is lower than beryllium, and oxygen is lower than nitrogen.',
    caption: 'The overall rise comes from increasing $Z_{eff}$; the two dips are the exceptions the AP exam tests.',
    size: 'md',
  }
})()

/** pt3-successive-ie: Mg's successive ionization energies. */
export const successiveIEFig: LessonFigureSpec = (() => {
  const v = [738, 1451, 7733, 10543]
  const f = frame({ L: 64, R: 400, T: 24, B: 210 }, [0, 4], [0, 12000])
  return {
    svg: svg(
      420,
      250,
      axes(f, { yTicks: ticks(0, 12000, 2000), yFmt: (x) => x.toLocaleString('en-US'), yLabel: 'Ionization energy (kJ/mol)', grid: true }),
      ...v.map((e, i) => {
        const cls: Cls = i < 2 ? 'fig-accent' : 'fig-accent-2'
        const x = f.sx(i + 0.5)
        return g(cls, rect(x - 28, f.sy(e), 56, f.B - f.sy(e), { fill: 'soft', opacity: 0.35, w: 1.4 })) + text(x, f.sy(e) - 6, e.toLocaleString('en-US'), { size: 10.5 }) + text(x, f.B + 16, `IE${'₁₂₃₄'[i]}`, { size: 11, bold: true })
      }),
      text(f.sx(1), f.sy(3200), '3s valence', { size: 10.5, cls: 'fig-accent' }),
      text(f.sx(1), f.sy(3200) + 13, 'electrons', { size: 10.5, cls: 'fig-accent' }),
      text(f.sx(2.5) - 36, f.sy(9600), 'big jump: now removing', { size: 10.5, anchor: 'end', cls: 'fig-accent-2' }),
      text(f.sx(2.5) - 36, f.sy(9600) + 13, 'core 2p electrons', { size: 10.5, anchor: 'end', cls: 'fig-accent-2' }),
    ),
    alt: 'Bar chart of the first four ionization energies of magnesium: 738, 1,451, 7,733 and 10,543 kJ/mol. The first two bars, for the two 3s valence electrons, are short. The third bar jumps more than five times higher, because it removes a core 2p electron.',
    caption: 'The big jump comes after $IE_2$, so magnesium has 2 valence electrons.',
    size: 'md',
  }
})()

/** pt6-isoelectronic: the lesson's 10-electron series, circles to scale. */
export const isoelectronicFig: LessonFigureSpec = (() => {
  const d: [string, number, number][] = [['N³⁻', 7, 146], ['O²⁻', 8, 140], ['F⁻', 9, 133], ['Na⁺', 11, 95], ['Mg²⁺', 12, 65], ['Al³⁺', 13, 50]]
  const k = 0.2
  let x = 20
  let s = ''
  for (const [sp, p, r] of d) {
    const R = r * k
    const cx = x + R
    s += g(p < 10 ? 'fig-accent' : 'fig-accent-2', circle(cx, 70, R, { fill: 'soft', opacity: 0.2, w: 1.4 }))
    s += text(cx, 75, sp, { size: 12, bold: true })
    s += text(cx, 120, `${p} p⁺`, { size: 10 })
    s += text(cx, 134, `${r} pm`, { size: 10, cls: 'fig-muted' })
    x += 2 * R + 16
  }
  return {
    svg: svg(r1(x + 4), 152, s, text(x / 2, 16, 'all have 10 electrons', { size: 10.5, cls: 'fig-muted' })),
    alt: 'Six ions with 10 electrons each, drawn as circles to scale: N3 minus (7 protons, 146 pm), O2 minus (8 protons, 140 pm), F minus (9 protons, 133 pm), Na plus (11 protons, 95 pm), Mg2 plus (12 protons, 65 pm) and Al3 plus (13 protons, 50 pm). The circles shrink steadily as the proton count rises.',
    caption: 'Same electrons, more protons: a smaller particle.',
    size: 'md',
  }
})()

// ── States of matter, gases, IMFs ───────────────────────────────────────

/** sm1-phases-particle-motion: solid, liquid and gas particle sketches. */
export const phasesParticlesFig: LessonFigureSpec = (() => {
  const boxW = 140
  const panel = (x: number, title: string, pts: Pt[], motion: string) =>
    text(x + boxW / 2, 18, title, { size: 12, bold: true }) +
    rect(x, 28, boxW, 130, { w: 1.6 }) +
    g('fig-accent', ...pts.map(([px, py]) => circle(px, py, 8, { fill: 'soft', opacity: 0.35, w: 1.3 }))) +
    text(x + boxW / 2, 176, motion, { size: 10.5, cls: 'fig-muted' })
  const solid: Pt[] = []
  for (let i = 0; i < 7; i++) for (let j = 0; j < 4; j++) solid.push([10 + 18 + i * 17.5, 28 + 76 + j * 17.5])
  const rand = rng(3)
  const liquid: Pt[] = []
  for (let i = 0; i < 7; i++) for (let j = 0; j < 4; j++) liquid.push([170 + 18 + i * 17.5 + (rand() - 0.5) * 5 + (j % 2) * 4, 28 + 74 + j * 17 + (rand() - 0.5) * 5])
  const liquidOk = liquid.filter((p, i) => i !== 5 && i !== 17 && i !== 23)
  const gas = scatter(6, 352, 42, 116, 102, 34, 17)
  return {
    svg: svg(
      490,
      186,
      panel(10, 'Solid', solid.slice(0, 28), 'fixed lattice, vibrate'),
      panel(170, 'Liquid', liquidOk, 'close, slide past'),
      panel(340, 'Gas', gas, 'far apart, fast'),
      g('fig-accent-2', ...gas.map(([px, py], i) => {
        const a = (i * 2.3 + 0.7) % (2 * Math.PI)
        return arrow(px + 10 * Math.cos(a), py + 10 * Math.sin(a), px + 26 * Math.cos(a), py + 26 * Math.sin(a), { w: 1.3, size: 5 })
      })),
    ),
    alt: 'Three boxes of particles. Solid: particles packed in a regular grid at the bottom of the box. Liquid: about as many particles, still touching and at the bottom, but in an irregular arrangement with a few gaps. Gas: only a few particles spread far apart through the whole box, each with an arrow showing fast straight-line motion in a random direction.',
    caption: 'Solids and liquids are both condensed (particles touching); a gas is mostly empty space.',
    size: 'md',
  }
})()

/** Maxwell-Boltzmann speed distribution, M in kg/mol. */
const mbSpeed = (v: number, M: number, T: number) => {
  const a = M / (2 * 8.314 * T)
  return 4 * Math.PI * (a / Math.PI) ** 1.5 * v * v * Math.exp(-a * v * v)
}

/** sm1-maxwell-boltzmann: effect of temperature (N₂) and of molar mass (300 K). */
export const mbSpeedFig: LessonFigureSpec = (() => {
  const panel = (x0: number, title: string, curves: [number, number, string, Cls, string][], xMax: number, yMax: number) => {
    const f = frame({ L: x0 + 30, R: x0 + 228, T: 34, B: 190 }, [0, xMax], [0, yMax])
    let s = text(x0 + 128, 16, title, { size: 12, bold: true })
    s += axes(f, { xTicks: ticks(0, xMax, 1000), yAxis: true, size: 9 }) + text((f.L + f.R) / 2, f.B + 30, 'Molecular speed (m/s)', { size: 10 })
    s += text(x0 + 14, (f.T + f.B) / 2, 'Fraction of molecules', { size: 9.5, rotate: -90 })
    for (const [M, T, lab, cls, dash] of curves) {
      const fn = (v: number) => mbSpeed(v, M, T)
      const vmp = Math.sqrt((2 * 8.314 * T) / M)
      s += curve(f, fn, { cls, w: 2.3, dash })
      s += text(f.sx(vmp) + 6, f.sy(fn(vmp)) - 5, lab, { size: 10, anchor: 'start', cls })
    }
    return s
  }
  return {
    svg: svg(
      500,
      232,
      panel(0, 'N₂ at two temperatures', [[0.028, 300, '300 K', 'fig-accent', ''], [0.028, 1000, '1000 K', 'fig-accent-2', '6 4']], 2000, 0.0022),
      panel(250, 'Different gases at 300 K', [[0.044, 300, 'CO₂', 'fig-accent', ''], [0.028, 300, 'N₂', '', '3 3'], [0.004, 300, 'He', 'fig-accent-2', '6 4']], 3000, 0.0027),
    ),
    alt: 'Two graphs of the fraction of molecules versus molecular speed, computed from the Maxwell-Boltzmann distribution. Left: nitrogen at 300 K has a tall peak near 420 m/s; at 1000 K the curve is lower, broader, and peaks near 770 m/s. Right: at 300 K, carbon dioxide (heaviest) has the tallest, narrowest curve, peaking near 340 m/s; nitrogen peaks near 420 m/s; helium (lightest) has a very low, broad curve peaking near 1100 m/s.',
    caption: 'Higher temperature or lower molar mass: a broader, flatter curve shifted to higher speeds. The area under each curve is the same.',
    size: 'lg',
  }
})()

/** gl2-boyles: P vs V at constant T, through the lesson's two states. */
export const boyleFig: LessonFigureSpec = (() => {
  const f = frame({ L: 52, R: 400, T: 20, B: 210 }, [0, 8], [0, 5])
  return {
    svg: svg(
      420,
      262,
      axes(f, { xTicks: ticks(0, 8, 1), yTicks: ticks(0, 5, 1), xLabel: 'Volume, V (L)', yLabel: 'Pressure, P (atm)', grid: true }),
      curve(f, (V) => 4 / V, { a: 0.8, b: 8, cls: 'fig-accent', w: 2.6 }),
      g('fig-accent-2', dot(f.sx(4), f.sy(1), 4.5), dot(f.sx(2), f.sy(2), 4.5)),
      text(f.sx(4) + 7, f.sy(1) - 7, '4.00 L, 1.00 atm', { size: 10.5, anchor: 'start', cls: 'fig-accent-2' }),
      text(f.sx(2) + 7, f.sy(2) - 7, '2.00 L, 2.00 atm', { size: 10.5, anchor: 'start', cls: 'fig-accent-2' }),
      text(f.sx(6.5), f.sy(2.2), 'PV = 4.00 L·atm', { size: 10.5, cls: 'fig-accent' }),
    ),
    alt: 'Graph of pressure in atmospheres versus volume in liters at constant temperature: a curve that falls steeply at small volumes and flattens at large volumes (an inverse relationship, PV = 4.00 L·atm). Two points are marked: 4.00 L at 1.00 atm and 2.00 L at 2.00 atm.',
    caption: "Boyle's law: halve the volume and the pressure doubles.",
    size: 'md',
  }
})()

/** gl2-charles: V vs T (K) at constant P, extrapolated to 0 K. */
export const charlesFig: LessonFigureSpec = (() => {
  const f = frame({ L: 52, R: 400, T: 20, B: 210 }, [0, 400], [0, 3.5])
  const V = (T: number) => (2.5 / 293.15) * T
  return {
    svg: svg(
      420,
      262,
      axes(f, { xTicks: ticks(0, 400, 50), yTicks: ticks(0, 3.5, 0.5), yFmt: (v) => v.toFixed(1), xLabel: 'Temperature, T (K)', yLabel: 'Volume, V (L)', grid: true }),
      curve(f, V, { a: 0, b: 230, cls: 'fig-accent', w: 2, dash: '5 4' }),
      curve(f, V, { a: 230, b: 400, cls: 'fig-accent', w: 2.6 }),
      g('fig-accent-2', dot(f.sx(293.15), f.sy(2.5), 4.5), dot(f.sx(353.15), f.sy(3.01), 4.5)),
      text(f.sx(293.15) + 8, f.sy(2.5) + 14, '20 °C: 2.50 L', { size: 10.5, anchor: 'start', cls: 'fig-accent-2' }),
      text(f.sx(353.15) - 7, f.sy(3.01) - 6, '80 °C: 3.01 L', { size: 10.5, anchor: 'end', cls: 'fig-accent-2' }),
      text(f.sx(120), f.sy(0.3), 'line reaches V = 0 at 0 K (−273 °C)', { size: 10, anchor: 'start', cls: 'fig-muted' }),
    ),
    alt: 'Graph of volume in liters versus temperature in kelvins at constant pressure: a straight line through the origin. The balloon example is marked at 293 K (20 degrees C), 2.50 L and at 353 K (80 degrees C), 3.01 L. A dashed extension of the line reaches zero volume at 0 K, minus 273 degrees C.',
    caption: "Charles's law: V is proportional to T only on the kelvin scale.",
    size: 'md',
  }
})()

/** sm4-heating-curve: 1 mol water, −20 °C to 120 °C, drawn to scale from the lesson's numbers. */
export const heatingCurveFig: LessonFigureSpec = (() => {
  const q = [0, 753, 6763, 14293, 54993, 55717].map((x) => x / 1000)
  const T = [-20, 0, 0, 100, 100, 120]
  const f = frame({ L: 56, R: 420, T: 24, B: 210 }, [0, 58], [-30, 130])
  const pts: Pt[] = q.map((x, i) => [f.sx(x), f.sy(T[i])])
  const lab = (x: number, y: number, s: string, anchor: 'start' | 'middle' | 'end' = 'middle', cls: Cls = '') => text(f.sx(x), f.sy(y), s, { size: 10, anchor, cls })
  return {
    svg: svg(
      440,
      262,
      axes(f, { xTicks: ticks(0, 55, 5), yTicks: ticks(-20, 120, 20), xLabel: 'Heat added (kJ)', yLabel: 'Temperature (°C)', grid: true }),
      polyline(pts, { cls: 'fig-accent', w: 2.8 }),
      lab(1.0, -24, '1 (ice)', 'start', 'fig-accent-2'),
      lab(1.5, -12, '2: melting, 6.01 kJ', 'start', 'fig-accent-2'),
      lab(11.5, 30, '3: liquid', 'start', 'fig-accent-2'),
      lab(34.6, 106, '4: boiling, 40.7 kJ', 'middle', 'fig-accent-2'),
      lab(54.5, 113, '5: steam', 'end', 'fig-accent-2'),
    ),
    alt: 'Heating curve of 1 mole of water drawn to scale, temperature versus heat added in kJ. Region 1: ice warms from minus 20 to 0 degrees C using only 0.75 kJ, a very short steep segment. Region 2: a flat plateau at 0 degrees C, 6.01 kJ wide, for melting. Region 3: liquid water warms from 0 to 100 degrees C over 7.5 kJ. Region 4: a long flat plateau at 100 degrees C, 40.7 kJ wide, for boiling. Region 5: steam warms to 120 degrees C over 0.72 kJ. Total 55.7 kJ.',
    caption: 'Drawn to scale from the worked calculation below: the boiling plateau is almost seven times as long as the melting plateau.',
    size: 'md',
  }
})()

/** sm3-vapor-pressure: vapor pressure vs temperature from Antoine equations, normal boiling points at 760 torr. */
export const vaporPressureFig: LessonFigureSpec = (() => {
  const antoine = (A: number, B: number, C: number) => (t: number) => 10 ** (A - B / (C + t))
  const ether = antoine(6.92032, 1064.07, 228.8)
  const ethanol = antoine(8.20417, 1642.89, 230.3)
  const water = antoine(8.07131, 1730.63, 233.426)
  const f = frame({ L: 56, R: 410, T: 20, B: 210 }, [0, 110], [0, 1000])
  const bp = (t: number, cls: Cls) =>
    g(cls, dot(f.sx(t), f.sy(760), 4.5)) + vGuide(f, t, 760, { cls: 'fig-muted' }) + text(f.sx(t) + 4, f.sy(700), `${t} °C`, { size: 9.5, anchor: 'start', cls })
  return {
    svg: svg(
      430,
      262,
      axes(f, { xTicks: ticks(0, 110, 10), yTicks: ticks(0, 1000, 200), xLabel: 'Temperature (°C)', yLabel: 'Vapor pressure (torr)', grid: true }),
      line(f.L, f.sy(760), f.R, f.sy(760), { w: 1.4, dash: '6 3' }),
      text(f.L + 4, f.sy(760) - 5, '760 torr = 1 atm', { size: 10, anchor: 'start' }),
      clipCurve(f, ether, { cls: 'fig-accent-2', w: 2.5 }),
      clipCurve(f, ethanol, { cls: '', w: 2.5, dash: '6 3' }),
      clipCurve(f, water, { cls: 'fig-accent', w: 2.5 }),
      bp(34.6, 'fig-accent-2'),
      bp(78.4, ''),
      bp(100, 'fig-accent'),
      text(f.sx(44), f.sy(940), 'diethyl ether', { size: 10.5, anchor: 'start', cls: 'fig-accent-2' }),
      text(f.sx(82), f.sy(940), 'ethanol', { size: 10.5, anchor: 'end' }),
      text(f.sx(104), f.sy(940), 'water', { size: 10.5, anchor: 'end', cls: 'fig-accent' }),
    ),
    alt: 'Vapor pressure in torr versus temperature in degrees C for three liquids, computed from measured data. Each curve rises more and more steeply with temperature. Diethyl ether, with the weakest intermolecular forces, has the highest vapor pressure and reaches 760 torr (1 atm, its normal boiling point) at 34.6 degrees C. Ethanol reaches 760 torr at 78.4 degrees C. Water, with hydrogen bonding, has the lowest vapor pressure and reaches 760 torr at 100 degrees C.',
    caption: 'Weaker IMFs, higher vapor pressure at every temperature, and a lower normal boiling point.',
    size: 'md',
  }
})()

/** if-hb-water-anomalies: boiling points of the group 14–17 hydrides (measured values). */
export const hydrideBoilingFig: LessonFigureSpec = (() => {
  const series: { name: string; f: string[]; bp: number[]; cls: Cls; dash: string }[] = [
    { name: 'Group 16', f: ['H₂O', 'H₂S', 'H₂Se', 'H₂Te'], bp: [100, -60.3, -41.3, -2], cls: 'fig-accent-2', dash: '' },
    { name: 'Group 17', f: ['HF', 'HCl', 'HBr', 'HI'], bp: [19.5, -85.1, -66.8, -35.4], cls: 'fig-accent', dash: '' },
    { name: 'Group 15', f: ['NH₃', 'PH₃', 'AsH₃', 'SbH₃'], bp: [-33.3, -87.7, -62.5, -17], cls: '', dash: '5 3' },
    { name: 'Group 14', f: ['CH₄', 'SiH₄', 'GeH₄', 'SnH₄'], bp: [-161.5, -111.9, -88.5, -52], cls: 'fig-muted', dash: '2 3' },
  ]
  const f = frame({ L: 60, R: 360, T: 20, B: 220 }, [1.4, 5.3], [-180, 120])
  // right-end labels: keep at least 13 px apart
  const ends = series.map((sr, i) => ({ i, y: f.sy(sr.bp[3]) + 4 })).sort((a, b) => a.y - b.y)
  for (let k = 1; k < ends.length; k++) if (ends[k].y - ends[k - 1].y < 13) ends[k].y = ends[k - 1].y + 13
  const endY = new Map(ends.map((e) => [e.i, e.y]))
  let s = axes(f, { xTicks: [2, 3, 4, 5], yTicks: ticks(-160, 100, 40), xLabel: 'Period of the central atom', yLabel: 'Boiling point (°C)', grid: true })
  for (const [si, sr] of series.entries()) {
    const pts: Pt[] = sr.bp.map((b, i) => [f.sx(i + 2), f.sy(b)])
    s += polyline(pts, { cls: sr.cls, w: 2.2, dash: sr.dash })
    s += g(sr.cls, ...pts.map(([x, y]) => dot(x, y, 3.8)))
    s += text(f.sx(2) - 8, f.sy(sr.bp[0]) + 4, sr.f[0], { size: 10, anchor: 'end', cls: sr.cls })
    s += text(f.sx(5) + 8, endY.get(si) ?? 0, `${sr.name} (${sr.f[3]})`, { size: 10, anchor: 'start', cls: sr.cls })
  }
  return {
    svg: svg(480, 262, s),
    alt: 'Boiling points of the hydrides of groups 14 to 17 plotted against the period of the central atom. Group 14 (CH4, SiH4, GeH4, SnH4) rises steadily from minus 162 to minus 52 degrees C, as expected from increasing London dispersion forces. Groups 15, 16 and 17 follow the same rising trend from period 3 to 5, but their period 2 members break it: NH3 (minus 33), HF (20) and especially H2O (100 degrees C) boil far higher than the next hydride down, because they hydrogen bond. H2S boils at minus 60 degrees C.',
    caption: 'Measured boiling points: hydrogen bonding makes $NH_3$, $HF$ and above all $H_2O$ break the trend.',
    size: 'md',
  }
})()

/** cb2-energy-length: potential energy vs internuclear distance for C–C, C=C and C≡C. */
export const bondEnergyCurveFig: LessonFigureSpec = (() => {
  const morse = (De: number, re: number, a: number) => (r: number) => De * ((1 - Math.exp(-a * (r - re))) ** 2 - 1)
  const f = frame({ L: 60, R: 420, T: 20, B: 220 }, [80, 330], [-950, 350])
  const bonds: [string, number, number, number, Cls, string][] = [
    ['C–C', 347, 154, 0.02, 'fig-muted', ''],
    ['C=C', 614, 134, 0.022, 'fig-accent', '6 3'],
    ['C≡C', 839, 120, 0.024, 'fig-accent-2', ''],
  ]
  let s = axes(f, { xTicks: ticks(100, 320, 50), yTicks: ticks(-800, 200, 200), xLabel: 'Distance between nuclei (pm)', yLabel: 'Potential energy (kJ/mol)', grid: true })
  s += line(f.L, f.sy(0), f.R, f.sy(0), { w: 1.2 })
  for (const [name, De, re, a, cls, dash] of bonds) {
    const V = morse(De, re, a)
    s += clipCurve(f, V, { a: re - 50, b: 330, cls, w: 2.4, dash, steps: 400 })
    s += g(cls, dot(f.sx(re), f.sy(-De), 4), line(f.sx(re) + 6, f.sy(-De), f.R, f.sy(-De), { w: 1, dash: '1 3' }))
    s += text(f.R - 2, f.sy(-De) - 5, `${name}: ${re} pm, ${De} kJ/mol`, { size: 10, anchor: 'end', cls })
  }
  s += text(f.R - 4, f.sy(0) - 6, 'separate atoms (E = 0)', { size: 10, anchor: 'end', cls: 'fig-muted' })
  return {
    svg: svg(440, 268, s),
    alt: 'Potential energy versus distance between the two carbon nuclei for a single, double and triple carbon-carbon bond. Each curve is high at very short distances (nuclear repulsion), dips to a minimum, and rises toward zero (separated atoms) at large distances. The minimum gives the bond length and the depth gives the bond energy: C–C at 154 pm and minus 347 kJ/mol, C=C at 134 pm and minus 614 kJ/mol, C≡C at 120 pm and minus 839 kJ/mol. More bonds: a deeper, closer minimum.',
    caption: 'Bond length = distance at the energy minimum; bond energy = depth of the well. Curve shapes are illustrative; the minima are the table values.',
    size: 'md',
  }
})()

/** if-hb-requirements: a hydrogen bond between two water molecules. */
export const hydrogenBondFig: LessonFigureSpec = (() => {
  const atom = (x: number, y: number, el: string, big: boolean, cls: Cls = '') =>
    g(cls, circle(x, y, big ? 17 : 11, { fill: big ? 'soft' : 'bg', opacity: 0.3, w: 1.5 }), text(x, y + 4.5, el, { size: big ? 13 : 11, bold: true }))
  const bond = (a: Pt, b: Pt, ra: number, rb: number) => {
    const d = Math.hypot(b[0] - a[0], b[1] - a[1])
    const ux = (b[0] - a[0]) / d
    const uy = (b[1] - a[1]) / d
    return line(a[0] + ux * ra, a[1] + uy * ra, b[0] - ux * rb, b[1] - uy * rb, { w: 2.6 })
  }
  const O1: Pt = [90, 110]
  const H1a: Pt = [150, 110]
  const H1b: Pt = [75, 52]
  const O2: Pt = [250, 110]
  const H2a: Pt = [282, 154]
  const H2b: Pt = [282, 66]
  return {
    svg: svg(
      380,
      200,
      bond(O1, H1a, 17, 11),
      bond(O1, H1b, 17, 11),
      bond(O2, H2a, 17, 11),
      bond(O2, H2b, 17, 11),
      g('fig-accent-2', line(H1a[0] + 12, 110, O2[0] - 19, 110, { w: 2.4, dash: '3 4' })),
      text(194, 100, 'H-bond', { size: 11, cls: 'fig-accent-2', bold: true }),
      atom(...O1, 'O', true, 'fig-accent'),
      atom(...H1a, 'H', false),
      atom(...H1b, 'H', false),
      atom(...O2, 'O', true, 'fig-accent'),
      atom(...H2a, 'H', false),
      atom(...H2b, 'H', false),
      g(
        'fig-accent',
        ...[145, 215].map((deg) => {
          const a = (deg * Math.PI) / 180
          const cx = O2[0] + Math.cos(a) * 24
          const cy = O2[1] - Math.sin(a) * 24
          return dot(cx - Math.sin(a) * 3.5, cy - Math.cos(a) * 3.5, 2.3) + dot(cx + Math.sin(a) * 3.5, cy + Math.cos(a) * 3.5, 2.3)
        }),
      ),
      text(150, 140, 'δ+', { size: 11 }),
      text(234, 146, 'δ−', { size: 11 }),
      text(90, 160, 'donor: H on O', { size: 10.5 }),
      text(250, 190, 'acceptor: lone pair on O', { size: 10.5 }),
      text(8, 194, 'covalent bonds: solid', { size: 9.5, anchor: 'start', cls: 'fig-muted' }),
    ),
    alt: 'Two water molecules. In the left molecule, one O–H bond points straight at the oxygen of the right molecule. A dotted line labelled H-bond joins that partially positive hydrogen (the donor, an H bonded to O) to the partially negative oxygen of the right molecule, which has lone pairs (the acceptor). The O–H covalent bonds inside each molecule are drawn as solid lines.',
    caption: 'A hydrogen bond needs an H on N, O or F (donor) lined up with a lone pair on N, O or F of another molecule (acceptor).',
    size: 'md',
  }
})()

// ── Molecular shape ─────────────────────────────────────────────────────

/** vg-4-2: steric number 4, with 0, 1 and 2 lone pairs. */
export const vseprSN4Fig: LessonFigureSpec = (() => {
  const atomT = (x: number, y: number, el: string, big = false) => g('', circle(x, y, big ? 14 : 10, { fill: 'bg', w: 1.3 }), text(x, y + (big ? 5 : 4), el, { size: big ? 13 : 11, bold: big }))
  const plain = (c: Pt, p: Pt) => line(c[0], c[1], p[0], p[1], { w: 2.4 })
  const wedge = (c: Pt, p: Pt) => {
    const d = Math.hypot(p[0] - c[0], p[1] - c[1])
    const nx = -(p[1] - c[1]) / d
    const ny = (p[0] - c[0]) / d
    return polygon([c, [p[0] + nx * 5, p[1] + ny * 5], [p[0] - nx * 5, p[1] - ny * 5]], { fill: 'solid', noStroke: true })
  }
  const dash = (c: Pt, p: Pt) => {
    let s = ''
    for (let i = 1; i <= 6; i++) {
      const t = i / 7
      const x = c[0] + (p[0] - c[0]) * t
      const y = c[1] + (p[1] - c[1]) * t
      const d = Math.hypot(p[0] - c[0], p[1] - c[1])
      const w = 1 + 4 * t
      const nx = (-(p[1] - c[1]) / d) * w
      const ny = ((p[0] - c[0]) / d) * w
      s += line(x - nx, y - ny, x + nx, y + ny, { w: 1.3 })
    }
    return s
  }
  const lone = (c: Pt, ang: number) => {
    const a = (ang * Math.PI) / 180
    const cx = c[0] + Math.cos(a) * 30
    const cy = c[1] - Math.sin(a) * 30
    return g('fig-accent', `<ellipse cx="${r1(cx)}" cy="${r1(cy)}" rx="16" ry="10" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-width="1.3" transform="rotate(${r1(-ang)} ${r1(cx)} ${r1(cy)})"/>`, dot(cx - 4 * Math.sin(a), cy - 4 * Math.cos(a), 2.2), dot(cx + 4 * Math.sin(a), cy + 4 * Math.cos(a), 2.2))
  }
  const C1: Pt = [85, 100]
  const C2: Pt = [255, 100]
  const C3: Pt = [425, 100]
  // geometry: up, lower-left (in plane), lower-right wedge/dash
  const up = (c: Pt): Pt => [c[0], c[1] - 50]
  const ll = (c: Pt): Pt => [c[0] - 46, c[1] + 26]
  const lrW = (c: Pt): Pt => [c[0] + 40, c[1] + 36]
  const lrD = (c: Pt): Pt => [c[0] + 52, c[1] + 12]
  return {
    svg: svg(
      510,
      220,
      plain(C1, up(C1)), plain(C1, ll(C1)), wedge(C1, lrW(C1)), dash(C1, lrD(C1)),
      atomT(...C1, 'C', true), atomT(...up(C1), 'H'), atomT(...ll(C1), 'H'), atomT(...lrW(C1), 'H'), atomT(...lrD(C1), 'H'),
      lone(C2, 90), plain(C2, ll(C2)), wedge(C2, lrW(C2)), dash(C2, lrD(C2)),
      atomT(...C2, 'N', true), atomT(...ll(C2), 'H'), atomT(...lrW(C2), 'H'), atomT(...lrD(C2), 'H'),
      lone(C3, 125), lone(C3, 55), plain(C3, ll(C3)), plain(C3, [C3[0] + 46, C3[1] + 26]),
      atomT(...C3, 'O', true), atomT(...ll(C3), 'H'), atomT(C3[0] + 46, C3[1] + 26, 'H'),
      ...[[85, 'CH₄', 'tetrahedral', '109.5°'], [255, 'NH₃', 'trigonal pyramidal', '≈107°'], [425, 'H₂O', 'bent', '≈104.5°']].map(
        ([x, f, shape, ang]) => text(x as number, 172, f as string, { size: 12.5, bold: true }) + text(x as number, 188, shape as string, { size: 10.5 }) + text(x as number, 204, `H–X–H ${ang}`, { size: 10.5, cls: 'fig-accent-2' }),
      ),
    ),
    alt: 'Three molecules that all have four electron domains around the central atom. CH4: four bonds and no lone pairs, tetrahedral, 109.5 degree angles, drawn with one wedge bond toward the viewer and one dashed bond away. NH3: three bonds and one lone pair on top, trigonal pyramidal, about 107 degrees. H2O: two bonds and two lone pairs, bent, about 104.5 degrees.',
    caption: 'Wedge = toward you, dashes = away from you. Each lone pair squeezes the bond angle a little more.',
    size: 'md',
  }
})()

/** vg-6-2: bond dipoles cancel in CO₂ but not in H₂O. */
export const dipoleCancelFig: LessonFigureSpec = (() => {
  const atomT = (x: number, y: number, el: string) => g('', circle(x, y, 14, { fill: 'bg', w: 1.3 }), text(x, y + 5, el, { size: 13, bold: true }))
  // dipole arrows point toward the more electronegative atom (O)
  const dip = (x1: number, y1: number, x2: number, y2: number) => g('fig-accent-2', arrow(x1, y1, x2, y2, { w: 2, size: 7 }), line(x1 + (y2 - y1) * 0.0, y1, x1, y1, { w: 1 }))
  return {
    svg: svg(
      480,
      200,
      text(120, 20, 'CO₂: linear, nonpolar', { size: 12, bold: true }),
      line(52, 90, 188, 90, { w: 2.4 }),
      line(52, 96, 188, 96, { w: 1.2, cls: 'fig-muted' }),
      atomT(50, 93, 'O'), atomT(120, 93, 'C'), atomT(190, 93, 'O'),
      dip(108, 62, 62, 62), dip(132, 62, 178, 62),
      text(120, 140, 'equal dipoles, opposite directions', { size: 10.5 }),
      text(120, 156, 'net dipole = 0', { size: 11, bold: true }),
      text(360, 20, 'H₂O: bent, polar', { size: 12, bold: true }),
      line(360, 70, 318, 116, { w: 2.4 }), line(360, 70, 402, 116, { w: 2.4 }),
      atomT(360, 70, 'O'), atomT(318, 118, 'H'), atomT(402, 118, 'H'),
      dip(300, 100, 330, 66), dip(420, 100, 390, 66),
      g('fig-accent', arrow(360, 170, 360, 132, { w: 3, size: 9 })),
      text(372, 160, 'net dipole', { size: 11, anchor: 'start', cls: 'fig-accent', bold: true }),
    ),
    alt: 'Left: carbon dioxide, O=C=O in a straight line. Each C=O bond dipole arrow points outward toward an oxygen; the two equal arrows point in opposite directions and cancel, so the net dipole is zero and the molecule is nonpolar. Right: water, bent. Each O–H bond dipole points from H toward O; both point partly upward, so they add to a net dipole pointing toward the oxygen and the molecule is polar.',
    caption: 'Dipole arrows point toward the more electronegative atom. Symmetry decides whether they cancel.',
    size: 'md',
  }
})()

// ── Solutions and reactions at the particle level ──────────────────────

/** A water molecule: O at (x, y), the two H atoms spread ±52° about `deg` (direction the H's point). */
function water(x: number, y: number, deg: number, s = 1): string {
  const parts: string[] = []
  for (const off of [-52.25, 52.25]) {
    const a = ((deg + off) * Math.PI) / 180
    const hx = x + Math.cos(a) * 13 * s
    const hy = y - Math.sin(a) * 13 * s
    parts.push(line(x, y, hx, hy, { w: 1.4 }) + circle(hx, hy, 4.5 * s, { fill: 'bg', w: 1.2 }))
  }
  return parts.join('') + g('fig-accent', circle(x, y, 7.5 * s, { fill: 'soft', opacity: 0.45, w: 1.3 }))
}

/** ss4-interactions: water oxygens face the cation; water hydrogens face the anion. */
export const hydrationFig: LessonFigureSpec = (() => {
  const shell = (cx: number, cy: number, cation: boolean) => {
    let s = ''
    for (let k = 0; k < 6; k++) {
      const th = (k * 60 + 30) * (Math.PI / 180)
      const d = cation ? 38 : 44
      const ox = cx + Math.cos(th) * d
      const oy = cy - Math.sin(th) * d
      const outward = (k * 60 + 30) % 360
      // cation: H's point away from the ion; anion: one O–H bond points at the ion
      s += water(ox, oy, cation ? outward : outward + 180 - 52.25)
    }
    return s
  }
  return {
    svg: svg(
      460,
      200,
      shell(115, 95, true),
      particle(115, 95, 17, 'Na⁺', { cls: 'fig-accent-2', filled: true, size: 12 }),
      shell(345, 95, false),
      particle(345, 95, 22, 'Cl⁻', { size: 12 }),
      text(115, 172, 'O end (δ−) faces the cation', { size: 11 }),
      text(345, 172, 'H end (δ+) faces the anion', { size: 11 }),
      g('fig-accent', circle(150, 194, 5, { fill: 'soft', opacity: 0.45, w: 1.2 })),
      text(160, 197, '= O', { size: 9.5, anchor: 'start' }),
      circle(200, 194, 4, { fill: 'bg', w: 1.2 }),
      text(209, 197, '= H', { size: 9.5, anchor: 'start' }),
    ),
    alt: 'Two hydrated ions. Left: a sodium ion surrounded by six water molecules, each with its oxygen atom (partial negative) pointing toward the ion and its two hydrogens pointing away. Right: a larger chloride ion surrounded by six water molecules, each with one hydrogen atom (partial positive) pointing toward the ion and the oxygen pointing away.',
    caption: 'Ion–dipole attraction: opposite partial charges face each other.',
    size: 'md',
  }
})()

/** ni4-particle-view: AgNO₃(aq) + NaCl(aq), 6 Ag⁺ and 4 Cl⁻. */
export const precipitationParticlesFig: LessonFigureSpec = (() => {
  const ag = (p: Pt) => particle(p[0], p[1], 10, 'Ag⁺', { cls: 'fig-accent', filled: true, size: 7.5 })
  const no3 = (p: Pt) => particle(p[0], p[1], 10, 'NO₃⁻', { size: 6.5 })
  const na = (p: Pt) => particle(p[0], p[1], 10, 'Na⁺', { cls: 'fig-muted', size: 7.5 })
  const cl = (p: Pt) => particle(p[0], p[1], 10, 'Cl⁻', { cls: 'fig-accent-2', filled: true, size: 7.5 })
  const b1 = scatter(12, 28, 66, 96, 104, 23, 41)
  const b2 = scatter(8, 188, 66, 96, 104, 25, 43)
  const b3 = scatter(12, 360, 64, 160, 68, 22, 47)
  if (b1.length < 12 || b2.length < 8 || b3.length < 12) throw new Error('precipitationParticlesFig: could not place all ions')
  // AgCl solid: 4 Ag⁺ + 4 Cl⁻ packed at the bottom (2 rows × 4, alternating)
  let solid = ''
  for (let r = 0; r < 2; r++)
    for (let c = 0; c < 4; c++) {
      const p: Pt = [408.5 + c * 21, 174 - r * 21]
      solid += (r + c) % 2 ? cl(p) : ag(p)
    }
  return {
    svg: svg(
      560,
      226,
      text(76, 18, 'AgNO₃(aq)', { size: 11.5, bold: true }),
      text(236, 18, 'NaCl(aq)', { size: 11.5, bold: true }),
      text(440, 18, 'After mixing', { size: 11.5, bold: true }),
      beaker(14, 36, 124, 150, 0.9),
      beaker(174, 36, 124, 150, 0.9),
      beaker(344, 36, 192, 150, 0.9),
      arrow(306, 110, 336, 110, { w: 1.8 }),
      ...b1.map((p, i) => (i % 2 ? no3(p) : ag(p))),
      ...b2.map((p, i) => (i % 2 ? cl(p) : na(p))),
      ...b3.map((p, i) => (i < 2 ? ag(p) : i < 8 ? no3(p) : na(p))),
      solid,
      text(440, 200, 'AgCl(s) at the bottom; 2 Ag⁺ left over', { size: 10.5 }),
      text(440, 215, 'Na⁺ and NO₃⁻ unchanged: spectators', { size: 10.5, cls: 'fig-muted' }),
      text(76, 202, '6 Ag⁺, 6 NO₃⁻', { size: 10.5 }),
      text(236, 202, '4 Na⁺, 4 Cl⁻', { size: 10.5 }),
    ),
    alt: 'Particle diagram of precipitation. Beaker 1: 6 silver ions and 6 nitrate ions spread apart in water. Beaker 2: 4 sodium ions and 4 chloride ions spread apart. After mixing: 4 silver ions and 4 chloride ions are packed together as solid AgCl at the bottom of the beaker, 2 silver ions remain dissolved because chloride was limiting, and all 6 nitrate and 4 sodium ions remain separate in solution as spectators.',
    caption: 'Ions packed together are the solid; ions spread apart are still $(aq)$.',
    size: 'lg',
  }
})()

/** sl3-method: 2 H₂ + O₂ → 2 H₂O with 6 H₂ and 4 O₂ (the lesson's 3.0 : 2.0 mol ratio). */
export const limitingReactantParticlesFig: LessonFigureSpec = (() => {
  const H = (x: number, y: number) => circle(x, y, 6, { fill: 'bg', w: 1.3 })
  const O = (x: number, y: number) => g('fig-accent-2', circle(x, y, 9, { fill: 'soft', opacity: 0.4, w: 1.3 }))
  const h2 = (p: Pt) => H(p[0] - 5, p[1]) + H(p[0] + 5, p[1])
  const o2 = (p: Pt) => O(p[0] - 7, p[1]) + O(p[0] + 7, p[1])
  const h2o = (p: Pt) => H(p[0] - 10, p[1] + 7) + H(p[0] + 10, p[1] + 7) + O(p[0], p[1])
  const before = scatter(10, 42, 48, 148, 118, 34, 61)
  const after = scatter(7, 304, 48, 144, 118, 38, 67)
  if (before.length < 10 || after.length < 7) throw new Error('limitingReactantParticlesFig: could not place all molecules')
  return {
    svg: svg(
      500,
      226,
      text(115, 18, 'Before: 6 H₂ + 4 O₂', { size: 12, bold: true }),
      text(375, 18, 'After: 6 H₂O + 1 O₂', { size: 12, bold: true }),
      rect(16, 28, 200, 156, { rx: 8, w: 1.5 }),
      rect(276, 28, 200, 156, { rx: 8, w: 1.5 }),
      arrow(224, 106, 268, 106, { w: 2 }),
      ...before.map((p, i) => (i < 6 ? h2(p) : o2(p))),
      ...after.map((p, i) => (i < 6 ? h2o(p) : o2(p))),
      text(115, 204, 'H₂ runs out first: limiting', { size: 11, cls: 'fig-accent' }),
      text(375, 204, '1 O₂ left over: excess', { size: 11, cls: 'fig-accent-2' }),
      text(250, 222, '2 H₂ + O₂ → 2 H₂O', { size: 10.5, cls: 'fig-muted' }),
    ),
    alt: 'Particle diagram of 2 H2 + O2 forming 2 H2O. Before: 6 hydrogen molecules and 4 oxygen molecules. After: 6 water molecules and 1 leftover oxygen molecule. All 6 H2 were used up, so hydrogen is the limiting reactant even though there was more of it; 3 O2 reacted and 1 O2 remains in excess.',
    caption: 'Same 3 : 2 ratio as the worked example. The limiting reactant is the one used up, not the one there is less of.',
    size: 'md',
  }
})()

// ── Thermochemistry and thermodynamics ──────────────────────────────────

/** eh3-coffee-cup: a coffee-cup calorimeter. */
export const coffeeCupFig: LessonFigureSpec = {
  svg: svg(
    400,
    250,
    // outer and inner cups (trapezoids)
    polygon([[110, 80], [290, 80], [270, 232], [130, 232]], { w: 1.8 }),
    polygon([[122, 90], [278, 90], [260, 222], [140, 222]], { w: 1.4, cls: 'fig-muted' }),
    // solution
    g('fig-accent', polygon([[127, 128], [273, 128], [260, 222], [140, 222]], { fill: 'soft', opacity: 0.22, noStroke: true })),
    line(127, 128, 273, 128, { cls: 'fig-accent', w: 1.4 }),
    // lid
    rect(100, 68, 200, 14, { rx: 3, fill: 'soft', opacity: 0.15, w: 1.6 }),
    // thermometer
    rect(180, 14, 12, 190, { rx: 6, fill: 'bg', w: 1.5 }),
    g('fig-accent-2', line(186, 70, 186, 196, { w: 4 }), circle(186, 200, 7, { fill: 'solid', noStroke: true })),
    // stirrer
    line(240, 24, 240, 196, { w: 2 }),
    line(222, 196, 258, 196, { w: 2 }),
    line(232, 24, 248, 24, { w: 2 }),
    text(196, 20, 'thermometer', { size: 11, anchor: 'start' }),
    text(252, 40, 'stirrer', { size: 11, anchor: 'start' }),
    text(96, 72, 'lid', { size: 11, anchor: 'end' }),
    text(104, 160, 'two nested', { size: 11, anchor: 'end' }),
    text(104, 174, 'foam cups', { size: 11, anchor: 'end' }),
    text(296, 160, 'reacting', { size: 11, anchor: 'start', cls: 'fig-accent' }),
    text(296, 174, 'solution', { size: 11, anchor: 'start', cls: 'fig-accent' }),
    text(200, 246, 'open to air: constant pressure, so q = ΔH', { size: 10.5, cls: 'fig-muted' }),
  ),
  alt: 'A coffee-cup calorimeter: two nested foam cups holding the reacting solution, covered by a lid. A thermometer and a stirrer pass through the lid into the solution. The setup is not sealed, so it works at constant pressure.',
  caption: 'The foam insulates; the measured temperature change of the solution gives $q_{solution}$, and $q_{rxn} = -q_{solution}$.',
  size: 'sm',
}

/** eh5-strategy: Hess's law as an enthalpy level diagram for C → CO → CO₂. */
export const hessCycleFig: LessonFigureSpec = (() => {
  const f = frame({ L: 60, R: 420, T: 30, B: 250 }, [0, 1], [-430, 20])
  const lvl = (e: number, a: number, b: number, lab: string) => line(f.sx(a), f.sy(e), f.sx(b), f.sy(e), { w: 2.4 }) + text(f.sx((a + b) / 2), f.sy(e) - 6, lab, { size: 11 })
  return {
    svg: svg(
      440,
      268,
      line(f.L, f.T, f.L, f.B, { w: 1.4 }),
      ...[0, -100, -200, -300, -400].map((e) => line(f.L - 4, f.sy(e), f.L, f.sy(e), { w: 1 }) + text(f.L - 7, f.sy(e) + 3.5, fmtNum(e), { size: 9.5, anchor: 'end' })),
      text(16, (f.T + f.B) / 2, 'Enthalpy (kJ)', { size: 11, rotate: -90 }),
      lvl(0, 0.05, 0.95, 'C(s) + O₂(g)'),
      lvl(-110.5, 0.5, 0.95, 'CO(g) + ½O₂(g)'),
      lvl(-393.5, 0.05, 0.95, 'CO₂(g)'),
      arrow(f.sx(0.2), f.sy(0), f.sx(0.2), f.sy(-393.5), { cls: 'fig-accent-2', w: 2.2 }),
      text(f.sx(0.22), f.sy(-200), 'ΔH₁ = −393.5 kJ', { size: 11, anchor: 'start', cls: 'fig-accent-2' }),
      arrow(f.sx(0.56), f.sy(0), f.sx(0.56), f.sy(-110.5), { cls: 'fig-accent', w: 2.2 }),
      text(f.sx(0.54), f.sy(-55), 'target: ΔH = −110.5 kJ', { size: 11, anchor: 'end', cls: 'fig-accent' }),
      arrow(f.sx(0.82), f.sy(-110.5), f.sx(0.82), f.sy(-393.5), { w: 2.2 }),
      text(f.sx(0.8), f.sy(-250), 'ΔH₂ = −283.0 kJ', { size: 11, anchor: 'end' }),
    ),
    alt: 'Enthalpy level diagram drawn to scale. The top level is C(s) + O2(g) at 0 kJ, a middle level is CO(g) + one-half O2(g) at minus 110.5 kJ, and the bottom level is CO2(g) at minus 393.5 kJ. A long arrow goes straight from the top to the bottom, Delta H1 = minus 393.5 kJ. Another path goes from the top to the middle level (the target, minus 110.5 kJ) and then from the middle to the bottom (Delta H2 = minus 283.0 kJ). The two paths have the same total.',
    caption: "Hess's law: the target step plus $\\Delta H_2$ must equal $\\Delta H_1$, so $\\Delta H = -393.5 + 283.0 = -110.5$ kJ.",
    size: 'md',
  }
})()

/** en4-entropy-temperature: S vs T for water, approximate values, jumps at 273 K and 373 K. */
export const entropyVsTFig: LessonFigureSpec = (() => {
  const f = frame({ L: 56, R: 420, T: 20, B: 220 }, [0, 450], [0, 220])
  // ice: S rises from 0 to ~41 J/(mol·K) at 273 K (smooth, steep at first)
  const ice = (T: number) => 41 * Math.pow(T / 273, 1.1)
  const liq = (T: number) => 63 + 75.3 * Math.log(T / 273)
  const gas = (T: number) => liq(373) + 109 + 33.6 * Math.log(T / 373)
  return {
    svg: svg(
      440,
      268,
      axes(f, { xTicks: ticks(0, 450, 50), yTicks: ticks(0, 200, 50), xLabel: 'Temperature (K)', yLabel: 'Molar entropy, S (J/(mol·K))', grid: true }),
      curve(f, ice, { a: 0, b: 273, cls: 'fig-accent', w: 2.6 }),
      line(f.sx(273), f.sy(ice(273)), f.sx(273), f.sy(63), { cls: 'fig-accent-2', w: 2.6 }),
      curve(f, liq, { a: 273, b: 373, cls: 'fig-accent', w: 2.6 }),
      line(f.sx(373), f.sy(liq(373)), f.sx(373), f.sy(gas(373)), { cls: 'fig-accent-2', w: 2.6 }),
      curve(f, gas, { a: 373, b: 450, cls: 'fig-accent', w: 2.6 }),
      text(f.sx(130), f.sy(ice(130)) - 10, 'solid', { size: 10.5, cls: 'fig-accent' }),
      text(f.sx(323), f.sy(liq(323)) - 10, 'liquid', { size: 10.5, cls: 'fig-accent' }),
      text(f.sx(415), f.sy(gas(415)) + 18, 'gas', { size: 10.5, cls: 'fig-accent' }),
      text(f.sx(273) - 5, f.sy(70), 'melting', { size: 10.5, anchor: 'end', cls: 'fig-accent-2' }),
      text(f.sx(273) - 5, f.sy(70) + 12, '+22', { size: 10, anchor: 'end', cls: 'fig-accent-2' }),
      text(f.sx(373) - 5, f.sy(140), 'boiling', { size: 10.5, anchor: 'end', cls: 'fig-accent-2' }),
      text(f.sx(373) - 5, f.sy(140) + 12, '+109', { size: 10, anchor: 'end', cls: 'fig-accent-2' }),
    ),
    alt: 'Molar entropy of water versus temperature from 0 to 450 K. Entropy starts at zero at 0 K and rises through the solid. At the melting point, 273 K, it jumps straight up by about 22 J/(mol·K). It keeps rising through the liquid, then at the boiling point, 373 K, jumps straight up by about 109 J/(mol·K), a much larger jump, before rising slowly through the gas.',
    caption: 'Approximate values for water. The vaporization jump is about five times the melting jump.',
    size: 'md',
  }
})()

/** gf1-temperature: ΔG = ΔH − TΔS for melting ice, crossover at 273 K. */
export const gibbsCrossoverFig: LessonFigureSpec = (() => {
  const dG = (T: number) => 6.01 - T * 0.022
  const f = frame({ L: 56, R: 410, T: 20, B: 210 }, [200, 350], [-2, 2])
  return {
    svg: svg(
      430,
      262,
      axes(f, { xTicks: ticks(200, 350, 25), yTicks: ticks(-2, 2, 1), xLabel: 'Temperature (K)', yLabel: 'ΔG for melting (kJ/mol)', grid: true }),
      line(f.L, f.sy(0), f.R, f.sy(0), { w: 1.6 }),
      curve(f, dG, { cls: 'fig-accent', w: 2.6 }),
      g('fig-accent-2', dot(f.sx(273.2), f.sy(0), 5)),
      text(f.sx(273.2) + 8, f.sy(0) - 8, 'ΔG = 0 at 273 K', { size: 11, anchor: 'start', cls: 'fig-accent-2' }),
      text(f.sx(205), f.sy(1.8), 'ΔG > 0: ice does not melt', { size: 10.5, anchor: 'start' }),
      text(f.sx(345), f.sy(-1.85), 'ΔG < 0: melting is favored', { size: 10.5, anchor: 'end' }),
    ),
    alt: 'Graph of Delta G for melting ice versus temperature, from Delta G = 6.01 kJ/mol minus T times 0.0220 kJ/(mol·K). The straight line slopes down from about plus 1.6 kJ/mol at 200 K, crosses zero at 273 K, and reaches about minus 1.7 kJ/mol at 350 K. Below 273 K Delta G is positive and melting is not favored; above 273 K it is negative and melting is favored.',
    caption: 'The line crosses zero at $T = \\Delta H / \\Delta S = 273$ K, the melting point.',
    size: 'md',
  }
})()

/** gf2-four-cases: ΔG vs T for the four sign combinations. */
export const gibbsFourCasesFig: LessonFigureSpec = (() => {
  const cases: [string, string, number, number][] = [
    ['Case 1: ΔH −, ΔS +', 'always favored', -50, 0.1],
    ['Case 2: ΔH +, ΔS −', 'never favored', 50, -0.1],
    ['Case 3: ΔH −, ΔS −', 'favored at low T', -50, -0.1],
    ['Case 4: ΔH +, ΔS +', 'favored at high T', 50, 0.1],
  ]
  return {
    svg: svg(
      500,
      380,
      ...cases.map(([title, note, dH, dS], i) => {
        const x0 = (i % 2) * 250
        const y0 = Math.floor(i / 2) * 190
        const f = frame({ L: x0 + 40, R: x0 + 232, T: y0 + 30, B: y0 + 150 }, [0, 1000], [-150, 150])
        const fn = (T: number) => dH - T * dS
        const cross = dH / dS
        let s = text(x0 + 136, y0 + 16, title, { size: 11.5, bold: true })
        s += g('fig-accent', rect(f.L, f.sy(0), f.R - f.L, f.B - f.sy(0), { fill: 'soft', opacity: 0.1, noStroke: true }))
        s += line(f.L, f.T, f.L, f.B, { w: 1.3 }) + line(f.L, f.sy(0), f.R, f.sy(0), { w: 1.3 })
        s += text(f.L - 4, f.T + 8, '+', { size: 11, anchor: 'end' }) + text(f.L - 4, f.B, '−', { size: 11, anchor: 'end' }) + text(f.L - 4, f.sy(0) + 4, 'ΔG 0', { size: 9.5, anchor: 'end' })
        s += text(f.R, f.sy(0) + 13, 'T →', { size: 10, anchor: 'end', cls: 'fig-muted' })
        s += curve(f, fn, { cls: 'fig-accent-2', w: 2.4 })
        if (cross > 0) s += g('', dot(f.sx(cross), f.sy(0), 4)) + text(f.sx(cross), f.sy(0) + (dH < 0 ? 15 : -8), 'T = ΔH/ΔS', { size: 9.5 })
        s += text(x0 + 136, y0 + 172, note, { size: 10.5, cls: 'fig-accent' })
        return s
      }),
    ),
    alt: 'Four small graphs of Delta G versus temperature, each a straight line Delta G = Delta H minus T Delta S, with the region below zero (favored) lightly shaded. Case 1, Delta H negative and Delta S positive: the line starts below zero and falls, always favored. Case 2, Delta H positive and Delta S negative: the line starts above zero and rises, never favored. Case 3, both negative: the line starts below zero and rises, crossing zero at T = Delta H over Delta S, favored only at low temperature. Case 4, both positive: the line starts above zero and falls, crossing zero at T = Delta H over Delta S, favored only at high temperature.',
    caption: 'The intercept is $\\Delta H$ and the slope is $-\\Delta S$; a sign change is possible only when $\\Delta H$ and $\\Delta S$ have the same sign.',
    size: 'md',
  }
})()

// ── Equilibrium ─────────────────────────────────────────────────────────

/** ie1-rate-graph: rates converge while concentrations level off (not equal). A ⇌ B, kf = 2kr. */
export const equilibriumRatesFig: LessonFigureSpec = (() => {
  const kf = 0.2
  const kr = 0.1
  const Aeq = kr / (kf + kr)
  const A = (t: number) => Aeq + (1 - Aeq) * Math.exp(-(kf + kr) * t)
  const B = (t: number) => 1 - A(t)
  const teq = 16
  const panel = (x0: number, title: string, yLabel: string, yMax: number, c1: (t: number) => number, c2: (t: number) => number, l1: string, l2: string) => {
    const f = frame({ L: x0 + 48, R: x0 + 232, T: 34, B: 190 }, [0, 25], [0, yMax])
    return (
      text(x0 + 140, 16, title, { size: 12, bold: true }) +
      g('fig-muted', rect(f.sx(teq), f.T, f.R - f.sx(teq), f.B - f.T, { fill: 'soft', opacity: 0.12, noStroke: true })) +
      axes(f, { xTicks: [0, 25], xFmt: (v) => (v ? 'time →' : '0'), yTicks: [0, yMax], yFmt: (v) => (v ? v.toFixed(yMax < 1 ? 1 : 0) : '0'), size: 9.5 }) +
      text(x0 + 14, (f.T + f.B) / 2, yLabel, { size: 10.5, rotate: -90 }) +
      curve(f, c1, { cls: 'fig-accent', w: 2.4 }) +
      curve(f, c2, { cls: 'fig-accent-2', w: 2.4, dash: '6 4' }) +
      text(f.sx(1.5), f.sy(c1(1.5)) - 6, l1, { size: 10.5, anchor: 'start', cls: 'fig-accent' }) +
      text(f.sx(3), f.sy(c2(3)) + 16, l2, { size: 10.5, anchor: 'start', cls: 'fig-accent-2' }) +
      text(f.sx(20.5), f.T + 14, 'equilibrium', { size: 10, cls: 'fig-muted' })
    )
  }
  return {
    svg: svg(
      500,
      214,
      panel(0, 'Rates', 'Rate', kf, (t) => kf * A(t), (t) => kr * B(t), 'forward rate', 'reverse rate'),
      panel(250, 'Concentrations', 'Concentration', 1, A, B, '[reactant]', '[product]'),
    ),
    alt: 'Two graphs for a reaction that starts with only reactant. Left: the forward rate starts at its maximum and falls, the reverse rate starts at zero and rises, and the two curves meet and stay equal in the shaded equilibrium region. Right: the reactant concentration falls and the product concentration rises until both level off in the equilibrium region, at different constant values: product about twice reactant.',
    caption: 'At equilibrium the rates are equal; the concentrations are constant but not equal.',
    size: 'lg',
  }
})()

/** ql3-worked-example: CO added to CO + 2H₂ ⇌ CH₃OH; concentrations vs time. */
export const leChatelierFig: LessonFigureSpec = (() => {
  const K = 0.26 / (0.2 * 0.3 * 0.3)
  // new equilibrium after [CO] jumps to 0.40: (0.26 + x)/((0.40 − x)(0.30 − 2x)²) = K
  let lo = 0
  let hi = 0.149
  for (let i = 0; i < 80; i++) {
    const x = (lo + hi) / 2
    if ((0.26 + x) / ((0.4 - x) * (0.3 - 2 * x) ** 2) < K) lo = x
    else hi = x
  }
  const x = (lo + hi) / 2
  const ts = 4
  const relax = (t: number) => (t < ts ? 0 : x * (1 - Math.exp(-(t - ts) / 1.6)))
  const CO = (t: number) => (t < ts ? 0.2 : 0.4 - relax(t))
  const H2 = (t: number) => 0.3 - 2 * relax(t)
  const M = (t: number) => 0.26 + relax(t)
  const f = frame({ L: 56, R: 360, T: 20, B: 210 }, [0, 14], [0, 0.45])
  const seg = (fn: (t: number) => number, a: number, b: number, cls: Cls, dash = '') => curve(f, fn, { a, b, cls, w: 2.5, dash })
  return {
    svg: svg(
      470,
      262,
      axes(f, { xTicks: [], yTicks: ticks(0, 0.4, 0.1), yFmt: (v) => v.toFixed(2), yLabel: 'Concentration (M)', grid: true }),
      text((f.L + f.R) / 2, f.B + 18, 'Time →', { size: 11 }),
      line(f.sx(ts), f.T, f.sx(ts), f.B, { cls: 'fig-muted', w: 1.2, dash: '4 3' }),
      text(f.sx(ts) + 4, f.T + 10, 'CO added', { size: 10, anchor: 'start', cls: 'fig-muted' }),
      seg(CO, 0, ts - 0.001, 'fig-accent-2'),
      line(f.sx(ts), f.sy(0.2), f.sx(ts), f.sy(0.4), { cls: 'fig-accent-2', w: 2.5 }),
      seg(CO, ts, 14, 'fig-accent-2'),
      seg(H2, 0, 14, 'fig-accent', '6 4'),
      seg(M, 0, 14, '', '2 3'),
      text(f.R + 6, f.sy(CO(14)) + 4, `[CO] ${CO(14).toFixed(2)}`, { size: 10.5, anchor: 'start', cls: 'fig-accent-2' }),
      text(f.R + 6, f.sy(M(14)) + 4, `[CH₃OH] ${M(14).toFixed(2)}`, { size: 10.5, anchor: 'start' }),
      text(f.R + 6, f.sy(H2(14)) + 4, `[H₂] ${H2(14).toFixed(2)}`, { size: 10.5, anchor: 'start', cls: 'fig-accent' }),
      text(f.sx(0.2), f.sy(0.2) + 13, '0.20', { size: 9.5, anchor: 'start', cls: 'fig-accent-2' }),
      text(f.sx(0.2), f.sy(0.3) - 6, '0.30', { size: 9.5, anchor: 'start', cls: 'fig-accent' }),
      text(f.sx(0.2), f.sy(0.26) + 13, '0.26', { size: 9.5, anchor: 'start' }),
    ),
    alt: `Concentration versus time for CO + 2 H2 in equilibrium with CH3OH. At first all three are constant: CO 0.20 M, H2 0.30 M, CH3OH 0.26 M. When CO is added, [CO] jumps straight up to 0.40 M. The system then shifts right: [CO] falls back partway, to about ${CO(14).toFixed(2)} M (between 0.20 and 0.40), [H2] falls to about ${H2(14).toFixed(2)} M, and [CH3OH] rises to about ${M(14).toFixed(2)} M, where all three level off at the new equilibrium.`,
    caption: 'Computed with the same $K$: the shift uses up only part of the added CO.',
    size: 'md',
  }
})()

// ── Electrochemistry ────────────────────────────────────────────────────

/** Two-beaker cell. `device` is 'V' (voltmeter) or 'battery'. */
function twoCell(o: {
  left: { electrode: string; solution: string[]; role: string; half: string }
  right: { electrode: string; solution: string[]; role: string; half: string }
  eDir: 1 | -1
  bridge: string
  anionTo: 'left' | 'right'
  thinRight?: boolean
}): string {
  const W = 520
  let s = ''
  // beakers
  s += beaker(30, 130, 180, 130, 0.78) + beaker(310, 130, 180, 130, 0.78)
  s += g('fig-accent', rect(32, 160, 176, 98, { fill: 'soft', opacity: 0.12, noStroke: true }), rect(312, 160, 176, 98, { fill: 'soft', opacity: 0.12, noStroke: true }))
  // electrodes
  s += rect(44, 96, 20, 140, { fill: 'soft', opacity: 0.4, w: 1.5 })
  s += o.thinRight ? rect(462, 96, 8, 140, { fill: 'soft', opacity: 0.4, w: 1.5 }) : rect(456, 96, 20, 140, { fill: 'soft', opacity: 0.4, w: 1.5 })
  s += text(54, 252, o.left.electrode, { size: 11, bold: true })
  s += text(466, 252, o.right.electrode, { size: 11, bold: true })
  // wire + voltmeter
  s += polyline([[54, 96], [54, 44], [W / 2 - 20, 44]], { w: 1.8 }) + polyline([[W / 2 + 20, 44], [466, 44], [466, 96]], { w: 1.8 })
  s += circle(W / 2, 44, 20, { fill: 'bg', w: 1.8 }) + text(W / 2, 50, 'V', { size: 15, bold: true })
  // electron flow
  const ex = o.eDir === 1 ? [130, 210] : [210, 130]
  s += g('fig-accent-2', arrow(ex[0], 30, ex[1], 30, { w: 2, size: 7 }), text(170, 22, 'e⁻', { size: 12, bold: true }))
  const ex2 = o.eDir === 1 ? [310, 390] : [390, 310]
  s += g('fig-accent-2', arrow(ex2[0], 30, ex2[1], 30, { w: 2, size: 7 }), text(350, 22, 'e⁻', { size: 12, bold: true }))
  // salt bridge (inverted U)
  s += path('M 176 200 L 176 100 Q 176 84 192 84 L 328 84 Q 344 84 344 100 L 344 200', { w: 1.6 })
  s += path('M 192 200 L 192 108 Q 192 102 198 102 L 322 102 Q 328 102 328 108 L 328 200', { w: 1.6 })
  s += text(W / 2, 98, o.bridge, { size: 10.5 })
  // ion migration
  const toL = o.anionTo === 'left'
  s += g('fig-accent', text(toL ? 228 : 292, 118, 'anions', { size: 10 }), arrow(toL ? 250 : 270, 128, toL ? 204 : 316, 128, { w: 1.6, size: 6 }))
  s += g('fig-accent-2', text(toL ? 292 : 228, 118, 'cations', { size: 10 }), arrow(toL ? 270 : 250, 128, toL ? 316 : 204, 128, { w: 1.6, size: 6 }))
  // solutions and roles
  s += lines(120, 205, o.left.solution, { size: 10.5, anchor: 'middle' })
  s += lines(400, 205, o.right.solution, { size: 10.5, anchor: 'middle' })
  s += text(120, 278, o.left.role, { size: 11.5, bold: true }) + text(120, 294, o.left.half, { size: 10.5 })
  s += text(400, 278, o.right.role, { size: 11.5, bold: true }) + text(400, 294, o.right.half, { size: 10.5 })
  return svg(W, 304, s)
}

/** gc4-worked-example: Zn | Zn²⁺ || Fe³⁺, Fe²⁺ | Pt. */
export const zincIronCellFig: LessonFigureSpec = {
  svg: twoCell({
    left: { electrode: 'Zn', solution: ['1 M Zn²⁺'], role: 'Anode (oxidation)', half: 'Zn → Zn²⁺ + 2e⁻' },
    right: { electrode: 'Pt', solution: ['1 M Fe³⁺', '1 M Fe²⁺'], role: 'Cathode (reduction)', half: 'Fe³⁺ + e⁻ → Fe²⁺' },
    eDir: 1,
    bridge: 'salt bridge',
    anionTo: 'left',
    thinRight: true,
  }),
  alt: 'Galvanic cell. Left beaker: a zinc strip in 1 M zinc ion solution, labelled anode, where Zn is oxidized to Zn2 plus. Right beaker: a thin platinum wire in a solution that is 1 M in Fe3 plus and 1 M in Fe2 plus, labelled cathode, where Fe3 plus is reduced to Fe2 plus on the inert platinum. A wire through a voltmeter joins the electrodes; arrows show electrons moving through the wire from zinc to platinum. In the salt bridge, anions move toward the zinc beaker and cations toward the iron beaker.',
  caption: 'The platinum only carries electrons: its mass does not change, but the solution around it does.',
  size: 'lg',
}

/** ne3-worked-example: copper concentration cell, 0.050 M vs 1.5 M. */
export const concentrationCellFig: LessonFigureSpec = {
  svg: twoCell({
    left: { electrode: 'Cu', solution: ['0.050 M Cu²⁺', '(dilute, A)'], role: 'Anode: Cu dissolves', half: 'Cu → Cu²⁺ + 2e⁻' },
    right: { electrode: 'Cu', solution: ['1.5 M Cu²⁺', '(concentrated, B)'], role: 'Cathode: Cu plates out', half: 'Cu²⁺ + 2e⁻ → Cu' },
    eDir: 1,
    bridge: 'KNO₃ salt bridge',
    anionTo: 'left',
  }),
  alt: 'Copper concentration cell. Left beaker A: a copper electrode in dilute 0.050 M copper(II) nitrate, the anode, where copper dissolves and the Cu2 plus concentration rises. Right beaker B: a copper electrode in concentrated 1.5 M copper(II) nitrate, the cathode, where copper plates out and the concentration falls. Electrons flow through the wire from A to B. In the KNO3 salt bridge, nitrate ions move toward A and potassium ions toward B.',
  caption: 'Each side changes toward the other: the cell runs until both concentrations match and $E = 0$.',
  size: 'lg',
}

/** ef3-molten-salts: electrolysis of molten NaCl. */
export const moltenNaClFig: LessonFigureSpec = (() => {
  const W = 460
  const ions = scatter(14, 156, 156, 148, 70, 24, 71)
  if (ions.length < 14) throw new Error('moltenNaClFig: could not place all ions')
  return {
    svg: svg(
      W,
      300,
      // container
      path('M 90 120 L 90 252 L 370 252 L 370 120', { w: 1.8 }),
      g('fig-accent', rect(92, 140, 276, 110, { fill: 'soft', opacity: 0.12, noStroke: true })),
      line(92, 140, 368, 140, { cls: 'fig-muted', w: 1.2 }),
      text(230, 270, 'molten NaCl(l): only Na⁺ and Cl⁻', { size: 10.5 }),
      // electrodes
      rect(124, 90, 18, 140, { fill: 'soft', opacity: 0.4, w: 1.5 }),
      rect(318, 90, 18, 140, { fill: 'soft', opacity: 0.4, w: 1.5 }),
      // battery (long plate = +, right side)
      polyline([[133, 90], [133, 44], [212, 44]], { w: 1.8 }),
      polyline([[248, 44], [327, 44], [327, 90]], { w: 1.8 }),
      line(212, 44, 222, 44, { w: 1.8 }), line(238, 44, 248, 44, { w: 1.8 }),
      line(222, 36, 222, 52, { w: 4 }),
      line(238, 30, 238, 58, { w: 2.4 }),
      text(214, 26, '−', { size: 14, bold: true }),
      text(246, 26, '+', { size: 14, bold: true }),
      text(230, 76, 'power source', { size: 10.5 }),
      // electron flow: out of − terminal into the left electrode; out of the right electrode into + terminal
      g('fig-accent-2', arrow(200, 34, 150, 34, { w: 2, size: 7 }), arrow(312, 34, 262, 34, { w: 2, size: 7 }), text(175, 27, 'e⁻', { size: 12, bold: true }), text(287, 27, 'e⁻', { size: 12, bold: true })),
      ...ions.map((p, i) => (i % 2 ? particle(p[0], p[1], 10, 'Cl⁻', { size: 8 }) : particle(p[0], p[1], 10, 'Na⁺', { cls: 'fig-accent-2', filled: true, size: 8 }))),
      g('fig-accent-2', arrow(204, 243, 150, 243, { w: 1.5, size: 5 }), text(206, 247, 'Na⁺', { size: 9.5, anchor: 'start' })),
      g('', arrow(256, 243, 310, 243, { w: 1.5, size: 5 }), text(254, 247, 'Cl⁻', { size: 9.5, anchor: 'end' })),
      text(133, 288, 'Cathode (reduction)', { size: 11, bold: true }),
      text(327, 288, 'Anode (oxidation)', { size: 11, bold: true }),
      text(118, 112, 'Na⁺ + e⁻ → Na(l)', { size: 10.5, anchor: 'end' }),
      text(342, 112, '2Cl⁻ → Cl₂(g) + 2e⁻', { size: 10.5, anchor: 'start' }),
      g('', circle(344, 160, 4, { w: 1.2 }), circle(348, 146, 3, { w: 1.2 }), circle(341, 132, 3.5, { w: 1.2 })),
    ),
    alt: 'Electrolytic cell for molten sodium chloride. A container of molten NaCl holds only Na plus and Cl minus ions. Two electrodes are wired to an external power source. Electrons are pushed from the negative terminal into the left electrode, the cathode, where Na plus ions arrive and are reduced to liquid sodium. Electrons are pulled out of the right electrode, the anode, where Cl minus ions arrive and are oxidized to chlorine gas, shown as bubbles.',
    caption: 'The power source forces a nonspontaneous reaction: the cation is reduced at the cathode and the anion is oxidized at the anode.',
    size: 'md',
  }
})()

/** ef5-electroplating: silver plating a spoon. */
export const electroplatingFig: LessonFigureSpec = (() => {
  const ions = scatter(8, 172, 166, 126, 64, 28, 81)
  if (ions.length < 8) throw new Error('electroplatingFig: could not place all ions')
  return {
    svg: svg(
      460,
      290,
      path('M 84 120 L 90 124 L 90 252 L 370 252 L 370 124 L 376 120', { w: 1.8 }),
      g('fig-accent', rect(92, 146, 276, 104, { fill: 'soft', opacity: 0.12, noStroke: true })),
      line(92, 146, 368, 146, { cls: 'fig-muted', w: 1.2 }),
      text(230, 270, 'AgNO₃(aq)', { size: 11 }),
      // spoon (cathode, left): handle + bowl, with a coating outline
      rect(127, 90, 10, 110, { fill: 'soft', opacity: 0.35, w: 1.4 }),
      ellipse(132, 216, 18, 26, { fill: 'soft', opacity: 0.35, w: 1.4 }),
      g('fig-accent-2', ellipse(132, 216, 21, 29, { w: 1.6, dash: '3 2' })),
      // silver bar (anode, right)
      rect(316, 90, 22, 140, { fill: 'soft', opacity: 0.4, w: 1.5 }),
      // battery
      polyline([[132, 90], [132, 44], [212, 44]], { w: 1.8 }),
      polyline([[248, 44], [327, 44], [327, 90]], { w: 1.8 }),
      line(212, 44, 222, 44, { w: 1.8 }), line(238, 44, 248, 44, { w: 1.8 }),
      line(222, 36, 222, 52, { w: 4 }),
      line(238, 30, 238, 58, { w: 2.4 }),
      text(214, 26, '−', { size: 14, bold: true }),
      text(246, 26, '+', { size: 14, bold: true }),
      g('fig-accent-2', arrow(200, 34, 150, 34, { w: 2, size: 7 }), arrow(312, 34, 262, 34, { w: 2, size: 7 }), text(175, 27, 'e⁻', { size: 12, bold: true }), text(287, 27, 'e⁻', { size: 12, bold: true })),
      ...ions.map((p, i) => (i % 2 ? particle(p[0], p[1], 10, 'NO₃⁻', { size: 7 }) : particle(p[0], p[1], 10, 'Ag⁺', { cls: 'fig-accent-2', filled: true, size: 8 }))),
      g('fig-accent-2', arrow(290, 136, 170, 136, { w: 1.5, size: 6 })),
      text(230, 130, 'Ag⁺ moves to the spoon', { size: 10, cls: 'fig-accent-2' }),
      text(132, 284, 'Cathode: spoon', { size: 11, bold: true }),
      text(327, 284, 'Anode: silver', { size: 11, bold: true }),
      text(116, 112, 'Ag⁺ + e⁻ → Ag(s)', { size: 10.5, anchor: 'end' }),
      text(344, 112, 'Ag(s) → Ag⁺ + e⁻', { size: 10.5, anchor: 'start' }),
    ),
    alt: 'Electroplating setup. A spoon and a bar of silver hang in silver nitrate solution and are wired to a power source. The spoon is connected to the negative terminal and is the cathode, where Ag plus ions are reduced and deposit as a silver coating, shown as a dashed outline around the spoon. The silver bar is the anode, where silver atoms are oxidized and dissolve as Ag plus ions, which move through the solution toward the spoon.',
    caption: 'The object to be coated is always the cathode; the anode is made of the plating metal.',
    size: 'md',
  }
})()

/** ne5-graph: potential vs time for a Daniell cell at steady current (Nernst plateau, then collapse). */
export const cellPotentialTimeFig: LessonFigureSpec = (() => {
  const E = (x: number) => 1.1 - (0.0592 / 2) * Math.log10((1 + x) / (1 - x))
  const f = frame({ L: 56, R: 410, T: 20, B: 210 }, [0, 1.15], [0, 1.25])
  const pts: Pt[] = []
  for (let i = 0; i <= 200; i++) {
    const x = 0.999 * (1 - Math.pow(1 - i / 200, 2.2))
    pts.push([f.sx(x), f.sy(E(x))])
  }
  pts.push([f.sx(1.0), f.sy(0.5)], [f.sx(1.004), f.sy(0)], [f.sx(1.15), f.sy(0)])
  return {
    svg: svg(
      430,
      262,
      axes(f, { xTicks: [], yTicks: ticks(0, 1.2, 0.2), yFmt: (v) => v.toFixed(1), yLabel: 'Cell potential, E (V)', grid: true }),
      text((f.L + f.R) / 2, f.B + 18, 'Time (steady current) →', { size: 11 }),
      line(f.L, f.sy(1.1), f.R, f.sy(1.1), { cls: 'fig-muted', w: 1, dash: '4 3' }),
      text(f.L + 4, f.sy(1.1) - 5, 'E° = 1.10 V', { size: 10, anchor: 'start', cls: 'fig-muted' }),
      polyline(pts, { cls: 'fig-accent', w: 2.6 }),
      text(f.sx(0.45), f.sy(0.9), '1: long plateau, E falls slowly', { size: 10.5 }),
      text(f.sx(0.45), f.sy(0.9) + 13, '(Q still far below K)', { size: 10, cls: 'fig-muted' }),
      text(f.sx(0.97), f.sy(0.45), '2: Cu²⁺ runs out,', { size: 10.5, anchor: 'end', cls: 'fig-accent-2' }),
      text(f.sx(0.97), f.sy(0.45) + 13, 'E plunges', { size: 10.5, anchor: 'end', cls: 'fig-accent-2' }),
      text(f.sx(1.13), f.sy(0) - 6, '3: E = 0', { size: 10.5, anchor: 'end' }),
    ),
    alt: 'Graph of cell potential versus time for a zinc-copper cell that starts with 1 M solutions and delivers a steady current. The potential starts at 1.10 volts and declines only slightly, to about 1.0 V, across almost the whole run, a long plateau while Q is still far below K. When the copper(II) ions are nearly used up, the potential drops almost vertically to zero, where the cell is at equilibrium.',
    caption: 'Plateau computed from the Nernst equation; because $K$ is enormous, $E$ stays near 1.10 V until $Cu^{2+}$ is almost gone.',
    size: 'md',
  }
})()

// ── Mixtures and analysis ───────────────────────────────────────────────

/** mx3-paper-chromatography: the lesson's example, spot 4.2 cm, solvent front 7.0 cm. */
export const chromatographyFig: LessonFigureSpec = (() => {
  const cm = 24
  const base = 220
  const y = (d: number) => base - d * cm
  return {
    svg: svg(
      410,
      272,
      // solvent at the bottom of a jar
      rect(60, 20, 170, 246, { rx: 8, w: 1.6 }),
      g('fig-accent', rect(62, 236, 166, 28, { fill: 'soft', opacity: 0.25, noStroke: true })),
      text(145, 258, 'solvent', { size: 10.5, cls: 'fig-accent' }),
      // paper
      rect(95, 24, 100, 226, { fill: 'bg', w: 1.4 }),
      line(95, base, 195, base, { cls: 'fig-muted', w: 1.2, dash: '4 3' }),
      text(100, base + 14, 'start line', { size: 9.5, anchor: 'start', cls: 'fig-muted' }),
      line(95, y(7), 195, y(7), { cls: 'fig-accent', w: 1.6, dash: '6 3' }),
      text(100, y(7) - 6, 'solvent front', { size: 10, anchor: 'start', cls: 'fig-accent' }),
      g('fig-accent-2', ellipse(130, y(4.2), 9, 6, { fill: 'soft', opacity: 0.6, w: 1.3 })),
      g('fig-accent', ellipse(165, y(1.9), 8, 5.5, { fill: 'soft', opacity: 0.6, w: 1.3 })),
      text(145, y(1.9) + 19, 'another component', { size: 9, cls: 'fig-accent' }),
      // dimension arrows
      arrow(250, base, 250, y(4.2), { both: true, cls: 'fig-accent-2', w: 1.5, size: 6 }),
      text(256, y(2.1) + 4, 'spot: 4.2 cm', { size: 11, anchor: 'start', cls: 'fig-accent-2' }),
      arrow(345, base, 345, y(7), { both: true, cls: 'fig-accent', w: 1.5, size: 6 }),
      text(351, y(5.6) + 4, 'solvent:', { size: 11, anchor: 'start', cls: 'fig-accent' }),
      text(351, y(5.6) + 18, '7.0 cm', { size: 11, anchor: 'start', cls: 'fig-accent' }),
      line(195, base, 350, base, { cls: 'fig-muted', w: 0.8, dash: '2 3' }),
      line(140, y(4.2), 255, y(4.2), { cls: 'fig-muted', w: 0.8, dash: '2 3' }),
      line(195, y(7), 350, y(7), { cls: 'fig-muted', w: 0.8, dash: '2 3' }),
    ),
    alt: 'Paper chromatogram drawn to scale. A strip of paper stands in a jar with its bottom edge in solvent, below the start line where the mixture was spotted. The solvent front has risen 7.0 cm above the start line. One spot has traveled 4.2 cm, so its Rf = 4.2 / 7.0 = 0.60; a second component has traveled less far.',
    caption: 'Both distances are measured from the start line: $R_f = 4.2 / 7.0 = 0.60$.',
    size: 'sm',
  }
})()

/** mx4-beers-law: a calibration curve (example data) and reading an unknown. */
export const beersLawFig: LessonFigureSpec = (() => {
  const std: Pt[] = [
    [0.01, 0.102],
    [0.02, 0.198],
    [0.03, 0.305],
    [0.04, 0.396],
    [0.05, 0.503],
  ]
  // least-squares line through the origin
  const slope = std.reduce((s, [c, a]) => s + c * a, 0) / std.reduce((s, [c]) => s + c * c, 0)
  const Au = 0.36
  const cu = Au / slope
  const f = frame({ L: 56, R: 410, T: 20, B: 210 }, [0, 0.06], [0, 0.6])
  return {
    svg: svg(
      430,
      262,
      axes(f, { xTicks: ticks(0, 0.06, 0.01), yTicks: ticks(0, 0.6, 0.1), xFmt: (v) => v.toFixed(2), yFmt: (v) => v.toFixed(1), xLabel: 'Concentration (M)', yLabel: 'Absorbance, A', grid: true }),
      curve(f, (c) => slope * c, { cls: 'fig-accent', w: 2 }),
      g('fig-accent', ...std.map(([c, a]) => dot(f.sx(c), f.sy(a), 4.5))),
      hGuide(f, cu, Au, { cls: 'fig-accent-2' }),
      vGuide(f, cu, Au, { cls: 'fig-accent-2' }),
      g('fig-accent-2', openDot(f.sx(cu), f.sy(Au), 5)),
      text(f.L + 4, f.sy(Au) - 5, 'unknown: A = 0.36', { size: 10.5, anchor: 'start', cls: 'fig-accent-2' }),
      text(f.sx(cu) + 5, f.B - 6, `${cu.toFixed(3)} M`, { size: 10.5, anchor: 'start', cls: 'fig-accent-2' }),
      text(f.sx(0.058), f.sy(0.28), `slope = εb ≈ ${slope.toFixed(1)} M⁻¹`, { size: 10.5, anchor: 'end', cls: 'fig-accent' }),
    ),
    alt: 'Calibration curve for Beer’s law with example data. Five standards from 0.010 to 0.050 M have absorbances from about 0.10 to 0.50 and fall on a straight line through the origin with slope about 10 per molar. An unknown with absorbance 0.36 is read across to the line and down to the concentration axis at about 0.036 M.',
    caption: 'Example data. Absorbance is proportional to concentration, so an unknown is read straight off the line.',
    size: 'md',
  }
})()

export const chemFigures = {
  strongStrongTitrationFig,
  weakAcidTitrationFig,
  halfEquivalenceFig,
  weakBaseTitrationFig,
  diproticTitrationFig,
  indicatorChoiceFig,
  bufferRangeFig,
  bufferParticlesFig,
  strongWeakAcidParticlesFig,
  energyDiagramAnatomyFig,
  exoEndoProfilesFig,
  enthalpyLevelsFig,
  twoStepProfileFig,
  mechanismProfileFig,
  catalystProfileFig,
  mbTemperatureFig,
  mbCatalystVsTempFig,
  arrheniusFig,
  rateSlopesFig,
  threePlotFirstOrderFig,
  threePlotZeroOrderFig,
  halfLifeFig,
  lineSpectraFig,
  hydrogenLevelsFig,
  atomXLevelsFig,
  aufbauDiagonalFig,
  pesNitrogenFig,
  pesSiliconFig,
  pesNaMgFig,
  atomicRadiiFig,
  firstIEFig,
  successiveIEFig,
  isoelectronicFig,
  phasesParticlesFig,
  mbSpeedFig,
  boyleFig,
  charlesFig,
  heatingCurveFig,
  vaporPressureFig,
  hydrideBoilingFig,
  bondEnergyCurveFig,
  hydrogenBondFig,
  vseprSN4Fig,
  dipoleCancelFig,
  hydrationFig,
  precipitationParticlesFig,
  limitingReactantParticlesFig,
  coffeeCupFig,
  hessCycleFig,
  entropyVsTFig,
  gibbsCrossoverFig,
  gibbsFourCasesFig,
  equilibriumRatesFig,
  leChatelierFig,
  zincIronCellFig,
  concentrationCellFig,
  moltenNaClFig,
  electroplatingFig,
  cellPotentialTimeFig,
  chromatographyFig,
  beersLawFig,
}
