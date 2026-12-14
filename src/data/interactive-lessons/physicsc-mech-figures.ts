/**
 * Hand-drawn SVG figures for the AP Physics C: Mechanics text lessons.
 *
 * Every figure is generated from geometry (src/data/lesson-figures/physics-draw.ts),
 * so angles, ratios and arrow lengths follow the numbers in the lesson. Colours come
 * from the theme classes (currentColor, fig-accent, fig-accent-2, fig-muted), never
 * hard-coded, and every figure carries alt text that states the physics.
 */
import type { LessonFigureSpec } from '@/lib/lesson-figure'
import {
  type Pt,
  angleArc,
  arrow,
  block,
  circle,
  dot,
  ellipse,
  fbd,
  ground,
  incline,
  line,
  lines,
  param,
  path,
  plot,
  polygon,
  polyline,
  rect,
  rightAngle,
  svg,
  text,
  tipOf,
  vec,
} from '@/data/lesson-figures/physics-draw'

const divider = (x: number, h: number) => line(x, 12, x, h - 12, { w: 1, dash: '3 4', cls: 'fig-muted' })
const deg = (a: number) => (a * Math.PI) / 180

// ── 2D kinematics ───────────────────────────────────────────────────────

/** River crossing: aim straight across vs aim upstream (current to the right). */
export const riverCrossingFig: LessonFigureSpec = (() => {
  const bank = (x0: number) =>
    rect(x0, 40, 180, 150, { fill: 'tint', opacity: 0.1, noStroke: true, cls: 'fig-accent' }) +
    line(x0, 40, x0 + 180, 40, { w: 1.8 }) +
    line(x0, 190, x0 + 180, 190, { w: 1.8 }) +
    vec([x0 + 130, 176], 0, 30, { cls: 'fig-muted', w: 1.4, head: 6 }) +
    text(x0 + 126, 172, 'current', { size: 10, cls: 'fig-muted', anchor: 'end' })
  const vb = 80
  const vc = 40
  // Panel 1: aim straight across.
  const A: Pt = [50, 190]
  const p1 =
    text(100, 24, 'Shortest time', { size: 12, bold: true }) +
    bank(10) +
    vec(A, 90, vb, { label: 'v_B', cls: 'fig-accent', w: 2.2, lx: A[0] - 14, ly: A[1] - 40 }) +
    vec(tipOf(A, 90, vb), 0, vc, { label: 'v_C', cls: 'fig-accent-2', w: 2.2, lx: A[0] + 20, ly: A[1] - vb - 8 }) +
    line(...A, A[0] + vc * (150 / vb), 40, { w: 1.4, dash: '5 4' }) +
    vec(A, (Math.atan2(vb, vc) * 180) / Math.PI, Math.hypot(vb, vc), { w: 2.4 }) +
    text(A[0] + vc * (150 / vb) + 6, 56, 'lands downstream', { size: 10, anchor: 'start' })
  // Panel 2: aim upstream so the resultant is straight across.
  const B: Pt = [310, 190]
  const th = Math.asin(vc / vb) // from the straight-across direction
  const p2 =
    text(310, 24, 'No drift', { size: 12, bold: true }) +
    bank(220) +
    vec(B, 90 + (th * 180) / Math.PI, vb, { label: 'v_B', cls: 'fig-accent', w: 2.2, lx: B[0] - 42, ly: B[1] - 46 }) +
    vec(tipOf(B, 90 + (th * 180) / Math.PI, vb), 0, vc, { label: 'v_C', cls: 'fig-accent-2', w: 2.2, lx: B[0] - 22, ly: B[1] - vb * Math.cos(th) - 12 }) +
    vec(B, 90, vb * Math.cos(th), { w: 2.4 }) +
    line(B[0], B[1] - vb * Math.cos(th), B[0], 40, { w: 1.4, dash: '5 4' }) +
    angleArc(B[0], B[1], 30, 90, 90 + (th * 180) / Math.PI, 'θ', { lr: 40 })
  return {
    svg: svg(420, 205, p1, p2),
    alt: 'Two river crossings with the current flowing to the right. Left, shortest time: the boat points straight across with velocity v B; adding the current v C tilts the resultant downstream, so the boat lands downstream. Right, no drift: the boat points upstream at angle theta so that the upstream part of v B cancels the current; the resultant points straight across but is shorter than v B, so the trip takes longer.',
    caption: 'Aim across for the shortest time; aim upstream at $\\sin\\theta = v_C/v_B$ for no drift (possible only if $v_B > v_C$).',
    size: 'md',
  }
})()

