/**
 * Figures for the AP Statistics text lessons (apstats-*-partN.ts), May 2027
 * course. Original drawings computed from the lesson's own numbers: normal,
 * t and chi-square curves are the real densities, binomial bars are exact
 * probabilities, boxplots use the lesson's quartiles, and simulated data come
 * from a seeded generator so every build draws the same points.
 *
 * Every figure follows src/lib/lesson-figure.ts: one <svg> with a viewBox,
 * drawing tags only, currentColor + fig-* theme classes (light and dark mode).
 * No figures for topics the 2027 revision removed (goodness-of-fit, slope
 * inference, geometric distribution, combining random variables,
 * transformations for linearity).
 */
import type { LessonFigureSpec } from '@/lib/lesson-figure'
import {
  type Cls,
  type Frame,
  type Pt,
  arrow,
  axes,
  binCounts,
  binomPmf,
  box,
  boxplot,
  chiSqPdf,
  circle,
  curve,
  dot,
  dotplot,
  fiveNum,
  fmtNum,
  frame,
  g,
  gauss,
  histogram,
  line,
  lsrl,
  normalCdf,
  normalPdf,
  rect,
  rng,
  shadeUnder,
  svg,
  tPdf,
  text,
  ticks,
} from '@/data/lesson-figures/sci-draw'

// ── Shared pieces ────────────────────────────────────────────────────

/** Fixed decimals with a true minus sign. */
const fx = (v: number, d = 2) => (v < 0 ? '−' : '') + Math.abs(v).toFixed(d)

/** Integral of f over [a, b] (Simpson, n even). Used for exact bar heights and tail areas. */
function integrate(f: (x: number) => number, a: number, b: number, n = 400): number {
  const h = (b - a) / n
  let s = f(a) + f(b)
  for (let i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2)
  return (s * h) / 3
}

interface Shade {
  a: number
  b: number
  cls?: Cls
  label?: string
  /** Label position in data units (x) and as a fraction of the peak height (y). */
  lx?: number
  ly?: number
}
interface NormalPanel {
  mu: number
  sigma: number
  /** Panel box in px. */
  x: number
  y: number
  w: number
  h: number
  title?: string
  xLabel?: string
  /** Data values to tick (default μ ± kσ, k = −3..3). */
  ticksAt?: number[]
  tickFmt?: (v: number) => string
  /** Second tick row with the z-scores of the ticks. */
  zRow?: boolean
  shade?: Shade[]
  /** Vertical lines; the label sits above the curve unless lx/ly (data x, fraction of peak) place it. */
  marks?: { x: number; label?: string; cls?: Cls; lx?: number; ly?: number; anchor?: 'start' | 'middle' | 'end' }[]
  /** Extra density drawn dashed for comparison (e.g. the population). */
  ghost?: { mu: number; sigma: number; label?: string }
  /** Override the density (t curves). */
  pdf?: (x: number) => number
  range?: [number, number]
}

/** One normal-curve panel with shaded areas and marked values. */
function normalPanel(o: NormalPanel): string {
  const range = o.range ?? [o.mu - 3.6 * o.sigma, o.mu + 3.6 * o.sigma]
  const pdf = o.pdf ?? ((x: number) => normalPdf(x, o.mu, o.sigma))
  const peak = pdf(o.mu)
  const top = o.title ? 24 : 8
  const bottom = 22 + (o.zRow ? 14 : 0) + (o.xLabel ? 16 : 0)
  const f = frame({ L: o.x + 8, R: o.x + o.w - 8, T: o.y + top, B: o.y + o.h - bottom }, range, [0, peak * 1.12])
  const tk = o.ticksAt ?? [-3, -2, -1, 0, 1, 2, 3].map((k) => o.mu + k * o.sigma)
  let s = ''
  if (o.title) s += text(o.x + o.w / 2, o.y + 14, o.title, { size: 12, bold: true })
  for (const sh of o.shade ?? []) s += shadeUnder(f, pdf, Math.max(sh.a, range[0]), Math.min(sh.b, range[1]), { cls: sh.cls ?? 'fig-accent', opacity: 0.3 })
  if (o.ghost) {
    const gp = (x: number) => normalPdf(x, o.ghost!.mu, o.ghost!.sigma)
    s += curve(f, gp, { cls: 'fig-muted', w: 1.8, dash: '5 4' })
  }
  s += g('fig-accent', curve(f, pdf, { w: 2.4 }))
  s += axes(f, { xTicks: tk, xFmt: o.tickFmt, yAxis: false, size: 10 })
  if (o.zRow)
    for (const v of tk) s += text(f.sx(v), f.B + 28, `z = ${fmtNum(Math.round(((v - o.mu) / o.sigma) * 100) / 100)}`, { size: 9, cls: 'fig-muted' })
  if (o.xLabel) s += text((f.L + f.R) / 2, o.y + o.h - 4, o.xLabel, { size: 11 })
  for (const m of o.marks ?? []) {
    s += line(f.sx(m.x), f.B, f.sx(m.x), f.sy(pdf(m.x)), { cls: m.cls || '', w: 1.6 })
  }
  for (const sh of o.shade ?? [])
    if (sh.label) s += text(f.sx(sh.lx ?? (sh.a + sh.b) / 2), f.sy((sh.ly ?? 0.3) * peak), sh.label, { size: 11, bold: true, cls: sh.cls ?? 'fig-accent' })
  for (const m of o.marks ?? [])
    if (m.label) {
      const lx = f.sx(m.lx ?? m.x)
      const ly = m.ly !== undefined ? f.sy(m.ly * peak) : f.sy(pdf(m.x)) - 6
      s += text(lx, ly, m.label, { size: 10.5, cls: m.cls || '', anchor: m.anchor ?? 'middle', bold: true })
    }
  return s
}

/** Probability histogram of a discrete distribution (bars centred on the values). */
function probBars(f: Frame, xs: number[], ps: number[], o: { width?: number; hi?: (x: number) => boolean; labels?: boolean; fmt?: (p: number) => string } = {}): string {
  const w = o.width ?? 0.8
  let s = ''
  xs.forEach((x, i) => {
    const hi = o.hi?.(x)
    const cls: Cls = hi ? 'fig-accent-2' : 'fig-accent'
    s += g(cls, rect(f.sx(x - w / 2), f.sy(ps[i]), f.sx(x + w / 2) - f.sx(x - w / 2), f.sy(0) - f.sy(ps[i]), { fill: 'soft', opacity: hi ? 0.45 : 0.3, w: 1.3 }))
    if (o.labels) s += text(f.sx(x), f.sy(ps[i]) - 4, (o.fmt ?? ((p: number) => p.toFixed(2)))(ps[i]), { size: 9.5 })
  })
  return s
}

// ── Describing distributions ─────────────────────────────────────────

type Shape = { name: string; pdf: (x: number) => number }
const gamma2 = (x: number) => (x <= 0 ? 0 : x * Math.exp(-x)) // Gamma(2, 1): right-skewed
const SHAPES: Record<string, Shape> = {
  symmetric: { name: 'Symmetric', pdf: (x) => normalPdf(x, 5, 1.5) },
  right: { name: 'Skewed right', pdf: (x) => gamma2(x / 1.3 - 0.0) / 1.3 },
  left: { name: 'Skewed left', pdf: (x) => gamma2((10 - x) / 1.3) / 1.3 },
  bimodal: { name: 'Bimodal', pdf: (x) => 0.5 * normalPdf(x, 3, 1) + 0.5 * normalPdf(x, 7.2, 1) },
  uniform: { name: 'Uniform', pdf: (x) => (x >= 0 && x <= 10 ? 1 / 10 : 0) },
}

/** A small histogram whose bars are the exact bin probabilities of a shape (no random noise). */
function shapePanel(sh: Shape, x: number, y: number, w: number, h: number, note?: string): string {
  const edges = ticks(0, 10, 10 / 12)
  const probs = edges.slice(0, -1).map((a, i) => integrate(sh.pdf, a, edges[i + 1], 60))
  const max = Math.max(...probs)
  const f = frame({ L: x + 8, R: x + w - 8, T: y + 24, B: y + h - 18 }, [0, 10], [0, max * 1.1])
  return (
    text(x + w / 2, y + 14, sh.name, { size: 12, bold: true }) +
    histogram(f, edges, probs) +
    line(f.L, f.B, f.R, f.B, { w: 1.3 }) +
    (note ? text(x + w / 2, y + h - 4, note, { size: 10, cls: 'fig-muted' }) : '')
  )
}

export const shapeGalleryFig: LessonFigureSpec = {
  svg: svg(
    440,
    300,
    shapePanel(SHAPES.symmetric, 0, 0, 220, 150, 'halves are mirror images'),
    shapePanel(SHAPES.right, 220, 0, 220, 150, 'long tail to the right'),
    shapePanel(SHAPES.left, 0, 150, 220, 150, 'long tail to the left'),
    shapePanel(SHAPES.bimodal, 220, 150, 220, 150, 'two peaks'),
  ),
  alt: 'Four histograms. Symmetric: one central peak with matching sides. Skewed right: the peak is near the left and a long tail stretches to the right. Skewed left: the peak is near the right and a long tail stretches to the left. Bimodal: two separate peaks.',
  caption: 'Skew is named for the side with the long tail.',
  size: 'md',
}

export const shapeGalleryFiveFig: LessonFigureSpec = {
  svg: svg(
    540,
    300,
    shapePanel(SHAPES.symmetric, 0, 0, 180, 150, 'test scores'),
    shapePanel(SHAPES.right, 180, 0, 180, 150, 'income, home prices'),
    shapePanel(SHAPES.left, 360, 0, 180, 150, 'age at retirement'),
    shapePanel(SHAPES.bimodal, 90, 150, 180, 150, 'heights of men and women'),
    shapePanel(SHAPES.uniform, 270, 150, 180, 150, 'rolling a die'),
  ),
  alt: 'Five histograms with the lesson examples. Symmetric (test scores): one central peak. Skewed right (income, home prices): long right tail. Skewed left (age at retirement): long left tail. Bimodal (heights of men and women combined): two peaks. Uniform (rolling a die): all bars the same height.',
  caption: 'The five shapes in the table, drawn as histograms.',
  size: 'lg',
}

/** Same 200 values with three bin widths. */
const binWidthData = (() => {
  const r = rng(11)
  const out: number[] = []
  for (let i = 0; i < 200; i++) out.push(Math.min(99, Math.max(21, Math.round(62 + 11 * gauss(r)))))
  return out
})()

function binPanel(x: number, width: number, title: string, note: string): string {
  const edges = ticks(20, 100, width)
  const counts = binCounts(binWidthData, edges)
  const max = Math.max(...counts)
  const f = frame({ L: x + 10, R: x + 170, T: 26, B: 130 }, [20, 100], [0, max * 1.1])
  return (
    text(x + 90, 14, title, { size: 12, bold: true }) +
    histogram(f, edges, counts) +
    axes(f, { xTicks: [20, 60, 100], yAxis: false, size: 9 }) +
    text(x + 90, 160, note, { size: 10, cls: 'fig-muted' })
  )
}

export const binWidthFig: LessonFigureSpec = {
  svg: svg(540, 170, binPanel(0, 40, 'Too wide', 'shape is hidden'), binPanel(180, 10, 'Just right', 'one clear peak'), binPanel(360, 1, 'Too narrow', 'noisy and ragged')),
  alt: 'The same 200 test scores drawn as three histograms. With bins 40 points wide there are only two bars and the shape is hidden. With bins 10 points wide the histogram shows one clear, roughly symmetric peak in the 60s. With bins 1 point wide the bars are thin and ragged, so the overall shape is hard to see.',
  caption: 'One data set, three bin widths.',
  size: 'lg',
}

function dotplotFig(values: number[], o: { xr: [number, number]; xTicks: number[]; xLabel?: string; w?: number; h?: number; extra?: (f: Frame) => string; r?: number }): string {
  const W = o.w ?? 340
  const H = o.h ?? 150
  const f = frame({ L: 24, R: W - 20, T: 16, B: H - 40 }, o.xr, [0, 1])
  return svg(W, H, dotplot(f, values, { r: o.r ?? 6 }), axes(f, { xTicks: o.xTicks, yAxis: false, xLabel: o.xLabel, size: 11 }), o.extra?.(f) ?? '')
}

export const dotplotReadingFig: LessonFigureSpec = {
  svg: dotplotFig([1, 2, 2, 2, 3, 3, 3, 3, 4, 4, 5], { xr: [0.5, 5.5], xTicks: [1, 2, 3, 4, 5], xLabel: 'Value', h: 140 }),
  alt: 'Dotplot on a number line from 1 to 5: one dot above 1, three dots above 2, four dots above 3, two dots above 4 and one dot above 5.',
  caption: 'The dotplot for these questions.',
  size: 'sm',
}

export const meanMedianOutlierFig: LessonFigureSpec = {
  svg: dotplotFig([2, 4, 6, 8, 100], {
    xr: [-2, 104],
    xTicks: [0, 20, 40, 60, 80, 100],
    w: 460,
    h: 150,
    r: 3.4,
    extra: (f) =>
      g('fig-accent-2', line(f.sx(24), f.T + 6, f.sx(24), f.B, { w: 2, dash: '5 3' }), text(f.sx(24) + 5, f.T + 14, 'mean 24', { size: 11, bold: true, anchor: 'start' })) +
      line(f.sx(6), f.T + 30, f.sx(6), f.B, { w: 2 }) +
      text(f.sx(6) - 3, f.T + 24, 'median 6', { size: 11, bold: true, anchor: 'start' }) +
      text(f.sx(100), f.B - 18, 'outlier', { size: 10, cls: 'fig-muted' }),
  }),
  alt: 'Dotplot of the values 2, 4, 6, 8 and 100. Four dots sit close together between 2 and 8 and one dot sits far away at 100. The median line is at 6, inside the cluster. The mean line is at 24, pulled out toward the outlier where no data values are.',
  caption: 'One outlier drags the mean far from the typical value; the median stays put.',
  size: 'md',
}

