/**
 * Hand-drawn SVG figures for the AP Biology text lessons (bio-*-partN.ts).
 * Original schematic drawings, generated from simple geometry and from the
 * standard models where a curve is shown (Michaelis–Menten saturation,
 * logistic growth, Hardy–Weinberg p², 2pq, q²). Labels use the lesson's own
 * numbers and names so the picture and the prose agree.
 *
 * Every figure follows src/lib/lesson-figure.ts: one <svg> with a viewBox,
 * drawing tags only, currentColor strokes and the fig-* theme classes, so it
 * works in light and dark mode. Built with src/data/lesson-figures/sci-draw.ts.
 */
import type { LessonFigureSpec } from '@/lib/lesson-figure'
import {
  type Pt,
  arrow,
  axes,
  box,
  circle,
  curve,
  dot,
  ellipse,
  frame,
  g,
  hGuide,
  line,
  lines,
  path,
  polygon,
  polyline,
  r1,
  rect,
  svg,
  text,
  ticks,
  vGuide,
} from '@/data/lesson-figures/sci-draw'

// ── Local helpers ────────────────────────────────────────────────────

/** Small label with a leader line from (x1, y1) to the text at (x2, y2). */
function callout(x1: number, y1: number, x2: number, y2: number, s: string, anchor: 'start' | 'end' | 'middle' = 'start', size = 11) {
  return line(x1, y1, x2, y2, { cls: 'fig-muted', w: 1 }) + dot(x1, y1, 2) + text(x2 + (anchor === 'start' ? 3 : anchor === 'end' ? -3 : 0), y2 + 4, s, { size, anchor })
}

/** Catmull-Rom (cubic Hermite) curve through knots [x, y] sorted by x; flat outside the range. */
function spline(knots: [number, number][]) {
  const k = [[knots[0][0] - 1, knots[0][1]] as [number, number], ...knots, [knots[knots.length - 1][0] + 1, knots[knots.length - 1][1]] as [number, number]]
  return (t: number) => {
    if (t <= knots[0][0]) return knots[0][1]
    for (let i = 1; i < k.length - 2; i++) {
      const [t1, v1] = k[i]
      const [t2, v2] = k[i + 1]
      if (t <= t2) {
        const [t0, v0] = k[i - 1]
        const [t3, v3] = k[i + 2]
        const m1 = ((v2 - v0) / (t2 - t0)) * (t2 - t1)
        const m2 = ((v3 - v1) / (t3 - t1)) * (t2 - t1)
        const u = (t - t1) / (t2 - t1)
        return (2 * u ** 3 - 3 * u ** 2 + 1) * v1 + (u ** 3 - 2 * u ** 2 + u) * m1 + (-2 * u ** 3 + 3 * u ** 2) * v2 + (u ** 3 - u ** 2) * m2
      }
    }
    return knots[knots.length - 1][1]
  }
}

/** Isometric-ish cube outline with its front face at (x, y) (top-left) and side s px. */
function cube(x: number, y: number, s: number, cls = 'fig-accent') {
  const d = s * 0.35
  const front: Pt[] = [[x, y], [x + s, y], [x + s, y + s], [x, y + s]]
  const top: Pt[] = [[x, y], [x + d, y - d], [x + s + d, y - d], [x + s, y]]
  const side: Pt[] = [[x + s, y], [x + s + d, y - d], [x + s + d, y + s - d], [x + s, y + s]]
  return g(cls, polygon(front, { fill: 'soft', opacity: 0.12 }), polygon(top, { fill: 'soft', opacity: 0.25 }), polygon(side, { fill: 'soft', opacity: 0.35 }))
}

/** A phospholipid with head at (x, y); tails point down when dir = 1, up when dir = -1. */
function phospholipid(x: number, y: number, dir: 1 | -1, kink = false) {
  const L = 26
  let s = circle(x, y, 5.5, { fill: 'solid', noStroke: true, cls: 'fig-accent' })
  const y0 = y + dir * 5
  s += line(x - 2.5, y0, x - 2.5, y0 + dir * L, { w: 1.4 })
  if (kink) s += polyline([[x + 2.5, y0], [x + 2.5, y0 + dir * L * 0.5], [x + 7, y0 + dir * L]], { w: 1.4 })
  else s += line(x + 2.5, y0, x + 2.5, y0 + dir * L, { w: 1.4 })
  return s
}

/** A row of phospholipids forming a bilayer between y = top and y = top + 72, from x0 to x1. */
function bilayer(x0: number, x1: number, top: number, step = 14, kinks: number[] = []) {
  let s = ''
  let i = 0
  for (let x = x0; x <= x1; x += step, i++) {
    s += phospholipid(x, top, 1, kinks.includes(i)) + phospholipid(x, top + 72, -1, kinks.includes(i + 100))
  }
  return s
}

// ── Cell structure ───────────────────────────────────────────────────

/** cs1-sa-vol: cubes of side 1, 2 and 4 μm with the lesson's SA:V values. */
export const saVolCubesFig: LessonFigureSpec = {
  svg: svg(
    420,
    220,
    cube(30, 136, 20),
    cube(110, 116, 40),
    cube(230, 76, 80),
    text(40, 182, '1 μm', { size: 12, bold: true }),
    text(130, 182, '2 μm', { size: 12, bold: true }),
    text(270, 182, '4 μm', { size: 12, bold: true }),
    lines(40, 200, ['SA:V = 6:1'], { size: 11 }),
    lines(130, 200, ['SA:V = 3:1'], { size: 11 }),
    lines(270, 200, ['SA:V = 1.5:1'], { size: 11 }),
    lines(345, 60, ['SA = 6s²', 'V = s³', 'SA:V = 6/s'], { size: 11, anchor: 'start', gap: 16 }),
    text(210, 22, 'Side doubles: SA × 4, volume × 8, SA:V halves', { size: 12, cls: 'fig-accent-2' }),
  ),
  alt: 'Three cubes drawn to scale with sides 1, 2 and 4 micrometers. Their surface-area-to-volume ratios are 6 to 1, 3 to 1 and 1.5 to 1. Each time the side doubles, surface area grows 4 times, volume grows 8 times, and the ratio halves.',
  caption: 'Bigger cube, smaller surface per unit of volume.',
  size: 'md',
}

/** cs2-comparison: prokaryotic vs eukaryotic (animal) cell, schematic and not to scale. */
export const proVsEukCellFig: LessonFigureSpec = (() => {
  // Prokaryote: capsule shape at left.
  const pro =
    rect(30, 80, 140, 70, { rx: 35, w: 2.2 }) +
    rect(36, 86, 128, 58, { rx: 29, w: 1.2 }) +
    g('fig-accent', path('M 70 112 q 10 -14 20 0 t 20 0 t 20 -4 q -8 14 -22 10 t -22 4 q -10 -2 4 -12', { w: 1.6 })) +
    circle(140, 128, 7, { w: 1.4, cls: 'fig-accent-2' }) +
    [52, 60, 150, 56, 120, 94].map((x, i) => dot(x, [100, 130, 104, 118, 104, 134][i], 2)).join('') +
    path('M 170 115 q 14 -10 24 0 t 24 0', { w: 1.6 }) +
    text(100, 40, 'Prokaryotic cell', { size: 13, bold: true }) +
    text(100, 56, '(0.1–5 μm)', { size: 11, cls: 'fig-muted' }) +
    callout(100, 112, 90, 184, 'nucleoid (circular DNA)', 'middle') +
    callout(140, 128, 150, 200, 'plasmid', 'middle') +
    callout(52, 100, 30, 66, 'ribosomes', 'middle') +
    callout(36, 128, 40, 222, 'cell wall', 'middle') +
    text(220, 100, 'flagellum', { size: 11, anchor: 'end' })
  // Eukaryote (animal) at right.
  const cx = 395
  const cy = 135
  const euk =
    ellipse(cx, cy, 130, 95, { w: 2.2 }) +
    g('fig-accent', circle(cx - 25, cy - 5, 34, { w: 1.6 }), circle(cx - 25, cy - 5, 30, { w: 1.2 }), circle(cx - 30, cy - 8, 10, { fill: 'soft', opacity: 0.5, noStroke: true })) +
    // rough ER arcs around the nucleus
    [44, 52, 60].map((r) => path(`M ${cx - 25 - r} ${cy + 10} A ${r} ${r} 0 0 0 ${cx - 25} ${cy + r - 5}`, { w: 1.2 })).join('') +
    [0, 1, 2, 3, 4, 5].map((k) => dot(cx - 25 - 48 * Math.cos(0.3 + k * 0.22), cy - 5 + 48 * Math.sin(0.3 + k * 0.22) + 10, 1.8)).join('') +
    // Golgi stack
    [0, 1, 2, 3].map((k) => path(`M ${cx + 40} ${cy + 30 + k * 7} q 25 -8 50 0`, { w: 1.6 })).join('') +
    // mitochondria
    g('fig-accent-2', ellipse(cx + 60, cy - 50, 22, 10, { w: 1.5 }), path(`M ${cx + 44} ${cy - 50} l 6 -6 l 6 10 l 6 -10 l 6 10 l 6 -10 l 6 6`, { w: 1 })) +
    g('fig-accent-2', ellipse(cx - 70, cy + 55, 20, 9, { w: 1.5 })) +
    [cx + 90, cx + 20, cx - 90, cx + 80].map((x, i) => dot(x, [cy - 10, cy + 70, cy - 40, cy + 60][i], 2)).join('') +
    text(cx, 22, 'Eukaryotic cell (animal)', { size: 13, bold: true }) +
    text(cx, 38, '(10–100 μm; not to scale)', { size: 11, cls: 'fig-muted' }) +
    callout(cx - 5, cy - 30, cx + 20, cy - 80, 'nucleus', 'start') +
    callout(cx - 85, cy + 15, cx - 160, cy + 60, 'rough ER', 'end') +
    callout(cx + 65, cy + 30, cx + 140, cy + 20, 'Golgi', 'start') +
    callout(cx + 82, cy - 50, cx + 120, cy - 82, 'mitochondrion', 'start') +
    callout(cx + 128, cy + 20, cx + 140, cy + 52, 'plasma membrane', 'start')
  return {
    svg: svg(640, 250, pro, euk),
    alt: 'Side-by-side schematic cells, not to scale. The prokaryotic cell is a small capsule with a cell wall outside its plasma membrane, a circular DNA loop free in the nucleoid region, a small plasmid ring, scattered ribosomes and a flagellum; it has no membrane-bound organelles. The animal eukaryotic cell is much larger and has a nucleus with a double envelope and nucleolus, rough ER curving around the nucleus, a Golgi stack, mitochondria and ribosomes inside its plasma membrane.',
    caption: 'Prokaryotes: no nucleus and no membrane-bound organelles. Both cell types have a plasma membrane, DNA, ribosomes and cytoplasm.',
    size: 'lg',
  }
})()

/** cs4-golgi: the secretory pathway as a flow diagram. */
export const secretoryPathwayFig: LessonFigureSpec = {
  svg: svg(
    520,
    210,
    box(55, 60, 90, 44, ['Rough ER', 'protein made'], { size: 11, bold: true }),
    box(175, 60, 90, 44, ['transport', 'vesicle'], { size: 11 }),
    box(300, 60, 110, 44, ['cis Golgi', '(receiving)'], { size: 11, bold: true, cls: 'fig-accent' }),
    box(440, 60, 110, 44, ['medial Golgi', 'modifies'], { size: 11, cls: 'fig-accent' }),
    box(440, 150, 110, 44, ['trans Golgi', '(shipping) sorts'], { size: 11, bold: true, cls: 'fig-accent' }),
    box(270, 120, 120, 40, ['secretory vesicle'], { size: 11 }),
    box(270, 180, 120, 40, ['lysosome', '(hydrolytic enzymes)'], { size: 10.5 }),
    box(80, 150, 130, 50, ['plasma membrane', 'exocytosis'], { size: 11, bold: true, cls: 'fig-accent-2' }),
    arrow(100, 60, 128, 60),
    arrow(220, 60, 243, 60),
    arrow(355, 60, 383, 60),
    arrow(440, 82, 440, 126),
    arrow(385, 145, 332, 126),
    arrow(385, 160, 332, 176),
    arrow(210, 125, 147, 142),
  ),
  alt: 'Flow diagram of the secretory pathway: rough ER makes a protein, a transport vesicle carries it to the cis (receiving) face of the Golgi, it passes through the medial Golgi where it is modified, then the trans (shipping) face sorts it. From the trans Golgi one arrow leads to a secretory vesicle that fuses with the plasma membrane by exocytosis, and another leads to a lysosome carrying hydrolytic enzymes.',
  caption: 'Rough ER → vesicle → cis → medial → trans Golgi → secretory vesicle → plasma membrane.',
  size: 'lg',
}

/** Inner membrane outline with cristae: fingers fold in from the top (even index) and bottom (odd index). */
function cristaePath(cx: number, cy: number, a: number, b: number, fingers: number[], depth: number, wid = 5) {
  const half = (x: number) => b * Math.sqrt(Math.max(0, 1 - ((x - cx) / a) ** 2))
  const top = fingers.filter((_, k) => k % 2 === 0).sort((p, q) => p - q)
  const bottom = fingers.filter((_, k) => k % 2 === 1).sort((p, q) => q - p)
  const pts: Pt[] = []
  const N = 140
  // top edge, left to right
  let ti = 0
  for (let i = 0; i <= N; i++) {
    const x = cx - a + (2 * a * i) / N
    if (ti < top.length && x >= top[ti] - wid / 2) {
      const f = top[ti++]
      const y = cy - half(f)
      pts.push([f - wid / 2, y], [f - wid / 2, y + depth], [f + wid / 2, y + depth], [f + wid / 2, y])
      continue
    }
    pts.push([x, cy - half(x)])
  }
  // bottom edge, right to left
  let bi = 0
  for (let i = 0; i <= N; i++) {
    const x = cx + a - (2 * a * i) / N
    if (bi < bottom.length && x <= bottom[bi] + wid / 2) {
      const f = bottom[bi++]
      const y = cy + half(f)
      pts.push([f + wid / 2, y], [f + wid / 2, y - depth], [f - wid / 2, y - depth], [f - wid / 2, y])
      continue
    }
    pts.push([x, cy + half(x)])
  }
  return polygon(pts, { w: 1.6 })
}

/** cs5-mitochondria: double membrane, cristae, matrix, intermembrane space. */
export const mitochondrionFig: LessonFigureSpec = {
  svg: svg(
    520,
    230,
    ellipse(210, 115, 160, 75, { w: 2.2 }),
    g('fig-accent', cristaePath(210, 115, 150, 65, [90, 120, 150, 180, 210, 240, 270, 300, 330], 42)),
    g('fig-accent-2', path('M 150 120 q 8 -10 16 0 q 8 10 0 14 q -10 4 -16 -4 z', { w: 1.4 })),
    [120, 175, 255, 300].map((x, i) => dot(x + 8, [150, 95, 140, 100][i], 2)).join(''),
    callout(210, 41, 210, 14, 'outer membrane', 'middle'),
    callout(64, 112, 20, 205, 'inner membrane', 'start'),
    callout(270, 68, 300, 22, 'crista (fold of inner membrane)', 'start'),
    callout(365, 115, 385, 130, 'intermembrane space', 'start'),
    text(388, 148, '(high [H⁺])', { size: 11, anchor: 'start' }),
    callout(225, 120, 300, 215, 'matrix (citric acid cycle)', 'start'),
    callout(158, 122, 120, 215, 'mtDNA', 'middle'),
  ),
  alt: 'A mitochondrion drawn as an oval with two membranes. The smooth outer membrane surrounds it. The inner membrane is folded into many finger-like cristae that reach into the interior. The narrow space between the two membranes is the intermembrane space, where H+ accumulates. The fluid inside the inner membrane is the matrix, holding the citric acid cycle enzymes, a small loop of mitochondrial DNA and ribosomes.',
  caption: 'Cristae add inner-membrane area for electron transport chains and ATP synthase.',
  size: 'md',
}

/** ps1-chloroplast: double membrane, stroma, grana of thylakoids. */
export const chloroplastFig: LessonFigureSpec = (() => {
  const stacks = [140, 200, 260, 320]
  const cy = 118
  let grana = ''
  stacks.forEach((x, k) => {
    const n = [4, 5, 4, 5][k]
    const top = cy - (n * 9) / 2 + (k % 2 ? 6 : -6)
    for (let i = 0; i < n; i++) grana += rect(x - 18, top + i * 9, 36, 7, { rx: 3.5, fill: 'soft', opacity: 0.3, w: 1.2 })
  })
  const lamellae = line(158, cy - 4, 182, cy + 4, { w: 1.2 }) + line(218, cy + 4, 242, cy - 4, { w: 1.2 }) + line(278, cy - 4, 302, cy + 4, { w: 1.2 })
  return {
    svg: svg(
      550,
      240,
      ellipse(230, 118, 150, 70, { w: 2.2 }),
      ellipse(230, 118, 142, 62, { w: 1.4 }),
      g('fig-accent', grana, lamellae),
      callout(360, 83, 397, 40, 'outer and inner membranes', 'start'),
      callout(330, 102, 397, 80, 'thylakoid membrane', 'start'),
      text(400, 98, '(light reactions)', { size: 11, anchor: 'start' }),
      callout(320, 123, 397, 150, 'thylakoid space', 'start'),
      text(400, 168, '(lumen, high [H⁺])', { size: 11, anchor: 'start' }),
      callout(200, 144, 200, 222, 'granum (stack of thylakoids)', 'middle'),
      callout(120, 150, 60, 222, 'stroma (Calvin cycle)', 'middle'),
    ),
    alt: 'A chloroplast drawn as an oval with an outer and an inner membrane. Inside, four stacks of flat disc-shaped thylakoids (grana) are joined by thin membrane links. The fluid around the thylakoids is the stroma, where the Calvin cycle runs. The thylakoid membranes hold the photosystems for the light reactions, and the space inside each thylakoid (the lumen) is where H+ accumulates.',
    caption: 'Light reactions on the thylakoid membranes; Calvin cycle in the stroma.',
    size: 'md',
  }
})()