/** Range: complementary angles give the same range; 45° gives the most. */
export const complementaryRangeFig: LessonFigureSpec = (() => {
  const k = 300 // px per (v0²/g)
  const O: Pt = [30, 190]
  const traj = (a: number, cls: 'fig-accent' | 'fig-accent-2' | '') => {
    const R = Math.sin(2 * deg(a))
    const pts = param((t) => {
      const x = t * R
      const y = x * Math.tan(deg(a)) - (x * x) / (2 * Math.cos(deg(a)) ** 2)
      return [O[0] + x * k, O[1] - y * k] as Pt
    }, 0, 1, 80)
    return polyline(pts, { w: 2.2, cls })
  }
  const R30 = Math.sin(deg(60))
  const s =
    ground(10, 370, O[1]) +
    traj(30, 'fig-accent') +
    traj(60, 'fig-accent-2') +
    traj(45, '') +
    text(O[0] + 0.45 * k, O[1] - 0.12 * k - 10, '30°', { size: 11, cls: 'fig-accent' }) +
    text(O[0] + 0.433 * k, O[1] - 0.375 * k - 8, '60°', { size: 11, cls: 'fig-accent-2' }) +
    text(O[0] + 0.5 * k, O[1] - 0.25 * k - 8, '45°', { size: 11 }) +
    dot(O[0] + R30 * k, O[1], 4) +
    text(O[0] + R30 * k, O[1] + 18, 'same R', { size: 11 }) +
    dot(O[0] + k, O[1], 4) +
    text(O[0] + k + 6, O[1] + 18, 'R_{max}', { size: 11, anchor: 'start' })
  return {
    svg: svg(380, 215, s),
    alt: 'Three projectile paths launched from the same point with the same speed, drawn to scale. The 30 degree and 60 degree paths land at the same point; the 60 degree path rises much higher and stays in the air longer. The 45 degree path lands farthest, at the maximum range v0 squared over g.',
    caption: '$R = v_0^2\\sin 2\\theta/g$: $30°$ and $60°$ tie, and $45°$ goes farthest.',
    size: 'md',
  }
})()

// ── Friction and inclines ───────────────────────────────────────────────

const ROUGH = 25
/** One rough-incline panel: block moving down or up the slope. */
function roughPanel(x0: number, moving: 'down' | 'up'): string {
  const inc = incline(x0 + 10, 190, 170, ROUGH, { arcR: 32 })
  const C = inc.blockAt(95, 30)
  const up = inc.upDeg
  const k = 1.1
  const mg = 70 * k
  const N = mg * Math.cos(deg(ROUGH))
  const f = 0.3 * N
  const fDir = moving === 'down' ? up : up + 180
  const vDir = moving === 'down' ? up + 180 : up
  return (
    text(x0 + 95, 22, moving === 'down' ? 'Sliding down' : 'Sliding up', { size: 12, bold: true }) +
    inc.svg +
    block(...C, 34, 30, ROUGH) +
    vec(C, 270, mg, { label: 'mg', w: 2.2, lx: C[0] + 12, ly: C[1] + mg + 6 }) +
    vec(C, up + 90, N, { label: 'N', w: 2.2, lx: C[0] - 30, ly: C[1] - 58 }) +
    vec(tipOf(C, up + 270, 15), fDir, f + 14, { cls: 'fig-accent-2', w: 2.4 }) +
    text(...(tipOf(tipOf(C, fDir, f + 10), up + 270, 26) as Pt), 'f_k', { size: 13, italic: true, cls: 'fig-accent-2' }) +
    vec(tipOf(C, up + 90, 44), vDir, 30, { label: 'v', cls: 'fig-accent', w: 1.6, dash: '4 3', lx: tipOf(tipOf(C, up + 90, 44), vDir, 44)[0], ly: tipOf(tipOf(C, up + 90, 44), vDir, 44)[1] - 4 })
  )
}

export const roughInclineFig: LessonFigureSpec = {
  svg: svg(420, 235, roughPanel(0, 'down'), divider(210, 235), roughPanel(215, 'up')),
  alt: 'Two blocks on the same rough incline. In both, the weight mg points straight down and the normal force N points perpendicular to the slope. Left, sliding down: kinetic friction f k points up the slope, opposite the motion. Right, sliding up: friction points down the slope, again opposite the motion, so it adds to the downhill part of gravity.',
  caption: 'Friction always opposes the sliding: up the slope when moving down, down the slope when moving up.',
  size: 'md',
}

/** Linear drag: free-body diagram and v(t) approaching terminal speed. */
export const terminalVelocityFig: LessonFigureSpec = (() => {
  const g = plot({ x: 150, y: 30, w: 230, h: 140, xr: [0, 5], yr: [0, 1.2], xLabel: 't', yLabel: 'v', xTicks: [1], yTicks: [1], noNumbers: true })
  const s =
    text(60, 22, 'Falling with drag', { size: 12, bold: true }) +
    fbd(60, 110, [
      { ang: 90, len: 38, label: 'bv', cls: 'fig-accent-2' },
      { ang: 270, len: 60, label: 'mg' },
    ]) +
    divider(120, 215) +
    g.svg +
    g.curve(() => 1, 0, 5, { dash: '6 4', w: 1.6, cls: 'fig-muted' }) +
    g.curve((t) => 1 - Math.exp(-t), 0, 5, { cls: 'fig-accent' }) +
    g.seg([[0, 0], [1, 1]], { dash: '4 3', w: 1.4, cls: 'fig-accent-2' }) +
    g.guide(1, 1 - Math.exp(-1)) +
    g.label(0, 1, 'v_T = mg/b', { dx: -8, dy: 4, size: 11, anchor: 'end' }) +
    g.label(1, 0, 'τ = m/b', { dy: 16, size: 11 }) +
    g.label(0, 1 - Math.exp(-1), '0.63 v_T', { dx: -8, dy: 4, size: 10, anchor: 'end', cls: 'fig-muted' }) +
    g.label(1, 0.9, 'slope g', { dx: 6, size: 10, anchor: 'start', cls: 'fig-accent-2' })
  return {
    svg: svg(420, 215, s),
    alt: 'Left: free-body diagram of an object falling with linear drag, with weight mg down and drag bv up; the drag is still smaller than the weight. Right: velocity versus time, rising from zero with initial slope g and leveling off toward the dashed terminal velocity v T = mg over b. At t = tau = m over b, the speed has reached 63 percent of v T.',
    caption: '$v(t) = v_T(1 - e^{-t/\\tau})$: the drag grows until it balances $mg$.',
    size: 'md',
  }
})()