export const deviationsFig: LessonFigureSpec = (() => {
  const W = 380
  const H = 170
  const f = frame({ L: 24, R: W - 24, T: 20, B: 120 }, [1, 11], [0, 1])
  const data = [2, 4, 6, 8, 10]
  let s = axes(f, { xTicks: [2, 4, 6, 8, 10], yAxis: false, size: 11 })
  s += g('fig-accent-2', line(f.sx(6), f.T, f.sx(6), f.B, { w: 1.6, dash: '5 3' }), text(f.sx(6), f.T - 6, 'x̄ = 6', { size: 11, bold: true }))
  data.forEach((v, i) => {
    const y = f.B - 14 - i * 0
    s += dot(f.sx(v), f.B - 8, 5.5, 'fig-accent')
    if (v !== 6) {
      const yy = 40 + i * 14
      s += arrow(f.sx(6), yy, f.sx(v), yy, { w: 1.4, size: 6 })
      s += text((f.sx(6) + f.sx(v)) / 2, yy - 3, (v - 6 > 0 ? '+' : '−') + Math.abs(v - 6), { size: 10 })
    }
    void y
  })
  s += text(W / 2, H - 8, 'squared deviations: 16 + 4 + 0 + 4 + 16 = 40,  s² = 40/4 = 10,  s ≈ 3.16', { size: 10.5 })
  return {
    svg: svg(W, H, s),
    alt: 'The values 2, 4, 6, 8 and 10 as dots on a number line with a dashed line at the mean, 6. Arrows from the mean to each value show the deviations: minus 4, minus 2, 0, plus 2 and plus 4. Below: the squared deviations 16, 4, 0, 4 and 16 add to 40, the variance is 40 divided by 4, which is 10, and s is about 3.16.',
    caption: 'Each deviation is the distance from the mean; s summarizes how far values typically are from 6.',
    size: 'md',
  }
})()

/** Empirical-rule figure for N(mu, sigma). */
function empiricalRule(mu: number, sigma: number, unit: string): string {
  const W = 420
  const H = 285
  const pdf = (x: number) => normalPdf(x, mu, sigma)
  const f = frame({ L: 16, R: W - 16, T: 18, B: 170 }, [mu - 3.5 * sigma, mu + 3.5 * sigma], [0, pdf(mu) * 1.1])
  const tk = [-3, -2, -1, 0, 1, 2, 3].map((k) => mu + k * sigma)
  let s = shadeUnder(f, pdf, mu - sigma, mu + sigma, { opacity: 0.32 })
  s += shadeUnder(f, pdf, mu - 2 * sigma, mu - sigma, { opacity: 0.16 }) + shadeUnder(f, pdf, mu + sigma, mu + 2 * sigma, { opacity: 0.16 })
  for (const v of tk) s += line(f.sx(v), f.B, f.sx(v), f.sy(pdf(v)), { cls: 'fig-muted', w: 1 })
  s += g('fig-accent', curve(f, pdf, { w: 2.4 }))
  s += axes(f, { xTicks: tk, yAxis: false, size: 10.5 })
  const seg: [number, string][] = [
    [-0.5, '34%'],
    [0.5, '34%'],
    [-1.5, '13.5%'],
    [1.5, '13.5%'],
    [-2.5, '2.35%'],
    [2.5, '2.35%'],
  ]
  for (const [k, lab] of seg) {
    const x = mu + k * sigma
    const y = Math.abs(k) < 1 ? f.sy(pdf(mu) * 0.38) : Math.abs(k) < 2 ? f.sy(pdf(x) * 0.42) : f.sy(pdf(x)) - 14
    s += text(f.sx(x), y, lab, { size: Math.abs(k) < 2 ? 11 : 9.5, bold: Math.abs(k) < 1 })
  }
  const rows: [number, string][] = [
    [1, '68%'],
    [2, '95%'],
    [3, '99.7%'],
  ]
  rows.forEach(([k, lab], i) => {
    const y = 214 + i * 24
    s += arrow(f.sx(mu - k * sigma), y, f.sx(mu + k * sigma), y, { both: true, w: 1.3, size: 6, cls: i === 0 ? 'fig-accent' : '' })
    s += text(f.sx(mu), y - 4, `${lab} between ${fmtNum(mu - k * sigma)} and ${fmtNum(mu + k * sigma)}`, { size: 10.5, bold: i === 0 })
  })
  s += text(W - 18, 14, unit, { size: 10, anchor: 'end', cls: 'fig-muted' })
  return svg(W, H, s)
}

const empAlt = (mu: number, sigma: number, what: string) =>
  `Normal curve for ${what} with mean ${mu} and standard deviation ${sigma}. Tick marks at ${[-3, -2, -1, 0, 1, 2, 3].map((k) => fmtNum(mu + k * sigma)).join(', ')}. The areas between neighboring ticks are labelled 2.35%, 13.5%, 34%, 34%, 13.5% and 2.35% from left to right. Brackets underneath show 68% between ${fmtNum(mu - sigma)} and ${fmtNum(mu + sigma)}, 95% between ${fmtNum(mu - 2 * sigma)} and ${fmtNum(mu + 2 * sigma)}, and 99.7% between ${fmtNum(mu - 3 * sigma)} and ${fmtNum(mu + 3 * sigma)}.`

export const empiricalRuleIqFig: LessonFigureSpec = {
  svg: empiricalRule(100, 15, 'IQ score, N(100, 15)'),
  alt: empAlt(100, 15, 'IQ scores'),
  caption: 'The 68–95–99.7 rule for IQ scores, $N(100, 15)$.',
  size: 'md',
}

export const empiricalRuleWomenFig: LessonFigureSpec = {
  svg: empiricalRule(64, 2.5, 'height (inches), N(64, 2.5)'),
  alt: empAlt(64, 2.5, 'heights of adult women in inches'),
  caption: 'The 68–95–99.7 rule for heights of adult women, $N(64, 2.5)$ inches.',
  size: 'md',
}

export const quizScoresFig: LessonFigureSpec = (() => {
  const data = [45, 52, 55, 60, 62, 65, 67, 68, 70, 72, 73, 75, 76, 78, 80, 82, 85, 88, 90, 95]
  const b = fiveNum(data)
  const W = 420
  const H = 270
  const edges = ticks(40, 100, 10)
  const counts = binCounts(data, edges)
  const f = frame({ L: 50, R: W - 20, T: 20, B: 140 }, [30, 110], [0, 7])
  const fb = frame({ L: 50, R: W - 20, T: 160, B: 230 }, [30, 110], [0, 1])
  let s = histogram(f, edges, counts)
  s += axes(f, { xTicks: edges, yTicks: [0, 2, 4, 6], yLabel: 'Number of students', size: 10 })
  s += boxplot(fb, data, 190, 26)
  s += text(fb.sx(b.q1) - 2, 172, 'Q1 = 63.5', { size: 9.5, anchor: 'end' })
  s += text(fb.sx(b.median), 166, 'M = 72.5', { size: 9.5 })
  s += text(fb.sx(b.q3) + 2, 172, 'Q3 = 81', { size: 9.5, anchor: 'start' })
  s += line(fb.L, 218, fb.R, 218, { w: 1.2 }) + ticks(30, 110, 10).map((v) => line(fb.sx(v), 218, fb.sx(v), 222, { w: 1 }) + text(fb.sx(v), 234, String(v), { size: 10 })).join('')
  s += g('fig-muted', line(fb.sx(37.25), 176, fb.sx(37.25), 214, { w: 1.2, dash: '3 3' }), line(fb.sx(107.25), 176, fb.sx(107.25), 214, { w: 1.2, dash: '3 3' }))
  s += text(fb.sx(37.25), 212, 'fence 37.25', { size: 9, anchor: 'start', cls: 'fig-muted' }) + text(fb.sx(107.25) - 2, 212, 'fence 107.25', { size: 9, anchor: 'end', cls: 'fig-muted' })
  s += text((fb.L + fb.R) / 2, 258, 'Quiz score', { size: 11 })
  return {
    svg: svg(W, H, s),
    alt: `Top: histogram of the 20 quiz scores in bins of 10 points: ${counts.map((c, i) => `${edges[i]} to ${edges[i + 1]}: ${c}`).join('; ')}. The tallest bar is 70 to 80 and the lower scores stretch slightly farther from the center. Bottom: boxplot on the same scale with minimum 45, Q1 = 63.5, median 72.5, Q3 = 81 and maximum 95. Dashed fences at 37.25 and 107.25 lie outside all the data, so there are no outliers.`,
    caption: 'The 20 quiz scores as a histogram and a boxplot, with the 1.5 × IQR fences.',
    size: 'md',
  }
})()

// ── Exploratory data analysis ────────────────────────────────────────

export const categoricalVsQuantFig: LessonFigureSpec = (() => {
  const W = 480
  const H = 200
  const cats = ['Brown', 'Blue', 'Hazel', 'Green']
  const cc = [14, 9, 5, 4]
  const f1 = frame({ L: 40, R: 220, T: 30, B: 150 }, [0, 4], [0, 16])
  let s = text(130, 16, 'Categorical: bar chart', { size: 12, bold: true })
  cc.forEach((c, i) => (s += g('fig-accent', rect(f1.sx(i + 0.18), f1.sy(c), f1.sx(i + 0.82) - f1.sx(i + 0.18), f1.sy(0) - f1.sy(c), { fill: 'soft', opacity: 0.3, w: 1.3 }))))
  s += axes(f1, { yTicks: [0, 5, 10, 15], size: 9.5 })
  cats.forEach((c, i) => (s += text(f1.sx(i + 0.5), 164, c, { size: 10 })))
  s += text(130, 184, 'Eye color (bars separated)', { size: 10.5 })
  const heights = [3, 7, 12, 9, 4]
  const edges = [60, 63, 66, 69, 72, 75]
  const f2 = frame({ L: 290, R: 460, T: 30, B: 150 }, [60, 75], [0, 14])
  s += text(375, 16, 'Quantitative: histogram', { size: 12, bold: true })
  s += histogram(f2, edges, heights)
  s += axes(f2, { xTicks: edges, yTicks: [0, 5, 10], size: 9.5 })
  s += text(375, 184, 'Height in inches (bars touch)', { size: 10.5 })
  return {
    svg: svg(W, H, s),
    alt: 'Left: a bar chart of eye color with four separated bars for brown, blue, hazel and green; the order of the categories could be changed. Right: a histogram of height in inches with bins from 60 to 75 in steps of 3; the bars touch because the bins cover a continuous number line.',
    caption: 'Categorical data use bar charts (gaps, any order); quantitative data use histograms (bars touch along a number line).',
    size: 'md',
  }
})()

const homework = [10, 15, 15, 20, 20, 20, 25, 25, 25, 25, 30, 30, 30, 35, 35, 40, 45, 50, 85]

export const threeDisplaysFig: LessonFigureSpec = (() => {
  const W = 460
  const f1 = frame({ L: 30, R: W - 20, T: 22, B: 76 }, [5, 90], [0, 1])
  const edges = ticks(0, 90, 10)
  const counts = binCounts(homework, edges)
  const f2 = frame({ L: 30, R: W - 20, T: 122, B: 186 }, [5, 90], [0, Math.max(...counts) * 1.08])
  let s = text(30, 14, 'Dotplot', { size: 12, bold: true, anchor: 'start' })
  s += dotplot(f1, homework, { r: 4.5, gap: 10 })
  s += axes(f1, { xTicks: ticks(10, 90, 10), yAxis: false, size: 9.5 })
  s += text(30, 116, 'Histogram (bins of 10)', { size: 12, bold: true, anchor: 'start' })
  s += histogram(f2, edges, counts) + axes(f2, { xTicks: ticks(10, 90, 10), yAxis: false, size: 9.5 })
  s += text(30, 226, 'Boxplot (modified: the outlier is a separate dot)', { size: 12, bold: true, anchor: 'start' })
  s += boxplot(f2, homework, 250, 22)
  s += line(f2.L, 272, f2.R, 272, { w: 1.2 }) + ticks(10, 90, 10).map((v) => line(f2.sx(v), 272, f2.sx(v), 276, { w: 1 }) + text(f2.sx(v), 288, String(v), { size: 9.5 })).join('')
  s += text(W / 2, 306, 'Minutes of homework', { size: 10.5 })
  const b = fiveNum(homework)
  return {
    svg: svg(W, 312, s),
    alt: `The same 19 homework times (minutes) shown three ways. Dotplot: every value is visible; most dots stack between 10 and 50 and one dot sits alone at 85. Histogram with bins of 10 minutes: the bars rise to a peak at 20 to 30 minutes and trail off to the right with an empty gap before a single value in the 80s. Boxplot: Q1 = ${b.q1}, median ${b.median}, Q3 = ${b.q3}; the right whisker ends at ${b.whiskerHi} and 85 is plotted as an outlier dot.`,
    caption: 'One data set, three graphs: the dotplot keeps every value, the histogram shows shape, the boxplot shows the five-number summary and the outlier.',
    size: 'md',
  }
})()

export const boxplotAnatomyFig: LessonFigureSpec = (() => {
  const b = fiveNum(homework)
  const W = 460
  const f = frame({ L: 24, R: W - 20, T: 20, B: 150 }, [-15, 90], [0, 1])
  let s = boxplot(f, homework, 92, 34)
  const lab = (v: number, t: string, y: number) => line(f.sx(v), y + 4, f.sx(v), 70, { cls: 'fig-muted', w: 1 }) + text(f.sx(v), y, t, { size: 10 })
  s += lab(b.min, `min ${b.min}`, 40) + lab(b.q1, `Q1 = ${b.q1}`, 52) + lab(b.median, `M = ${b.median}`, 40) + lab(b.q3, `Q3 = ${b.q3}`, 52)
  s += text(f.sx(85), 76, 'outlier 85', { size: 10, cls: 'fig-accent' })
  s += arrow(f.sx(b.q1), 124, f.sx(b.q3), 124, { both: true, w: 1.2, size: 5 }) + text((f.sx(b.q1) + f.sx(b.q3)) / 2, 138, `IQR = ${b.iqr}`, { size: 10.5, bold: true })
  s += g('fig-accent-2', line(f.sx(b.lo), 64, f.sx(b.lo), 150, { w: 1.3, dash: '4 3' }), line(f.sx(b.hi), 64, f.sx(b.hi), 150, { w: 1.3, dash: '4 3' }))
  s += text(f.sx(b.lo), 162, `Q1 − 1.5·IQR = ${fmtNum(b.lo)}`, { size: 9.5, cls: 'fig-accent-2' })
  s += text(f.sx(b.hi), 162, `Q3 + 1.5·IQR = ${fmtNum(b.hi)}`, { size: 9.5, cls: 'fig-accent-2' })
  s += line(f.L, 176, f.R, 176, { w: 1.2 }) + ticks(-10, 90, 10).map((v) => line(f.sx(v), 176, f.sx(v), 180, { w: 1 }) + text(f.sx(v), 192, fmtNum(v), { size: 9.5 })).join('')
  return {
    svg: svg(W, 200, s),
    alt: `Modified boxplot of the 19 homework times. The box runs from Q1 = ${b.q1} to Q3 = ${b.q3} minutes with the median at ${b.median}, so IQR = ${b.iqr}. Dashed fences sit at Q1 minus 1.5 IQR = minus ${Math.abs(b.lo)} and Q3 plus 1.5 IQR = ${b.hi}. The left whisker reaches the minimum, ${b.min}; the right whisker stops at ${b.whiskerHi}, the largest value inside the fence, and 85 is drawn as a separate outlier dot beyond the upper fence.`,
    caption: 'Reading a modified boxplot: the whiskers stop at the last value inside the 1.5 × IQR fences.',
    size: 'md',
  }
})()

// ── Normal distributions ─────────────────────────────────────────────