/** Compartmentalization p2: folding multiplies membrane area (6 μm² → 30 μm²). */
export const foldingAreaFig: LessonFigureSpec = (() => {
  // Left: flat membrane of length 120. Right: square wave of total length 600 in the same 120 px width.
  const flat: Pt[] = [[40, 150], [160, 150]]
  const folded: Pt[] = []
  const x0 = 280
  const k = 6
  const pitch = 120 / k
  const depth = 40
  folded.push([x0, 150])
  for (let i = 0; i < k; i++) {
    const a = x0 + i * pitch + pitch / 2
    folded.push([a, 150], [a, 150 - depth], [a + pitch / 2, 150 - depth], [a + pitch / 2, 150])
  }
  // ATP synthase marks every 20 px along each line.
  const marks = (pts: Pt[]) => {
    let s = ''
    let carry = 10
    for (let i = 0; i < pts.length - 1; i++) {
      const [ax, ay] = pts[i]
      const [bx, by] = pts[i + 1]
      const len = Math.hypot(bx - ax, by - ay)
      let t = carry
      while (t <= len) {
        s += dot(ax + ((bx - ax) * t) / len, ay + ((by - ay) * t) / len, 2.6)
        t += 20
      }
      carry = t - len
    }
    return s
  }
  return {
    svg: svg(
      440,
      220,
      rect(30, 90, 140, 90, { rx: 8, w: 1.2, cls: 'fig-muted' }),
      rect(270, 90, 140, 90, { rx: 8, w: 1.2, cls: 'fig-muted' }),
      g('fig-accent', polyline(flat, { w: 2.4 })),
      g('fig-accent', polyline(folded, { w: 2.4 })),
      g('fig-accent-2', marks(flat), marks(folded)),
      text(100, 40, 'Smooth inner membrane', { size: 12, bold: true }),
      text(100, 58, '6 μm² → 9,000 ATP synthase', { size: 11 }),
      text(340, 40, 'Folded into cristae', { size: 12, bold: true }),
      text(340, 58, '30 μm² → 45,000 ATP synthase', { size: 11 }),
      text(220, 205, 'Same compartment size, 5 × the membrane and 5 × the enzymes', { size: 11.5, cls: 'fig-accent-2' }),
    ),
    alt: 'Two equal-sized boxes. In the left box a straight membrane line carries a few evenly spaced dots standing for ATP synthase. In the right box the same width holds a membrane folded into deep finger-like cristae, so the line is five times longer and carries five times as many dots. Labels: smooth 6 square micrometers with 9,000 ATP synthase; folded 30 square micrometers with 45,000 ATP synthase.',
    caption: 'Folding raises membrane area, and enzyme number scales with area (teaching model numbers).',
    size: 'md',
  }
})()

// ── Membranes and transport ──────────────────────────────────────────

/** mt1-phospholipids: the bilayer. */
export const bilayerFig: LessonFigureSpec = {
  svg: svg(
    460,
    200,
    text(150, 30, 'water (outside the cell)', { size: 11, cls: 'fig-muted' }),
    text(60, 190, 'water (cytoplasm)', { size: 11, cls: 'fig-muted' }),
    bilayer(40, 264, 64, 14, [4, 11, 103, 108]),
    callout(270, 64, 290, 44, 'hydrophilic heads (polar)', 'start', 11),
    callout(270, 100, 290, 100, 'hydrophobic tails (nonpolar)', 'start', 11),
    callout(270, 136, 290, 156, 'hydrophilic heads (polar)', 'start', 11),
    callout(156, 118, 200, 188, 'kinked tail (cis double bond)', 'start', 10.5),
  ),
  alt: 'A phospholipid bilayer: two rows of phospholipids, each drawn as a round head with two tails. The top row has heads facing up toward the outside water and the bottom row has heads facing down toward the cytoplasm, so the hydrophobic tails of both rows meet in the middle away from water. A few tails are bent by a cis double bond, which keeps the lipids from packing tightly.',
  caption: 'Heads face water on both sides; tails hide in the middle.',
  size: 'md',
}

/** mt2-facilitated: simple diffusion, channel and carrier, all down the gradient. */
export const passiveTransportFig: LessonFigureSpec = (() => {
  const top = 92
  const bot = 128
  const mem =
    rect(20, top, 420, bot - top, { fill: 'soft', opacity: 0.12, noStroke: true }) +
    line(20, top, 440, top, { w: 1.4 }) +
    line(20, bot, 440, bot, { w: 1.4 })
  // high concentration above, low below
  const hi = (x0: number) => [[8, 20], [22, 44], [36, 26], [14, 60], [44, 58], [30, 72]].map(([dx, y]) => dot(x0 + dx, y + 6, 3.2)).join('')
  const lo = (x0: number) => [[14, 160], [40, 176]].map(([dx, y]) => dot(x0 + dx, y, 3.2)).join('')
  // channel
  const ch = g('fig-accent', rect(205, top - 8, 18, bot - top + 16, { fill: 'soft', opacity: 0.5, w: 1.4 }), rect(237, top - 8, 18, bot - top + 16, { fill: 'soft', opacity: 0.5, w: 1.4 }))
  // carrier
  const ca = g('fig-accent', path(`M 345 ${top - 10} q -12 28 0 56 l 30 0 q 12 -28 0 -56 z`, { fill: 'soft', opacity: 0.5, w: 1.4 }), circle(360, 110, 6, { fill: 'bg', w: 1.4 }))
  return {
    svg: svg(
      530,
      230,
      mem,
      g('fig-accent-2', hi(60), lo(60), hi(200), lo(200), hi(316), lo(316)),
      arrow(80, 60, 80, 158, { cls: 'fig-accent-2' }),
      arrow(230, 60, 230, 158, { cls: 'fig-accent-2' }),
      arrow(360, 60, 360, 158, { cls: 'fig-accent-2' }),
      ch,
      ca,
      text(80, 206, 'Simple diffusion', { size: 12, bold: true }),
      text(80, 222, 'O₂, CO₂ cross the lipids', { size: 10.5 }),
      text(230, 206, 'Channel protein', { size: 12, bold: true }),
      text(230, 222, 'pore; ions, water (aquaporin)', { size: 10.5 }),
      text(360, 206, 'Carrier protein', { size: 12, bold: true }),
      text(360, 222, 'changes shape; glucose', { size: 10.5 }),
      text(450, 44, 'high', { size: 10.5, anchor: 'start', cls: 'fig-muted' }),
      text(450, 58, 'concentration', { size: 10.5, anchor: 'start', cls: 'fig-muted' }),
      text(450, 170, 'low', { size: 10.5, anchor: 'start', cls: 'fig-muted' }),
      text(450, 184, 'concentration', { size: 10.5, anchor: 'start', cls: 'fig-muted' }),
    ),
    alt: 'A membrane band with many solute dots above it (high concentration) and few below (low concentration). Three panels show passive transport down the gradient, with no ATP: simple diffusion of small nonpolar molecules such as O2 and CO2 straight through the lipids; a channel protein forming a hydrophilic pore for ions or water; and a carrier protein that binds a solute such as glucose and changes shape to release it on the other side.',
    caption: 'All three move solute from high to low concentration without ATP.',
    size: 'lg',
  }
})()

/** mt3-tonicity: animal and plant cells in hypotonic, isotonic and hypertonic solutions. */
export const tonicityFig: LessonFigureSpec = (() => {
  const cols = [125, 270, 415]
  const rowA = 90
  const rowP = 205
  const crenated = (cx: number, cy: number) => {
    const pts: Pt[] = []
    for (let i = 0; i < 48; i++) {
      const t = (i / 48) * 2 * Math.PI
      const r = 24 + 4 * Math.cos(12 * t)
      pts.push([cx + r * Math.cos(t), cy + r * Math.sin(t)])
    }
    return polygon(pts, { w: 1.8, fill: 'soft', opacity: 0.2 })
  }
  const inArrows = (cx: number, cy: number, r: number) => arrow(cx - r - 22, cy, cx - r - 4, cy, { cls: 'fig-accent' }) + arrow(cx + r + 22, cy, cx + r + 4, cy, { cls: 'fig-accent' })
  const outArrows = (cx: number, cy: number, r: number) => arrow(cx - r - 2, cy, cx - r - 22, cy, { cls: 'fig-accent' }) + arrow(cx + r + 2, cy, cx + r + 22, cy, { cls: 'fig-accent' })
  const both = (cx: number, cy: number, r: number) => arrow(cx - r - 22, cy - 5, cx - r - 4, cy - 5, { cls: 'fig-accent', size: 5 }) + arrow(cx - r - 4, cy + 5, cx - r - 22, cy + 5, { cls: 'fig-accent', size: 5 })
  const animal =
    g('fig-accent-2', circle(cols[0], rowA, 36, { w: 1.8, fill: 'soft', opacity: 0.2 })) + inArrows(cols[0], rowA, 36) +
    g('fig-accent-2', circle(cols[1], rowA, 28, { w: 1.8, fill: 'soft', opacity: 0.2 })) + both(cols[1], rowA, 28) +
    g('fig-accent-2', crenated(cols[2], rowA)) + outArrows(cols[2], rowA, 28) +
    text(cols[0], rowA + 56, 'swells, may lyse', { size: 11 }) +
    text(cols[1], rowA + 56, 'normal', { size: 11 }) +
    text(cols[2], rowA + 56, 'shrivels (crenation)', { size: 11 })
  const wall = (cx: number) => rect(cx - 34, rowP - 30, 68, 60, { w: 3 })
  const plant =
    wall(cols[0]) + g('fig-accent-2', rect(cols[0] - 31, rowP - 27, 62, 54, { w: 1.6, fill: 'soft', opacity: 0.25 })) + inArrows(cols[0], rowP, 34) +
    wall(cols[1]) + g('fig-accent-2', rect(cols[1] - 31, rowP - 27, 62, 54, { w: 1.6, fill: 'soft', opacity: 0.1, dash: '4 3' })) + both(cols[1], rowP, 34) +
    wall(cols[2]) + g('fig-accent-2', rect(cols[2] - 18, rowP - 16, 36, 32, { rx: 12, w: 1.6, fill: 'soft', opacity: 0.25 })) + outArrows(cols[2], rowP, 34) +
    text(cols[0], rowP + 48, 'turgid (healthy)', { size: 11 }) +
    text(cols[1], rowP + 48, 'flaccid (limp)', { size: 11 }) +
    text(cols[2], rowP + 48, 'plasmolyzed', { size: 11 })
  return {
    svg: svg(
      500,
      270,
      text(cols[0], 22, 'Hypotonic', { size: 13, bold: true }),
      text(cols[1], 22, 'Isotonic', { size: 13, bold: true }),
      text(cols[2], 22, 'Hypertonic', { size: 13, bold: true }),
      text(cols[0], 38, 'water in', { size: 10.5, cls: 'fig-accent' }),
      text(cols[1], 38, 'no net movement', { size: 10.5, cls: 'fig-accent' }),
      text(cols[2], 38, 'water out', { size: 10.5, cls: 'fig-accent' }),
      text(8, rowA + 4, 'Animal', { size: 11, anchor: 'start', bold: true }),
      text(8, rowP + 4, 'Plant', { size: 11, anchor: 'start', bold: true }),
      animal,
      plant,
    ),
    alt: 'A grid with three columns, hypotonic, isotonic and hypertonic, and two rows, animal cell and plant cell. Hypotonic: water arrows point in; the animal cell is swollen and may burst, the plant cell membrane presses against its wall (turgid). Isotonic: arrows both ways, no net movement; the animal cell is normal and the plant cell is flaccid. Hypertonic: water arrows point out; the animal cell is shriveled with a crinkled outline (crenation) and the plant cell membrane has pulled away from the wall into a small blob (plasmolysis).',
    caption: 'Water moves toward the side with more non-penetrating solute. The thick outline in the plant row is the cell wall.',
    size: 'lg',
  }
})()

/** Membrane band used by the pump figures: outside above y = top, cytoplasm below y = top + 36. */
const memBand = (x0: number, x1: number, top: number) =>
  rect(x0, top, x1 - x0, 36, { fill: 'soft', opacity: 0.12, noStroke: true }) + line(x0, top, x1, top, { w: 1.4 }) + line(x0, top + 36, x1, top + 36, { w: 1.4 })

/** mt4-primary: Na⁺/K⁺ pump, 3 Na⁺ out and 2 K⁺ in per ATP. */
export const naKPumpFig: LessonFigureSpec = {
  svg: svg(
    440,
    240,
    memBand(20, 420, 100),
    g('fig-accent', path('M 180 84 q -16 34 0 68 l 80 0 q 16 -34 0 -68 z', { fill: 'soft', opacity: 0.45, w: 1.6 })),
    text(220, 122, 'Na⁺/K⁺', { size: 11, bold: true }),
    text(220, 136, 'ATPase', { size: 11, bold: true }),
    arrow(186, 160, 186, 64, { cls: 'fig-accent-2', w: 2 }),
    arrow(254, 64, 254, 160, { cls: 'fig-accent', w: 2 }),
    text(180, 60, '3 Na⁺ out', { size: 12, bold: true, cls: 'fig-accent-2', anchor: 'end' }),
    text(270, 186, '2 K⁺ in', { size: 12, bold: true, cls: 'fig-accent', anchor: 'start' }),
    text(160, 196, 'ATP → ADP + Pᵢ', { size: 12, anchor: 'end' }),
    arrow(150, 184, 190, 156, { w: 1.2 }),
    text(30, 30, 'Outside: high Na⁺, low K⁺', { size: 11, anchor: 'start' }),
    text(30, 226, 'Cytoplasm: low Na⁺, high K⁺  (inside negative, about −70 mV)', { size: 11, anchor: 'start' }),
  ),
  alt: 'The sodium-potassium pump spans the membrane. Using one ATP, which becomes ADP plus phosphate on the cytoplasmic side, it moves 3 Na+ ions out of the cell and 2 K+ ions into the cell, both against their gradients. Outside has high Na+ and low K+; the cytoplasm has low Na+ and high K+ and is negative inside, about minus 70 millivolts.',
  caption: 'Primary active transport: ATP powers movement against both gradients.',
  size: 'md',
}

/** mt4-secondary: Na⁺ gradient (made by the pump) drives a Na⁺/glucose symporter. */
export const symportFig: LessonFigureSpec = {
  svg: svg(
    500,
    250,
    memBand(20, 480, 100),
    g('fig-muted', path('M 150 84 q -14 34 0 68 l 50 0 q 14 -34 0 -68 z', { fill: 'soft', opacity: 0.4, w: 1.4 })),
    text(140, 116, 'Na⁺/K⁺', { size: 11, anchor: 'end' }),
    text(140, 130, 'pump', { size: 11, anchor: 'end' }),
    arrow(175, 164, 175, 66, { cls: 'fig-accent-2', w: 2 }),
    text(175, 184, 'ATP', { size: 11, bold: true }),
    text(182, 74, '3 Na⁺ out', { size: 11, anchor: 'start', cls: 'fig-accent-2' }),
    g('fig-accent', path('M 300 84 q -14 34 0 68 l 60 0 q 14 -34 0 -68 z', { fill: 'soft', opacity: 0.45, w: 1.6 })),
    text(376, 116, 'Na⁺/glucose', { size: 11, bold: true, anchor: 'start' }),
    text(376, 130, 'symporter', { size: 11, bold: true, anchor: 'start' }),
    arrow(315, 62, 315, 168, { cls: 'fig-accent-2', w: 2 }),
    arrow(345, 62, 345, 168, { cls: 'fig-accent', w: 2 }),
    text(309, 56, 'Na⁺ in (down its gradient)', { size: 11, anchor: 'end', cls: 'fig-accent-2' }),
    text(351, 186, 'glucose in (up its gradient)', { size: 11, anchor: 'start', cls: 'fig-accent' }),
    text(30, 30, 'Outside: high Na⁺, low glucose', { size: 11, anchor: 'start' }),
    text(30, 236, 'Cytoplasm: low Na⁺, high glucose', { size: 11, anchor: 'start' }),
    text(330, 212, 'the symporter uses no ATP', { size: 11, cls: 'fig-muted' }),
  ),
  alt: 'Left: the sodium-potassium pump uses ATP to push Na+ out, keeping Na+ high outside. Right: a Na+/glucose symporter lets Na+ flow back in down its gradient, and that flow carries glucose into the cell against the glucose gradient in the same direction. The symporter itself uses no ATP; its energy comes from the Na+ gradient the pump built.',
  caption: 'Secondary active transport rides on a gradient that primary active transport built.',
  size: 'md',
}

// ── Enzymes ──────────────────────────────────────────────────────────

/** Energy profile: baseline sigmoid from R to P plus a bump of height h at x = 0.5. */
const profile = (R: number, P: number, h: number, w = 0.12) => (x: number) =>
  R + (P - R) / (1 + Math.exp(-(x - 0.5) / 0.06)) + h * Math.exp(-(((x - 0.5) / w) ** 2))