// ── Circular motion ─────────────────────────────────────────────────────

/** Banked curve with friction: too fast vs too slow (centre of the curve to the left). */
export const bankedFrictionFig: LessonFigureSpec = (() => {
  const beta = 20
  const panel = (x0: number, fast: boolean) => {
    const inc = incline(x0 + 10, 185, 170, beta, { arcR: 34, label: 'β' })
    const C = inc.blockAt(95, 26)
    const up = inc.upDeg
    const fDir = fast ? up + 180 : up
    return (
      text(x0 + 95, 20, fast ? 'Too fast: f down the bank' : 'Too slow: f up the bank', { size: 12, bold: true }) +
      inc.svg +
      block(...C, 40, 26, beta) +
      vec(C, 270, 60, { label: 'mg', w: 2.2, lx: C[0] + 14, ly: C[1] + 62 }) +
      vec(C, up + 90, 70, { label: 'N', w: 2.2, lx: C[0] - 34, ly: C[1] - 58 }) +
      vec(tipOf(C, up + 270, 13), fDir, 36, { cls: 'fig-accent-2', w: 2.4 }) +
      text(...(tipOf(tipOf(C, fDir, 30), up + 90, fast ? -4 : 10) as Pt), 'f', { size: 13, italic: true, cls: 'fig-accent-2', anchor: fast ? 'end' : 'start' }) +
      arrow(x0 + 60, 44, x0 + 16, 44, { w: 1.3, head: 6, cls: 'fig-muted' }) +
      text(x0 + 64, 48, 'center', { size: 10, cls: 'fig-muted', anchor: 'start' })
    )
  }
  return {
    svg: svg(420, 205, panel(0, true), divider(210, 205), panel(215, false)),
    alt: 'Two cross-sections of a road banked at angle beta, with the center of the curve to the left. The normal force N is perpendicular to the road, tilted toward the center, and the weight mg points down. Left, car going faster than the design speed: it tends to slide up the bank, so friction f points down the slope, adding to the inward push. Right, car going slower than the design speed: it tends to slide down, so friction points up the slope.',
    caption: 'Friction points opposite the way the car tends to slide: down the bank above $v_{\\text{design}}$, up the bank below it.',
    size: 'md',
  }
})()

/** Bead on a rotating hoop, drawn at θ = 50°. */
export const beadHoopFig: LessonFigureSpec = (() => {
  const c: Pt = [140, 130]
  const R = 90
  const th = 50
  const bead: Pt = [c[0] + R * Math.sin(deg(th)), c[1] + R * Math.cos(deg(th))]
  const mg = 46
  const N = mg / Math.cos(deg(th))
  const nAng = 90 + th // from the bead toward the hoop centre: up and to the left
  const s =
    line(c[0], 20, c[0], 245, { w: 1.4, dash: '8 4', cls: 'fig-muted' }) +
    text(c[0] + 6, 22, 'axis', { size: 10, anchor: 'start', cls: 'fig-muted' }) +
    path(`M${c[0] - 22},${28} A22,7 0 1 0 ${c[0] + 22},${28}`, { w: 1.4, cls: 'fig-muted' }) +
    arrow(c[0] + 20, 31, c[0] + 23, 27, { head: 6, w: 1.4, cls: 'fig-muted' }) +
    text(c[0] - 30, 34, 'ω', { size: 13, anchor: 'end', italic: true }) +
    circle(...c, R, { w: 2 }) +
    dot(...c, 3) +
    line(c[0], c[1], c[0], c[1] + R, { w: 1, dash: '3 3', cls: 'fig-muted' }) +
    line(...c, ...bead, { w: 1, dash: '3 3', cls: 'fig-muted' }) +
    angleArc(c[0], c[1], 28, 270, 270 + th, 'θ', { lr: 38 }) +
    arrow(c[0], bead[1] + 36, bead[0], bead[1] + 36, { both: true, w: 1.1, head: 5, cls: 'fig-accent' }) +
    text((c[0] + bead[0]) / 2, bead[1] + 52, 'r = R sin θ', { size: 11, cls: 'fig-accent' }) +
    vec(bead, nAng, N, { label: 'N', w: 2.4, lx: tipOf(bead, nAng, N / 2)[0] + 14, ly: tipOf(bead, nAng, N / 2)[1] - 8 }) +
    vec(bead, 270, mg, { label: 'mg', w: 2.4, lx: bead[0] + 18, ly: bead[1] + mg }) +
    vec(bead, 180, N * Math.sin(deg(th)), { label: 'net = mω²r', cls: 'fig-accent-2', w: 1.8, dash: '5 3', lx: bead[0] - 52, ly: bead[1] + 18 }) +
    circle(...bead, 6, { fill: 'tint', opacity: 0.5, w: 1.6, cls: 'fig-accent' })
  return {
    svg: svg(300, 265, s),
    alt: 'A circular hoop of radius R spins about a vertical axis through its center with angular speed omega. A bead sits on the hoop at angle theta, measured from the bottom, a horizontal distance r = R sin theta from the axis. Two forces act on the bead: the normal force N along the radius toward the hoop center, and the weight mg straight down. Drawn at theta = 50 degrees with N cos theta equal to mg; the leftover horizontal part of N, toward the axis, is the net centripetal force m omega squared r.',
    caption: '$N\\cos\\theta = mg$ and $N\\sin\\theta = m\\omega^2 R\\sin\\theta$, so $\\cos\\theta = g/(\\omega^2 R)$.',
    size: 'sm',
  }
})()