export const zScoreHeightFig: LessonFigureSpec = {
  svg: svg(
    400,
    210,
    normalPanel({ mu: 70, sigma: 3, x: 0, y: 0, w: 400, h: 210, zRow: true, xLabel: 'Height (inches)', marks: [{ x: 76, label: 'x = 76', cls: 'fig-accent-2', lx: 76.4, ly: 0.32, anchor: 'start' }], shade: [{ a: 76, b: 90, cls: 'fig-accent-2' }] }),
  ),
  alt: 'Normal curve of heights with mean 70 inches and standard deviation 3. Ticks at 61, 64, 67, 70, 73, 76 and 79 inches are matched with z-scores minus 3 to 3 underneath. A line at 76 inches lines up with z = 2, two standard deviations above the mean; the small area to its right is shaded.',
  caption: 'Standardizing: 76 inches sits at $z = 2$ on the standard normal scale.',
  size: 'md',
}

export const normalForwardBackwardFig: LessonFigureSpec = {
  svg: svg(
    560,
    200,
    normalPanel({ mu: 500, sigma: 100, x: 0, y: 0, w: 280, h: 200, title: 'P(X > 650)', ticksAt: [200, 350, 500, 650, 800], zRow: true, marks: [{ x: 650, cls: 'fig-accent-2' }], shade: [{ a: 650, b: 900, cls: 'fig-accent-2', label: '0.0668', lx: 730, ly: 0.32 }] }),
    normalPanel({ mu: 500, sigma: 100, x: 280, y: 0, w: 280, h: 200, title: '90th percentile', ticksAt: [200, 350, 500, 628, 800], zRow: true, marks: [{ x: 628, label: '628', cls: 'fig-accent-2', lx: 640, ly: 0.62, anchor: 'start' }], shade: [{ a: 100, b: 628, label: '0.90', lx: 480, ly: 0.35 }] }),
  ),
  alt: 'Two normal curves for scores with mean 500 and standard deviation 100. Left, a forward problem: the area to the right of 650 (z = 1.5) is shaded and labelled 0.0668. Right, a backward problem: the area to the left of 628 (z = 1.28) is shaded and labelled 0.90, so 628 is the 90th percentile.',
  caption: 'Forward: value → z → area. Backward: area → z → value.',
  size: 'lg',
}

/** Three small histograms of exact bin probabilities: roughly normal, strongly skewed, two peaks. */
export const normalityCheckFig: LessonFigureSpec = {
  svg: svg(
    540,
    160,
    shapePanel({ name: 'Roughly normal ✓', pdf: SHAPES.symmetric.pdf }, 0, 0, 180, 160, 'one peak, symmetric'),
    shapePanel({ name: 'Strong skew ✗', pdf: SHAPES.right.pdf }, 180, 0, 180, 160, 'long right tail'),
    shapePanel({ name: 'Two peaks ✗', pdf: SHAPES.bimodal.pdf }, 360, 0, 180, 160, 'bimodal'),
  ),
  alt: 'Three histograms. The first is unimodal and roughly symmetric, which supports a normal model. The second is strongly skewed to the right, which argues against a normal model. The third has two distinct peaks, which also argues against a normal model.',
  caption: 'A normal model needs a roughly symmetric, single-peaked graph with no outliers.',
  size: 'lg',
}

export const middleNinetyFig: LessonFigureSpec = {
  svg: svg(
    400,
    200,
    normalPanel({
      mu: 500,
      sigma: 40,
      x: 0,
      y: 0,
      w: 400,
      h: 200,
      ticksAt: [380, 434.2, 500, 565.8, 620],
      tickFmt: (v) => fmtNum(v),
      xLabel: 'Battery life (hours)',
      marks: [{ x: 434.2, cls: 'fig-accent-2' }, { x: 565.8, cls: 'fig-accent-2' }],
      shade: [
        { a: 434.2, b: 565.8, label: 'middle 90%', ly: 0.4 },
        { a: 300, b: 434.2, cls: 'fig-accent-2', label: '5%', lx: 405, ly: 0.2 },
        { a: 565.8, b: 700, cls: 'fig-accent-2', label: '5%', lx: 595, ly: 0.2 },
      ],
    }),
  ),
  alt: 'Normal curve of battery life with mean 500 hours and standard deviation 40. The middle region from 434.2 to 565.8 hours (z = minus 1.645 to 1.645) is shaded and labelled middle 90%. Each tail outside these values is shaded in a second color and labelled 5%.',
  caption: 'The middle 90% leaves 5% in each tail: $500 \\pm 1.645(40)$.',
  size: 'md',
}

export const relativePositionFig: LessonFigureSpec = {
  svg: svg(
    560,
    200,
    normalPanel({ mu: 74, sigma: 6, x: 0, y: 0, w: 280, h: 200, title: "Ana's test: N(74, 6)", ticksAt: [56, 62, 68, 74, 80, 86, 92], zRow: false, marks: [{ x: 82, label: '82 (z ≈ 1.33)', cls: 'fig-accent-2', lx: 83, ly: 0.62, anchor: 'start' }], shade: [{ a: 40, b: 82, label: '≈ 0.908', lx: 72, ly: 0.35 }] }),
    normalPanel({ mu: 80, sigma: 10, x: 280, y: 0, w: 280, h: 200, title: "Ben's test: N(80, 10)", ticksAt: [50, 60, 70, 80, 90, 100, 110], zRow: false, marks: [{ x: 88, label: '88 (z = 0.80)', cls: 'fig-accent-2', lx: 89.5, ly: 0.82, anchor: 'start' }], shade: [{ a: 30, b: 88, label: '≈ 0.788', lx: 76, ly: 0.35 }] }),
  ),
  alt: "Two normal curves. Left: Ana's test has mean 74 and standard deviation 6; her score of 82 is marked at z about 1.33 with about 0.908 of the area shaded to its left. Right: Ben's test has mean 80 and standard deviation 10; his score of 88 is marked at z = 0.80 with about 0.788 of the area to its left. Ana's mark sits farther into the right tail of her curve.",
  caption: "Ben's raw score is higher, but Ana's is farther above her group's mean in standard deviations.",
  size: 'lg',
}

export const cerealFillFig: LessonFigureSpec = {
  svg: svg(
    560,
    200,
    normalPanel({ mu: 368, sigma: 4, x: 0, y: 0, w: 280, h: 200, title: 'P(X < 360)', ticksAt: [356, 360, 364, 368, 372, 376, 380], zRow: true, marks: [{ x: 360, cls: 'fig-accent-2' }], shade: [{ a: 350, b: 360, cls: 'fig-accent-2', label: '0.0228', lx: 358, ly: 0.22 }] }),
    normalPanel({ mu: 368, sigma: 4, x: 280, y: 0, w: 280, h: 200, title: 'Exceeded by 90% of boxes', ticksAt: [356, 362.88, 368, 380], zRow: true, marks: [{ x: 362.88, label: '362.88 g', cls: 'fig-accent-2', lx: 362, ly: 0.62, anchor: 'end' }], shade: [{ a: 362.88, b: 390, label: '0.90', lx: 369, ly: 0.4 }, { a: 350, b: 362.88, cls: 'fig-accent-2', label: '0.10', lx: 358.5, ly: 0.2 }] }),
  ),
  alt: 'Two normal curves for cereal box weights with mean 368 grams and standard deviation 4. Left: the area below 360 grams (z = minus 2) is shaded and labelled 0.0228. Right: a line at 362.88 grams (z = minus 1.28) has 0.10 of the area to its left and 0.90 to its right, so 90% of boxes weigh more than 362.88 grams.',
  caption: '"Exceeded by 90%" is the 10th percentile: put 0.10 to the left.',
  size: 'lg',
}

export const threeCasesFig: LessonFigureSpec = {
  svg: svg(
    600,
    170,
    normalPanel({ mu: 0, sigma: 1, x: 0, y: 0, w: 200, h: 170, title: 'P(Z < 1.25)', ticksAt: [-2, 0, 1.25, 3], marks: [{ x: 1.25 }], shade: [{ a: -4, b: 1.25, label: '0.8944', lx: -0.3, ly: 0.35 }] }),
    normalPanel({ mu: 0, sigma: 1, x: 200, y: 0, w: 200, h: 170, title: 'P(Z > 1.25)', ticksAt: [-2, 0, 1.25, 3], marks: [{ x: 1.25 }], shade: [{ a: 1.25, b: 4, label: '0.1056', lx: 2.3, ly: 0.32 }] }),
    normalPanel({ mu: 0, sigma: 1, x: 400, y: 0, w: 200, h: 170, title: 'P(−1 < Z < 1.25)', ticksAt: [-1, 0, 1.25, 3], marks: [{ x: -1 }, { x: 1.25 }], shade: [{ a: -1, b: 1.25, label: '0.7357', lx: 0.1, ly: 0.35 }] }),
  ),
  alt: 'Three standard normal curves. Left: the area to the left of z = 1.25 is shaded, 0.8944. Middle: the area to the right of 1.25 is shaded, 1 minus 0.8944 = 0.1056. Right: the area between z = minus 1 and z = 1.25 is shaded, 0.8944 minus 0.1587 = 0.7357.',
  caption: 'The three cases: read the table, subtract from 1, or subtract two table values.',
  size: 'lg',
}

/** Boxplots built from exact quantiles of a shape (no random noise), plus one with an outlier. */
function quantileData(qf: (u: number) => number, n: number): number[] {
  return Array.from({ length: n }, (_, i) => Math.round(qf((i + 0.5) / n) * 10) / 10)
}
const invNorm = (u: number) => {
  // bisection on normalCdf: enough precision for drawing
  let lo = -6
  let hi = 6
  for (let i = 0; i < 60; i++) {
    const m = (lo + hi) / 2
    if (normalCdf(m) < u) lo = m
    else hi = m
  }
  return (lo + hi) / 2
}

export const normalityBoxplotsFig: LessonFigureSpec = (() => {
  const sym = quantileData((u) => 50 + 10 * invNorm(u), 40)
  const skew = quantileData((u) => 32 + 12 * -Math.log(1 - u), 39).concat([104])
  const W = 440
  const f = frame({ L: 20, R: W - 20, T: 20, B: 170 }, [20, 110], [0, 1])
  const s =
    text(20, 30, 'Consistent with a normal model', { size: 11, bold: true, anchor: 'start' }) +
    boxplot(f, sym, 58, 26) +
    text(20, 108, 'Not consistent with a normal model', { size: 11, bold: true, anchor: 'start' }) +
    boxplot(f, skew, 136, 26, 'fig-accent-2') +
    axes(f, { xTicks: ticks(20, 110, 10), yAxis: false, size: 9.5 })
  const a = fiveNum(sym)
  const b = fiveNum(skew)
  return {
    svg: svg(W, 200, s),
    alt: `Two boxplots on the same scale. Top (consistent with normal): median ${a.median.toFixed(1)} sits near the middle of the box and the two whiskers are about the same length, with no outliers. Bottom (not consistent): the median sits near the left end of the box, the right whisker is much longer than the left, and outlier dots appear at ${b.outliers.join(', ')}.`,
    caption: 'Boxplot clues: a centered median and similar whiskers fit a normal model; a long whisker and outliers do not.',
    size: 'md',
  }
})()

export const samplingNarrowsFig: LessonFigureSpec = (() => {
  const W = 420
  const f = frame({ L: 20, R: W - 20, T: 16, B: 170 }, [-3.5, 3.5], [0, normalPdf(0, 0, 0.25) * 1.08])
  const s =
    g('fig-muted', curve(f, (x) => normalPdf(x, 0, 1), { w: 2 })) +
    g('fig-accent', curve(f, (x) => normalPdf(x, 0, 0.5), { w: 2.2 })) +
    g('fig-accent-2', curve(f, (x) => normalPdf(x, 0, 0.25), { w: 2.4 })) +
    axes(f, { xTicks: [-3, -2, -1, 0, 1, 2, 3], xFmt: (v) => (v === 0 ? 'μ' : `μ${v > 0 ? '+' : '−'}${Math.abs(v)}σ`), yAxis: false, size: 10 }) +
    text(f.sx(1.75), f.sy(normalPdf(1.75, 0, 1)) - 8, 'population (σ)', { size: 10.5, cls: 'fig-muted', anchor: 'start' }) +
    text(f.sx(0.62), f.sy(normalPdf(0.62, 0, 0.5)) - 4, 'x̄, n = 4 (σ/2)', { size: 10.5, cls: 'fig-accent', anchor: 'start' }) +
    text(f.sx(0.36), f.sy(normalPdf(0, 0, 0.25)) + 14, 'x̄, n = 16 (σ/4)', { size: 10.5, cls: 'fig-accent-2', anchor: 'start' })
  return {
    svg: svg(W, 200, s),
    alt: 'Three normal curves centered at the same mean mu. The flattest curve is the population with standard deviation sigma. A taller, narrower curve is the sampling distribution of x-bar for samples of size 4, with standard deviation sigma over 2. The tallest, narrowest curve is for samples of size 16, with standard deviation sigma over 4.',
    caption: 'The center stays at $\\mu$; the spread shrinks like $\\sigma/\\sqrt{n}$.',
    size: 'md',
  }
})()

// ── Sampling distributions ───────────────────────────────────────────

/** Gamma(k, rate) density: exact sampling distribution of x̄ from an exponential population. */
function gammaPdf(x: number, k: number, rate: number): number {
  if (x <= 0) return 0
  let lg = 0
  for (let i = 2; i < k; i++) lg += Math.log(i)
  return Math.exp(k * Math.log(rate) + (k - 1) * Math.log(x) - rate * x - lg)
}

export const cltFig: LessonFigureSpec = (() => {
  const W = 560
  const H = 330
  const panel = (x: number, y: number, title: string, pdf: (v: number) => number, yMax: number, note: string, cls: Cls) => {
    const f = frame({ L: x + 14, R: x + 266, T: y + 26, B: y + 120 }, [0, 4], [0, yMax])
    return (
      text(x + 140, y + 14, title, { size: 12, bold: true }) +
      shadeUnder(f, pdf, 0.001, 4, { cls, opacity: 0.2 }) +
      g(cls, curve(f, pdf, { w: 2.2, a: 0.001, steps: 240 })) +
      line(f.sx(1), f.T, f.sx(1), f.B, { cls: 'fig-muted', w: 1, dash: '4 3' }) +
      axes(f, { xTicks: [0, 1, 2, 3, 4], xFmt: (v) => (v === 1 ? 'μ' : fmtNum(v)), yAxis: false, size: 9.5 }) +
      text(x + 140, y + 158, note, { size: 10, cls: 'fig-muted' })
    )
  }
  const s =
    panel(0, 0, 'Population (strongly skewed)', (v) => Math.exp(-v), 1.05, 'mean μ = 1, SD σ = 1', 'fig-accent-2') +
    panel(280, 0, 'x̄ for n = 2', (v) => gammaPdf(v, 2, 2), 0.85, 'still skewed, SD = 0.71', 'fig-accent') +
    panel(0, 165, 'x̄ for n = 5', (v) => gammaPdf(v, 5, 5), 1.0, 'less skewed, SD = 0.45', 'fig-accent') +
    panel(280, 165, 'x̄ for n = 30', (v) => gammaPdf(v, 30, 30), 2.35, 'close to normal, SD = 0.18', 'fig-accent')
  return {
    svg: svg(W, H, s),
    alt: 'Four density curves on the same horizontal scale from 0 to 4, each with a dashed line at the mean mu = 1. Top left: the population is strongly skewed right, highest at 0 with a long right tail. Top right: the sampling distribution of x-bar for samples of size 2 is still skewed right. Bottom left: for size 5 it is only mildly skewed and narrower. Bottom right: for size 30 it is a narrow, nearly symmetric bell centered at 1 with standard deviation about 0.18.',
    caption: 'The Central Limit Theorem at work: exact sampling distributions of $\\bar{x}$ from a skewed population. Every curve is centered at $\\mu$, and the spread is $\\sigma/\\sqrt{n}$.',
    size: 'lg',
  }
})()