/** enzy1-energy: activation energy with and without an enzyme; same ΔG. */
export const activationEnergyFig: LessonFigureSpec = (() => {
  const f = frame({ L: 70, R: 440, T: 30, B: 210 }, [-0.4, 1], [0, 10])
  const R = 6
  const P = 2.5
  const unc = profile(R, P, 5.2)
  const cat = profile(R, P, 3.2)
  const peak = (fn: (x: number) => number) => {
    let best = 0
    for (let x = 0; x <= 1; x += 0.002) best = Math.max(best, fn(x))
    return best
  }
  const uy = peak(unc)
  const cy = peak(cat)
  const ax1 = -0.1
  const ax2 = 0
  return {
    svg: svg(
      470,
      260,
      axes(f, { xLabel: 'Progress of the reaction', yLabel: 'Free energy (G)' }),
      line(f.sx(ax1) - 6, f.sy(uy), f.sx(0.5), f.sy(uy), { cls: 'fig-accent-2', dash: '3 3', w: 1 }),
      line(f.sx(ax2) - 6, f.sy(cy), f.sx(0.5), f.sy(cy), { cls: 'fig-accent', dash: '3 3', w: 1 }),
      curve(f, unc, { cls: 'fig-accent-2', w: 2.4 }),
      curve(f, cat, { cls: 'fig-accent', w: 2.4, dash: '6 4' }),
      line(f.sx(0.7), f.sy(P), f.sx(0.98), f.sy(P), { cls: 'fig-muted', dash: '3 3', w: 1 }),
      line(f.sx(0.84), f.sy(R), f.sx(0.96), f.sy(R), { cls: 'fig-muted', dash: '3 3', w: 1 }),
      arrow(f.sx(ax1), f.sy(R), f.sx(ax1), f.sy(uy), { both: true, cls: 'fig-accent-2', size: 6 }),
      arrow(f.sx(ax2), f.sy(R), f.sx(ax2), f.sy(cy), { both: true, cls: 'fig-accent', size: 6 }),
      text(f.sx(ax1) - 8, f.sy((R + uy) / 2) - 6, 'Ea without', { size: 11, anchor: 'end', cls: 'fig-accent-2' }),
      text(f.sx(ax1) - 8, f.sy((R + uy) / 2) + 8, 'enzyme', { size: 11, anchor: 'end', cls: 'fig-accent-2' }),
      text(f.sx(ax2) + 7, f.sy(R) - 17, 'Ea with', { size: 11, anchor: 'start', cls: 'fig-accent' }),
      text(f.sx(ax2) + 7, f.sy(R) - 5, 'enzyme', { size: 11, anchor: 'start', cls: 'fig-accent' }),
      arrow(f.sx(0.9), f.sy(R), f.sx(0.9), f.sy(P), { both: true, size: 6 }),
      text(f.sx(0.9) + 6, f.sy((R + P) / 2), 'ΔG', { size: 12, anchor: 'start', bold: true }),
      text(f.sx(-0.25), f.sy(R) + 16, 'reactants', { size: 11 }),
      text(f.sx(0.84), f.sy(P) + 16, 'products', { size: 11 }),
      line(f.sx(0.62), 40, f.sx(0.7), 40, { cls: 'fig-accent-2', w: 2.4 }),
      text(f.sx(0.72), 44, 'without enzyme', { size: 10.5, anchor: 'start' }),
      line(f.sx(0.62), 58, f.sx(0.7), 58, { cls: 'fig-accent', w: 2.4, dash: '6 4' }),
      text(f.sx(0.72), 62, 'with enzyme', { size: 10.5, anchor: 'start' }),
    ),
    alt: 'Free energy versus progress of the reaction. Reactants start at a higher energy than products, so the reaction releases energy (negative delta G). The solid curve without enzyme rises to a tall peak; the dashed curve with enzyme rises to a much lower peak. The activation energy, measured from the reactants up to each peak, is smaller with the enzyme, but the starting and ending energies, and so delta G, are the same for both paths.',
    caption: 'An enzyme lowers Ea; it does not change ΔG or the equilibrium.',
    size: 'md',
  }
})()

/** enzy2-kinetics: rate vs [S], rising then saturating. */
export const rateVsSubstrateFig: LessonFigureSpec = (() => {
  const f = frame({ L: 60, R: 400, T: 30, B: 200 }, [0, 10], [0, 1.1])
  const v = (s: number) => s / (1 + s)
  return {
    svg: svg(
      440,
      250,
      axes(f, { xLabel: 'Substrate concentration [S]', yLabel: 'Reaction rate' }),
      line(f.L, f.sy(1), f.R, f.sy(1), { cls: 'fig-muted', dash: '5 4', w: 1.2 }),
      text(f.R, f.sy(1) - 6, 'maximum rate', { size: 10.5, anchor: 'end', cls: 'fig-muted' }),
      curve(f, v, { cls: 'fig-accent', w: 2.6 }),
      text(f.sx(0.75), f.sy(0.2), 'steep rise:', { size: 10.5, anchor: 'start' }),
      text(f.sx(0.75), f.sy(0.2) + 13, 'many free active sites', { size: 10.5, anchor: 'start' }),
      text(f.sx(3.2), f.sy(0.62), 'bending over', { size: 10.5, anchor: 'start' }),
      text(f.sx(6.2), f.sy(0.78), 'plateau: enzyme saturated', { size: 10.5, anchor: 'start', cls: 'fig-accent' }),
    ),
    alt: 'Reaction rate versus substrate concentration for a fixed amount of enzyme. The curve rises steeply at low substrate, bends over, and levels off at a plateau just below a dashed line marking the maximum rate, where all active sites are occupied and the enzyme is saturated.',
    caption: 'At saturation, adding substrate no longer raises the rate.',
    size: 'md',
  }
})()

/** enzy3-temp: illustrative temperature and pH optima. */
export const tempPhFig: LessonFigureSpec = (() => {
  const asym = (opt: number, wl: number, wr: number) => (x: number) => (x < opt ? Math.exp(-(((x - opt) / wl) ** 2)) : Math.exp(-(((x - opt) / wr) ** 2)))
  const ft = frame({ L: 50, R: 240, T: 40, B: 190 }, [0, 100], [0, 1.15])
  const fp = frame({ L: 300, R: 490, T: 40, B: 190 }, [0, 14], [0, 1.15])
  const gp = (opt: number) => (x: number) => Math.exp(-(((x - opt) / 1.4) ** 2))
  return {
    svg: svg(
      510,
      240,
      text(145, 22, 'Temperature', { size: 12, bold: true }),
      axes(ft, { xTicks: [0, 20, 40, 60, 80, 100], xLabel: 'Temperature (°C)', yLabel: 'Rate' }),
      curve(ft, asym(37, 22, 7), { cls: 'fig-accent', w: 2.4 }),
      curve(ft, asym(75, 25, 6), { cls: 'fig-accent-2', w: 2.4, dash: '6 4' }),
      vGuide(ft, 37, 1, { cls: 'fig-accent' }),
      text(ft.sx(37), ft.T - 4, 'human ~37°C', { size: 10, cls: 'fig-accent' }),
      text(ft.sx(75), ft.T - 4, 'thermophile', { size: 10, cls: 'fig-accent-2' }),
      text(395, 22, 'pH', { size: 12, bold: true }),
      axes(fp, { xTicks: [0, 2, 4, 6, 8, 10, 12, 14], xLabel: 'pH', yLabel: 'Rate' }),
      curve(fp, gp(2), { cls: 'fig-accent-2', w: 2.4, dash: '6 4' }),
      curve(fp, gp(8), { cls: 'fig-accent', w: 2.4 }),
      text(fp.sx(2), fp.T - 4, 'pepsin ~2', { size: 10, cls: 'fig-accent-2' }),
      text(fp.sx(8), fp.T - 4, 'trypsin ~8', { size: 10, cls: 'fig-accent' }),
    ),
    alt: 'Two illustrative graphs of enzyme rate. Left, rate versus temperature: a human enzyme rises gradually to a peak near 37 degrees C and then falls steeply as it denatures; a thermophile enzyme has the same shape with its peak near 75 degrees C. Right, rate versus pH: pepsin peaks near pH 2 and trypsin peaks near pH 8, each falling off on both sides of its optimum.',
    caption: 'Illustrative curves: each enzyme has an optimum; the drop past the temperature optimum is steep because the enzyme denatures.',
    size: 'lg',
  }
})()

/** enzy4-inhibition: no inhibitor, competitive, noncompetitive. */
export const inhibitionFig: LessonFigureSpec = (() => {
  const f = frame({ L: 60, R: 330, T: 30, B: 200 }, [0, 20], [0, 1.1])
  const none = (s: number) => s / (0.8 + s)
  const comp = (s: number) => s / (4 + s)
  const nonc = (s: number) => (0.5 * s) / (0.8 + s)
  return {
    svg: svg(
      440,
      250,
      axes(f, { xLabel: 'Substrate concentration [S]', yLabel: 'Reaction rate' }),
      line(f.L, f.sy(1), f.R, f.sy(1), { cls: 'fig-muted', dash: '5 4', w: 1 }),
      text(f.L + 4, f.sy(1) - 5, 'maximum rate', { size: 10, anchor: 'start', cls: 'fig-muted' }),
      curve(f, none, { w: 2.6 }),
      curve(f, comp, { cls: 'fig-accent', w: 2.4, dash: '7 4' }),
      curve(f, nonc, { cls: 'fig-accent-2', w: 2.4 }),
      text(f.R + 6, f.sy(none(20)) + 4, 'no inhibitor', { size: 11, anchor: 'start' }),
      text(f.R + 6, f.sy(comp(20)) + 4, 'competitive', { size: 11, anchor: 'start', cls: 'fig-accent' }),
      text(f.R + 6, f.sy(nonc(20)) + 4, 'noncompetitive', { size: 11, anchor: 'start', cls: 'fig-accent-2' }),
    ),
    alt: 'Reaction rate versus substrate concentration for three conditions. With no inhibitor the curve rises fast and plateaus near the maximum rate. With a competitive inhibitor the curve rises more slowly but keeps climbing toward the same maximum at very high substrate. With a noncompetitive inhibitor the curve has the usual shape but levels off at a lower plateau, about half the maximum, that more substrate cannot raise.',
    caption: 'Competitive: slower rise, same plateau at very high [S]. Noncompetitive: lower plateau that more substrate cannot raise.',
    size: 'md',
  }
})()


// ── Energy: respiration and photosynthesis ───────────────────────────

/** cr1-big-picture: four stages, locations and yields per glucose (lesson table). */
export const respirationOverviewFig: LessonFigureSpec = {
  svg: svg(
    560,
    300,
    rect(10, 40, 130, 200, { rx: 10, w: 1.2, dash: '5 4', cls: 'fig-muted' }),
    text(75, 30, 'Cytoplasm', { size: 11, bold: true, cls: 'fig-muted' }),
    rect(160, 40, 390, 250, { rx: 14, w: 1.2, dash: '5 4', cls: 'fig-muted' }),
    text(355, 30, 'Mitochondrion', { size: 11, bold: true, cls: 'fig-muted' }),
    text(75, 62, 'Glucose', { size: 12, bold: true }),
    arrow(75, 68, 75, 88),
    box(75, 118, 110, 50, ['Glycolysis', '2 ATP (net)', '2 NADH'], { size: 11, bold: true, cls: 'fig-accent' }),
    arrow(75, 143, 75, 178),
    text(75, 196, '2 pyruvate', { size: 11.5, bold: true }),
    arrow(110, 192, 188, 92),
    box(255, 80, 130, 54, ['Pyruvate oxidation', 'matrix', '2 NADH, 2 CO₂'], { size: 11, bold: true, cls: 'fig-accent' }),
    arrow(255, 107, 255, 138),
    text(255, 152, '2 acetyl-CoA', { size: 11.5, bold: true }),
    arrow(255, 158, 255, 176),
    box(255, 214, 140, 72, ['Citric acid cycle', 'matrix', '6 NADH, 2 FADH₂', '2 ATP, 4 CO₂'], { size: 11, bold: true, cls: 'fig-accent' }),
    box(460, 160, 150, 84, ['Oxidative', 'phosphorylation', 'inner membrane', '~26–28 ATP'], { size: 11, bold: true, cls: 'fig-accent-2' }),
    arrow(320, 80, 386, 132, { cls: 'fig-muted' }),
    arrow(325, 214, 386, 182, { cls: 'fig-muted' }),
    text(360, 100, 'NADH', { size: 10.5, anchor: 'start', cls: 'fig-muted' }),
    text(345, 220, 'NADH, FADH₂', { size: 10.5, anchor: 'start', cls: 'fig-muted' }),
    text(460, 82, 'O₂ → H₂O', { size: 11.5 }),
    arrow(460, 88, 460, 116),
    text(460, 266, 'Total: about 30–32 ATP', { size: 11.5, bold: true, cls: 'fig-accent-2' }),
  ),
  alt: 'Flow diagram of cellular respiration for one glucose. In the cytoplasm, glycolysis turns glucose into 2 pyruvate with a net 2 ATP and 2 NADH. In the mitochondrial matrix, pyruvate oxidation turns 2 pyruvate into 2 acetyl-CoA, releasing 2 NADH and 2 CO2; the citric acid cycle then gives 6 NADH, 2 FADH2, 2 ATP and 4 CO2. The NADH and FADH2 carry electrons to oxidative phosphorylation on the inner mitochondrial membrane, where O2 becomes H2O and about 26 to 28 ATP are made, for a total of about 30 to 32 ATP.',
  caption: 'Most ATP comes from the last stage; the earlier stages mainly load NADH and FADH₂.',
  size: 'lg',
}

/** A membrane protein drawn as a rounded block spanning a horizontal membrane (y0..y0+36). */
const memProtein = (cx: number, y0: number, w: number, label: string[], cls = 'fig-accent') =>
  g(cls, rect(cx - w / 2, y0 - 12, w, 60, { rx: 10, fill: 'soft', opacity: 0.4, w: 1.5 })) +
  label.map((s, i) => text(cx - w / 2 + 5, y0 + 16 + (i - (label.length - 1) / 2) * 13, s, { size: 10, bold: true, anchor: 'start' })).join('')

/** cr5-etc: ETC pumps H⁺ into the intermembrane space; ATP synthase lets it back. */
export const etcChemiosmosisFig: LessonFigureSpec = {
  svg: svg(
    560,
    290,
    text(14, 26, 'Intermembrane space: high [H⁺]', { size: 12, anchor: 'start', bold: true }),
    text(14, 280, 'Matrix: low [H⁺]', { size: 12, anchor: 'start', bold: true }),
    memBand(10, 550, 120),
    memProtein(80, 120, 56, ['pump']),
    memProtein(180, 120, 56, ['pump']),
    memProtein(280, 120, 56, ['pump']),
    memProtein(470, 120, 76, ['ATP', 'synthase'], 'fig-accent-2'),
    g('fig-accent', polyline([[60, 220], [80, 160], [180, 160], [280, 160], [300, 214]], { w: 1.6, dash: '4 3' })),
    text(130, 176, 'e⁻', { size: 12, italic: true, cls: 'fig-accent' }),
    text(230, 176, 'e⁻', { size: 12, italic: true, cls: 'fig-accent' }),
    text(48, 236, 'NADH → NAD⁺', { size: 11 }),
    arrow(150, 226, 178, 172, { w: 1.2 }),
    text(150, 244, 'FADH₂', { size: 11 }),
    text(310, 234, '½O₂ + 2H⁺ → H₂O', { size: 11, anchor: 'start' }),
    ...[80, 180, 280].map((x) => arrow(x + 19, 196, x + 19, 52, { cls: 'fig-accent-2', w: 1.8 })),
    ...[80, 180, 280].map((x) => text(x + 25, 58, 'H⁺', { size: 11, anchor: 'start', cls: 'fig-accent-2' })),
    arrow(486, 52, 486, 196, { cls: 'fig-accent-2', w: 2.4 }),
    text(480, 62, 'H⁺ flows back', { size: 11, anchor: 'end', cls: 'fig-accent-2' }),
    text(460, 240, 'ADP + Pᵢ → ATP', { size: 11.5, bold: true }),
    text(370, 26, 'gradient stores energy', { size: 10.5, anchor: 'start', cls: 'fig-muted' }),
  ),
  alt: 'The inner mitochondrial membrane drawn horizontally, with the intermembrane space (high H+) above and the matrix (low H+) below. NADH gives electrons to the first carrier and FADH2 enters at the second; a dashed electron path runs carrier to carrier to oxygen, where half O2 plus 2 H+ form water. Each of three pumps moves H+ up into the intermembrane space. At the right, H+ flows back down through ATP synthase into the matrix, which makes ATP from ADP and phosphate.',
  caption: 'Electron transport builds the H⁺ gradient; chemiosmosis through ATP synthase spends it to make ATP.',
  size: 'lg',
}

/** ps1-light-rxns: thylakoid membrane with PSII, ETC, PSI, ATP synthase. */
export const lightReactionsFig: LessonFigureSpec = {
  svg: svg(
    560,
    300,
    text(14, 26, 'Stroma: low [H⁺]', { size: 12, anchor: 'start', bold: true }),
    text(14, 290, 'Thylakoid space: high [H⁺]', { size: 12, anchor: 'start', bold: true }),
    memBand(10, 550, 130),
    memProtein(80, 130, 60, ['PSII']),
    memProtein(200, 130, 60, ['ETC']),
    memProtein(320, 130, 60, ['PSI']),
    memProtein(470, 130, 74, ['ATP', 'synthase'], 'fig-accent-2'),
    g('fig-accent', polyline([[80, 168], [200, 168], [320, 168]], { w: 1.6, dash: '4 3' }), polyline([[320, 112], [350, 86]], { w: 1.6, dash: '4 3' })),
    text(140, 182, 'e⁻', { size: 12, italic: true, cls: 'fig-accent' }),
    text(260, 182, 'e⁻', { size: 12, italic: true, cls: 'fig-accent' }),
    arrow(46, 54, 66, 104, { cls: 'fig-accent', w: 1.4 }),
    arrow(286, 54, 306, 104, { cls: 'fig-accent', w: 1.4 }),
    text(42, 48, 'light', { size: 11, cls: 'fig-accent' }),
    text(282, 48, 'light', { size: 11, cls: 'fig-accent' }),
    text(80, 246, '2H₂O → 4H⁺ + O₂', { size: 11 }),
    arrow(80, 234, 80, 208, { w: 1.2 }),
    arrow(220, 70, 220, 220, { cls: 'fig-accent-2', w: 1.8 }),
    text(214, 76, 'H⁺ pumped in', { size: 11, anchor: 'end', cls: 'fig-accent-2' }),
    text(356, 78, 'NADP⁺ → NADPH', { size: 11.5, anchor: 'start', bold: true }),
    arrow(496, 226, 496, 70, { cls: 'fig-accent-2', w: 2.4 }),
    text(502, 226, 'H⁺', { size: 11, anchor: 'start', cls: 'fig-accent-2' }),
    text(470, 56, 'ADP + Pᵢ → ATP', { size: 11.5, bold: true }),
  ),
  alt: 'The thylakoid membrane drawn horizontally, with the stroma (low H+) above and the thylakoid space (high H+) below. Light strikes photosystem II, which passes excited electrons along an electron transport chain to photosystem I; water is split on the thylakoid-space side into H+ and O2 to replace PSII electrons. The chain pumps H+ into the thylakoid space. Light strikes PSI again and its electrons reduce NADP+ to NADPH in the stroma. H+ flows back out to the stroma through ATP synthase, which makes ATP on the stroma side.',
  caption: 'Light reactions: H₂O is split, O₂ is released, and ATP and NADPH are made on the stroma side.',
  size: 'lg',
}