/** Geometric derivation: Δv points toward the centre. */
export const deltaVFig: LessonFigureSpec = (() => {
  const c: Pt = [120, 135]
  const r = 80
  const a1 = 60
  const a2 = 100
  const P1 = tipOf(c, a1, r)
  const P2 = tipOf(c, a2, r)
  const v = 56
  const O: Pt = [370, 120]
  const V = 100
  const t1 = tipOf(O, a1 + 90, V)
  const t2 = tipOf(O, a2 + 90, V)
  const s =
    circle(...c, r, { w: 1.2, cls: 'fig-muted' }) +
    dot(...c, 3) +
    line(...c, ...P1, { w: 1, dash: '3 3', cls: 'fig-muted' }) +
    line(...c, ...P2, { w: 1, dash: '3 3', cls: 'fig-muted' }) +
    angleArc(c[0], c[1], 24, a1, a2, 'Δθ', { lr: 36, size: 11 }) +
    dot(...P1, 3.5) +
    dot(...P2, 3.5) +
    vec(P1, a1 + 90, v, { label: 'v(t)', cls: 'fig-accent', w: 2.2, lx: tipOf(P1, a1 + 90, v)[0] + 4, ly: tipOf(P1, a1 + 90, v)[1] - 8 }) +
    vec(P2, a2 + 90, v, { label: 'v(t + Δt)', cls: 'fig-accent-2', w: 2.2, lx: tipOf(P2, a2 + 90, v)[0] + 20, ly: tipOf(P2, a2 + 90, v)[1] - 10 }) +
    divider(225, 240) +
    text(320, 24, 'Tail to tail', { size: 12, bold: true }) +
    vec(O, a1 + 90, V, { cls: 'fig-accent', w: 2.2 }) +
    vec(O, a2 + 90, V, { cls: 'fig-accent-2', w: 2.2 }) +
    arrow(...t1, ...t2, { w: 2.4, head: 8 }) +
    text((t1[0] + t2[0]) / 2 - 10, (t1[1] + t2[1]) / 2 + 4, 'Δv', { size: 13, anchor: 'end' }) +
    angleArc(O[0], O[1], 34, a1 + 90, a2 + 90, 'Δθ', { lr: 48, size: 11 }) +
    text(320, 220, 'Δv points toward the center', { size: 11, cls: 'fig-muted' })
  return {
    svg: svg(420, 240, s),
    alt: 'Left: an object moving counterclockwise at constant speed around a circle. Its velocity v(t) and, a moment later, v(t + delta t) are tangent to the circle, with the radius rotated by delta theta between them. Right: the two velocity vectors drawn tail to tail. They have equal length and differ in direction by delta theta; the change delta v joining their tips points back toward the center of the circle.',
    caption: '$|\\Delta\\vec{v}| \\approx v\\,\\Delta\\theta$, and as $\\Delta t \\to 0$ it points radially inward: $a_c = v^2/r$.',
    size: 'md',
  }
})()

// ── Angular momentum and rotation ───────────────────────────────────────

/** A particle in straight-line motion has L = mvd about O. */
export const straightLineLFig: LessonFigureSpec = (() => {
  const O: Pt = [200, 170]
  const yLine = 70
  const xs = [80, 200, 320]
  const s =
    dot(...O, 4) +
    text(O[0] + 10, O[1] + 14, 'O', { size: 13, anchor: 'start' }) +
    line(20, yLine, 400, yLine, { w: 1.2, dash: '6 4', cls: 'fig-muted' }) +
    xs.map((x, i) => line(...O, x, yLine, { w: 1.4, cls: i === 1 ? '' : 'fig-accent' }) + circle(x, yLine, 7, { fill: 'tint', opacity: 0.4, w: 1.6, cls: 'fig-accent' })).join('') +
    vec([327, yLine], 0, 50, { label: 'v', cls: 'fig-accent-2', w: 2.4 }) +
    text((O[0] + xs[0]) / 2 - 12, (O[1] + yLine) / 2 - 6, 'r', { size: 13, italic: true, anchor: 'end', cls: 'fig-accent' }) +
    rightAngle(O[0], yLine, [0, 1], [1, 0], 8) +
    text(O[0] + 6, (O[1] + yLine) / 2 + 4, 'd', { size: 13, italic: true, anchor: 'start' })
  return {
    svg: svg(420, 195, s),
    alt: 'A particle moving at constant velocity v along a straight dashed line. A point O lies off the line at perpendicular distance d. The particle is shown at three positions, each joined to O by a position vector r. As the particle moves, r changes, but r sin theta always equals the same perpendicular distance d.',
    caption: '$L = mvr\\sin\\theta = mvd$: the same at every point on the line. Example: $0.5 \\times 10 \\times 3 = 15$ kg·m²/s.',
    size: 'md',
  }
})()