export const sampleMeanProbFig: LessonFigureSpec = {
  svg: svg(
    420,
    210,
    normalPanel({
      mu: 100,
      sigma: 3,
      x: 0,
      y: 0,
      w: 420,
      h: 210,
      range: [55, 145],
      ticksAt: [55, 70, 85, 100, 106, 115, 130, 145],
      xLabel: 'Sample mean x̄',
      marks: [{ x: 106, cls: 'fig-accent-2' }],
      shade: [{ a: 106, b: 145, cls: 'fig-accent-2', label: '0.0228', lx: 112, ly: 0.18 }],
      ghost: { mu: 100, sigma: 15 },
    }),
    text(345, 128, 'population N(100, 15)', { size: 10, cls: 'fig-muted' }),
    text(300, 40, 'x̄ for n = 25: N(100, 3)', { size: 10.5, cls: 'fig-accent' }),
  ),
  alt: 'A tall, narrow normal curve for the sample mean, N(100, 3), drawn over a wide dashed population curve, N(100, 15), on the same axis from 55 to 145. The area of the narrow curve to the right of 106 (z = 2) is shaded and labelled 0.0228.',
  caption: 'Use the spread of $\\bar{x}$, $15/\\sqrt{25} = 3$, not the population SD.',
  size: 'md',
}

export const largeCountsFig: LessonFigureSpec = (() => {
  const W = 540
  const H = 208
  const panel = (x: number, n: number, p: number, title: string, note: string, xMax: number, xt: number[]) => {
    const ks = Array.from({ length: n + 1 }, (_, k) => k).filter((k) => k / n <= xMax)
    const ps = ks.map((k) => binomPmf(n, p, k))
    const f = frame({ L: x + 16, R: x + 254, T: 28, B: 150 }, [-0.5 / n, xMax], [0, Math.max(...ps) * 1.1])
    let s = text(x + 135, 14, title, { size: 12, bold: true })
    ks.forEach((k, i) => (s += g('fig-accent', rect(f.sx((k - 0.45) / n), f.sy(ps[i]), f.sx((k + 0.45) / n) - f.sx((k - 0.45) / n), f.sy(0) - f.sy(ps[i]), { fill: 'soft', opacity: 0.35, w: n > 100 ? 0.4 : 1.2 }))))
    s += axes(f, { xTicks: xt, yAxis: false, size: 9.5 })
    s += text(x + 258, 186, 'p̂', { size: 11, anchor: 'end' })
    s += text(x + 135, 202, note, { size: 10, cls: 'fig-muted' })
    return s
  }
  return {
    svg: svg(W, H, panel(0, 20, 0.05, 'n = 20, p = 0.05', 'np = 1 < 10: skewed, not normal', 0.3, [0, 0.1, 0.2, 0.3]), panel(270, 500, 0.05, 'n = 500, p = 0.05', 'np = 25 ≥ 10: close to normal', 0.1, [0, 0.025, 0.05, 0.075, 0.1])),
    alt: 'Two exact sampling distributions of the sample proportion when p = 0.05. Left: with n = 20 the expected count np is only 1, and the bars are piled against 0 with a right tail, so a normal model does not fit. Right: with n = 500, np = 25 and n(1 minus p) = 475, and the bars form a symmetric bell centered at 0.05.',
    caption: 'Why the Large Counts condition matters: exact binomial probabilities for $\\hat{p}$.',
    size: 'lg',
  }
})()

export const phatProbFig: LessonFigureSpec = {
  svg: svg(
    400,
    200,
    normalPanel({
      mu: 0.7,
      sigma: 0.0374,
      x: 0,
      y: 0,
      w: 400,
      h: 200,
      ticksAt: [0.6, 0.65, 0.7, 0.75, 0.8],
      tickFmt: (v) => v.toFixed(2),
      xLabel: 'Sample proportion p̂ (n = 150)',
      marks: [{ x: 0.65, cls: 'fig-accent-2' }],
      shade: [{ a: 0.5, b: 0.65, cls: 'fig-accent-2', label: '0.0901', lx: 0.6, ly: 0.2 }],
    }),
  ),
  alt: 'Normal curve for the sampling distribution of the sample proportion, centered at 0.70 with standard deviation 0.0374. The area to the left of 0.65 (z = minus 1.34) is shaded and labelled 0.0901.',
  caption: '$\\hat{p} \\approx N(0.70,\\ 0.0374)$ and $P(\\hat{p} < 0.65)$.',
  size: 'md',
}

export const seQuarterFig: LessonFigureSpec = (() => {
  const W = 420
  const f = frame({ L: 20, R: W - 20, T: 16, B: 160 }, [40, 60], [0, normalPdf(0, 0, 1) * 1.08])
  const sds: [number, number, Cls][] = [
    [25, 4, 'fig-muted'],
    [100, 2, 'fig-accent'],
    [400, 1, 'fig-accent-2'],
  ]
  let s = ''
  for (const [, se, cls] of sds) s += g(cls, curve(f, (x) => normalPdf(x, 50, se), { w: 2.3 }))
  s += axes(f, { xTicks: ticks(40, 60, 5), yAxis: false, size: 10 })
  s += text(f.sx(56.5), f.sy(normalPdf(56.5, 50, 4)) - 6, 'n = 25: SE = 4', { size: 10.5, cls: 'fig-muted', anchor: 'start' })
  s += text(f.sx(52.6), f.sy(normalPdf(52.6, 50, 2)) - 4, 'n = 100: SE = 2', { size: 10.5, cls: 'fig-accent', anchor: 'start' })
  s += text(f.sx(51.4), f.sy(normalPdf(50, 50, 1)) + 12, 'n = 400: SE = 1', { size: 10.5, cls: 'fig-accent-2', anchor: 'start' })
  s += text(W / 2, 196, 'sample mean (σ = 20)', { size: 10.5 })
  return {
    svg: svg(W, 205, s),
    alt: 'Three normal curves for the sample mean, all centered at the same value, when the population standard deviation is 20. With n = 25 the standard error is 4 (widest curve); with n = 100 it is 2; with n = 400 it is 1 (tallest, narrowest curve). Each fourfold increase in n halves the spread.',
    caption: 'Quadruple $n$, halve the SE: $SE = \\sigma/\\sqrt{n}$ with $\\sigma = 20$.',
    size: 'md',
  }
})()

export const applesFig: LessonFigureSpec = {
  svg: svg(
    560,
    200,
    normalPanel({ mu: 150, sigma: 4, x: 0, y: 0, w: 280, h: 200, title: 'P(x̄ > 158)', ticksAt: [138, 142, 146, 150, 154, 158, 162], zRow: true, marks: [{ x: 158, cls: 'fig-accent-2' }], shade: [{ a: 158, b: 170, cls: 'fig-accent-2', label: '0.0228', lx: 160.5, ly: 0.22 }] }),
    normalPanel({ mu: 150, sigma: 4, x: 280, y: 0, w: 280, h: 200, title: 'P(145 < x̄ < 155)', ticksAt: [138, 145, 150, 155, 162], zRow: true, marks: [{ x: 145 }, { x: 155 }], shade: [{ a: 145, b: 155, label: '0.7888', ly: 0.4 }] }),
  ),
  alt: 'Two normal curves for the mean weight of 25 apples, N(150, 4) grams. Left: the area to the right of 158 grams (z = 2) is shaded, 0.0228. Right: the area between 145 and 155 grams (z = minus 1.25 to 1.25) is shaded, 0.7888.',
  caption: 'Sampling distribution $\\bar{X} \\sim N(150, 4)$ for samples of 25 apples.',
  size: 'lg',
}

// ── Hypothesis tests, errors and power ───────────────────────────────

const tailPanel = (x: number, title: string, regions: [number, number][], note: string) =>
  normalPanel({
    mu: 0,
    sigma: 1,
    x,
    y: 0,
    w: 200,
    h: 168,
    title,
    ticksAt: regions.length === 2 ? [-1.96, 0, 1.96] : regions[0][0] > 0 ? [0, 1.645] : [-1.645, 0],
    shade: regions.map(([a, b]) => ({ a, b, cls: 'fig-accent-2' as Cls })),
  }) + text(x + 100, 186, note, { size: 10, cls: 'fig-muted' })

export const tailTypesFig: LessonFigureSpec = {
  svg: svg(600, 192, tailPanel(0, 'Hₐ: μ ≠ μ₀', [[-4, -1.96], [1.96, 4]], '0.025 in each tail'), tailPanel(200, 'Hₐ: μ > μ₀', [[1.645, 4]], '0.05 in the right tail'), tailPanel(400, 'Hₐ: μ < μ₀', [[-4, -1.645]], '0.05 in the left tail')),
  alt: 'Three standard normal curves with alpha = 0.05. Two-tailed (mu not equal to mu-zero): both tails beyond z = minus 1.96 and 1.96 are shaded, 0.025 each. Right-tailed (mu greater than mu-zero): the area beyond z = 1.645 is shaded. Left-tailed (mu less than mu-zero): the area below z = minus 1.645 is shaded.',
  caption: 'The alternative hypothesis decides which tail (or tails) counts as evidence against $H_0$.',
  size: 'lg',
}

export const pValueRightFig: LessonFigureSpec = {
  svg: svg(
    420,
    210,
    normalPanel({
      mu: 0,
      sigma: 1,
      x: 0,
      y: 0,
      w: 420,
      h: 210,
      pdf: (t) => tPdf(t, 35),
      range: [-4, 4],
      ticksAt: [-3, -2, -1, 0, 1, 2, 3],
      xLabel: 't (df = 35), assuming H₀: μ = 500',
      marks: [{ x: 2, label: 't = 2.0', cls: 'fig-accent-2', lx: 2.05, ly: 0.42, anchor: 'start' }],
      shade: [{ a: 2, b: 4, cls: 'fig-accent-2', label: 'P ≈ 0.027', lx: 3.05, ly: 0.18 }],
    }),
  ),
  alt: 'A t-distribution curve with 35 degrees of freedom, centered at 0, which is where the test statistic would center if the null hypothesis mu = 500 were true. The observed t = 2.0 is marked and the small right-tail area beyond it is shaded and labelled P about 0.027.',
  caption: 'The P-value is the area at least as extreme as the observed $t$, computed assuming $H_0$ is true.',
  size: 'md',
}

export const pValueLeftFig: LessonFigureSpec = {
  svg: svg(
    420,
    210,
    normalPanel({
      mu: 0,
      sigma: 1,
      x: 0,
      y: 0,
      w: 420,
      h: 210,
      pdf: (t) => tPdf(t, 24),
      range: [-4, 4],
      ticksAt: [-3, -2.5, -2, -1, 0, 1, 2, 3],
      xLabel: 't (df = 24), assuming H₀: μ = 500 hours',
      marks: [{ x: -2.5, label: 't = −2.5', cls: 'fig-accent-2', lx: -2.45, ly: 0.32, anchor: 'start' }],
      shade: [{ a: -4, b: -2.5, cls: 'fig-accent-2', label: 'P ≈ 0.0098', lx: -3.2, ly: 0.14 }],
    }),
  ),
  alt: 'A t-distribution curve with 24 degrees of freedom centered at 0. The observed test statistic t = minus 2.5 is marked, and the left-tail area below it is shaded and labelled P about 0.0098, which is less than alpha = 0.05.',
  caption: 'Left-tailed test for the batteries: the P-value is the area to the left of $t = -2.5$.',
  size: 'md',
}

/** Null and alternative sampling distributions with α, β and power shaded. */
function errorsPanel(o: { x: number; y: number; w: number; h: number; mu0: number; mu1: number; se: number; alpha: number; title?: string; labels?: boolean; range: [number, number]; ticksAt: number[] }): { s: string; power: number; cut: number } {
  const zc = o.alpha === 0.05 ? 1.645 : o.alpha === 0.01 ? 2.326 : 1.282
  const cut = o.mu0 + zc * o.se
  const power = 1 - normalCdf((cut - o.mu1) / o.se)
  const p0 = (x: number) => normalPdf(x, o.mu0, o.se)
  const p1 = (x: number) => normalPdf(x, o.mu1, o.se)
  const top = o.title ? 24 : 8
  const f = frame({ L: o.x + 10, R: o.x + o.w - 10, T: o.y + top, B: o.y + o.h - 26 }, o.range, [0, p0(o.mu0) * 1.15])
  let s = o.title ? text(o.x + o.w / 2, o.y + 14, o.title, { size: 12, bold: true }) : ''
  s += shadeUnder(f, p1, o.range[0], cut, { cls: 'fig-muted', opacity: 0.45 })
  s += shadeUnder(f, p0, cut, o.range[1], { cls: 'fig-accent-2', opacity: 0.45 })
  s += g('fig-accent', curve(f, p0, { w: 2.2 }))
  s += g('fig-accent-2', curve(f, p1, { w: 2.2, dash: '6 4' }))
  s += line(f.sx(cut), f.T + 4, f.sx(cut), f.B, { w: 1.6 })
  s += axes(f, { xTicks: o.ticksAt, yAxis: false, size: 9.5 })
  s += text(f.sx(cut), f.T, `reject H₀ →`, { size: 9.5, anchor: 'start' })
  if (o.labels) {
    s += text(f.sx(o.mu0) - 8, f.sy(p0(o.mu0)) - 2, 'if H₀ true', { size: 10, cls: 'fig-accent', anchor: 'end' })
    s += text(f.sx(o.mu1) + 8, f.sy(p1(o.mu1)) - 2, 'if Hₐ true', { size: 10, cls: 'fig-accent-2', anchor: 'start' })
    s += text(f.sx(cut) - 6, f.sy(p0(o.mu0) * 0.12), 'β', { size: 13, bold: true, anchor: 'end' })
    s += text(f.sx(cut) + 8, f.sy(p0(o.mu0) * 0.06), 'α', { size: 13, bold: true, anchor: 'start', cls: 'fig-accent-2' })
  }
  return { s, power, cut }
}