/** ps3-phases: Calvin cycle stages and its exchange with the light reactions. */
export const calvinCycleFig: LessonFigureSpec = (() => {
  const cx = 380
  const cy = 150
  const R = 78
  const at = (deg: number): Pt => [cx + R * Math.cos((deg * Math.PI) / 180), cy - R * Math.sin((deg * Math.PI) / 180)]
  const arc = (a: number, b: number) => {
    const p = at(a)
    const q = at(b)
    return path(`M ${r1(p[0])} ${r1(p[1])} A ${R} ${R} 0 0 1 ${r1(q[0])} ${r1(q[1])}`, { w: 2.2 })
  }
  const headAt = (deg: number) => {
    const p = at(deg)
    const t: Pt = [Math.sin((deg * Math.PI) / 180), Math.cos((deg * Math.PI) / 180)]
    return arrow(p[0] - t[0] * 10, p[1] - t[1] * 10, p[0], p[1], { w: 2.2 })
  }
  return {
    svg: svg(
      560,
      300,
      box(90, 150, 130, 90, ['Light reactions', '(thylakoids)'], { size: 12, bold: true }),
      text(90, 40, 'H₂O', { size: 12 }),
      arrow(90, 48, 90, 102),
      arrow(70, 196, 70, 250),
      text(70, 266, 'O₂', { size: 12 }),
      text(cx, 155, 'Calvin cycle', { size: 12, bold: true }),
      text(cx, 170, '(stroma)', { size: 11 }),
      g('fig-accent', arc(150, 30), headAt(30), arc(-30, -150), headAt(-150), arc(-90 + 360 - 330, -90 + 360 - 330)),
      g('fig-accent', arc(-150, -210), headAt(-210), arc(30, -30), headAt(-30)),
      text(cx - R + 4, cy - R + 6, '1  Carbon fixation', { size: 11.5, bold: true, anchor: 'end', cls: 'fig-accent' }),
      text(cx + R + 8, cy + 4, '2  Reduction', { size: 11.5, bold: true, anchor: 'start', cls: 'fig-accent' }),
      text(cx, cy + R + 20, '3  Regeneration of acceptor', { size: 11.5, bold: true, cls: 'fig-accent' }),
      text(cx - 20, 20, 'CO₂ (6 to build one glucose)', { size: 11 }),
      arrow(cx - 20, 26, at(110)[0], at(110)[1] - 4),
      arrow(at(-40)[0] + 4, at(-40)[1] + 6, 520, 262),
      text(520, 278, '3-carbon sugar', { size: 11, anchor: 'end' }),
      text(520, 292, '→ glucose', { size: 11, anchor: 'end' }),
      arrow(156, 128, at(165)[0] - 6, at(165)[1], { cls: 'fig-accent-2', w: 1.8 }),
      text(232, 118, 'ATP, NADPH', { size: 11, cls: 'fig-accent-2', bold: true }),
      arrow(at(200)[0] - 6, at(200)[1], 156, 176, { cls: 'fig-muted', w: 1.8 }),
      text(232, 196, 'ADP, Pᵢ, NADP⁺', { size: 11, cls: 'fig-muted' }),
    ),
    alt: 'Left: the light reactions in the thylakoids take in H2O and release O2. Right: the Calvin cycle in the stroma, drawn as a loop with three steps: 1, carbon fixation, where CO2 enters (6 CO2 per glucose built); 2, reduction, using ATP and NADPH; 3, regeneration of the acceptor molecule. A 3-carbon sugar leaves the cycle to build glucose. Arrows show ATP and NADPH going from the light reactions to the Calvin cycle and ADP, phosphate and NADP+ returning.',
    caption: 'The two stages feed each other: ATP and NADPH go right; ADP, Pᵢ and NADP⁺ come back.',
    size: 'lg',
  }
})()

/** ps5-light: net photosynthesis vs light intensity with compensation and saturation points. */
export const lightCurveFig: LessonFigureSpec = (() => {
  const f = frame({ L: 70, R: 420, T: 30, B: 210 }, [0, 10], [-0.35, 1.1])
  const Rr = 0.25
  const net = (I: number) => 1.2 * (1 - Math.exp(-I / 1.6)) - Rr
  const comp = -1.6 * Math.log(1 - Rr / 1.2)
  return {
    svg: svg(
      460,
      260,
      line(f.L, f.sy(0), f.R, f.sy(0), { w: 1.2 }),
      line(f.L, f.T, f.L, f.B, { w: 1.4 }),
      text(f.R, f.sy(0) + 16, 'Light intensity', { size: 11, anchor: 'end' }),
      text(f.L - 40, (f.T + f.B) / 2, 'Net O₂ production', { size: 11, rotate: -90 }),
      text(f.L - 6, f.sy(0) + 4, '0', { size: 10, anchor: 'end' }),
      line(f.L, f.sy(1.2 - Rr), f.R, f.sy(1.2 - Rr), { cls: 'fig-muted', dash: '5 4', w: 1 }),
      curve(f, net, { cls: 'fig-accent', w: 2.6 }),
      dot(f.sx(comp), f.sy(0), 4, 'fig-accent-2'),
      line(f.sx(comp), f.sy(0), f.sx(comp) + 40, f.sy(-0.2), { cls: 'fig-muted', w: 1 }),
      text(f.sx(comp) + 43, f.sy(-0.2) + 4, 'compensation point: photosynthesis = respiration', { size: 10.5, anchor: 'start', cls: 'fig-accent-2' }),
      text(f.sx(2.7), f.sy(0.45), 'light limits the rate', { size: 10.5, anchor: 'start' }),
      text(f.sx(5.4), f.sy(0.95) - 8, 'saturation: something else limits', { size: 10.5, anchor: 'start' }),
    ),
    alt: 'Net O2 production versus light intensity. At zero light the value is negative because the plant only respires. Net O2 rises nearly linearly as light increases, crossing zero at the compensation point where photosynthesis equals respiration, then bends over and levels off at a plateau (light saturation), where another factor such as CO2 or temperature limits the rate.',
    caption: 'Illustrative light-response curve. Below the compensation point the plant uses more O₂ than it makes.',
    size: 'md',
  }
})()

// ── Cell cycle ───────────────────────────────────────────────────────

/** cc1-phases: cell cycle wheel, slices from the lesson's typical durations. */
export const cellCycleFig: LessonFigureSpec = (() => {
  const cx = 140
  const cy = 140
  const R = 105
  const phases: [string, number, string][] = [
    ['G₁', 11, 'growth, about 11 h'],
    ['S', 7, 'DNA replication, about 7 h'],
    ['G₂', 3.5, 'prepare for mitosis, about 3.5 h'],
    ['M', 1, 'mitosis + cytokinesis, about 1 h'],
  ]
  const total = phases.reduce((sum, p) => sum + p[1], 0)
  let a0 = 90
  let sl = ''
  const pt = (deg: number, r: number): Pt => [cx + r * Math.cos((deg * Math.PI) / 180), cy - r * Math.sin((deg * Math.PI) / 180)]
  phases.forEach(([name, h, what], i) => {
    const a1 = a0 - (360 * h) / total
    const p0 = pt(a0, R)
    const p1 = pt(a1, R)
    const large = a0 - a1 > 180 ? 1 : 0
    const cls = i === 3 ? 'fig-accent-2' : 'fig-accent'
    sl += g(cls, path(`M ${cx} ${cy} L ${r1(p0[0])} ${r1(p0[1])} A ${R} ${R} 0 ${large} 1 ${r1(p1[0])} ${r1(p1[1])} Z`, { fill: 'soft', opacity: 0.12 + 0.12 * i, w: 1.6 }))
    const mid = (a0 + a1) / 2
    const [lx, ly] = i < 3 ? pt(mid, R * 0.6) : pt(mid, R + 14)
    sl += text(lx, ly + 5, name, { size: i < 3 ? 15 : 13, bold: true, cls: i === 3 ? 'fig-accent-2' : '' })
    sl += text(280, 80 + i * 26, name, { size: 13, bold: true, anchor: 'start', cls: i === 3 ? 'fig-accent-2' : '' })
    sl += text(306, 80 + i * 26, what, { size: 11, anchor: 'start' })
    a0 = a1
  })
  const [gx, gy] = pt(-62, R)
  return {
    svg: svg(
      500,
      290,
      sl,
      text(280, 52, 'Clockwise from the top:', { size: 11, anchor: 'start', cls: 'fig-muted' }),
      text(280, 200, 'Interphase = G₁ + S + G₂', { size: 11.5, bold: true, anchor: 'start' }),
      text(280, 216, '(about 90% of the cycle)', { size: 11, anchor: 'start' }),
      arrow(gx + 2, gy + 2, gx + 34, gy + 30, { cls: 'fig-muted' }),
      text(gx + 38, gy + 40, 'G₀: leaves the cycle', { size: 10.5, anchor: 'start', cls: 'fig-muted' }),
    ),
    alt: 'A cell cycle wheel with slices sized by typical duration, read clockwise from the top: G1 growth (about 11 hours), S DNA replication (about 7 hours), G2 preparation for mitosis (about 3.5 hours) and a thin M slice for mitosis and cytokinesis (about 1 hour). G1, S and G2 together make up interphase, about 90 percent of the cycle. An arrow leaving G1 points to G0, where cells stop dividing.',
    caption: 'Slices are drawn to the typical hours in the table: interphase is most of the cycle.',
    size: 'md',
  }
})()

/** cc5-cdks: cyclin builds through interphase, Cdk activity spikes, both fall at M. */
export const cyclinCdkFig: LessonFigureSpec = (() => {
  const f = frame({ L: 60, R: 460, T: 30, B: 190 }, [0, 3], [0, 1.15])
  const per = 1
  const mStart = 0.82
  const cyclin = (t: number) => {
    const u = t % per
    return u < mStart ? 0.05 + 0.95 * (u / mStart) : 1 - ((u - mStart) / (per - mStart)) * 0.95
  }
  const cdk = (t: number) => {
    const u = t % per
    const c = cyclin(t)
    return u < mStart ? 0.05 + 0.95 * Math.max(0, (c - 0.75) / 0.25) ** 2 : Math.max(0.05, 1 - ((u - mStart) / 0.06) * 0.95)
  }
  let bands = ''
  for (let k = 0; k < 3; k++) bands += rect(f.sx(k + mStart), f.T, f.sx(k + 1) - f.sx(k + mStart), f.B - f.T, { fill: 'soft', opacity: 0.12, noStroke: true, cls: 'fig-muted' }) + text((f.sx(k + mStart) + f.sx(k + 1)) / 2, f.B + 14, 'M', { size: 11, bold: true }) + text((f.sx(k) + f.sx(k + mStart)) / 2, f.B + 14, 'interphase', { size: 10.5 })
  return {
    svg: svg(
      500,
      250,
      bands,
      axes(f, { yLabel: 'Relative level' }),
      text((f.L + f.R) / 2, f.B + 36, 'Time (three cell cycles)', { size: 11 }),
      line(f.L, f.sy(0.55), f.R, f.sy(0.55), { cls: 'fig-muted', dash: '6 4', w: 2 }),
      curve(f, cyclin, { cls: 'fig-accent', w: 2.4, steps: 600 }),
      curve(f, cdk, { cls: 'fig-accent-2', w: 2.4, steps: 600 }),
      text(f.sx(0.3), f.sy(0.3) - 6, 'cyclin', { size: 11, bold: true, cls: 'fig-accent' }),
      text(f.sx(0.36), f.sy(0.08) - 4, 'Cdk activity', { size: 11, bold: true, cls: 'fig-accent-2' }),
      text(f.sx(1.0) + 2, f.sy(0.55) - 6, 'Cdk protein', { size: 10.5, anchor: 'start', cls: 'fig-muted' }),
    ),
    alt: 'Relative level versus time over three cell cycles. Cyclin concentration rises steadily through each interphase and drops sharply during each M phase, making a sawtooth. Cdk activity stays low until cyclin is high, spikes just before and into M, then drops as cyclin is destroyed. A flat dashed line shows the Cdk protein level staying constant the whole time.',
    caption: 'Illustrative curves: Cdk is active only when enough cyclin is bound.',
    size: 'md',
  }
})()

// ── Chromosomes: mitosis and meiosis ────────────────────────────────

/** One chromatid: a rounded bar of length len centred at (x, y), vertical when angle = 0. */
const chromatid = (x: number, y: number, len: number, cls: string, angle = 0) =>
  g(cls, `<rect x="${r1(x - 3)}" y="${r1(y - len / 2)}" width="6" height="${r1(len)}" rx="3" fill="currentColor"${angle ? ` transform="rotate(${angle} ${r1(x)} ${r1(y)})"` : ''}/>`)

/** Replicated chromosome: two sister chromatids joined at a centromere. */
const replicated = (x: number, y: number, len: number, cls: string, angle = 0) =>
  `<g${angle ? ` transform="rotate(${angle} ${r1(x)} ${r1(y)})"` : ''}>` +
  chromatid(x - 3.5, y, len, cls) +
  chromatid(x + 3.5, y, len, cls) +
  circle(x, y, 3, { fill: 'bg', w: 1.2 }) +
  '</g>'

/** cc3-intro: the four stages of mitosis for a 2n = 4 cell. */
export const mitosisStagesFig: LessonFigureSpec = (() => {
  const W = 130
  const cell = (i: number) => ellipse(70 + i * W, 100, 56, 62, { w: 1.6 })
  const spindle = (cx: number, h: number) =>
    g('fig-muted', ...[-30, -12, 12, 30].map((dy) => path(`M ${cx - 46} 100 Q ${cx} ${100 + dy * 1.4} ${cx + 46} 100`, { w: 0.9 })), dot(cx - 46, 100, 3), dot(cx + 46, 100, 3)) + (h ? '' : '')
  const A = 'fig-accent'
  const B = 'fig-accent-2'
  // prophase
  const c0 = 70
  const pro =
    cell(0) +
    ellipse(c0, 100, 38, 40, { w: 1.2, dash: '4 3', cls: 'fig-muted' }) +
    replicated(c0 - 16, 88, 26, A, 25) + replicated(c0 + 14, 82, 26, B, -30) + replicated(c0 - 10, 116, 16, A, -15) + replicated(c0 + 16, 112, 16, B, 40)
  // metaphase: all four line up on the plate
  const c1 = 70 + W
  const meta =
    cell(1) + spindle(c1, 0) + line(c1, 44, c1, 156, { cls: 'fig-muted', dash: '3 3', w: 1 }) +
    replicated(c1, 66, 26, A) + replicated(c1, 94, 26, B) + replicated(c1, 120, 16, A) + replicated(c1, 140, 16, B)
  // anaphase: sisters separate
  const c2 = 70 + 2 * W
  const ana =
    cell(2) + spindle(c2, 0) +
    [[66, 26, A], [94, 26, B], [120, 16, A], [140, 16, B]]
      .map(([y, len, cls]) => chromatid(c2 - 30, y as number, len as number, cls as string) + chromatid(c2 + 30, y as number, len as number, cls as string))
      .join('')
  // telophase: two nuclei, furrow
  const c3 = 70 + 3 * W
  const telo =
    path(`M ${c3} 38 C ${c3 - 80} 38 ${c3 - 80} 162 ${c3} 162`, { w: 1.6 }) +
    path(`M ${c3} 38 C ${c3 + 80} 38 ${c3 + 80} 162 ${c3} 162`, { w: 1.6 }) +
    ellipse(c3 - 30, 100, 20, 30, { w: 1.2, dash: '4 3', cls: 'fig-muted' }) +
    ellipse(c3 + 30, 100, 20, 30, { w: 1.2, dash: '4 3', cls: 'fig-muted' }) +
    chromatid(c3 - 34, 92, 22, A, 10) + chromatid(c3 - 26, 96, 22, B, -10) + chromatid(c3 - 34, 112, 14, A) + chromatid(c3 - 26, 112, 14, B) +
    chromatid(c3 + 26, 92, 22, A, 10) + chromatid(c3 + 34, 96, 22, B, -10) + chromatid(c3 + 26, 112, 14, A) + chromatid(c3 + 34, 112, 14, B)
  const names = ['Prophase', 'Metaphase', 'Anaphase', 'Telophase']
  const notes = [
    ['chromosomes condense;', 'envelope breaks down'],
    ['chromosomes line up', 'at the plate'],
    ['sister chromatids', 'pulled to poles'],
    ['two nuclei form;', 'cytokinesis begins'],
  ]
  return {
    svg: svg(
      530,
      220,
      pro,
      meta,
      ana,
      telo,
      ...names.map((n, i) => text(70 + i * W, 20, n, { size: 12, bold: true })),
      ...notes.map((rows, i) => lines(70 + i * W, 186, rows, { size: 10, gap: 13 })),
    ),
    alt: 'Four cells in a row showing mitosis in a cell with four chromosomes (two long, two short; one of each pair shaded differently). Prophase: the chromosomes are condensed, each made of two sister chromatids joined at a centromere, inside a breaking-down nuclear envelope. Metaphase: all four replicated chromosomes line up single file along the middle plate, attached to spindle fibers from both poles. Anaphase: the sister chromatids separate and move to opposite poles, so each side gets one copy of all four chromosomes. Telophase: two nuclei re-form, each with the same four chromosomes, and the cell pinches in two.',
    caption: 'Mitosis keeps the chromosome set: each daughter nucleus gets one chromatid of every chromosome.',
    size: 'lg',
  }
})()