/** Bullet hits the end of a rod pivoted at the top. */
export const bulletRodFig: LessonFigureSpec = (() => {
  const piv: Pt = [200, 30]
  const L = 160
  const end: Pt = [piv[0], piv[1] + L]
  const s =
    ground(160, 240, piv[1], { below: false }) +
    rect(piv[0] - 5, piv[1], 10, L, { fill: 'tint', opacity: 0.15, w: 1.6 }) +
    circle(...piv, 5, { fill: 'bg', w: 2 }) +
    text(piv[0] + 10, piv[1] + 18, 'pivot', { size: 10, anchor: 'start', cls: 'fig-muted' }) +
    text(piv[0] + 12, piv[1] + L / 2, 'M, L', { size: 12, anchor: 'start', italic: true }) +
    ellipse(80, end[1] - 4, 8, 4, { fill: 'solid', noStroke: true, cls: 'fig-accent-2' }) +
    vec([92, end[1] - 4], 0, 60, { label: 'm, v', cls: 'fig-accent-2', w: 2.2, lx: 120, ly: end[1] - 14 }) +
    arrow(piv[0] - 26, piv[1], piv[0] - 26, end[1] - 4, { both: true, w: 1.2, head: 6, cls: 'fig-muted' }) +
    text(piv[0] - 32, piv[1] + L / 2 + 20, 'L', { size: 13, anchor: 'end', italic: true, cls: 'fig-muted' })
  return {
    svg: svg(320, 210, s),
    alt: 'A uniform rod of mass M and length L hangs from a pivot at its top end. A bullet of mass m moves horizontally with speed v toward the bottom end of the rod, a distance L below the pivot, where it will embed.',
    caption: 'About the pivot: $L_i = mvL$. The pivot force has no lever arm, so angular momentum is conserved even though linear momentum is not.',
    size: 'sm',
  }
})()

/** Clay ball sticks to the end of a rod on a central axle (top view). */
export const clayRodFig: LessonFigureSpec = (() => {
  const c: Pt = [200, 60]
  const half = 140
  const s =
    rect(c[0] - half, c[1] - 6, 2 * half, 12, { fill: 'tint', opacity: 0.15, w: 1.6 }) +
    circle(...c, 6, { fill: 'bg', w: 2 }) +
    dot(...c, 2) +
    text(c[0], c[1] + 28, 'axle (center)', { size: 10, cls: 'fig-muted' }) +
    text(c[0] - 60, c[1] - 14, 'M = 1.2 kg, 0.80 m', { size: 11 }) +
    circle(c[0] + half, c[1] + 70, 8, { fill: 'tint', opacity: 0.4, w: 1.6, cls: 'fig-accent-2' }) +
    vec([c[0] + half, c[1] + 60], 90, 40, { label: '6.0 m/s', cls: 'fig-accent-2', w: 2.2, lx: c[0] + half - 44, ly: c[1] + 44 }) +
    text(c[0] + half + 14, c[1] + 74, '0.10 kg', { size: 11, anchor: 'start', cls: 'fig-accent-2' }) +
    arrow(c[0], c[1] - 32, c[0] + half, c[1] - 32, { both: true, w: 1.2, head: 6, cls: 'fig-accent' }) +
    text(c[0] + half / 2, c[1] - 38, 'r = 0.40 m', { size: 11, cls: 'fig-accent' })
  return {
    svg: svg(400, 150, s),
    alt: 'Top view of a uniform rod, mass 1.2 kilograms and length 0.80 m, free to turn about an axle through its center. A 0.10 kilogram ball of clay moves at 6.0 meters per second, perpendicular to the rod, toward one end of the rod, 0.40 m from the axle, where it sticks.',
    caption: '$L_i = mvr = (0.10)(6.0)(0.40) = 0.24$ kg·m²/s about the axle.',
    size: 'md',
  }
})()