export const typeErrorsFig: LessonFigureSpec = (() => {
  const p = errorsPanel({ x: 0, y: 0, w: 440, h: 230, mu0: 100, mu1: 106, se: 3, alpha: 0.05, labels: true, range: [88, 118], ticksAt: [91, 94, 97, 100, 103, 106, 109, 112, 115] })
  const s =
    p.s +
    text(220, 250, `α = 0.05 (Type I) · β ≈ ${(1 - p.power).toFixed(2)} (Type II) · power = 1 − β ≈ ${p.power.toFixed(2)}`, { size: 10.5 }) +
    text(220, 268, 'standard error 3; H₀: μ = 100, true μ = 106', { size: 10, cls: 'fig-muted' })
  return {
    svg: svg(440, 275, s),
    alt: `Two overlapping normal curves for the sample mean, each with standard error 3. The solid curve is centered at 100 (H0 true); the dashed curve is centered at 106 (the true mean). A vertical cutoff at about ${p.cut.toFixed(1)} separates "fail to reject" (left) from "reject H0" (right). The tail of the H0 curve beyond the cutoff is alpha = 0.05, the Type I error probability. The part of the alternative curve to the left of the cutoff is beta, about ${(1 - p.power).toFixed(2)}, the Type II error probability. The rest of the alternative curve, about ${p.power.toFixed(2)}, is the power.`,
    caption: 'Illustration with a one-sided test at $\\alpha = 0.05$: $\\alpha$ lives under the $H_0$ curve, $\\beta$ and power under the true curve.',
    size: 'md',
  }
})()

export const alphaBetaTradeoffFig: LessonFigureSpec = (() => {
  const common = { y: 0, w: 280, h: 190, mu0: 100, mu1: 106, se: 3, range: [88, 118] as [number, number], ticksAt: [91, 97, 100, 103, 106, 109, 115], labels: true }
  const a = errorsPanel({ ...common, x: 0, alpha: 0.05, title: 'α = 0.05' })
  const b = errorsPanel({ ...common, x: 280, alpha: 0.01, title: 'α = 0.01' })
  const s = a.s + b.s + text(140, 208, `β ≈ ${(1 - a.power).toFixed(2)}, power ≈ ${a.power.toFixed(2)}`, { size: 10.5 }) + text(420, 208, `β ≈ ${(1 - b.power).toFixed(2)}, power ≈ ${b.power.toFixed(2)}`, { size: 10.5 })
  return {
    svg: svg(560, 214, s),
    alt: `Two copies of the same null (centered at 100) and alternative (centered at 106) curves with standard error 3. Left, alpha = 0.05: the cutoff is at about ${a.cut.toFixed(1)} and beta is about ${(1 - a.power).toFixed(2)}. Right, alpha = 0.01: the cutoff moves right to about ${b.cut.toFixed(1)}, the alpha tail shrinks, and the beta region grows to about ${(1 - b.power).toFixed(2)}.`,
    caption: 'Lowering $\\alpha$ moves the cutoff away from $H_0$, so $\\beta$ goes up and power goes down.',
    size: 'lg',
  }
})()

export const powerFactorsFig: LessonFigureSpec = (() => {
  const base = { y: 0, w: 200, h: 175, mu0: 100, alpha: 0.05, labels: false, range: [90, 116] as [number, number], ticksAt: [94, 100, 106, 112] }
  const a = errorsPanel({ ...base, x: 0, mu1: 106, se: 3, title: 'true μ = 106' })
  const b = errorsPanel({ ...base, x: 200, mu1: 110, se: 3, title: 'true μ = 110' })
  const c = errorsPanel({ ...base, x: 400, mu1: 106, se: 1.5, title: 'true μ = 106, larger n' })
  const s = a.s + b.s + c.s + [a, b, c].map((p, i) => text(100 + 200 * i, 194, `power ≈ ${p.power.toFixed(2)}`, { size: 11, bold: true })).join('')
  return {
    svg: svg(600, 200, s),
    alt: `Three panels, each with the null curve centered at 100 and a dashed curve centered at the true mean; the grey region under the true curve left of the cutoff is beta. Left: true mean 106, standard error 3, power about ${a.power.toFixed(2)}. Middle: true mean 110, same standard error, the curves overlap less and power rises to about ${b.power.toFixed(2)}. Right: true mean 106 but a larger sample halves the standard error to 1.5, both curves get narrower and power rises to about ${c.power.toFixed(2)}.`,
    caption: 'Illustration with $H_0: \\mu = 100$, one-sided, $\\alpha = 0.05$: a bigger true difference or a bigger sample means less overlap and more power.',
    size: 'lg',
  }
})()

export const powerVsSampleSizeFig: LessonFigureSpec = (() => {
  const W = 420
  const H = 230
  const power = (n: number) => 1 - normalCdf(1.645 - 5 / (20 * Math.sqrt(2 / n)))
  const f = frame({ L: 52, R: W - 20, T: 16, B: 170 }, [0, 300], [0, 1])
  let s = axes(f, { xTicks: [0, 50, 100, 150, 200, 250, 300], yTicks: [0, 0.2, 0.4, 0.6, 0.8, 1], grid: true, xLabel: 'Students per group', yLabel: 'Power', size: 10 })
  s += g('fig-accent', curve(f, power, { a: 2, b: 300, w: 2.4 }))
  s += g('fig-accent-2', dot(f.sx(15), f.sy(power(15)), 4.5), text(f.sx(15) + 8, f.sy(power(15)) + 4, `n = 15: power ≈ ${power(15).toFixed(2)}`, { size: 10.5, anchor: 'start' }))
  s += line(f.L, f.sy(0.8), f.sx(198), f.sy(0.8), { cls: 'fig-muted', w: 1.2, dash: '4 3' }) + line(f.sx(198), f.sy(0.8), f.sx(198), f.B, { cls: 'fig-muted', w: 1.2, dash: '4 3' })
  s += dot(f.sx(198), f.sy(power(198)), 4.5) + text(f.sx(198) + 6, f.sy(0.8) + 16, 'about 200 per group for 0.80', { size: 10.5, anchor: 'start' })
  return {
    svg: svg(W, H, s),
    alt: `Graph of power (0 to 1) against the number of students per group (0 to 300) for detecting a 5-point gain when the standard deviation is 20. The curve rises steeply at first and then levels off toward 1. At 15 students per group the power is only about ${power(15).toFixed(2)}. A dashed guide shows that power reaches 0.80 at about 200 students per group.`,
    caption: 'Illustration only (one-sided two-sample comparison, $\\alpha = 0.05$, normal model): the AP exam asks for this reasoning, not the calculation.',
    size: 'md',
  }
})()

// ── Confidence intervals ─────────────────────────────────────────────

export const criticalValuesFig: LessonFigureSpec = {
  svg: svg(
    600,
    172,
    ...([
      [0, 1.645, '90%'],
      [200, 1.96, '95%'],
      [400, 2.576, '99%'],
    ] as [number, number, string][]).map(([x, z, lab]) =>
      normalPanel({ mu: 0, sigma: 1, x, y: 0, w: 200, h: 172, title: `${lab}: z* = ${z}`, range: [-3.6, 3.6], ticksAt: [-z, 0, z], tickFmt: (v) => (v === 0 ? '0' : fmtNum(v)), marks: [{ x: -z }, { x: z }], shade: [{ a: -z, b: z, label: lab, ly: 0.38 }] }),
    ),
  ),
  alt: 'Three standard normal curves. 90%: the middle area between z = minus 1.645 and 1.645 is shaded. 95%: the middle area between minus 1.96 and 1.96. 99%: the middle area between minus 2.576 and 2.576. The higher the confidence, the farther out z-star sits, so the interval gets wider.',
  caption: 'Critical values cut off the middle C% of the standard normal curve.',
  size: 'lg',
}

export const intervalOnLineFig: LessonFigureSpec = (() => {
  const W = 420
  const f = frame({ L: 24, R: W - 24, T: 20, B: 90 }, [0.58, 0.7], [0, 1])
  const s =
    axes(f, { xTicks: [0.58, 0.6, 0.62, 0.64, 0.66, 0.68, 0.7], xFmt: (v) => v.toFixed(2), yAxis: false, size: 10 }) +
    g('fig-accent', line(f.sx(0.598), 56, f.sx(0.682), 56, { w: 4 }), line(f.sx(0.598), 46, f.sx(0.598), 66, { w: 2 }), line(f.sx(0.682), 46, f.sx(0.682), 66, { w: 2 })) +
    dot(f.sx(0.64), 56, 5.5, 'fig-accent-2') +
    text(f.sx(0.64), 40, 'p̂ = 0.64', { size: 11, bold: true, cls: 'fig-accent-2' }) +
    text(f.sx(0.598), 80, '0.598', { size: 10.5 }) +
    text(f.sx(0.682), 80, '0.682', { size: 10.5 }) +
    arrow(f.sx(0.64), 30, f.sx(0.682), 30, { both: true, w: 1.1, size: 5 }) +
    text(f.sx(0.661), 24, 'ME ≈ 0.042', { size: 10 })
  return {
    svg: svg(W, 125, s),
    alt: 'Number line from 0.58 to 0.70. A thick bar marks the 95% confidence interval from 0.598 to 0.682, with the point estimate p-hat = 0.64 as a dot in the middle. A double arrow from 0.64 to 0.682 shows the margin of error, about 0.042.',
    caption: 'estimate ± margin of error: $0.64 \\pm 0.042$.',
    size: 'md',
  }
})()

export const tVersusZFig: LessonFigureSpec = (() => {
  const W = 420
  const f = frame({ L: 16, R: W - 16, T: 16, B: 170 }, [-4, 4], [0, 0.43])
  const s =
    g('fig-accent', curve(f, (x) => normalPdf(x), { w: 2.4 })) +
    g('fig-accent-2', curve(f, (x) => tPdf(x, 2), { w: 2.2, dash: '6 4' })) +
    g('fig-muted', curve(f, (x) => tPdf(x, 5), { w: 2, dash: '2 3' })) +
    axes(f, { xTicks: [-4, -3, -2, -1, 0, 1, 2, 3, 4], yAxis: false, size: 10 }) +
    text(f.sx(0.7), f.sy(normalPdf(0)) + 2, 'standard normal', { size: 10.5, cls: 'fig-accent', anchor: 'start' }) +
    text(f.sx(2.5), f.sy(tPdf(2.5, 2)) - 10, 't, df = 2', { size: 10.5, cls: 'fig-accent-2', anchor: 'start' }) +
    text(f.sx(-2.2), f.sy(tPdf(-2.2, 5)) - 22, 't, df = 5', { size: 10.5, cls: 'fig-muted', anchor: 'end' })
  return {
    svg: svg(W, 200, s),
    alt: 'Three symmetric curves centered at 0. The standard normal curve is tallest at the center. The t curve with 5 degrees of freedom is slightly lower in the middle with heavier tails, and the t curve with 2 degrees of freedom is lower still with the heaviest tails. As the degrees of freedom grow, the t curve approaches the normal curve.',
    caption: 't-distributions have heavier tails than the normal, so $t^* > z^*$; they approach the normal as $df$ grows.',
    size: 'md',
  }
})()

export const meVersusNFig: LessonFigureSpec = (() => {
  const W = 420
  const H = 230
  const me = (n: number) => 1.96 * Math.sqrt(0.25 / n)
  const f = frame({ L: 56, R: W - 20, T: 16, B: 170 }, [0, 2000], [0, 0.1])
  let s = axes(f, { xTicks: [0, 500, 1000, 1500, 2000], yTicks: [0, 0.02, 0.04, 0.06, 0.08, 0.1], grid: true, xLabel: 'Sample size n', yLabel: 'Margin of error', size: 10 })
  s += g('fig-accent', curve(f, me, { a: 96, b: 2000, w: 2.4 }))
  s += line(f.L, f.sy(0.03), f.sx(1068), f.sy(0.03), { cls: 'fig-accent-2', w: 1.2, dash: '4 3' }) + line(f.sx(1068), f.sy(0.03), f.sx(1068), f.B, { cls: 'fig-accent-2', w: 1.2, dash: '4 3' })
  s += dot(f.sx(1068), f.sy(me(1068)), 4.5, 'fig-accent-2') + text(f.sx(1068) + 6, f.sy(0.03) - 8, 'n = 1068 gives ME ≤ 0.03', { size: 10.5, anchor: 'start', cls: 'fig-accent-2' })
  return {
    svg: svg(W, H, s),
    alt: 'Graph of the 95% margin of error, 1.96 times the square root of 0.25 over n, against sample size n from about 100 to 2000. The curve falls steeply at first and then flattens. A dashed guide shows that the margin of error drops to 0.03 at n = 1068.',
    caption: 'Margin of error with $\\hat{p} = 0.5$ at 95% confidence: shrinking the ME gets expensive.',
    size: 'md',
  }
})()

/** 25 simulated 95% intervals for p = 0.6, n = 100 (seeded). */
export const ciCaptureFig: LessonFigureSpec = (() => {
  const p = 0.6
  const n = 100
  const r = rng(2021)
  const ivs: [number, number, number][] = []
  for (let i = 0; i < 25; i++) {
    let x = 0
    for (let j = 0; j < n; j++) if (r() < p) x++
    const ph = x / n
    const me = 1.96 * Math.sqrt((ph * (1 - ph)) / n)
    ivs.push([ph, ph - me, ph + me])
  }
  const misses = ivs.filter(([, lo, hi]) => p < lo || p > hi).length
  const W = 400
  const H = 330
  const f = frame({ L: 30, R: W - 20, T: 20, B: 290 }, [0.35, 0.85], [0, 25])
  let s = line(f.sx(p), f.T - 6, f.sx(p), f.B, { w: 1.6, dash: '5 4' }) + text(f.sx(p), f.T - 9, 'true p = 0.6', { size: 11, bold: true })
  ivs.forEach(([ph, lo, hi], i) => {
    const y = f.T + 6 + i * 10.6
    const miss = p < lo || p > hi
    const cls: Cls = miss ? 'fig-accent-2' : 'fig-accent'
    s += g(cls, line(f.sx(lo), y, f.sx(hi), y, { w: miss ? 2.6 : 1.8 }), dot(f.sx(ph), y, 2.6))
  })
  s += axes(f, { xTicks: [0.4, 0.5, 0.6, 0.7, 0.8], xFmt: (v) => v.toFixed(1), yAxis: false, size: 10 })
  s += text(W / 2, 324, `${25 - misses} of 25 intervals capture p; ${misses} miss${misses === 1 ? 'es' : ''} (in red)`, { size: 11 })
  return {
    svg: svg(W, H, s),
    alt: `Twenty-five horizontal 95% confidence intervals, one per simulated random sample of 100 from a population with true proportion 0.6, stacked vertically, with a dashed vertical line at 0.6. Each interval has a dot at its sample proportion. ${25 - misses} of the intervals cross the dashed line and capture p; ${misses} interval${misses === 1 ? '' : 's'} lie${misses === 1 ? 's' : ''} entirely to one side and miss${misses === 1 ? 'es' : ''}, drawn in red.`,
    caption: '"95% confident" describes the method: in the long run about 95% of intervals capture the parameter. Any one interval either does or does not.',
    size: 'md',
  }
})()