/** meio2-worked: the 2n = 4 cell through meiosis I. */
export const meiosisIFig: LessonFigureSpec = (() => {
  const A = 'fig-accent'
  const B = 'fig-accent-2'
  const g1 = ellipse(70, 110, 54, 60, { w: 1.6 }) + chromatid(52, 100, 30, A, 15) + chromatid(86, 96, 30, B, -20) + chromatid(58, 132, 18, A, -10) + chromatid(84, 130, 18, B, 25)
  const c1 = 215
  const meta1 =
    ellipse(c1, 110, 54, 60, { w: 1.6 }) +
    line(c1, 54, c1, 166, { cls: 'fig-muted', dash: '3 3', w: 1 }) +
    replicated(c1 - 9, 90, 30, A, 0) + replicated(c1 + 9, 90, 30, B, 0) +
    replicated(c1 - 9, 132, 18, A, 0) + replicated(c1 + 9, 132, 18, B, 0)
  const c2 = 360
  const end1 =
    ellipse(c2, 70, 40, 44, { w: 1.6 }) + ellipse(c2, 160, 40, 44, { w: 1.6 }) +
    replicated(c2 - 8, 70, 30, A, 0) + replicated(c2 + 10, 72, 18, B, 0) +
    replicated(c2 - 8, 160, 30, B, 0) + replicated(c2 + 10, 162, 18, A, 0)
  return {
    svg: svg(
      520,
      240,
      g1,
      meta1,
      end1,
      arrow(130, 110, 152, 110),
      arrow(275, 110, 312, 90),
      arrow(275, 110, 312, 140),
      text(70, 22, 'G₁', { size: 12, bold: true }),
      text(70, 198, '4 chromosomes', { size: 10.5 }),
      text(70, 212, '4 chromatids, 2c', { size: 10.5 }),
      text(c1, 22, 'Metaphase I', { size: 12, bold: true }),
      text(c1, 198, '2 bivalents at the plate', { size: 10.5 }),
      text(c1, 212, '4 chromosomes, 8 chromatids, 4c', { size: 10.5 }),
      text(c2 + 50, 22, 'End of meiosis I', { size: 12, bold: true }),
      text(c2 + 50, 228, 'each cell: 2 chromosomes, 4 chromatids, 2c (n)', { size: 10.5 }),
      text(c2 + 50, 66, 'one long +', { size: 10.5, anchor: 'start' }),
      text(c2 + 50, 80, 'one short', { size: 10.5, anchor: 'start' }),
      text(c2 + 50, 156, 'one long +', { size: 10.5, anchor: 'start' }),
      text(c2 + 50, 170, 'one short', { size: 10.5, anchor: 'start' }),
    ),
    alt: 'The model cell with 2n = 4 through meiosis I. In G1 it has four unreplicated chromosomes: a long pair and a short pair, one homolog of each pair shaded differently. At metaphase I the replicated homologs sit side by side as two bivalents on the middle plate: 4 chromosomes, 8 chromatids, 4c DNA. At the end of meiosis I the homologs have gone to different cells, so each of the two cells holds one long and one short chromosome, still made of two chromatids: 2 chromosomes, 4 chromatids, 2c, haploid.',
    caption: 'Meiosis I separates homologs, so chromosome number and DNA content halve together.',
    size: 'lg',
  }
})()

// ── Genetics ─────────────────────────────────────────────────────────

/** Pedigree symbol: square (male) or circle (female), filled if affected. */
const person = (x: number, y: number, sex: 'M' | 'F', affected: boolean, label: string) =>
  (sex === 'M'
    ? rect(x - 12, y - 12, 24, 24, { fill: affected ? 'solid' : 'bg', w: 1.8 })
    : circle(x, y, 12.5, { fill: affected ? 'solid' : 'bg', w: 1.8 })) + text(x, y + 28, label, { size: 10.5 })

/** mgp5-worked-pedigree: the lesson's three-generation autosomal recessive pedigree. */
export const pedigreeFig: LessonFigureSpec = {
  svg: svg(
    400,
    250,
    // I
    line(140, 40, 220, 40, { w: 1.6 }),
    line(180, 40, 180, 80, { w: 1.6 }),
    person(140, 40, 'M', false, 'I-1'),
    person(220, 40, 'F', false, 'I-2'),
    // II
    line(180, 80, 180, 110, { w: 1.6 }),
    line(180, 110, 260, 110, { w: 1.6 }),
    line(220, 110, 220, 160, { w: 1.6 }),
    person(180, 110, 'F', true, 'II-1'),
    person(260, 110, 'M', false, 'II-2'),
    // III
    line(180, 160, 260, 160, { w: 1.6 }),
    line(180, 160, 180, 180, { w: 1.6 }),
    line(260, 160, 260, 180, { w: 1.6 }),
    person(180, 192, 'M', false, 'III-1'),
    person(260, 192, 'F', true, 'III-2'),
    text(40, 45, 'I', { size: 13, bold: true }),
    text(40, 115, 'II', { size: 13, bold: true }),
    text(40, 197, 'III', { size: 13, bold: true }),
    rect(300, 26, 14, 14, { w: 1.4 }),
    text(320, 38, 'male', { size: 10.5, anchor: 'start' }),
    circle(307, 56, 7, { w: 1.4 }),
    text(320, 60, 'female', { size: 10.5, anchor: 'start' }),
    rect(300, 70, 14, 14, { fill: 'solid', w: 1.4 }),
    text(320, 82, 'affected', { size: 10.5, anchor: 'start' }),
  ),
  alt: 'A three-generation pedigree. Generation I: an unaffected male, I-1, and an unaffected female, I-2, joined by a mating line. Their daughter II-1 is affected (filled circle). II-1 mates with an unaffected male, II-2, who married into the family. Their children are III-1, an unaffected son, and III-2, an affected daughter.',
  caption: 'Squares are males, circles are females, filled symbols are affected.',
  size: 'md',
}

/** mgp3-grid: RrYy × RrYy grid shaded by phenotype class. */
export const dihybridGridFig: LessonFigureSpec = (() => {
  const gam = ['RY', 'Ry', 'rY', 'ry']
  const x0 = 70
  const y0 = 50
  const c = 56
  let s = ''
  const cls = (geno: string) => {
    const round = geno.includes('R')
    const yellow = geno.includes('Y')
    return round && yellow ? 0 : round ? 1 : yellow ? 2 : 3
  }
  const fills: [string, number][] = [['fig-accent', 0.15], ['fig-accent', 0.45], ['fig-accent-2', 0.3], ['fig-accent-2', 0.65]]
  gam.forEach((gt, j) => (s += text(x0 + c * j + c / 2, y0 - 10, gt, { size: 12, bold: true })))
  gam.forEach((gl, i) => {
    s += text(x0 - 10, y0 + c * i + c / 2 + 4, gl, { size: 12, bold: true, anchor: 'end' })
    gam.forEach((gt, j) => {
      const R = [gl[0], gt[0]].sort().join('')
      const Y = [gl[1], gt[1]].sort().join('')
      const geno = R + Y
      const k = cls(geno)
      s += g(fills[k][0], rect(x0 + c * j, y0 + c * i, c, c, { fill: 'soft', opacity: fills[k][1], w: 1 }))
      s += text(x0 + c * j + c / 2, y0 + c * i + c / 2 + 4, geno, { size: 11 })
    })
  })
  const legend = [
    ['round, yellow', '9/16'],
    ['round, green', '3/16'],
    ['wrinkled, yellow', '3/16'],
    ['wrinkled, green', '1/16'],
  ]
  legend.forEach(([name, frac], k) => {
    s += g(fills[k][0], rect(320, 70 + k * 34, 18, 18, { fill: 'soft', opacity: fills[k][1], w: 1 }))
    s += text(346, 84 + k * 34, `${name}: ${frac}`, { size: 11, anchor: 'start' })
  })
  return {
    svg: svg(480, 290, s, text(400, 230, '9 : 3 : 3 : 1', { size: 14, bold: true })),
    alt: 'A 4 by 4 Punnett square for RrYy crossed with RrYy, with gametes RY, Ry, rY and ry on both sides. Cells are shaded by phenotype: 9 cells round yellow (any R and any Y), 3 cells round green (any R with yy), 3 cells wrinkled yellow (rr with any Y), and 1 cell wrinkled green (rryy), giving a 9 to 3 to 3 to 1 ratio.',
    caption: 'Shading by phenotype turns the 16 cells into the 9 : 3 : 3 : 1 ratio.',
    size: 'md',
  }
})()

/** chr3-threept: map from additive two-point distances (A–B 12, B–C 7, A–C 19 cM). */
export const geneMapFig: LessonFigureSpec = (() => {
  const sx = (cm: number) => 60 + cm * 18
  return {
    svg: svg(
      460,
      150,
      rect(40, 62, 380, 20, { rx: 10, fill: 'soft', opacity: 0.15, w: 1.4 }),
      ...[
        ['A', 0],
        ['B', 12],
        ['C', 19],
      ].map(([n, cm]) => line(sx(cm as number), 56, sx(cm as number), 88, { w: 2.4, cls: 'fig-accent' }) + text(sx(cm as number), 48, n as string, { size: 14, bold: true, italic: true })),
      arrow(sx(0), 104, sx(12), 104, { both: true, size: 6 }),
      text(sx(6), 120, '12 cM', { size: 11 }),
      arrow(sx(12), 104, sx(19), 104, { both: true, size: 6 }),
      text(sx(15.5), 120, '7 cM', { size: 11 }),
      arrow(sx(0), 134, sx(19), 134, { both: true, size: 6, cls: 'fig-accent-2' }),
      text(sx(9.5), 148, 'A–C = 19 cM = 12 + 7', { size: 11, cls: 'fig-accent-2' }),
    ),
    alt: 'A chromosome drawn as a horizontal bar with genes A, B and C marked in that order. A to B is 12 map units, B to C is 7 map units, and the full A to C span is 19 map units, which equals 12 plus 7, so B lies between A and C.',
    caption: 'The largest distance spans the two outer genes; the middle gene splits it.',
    size: 'md',
  }
})()

/** non-2-continuous: number of phenotype classes for 1, 2 and 3 additive genes (binomial), then many. */
export const polygenicFig: LessonFigureSpec = (() => {
  const panel = (x0: number, n: number, title: string) => {
    const k = 2 * n
    const comb = (m: number) => {
      let c = 1
      for (let i = 1; i <= m; i++) c = (c * (k - m + i)) / i
      return c
    }
    const probs = Array.from({ length: k + 1 }, (_, m) => comb(m) / 2 ** k)
    const maxP = 0.5
    const w = 100 / (k + 1)
    let s = text(x0 + 50, 22, title, { size: 11.5, bold: true }) + line(x0, 150, x0 + 100, 150, { w: 1.2 })
    probs.forEach((p, m) => {
      const h = (p / maxP) * 110
      s += g('fig-accent', rect(x0 + m * w + 1, 150 - h, w - 2, h, { fill: 'soft', opacity: 0.45, w: 1 }))
    })
    s += text(x0 + 50, 166, `${k + 1} classes`, { size: 10.5 })
    return s
  }
  const smooth = (x0: number) => {
    const f = frame({ L: x0, R: x0 + 100, T: 40, B: 150 }, [-3.2, 3.2], [0, 0.5 * 1.15])
    return text(x0 + 50, 22, 'Many genes', { size: 11.5, bold: true }) + line(x0, 150, x0 + 100, 150, { w: 1.2 }) + curve(f, (z) => Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI) * 1.1, { cls: 'fig-accent', w: 2.4 }) + text(x0 + 50, 166, 'continuous', { size: 10.5 })
  }
  return {
    svg: svg(
      500,
      190,
      panel(15, 1, '1 gene'),
      panel(135, 2, '2 genes'),
      panel(255, 3, '3 genes'),
      smooth(375),
      text(250, 184, 'x-axis: number of "plus" alleles; bar height: fraction of offspring', { size: 10, cls: 'fig-muted' }),
    ),
    alt: 'Four small histograms of phenotype classes from crossing individuals heterozygous at every gene, when each gene adds a small equal amount. One gene gives 3 classes in a 1 to 2 to 1 ratio. Two genes give 5 classes, 1 to 4 to 6 to 4 to 1. Three genes give 7 classes, 1 to 6 to 15 to 20 to 15 to 6 to 1. With many genes the bars merge into a smooth bell-shaped curve.',
    caption: 'With n additive genes there are 2n + 1 classes; as n grows the steps merge into a bell curve.',
    size: 'lg',
  }
})()

// ── Molecular biology ────────────────────────────────────────────────

/** dr3-leading-lagging: replication fork with leading strand and Okazaki fragments. */
export const replicationForkFig: LessonFigureSpec = (() => {
  const fx = 330
  const primer = (x1: number, x2: number, y: number) => line(x1, y, x2, y, { w: 4, cls: 'fig-accent-2' })
  const okazaki = (x1: number, x2: number, y: number) =>
    g('fig-accent', line(x1 + 8, y, x2, y, { w: 2.6 }), `<polygon points="${x1},${y} ${x1 + 9},${y - 5} ${x1 + 9},${y + 5}" fill="currentColor"/>`)
  return {
    svg: svg(
      520,
      230,
      // parental duplex (right)
      line(fx, 104, 500, 104, { w: 2.2 }),
      line(fx, 120, 500, 120, { w: 2.2 }),
      text(506, 108, "5′", { size: 10.5, anchor: 'start' }),
      text(506, 124, "3′", { size: 10.5, anchor: 'start' }),
      // template strands
      polyline([[fx, 104], [290, 64], [40, 64]], { w: 2.2 }),
      polyline([[fx, 120], [290, 160], [40, 160]], { w: 2.2 }),
      text(34, 68, "3′", { size: 10.5, anchor: 'end' }),
      text(34, 164, "5′", { size: 10.5, anchor: 'end' }),
      // leading strand
      g('fig-accent', line(50, 78, 272, 78, { w: 2.6 }), `<polygon points="282,78 272,73 272,83" fill="currentColor"/>`),
      primer(50, 64, 78),
      text(44, 82, "5′", { size: 10.5, anchor: 'end', cls: 'fig-accent' }),
      text(160, 96, 'Leading strand: continuous, toward the fork', { size: 11, cls: 'fig-accent' }),
      // lagging strand fragments (grow leftward; primer at right end)
      okazaki(50, 112, 146), primer(112, 124, 146),
      okazaki(130, 192, 146), primer(192, 204, 146),
      okazaki(210, 258, 146), primer(258, 270, 146),
      text(160, 134, 'Lagging strand: Okazaki fragments, away from the fork', { size: 11, cls: 'fig-accent' }),
      callout(127, 146, 127, 196, 'ligase seals gaps', 'middle', 10.5),
      callout(264, 146, 290, 196, 'RNA primer', 'middle', 10.5),
      // helicase at fork
      g('fig-accent-2', polygon([[fx + 2, 112], [fx + 18, 100], [fx + 18, 124]], { fill: 'solid', noStroke: true })),
      text(fx + 26, 92, 'helicase', { size: 10.5, anchor: 'start', cls: 'fig-accent-2' }),
      arrow(360, 150, 430, 150, { w: 1.4 }),
      text(395, 170, 'fork moves', { size: 11 }),
    ),
    alt: 'A replication fork. Unreplicated parental DNA is on the right; helicase at the fork separates it into two template strands that open to the left. The top template runs 3 prime to 5 prime toward the fork, so its new strand, the leading strand, is made continuously from one primer and grows 5 prime to 3 prime toward the fork. The bottom template runs the other way, so its new strand, the lagging strand, is made in short Okazaki fragments that each start at an RNA primer and grow 5 prime to 3 prime away from the fork; ligase later seals the gaps between fragments.',
    caption: 'Both new strands grow 5′ → 3′; only the leading strand can follow the fork continuously.',
    size: 'lg',
  }
})()

/** dr2-meselson: CsCl bands by generation (heavy, intermediate, light). */
export const meselsonStahlFig: LessonFigureSpec = (() => {
  const yH = 150
  const yI = 115
  const yL = 80
  const tube = (x: number, bands: [number, number][], label: string) =>
    rect(x - 18, 40, 36, 140, { rx: 8, w: 1.4 }) +
    bands.map(([y, frac]) => g('fig-accent', rect(x - 14, y - 2 - 3 * frac, 28, 4 + 6 * frac, { rx: 2, fill: 'solid', noStroke: true }))).join('') +
    text(x, 198, label, { size: 11, bold: true })
  return {
    svg: svg(
      490,
      230,
      tube(160, [[yH, 1]], 'Gen 0'),
      tube(230, [[yI, 1]], 'Gen 1'),
      tube(300, [[yI, 0.5], [yL, 0.5]], 'Gen 2'),
      tube(370, [[yI, 0.25], [yL, 0.75]], 'Gen 3'),
      text(116, yL + 4, 'light (¹⁴N/¹⁴N)', { size: 10.5, anchor: 'end' }),
      text(116, yI + 4, 'hybrid (¹⁵N/¹⁴N)', { size: 10.5, anchor: 'end' }),
      text(116, yH + 4, 'heavy (¹⁵N/¹⁵N)', { size: 10.5, anchor: 'end' }),
      ...[yL, yI, yH].map((y) => line(120, y, 138, y, { cls: 'fig-muted', dash: '2 3', w: 1 })),
      text(420, 72, 'less dense', { size: 10.5, anchor: 'start', cls: 'fig-muted' }),
      text(420, 160, 'more dense', { size: 10.5, anchor: 'start', cls: 'fig-muted' }),
      arrow(412, 80, 412, 150, { cls: 'fig-muted', w: 1.2 }),
      text(265, 22, 'DNA after each round of replication in ¹⁴N', { size: 11.5, bold: true }),
      text(265, 222, 'band thickness = share of DNA', { size: 10, cls: 'fig-muted' }),
    ),
    alt: 'Four centrifuge tubes of a cesium chloride density gradient. Generation 0 shows one heavy band low in the tube. Generation 1 shows one band at the intermediate (hybrid) position. Generation 2 shows two equal bands, hybrid and light. Generation 3 shows a thin hybrid band (one quarter) and a thicker light band (three quarters).',
    caption: 'One hybrid band at generation 1, then hybrid plus light: only semiconservative replication predicts this.',
    size: 'md',
  }
})()

/** grp2-lac-negative: lac operon off (no lactose) and on (lactose present). */
export const lacOperonFig: LessonFigureSpec = (() => {
  const row = (y: number, on: boolean) => {
    let s = line(20, y, 500, y, { w: 2 })
    s += box(60, y, 60, 24, ['lacI'], { size: 11 })
    s += box(160, y, 60, 24, ['promoter'], { size: 10 })
    s += box(222, y, 56, 24, ['operator'], { size: 10, cls: 'fig-accent-2' })
    s += box(300, y, 70, 24, ['lacZ'], { size: 11, cls: 'fig-accent' })
    s += box(375, y, 70, 24, ['lacY'], { size: 11, cls: 'fig-accent' })
    s += box(450, y, 70, 24, ['lacA'], { size: 11, cls: 'fig-accent' })
    // RNA polymerase
    s += g('fig-muted', ellipse(on ? 300 : 160, y - 26, 30, 14, { fill: 'soft', opacity: 0.5, w: 1.4 }))
    s += text(on ? 300 : 160, y - 22, 'RNA pol', { size: 10 })
    if (!on) {
      s += g('fig-accent-2', polygon([[205, y - 14], [239, y - 14], [244, y - 34], [200, y - 34]], { fill: 'soft', opacity: 0.5, w: 1.4 }))
      s += text(222, y - 20, 'LacI', { size: 10, bold: true })
      s += text(250, y - 26, 'repressor bound: blocked', { size: 10.5, anchor: 'start', cls: 'fig-accent-2' })
    } else {
      s += arrow(335, y - 26, 480, y - 26, { cls: 'fig-accent', w: 2 })
      s += text(410, y - 36, 'mRNA → enzymes', { size: 10.5, cls: 'fig-accent' })
      s += g('fig-accent-2', polygon([[95, y - 58], [129, y - 58], [134, y - 78], [90, y - 78]], { fill: 'soft', opacity: 0.5, w: 1.4 }))
      s += text(112, y - 64, 'LacI', { size: 10, bold: true })
      s += g('fig-accent', circle(140, y - 78, 6, { fill: 'solid', noStroke: true }))
      s += text(150, y - 82, 'allolactose', { size: 10, anchor: 'start', cls: 'fig-accent' })
    }
    return s
  }
  return {
    svg: svg(
      520,
      270,
      text(20, 22, 'No lactose: operon OFF', { size: 12, bold: true, anchor: 'start' }),
      row(90, false),
      text(20, 140, 'Lactose present: operon ON', { size: 12, bold: true, anchor: 'start' }),
      row(244, true),
      arrow(60, 78, 60, 58, { w: 1.2 }),
      text(66, 52, 'makes repressor', { size: 10, anchor: 'start', cls: 'fig-muted' }),
    ),
    alt: 'Two rows showing the lac operon on DNA: the separate lacI gene, then the promoter, the operator and the structural genes lacZ, lacY and lacA. Top row, no lactose: the LacI repressor made by lacI sits on the operator and blocks RNA polymerase at the promoter, so the operon is off. Bottom row, lactose present: allolactose binds the repressor, which changes shape and leaves the operator, so RNA polymerase transcribes lacZ, lacY and lacA into mRNA and the operon is on.',
    caption: 'Negative control: the inducer turns the operon on by removing the repressor.',
    size: 'lg',
  }
})()