/** Physical pendulum: weight at the centre of mass, a distance d from the pivot. */
export const physicalPendulumFig: LessonFigureSpec = (() => {
  const piv: Pt = [150, 34]
  const th = 22
  const len = 190
  const d = 100
  const cm = tipOf(piv, 270 + th, d)
  const end = tipOf(piv, 270 + th, len)
  const w = 16
  const perp = th // perpendicular to the body
  const s =
    ground(110, 190, piv[1], { below: false }) +
    polygon([tipOf(piv, perp, w / 2), tipOf(end, perp, w / 2), tipOf(end, perp + 180, w / 2), tipOf(piv, perp + 180, w / 2)], { fill: 'tint', opacity: 0.15, w: 1.6 }) +
    circle(...piv, 5, { fill: 'bg', w: 2 }) +
    line(piv[0], piv[1], piv[0], piv[1] + len, { w: 1, dash: '4 3', cls: 'fig-muted' }) +
    angleArc(piv[0], piv[1], 172, 270, 270 + th, 'θ', { lr: 186 }) +
    dot(...cm, 4, 'fig-accent') +
    text(cm[0] + 12, cm[1] - 4, 'cm', { size: 11, anchor: 'start', cls: 'fig-accent' }) +
    vec(cm, 270, 66, { label: 'mg', w: 2.4, lx: cm[0] + 14, ly: cm[1] + 66 }) +
    line(...piv, ...tipOf(piv, 270 + th, d), { w: 1.4, cls: 'fig-accent' }) +
    text(...(tipOf(tipOf(piv, 270 + th, d / 2), th, 16) as Pt), 'd', { size: 13, italic: true, anchor: 'start', cls: 'fig-accent' }) +
    line(piv[0], cm[1], cm[0], cm[1], { w: 1.6, cls: 'fig-accent-2' }) +
    text(piv[0] - 6, cm[1] + 4, 'd sin θ', { size: 11, anchor: 'end', cls: 'fig-accent-2' })
  return {
    svg: svg(300, 245, s),
    alt: 'A rigid body swings about a pivot at its top. The center of mass is a distance d from the pivot, and the body is displaced by angle theta from the vertical. The weight mg acts at the center of mass; its lever arm about the pivot is the horizontal distance d sin theta.',
    caption: 'Restoring torque $\\tau = -mgd\\sin\\theta \\approx -mgd\\,\\theta$, so $T = 2\\pi\\sqrt{I/(mgd)}$.',
    size: 'sm',
  }
})()

// ── Energy diagrams ─────────────────────────────────────────────────────

/** U(x) with stable, unstable and neutral equilibria. */
export const equilibriumTypesFig: LessonFigureSpec = (() => {
  // Smooth curve: valley at x = 2, hill at x = 5, then a flat shelf from x = 8 (zero slope where they join).
  const U = (x: number) => (x < 8 ? 1 - 0.6 * Math.cos((Math.PI * (x - 2)) / 3) : 0.4)
  const g = plot({ x: 40, y: 26, w: 340, h: 150, xr: [0, 9.5], yr: [0, 2], xLabel: 'x', yLabel: 'U', xTicks: [], yTicks: [], noNumbers: true })
  const ball = (x: number, cls: 'fig-accent' | 'fig-accent-2' | '') => circle(g.X(x), g.Y(U(x)) - 8, 7, { fill: 'tint', opacity: 0.5, w: 1.6, cls })
  const s =
    g.svg +
    g.curve(U, 0.2, 9.4, { w: 2.6 }) +
    ball(2, 'fig-accent') +
    ball(5, 'fig-accent-2') +
    ball(8.8, '') +
    g.label(2, U(2), 'stable', { dy: -26, size: 11, cls: 'fig-accent' }) +
    g.label(2, U(2), 'U″ > 0', { dy: -40, size: 10, cls: 'fig-muted' }) +
    g.label(5, U(5), 'unstable', { dy: -24, size: 11, cls: 'fig-accent-2' }) +
    g.label(5, U(5), 'U″ < 0', { dy: -38, size: 10, cls: 'fig-muted' }) +
    g.label(8.8, U(8.8), 'neutral', { dy: -24, size: 11 }) +
    g.label(8.8, U(8.8), 'U″ = 0', { dy: -38, size: 10, cls: 'fig-muted' })
  return {
    svg: svg(410, 200, s),
    alt: 'A potential energy curve U(x) with three equilibrium points where the slope is zero. A ball in the valley (local minimum, U double prime greater than 0) is in stable equilibrium. A ball on the hilltop (local maximum, U double prime less than 0) is in unstable equilibrium. A ball on the flat shelf (U double prime equal to 0) is in neutral equilibrium.',
    caption: 'Equilibrium where $dU/dx = 0$; the curvature decides the type.',
    size: 'md',
  }
})()