export const ciAsTestFig: LessonFigureSpec = (() => {
  const W = 420
  const f = frame({ L: 24, R: W - 24, T: 20, B: 110 }, [22, 38], [0, 1])
  const s =
    axes(f, { xTicks: [22, 25.4, 28, 31.4, 35, 38], yAxis: false, size: 10 }) +
    text(f.sx(28.4), 22, '95% CI for μ: (25.4, 31.4)', { size: 10.5, bold: true, cls: 'fig-accent' }) +
    g('fig-accent', line(f.sx(25.4), 40, f.sx(31.4), 40, { w: 4 }), line(f.sx(25.4), 31, f.sx(25.4), 49, { w: 2 }), line(f.sx(31.4), 31, f.sx(31.4), 49, { w: 2 })) +
    line(f.sx(28), 52, f.sx(28), 76, { cls: 'fig-muted', w: 1, dash: '3 3' }) +
    dot(f.sx(28), 80, 4.5) +
    text(f.sx(28), 98, 'μ₀ = 28: inside, fail to reject', { size: 10, anchor: 'middle' }) +
    g('fig-accent-2', dot(f.sx(35), 80, 4.5), text(f.sx(35), 70, 'μ₀ = 35: outside, reject', { size: 10, bold: true, anchor: 'middle' }))
  return {
    svg: svg(W, 140, s),
    alt: 'Number line from 22 to 38 with the 95% confidence interval for mu from 25.4 to 31.4 minutes drawn as a thick bar. The value 28 lies inside the interval, so H0: mu = 28 is not rejected. The value 35 lies outside, to the right, so H0: mu = 35 is rejected at alpha = 0.05.',
    caption: 'A 95% CI as a two-sided test at $\\alpha = 0.05$.',
    size: 'md',
  }
})()

// ── Two-variable data ────────────────────────────────────────────────

function corrSample(seed: number, rTarget: number, n = 40): Pt[] {
  const r = rng(seed)
  const pts: Pt[] = []
  for (let i = 0; i < n; i++) {
    const x = gauss(r)
    const e = gauss(r)
    pts.push([x, rTarget * x + Math.sqrt(1 - rTarget * rTarget) * e])
  }
  return pts
}
function scatterPanel(pts: Pt[], x: number, y: number, w: number, h: number, title: string, o: { line?: boolean; xr?: [number, number]; yr?: [number, number]; r?: number } = {}): string {
  const xs = pts.map((p) => p[0])
  const ys = pts.map((p) => p[1])
  const pad = (a: number[]) => {
    const lo = Math.min(...a)
    const hi = Math.max(...a)
    const d = (hi - lo) * 0.08
    return [lo - d, hi + d] as [number, number]
  }
  const f = frame({ L: x + 10, R: x + w - 10, T: y + 24, B: y + h - 8 }, o.xr ?? pad(xs), o.yr ?? pad(ys))
  let s = text(x + w / 2, y + 14, title, { size: 11.5, bold: true })
  s += rect(f.L, f.T, f.R - f.L, f.B - f.T, { cls: 'fig-muted', w: 1 })
  s += g('fig-accent', ...pts.map(([px, py]) => dot(f.sx(px), f.sy(py), o.r ?? 2.8)))
  if (o.line) {
    const l = lsrl(pts)
    s += line(f.sx(f.xr[0]), f.sy(l.a + l.b * f.xr[0]), f.sx(f.xr[1]), f.sy(l.a + l.b * f.xr[1]), { cls: 'fig-accent-2', w: 1.6 })
  }
  return s
}

export const correlationGalleryFig: LessonFigureSpec = (() => {
  const specs: [number, number][] = [
    [101, -0.95],
    [102, -0.6],
    [103, 0],
    [104, 0.6],
    [105, 0.95],
  ]
  const panels = specs.map(([seed, rt]) => {
    const pts = corrSample(seed, rt)
    return { pts, r: lsrl(pts).r }
  })
  const rq = rng(106)
  const curved: Pt[] = Array.from({ length: 40 }, (_, i) => {
    const x = -2 + (4 * i) / 39
    return [x, 4 - x * x + 0.35 * gauss(rq)] as Pt
  })
  const rc = lsrl(curved).r
  const all = [...panels, { pts: curved, r: rc }]
  const W = 540
  const H = 330
  let s = ''
  all.forEach((p, i) => {
    const cx = (i % 3) * 180
    const cy = Math.floor(i / 3) * 165
    s += scatterPanel(p.pts, cx, cy, 180, 150, `r = ${fx(p.r)}`)
  })
  s += text(450, 326, 'strong curve, yet r ≈ 0', { size: 10, cls: 'fig-muted' })
  return {
    svg: svg(W, H, s),
    alt: `Six scatterplots with their correlations. r = ${fx(all[0].r)}: points fall tightly along a downward line. r = ${fx(all[1].r)}: a looser downward cloud. r = ${fx(all[2].r)}: a round cloud with no direction. r = ${fx(all[3].r)}: a loose upward cloud. r = ${fx(all[4].r)}: points tight along an upward line. The last panel shows points along an upside-down U, a strong curved relationship, yet r = ${fx(rc)}, near 0.`,
    caption: '$r$ measures the direction and strength of a **linear** pattern only.',
    size: 'lg',
  }
})()

/** Points whose least-squares line is exactly y = a + b x (residuals projected orthogonal to 1 and x). */
function exactLine(xs: number[], a: number, b: number, seed: number, sd: number): Pt[] {
  const r = rng(seed)
  let e = xs.map(() => sd * gauss(r))
  const n = xs.length
  const mx = xs.reduce((s, v) => s + v, 0) / n
  const me = e.reduce((s, v) => s + v, 0) / n
  e = e.map((v) => v - me)
  const sxx = xs.reduce((s, v) => s + (v - mx) ** 2, 0)
  const sxe = xs.reduce((s, v, i) => s + (v - mx) * e[i], 0)
  e = e.map((v, i) => v - (sxe / sxx) * (xs[i] - mx))
  return xs.map((x, i) => [x, Math.round((a + b * x + e[i]) * 10) / 10] as Pt)
}

export const lsrlResidualsFig: LessonFigureSpec = (() => {
  const xs = [1, 1.5, 2, 3, 3.5, 4, 5, 5.5, 6, 7, 7.5, 8]
  const pts = exactLine(xs, 12, 3.5, 7, 3.2)
  const l = lsrl(pts)
  const W = 420
  const H = 260
  const f = frame({ L: 56, R: W - 20, T: 16, B: 200 }, [0, 9], [5, 50])
  let s = axes(f, { xTicks: ticks(0, 9, 1), yTicks: [10, 20, 30, 40, 50], xLabel: 'Hours studied', yLabel: 'Exam score', size: 10 })
  s += g('fig-accent', line(f.sx(0), f.sy(l.a), f.sx(9), f.sy(l.a + l.b * 9), { w: 2 }))
  for (const [x, y] of pts) {
    const yh = l.a + l.b * x
    s += g(y > yh ? 'fig-accent-2' : 'fig-muted', line(f.sx(x), f.sy(yh), f.sx(x), f.sy(y), { w: 1.6 }))
    s += dot(f.sx(x), f.sy(y), 3.6)
  }
  s += text(f.sx(6.2), f.sy(l.a + l.b * 8.6) - 4, `ŷ = ${l.a.toFixed(1)} + ${l.b.toFixed(1)}x`, { size: 11, bold: true, cls: 'fig-accent', anchor: 'end' })
  return {
    svg: svg(W, H, s),
    alt: `Scatterplot of exam score against hours studied for 12 students with the least-squares line y-hat = ${l.a.toFixed(1)} + ${l.b.toFixed(1)}x. A vertical segment joins each point to the line; these segments are the residuals. Points above the line have positive residuals and points below have negative residuals.`,
    caption: 'Residuals are the vertical gaps $y - \\hat{y}$. The LSRL makes the sum of their squares as small as possible.',
    size: 'md',
  }
})()

export const residualPlotsFig: LessonFigureSpec = (() => {
  const r1 = rng(31)
  const lin: Pt[] = Array.from({ length: 30 }, (_, i) => [1 + i * 0.3, 2 + 1.5 * (1 + i * 0.3) + 0.9 * gauss(r1)] as Pt)
  const r2 = rng(32)
  const cur: Pt[] = Array.from({ length: 30 }, (_, i) => {
    const x = 1 + i * 0.3
    return [x, 0.55 * x * x + 0.35 * gauss(r2)] as Pt
  })
  const r3 = rng(33)
  const odd: Pt[] = Array.from({ length: 29 }, (_, i) => [1 + i * 0.31, 3 + 1.2 * (1 + i * 0.31) + 0.6 * gauss(r3)] as Pt)
  odd.push([5.5, 3 + 1.2 * 5.5 + 6.5])
  const W = 600
  const H = 330
  let s = ''
  const cols: [Pt[], string, string][] = [
    [lin, 'Random scatter', 'linear model appropriate'],
    [cur, 'Curved (U shape)', 'linear model not appropriate'],
    [odd, 'One point far from 0', 'poorly predicted point'],
  ]
  const resids: string[] = []
  cols.forEach(([pts, title, note], i) => {
    const x0 = i * 200
    s += scatterPanel(pts, x0, 0, 200, 145, title, { line: true })
    const l = lsrl(pts)
    const res: Pt[] = pts.map(([x, y]) => [x, y - (l.a + l.b * x)])
    const maxR = Math.max(...res.map((p) => Math.abs(p[1]))) * 1.15
    const f = frame({ L: x0 + 10, R: x0 + 190, T: 170, B: 290 }, [Math.min(...pts.map((p) => p[0])) - 0.3, Math.max(...pts.map((p) => p[0])) + 0.3], [-maxR, maxR])
    s += rect(f.L, f.T, f.R - f.L, f.B - f.T, { cls: 'fig-muted', w: 1 })
    s += line(f.L, f.sy(0), f.R, f.sy(0), { w: 1.2, dash: '4 3' })
    s += g(i === 0 ? 'fig-accent' : 'fig-accent-2', ...res.map(([x, y]) => dot(f.sx(x), f.sy(y), 2.8)))
    s += text(x0 + 100, 306, note, { size: 10.5, bold: true })
    resids.push(title)
  })
  s += text(6, 163, 'Residual plots', { size: 10, anchor: 'start', cls: 'fig-muted' })
  s += text(300, 326, 'residual = y − ŷ, plotted against x', { size: 10, cls: 'fig-muted' })
  return {
    svg: svg(W, H, s),
    alt: 'Three columns, each with a scatterplot and its least-squares line on top and the residual plot below. Left: the residuals scatter randomly above and below zero with no pattern, so a linear model is appropriate. Middle: the data curve upward, and the residuals form a U shape (positive at both ends, negative in the middle), so a linear model is not appropriate. Right: the data follow a line except one point far above it, which shows up in the residual plot as one point far above zero.',
    caption: 'Read the residual plot, not just $r$: no pattern supports a linear model.',
    size: 'lg',
  }
})()

export const usedCarsFig: LessonFigureSpec = (() => {
  const ages = [1, 2, 2, 3, 4, 5, 6, 7, 8, 9, 10]
  const r = rng(41)
  const base: Pt[] = ages.map((a) => [a, Math.round((26 - 2.1 * a + 1.1 * gauss(r)) * 10) / 10] as Pt)
  const classic: Pt = [6, 30]
  const all = [...base, classic]
  const lAll = lsrl(all)
  const lBase = lsrl(base)
  const W = 420
  const H = 250
  const f = frame({ L: 52, R: W - 20, T: 16, B: 190 }, [0, 11], [0, 34])
  let s = axes(f, { xTicks: ticks(0, 11, 1), yTicks: [0, 10, 20, 30], xLabel: 'Age (years)', yLabel: 'Price (thousands of dollars)', size: 10 })
  s += g('fig-accent', ...base.map(([x, y]) => dot(f.sx(x), f.sy(y), 3.8)))
  s += g('fig-accent-2', dot(f.sx(classic[0]), f.sy(classic[1]), 4.6), text(f.sx(classic[0]) + 8, f.sy(classic[1]) + 4, 'classic car', { size: 10.5, anchor: 'start' }))
  s += g('fig-accent-2', line(f.sx(0), f.sy(lAll.a), f.sx(11), f.sy(lAll.a + lAll.b * 11), { w: 1.6, dash: '6 4' }))
  s += g('fig-accent', line(f.sx(0), f.sy(lBase.a), f.sx(11), f.sy(lBase.a + lBase.b * 11), { w: 1.8 }))
  s += g('fig-accent-2', line(f.sx(0.4), f.sy(7), f.sx(1.1), f.sy(7), { w: 1.6, dash: '6 4' }), text(f.sx(1.25), f.sy(7) + 4, `all 12 cars: r = ${fx(lAll.r)}`, { size: 10, anchor: 'start' }))
  s += g('fig-accent', line(f.sx(0.4), f.sy(3.5), f.sx(1.1), f.sy(3.5), { w: 1.8 }), text(f.sx(1.25), f.sy(3.5) + 4, `without it: r = ${fx(lBase.r)}`, { size: 10, anchor: 'start' }))
  return {
    svg: svg(W, H, s),
    alt: `Scatterplot of used-car price against age for 12 cars. Eleven prices fall steadily with age. One 6-year-old classic car, priced at about 30 thousand dollars, sits far above the trend. The dashed line fit to all 12 cars is pulled up toward it and has r = ${fx(lAll.r)}; the solid line fit without the classic car is steeper and has r = ${fx(lBase.r)}. The line badly underpredicts the classic car's price.`,
    caption: 'One point that does not fit the pattern can change both the line and $r$ (illustrative prices).',
    size: 'md',
  }
})()