/** tran2-mechanism: RNA polymerase reads the template 3′ → 5′ and builds RNA 5′ → 3′. */
export const transcriptionFig: LessonFigureSpec = {
  svg: svg(
    520,
    210,
    // coding strand (top) with bubble
    polyline([[20, 80], [190, 80], [215, 52], [325, 52], [350, 80], [500, 80]], { w: 2 }),
    polyline([[20, 96], [190, 96], [215, 124], [325, 124], [350, 96], [500, 96]], { w: 2, cls: 'fig-accent-2' }),
    text(16, 84, '5′', { size: 10.5, anchor: 'end' }),
    text(504, 84, '3′', { size: 10.5, anchor: 'start' }),
    text(16, 100, '3′', { size: 10.5, anchor: 'end', cls: 'fig-accent-2' }),
    text(504, 100, '5′', { size: 10.5, anchor: 'start', cls: 'fig-accent-2' }),
    text(100, 72, 'coding strand', { size: 11 }),
    text(100, 116, 'template strand', { size: 11, cls: 'fig-accent-2' }),
    g('fig-muted', ellipse(270, 92, 72, 50, { fill: 'soft', opacity: 0.18, w: 1.4, dash: '5 4' })),
    text(270, 162, 'RNA polymerase', { size: 11, bold: true }),
    // RNA
    g('fig-accent', polyline([[310, 112], [240, 112], [210, 140], [150, 190]], { w: 2.6 })),
    text(156, 202, '5′', { size: 10.5, cls: 'fig-accent' }),
    text(318, 116, '3′', { size: 10.5, anchor: 'start', cls: 'fig-accent' }),
    text(120, 160, 'mRNA (grows 5′ → 3′)', { size: 11, anchor: 'end', cls: 'fig-accent' }),
    arrow(390, 140, 460, 140, { w: 1.4 }),
    text(425, 160, 'direction of', { size: 10.5 }),
    text(425, 173, 'transcription', { size: 10.5 }),
  ),
  alt: 'A stretch of DNA opened into a bubble inside RNA polymerase. The top strand is the coding strand, running 5 prime to 3 prime left to right; the bottom strand is the template strand, running 3 prime to 5 prime. The polymerase moves to the right, reading the template 3 prime to 5 prime, and the new mRNA pairs with the template inside the bubble and peels away behind it, with its 5 prime end free and its growing 3 prime end at the polymerase.',
  caption: 'The template is read 3′ → 5′; the RNA is built 5′ → 3′ and matches the coding strand (U for T).',
  size: 'lg',
}

// ── Evolution ────────────────────────────────────────────────────────

/** hw1-genotype-eq: p², 2pq and q² as functions of p, with p = 0.6 marked. */
export const hardyWeinbergFig: LessonFigureSpec = (() => {
  const f = frame({ L: 60, R: 360, T: 30, B: 200 }, [0, 1], [0, 1])
  const p0 = 0.6
  return {
    svg: svg(
      480,
      250,
      axes(f, { xTicks: ticks(0, 1, 0.2), yTicks: ticks(0, 1, 0.2), xLabel: 'p (frequency of allele R)', yLabel: 'Genotype frequency', grid: true }),
      curve(f, (p) => p * p, { cls: 'fig-accent', w: 2.4 }),
      curve(f, (p) => 2 * p * (1 - p), { w: 2.4, dash: '6 4' }),
      curve(f, (p) => (1 - p) ** 2, { cls: 'fig-accent-2', w: 2.4 }),
      vGuide(f, p0, 0.48),
      dot(f.sx(p0), f.sy(0.36), 4, 'fig-accent'),
      dot(f.sx(p0), f.sy(0.48), 4),
      dot(f.sx(p0), f.sy(0.16), 4, 'fig-accent-2'),
      text(f.sx(p0) + 8, f.sy(0.36) + 12, '0.36', { size: 10.5, anchor: 'start', cls: 'fig-accent' }),
      text(f.sx(p0) + 8, f.sy(0.48) - 4, '0.48', { size: 10.5, anchor: 'start' }),
      text(f.sx(p0) - 8, f.sy(0.16) + 4, '0.16', { size: 10.5, anchor: 'end', cls: 'fig-accent-2' }),
      text(370, 42, 'p² (RR)', { size: 11.5, anchor: 'start', bold: true, cls: 'fig-accent' }),
      text(370, 62, '2pq (Rr)', { size: 11.5, anchor: 'start', bold: true }),
      text(370, 82, 'q² (rr)', { size: 11.5, anchor: 'start', bold: true, cls: 'fig-accent-2' }),
      text(370, 110, 'At p = 0.6:', { size: 10.5, anchor: 'start' }),
      text(370, 124, '0.36 + 0.48 + 0.16 = 1', { size: 10.5, anchor: 'start' }),
    ),
    alt: 'Genotype frequency versus p, the frequency of allele R, from 0 to 1. The p squared curve (RR) rises from 0 to 1, the q squared curve (rr) falls from 1 to 0, and the 2pq curve (Rr) is an arch that peaks at 0.5 when p = 0.5. A vertical line at p = 0.6 meets the curves at 0.36 (RR), 0.48 (Rr) and 0.16 (rr), which add to 1.',
    caption: 'Heterozygotes are most common when the two alleles are equally frequent (p = 0.5).',
    size: 'md',
  }
})()

/** nsp2-three-modes: directional, stabilizing and disruptive selection. */
export const selectionModesFig: LessonFigureSpec = (() => {
  const gauss = (m: number, sd: number) => (x: number) => Math.exp(-0.5 * ((x - m) / sd) ** 2)
  const panel = (x0: number, title: string, after: (x: number) => number, arrows: number[]) => {
    const f = frame({ L: x0, R: x0 + 140, T: 40, B: 150 }, [-4, 4], [0, 1.6])
    return (
      text(x0 + 70, 22, title, { size: 12, bold: true }) +
      line(f.L, f.B, f.R, f.B, { w: 1.2 }) +
      curve(f, gauss(0, 1), { cls: 'fig-muted', w: 2, dash: '5 4' }) +
      curve(f, after, { cls: 'fig-accent', w: 2.6 }) +
      arrows.map((x) => arrow(f.sx(x), f.sy(1.55), f.sx(x), f.sy(1.15), { cls: 'fig-accent-2', size: 6, w: 1.4 })).join('') +
      text(x0 + 70, 166, 'phenotype', { size: 10 })
    )
  }
  return {
    svg: svg(
      520,
      210,
      panel(20, 'Directional', gauss(1.3, 0.9), [-2.5]),
      panel(190, 'Stabilizing', (x) => 1.5 * gauss(0, 0.6)(x), [-2.5, 2.5]),
      panel(360, 'Disruptive', (x) => 0.8 * (gauss(-1.6, 0.7)(x) + gauss(1.6, 0.7)(x)), [0]),
      line(140, 192, 164, 192, { cls: 'fig-muted', w: 2, dash: '5 4' }),
      text(170, 196, 'before', { size: 10.5, anchor: 'start' }),
      line(230, 192, 254, 192, { cls: 'fig-accent', w: 2.6 }),
      text(260, 196, 'after', { size: 10.5, anchor: 'start' }),
      g('fig-accent-2', arrow(320, 184, 320, 198, { size: 5, w: 1.2 })),
      text(328, 196, 'selected against', { size: 10.5, anchor: 'start' }),
    ),
    alt: 'Three panels comparing a trait distribution before selection (dashed bell curve) and after (solid curve). Directional: selection against one extreme shifts the whole curve toward the other extreme, moving the mean. Stabilizing: selection against both extremes leaves the mean in place but makes the curve taller and narrower. Disruptive: selection against the intermediate splits the curve into two peaks, increasing variance.',
    caption: 'Illustrative distributions. Watch what happens to the mean and the spread in each mode.',
    size: 'lg',
  }
})()

/** phyl1-clades: (Frog, (Lizard, (Crocodile, Bird))) with the reptile clade shaded. */
export const cladogramFig: LessonFigureSpec = (() => {
  // root at bottom-left, tips across the top
  const tips: [string, number][] = [['Frog', 70], ['Lizard', 170], ['Crocodile', 270], ['Bird', 370]]
  const top = 50
  const n1: Pt = [120, 210]
  const n2: Pt = [180, 170]
  const n3: Pt = [230, 130]
  const seg = (a: Pt, b: Pt, cls = '') => line(a[0], a[1], b[0], b[1], { w: 2.2, cls: cls as never })
  return {
    svg: svg(
      460,
      260,
      g('fig-accent', polygon([[n2[0] - 8, n2[1] + 16], [148, top - 4], [392, top - 4], [392, top + 10], [n2[0] + 16, n2[1] + 6]], { fill: 'soft', opacity: 0.15, noStroke: true })),
      seg([n1[0], 245], n1),
      seg(n1, [70, top]),
      seg(n1, n2),
      seg(n2, [170, top]),
      seg(n2, n3),
      seg(n3, [270, top]),
      seg(n3, [370, top]),
      ...tips.map(([name, x]) => text(x, top - 10, name, { size: 12, bold: true })),
      dot(n1[0], n1[1], 4),
      dot(n2[0], n2[1], 4, 'fig-accent'),
      dot(n3[0], n3[1], 4),
      text(n2[0] + 10, n2[1] + 16, 'common ancestor of the clade', { size: 10.5, anchor: 'start', cls: 'fig-accent' }),
      text(n3[0] + 10, n3[1] + 14, 'Crocodile + Bird ancestor', { size: 10.5, anchor: 'start' }),
      text(n1[0] - 10, n1[1] + 24, 'root', { size: 10.5, anchor: 'end', cls: 'fig-muted' }),
      text(40, 100, 'out-group', { size: 10.5, cls: 'fig-accent-2' }),
      text(270, 16, 'shaded clade: {Lizard, Crocodile, Bird}', { size: 10.5, cls: 'fig-accent' }),
    ),
    alt: 'A cladogram rooted at the bottom left. The frog branches off first, so it is the out-group. The next node splits off the lizard, and the last node joins crocodile and bird as the closest relatives of each other. The shaded region covers the lizard, crocodile and bird with their common ancestor: one clade. Lizard plus crocodile alone would not be a clade because it leaves out the bird.',
    caption: 'A clade is one node plus everything above it; the out-group branches off nearest the root.',
    size: 'md',
  }
})()

// ── Signaling, feedback and neurons ─────────────────────────────────

/** cell1-stages: reception → transduction → response at a membrane receptor. */
export const signalStagesFig: LessonFigureSpec = {
  svg: svg(
    520,
    240,
    rect(20, 70, 480, 20, { fill: 'soft', opacity: 0.12, noStroke: true }),
    line(20, 70, 500, 70, { w: 1.4 }),
    line(20, 90, 500, 90, { w: 1.4 }),
    text(26, 40, 'outside the cell', { size: 10.5, anchor: 'start', cls: 'fig-muted' }),
    text(26, 112, 'cytoplasm', { size: 10.5, anchor: 'start', cls: 'fig-muted' }),
    // receptor and ligand
    g('fig-accent', path('M 90 110 L 90 60 Q 90 44 104 44 L 104 56 Q 98 56 98 62 L 98 110 Z', { fill: 'soft', opacity: 0.5, w: 1.4 }), path('M 120 110 L 120 60 Q 120 44 106 44 L 106 56 Q 112 56 112 62 L 112 110 Z', { fill: 'soft', opacity: 0.5, w: 1.4 })),
    g('fig-accent-2', polygon([[105, 30], [113, 42], [97, 42]], { fill: 'solid', noStroke: true })),
    text(124, 30, 'ligand (signal)', { size: 10.5, anchor: 'start', cls: 'fig-accent-2' }),
    text(105, 136, 'receptor', { size: 10.5 }),
    // relay chain
    ...[0, 1, 2].map((k) => circle(200 + k * 70, 150, 18, { w: 1.4, fill: 'soft', opacity: 0.2 })),
    ...[0, 1, 2].map((k) => text(200 + k * 70, 154, `relay ${k + 1}`, { size: 9.5 })),
    arrow(120, 120, 180, 145),
    arrow(218, 150, 250, 150),
    arrow(288, 150, 320, 150),
    arrow(358, 150, 400, 150),
    box(450, 150, 90, 44, ['response', '(enzyme, gene,', 'channel)'], { size: 10, cls: 'fig-accent' }),
    // stage brackets
    text(105, 214, '1  Reception', { size: 12, bold: true }),
    text(270, 214, '2  Transduction', { size: 12, bold: true }),
    text(450, 214, '3  Response', { size: 12, bold: true }),
    line(190, 222, 350, 222, { cls: 'fig-muted', w: 1 }),
    text(270, 236, 'each step can amplify, be regulated, or branch', { size: 10, cls: 'fig-muted' }),
  ),
  alt: 'A cell membrane with a ligand binding a receptor on the outside of the cell (reception). The receptor changes shape and activates a chain of relay molecules in the cytoplasm, relay 1 to relay 2 to relay 3 (transduction), and the last relay produces a response such as activating an enzyme, changing gene expression or opening a channel.',
  caption: 'Reception → transduction → response.',
  size: 'lg',
}

/** cell4-epinephrine: amplification counts from the lesson's illustrative numbers. */
export const amplificationFig: LessonFigureSpec = (() => {
  const rows: [string, number, string][] = [
    ['epinephrine-bound receptor', 1, '1'],
    ['active G proteins → cAMP-making enzymes', 10, '10'],
    ['cAMP', 1000, '1,000'],
    ['first kinase (active)', 1000, '1,000'],
    ['second kinase (active)', 10000, '10,000'],
    ['glycogen-breaking enzymes', 100000, '100,000'],
  ]
  const x0 = 250
  const unit = 44 // px per factor of 10
  let s = ''
  rows.forEach(([name, n, lab], i) => {
    const y = 34 + i * 32
    const w = 8 + Math.log10(n) * unit
    s += text(x0 - 8, y + 13, name, { size: 10.5, anchor: 'end' })
    s += g(i === rows.length - 1 ? 'fig-accent-2' : 'fig-accent', rect(x0, y, w, 18, { fill: 'soft', opacity: 0.4, w: 1.2 }))
    s += text(x0 + w + 6, y + 13, lab, { size: 11, bold: true, anchor: 'start' })
    if (i > 0) s += arrow(x0 - 4, y - 12, x0 - 4, y - 2, { size: 5, w: 1, cls: 'fig-muted' })
  })
  return {
    svg: svg(540, 240, s, text(x0, 24, 'bar length on a log scale (each step right = × 10)', { size: 10, anchor: 'start', cls: 'fig-muted' }), text(270, 232, '1 × 10 × 100 × 10 × 10 = 10⁵ active enzymes from one hormone molecule', { size: 11, bold: true })),
    alt: 'Amplification in the epinephrine pathway, using the lesson’s illustrative numbers, drawn as bars on a log scale. One hormone-bound receptor activates 10 G proteins and 10 cAMP-making enzymes; they make 1,000 cAMP; these activate 1,000 first kinases; these activate 10,000 second kinases; these activate 100,000 glycogen-breaking enzymes. One hormone molecule leads to 10 to the 5th active enzymes.',
    caption: 'Each relay step multiplies the signal.',
    size: 'lg',
  }
})()

/** p1-s2-components: the five parts of a negative feedback loop (body temperature). */
export const feedbackLoopFig: LessonFigureSpec = {
  svg: svg(
    540,
    260,
    box(90, 60, 150, 50, ['Stimulus', 'core temperature rises'], { size: 10.5, bold: true, cls: 'fig-accent-2' }),
    box(270, 60, 150, 50, ['Sensor', 'thermoreceptors'], { size: 10.5, bold: true }),
    box(450, 60, 160, 56, ['Control center', 'hypothalamus', '(set point ~37 °C)'], { size: 10.5, bold: true }),
    box(450, 190, 160, 50, ['Effector', 'sweat glands, skin vessels'], { size: 10.5, bold: true }),
    box(240, 190, 200, 50, ['Response', 'sweating, more blood to skin'], { size: 10.5, bold: true, cls: 'fig-accent' }),
    arrow(165, 60, 193, 60),
    arrow(345, 60, 368, 60),
    arrow(450, 89, 450, 163),
    arrow(368, 190, 342, 190),
    arrow(140, 190, 90, 190),
    arrow(90, 190, 90, 87),
    text(102, 128, 'temperature falls', { size: 10.5, anchor: 'start', cls: 'fig-accent' }),
    text(102, 142, 'back toward 37 °C:', { size: 10.5, anchor: 'start', cls: 'fig-accent' }),
    text(102, 156, 'the stimulus weakens', { size: 10.5, anchor: 'start', cls: 'fig-accent' }),
    text(458, 130, 'nerve or hormone signal', { size: 10, anchor: 'start', cls: 'fig-muted' }),
  ),
  alt: 'A feedback loop drawn as boxes and arrows using body temperature. Stimulus: core temperature rises. Sensor: thermoreceptors detect it. Control center: the hypothalamus compares it with the set point of about 37 degrees C and sends a nerve or hormone signal. Effector: sweat glands and skin blood vessels. Response: sweating and more blood to the skin. An arrow from the response back to the stimulus shows temperature falling toward 37 degrees C, which weakens the stimulus: negative feedback.',
  caption: 'Negative feedback: the response opposes the stimulus, so the loop shuts itself off.',
  size: 'lg',
}