/** U(x) with a bounded energy E1 and an unbounded energy E2. */
export const boundedMotionFig: LessonFigureSpec = (() => {
  const U = (x: number) => 0.25 * (x - 3) ** 2 * Math.exp(-0.35 * (x - 3)) // well at x = 3, hump near x = 8.7, then decays
  const g = plot({ x: 40, y: 26, w: 340, h: 160, xr: [0, 14], yr: [-0.2, 3.2], xLabel: 'x', yLabel: 'U', xTicks: [], yTicks: [], noNumbers: true })
  // Turning points for E1 = 0.8 (solve numerically on each side of the well).
  const E1 = 0.8
  const E2 = 2.2
  const solve = (a: number, b: number, E: number) => {
    let lo = a
    let hi = b
    const sgn = Math.sign(U(a) - E)
    for (let i = 0; i < 50; i++) {
      const m = (lo + hi) / 2
      if (Math.sign(U(m) - E) === sgn) lo = m
      else hi = m
    }
    return (lo + hi) / 2
  }
  const x1 = solve(0.7, 3, E1)
  const x2 = solve(3, 8, E1)
  const x3 = solve(0.7, 3, E2)
  const s =
    g.svg +
    g.curve(U, 0.7, 14, { w: 2.6 }) +
    g.curve(() => E1, x1, x2, { cls: 'fig-accent', w: 2 }) +
    g.curve(() => E2, x3, 14, { cls: 'fig-accent-2', w: 2 }) +
    g.guide(x1, E1, { toY: false }) +
    g.guide(x2, E1, { toY: false }) +
    g.label(x1, 0, 'x_1', { dy: 26, size: 11 }) +
    g.label(x2, 0, 'x_2', { dy: 26, size: 11 }) +
    g.label((x1 + x2) / 2, E1, 'E_1: bounded', { dy: -8, size: 11, cls: 'fig-accent' }) +
    g.label(11.5, E2, 'E_2: escapes', { dy: -8, size: 11, cls: 'fig-accent-2' })
  return {
    svg: svg(410, 215, s),
    alt: 'A potential energy curve with a well, a hump to its right, and a long decline beyond. A low energy line E1 crosses the curve at two turning points x1 and x2 on either side of the well, so the particle is trapped between them. A higher energy line E2 is above the hump, so a particle moving right never meets a turning point and escapes.',
    caption: 'Turning points are where $E = U(x)$. Trapped between two of them, the motion is bounded.',
    size: 'md',
  }
})()

// ── Center of mass ──────────────────────────────────────────────────────

/** Disk with an off-centre hole: COM shifts to −R/6. */
export const diskHoleFig: LessonFigureSpec = (() => {
  const c: Pt = [170, 120]
  const R = 90
  const s =
    circle(...c, R, { fill: 'tint', opacity: 0.25, w: 2, cls: 'fig-accent' }) +
    circle(c[0] + R / 2, c[1], R / 2, { fill: 'bg', w: 1.6, dash: '5 3' }) +
    line(c[0] - R - 20, c[1], c[0] + R + 30, c[1], { w: 1, cls: 'fig-muted' }) +
    dot(...c, 3) +
    text(c[0] - 6, c[1] - 8, 'O', { size: 11, anchor: 'end' }) +
    dot(c[0] + R / 2, c[1], 3, 'fig-muted') +
    text(c[0] + R / 2, c[1] - 10, 'hole center', { size: 10, cls: 'fig-muted' }) +
    text(c[0] + R / 2, c[1] + 22, 'R/2', { size: 11, cls: 'fig-muted' }) +
    line(c[0] - R / 6 - 6, c[1] - 6, c[0] - R / 6 + 6, c[1] + 6, { w: 2.4, cls: 'fig-accent-2' }) +
    line(c[0] - R / 6 - 6, c[1] + 6, c[0] - R / 6 + 6, c[1] - 6, { w: 2.4, cls: 'fig-accent-2' }) +
    text(c[0] - R / 6, c[1] + 26, 'cm', { size: 11, cls: 'fig-accent-2' }) +
    text(c[0] - R / 6, c[1] + 40, 'x = −R/6', { size: 11, cls: 'fig-accent-2' }) +
    arrow(c[0], c[1] + R + 14, c[0] + R, c[1] + R + 14, { both: true, w: 1.1, head: 6, cls: 'fig-muted' }) +
    text(c[0] + R / 2, c[1] + R + 30, 'R', { size: 12, italic: true, cls: 'fig-muted' })
  return {
    svg: svg(320, 250, s),
    alt: 'A uniform disk of radius R centered at O with a circular hole of radius R over 2 cut out; the hole is centered R over 2 to the right of O, so it touches O and the right edge. The center of mass of the remaining shape, marked with an X, lies on the axis R over 6 to the left of O, away from the hole.',
    caption: 'Treat the hole as negative mass $M/4$ at $x = R/2$: $x_{\\text{cm}} = -R/6$, away from the hole.',
    size: 'sm',
  }
})()

// ── Gravitation ─────────────────────────────────────────────────────────

/** Shell theorem: g grows linearly inside a uniform sphere, falls as 1/r² outside. */
export const shellGravityFig: LessonFigureSpec = (() => {
  const g = plot({ x: 50, y: 26, w: 300, h: 140, xr: [0, 4], yr: [0, 1.25], xLabel: 'r', yLabel: 'g(r)', xTicks: [1], yTicks: [1], noNumbers: true })
  const s =
    g.svg +
    g.curve((r) => r, 0, 1, { cls: 'fig-accent' }) +
    g.curve((r) => 1 / (r * r), 1, 3.9, { cls: 'fig-accent-2' }) +
    g.guide(1, 1) +
    g.label(1, 0, 'R', { dy: 16, size: 12, italic: true }) +
    g.label(0, 1, 'GM/R²', { dx: -8, dy: 4, size: 11, anchor: 'end' }) +
    g.label(0.5, 0.5, '∝ r', { dx: 8, size: 12, anchor: 'start', cls: 'fig-accent' }) +
    g.label(2.2, 1 / 4.84, '∝ 1/r²', { dy: -12, size: 12, cls: 'fig-accent-2' }) +
    g.label(0.5, 0, 'inside', { dy: 16, size: 10, cls: 'fig-muted' }) +
    g.label(2.5, 0, 'outside', { dy: 16, size: 10, cls: 'fig-muted' })
  return {
    svg: svg(390, 195, s),
    alt: 'Graph of gravitational field strength g versus distance r from the center of a uniform solid sphere of radius R. Inside, g rises in a straight line from zero at the center to its maximum, GM over R squared, at the surface. Outside, g falls off as 1 over r squared.',
    caption: 'Inside only the mass closer to the center counts, so $g = GMr/R^3$; outside, $g = GM/r^2$.',
    size: 'md',
  }
})()