export const extrapolationFig: LessonFigureSpec = (() => {
  const W = 440
  const H = 260
  const f = frame({ L: 52, R: W - 20, T: 20, B: 200 }, [0, 20], [20, 90])
  const r = rng(51)
  const pts: Pt[] = [3, 4, 5, 6, 7, 8, 9, 10, 11, 12].flatMap((a) => [0, 1].map(() => { const x = Math.min(12, Math.max(3, a + (r() - 0.5) * 0.6)); return [x, 30.2 + 2.4 * x + 2.2 * gauss(r)] as Pt }))
  const yh = (x: number) => 30.2 + 2.4 * x
  let s = axes(f, { xTicks: ticks(0, 20, 2), yTicks: [20, 30, 40, 50, 60, 70, 80, 90], xLabel: 'Age (years)', yLabel: 'Height (inches)', size: 10 })
  s += rect(f.sx(3), f.T, f.sx(12) - f.sx(3), f.B - f.T, { fill: 'soft', opacity: 0.08, noStroke: true, cls: 'fig-accent' })
  s += text(f.sx(7.5), f.T + 12, 'observed ages: 3 to 12', { size: 10, cls: 'fig-accent' })
  s += g('fig-accent', ...pts.map(([x, y]) => dot(f.sx(x), f.sy(y), 3)))
  s += g('fig-accent', line(f.sx(3), f.sy(yh(3)), f.sx(12), f.sy(yh(12)), { w: 2.2 }))
  s += g('fig-accent-2', line(f.sx(12), f.sy(yh(12)), f.sx(20), f.sy(yh(20)), { w: 2, dash: '6 4' }), line(f.sx(0), f.sy(yh(0)), f.sx(3), f.sy(yh(3)), { w: 2, dash: '6 4' }))
  s += dot(f.sx(8), f.sy(yh(8)), 4.5) + text(f.sx(8) + 6, f.sy(yh(8)) + 16, 'age 8: 49.4 in', { size: 10, anchor: 'start' })
  s += text(f.sx(19.8), f.sy(40), 'extrapolating: age 20 → 78.2 in,', { size: 10, anchor: 'end', cls: 'fig-accent-2' })
  s += text(f.sx(19.8), f.sy(40) + 13, 'age 40 → 126.2 in (off the chart)', { size: 10, anchor: 'end', cls: 'fig-accent-2' })
  return {
    svg: svg(W, H, s),
    alt: 'Scatterplot of height against age for children aged 3 to 12, with the line y-hat = 30.2 + 2.4x drawn solid over the data range. The prediction at age 8, 49.4 inches, is marked on the line. Outside the data the line continues as a dashed red line: back to age 0 (30.2 inches) and forward to age 20 (78.2 inches); at age 40 it would predict 126.2 inches, which is impossible because growth stops.',
    caption: 'Interpolation (inside the shaded data range) is reasonable; extrapolation (dashed) is not trustworthy.',
    size: 'md',
  }
})()

// ── Probability ──────────────────────────────────────────────────────

export const vennFig: LessonFigureSpec = (() => {
  const W = 520
  let s = ''
  // general addition rule
  s += text(130, 16, 'P(A) = 0.4, P(B) = 0.3, P(A ∩ B) = 0.1', { size: 11, bold: true })
  s += rect(10, 26, 240, 160, { w: 1.3 }) + text(20, 42, 'S', { size: 12, italic: true, anchor: 'start' })
  s += g('fig-accent', circle(100, 106, 62, { fill: 'soft', opacity: 0.18, w: 1.8 }))
  s += g('fig-accent-2', circle(162, 106, 62, { fill: 'soft', opacity: 0.18, w: 1.8 }))
  s += text(70, 50, 'A', { size: 13, bold: true, cls: 'fig-accent' }) + text(192, 50, 'B', { size: 13, bold: true, cls: 'fig-accent-2' })
  s += text(72, 110, '0.3', { size: 13, bold: true }) + text(131, 110, '0.1', { size: 13, bold: true }) + text(192, 110, '0.2', { size: 13, bold: true })
  s += text(225, 176, '0.4', { size: 12, bold: true })
  s += text(130, 204, 'P(A ∪ B) = 0.4 + 0.3 − 0.1 = 0.6', { size: 11 })
  // mutually exclusive
  s += text(390, 16, 'Mutually exclusive', { size: 11, bold: true })
  s += rect(270, 26, 240, 160, { w: 1.3 }) + text(280, 42, 'S', { size: 12, italic: true, anchor: 'start' })
  s += g('fig-accent', circle(338, 106, 50, { fill: 'soft', opacity: 0.18, w: 1.8 }))
  s += g('fig-accent-2', circle(448, 106, 50, { fill: 'soft', opacity: 0.18, w: 1.8 }))
  s += text(338, 110, 'A', { size: 13, bold: true, cls: 'fig-accent' }) + text(448, 110, 'B', { size: 13, bold: true, cls: 'fig-accent-2' })
  s += text(390, 204, 'no overlap: P(A ∩ B) = 0', { size: 11 })
  return {
    svg: svg(W, 212, s),
    alt: 'Left: a Venn diagram inside a rectangle S with overlapping circles A and B. The region in A only is 0.3, the overlap is 0.1, the region in B only is 0.2, and the region outside both circles is 0.4. P(A or B) = 0.4 + 0.3 minus 0.1 = 0.6. Right: two circles A and B that do not touch, showing mutually exclusive events with P(A and B) = 0.',
    caption: 'The overlap is counted in both $P(A)$ and $P(B)$, so subtract it once.',
    size: 'md',
  }
})()

/** Two-stage probability tree. */
function tree2(first: [string, string][], second: [string, string][][], ends: string[], o: { W?: number; title?: string } = {}): string {
  const W = o.W ?? 460
  const H = 230
  const rootX = 20
  const rootY = 115
  const mid = 150
  const leaf = 290
  let s = dot(rootX, rootY, 3.5)
  const ys1 = [62, 168]
  const leafYs = [30, 92, 138, 200]
  first.forEach(([lab, p], i) => {
    const y1 = ys1[i]
    s += line(rootX, rootY, mid - 8, y1, { w: 1.5 })
    s += text((rootX + mid) / 2 - 4, (rootY + y1) / 2 + (i === 0 ? -6 : 14), p, { size: 11, cls: 'fig-accent' })
    s += text(mid, y1 + 4, lab, { size: 11.5, bold: true, anchor: 'start' })
    second[i].forEach(([lab2, p2], j) => {
      const y2 = leafYs[2 * i + j]
      const x0 = mid + 8 + lab.length * 6.6
      s += line(x0, y1, leaf - 6, y2, { w: 1.5 })
      s += text((x0 + leaf) / 2, (y1 + y2) / 2 + (j === 0 ? -6 : 14), p2, { size: 11, cls: 'fig-accent' })
      s += text(leaf, y2 + 4, lab2, { size: 11.5, bold: true, anchor: 'start' })
      s += text(W - 6, y2 + 4, ends[2 * i + j], { size: 11, anchor: 'end' })
    })
  })
  return svg(W, H, s)
}

export const diseaseTreeFig: LessonFigureSpec = {
  svg: tree2(
    [
      ['Disease', '0.02'],
      ['No disease', '0.98'],
    ],
    [
      [
        ['Positive', '0.95'],
        ['Negative', '0.05'],
      ],
      [
        ['Positive', '0.10'],
        ['Negative', '0.90'],
      ],
    ],
    ['0.02 × 0.95 = 0.019', '0.02 × 0.05 = 0.001', '0.98 × 0.10 = 0.098', '0.98 × 0.90 = 0.882'],
    { W: 500 },
  ),
  alt: 'Probability tree. First branches: disease 0.02 and no disease 0.98. From disease: positive 0.95 and negative 0.05, giving 0.019 and 0.001. From no disease: positive 0.10 and negative 0.90, giving 0.098 and 0.882. The two positive paths add to 0.117, and P(disease given positive) = 0.019 divided by 0.117, about 0.162.',
  caption: 'Positive tests come from two paths: $0.019 + 0.098 = 0.117$, so $P(\\text{disease} \\mid +) = 0.019/0.117 \\approx 0.162$.',
  size: 'md',
}

export const marblesTreeFig: LessonFigureSpec = {
  svg: tree2(
    [
      ['Red', '4/10'],
      ['Blue', '6/10'],
    ],
    [
      [
        ['Red', '3/9'],
        ['Blue', '6/9'],
      ],
      [
        ['Red', '4/9'],
        ['Blue', '5/9'],
      ],
    ],
    ['12/90 ≈ 0.133', '24/90 ≈ 0.267', '24/90 ≈ 0.267', '30/90 ≈ 0.333'],
  ),
  alt: 'Probability tree for drawing two marbles without replacement from 4 red and 6 blue. First draw: red 4/10, blue 6/10. After red: red 3/9, blue 6/9. After blue: red 4/9, blue 5/9. Path products: red-red 12/90 (about 0.133), red-blue 24/90, blue-red 24/90, blue-blue 30/90. The four paths add to 1.',
  caption: 'Without replacement the second-draw branches change: $P(R_1 \\cap R_2) = \\frac{4}{10} \\cdot \\frac{3}{9}$.',
  size: 'md',
}

function pmfFigure(xs: number[], ps: number[], o: { mean?: number; xLabel: string; yMax?: number; W?: number; hi?: (x: number) => boolean; extra?: (f: Frame) => string; labels?: boolean; fmt?: (p: number) => string }): string {
  const W = o.W ?? 380
  const H = 220
  const f = frame({ L: 52, R: W - 16, T: 18, B: 172 }, [xs[0] - 0.7, xs[xs.length - 1] + 0.7], [0, o.yMax ?? 0.5])
  const yt = ticks(0, o.yMax ?? 0.5, (o.yMax ?? 0.5) <= 0.3 ? 0.05 : 0.1)
  let s = axes(f, { xTicks: xs, yTicks: yt, xFmt: (v) => fmtNum(v), yLabel: 'Probability', grid: true, size: 10 })
  if (o.xLabel) s += text((f.L + f.R) / 2, f.B + 34, o.xLabel, { size: 11 })
  s += probBars(f, xs, ps, { hi: o.hi, labels: o.labels ?? true, fmt: o.fmt })
  if (o.mean !== undefined) {
    if (o.xLabel)
      s += g('fig-accent-2', line(f.sx(o.mean), f.T + 14, f.sx(o.mean), f.B, { w: 1.6, dash: '5 3' }), text(f.sx(o.mean) - 5, f.T + 10, `μ = ${o.mean}`, { size: 10.5, bold: true, anchor: 'end' }))
    else s += g('fig-accent-2', polygon3(f.sx(o.mean), f.B), text(f.sx(o.mean), f.B + 34, `μ = ${o.mean}`, { size: 10.5, bold: true }))
  }

  s += o.extra?.(f) ?? ''
  return svg(W, H, s)
}
const polygon3 = (x: number, y: number) => `<polygon points="${x},${y + 1} ${x - 7},${y + 13} ${x + 7},${y + 13}" fill="currentColor"/>`

export const discretePmfFig: LessonFigureSpec = {
  svg: pmfFigure([0, 1, 2, 3], [0.1, 0.3, 0.4, 0.2], { xLabel: 'X' }),
  alt: 'Probability histogram with bars at X = 0, 1, 2 and 3 of heights 0.1, 0.3, 0.4 and 0.2. The bar heights add to 1.',
  caption: 'The distribution as a probability histogram: bar heights are probabilities.',
  size: 'sm',
}

export const balancePointFig: LessonFigureSpec = {
  svg: pmfFigure([0, 1, 2, 3], [0.1, 0.3, 0.4, 0.2], { xLabel: '', mean: 1.7 }),
  alt: 'The same probability histogram (0.1, 0.3, 0.4, 0.2 at X = 0, 1, 2, 3) resting on a triangle placed at 1.7, the expected value, where the histogram would balance. 1.7 is between the bars, not one of the possible values.',
  caption: 'The expected value is the balance point of the probability histogram.',
  size: 'sm',
}

export const marblesCdfFig: LessonFigureSpec = (() => {
  const W = 540
  const H = 210
  const xs = [0, 1, 2]
  const ps = [0.1, 0.6, 0.3]
  const cum = [0.1, 0.7, 1]
  const f1 = frame({ L: 50, R: 250, T: 28, B: 160 }, [-0.7, 2.7], [0, 1])
  const f2 = frame({ L: 320, R: 520, T: 28, B: 160 }, [-0.7, 2.7], [0, 1])
  let s = text(150, 14, 'P(X = x)', { size: 12, bold: true }) + text(420, 14, 'P(X ≤ x)', { size: 12, bold: true })
  s += axes(f1, { xTicks: xs, yTicks: [0, 0.2, 0.4, 0.6, 0.8, 1], grid: true, xLabel: 'X = number of red', size: 10 })
  s += probBars(f1, xs, ps, { labels: true })
  s += axes(f2, { xTicks: xs, yTicks: [0, 0.2, 0.4, 0.6, 0.8, 1], grid: true, xLabel: 'X = number of red', size: 10 })
  s += probBars(f2, xs, cum, { labels: true })
  return {
    svg: svg(W, H, s),
    alt: 'Left: probability histogram for the number of red marbles in two draws: P(X = 0) = 0.10, P(X = 1) = 0.60, P(X = 2) = 0.30. Right: the cumulative probabilities as bars: P(X ≤ 0) = 0.10, P(X ≤ 1) = 0.70, P(X ≤ 2) = 1.00. Each cumulative bar is the previous one plus the next probability.',
    caption: 'Exact and cumulative probabilities for the marble draw.',
    size: 'lg',
  }
})()

export const routesFig: LessonFigureSpec = (() => {
  const W = 420
  const H = 210
  const f = frame({ L: 16, R: W - 16, T: 16, B: 160 }, [0, 60], [0, normalPdf(30, 30, 2) * 1.08])
  const s =
    g('fig-accent', curve(f, (x) => normalPdf(x, 30, 2), { w: 2.4, steps: 300 })) +
    g('fig-accent-2', curve(f, (x) => normalPdf(x, 30, 9), { w: 2.4, dash: '6 4' })) +
    g('fig-muted', line(f.sx(35), f.T, f.sx(35), f.B, { w: 1.4, dash: '3 3' })) +
    text(f.sx(35) + 4, f.T + 10, '35 min deadline', { size: 10, anchor: 'start', cls: 'fig-muted' }) +
    text(f.sx(28.6), f.sy(normalPdf(30, 30, 2)) + 10, 'Route A: SD 2', { size: 10.5, anchor: 'end', cls: 'fig-accent' }) +
    text(f.sx(44), f.sy(normalPdf(44, 30, 9)) - 8, 'Route B: SD 9', { size: 10.5, anchor: 'start', cls: 'fig-accent-2' }) +
    axes(f, { xTicks: ticks(0, 60, 10), yAxis: false, xLabel: 'Delivery time (minutes)', size: 10 })
  return {
    svg: svg(W, H, s),
    alt: 'Two curves for delivery time, both centered at 30 minutes. Route A (standard deviation 2) is tall and narrow, almost all of it left of a dashed line at the 35-minute deadline. Route B (standard deviation 9) is low and wide, with a sizeable part of its area beyond 35 minutes.',
    caption: 'Same mean, different risk (shapes drawn as normal curves for illustration).',
    size: 'md',
  }
})()

// ── Binomial ─────────────────────────────────────────────────────────

const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i)