/** p2-s4-glucose: the lesson's worked example (90 → 135 → ~80 → back to 90 mg/dL). */
export const glucoseOvershootFig: LessonFigureSpec = (() => {
  const f = frame({ L: 60, R: 440, T: 30, B: 200 }, [0, 180], [60, 150])
  // smooth curve through the lesson's points: (0, 90), (30, 135), (90, ~80), then a damped return to 90
  const interp = spline([[0, 90], [15, 116], [30, 135], [55, 112], [75, 88], [90, 80], [110, 85], [135, 92], [160, 90], [180, 90]])
  return {
    svg: svg(
      480,
      250,
      axes(f, { xTicks: ticks(0, 180, 30), yTicks: ticks(60, 150, 15), xLabel: 'Minutes after the sugary drink', yLabel: 'Blood glucose (mg/dL)' }),
      line(f.L, f.sy(90), f.R, f.sy(90), { cls: 'fig-muted', dash: '6 4', w: 1.2 }),
      text(f.R - 4, f.sy(90) - 5, 'starting level', { size: 10, anchor: 'end', cls: 'fig-muted' }),
      curve(f, interp, { cls: 'fig-accent', w: 2.6, steps: 240 }),
      dot(f.sx(30), f.sy(135), 4, 'fig-accent'),
      dot(f.sx(90), f.sy(80), 4, 'fig-accent'),
      text(f.sx(30) + 8, f.sy(135) + 2, '135: insulin peaks soon after', { size: 10.5, anchor: 'start' }),
      text(f.sx(90) + 4, f.sy(80) + 18, '~80: overshoot below start;', { size: 10.5, anchor: 'start' }),
      text(f.sx(90) + 4, f.sy(80) + 31, 'glucagon corrects it', { size: 10.5, anchor: 'start' }),
    ),
    alt: 'Blood glucose in milligrams per deciliter versus minutes after a sugary drink. Glucose starts at 90, rises to a peak of 135 at 30 minutes, then falls as insulin acts, dipping to about 80 at 90 minutes, slightly below the starting level. A smaller correction from glucagon brings it back up, and it settles near 90 by about 2 to 3 hours. A dashed line marks the starting level.',
    caption: 'A damped wobble around the set point is the signature of negative feedback with a time lag.',
    size: 'md',
  }
})()

/** p4-s4-predator-prey: illustrative hare and lynx cycles (~10-year period, lynx lagging). */
export const predatorPreyFig: LessonFigureSpec = (() => {
  const f = frame({ L: 60, R: 450, T: 30, B: 190 }, [0, 30], [0, 2])
  const hare = (t: number) => 1 + 0.75 * Math.sin((2 * Math.PI * t) / 10)
  const lynx = (t: number) => 0.55 + 0.35 * Math.sin((2 * Math.PI * (t - 2.5)) / 10)
  return {
    svg: svg(
      480,
      240,
      axes(f, { xTicks: ticks(0, 30, 5), xLabel: 'Years', yLabel: 'Population (relative)' }),
      curve(f, hare, { cls: 'fig-accent', w: 2.6 }),
      curve(f, lynx, { cls: 'fig-accent-2', w: 2.6, dash: '7 4' }),
      vGuide(f, 2.5, hare(2.5), { cls: 'fig-accent' }),
      vGuide(f, 5, lynx(5), { cls: 'fig-accent-2' }),
      arrow(f.sx(2.5), f.sy(1.88), f.sx(5), f.sy(1.88), { both: true, size: 5, w: 1.2 }),
      text(f.sx(3.75), f.sy(1.88) - 6, 'lag', { size: 10.5 }),
      text(f.sx(12.5) + 6, f.sy(hare(12.5)) - 6, 'hare (prey)', { size: 11, bold: true, anchor: 'start', cls: 'fig-accent' }),
      text(f.sx(7.5), f.T + 16, 'lynx', { size: 11, bold: true, cls: 'fig-accent-2' }),
      text(f.sx(7.5), f.T + 30, '(predator)', { size: 11, bold: true, cls: 'fig-accent-2' }),
    ),
    alt: 'Illustrative population cycles over 30 years. The hare (prey) population rises and falls in a cycle about 10 years long. The lynx (predator) population follows the same 10-year cycle at lower numbers, but each lynx peak comes a few years after the hare peak, a time lag marked between the two peaks.',
    caption: 'Illustrative curves, not the trapping data: the predator peak trails the prey peak.',
    size: 'md',
  }
})()

/** ner3-intro: action potential with the lesson's voltages. */
export const actionPotentialFig: LessonFigureSpec = (() => {
  const f = frame({ L: 70, R: 450, T: 30, B: 220 }, [0, 5], [-90, 50])
  // smooth curve through the lesson's voltages (mV) vs time (ms)
  const V = spline([[0, -70], [0.9, -70], [1.3, -63], [1.5, -55], [1.63, -20], [1.8, 30], [1.98, 18], [2.4, -48], [2.75, -77], [3.0, -80], [3.6, -76], [4.3, -70.5], [5, -70]])
  return {
    svg: svg(
      500,
      270,
      axes(f, { xTicks: [0, 1, 2, 3, 4, 5], yTicks: [-80, -70, -55, 0, 30], xLabel: 'Time (ms)', yLabel: 'Membrane potential (mV)' }),
      line(f.L, f.sy(-55), f.R, f.sy(-55), { cls: 'fig-accent-2', dash: '5 4', w: 1.2 }),
      text(f.R, f.sy(-55) - 5, 'threshold ≈ −55 mV', { size: 10.5, anchor: 'end', cls: 'fig-accent-2' }),
      curve(f, V, { cls: 'fig-accent', w: 2.8, steps: 400 }),
      text(f.sx(0.4), f.sy(-70) - 8, 'resting', { size: 10.5 }),
      text(f.sx(1.45) - 6, f.sy(0) - 10, 'depolarization', { size: 10.5, anchor: 'end' }),
      text(f.sx(1.45) - 6, f.sy(0) + 4, 'Na⁺ in', { size: 10.5, anchor: 'end', cls: 'fig-accent' }),
      text(f.sx(2.45) + 8, f.sy(0) - 10, 'repolarization', { size: 10.5, anchor: 'start' }),
      text(f.sx(2.45) + 8, f.sy(0) + 4, 'K⁺ out', { size: 10.5, anchor: 'start', cls: 'fig-accent' }),
      text(f.sx(3.1), f.sy(-87), 'hyperpolarization', { size: 10.5, anchor: 'start' }),
      text(f.sx(1.75), f.sy(30) - 8, 'peak ≈ +30 mV', { size: 10.5 }),
      text(f.sx(4.5), f.sy(-70) - 8, 'pump restores', { size: 10, cls: 'fig-muted' }),
    ),
    alt: 'Membrane potential in millivolts versus time in milliseconds for one action potential. The membrane rests at minus 70 millivolts. A stimulus raises it to the threshold of about minus 55 millivolts, marked by a dashed line; then voltage-gated Na+ channels open and Na+ rushes in, so the potential shoots up to about plus 30 millivolts (depolarization). K+ then flows out and the potential falls back (repolarization), dipping below rest to about minus 80 millivolts (hyperpolarization) before returning to minus 70 as the Na+/K+ pump restores the gradients. The whole spike takes a few milliseconds.',
    caption: 'All-or-none: once threshold is reached, the spike always rises to the same peak.',
    size: 'md',
  }
})()

/** ner5-epsp-ipsp: temporal summation of EPSPs reaching threshold. */
export const summationFig: LessonFigureSpec = (() => {
  const f = frame({ L: 70, R: 460, T: 30, B: 200 }, [0, 40], [-85, 40])
  const epsp = (t: number, t0: number, a = 8) => (t < t0 ? 0 : a * ((t - t0) / 2) * Math.exp(1 - (t - t0) / 2))
  const ipsp = (t: number, t0: number) => -epsp(t, t0, 6)
  const sub = (t: number) => -70 + epsp(t, 3) + ipsp(t, 12)
  const sum = (t: number) => {
    const v = -70 + epsp(t, 22) + epsp(t, 23.5) + epsp(t, 25)
    return v
  }
  const fire = 26.6
  const ap = (t: number) => {
    if (t < fire) return sum(t)
    const u = t - fire
    if (u < 0.8) return -55 + (85 * u) / 0.8
    if (u < 2.4) return 30 - (110 * (u - 0.8)) / 1.6
    if (u < 6) return -80 + (10 * (u - 2.4)) / 3.6
    return -70
  }
  return {
    svg: svg(
      500,
      250,
      axes(f, { xTicks: ticks(0, 40, 10), yTicks: [-70, -55, 0, 30], xLabel: 'Time (ms)', yLabel: 'Potential at axon hillock (mV)' }),
      line(f.L, f.sy(-55), f.R, f.sy(-55), { cls: 'fig-accent-2', dash: '5 4', w: 1.2 }),
      text(f.R, f.sy(-55) - 5, 'threshold', { size: 10.5, anchor: 'end', cls: 'fig-accent-2' }),
      curve(f, (t) => (t < 20 ? sub(t) : ap(t)), { cls: 'fig-accent', w: 2.6, steps: 500 }),
      text(f.sx(5), f.sy(-40), 'one EPSP:', { size: 10.5 }),
      text(f.sx(5), f.sy(-40) + 12, 'too small', { size: 10.5 }),
      text(f.sx(14.5), f.sy(-64), 'IPSP', { size: 10.5 }),
      text(f.sx(25), f.sy(-15), 'three EPSPs in', { size: 10.5, anchor: 'end' }),
      text(f.sx(25), f.sy(-15) + 13, 'quick succession add', { size: 10.5, anchor: 'end' }),
      text(f.sx(25), f.sy(-15) + 26, 'up and reach threshold', { size: 10.5, anchor: 'end' }),
      text(f.sx(28.3), f.sy(25), 'action potential', { size: 10.5, anchor: 'start' }),
    ),
    alt: 'Membrane potential at the axon hillock versus time. Starting at minus 70 millivolts, a single EPSP makes a small bump that stays below the threshold of minus 55 millivolts, and an IPSP makes a small dip below rest. Later, three EPSPs arrive in quick succession from the same synapse; they add together (temporal summation), the potential crosses threshold, and an action potential fires up to about plus 30 millivolts.',
    caption: 'Illustrative trace: graded potentials add; only the sum at the hillock decides whether the neuron fires.',
    size: 'md',
  }
})()

// ── Immunity ─────────────────────────────────────────────────────────

/** imm5-responses: primary vs secondary antibody response (log scale). */
export const immuneResponseFig: LessonFigureSpec = (() => {
  const f = frame({ L: 70, R: 460, T: 30, B: 200 }, [0, 70], [0, 3])
  // log10 antibody level: primary peaks ~day 14 at 1 (10×), secondary peaks ~day 40 at 2.6
  const bump = (t: number, t0: number, lag: number, peak: number, rise: number, fall: number) => {
    const u = t - t0
    if (u < lag) return 0
    const tp = lag + rise
    if (u < tp) return peak * ((u - lag) / rise) ** 2 * (3 - 2 * ((u - lag) / rise))
    return peak * Math.exp(-(u - tp) / fall)
  }
  const level = (t: number) => Math.max(bump(t, 0, 5, 1, 9, 12), 0) + bump(t, 35, 1.5, 2.4, 4.5, 30)
  return {
    svg: svg(
      500,
      250,
      axes(f, { xTicks: ticks(0, 70, 10), yTicks: [0, 1, 2, 3], yFmt: (v) => ['1', '10', '100', '1,000'][v], xLabel: 'Days', yLabel: 'Antibody level (log scale)' }),
      curve(f, level, { cls: 'fig-accent', w: 2.6, steps: 400 }),
      arrow(f.sx(0), f.sy(2.95), f.sx(0), f.sy(2.5), { cls: 'fig-accent-2', size: 6 }),
      text(f.sx(0) + 6, f.sy(2.85), '1st exposure', { size: 10.5, anchor: 'start', cls: 'fig-accent-2' }),
      arrow(f.sx(35), f.sy(2.95), f.sx(35), f.sy(2.6), { cls: 'fig-accent-2', size: 6 }),
      text(f.sx(35) - 6, f.sy(2.85), '2nd exposure', { size: 10.5, anchor: 'end', cls: 'fig-accent-2' }),
      text(f.sx(14), f.sy(1) - 10, 'primary: peak in 10–17 days', { size: 11, bold: true }),
      text(f.sx(46), f.sy(2.75), 'secondary: peak in 2–7 days,', { size: 11, bold: true, anchor: 'start' }),
      text(f.sx(46), f.sy(2.75) + 14, '10–100 × higher, lasts longer', { size: 11, bold: true, anchor: 'start' }),
    ),
    alt: 'Antibody level on a log scale versus days. After the first exposure on day 0 there is a lag, then a modest primary response that peaks around day 14 and declines. After a second exposure to the same antigen on day 35, antibody levels rise within a few days to a peak more than 100 times higher than the primary peak and stay high longer.',
    caption: 'Illustrative curve: memory cells make the second response faster and much larger.',
    size: 'md',
  }
})()

// ── Ecology ──────────────────────────────────────────────────────────

/** pcp2-curves: exponential vs logistic growth (same r and N₀). */
export const growthCurvesFig: LessonFigureSpec = (() => {
  const r = 0.5
  const N0 = 10
  const K = 500
  const f = frame({ L: 70, R: 450, T: 30, B: 210 }, [0, 20], [0, 700])
  const expo = (t: number) => N0 * Math.exp(r * t)
  const logi = (t: number) => K / (1 + ((K - N0) / N0) * Math.exp(-r * t))
  const tHalf = Math.log((K - N0) / N0) / r
  return {
    svg: svg(
      490,
      260,
      axes(f, { xTicks: ticks(0, 20, 5), yTicks: ticks(0, 700, 100), xLabel: 'Time', yLabel: 'Population size N' }),
      line(f.L, f.sy(K), f.R, f.sy(K), { cls: 'fig-muted', dash: '6 4', w: 1.4 }),
      text(f.R, f.sy(K) - 6, 'carrying capacity K = 500', { size: 10.5, anchor: 'end', cls: 'fig-muted' }),
      curve(f, expo, { cls: 'fig-accent-2', w: 2.4, b: Math.log(700 / N0) / r }),
      curve(f, logi, { cls: 'fig-accent', w: 2.6 }),
      hGuide(f, tHalf, K / 2),
      dot(f.sx(tHalf), f.sy(K / 2), 4, 'fig-accent'),
      text(f.sx(tHalf) + 8, f.sy(K / 2) + 14, 'N = K/2: fastest growth', { size: 10.5, anchor: 'start', cls: 'fig-accent' }),
      text(f.L + 4, f.sy(K / 2) - 4, 'K/2', { size: 10, anchor: 'start', cls: 'fig-muted' }),
      text(f.sx(7.9) - 6, f.sy(650), 'exponential (J)', { size: 11, bold: true, anchor: 'end', cls: 'fig-accent-2' }),
      text(f.sx(15), f.sy(K) + 18, 'logistic (S)', { size: 11, bold: true, cls: 'fig-accent' }),
    ),
    alt: 'Population size versus time for the same starting size and growth rate. The exponential curve is J-shaped and keeps getting steeper without limit. The logistic curve is S-shaped: it starts like the exponential curve, grows fastest when N is half the carrying capacity (K/2 = 250), then slows and levels off at the carrying capacity K = 500, shown as a dashed line.',
    caption: 'Same r: exponential growth is unbounded; logistic growth slows as N approaches K.',
    size: 'md',
  }
})()

/** pcp3-continuum: the lesson's cohort on a log scale, plus the three idealized types. */
export const survivorshipFig: LessonFigureSpec = (() => {
  const fa = frame({ L: 60, R: 220, T: 40, B: 190 }, [0, 4], [1, 3])
  const data: [number, number][] = [[0, 1000], [1, 100], [2, 60], [3, 40], [4, 25]]
  const P: Pt[] = data.map(([a, n]) => [fa.sx(a), fa.sy(Math.log10(n))])
  const fb = frame({ L: 300, R: 470, T: 40, B: 190 }, [0, 100], [0, 3])
  const t1 = (x: number) => 3 - 3 * (x / 100) ** 6 * 1.0
  const t2 = (x: number) => 3 - 3 * (x / 100)
  const t3 = (x: number) => Math.max(0, 3 - 2.2 * (1 - Math.exp(-x / 6)) - 0.8 * (x / 100))
  const logFmt = (v: number) => ['1', '10', '100', '1,000'][v]
  return {
    svg: svg(
      500,
      240,
      text(140, 20, 'The lesson’s cohort', { size: 12, bold: true }),
      axes(fa, { xTicks: [0, 1, 2, 3, 4], yTicks: [1, 2, 3], yFmt: logFmt, xLabel: 'Age (years)', yLabel: 'Number alive (log)' }),
      g('fig-accent', polyline(P, { w: 2.4 }), ...P.map(([x, y]) => dot(x, y, 3.5))),
      text(fa.sx(0) + 10, fa.sy(Math.log10(1000)) + 4, '1,000', { size: 10, anchor: 'start' }),
      text(fa.sx(1) + 4, fa.sy(2) - 6, '100', { size: 10, anchor: 'start' }),
      text(fa.sx(4), fa.sy(Math.log10(25)) - 8, '25', { size: 10 }),
      text(385, 20, 'Three idealized types', { size: 12, bold: true }),
      axes(fb, { xTicks: [0, 50, 100], yTicks: [0, 1, 2, 3], yFmt: logFmt, xLabel: '% of maximum life span', yLabel: 'Survivors (log)' }),
      curve(fb, t1, { w: 2.4 }),
      curve(fb, t2, { cls: 'fig-accent', w: 2.4, dash: '6 4' }),
      curve(fb, t3, { cls: 'fig-accent-2', w: 2.4 }),
      text(fb.sx(55), fb.sy(2.98) - 4, 'I', { size: 12, bold: true }),
      text(fb.sx(52), fb.sy(1.45) - 6, 'II', { size: 12, bold: true, cls: 'fig-accent' }),
      text(fb.sx(25), fb.sy(1.1), 'III', { size: 12, bold: true, cls: 'fig-accent-2' }),
    ),
    alt: 'Left: the lesson’s cohort data on a logarithmic y-axis: 1,000 alive at age 0, 100 at age 1, 60 at age 2, 40 at age 3 and 25 at age 4. The line drops steeply in the first year and then flattens, so most deaths happen early. Right: three idealized survivorship curves on a log scale versus percent of maximum life span. Type I stays high and drops late in life; type II is a straight diagonal line, a constant percentage dying per interval; type III drops steeply at the start and then levels off.',
    caption: 'On a log axis, a straight line (type II) means a constant percentage dies each interval. The cohort on the left is type III.',
    size: 'lg',
  }
})()