/** Elliptical orbit drawn to scale: r_max = 3 r_min, so v_min = v_max / 3. */
export const ellipseOrbitFig: LessonFigureSpec = (() => {
  const u = 9 // px per 10^6 m
  const r1 = 7 * u
  const r2 = 21 * u
  const a = (r1 + r2) / 2
  const cDist = a - r1
  const b = Math.sqrt(a * a - cDist * cDist)
  const ctr: Pt = [215, 125]
  const F: Pt = [ctr[0] + cDist, ctr[1]]
  const peri: Pt = [ctr[0] + a, ctr[1]]
  const apo: Pt = [ctr[0] - a, ctr[1]]
  const s =
    ellipse(ctr[0], ctr[1], a, b, { w: 1.8 }) +
    circle(...F, 10, { fill: 'tint', opacity: 0.4, w: 1.6, cls: 'fig-accent' }) +
    text(F[0], F[1] + 26, 'planet', { size: 10, cls: 'fig-muted' }) +
    line(...F, ...peri, { w: 1.2, dash: '4 3', cls: 'fig-accent' }) +
    line(...F, ...apo, { w: 1.2, dash: '4 3', cls: 'fig-accent-2' }) +
    text((F[0] + peri[0]) / 2, F[1] - 8, 'r_1', { size: 12, cls: 'fig-accent' }) +
    text((F[0] + apo[0]) / 2, F[1] - 8, 'r_2 = 3r_1', { size: 12, cls: 'fig-accent-2' }) +
    dot(...peri, 4) +
    dot(...apo, 4) +
    vec(peri, 90, 54, { label: 'v_1 = 9.0 km/s', w: 2.4, cls: 'fig-accent', lx: peri[0] - 70, ly: peri[1] - 40 }) +
    vec(apo, 270, 18, { label: 'v_2 = 3.0 km/s', w: 2.4, cls: 'fig-accent-2', lx: apo[0] + 62, ly: apo[1] + 40 })
  return {
    svg: svg(420, 250, s),
    alt: 'An elliptical orbit drawn to scale with the planet at one focus. The closest point is r1 = 7.0 times 10 to the 6 m from the planet center and the farthest is r2 = 2.1 times 10 to the 7 m, three times as far. At both extremes the velocity is perpendicular to the radius: 9.0 kilometers per second at closest approach, drawn three times as long as the 3.0 kilometers per second at the farthest point.',
    caption: 'Angular momentum: $r_1 v_1 = r_2 v_2$, so tripling the distance cuts the speed to a third.',
    size: 'md',
  }
})()

/** Circular-orbit energies versus radius: K = −U/2, E = U/2. */
export const orbitEnergyFig: LessonFigureSpec = (() => {
  const g = plot({ x: 50, y: 20, w: 300, h: 230, xr: [0, 5], yr: [-2.2, 1.2], xLabel: 'r', yLabel: 'energy', xTicks: [], yTicks: [], noNumbers: true })
  const s =
    g.svg +
    g.curve((r) => 0.5 / r, 0.45, 4.8, { cls: 'fig-accent' }) +
    g.curve((r) => -1 / r, 0.47, 4.8, { cls: 'fig-accent-2' }) +
    g.curve((r) => -0.5 / r, 0.45, 4.8, { w: 2.4, dash: '6 4', cls: '' }) +
    [
      ['K = GMm/2r', 'fig-accent', ''],
      ['E = −GMm/2r', '', '6 4'],
      ['U = −GMm/r', 'fig-accent-2', ''],
    ]
      .map(([lab, cls, dash], i) => line(250, 40 + i * 20, 275, 40 + i * 20, { w: 2.4, cls: cls as 'fig-accent' | 'fig-accent-2' | '', dash: dash || undefined }) + text(282, 44 + i * 20, lab, { size: 11, anchor: 'start', cls: cls as 'fig-accent' | 'fig-accent-2' | '' }))
      .join('')
  return {
    svg: svg(380, 265, s),
    alt: 'Energies of a circular orbit plotted against orbital radius r. Kinetic energy K = GMm over 2r is positive and decreases toward zero. Potential energy U = minus GMm over r is negative and rises toward zero. Total energy E = minus GMm over 2r, dashed, lies halfway between: always negative, equal to U over 2 and to minus K.',
    caption: 'For a circular orbit $K = -U/2$ and $E = U/2 = -K$: a bound orbit has negative total energy.',
    size: 'md',
  }
})()