export const freeThrowsFig: LessonFigureSpec = (() => {
  const xs = range(8, 20)
  const ps = xs.map((k) => binomPmf(20, 0.8, k))
  return {
    svg: pmfFigure(xs, ps, { xLabel: 'X = free throws made out of 20', mean: 16, yMax: 0.25, W: 440, labels: false }),
    alt: 'Probability histogram of the binomial distribution with n = 20 and p = 0.8 for X from 8 to 20 (values below 8 have tiny probabilities). The tallest bars are at 16 and 17, about 0.22 and 0.20, and the distribution is slightly skewed left. A dashed line marks the mean, 16.',
    caption: '$X \\sim B(20, 0.8)$: mean $np = 16$, SD $\\approx 1.79$.',
    size: 'md',
  }
})()

export const binomAtLeastThreeFig: LessonFigureSpec = {
  svg: pmfFigure(range(0, 5), range(0, 5).map((k) => binomPmf(5, 0.4, k)), { xLabel: 'X ~ B(5, 0.4)', hi: (x) => x >= 3, fmt: (p) => p.toFixed(4) }),
  alt: 'Probability histogram of B(5, 0.4): P(0) = 0.0778, P(1) = 0.2592, P(2) = 0.3456, P(3) = 0.2304, P(4) = 0.0768, P(5) = 0.0102. The bars for 3, 4 and 5 are highlighted; together they make P(X ≥ 3) = 0.3174.',
  caption: '$P(X \\ge 3)$ is the sum of the highlighted bars.',
  size: 'md',
}

export const binomCumulativeFig: LessonFigureSpec = (() => {
  const xs = range(0, 5)
  let c = 0
  const cum = xs.map((k) => (c += binomPmf(5, 0.4, k)))
  return {
    svg: pmfFigure(xs, cum, { xLabel: 'k', yMax: 1, hi: (x) => x === 2, fmt: (p) => p.toFixed(4) }),
    alt: 'Bars showing the cumulative probabilities P(X ≤ k) for B(5, 0.4): 0.0778, 0.3370, 0.6826, 0.9130, 0.9898 and 1.0000 for k = 0 to 5. The bar at k = 2 (0.6826) is highlighted, because P(X ≥ 3) = 1 minus 0.6826 = 0.3174.',
    caption: 'Cumulative probabilities only go up, ending at 1. $P(X \\ge 3) = 1 - P(X \\le 2)$.',
    size: 'md',
  }
})()

export const couponFig: LessonFigureSpec = (() => {
  const xs = range(4, 26)
  const ps = xs.map((k) => binomPmf(40, 0.35, k))
  const sd = Math.sqrt(40 * 0.35 * 0.65)
  return {
    svg: pmfFigure(xs, ps, {
      xLabel: 'X = coupon users out of 40',
      yMax: 0.15,
      W: 480,
      labels: false,
      hi: (x) => x === 22,
      mean: 14,
      extra: (f) =>
        arrow(f.sx(14), f.sy(0.14), f.sx(14 + sd), f.sy(0.14), { w: 1.2, size: 5 }) +
        text(f.sx(14 + sd / 2), f.sy(0.14) - 4, 'σ ≈ 3.02', { size: 10 }) +
        g('fig-accent-2', line(f.sx(22), f.sy(0.006), f.sx(22), f.sy(0.04), { w: 1.2 }), text(f.sx(22), f.sy(0.04) - 16, '22 is about', { size: 10, bold: true }), text(f.sx(22), f.sy(0.04) - 4, '2.65 SD above', { size: 10, bold: true })),
    }),
    alt: 'Probability histogram of B(40, 0.35) for X from 4 to 26, peaking at 14 with bars falling off on both sides. A dashed line marks the mean 14 and an arrow shows one standard deviation, about 3.02. The bar at 22 is highlighted far out in the right tail, about 2.65 standard deviations above the mean, where the probabilities are very small.',
    caption: 'A count of 22 sits far out in the tail when $p = 0.35$.',
    size: 'md',
  }
})()

export const countToProportionFig: LessonFigureSpec = (() => {
  const W = 460
  const H = 220
  const xs = range(38, 82)
  const ps = xs.map((k) => binomPmf(200, 0.3, k))
  const f = frame({ L: 20, R: W - 20, T: 16, B: 140 }, [37, 83], [0, 0.07])
  let s = probBars(f, xs, ps, { width: 0.9 })
  s += axes(f, { xTicks: [40, 50, 60, 70, 80], yAxis: false, size: 10 })
  s += text(f.L, 168, 'count X', { size: 10.5, anchor: 'start' })
  s += line(f.L, 182, f.R, 182, { w: 1.2 }) + [40, 50, 60, 70, 80].map((v) => line(f.sx(v), 182, f.sx(v), 186, { w: 1 }) + text(f.sx(v), 198, (v / 200).toFixed(2), { size: 10 })).join('')
  s += text(f.L, 214, 'proportion p̂ = X/200', { size: 10.5, anchor: 'start' })
  s += g('fig-accent-2', line(f.sx(60), f.T, f.sx(60), f.B, { w: 1.4, dash: '4 3' }), text(f.sx(60) + 4, f.T + 10, 'mean 60 ↔ 0.30', { size: 10, anchor: 'start' }))
  return {
    svg: svg(W, H, s),
    alt: 'Probability histogram of X ~ B(200, 0.3), a nearly symmetric bell centered at 60 with most of the probability between about 45 and 75. Two axes run underneath: the count X (40 to 80) and the matching sample proportion X/200 (0.20 to 0.40). The mean count 60 lines up with the mean proportion 0.30.',
    caption: 'Dividing by $n$ relabels the axis: same shape, mean $p$, SD $\\sqrt{p(1-p)/n}$.',
    size: 'md',
  }
})()

// ── Collecting data and experiments ──────────────────────────────────

export const samplingMethodsFig: LessonFigureSpec = (() => {
  const cols = 10
  const rows = 6
  const W = 520
  const H = 330
  const panel = (x0: number, y0: number, title: string, chosen: (r: number, c: number) => boolean, deco = '') => {
    let s = text(x0 + 125, y0 + 14, title, { size: 12, bold: true })
    for (let r = 0; r < rows; r++)
      for (let c = 0; c < cols; c++) {
        const x = x0 + 20 + c * 22
        const y = y0 + 34 + r * 20
        s += chosen(r, c) ? dot(x, y, 6, 'fig-accent') : g('fig-muted', circle(x, y, 5, { w: 1.2 }))
      }
    return s + deco
  }
  const rr = rng(77)
  const srs = new Set<number>()
  while (srs.size < 10) srs.add(Math.floor(rr() * 60))
  const strat = new Set<number>()
  for (let st = 0; st < 3; st++) {
    let k = 0
    while (k < 3 + (st === 0 ? 1 : 0)) {
      const idx = st * 20 + Math.floor(rr() * 20)
      if (!strat.has(idx)) {
        strat.add(idx)
        k++
      }
    }
  }
  const stratDeco = [0, 1, 2].map((st) => rect(264 + 8, 160 + 24 + st * 40, 226, 38, { rx: 5, cls: 'fig-muted', w: 1, dash: '4 3' })).join('')
  const clusterOf = (r: number, c: number) => Math.floor(r / 2) * 2 + Math.floor(c / 5)
  const clusterDeco = range(0, 5)
    .map((k) => rect(264 + 8 + (k % 2) * 110, 24 + Math.floor(k / 2) * 40, 108, 38, { rx: 5, cls: 'fig-muted', w: 1, dash: '4 3' }))
    .join('')
  const s =
    panel(0, 0, 'Simple random sample', (r, c) => srs.has(r * cols + c)) +
    panel(260, 0, 'Cluster sample', (r, c) => clusterOf(r, c) === 1 || clusterOf(r, c) === 4, clusterDeco) +
    panel(0, 160, 'Systematic (every 6th)', (r, c) => (r * cols + c) % 6 === 3) +
    panel(260, 160, 'Stratified random sample', (r, c) => strat.has(r * cols + c), stratDeco)
  return {
    svg: svg(W, H, s),
    alt: 'Four grids of 60 people, with the chosen people as filled dots. Simple random sample: 10 dots scattered with no pattern. Cluster sample: the grid is split into six dashed blocks and two whole blocks are filled. Systematic: every 6th person along the list is filled, in an even repeating pattern. Stratified: the grid is split into three dashed horizontal strata and a few people are chosen at random from every stratum.',
    caption: 'Clusters: take ALL of a few groups. Strata: take SOME from EVERY group.',
    size: 'lg',
  }
})()

/** Completely randomized design flow chart. */
function crdFigure(units: string, g1: string, g2: string, response: string): string {
  const W = 540
  const H = 150
  return svg(
    W,
    H,
    box(70, 75, 120, 56, [units, 'experimental units'], { size: 11 }),
    arrow(130, 75, 172, 75),
    box(222, 75, 92, 50, ['Random', 'assignment'], { size: 11, cls: 'fig-accent' }),
    arrow(268, 62, 312, 35),
    arrow(268, 88, 312, 115),
    box(370, 35, 116, 44, g1.split('|'), { size: 11 }),
    box(370, 115, 116, 44, g2.split('|'), { size: 11 }),
    arrow(428, 35, 462, 66),
    arrow(428, 115, 462, 84),
    box(500, 75, 72, 56, ['Compare', ...response.split('|')], { size: 10.5 }),
  )
}

export const crdDrugFig: LessonFigureSpec = {
  svg: crdFigure('200 patients', 'Group 1:|new drug', 'Group 2:|placebo', 'blood|pressure'),
  alt: 'Flow chart of a completely randomized design: 200 patients go to a random assignment box, which splits them into group 1 (new drug) and group 2 (placebo). Arrows from both groups lead to a final box: compare blood pressure change after 8 weeks.',
  caption: 'Completely randomized design for the drug study.',
  size: 'md',
}

export const crdSixtyFig: LessonFigureSpec = {
  svg: crdFigure('60 patients', 'Drug A|(30 patients)', 'Placebo|(30 patients)', 'responses'),
  alt: 'Flow chart: 60 patients, then random assignment, splitting into 30 patients who receive drug A and 30 who receive a placebo; both arrows lead to a box that compares the responses.',
  caption: 'Completely randomized design: one random split, then compare.',
  size: 'md',
}

export const blockDesignFig: LessonFigureSpec = (() => {
  const W = 560
  const H = 210
  let s = box(60, 105, 100, 50, ['60 subjects'], { size: 11 })
  ;[
    [55, 'Males (30)'],
    [155, 'Females (30)'],
  ].forEach(([y, lab]) => {
    const yy = y as number
    s += arrow(110, 105, 150, yy)
    s += box(205, yy, 100, 40, [lab as string], { size: 11, bold: true })
    s += arrow(255, yy, 282, yy)
    s += box(320, yy, 72, 40, ['Random', 'assignment'], { size: 10, cls: 'fig-accent' })
    s += arrow(356, yy - 6, 392, yy - 22) + arrow(356, yy + 6, 392, yy + 22)
    s += box(442, yy - 22, 96, 26, ['New diet (15)'], { size: 10 })
    s += box(442, yy + 22, 96, 26, ['Control (15)'], { size: 10 })
    s += arrow(490, yy - 22, 510, yy - 6) + arrow(490, yy + 22, 510, yy + 6)
    s += text(530, yy + 4, 'Compare', { size: 10, anchor: 'middle' })
  })
  s += text(205, 200, 'Block by gender first', { size: 10, cls: 'fig-muted' }) + text(400, 200, 'then randomize within each block', { size: 10, cls: 'fig-muted' })
  return {
    svg: svg(W, H, s),
    alt: 'Flow chart of a randomized block design: 60 subjects are split by gender into a block of 30 males and a block of 30 females. Within each block, random assignment puts 15 on the new diet and 15 on the control diet, and the treatments are compared within each block.',
    caption: 'Randomized block design: randomization happens separately inside each block.',
    size: 'lg',
  }
})()

// ── Chi-square (independence and homogeneity only) ───────────────────

export const chiSquareTailFig: LessonFigureSpec = (() => {
  const W = 420
  const H = 210
  const pdf = (x: number) => chiSqPdf(x, 2)
  const f = frame({ L: 16, R: W - 16, T: 16, B: 160 }, [0, 12], [0, 0.55])
  const s =
    shadeUnder(f, pdf, 5.3, 12, { cls: 'fig-accent-2', opacity: 0.4 }) +
    g('fig-accent', curve(f, pdf, { a: 0.001, w: 2.4, steps: 240 })) +
    line(f.sx(5.3), f.B, f.sx(5.3), f.sy(pdf(5.3)) - 20, { w: 1.6, cls: 'fig-accent-2' }) +
    text(f.sx(5.3), f.sy(pdf(5.3)) - 26, 'χ² ≈ 5.30', { size: 11, bold: true, cls: 'fig-accent-2' }) +
    text(f.sx(7.6), f.sy(0.06), `area ≈ ${Math.exp(-5.3 / 2).toFixed(2)}`, { size: 11, bold: true, cls: 'fig-accent-2' }) +
    axes(f, { xTicks: ticks(0, 12, 2), yAxis: false, xLabel: 'χ² (df = 2)', size: 10 })
  return {
    svg: svg(W, H, s),
    alt: 'Chi-square density curve with 2 degrees of freedom: it starts at its highest point at 0 and decreases steadily to the right, never going below 0 on the horizontal axis. The observed value 5.30 is marked and the right-tail area beyond it is shaded and labelled about 0.07, the p-value.',
    caption: 'The p-value is always the right-tail area under the chi-square curve.',
    size: 'md',
  }
})()

export const chiSquareDfFig: LessonFigureSpec = (() => {
  const W = 420
  const H = 210
  const f = frame({ L: 16, R: W - 16, T: 16, B: 160 }, [0, 30], [0, 0.55])
  const specs: [number, Cls, string, number, number][] = [
    [1, 'fig-accent-2', 'df = 1', 1.1, 0.24],
    [5, 'fig-accent', 'df = 5', 4.2, 0.17],
    [15, 'fig-muted', 'df = 15', 13, 0.09],
  ]
  let s = ''
  for (const [k, cls, lab, lx, ly] of specs) {
    s += g(cls, curve(f, (x) => chiSqPdf(x, k), { a: k === 1 ? 0.41 : 0.001, w: 2.3, steps: 300 }))
    s += text(f.sx(lx), f.sy(ly), lab, { size: 10.5, bold: true, cls, anchor: 'start' })
  }
  s += axes(f, { xTicks: ticks(0, 30, 5), yAxis: false, xLabel: 'χ²', size: 10 })
  return {
    svg: svg(W, H, s),
    alt: 'Three chi-square density curves. With 1 degree of freedom the curve is very high near 0 and drops quickly: strongly right-skewed. With 5 degrees of freedom it rises to a peak near 3 and has a long right tail. With 15 degrees of freedom the peak is near 13 and the curve is much more symmetric and spread out to the right.',
    caption: 'As $df$ grows, the chi-square curve shifts right and becomes less skewed.',
    size: 'md',
  }
})()