/** p3-s2-efficiency: the caterpillar's 200 J budget. */
export const caterpillarBudgetFig: LessonFigureSpec = (() => {
  const x0 = 40
  const scale = 2
  const parts: [string, number, string][] = [
    ['feces', 100, ''],
    ['respiration (heat)', 67, 'fig-muted'],
    ['growth', 33, 'fig-accent'],
  ]
  let x = x0
  let s = ''
  parts.forEach(([name, j, cls], i) => {
    const w = j * scale
    s += g(cls || '', rect(x, 60, w, 40, { fill: 'soft', opacity: i === 2 ? 0.5 : 0.25, w: 1.4 }))
    s += text(x + w / 2, 85, `${j} J`, { size: 12, bold: true })
    s += text(x + w / 2, 120, name, { size: 10.5 })
    x += w
  })
  return {
    svg: svg(
      480,
      170,
      text(240, 30, 'Leaf energy eaten by one caterpillar: 200 J', { size: 12, bold: true }),
      s,
      arrow(x0 + 167 * scale + 33, 128, x0 + 167 * scale + 33, 146, { cls: 'fig-accent', size: 6 }),
      text(x0 + 167 * scale + 33, 162, 'available to a bird (about 1/6)', { size: 10.5, cls: 'fig-accent' }),
    ),
    alt: 'A bar 200 joules long, split into three parts: 100 J lost in feces, 67 J used in cellular respiration and lost as heat, and 33 J stored as growth. Only the 33 J of new tissue, about one sixth of what was eaten, is available to a bird that eats the caterpillar.',
    caption: 'All 200 J are accounted for; only the growth passes up the food chain.',
    size: 'md',
  }
})()

/** p3-s6-pyramids: energy pyramid with the lesson's meadow numbers. */
export const energyPyramidFig: LessonFigureSpec = (() => {
  const levels: [string, string][] = [
    ['Tertiary consumers', '20'],
    ['Secondary consumers', '200'],
    ['Primary consumers', '2,000'],
    ['Producers', '20,000'],
  ]
  const cx = 200
  let s = ''
  levels.forEach(([name, kcal], i) => {
    const w = 70 + i * 70
    const y = 40 + i * 42
    s += g(i === 3 ? 'fig-accent' : i === 0 ? 'fig-accent-2' : '', rect(cx - w / 2, y, w, 36, { fill: 'soft', opacity: 0.15 + i * 0.08, w: 1.4 }))
    s += text(cx, y + 23, kcal, { size: 12, bold: true })
    s += text(cx + 180, y + 15, name, { size: 11, anchor: 'start' })
    s += text(cx + 180, y + 29, `${kcal} kcal/m²/yr`, { size: 10.5, anchor: 'start', cls: 'fig-muted' })
    if (i < 3) s += text(cx - w / 2 - 42, y + 42, '× 0.10 ↑', { size: 10.5, anchor: 'end', cls: 'fig-accent-2' })
  })
  return {
    svg: svg(510, 220, s, text(cx, 22, 'Energy pyramid (meadow example)', { size: 12, bold: true })),
    alt: 'An energy pyramid with four stacked bars, widest at the bottom. Producers store 20,000 kilocalories per square meter per year; primary consumers 2,000; secondary consumers 200; tertiary consumers 20. Each step up keeps about 10 percent of the energy of the level below.',
    caption: 'About 10% passes to each level up (bar widths not to scale). An energy pyramid is never inverted.',
    size: 'md',
  }
})()

/** p5-s2-nitrogen: nitrogen cycle as boxes and arrows. */
export const nitrogenCycleFig: LessonFigureSpec = {
  svg: svg(
    540,
    300,
    box(270, 36, 180, 40, ['N₂ in the atmosphere'], { size: 12, bold: true }),
    box(90, 150, 110, 40, ['NH₄⁺ (ammonium)'], { size: 11, bold: true }),
    box(270, 150, 90, 40, ['NO₂⁻'], { size: 12, bold: true }),
    box(450, 150, 110, 40, ['NO₃⁻ (nitrate)'], { size: 11, bold: true }),
    box(270, 262, 200, 44, ['organic N in plants', 'and animals (amino acids, DNA)'], { size: 10.5, bold: true, cls: 'fig-accent' }),
    // fixation
    arrow(190, 46, 92, 128, { cls: 'fig-accent' }),
    text(126, 74, 'nitrogen fixation', { size: 10.5, anchor: 'end', cls: 'fig-accent' }),
    text(126, 88, '(bacteria, e.g. Rhizobium)', { size: 10, anchor: 'end', cls: 'fig-muted' }),
    // nitrification
    arrow(145, 150, 223, 150),
    arrow(315, 150, 393, 150),
    text(270, 122, 'nitrification (nitrifying bacteria)', { size: 10.5 }),
    // denitrification
    arrow(450, 128, 352, 46, { cls: 'fig-accent-2' }),
    text(416, 74, 'denitrification', { size: 10.5, anchor: 'start', cls: 'fig-accent-2' }),
    text(416, 88, '(low-oxygen soils)', { size: 10, anchor: 'start', cls: 'fig-muted' }),
    // assimilation
    arrow(450, 172, 340, 240, { cls: 'fig-accent' }),
    arrow(120, 172, 200, 240, { cls: 'fig-accent' }),
    text(470, 212, 'assimilation', { size: 10.5, anchor: 'end', cls: 'fig-accent' }),
    // ammonification
    arrow(170, 268, 60, 172),
    text(40, 230, 'ammonification', { size: 10.5, anchor: 'start' }),
    text(40, 244, '(decomposers)', { size: 10, anchor: 'start', cls: 'fig-muted' }),
    text(176, 200, 'assimilation', { size: 10.5, anchor: 'start', cls: 'fig-accent' }),
  ),
  alt: 'The nitrogen cycle as boxes and arrows. Nitrogen fixation by bacteria such as Rhizobium turns N2 from the atmosphere into ammonium, NH4+. Nitrifying bacteria turn ammonium into nitrite, NO2-, then nitrate, NO3- (nitrification). Plants take up ammonium and nitrate and build organic nitrogen such as amino acids and DNA (assimilation), which passes to animals. Decomposers return organic nitrogen in dead matter and wastes to ammonium (ammonification). Denitrifying bacteria in low-oxygen soils turn nitrate back into N2 gas (denitrification).',
  caption: 'Only denitrification returns nitrogen to the air.',
  size: 'lg',
}

// ── Biotechnology ────────────────────────────────────────────────────

/** p2-s3-reading: the lesson's ladder (distances in mm) and the 23 mm unknown. */
export const gelLadderFig: LessonFigureSpec = (() => {
  const ladder: [number, string][] = [[8, '10,000'], [15, '5,000'], [21, '3,000'], [26, '2,000'], [34, '1,000'], [42, '500']]
  const y = (mm: number) => 40 + mm * 4.2
  const band = (x: number, mm: number, cls = 'fig-accent') => g(cls, rect(x - 22, y(mm) - 3, 44, 6, { rx: 2, fill: 'solid', noStroke: true }))
  return {
    svg: svg(
      500,
      250,
      rect(140, 28, 200, 200, { rx: 6, fill: 'soft', opacity: 0.08, w: 1.2 }),
      rect(168, 32, 44, 6, { w: 1.2 }),
      rect(268, 32, 44, 6, { w: 1.2 }),
      text(190, 22, 'ladder', { size: 11, bold: true }),
      text(290, 22, 'unknown', { size: 11, bold: true }),
      ...ladder.map(([mm]) => band(190, mm)),
      ...ladder.map(([mm, bp]) => text(132, y(mm) + 4, `${bp} bp`, { size: 10.5, anchor: 'end' })),
      band(290, 23, 'fig-accent-2'),
      text(366, y(23) + 4, '23 mm: about 2,600 bp', { size: 10.5, anchor: 'start', cls: 'fig-accent-2' }),
      line(212, y(21), 268, y(21), { cls: 'fig-muted', dash: '3 3', w: 1 }),
      line(212, y(26), 268, y(26), { cls: 'fig-muted', dash: '3 3', w: 1 }),
      text(366, 50, '− (wells)', { size: 10.5, anchor: 'start' }),
      text(366, 222, '+', { size: 12, anchor: 'start', bold: true }),
      arrow(356, 64, 356, 210, { cls: 'fig-muted', w: 1.2 }),
      text(366, 186, 'DNA moves', { size: 10, anchor: 'start', cls: 'fig-muted' }),
      text(366, 199, 'toward +', { size: 10, anchor: 'start', cls: 'fig-muted' }),
    ),
    alt: 'A gel with two lanes and the wells at the top (negative end). The ladder lane has bands at 8, 15, 21, 26, 34 and 42 millimeters from the well, labelled 10,000, 5,000, 3,000, 2,000, 1,000 and 500 base pairs. The unknown lane has one band at 23 millimeters, between the 3,000 and 2,000 base-pair ladder bands and a little closer to 3,000, so it is about 2,600 base pairs. DNA moves toward the positive end, and shorter fragments travel farther.',
    caption: 'Band positions are drawn to the distances in the table. Shorter fragments move farther.',
    size: 'md',
  }
})()

/** p3-s4-math: ideal doubling on a log axis vs a real reaction that plateaus. */
export const pcrDoublingFig: LessonFigureSpec = (() => {
  const f = frame({ L: 70, R: 450, T: 30, B: 200 }, [0, 40], [0, 12])
  const ideal = (n: number) => n * Math.log10(2)
  const plateau = 10.3
  const real = (n: number) => {
    const N = 2 ** n
    const cap = 10 ** plateau
    return Math.log10(N / (1 + N / cap))
  }
  return {
    svg: svg(
      490,
      250,
      axes(f, { xTicks: ticks(0, 40, 10), yTicks: [0, 3, 6, 9, 12], yFmt: (v) => (v === 0 ? '1' : `10${['', '', '', '³', '', '', '⁶', '', '', '⁹', '', '', '¹²'][v]}`), xLabel: 'PCR cycle', yLabel: 'Copies (log scale)' }),
      curve(f, ideal, { cls: 'fig-accent-2', w: 2, dash: '6 4' }),
      curve(f, real, { cls: 'fig-accent', w: 2.6 }),
      dot(f.sx(30), f.sy(ideal(30)), 4, 'fig-accent-2'),
      text(f.sx(30) - 8, f.sy(ideal(30)) - 6, '2³⁰ ≈ 1.07 × 10⁹', { size: 10.5, anchor: 'end', cls: 'fig-accent-2' }),
      text(f.sx(40), f.sy(4), 'dashed: ideal N = 2ⁿ,', { size: 10.5, anchor: 'end', cls: 'fig-accent-2' }),
      text(f.sx(40), f.sy(4) + 14, 'a straight line on a log axis', { size: 10.5, anchor: 'end', cls: 'fig-accent-2' }),
      text(f.sx(40), f.sy(plateau) + 18, 'real: plateau', { size: 10.5, anchor: 'end', cls: 'fig-accent' }),
    ),
    alt: 'Number of copies on a log scale versus PCR cycle, starting from one molecule. The ideal doubling line N = 2 to the n is straight on the log axis and reaches about 1.07 times 10 to the 9th copies at cycle 30. A real reaction follows the ideal line at first, then bends over and levels off at a plateau as primers and nucleotides run out.',
    caption: 'Doubling is exponential only while ingredients last; the plateau height here is illustrative.',
    size: 'md',
  }
})()

// ── Water and origins ────────────────────────────────────────────────

/** A water molecule: O at (x, y), two H at 104.5° apart, rotated by deg. */
function water(x: number, y: number, deg: number, labels = true) {
  const half = (104.5 / 2) * (Math.PI / 180)
  const a = (deg * Math.PI) / 180
  const L = 26
  const h1: Pt = [x + L * Math.sin(a - half), y + L * Math.cos(a - half)]
  const h2: Pt = [x + L * Math.sin(a + half), y + L * Math.cos(a + half)]
  let s = line(x, y, h1[0], h1[1], { w: 3 }) + line(x, y, h2[0], h2[1], { w: 3 })
  s += g('fig-accent-2', circle(x, y, 14, { fill: 'solid', noStroke: true }))
  s += text(x, y + 4, 'O', { size: 11, bold: true, cls: 'fig-bg' as never })
  s += g('fig-accent', circle(h1[0], h1[1], 9, { fill: 'solid', noStroke: true }), circle(h2[0], h2[1], 9, { fill: 'solid', noStroke: true }))
  if (labels) {
    s += text(x - 22 * Math.sin(a), y - 22 * Math.cos(a) + 4, 'δ−', { size: 11, bold: true, cls: 'fig-accent-2' })
    s += text(h1[0] + 14 * Math.sin(a - half), h1[1] + 14 * Math.cos(a - half) + 4, 'δ+', { size: 11, bold: true, cls: 'fig-accent' })
    s += text(h2[0] + 14 * Math.sin(a + half), h2[1] + 14 * Math.cos(a + half) + 4, 'δ+', { size: 11, bold: true, cls: 'fig-accent' })
  }
  return { svg: s, h1, h2 }
}

/** wate1-polarity: polar water molecules joined by hydrogen bonds. */
export const waterHBondFig: LessonFigureSpec = (() => {
  const A = water(120, 80, 0)
  const B = water(250, 170, 150)
  const C = water(360, 70, -60)
  const hb = (p: Pt, q: Pt) => line(p[0], p[1], q[0], q[1], { dash: '3 4', w: 1.8 })
  return {
    svg: svg(
      480,
      240,
      A.svg,
      B.svg,
      C.svg,
      hb(A.h2, [250 - 12, 170 - 8]),
      hb(B.h1, [360 - 10, 70 + 10]),
      text(182, 110, 'hydrogen bond', { size: 10.5, anchor: 'start' }),
      text(330, 136, 'hydrogen bond', { size: 10.5, anchor: 'start' }),
      text(120, 158, 'covalent bonds', { size: 10.5 }),
      text(120, 172, '(within a molecule)', { size: 10, cls: 'fig-muted' }),
      text(40, 26, 'bent shape, about 104.5°', { size: 10.5, anchor: 'start', cls: 'fig-muted' }),
    ),
    alt: 'Three bent water molecules. In each, a large oxygen atom with a partial negative charge (delta minus) is covalently bonded to two smaller hydrogen atoms with partial positive charges (delta plus), about 104.5 degrees apart. Dashed lines show hydrogen bonds: a hydrogen of one molecule is attracted to the oxygen of a neighboring molecule.',
    caption: 'Solid lines: covalent bonds. Dashed lines: hydrogen bonds between molecules.',
    size: 'md',
  }
})()

/** p5-s4-endosymbiosis: the three-step model. */
export const endosymbiosisFig: LessonFigureSpec = (() => {
  const host = (cx: number) => ellipse(cx, 110, 62, 56, { w: 1.8 }) + circle(cx - 18, 100, 16, { w: 1.4, dash: '3 3' })
  const mito = (x: number, y: number) => g('fig-accent', ellipse(x, y, 13, 7, { w: 1.4 }), ellipse(x, y, 9, 4, { w: 1 }))
  const chl = (x: number, y: number) => g('fig-accent', ellipse(x, y, 13, 8, { w: 1.4, fill: 'soft', opacity: 0.45 }), ellipse(x, y, 9, 5, { w: 1 }))
  return {
    svg: svg(
      540,
      220,
      host(80),
      g('fig-accent-2', ellipse(160, 60, 14, 8, { w: 1.6 })),
      curvedArrowSafe([146, 66], [128, 80], [104, 104]),
      text(80, 22, '1  Host takes in an', { size: 11, bold: true }),
      text(80, 36, 'aerobic bacterium', { size: 11, bold: true }),
      arrow(150, 110, 192, 110),
      host(260),
      mito(276, 122),
      mito(250, 140),
      text(260, 22, '2  Genes move to the', { size: 11, bold: true }),
      text(260, 36, 'nucleus: mitochondrion', { size: 11, bold: true }),
      arrow(330, 110, 372, 110),
      host(440),
      mito(456, 128),
      mito(420, 140),
      chl(470, 100),
      g('fig-accent', ellipse(512, 52, 14, 8, { w: 1.6, fill: 'soft', opacity: 0.45 })),
      text(440, 22, '3  A cell with mitochondria', { size: 11, bold: true }),
      text(440, 36, 'takes in a cyanobacterium', { size: 11, bold: true }),
      text(80, 190, 'free-living', { size: 10.5, cls: 'fig-accent-2' }),
      text(80, 204, 'bacterium engulfed', { size: 10.5, cls: 'fig-accent-2' }),
      text(260, 196, 'double membrane, own DNA', { size: 10.5 }),
      text(440, 196, 'chloroplast (plants, algae)', { size: 10.5 }),
    ),
    alt: 'Three steps of the endosymbiont model. 1: an ancestral host cell with a nucleus takes in an aerobic bacterium, which is not digested. 2: over a long time most of the bacterium’s genes move to the host nucleus and it becomes a mitochondrion, still with a double membrane and its own DNA. 3: later, a cell that already has mitochondria takes in a photosynthetic cyanobacterium, which becomes the chloroplast found in plants and algae.',
    caption: 'Mitochondria came first; chloroplasts were added later in one lineage.',
    size: 'lg',
  }
})()

/** Curved arrow helper local to this module (quadratic Bézier). */
function curvedArrowSafe(P: Pt, C: Pt, Q: Pt) {
  return path(`M ${r1(P[0])} ${r1(P[1])} Q ${r1(C[0])} ${r1(C[1])} ${r1(Q[0])} ${r1(Q[1])}`, { w: 1.6 }) + arrow(C[0] + (Q[0] - C[0]) * 0.7, C[1] + (Q[1] - C[1]) * 0.7, Q[0], Q[1])
}
