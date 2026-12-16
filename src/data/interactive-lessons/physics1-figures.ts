/**
 * Hand-drawn SVG figures for the AP Physics 1 text lessons (physics1-*-part*.ts).
 * Original drawings built from geometry with the kit in
 * src/data/lesson-figures/physics-draw.ts: force arrows are drawn to scale
 * from the lesson's own numbers where the lesson gives numbers.
 *
 * Every figure follows src/lib/lesson-figure.ts (currentColor + fig-* classes,
 * no hard-coded colours) and carries alt text that states the physics.
 */
import type { LessonFigureSpec } from '@/lib/lesson-figure'
import {
  type Pt,
  angleArc,
  arrow,
  barChart,
  barChartWidth,
  block,
  circle,
  dirOf,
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
  pulley,
  rect,
  rightAngle,
  spring,
  svg,
  text,
  tipOf,
  vec,
} from '@/data/lesson-figures/physics-draw'

const divider = (x: number, h: number) => line(x, 12, x, h - 12, { w: 1, dash: '3 4', cls: 'fig-muted' })
const panelTitle = (x: number, s: string) => text(x, 20, s, { size: 13, bold: true, anchor: 'start' })

// ── Inclined planes ─────────────────────────────────────────────────────


/** Tilted dashed reference line through P along math angle `deg`. */
const slopeLine = (P: Pt, deg: number, back: number, fwd: number) =>
  line(...tipOf(P, deg + 180, back), ...tipOf(P, deg, fwd), { w: 1, dash: '4 3', cls: 'fig-muted' })

/** Part 1: weight split into components along tilted axes (θ = 30°). */
export const inclineComponentsFig: LessonFigureSpec = (() => {
  const th = 30
  const ramp = incline(24, 200, 230, th)
  const c = ramp.blockAt(130, 30)
  const scene = ramp.svg + block(c[0], c[1], 44, 30, th, { label: 'm' }) + ground(14, 270, 200)
  const P: Pt = [395, 100]
  const L = 100
  const axes =
    slopeLine(P, 30, 100, 70) +
    slopeLine(P, 120, 90, 70) +
    text(...(tipOf(P, 210, 100) as Pt), '+x', { size: 11, cls: 'fig-muted', italic: true, anchor: 'end' }) +
    text(...(tipOf(P, 120, 80) as Pt), '+y', { size: 11, cls: 'fig-muted', italic: true })
  const sinTip = tipOf(P, 210, L * 0.5)
  const cosTip = tipOf(P, 300, L * Math.cos(Math.PI / 6))
  const mgTip = tipOf(P, 270, L)
  const comps =
    vec(P, 210, L * 0.5, { cls: 'fig-accent', dash: '5 3', w: 2 }) +
    vec(P, 300, L * Math.cos(Math.PI / 6), { cls: 'fig-accent', dash: '5 3', w: 2 }) +
    line(...sinTip, ...mgTip, { w: 1, dash: '2 3', cls: 'fig-muted' }) +
    line(...cosTip, ...mgTip, { w: 1, dash: '2 3', cls: 'fig-muted' }) +
    text(sinTip[0] - 2, sinTip[1] - 12, 'mg sin θ', { size: 12, cls: 'fig-accent', anchor: 'end', italic: true }) +
    text(cosTip[0] + 8, cosTip[1] + 4, 'mg cos θ', { size: 12, cls: 'fig-accent', anchor: 'start', italic: true })
  const weight = vec(P, 270, L, { label: 'mg' }) + dot(P[0], P[1], 4.5) + angleArc(P[0], P[1], 34, 270, 300, 'θ', { lr: 44 })
  return {
    svg: svg(500, 230, scene, divider(285, 230), axes, comps, weight),
    alt: 'Left: a block of mass m resting on a ramp inclined at angle theta. Right: the block drawn as a dot. Its weight mg points straight down. Dashed tilted axes run along the slope (+x pointing down the slope) and perpendicular to it (+y pointing away from the surface). The weight is split into two dashed component arrows: mg sin theta along the slope, pointing downhill, and mg cos theta perpendicular to the slope, pointing into the surface. The angle between mg and the perpendicular component is theta.',
    caption: 'The angle between $mg$ and the perpendicular to the slope equals the ramp angle $\\theta$, so $W_\\parallel = mg\\sin\\theta$ and $W_\\perp = mg\\cos\\theta$.',
    size: 'lg',
  }
})()

/** Part 2: frictionless incline, scene + force diagram (θ = 30°). */
export const inclineFrictionlessFig: LessonFigureSpec = (() => {
  const th = 30
  const ramp = incline(24, 210, 230, th)
  const c = ramp.blockAt(120, 30)
  const scene =
    ramp.svg +
    block(c[0], c[1], 44, 30, th, { label: 'm' }) +
    ground(14, 270, 210) +
    vec(tipOf(c, ramp.upDeg + 90, 34), ramp.upDeg + 180, 46, { label: 'a', cls: 'fig-accent-2' })
  const P: Pt = [390, 120]
  const L = 92
  const diagram =
    slopeLine(P, th, 80, 70) +
    text(...(tipOf(P, 210, 84) as Pt), 'slope', { size: 10, cls: 'fig-muted', anchor: 'end' }) +
    fbd(P[0], P[1], [
      { ang: 120, len: L * Math.cos(Math.PI / 6), label: 'N' },
      { ang: 270, len: L, label: 'mg' },
    ])
  return {
    svg: svg(500, 240, scene, divider(285, 240), panelTitle(300, 'Forces on the block'), diagram),
    alt: 'Left: a block on a frictionless ramp at angle theta, with an acceleration arrow a pointing down the slope. Right: a dot force diagram with only two forces: the normal force N perpendicular to the slope, pointing up and away from the surface, and the weight mg pointing straight down. N is shorter than mg because N equals mg cos theta. The unbalanced part of the weight, mg sin theta, points down the slope, which is the direction of a.',
    caption: 'Only two forces act. $N = mg\\cos\\theta$ cancels the perpendicular part of the weight; the leftover $mg\\sin\\theta$ gives $a = g\\sin\\theta$ down the slope.',
    size: 'lg',
  }
})()

/** Part 3: friction direction on an incline, sliding down vs sliding up (37°, 5 kg example). */
export const inclineFrictionCasesFig: LessonFigureSpec = (() => {
  const th = 37
  const k = 1.7 // px per newton: mg = 50 N, N = 40 N, f = 10 N
  const panel = (x0: number, title: string, down: boolean) => {
    const P: Pt = [x0 + 120, 120]
    const below = tipOf(P, th - 90, 45)
    const vStart = down ? tipOf(below, th, 60) : tipOf(below, th, 10)
    return (
      panelTitle(x0 + 8, title) +
      slopeLine(P, th, 105, 95) +
      fbd(P[0], P[1], [
        { ang: 90 + th, len: 40 * k, label: 'N' },
        { ang: 270, len: 50 * k, label: 'mg' },
        { ang: down ? th : 180 + th, len: 10 * k + 10, label: 'f_k', cls: 'fig-accent-2' },
      ]) +
      vec(vStart, down ? 180 + th : th, 40, { label: 'v', cls: 'fig-muted', w: 1.6 })
    )
  }
  return {
    svg: svg(500, 240, panel(0, 'Sliding DOWN the slope', true), divider(250, 240), panel(250, 'Sliding UP the slope', false)),
    alt: 'Two dot force diagrams for a block on a 37 degree slope. In both, the normal force N points perpendicular to the slope and the weight mg points straight down. Left, the block slides down the slope (velocity v points downhill), so kinetic friction f k points UP the slope. Right, the block slides up the slope (v points uphill), so f k points DOWN the slope. For the 5 kg example the arrows are roughly to scale: mg = 50 N, N = 40 N, f k = 10 N.',
    caption: 'Kinetic friction always points opposite the velocity: up the slope when sliding down, down the slope when sliding up.',
    size: 'lg',
  }
})()

/** Part 4: block on incline connected over a pulley to a hanging mass (30°). */
export const inclineAtwoodFig: LessonFigureSpec = (() => {
  const th = 30
  const base = 230
  const ramp = incline(30, 235, base, th)
  const hb = 30
  const r = 12
  const [ux, uy] = dirOf(th)
  const [nx, ny] = dirOf(th + 90)
  const slopeLen = base / Math.cos((th * Math.PI) / 180)
  const Lp = slopeLen + 26
  const q: Pt = [ramp.bottom[0] + ux * Lp + nx * (hb / 2), ramp.bottom[1] + uy * Lp + ny * (hb / 2)]
  const pc: Pt = [q[0] - nx * r, q[1] - ny * r]
  const touch: Pt = [pc[0] + nx * r, pc[1] + ny * r]
  const b1 = ramp.blockAt(115, hb)
  const b1Front: Pt = [b1[0] + ux * 22, b1[1] + uy * 22]
  const hangX = pc[0] + r
  const m2: Pt = [hangX, pc[1] + 72]
  const s =
    ramp.svg +
    ground(20, 360, 235) +
    line(...b1Front, ...touch, { w: 1.6 }) +
    line(hangX, pc[1], hangX, m2[1] - 16, { w: 1.6 }) +
    pulley(pc[0], pc[1], r, ramp.top) +
    block(b1[0], b1[1], 44, hb, th, { label: 'm_1' }) +
    block(m2[0], m2[1], 34, 32, 0, { label: 'm_2' }) +
    vec(tipOf(b1Front, th, 8), th, 40, { label: 'T', cls: 'fig-accent', lx: tipOf(b1Front, th, 30)[0] - 4, ly: tipOf(b1Front, th, 30)[1] - 12 }) +
    vec([hangX, m2[1] - 18], 90, 34, { label: 'T', cls: 'fig-accent', lx: hangX + 12, ly: m2[1] - 34 }) +
    vec([hangX, m2[1] + 16], 270, 34, { label: 'm_2g', lx: hangX + 26, ly: m2[1] + 46 }) +
    vec([hangX + 42, m2[1] - 24], 270, 36, { label: 'a', cls: 'fig-accent-2' }) +
    vec(tipOf(b1, th + 90, 32), th, 40, { label: 'a', cls: 'fig-accent-2' })
  return {
    svg: svg(420, 280, s),
    alt: 'A block m1 sits on a frictionless ramp inclined at angle theta. A string runs from m1 parallel to the slope up to a pulley just past the top corner of the ramp, then hangs straight down to a second block m2. The tension T pulls m1 up the slope and pulls m2 straight up. The weight m2 g pulls m2 down. Acceleration arrows show m1 moving up the slope while m2 moves down, the case when m2 g is larger than m1 g sin theta.',
    caption: 'One string, one tension $T$, one shared acceleration $a$: up the slope for $m_1$, down for $m_2$ (when $m_2 g > m_1 g\\sin\\theta$).',
    size: 'md',
  }
})()

/** Part 6 worked example: 12 kg block pulled up a rough 30° incline by 100 N. */
export const inclinePulledUpFig: LessonFigureSpec = (() => {
  const th = 30
  const k = 0.85 // px per newton
  const P: Pt = [200, 140]
  const s =
    slopeLine(P, th, 160, 160) +
    text(...(tipOf(P, th, 166) as Pt), 'slope', { size: 10, cls: 'fig-muted', anchor: 'start' }) +
    fbd(P[0], P[1], [
      { ang: th, len: 100 * k, label: 'T = 100 N', cls: 'fig-accent', lx: tipOf(P, th, 100 * k)[0] - 6, ly: tipOf(P, th, 100 * k)[1] - 16 },
      { ang: 90 + th, len: 103.9 * k, label: 'N = 103.9 N' },
      { ang: 270, len: 120 * k, label: 'mg = 120 N' },
      { ang: 180 + th, len: 20.8 * k, label: 'f_k = 20.8 N', cls: 'fig-accent-2', lx: tipOf(P, 180 + th, 20.8 * k)[0] - 40, ly: tipOf(P, 180 + th, 20.8 * k)[1] + 24 },
    ]) +
    vec([300, 238], th, 40, { cls: 'fig-muted', w: 1.6 }) +
    text(340, 248, 'v (up the slope)', { size: 11, cls: 'fig-muted', anchor: 'start' })
  return {
    svg: svg(460, 270, s),
    alt: 'Dot force diagram for a 12 kilogram block pulled up a 30 degree rough slope. Tension T = 100 N points up the slope. The normal force N = 103.9 N points perpendicular to the slope, away from it. The weight mg = 120 N points straight down. Kinetic friction f k = 20.8 N points down the slope, opposite the motion. Arrow lengths are to scale.',
    caption: 'Worked example forces, drawn to scale. Along the slope: $100 - 60 - 20.8 = 12a$, so $a = 1.6\\ \\text{m/s}^2$.',
    size: 'md',
  }
})()

// ── Newton's first and second laws ──────────────────────────────────────

/** Part 3: three free-body diagram examples. */
export const fbdExamplesFig: LessonFigureSpec = (() => {
  const k = 0.9
  const p1: Pt = [85, 125]
  const p2: Pt = [255, 125]
  const p3: Pt = [425, 105]
  const s =
    text(85, 22, '1. Book on a table', { size: 12, bold: true }) +
    fbd(p1[0], p1[1], [
      { ang: 90, len: 80 * k, label: 'N' },
      { ang: 270, len: 80 * k, label: 'W = mg' },
    ]) +
    divider(170, 240) +
    text(255, 22, '2. Rope pull, rough floor', { size: 12, bold: true }) +
    fbd(p2[0], p2[1], [
      { ang: 30, len: 62, label: 'T', cls: 'fig-accent' },
      { ang: 90, len: 80 * k - 22, label: 'N' },
      { ang: 270, len: 80 * k, label: 'W' },
      { ang: 180, len: 40, label: 'f', cls: 'fig-accent-2' },
    ]) +
    vec([196, 222], 0, 36, { label: 'motion', cls: 'fig-muted', w: 1.4, italic: false, size: 11 }) +
    divider(340, 240) +
    text(425, 22, '3. Free fall', { size: 12, bold: true }) +
    fbd(p3[0], p3[1], [{ ang: 270, len: 80 * k, label: 'W = mg' }]) +
    text(425, 222, 'no N, no T', { size: 11, cls: 'fig-muted' })
  return {
    svg: svg(510, 240, s),
    alt: 'Three dot free-body diagrams. 1, book on a table: normal force N up and weight W = mg down, equal in length. 2, block pulled by a rope across a rough floor while moving right: tension T along the rope, up and to the right; normal force N up, a little shorter than the weight because the rope lifts slightly; weight W down; friction f to the left, opposite the motion. 3, object in free fall: only the weight W = mg, pointing down.',
    caption: 'Draw only real forces, each from the object: contact forces need a touching surface or rope; gravity always acts.',
    size: 'lg',
  }
})()

/** Part 4: elevator accelerating upward, 70 kg person on a scale. */
export const elevatorFig: LessonFigureSpec = (() => {
  const k = 0.13 // px per newton
  // elevator scene
  const ex = 30
  const ey = 40
  const person =
    `<circle cx="95" cy="${ey + 62}" r="10" fill="none" stroke="currentColor" stroke-width="1.8"/>` +
    line(95, ey + 72, 95, ey + 120, { w: 1.8 }) +
    line(95, ey + 84, 78, ey + 104, { w: 1.8 }) +
    line(95, ey + 84, 112, ey + 104, { w: 1.8 }) +
    line(95, ey + 120, 84, ey + 150, { w: 1.8 }) +
    line(95, ey + 120, 106, ey + 150, { w: 1.8 })
  const scene =
    line(ex + 65, 10, ex + 65, ey, { w: 1.4, cls: 'fig-muted' }) +
    `<rect x="${ex}" y="${ey}" width="130" height="180" fill="none" stroke="currentColor" stroke-width="2"/>` +
    person +
    `<rect x="70" y="${ey + 150}" width="50" height="12" fill="none" stroke="currentColor" stroke-width="1.6"/>` +
    text(95, ey + 176, 'scale', { size: 10, cls: 'fig-muted' }) +
    vec([ex + 150, ey + 120], 90, 50, { label: 'a = 2 m/s²', cls: 'fig-accent-2', italic: false, size: 12, lx: ex + 150, ly: ey + 140 })
  const P: Pt = [300, 150]
  const diagram =
    panelTitle(255, 'Forces on the person') +
    fbd(P[0], P[1], [
      { ang: 90, len: 826 * k, label: 'N = 826 N', lx: P[0] + 50, ly: P[1] - 826 * k + 8 },
      { ang: 270, len: 686 * k, label: 'mg = 686 N', lx: P[0] + 50, ly: P[1] + 686 * k - 2 },
    ]) +
    text(P[0] + 14, P[1] - 826 * k + 24, '(scale reading)', { size: 10, cls: 'fig-muted', anchor: 'start' })
  return {
    svg: svg(420, 270, scene, divider(240, 270), diagram),
    alt: 'Left: a person standing on a scale inside an elevator; an arrow beside the elevator shows its acceleration a = 2 meters per second squared, upward. Right: dot force diagram of the person with two forces: the normal force from the scale, N = 826 N, pointing up, and the weight mg = 686 N, pointing down. The upward arrow is longer, so the net force points up, in the direction of the acceleration.',
    caption: 'Accelerating upward: $N - mg = ma$, so the scale reads $N = m(g + a) = 826$ N, more than the true weight.',
    size: 'lg',
  }
})()

/** Part 4: sled pulled by 40 N at 30° on a frictionless surface (all arrows to one scale). */
export const sledAngledPullFig: LessonFigureSpec = (() => {
  const k = 0.9 // px per newton
  const P: Pt = [150, 150]
  const Ftip = tipOf(P, 30, 40 * k)
  const s =
    fbd(P[0], P[1], [
      { ang: 90, len: 127 * k, label: 'N = 127 N' },
      { ang: 270, len: 147 * k, label: 'mg = 147 N' },
    ]) +
    vec(P, 30, 40 * k, { cls: 'fig-accent' }) +
    vec(P, 0, 34.6 * k, { cls: 'fig-accent', dash: '3 2', w: 1.5, head: 7 }) +
    line(P[0] + 34.6 * k, P[1], ...Ftip, { w: 1, dash: '2 3', cls: 'fig-muted' }) +
    angleArc(P[0], P[1], 22, 0, 30) +
    line(Ftip[0] + 4, Ftip[1] - 2, 236, 110, { w: 0.8, cls: 'fig-muted' }) +
    text(240, 106, 'F = 40 N at 30°', { size: 12, cls: 'fig-accent', anchor: 'start', italic: true }) +
    line(P[0] + 34.6 * k * 0.6, P[1] + 3, 236, 172, { w: 0.8, cls: 'fig-muted' }) +
    text(240, 168, 'F cos 30° = 34.6 N', { size: 12, cls: 'fig-accent', anchor: 'start', italic: true }) +
    text(240, 186, 'F sin 30° = 20 N (up)', { size: 12, cls: 'fig-accent', anchor: 'start', italic: true })
  return {
    svg: svg(400, 318, s),
    alt: 'Dot force diagram of a 15 kilogram sled, all arrows to one scale. The pull F = 40 N points up and to the right at 30 degrees above horizontal; it splits into a horizontal component F cos 30 degrees = 34.6 N and a vertical component F sin 30 degrees = 20 N. The normal force N = 127 N points up and the weight mg = 147 N points down, so N is shorter than mg: N plus 20 N balances 147 N, and there is no vertical acceleration.',
    caption: 'The pull has two jobs: $F\\cos 30°$ accelerates the sled, $F\\sin 30°$ lifts on it, so $N = mg - F\\sin 30° = 127$ N.',
    size: 'md',
  }
})()

/** Part 6, worked example 2: two blocks hanging in series. */
export const hangingBlocksFig: LessonFigureSpec = (() => {
  const k = 1.4
  const cx = 70
  const scene =
    ground(20, 120, 20, { below: false }) +
    line(cx, 20, cx, 62, { w: 1.6 }) +
    text(cx + 8, 45, 'T_1', { size: 12, anchor: 'start', italic: true }) +
    block(cx, 80, 46, 36, 0, { label: 'A' }) +
    line(cx, 98, cx, 140, { w: 1.6 }) +
    text(cx + 8, 124, 'T_2', { size: 12, anchor: 'start', italic: true }) +
    block(cx, 158, 46, 36, 0, { label: 'B' }) +
    text(cx, 200, 'A = 3 kg, B = 2 kg', { size: 10, cls: 'fig-muted' })
  // FBD of A as a box: forces from its edges
  const ax = 240
  const ay = 140
  const fbdA =
    text(ax, 22, 'Block A', { size: 12, bold: true }) +
    vec([ax, ay - 14], 90, 49 * k, { label: 'T_1 = 49 N', cls: 'fig-accent' }) +
    vec([ax - 8, ay + 14], 270, 29.4 * k, { label: 'm_Ag = 29.4 N', lx: ax - 14, ly: ay + 14 + 29.4 * k + 18 }) +
    vec([ax + 8, ay + 14], 270, 19.6 * k, { label: 'T_2 = 19.6 N', cls: 'fig-accent', lx: ax + 36, ly: ay + 14 + 19.6 * k + 14 }) +
    block(ax, ay, 32, 28, 0)
  const bx = 400
  const by = 140
  const fbdB =
    text(bx, 22, 'Block B', { size: 12, bold: true }) +
    vec([bx, by - 14], 90, 19.6 * k, { label: 'T_2 = 19.6 N', cls: 'fig-accent' }) +
    vec([bx, by + 14], 270, 19.6 * k, { label: 'm_Bg = 19.6 N' }) +
    block(bx, by, 32, 28, 0)
  return {
    svg: svg(480, 240, scene, divider(150, 240), fbdA, divider(320, 240), fbdB),
    alt: 'Left: block A (3 kg) hangs from the ceiling by string 1, and block B (2 kg) hangs from block A by string 2. Middle: forces on block A: tension T1 = 49 N up; its weight 29.4 N down and the pull of string 2, T2 = 19.6 N, down. Right: forces on block B: tension T2 = 19.6 N up and its weight 19.6 N down. Arrow lengths are to scale.',
    caption: 'String 2 pulls DOWN on A and UP on B. The top string holds both blocks: $T_1 = 19.6 + 29.4 = 49$ N.',
    size: 'lg',
  }
})()

// ── Newton's third law ──────────────────────────────────────────────────

/** Part 2: block A (2 kg) on block B (5 kg) on a table; separate force diagrams (one scale). */
export const stackedPairsFig: LessonFigureSpec = (() => {
  const k = 0.9 // px per newton
  const scene =
    ground(20, 150, 190) +
    block(85, 168, 90, 44, 0, { label: 'B (5 kg)', size: 12 }) +
    block(85, 128, 54, 36, 0, { label: 'A (2 kg)', size: 11 }) +
    text(85, 214, 'table', { size: 10, cls: 'fig-muted' })
  const ax = 235
  const ay = 120
  const fA =
    text(ax, 22, 'Forces on A', { size: 12, bold: true }) +
    vec([ax, ay - 12], 90, 19.6 * k, { label: 'N_{BA} = 19.6 N', cls: 'fig-accent-2' }) +
    vec([ax, ay + 12], 270, 19.6 * k, { label: 'W_A = 19.6 N' }) +
    block(ax, ay, 28, 24, 0, { label: 'A', size: 11 })
  const bx = 405
  const by = 120
  const fB =
    text(bx, 22, 'Forces on B', { size: 12, bold: true }) +
    vec([bx, by - 12], 90, 68.6 * k, { label: 'N_{table} = 68.6 N' }) +
    vec([bx - 10, by + 12], 270, 49 * k, { label: 'W_B = 49 N', lx: bx - 30, ly: by + 12 + 49 * k + 18 }) +
    vec([bx + 10, by + 12], 270, 19.6 * k, { label: 'N_{AB} = 19.6 N', cls: 'fig-accent-2', lx: bx + 52, ly: by + 12 + 19.6 * k + 16 }) +
    block(bx, by, 40, 24, 0, { label: 'B', size: 11 })
  return {
    svg: svg(500, 230, scene, divider(165, 230), fA, divider(320, 230), fB),
    alt: 'Left: block A (2 kg) rests on block B (5 kg), which rests on a table. Middle: forces on A: the normal force from B, N BA = 19.6 N, up, and A\'s weight, 19.6 N, down. Right: forces on B: the normal force from the table, 68.6 N, up; B\'s weight, 49 N, down; and the push from A, N AB = 19.6 N, down. The two red forces, N BA on A and N AB on B, are a Newton\'s third law pair: equal in size, opposite in direction, acting on different objects. All arrows use one scale.',
    caption: 'Red = one third-law pair ($N_{BA}$ on A, $N_{AB}$ on B): equal, opposite, on different objects. The table pushes up with $49 + 19.6 = 68.6$ N.',
    size: 'lg',
  }
})()

/** Part 4: Atwood machine (m2 > m1). */
export const atwoodFig: LessonFigureSpec = (() => {
  const pc: Pt = [180, 60]
  const r = 26
  const lx = pc[0] - r
  const rx = pc[0] + r
  const m1: Pt = [lx, 175]
  const m2: Pt = [rx, 145]
  const s =
    ground(130, 230, 18, { below: false }) +
    line(pc[0], 18, pc[0], pc[1], { w: 2 }) +
    line(lx, pc[1], lx, m1[1] - 16, { w: 1.6 }) +
    line(rx, pc[1], rx, m2[1] - 20, { w: 1.6 }) +
    pulley(pc[0], pc[1], r) +
    block(m1[0], m1[1], 34, 32, 0, { label: 'm_1' }) +
    block(m2[0], m2[1], 40, 40, 0, { label: 'm_2' }) +
    vec([lx - 10, m1[1] - 18], 90, 44, { label: 'T', cls: 'fig-accent', lx: lx - 22, ly: m1[1] - 40 }) +
    vec([lx, m1[1] + 16], 270, 34, { label: 'm_1g' }) +
    vec([rx + 10, m2[1] - 22], 90, 44, { label: 'T', cls: 'fig-accent', lx: rx + 22, ly: m2[1] - 44 }) +
    vec([rx, m2[1] + 20], 270, 50, { label: 'm_2g' }) +
    vec([lx - 50, m1[1] + 10], 90, 36, { label: 'a', cls: 'fig-accent-2' }) +
    vec([rx + 50, m2[1] - 10], 270, 36, { label: 'a', cls: 'fig-accent-2' })
  return {
    svg: svg(360, 280, s),
    alt: 'An Atwood machine: a pulley hangs from the ceiling with a string over it. The lighter block m1 hangs on the left and the heavier block m2 on the right. The same tension T pulls each block up. Weight m1 g pulls m1 down and the longer weight arrow m2 g pulls m2 down. Acceleration arrows show m1 accelerating up and m2 accelerating down with the same size a.',
    caption: 'Same string, same $T$ on both blocks. For $m_1$: $T - m_1 g = m_1 a$. For $m_2$: $m_2 g - T = m_2 a$.',
    size: 'md',
  }
})()

/** Table + pulley + hanging block; numbers optional (Part 6 worked example). */
function tablePulley(o: { m1: string; m2: string; extra?: string }): string {
  const tableY = 110
  const edge = 250
  const r = 14
  const pc: Pt = [edge + 6, tableY - r]
  const m1: Pt = [140, tableY - 20]
  const hangX = pc[0] + r
  const m2: Pt = [hangX, 205]
  return (
    line(20, tableY, edge, tableY, { w: 2 }) +
    line(40, tableY, 40, 260, { w: 1.6, cls: 'fig-muted' }) +
    line(edge - 20, tableY, edge - 20, 260, { w: 1.6, cls: 'fig-muted' }) +
    line(m1[0] + 26, pc[1] - r, pc[0], pc[1] - r, { w: 1.6 }) +
    line(hangX, pc[1], hangX, m2[1] - 18, { w: 1.6 }) +
    line(edge, tableY, pc[0], pc[1], { w: 2 }) +
    pulley(pc[0], pc[1], r) +
    block(m1[0], m1[1], 52, 40, 0, { label: o.m1, size: 12 }) +
    block(m2[0], m2[1], 40, 36, 0, { label: o.m2, size: 12 }) +
    vec([m1[0] + 30, pc[1] - r - 12], 0, 40, { label: 'T', cls: 'fig-accent' }) +
    vec([m1[0] - 6, m1[1] - 20], 90, 34, { label: 'N' }) +
    vec([m1[0] + 6, m1[1] + 20], 270, 34, { label: 'm_1g', lx: m1[0] + 30, ly: m1[1] + 48 }) +
    vec([hangX - 12, m2[1] - 18], 90, 34, { label: 'T', cls: 'fig-accent' }) +
    vec([hangX, m2[1] + 18], 270, 40, { label: 'm_2g' }) +
    vec([m1[0] - 100, m1[1] - 4], 0, 36, { label: 'a', cls: 'fig-accent-2' }) +
    vec([hangX + 46, m2[1] - 20], 270, 36, { label: 'a', cls: 'fig-accent-2' }) +
    (o.extra ?? '')
  )
}

/** Part 4: table-pulley system. */
export const tablePulleyFig: LessonFigureSpec = {
  svg: svg(360, 290, tablePulley({ m1: 'm_1', m2: 'm_2' })),
  alt: 'Block m1 sits on a frictionless table. A horizontal string runs from m1 to a pulley at the table edge and down to a hanging block m2. On m1: the normal force N up, weight m1 g down (they cancel), and tension T to the right. On m2: tension T up and weight m2 g down. Both blocks have the same size acceleration a: m1 to the right, m2 downward.',
  caption: 'Only $m_2 g$ drives the system; $T$ pulls $m_1$ forward and holds $m_2$ back, so $T < m_2 g$.',
  size: 'md',
}

/** Part 6 worked example: 3 kg on the table, 2 kg hanging. */
export const tablePulleyWorkedFig: LessonFigureSpec = {
  svg: svg(360, 290, tablePulley({ m1: '3 kg', m2: '2 kg', extra: text(130, 280, 'a = 3.92 m/s², T = 11.76 N', { size: 11, cls: 'fig-muted' }) })),
  alt: 'A 3 kilogram block on a frictionless table is tied by a horizontal string over a pulley at the table edge to a 2 kilogram block hanging below. On the table block: normal force up, weight down, tension T to the right. On the hanging block: tension T up and its weight down. Both accelerate together, the table block to the right and the hanging block down; the solution gives a = 3.92 meters per second squared and T = 11.76 N.',
  caption: 'Write one equation per block, then add them: $19.6 = (3 + 2)a$.',
  size: 'md',
}

/** Part 5: two blocks in contact pushed by F. */
export const contactBlocksFig: LessonFigureSpec = (() => {
  const scene =
    ground(20, 300, 90) +
    block(150, 66, 60, 48, 0, { label: 'm_1' }) +
    block(205, 72, 50, 36, 0, { label: 'm_2' }) +
    vec([60, 66], 0, 58, { label: 'F', cls: 'fig-accent', lx: 86, ly: 58 })
  const y = 170
  const fbds =
    text(80, 140, 'Forces on m_1 (horizontal)', { size: 12, bold: true }) +
    vec([80, y], 0, 70, { label: 'F', cls: 'fig-accent' }) +
    vec([80, y], 180, 28, { label: 'F_{21}', cls: 'fig-accent-2' }) +
    dot(80, y, 4.5) +
    text(250, 140, 'Forces on m_2 (horizontal)', { size: 12, bold: true }) +
    vec([250, y], 0, 28, { label: 'F_{12}', cls: 'fig-accent-2' }) +
    dot(250, y, 4.5) +
    text(170, 212, 'F_{12} and F_{21}: same size, opposite directions', { size: 11, cls: 'fig-accent-2' })
  return {
    svg: svg(340, 225, scene, fbds),
    alt: 'Top: two blocks touching on a frictionless floor; a force F pushes the left block m1 to the right, so m1 pushes on m2. Bottom left: horizontal forces on m1: F to the right and the contact force F21 from m2 to the left, shorter than F. Bottom right: the only horizontal force on m2 is the contact force F12 from m1, to the right. F12 and F21 are a third-law pair with equal magnitudes.',
    caption: 'The contact pair is equal and opposite. $m_2$ feels only $F_{12} = m_2 a$, which is less than $F$.',
    size: 'md',
  }
})()

/** Part 5: stacked blocks, F applied to the bottom block; friction pair. */
export const stackedFrictionFig: LessonFigureSpec = (() => {
  const s =
    ground(20, 340, 160) +
    block(170, 138, 140, 44, 0, { label: 'B' }) +
    block(170, 98, 70, 36, 0, { label: 'A' }) +
    vec([240, 138], 0, 60, { label: 'F', cls: 'fig-accent' }) +
    vec([150, 113], 0, 44, { cls: 'fig-accent-2', w: 2.2 }) +
    text(120, 72, 'friction on A from B: forward', { size: 11, cls: 'fig-accent-2' }) +
    vec([190, 123], 180, 44, { cls: 'fig-accent-2', w: 2.2, dash: '4 2' }) +
    text(160, 196, 'friction on B from A: backward (dashed)', { size: 11, cls: 'fig-accent-2' }) +
    vec([290, 60], 0, 36, { label: 'a (both)', cls: 'fig-muted', italic: false, size: 11 })
  return {
    svg: svg(380, 210, s),
    alt: 'Block A sits on top of block B on a frictionless floor. A force F pulls block B to the right. At the surface where the blocks touch, static friction from B on A points forward (to the right), and is the only horizontal force on A. The third-law partner, friction from A on B, points backward (to the left) on B. Both blocks accelerate to the right together.',
    caption: 'Static friction from B is what drags A forward: $f_s = m_A a$, so A slides once $a > \\mu_s g$.',
    size: 'md',
  }
})()

// ── Friction ────────────────────────────────────────────────────────────

/** Part 1: friction force vs applied push, static then kinetic. */
export const frictionVsPushFig: LessonFigureSpec = (() => {
  const g = plot({ x: 50, y: 30, w: 290, h: 160, xr: [0, 30], yr: [0, 22], xLabel: 'applied push F (N)', yLabel: 'friction force f (N)', xTicks: [5, 10, 15, 20, 25] })
  const fsMax = 18
  const fk = 13
  const s =
    g.svg +
    g.seg([[0, 0], [fsMax, fsMax]], { cls: 'fig-accent' }) +
    g.seg([[fsMax, fk], [30, fk]], { cls: 'fig-accent-2' }) +
    line(g.X(fsMax), g.Y(fsMax), g.X(fsMax), g.Y(fk), { w: 1, dash: '3 3', cls: 'fig-muted' }) +
    g.pt(fsMax, fsMax, { cls: 'fig-accent' }) +
    g.label(fsMax, fsMax, 'f_{s,max} = μ_sN', { dx: 8, dy: -8, anchor: 'start', cls: 'fig-accent', size: 12 }) +
    g.label(7, 7, 'static: f_s = F', { dx: 6, dy: -12, anchor: 'end', cls: 'fig-accent', size: 12 }) +
    g.label(25, fk, 'kinetic: f_k = μ_kN', { dy: -8, cls: 'fig-accent-2', size: 12 }) +
    g.label(10, 0, 'box at rest', { dy: -24, cls: 'fig-muted', size: 10 }) +
    g.label(22, 0, 'box sliding', { dy: -24, cls: 'fig-muted', size: 10 })
  return {
    svg: svg(380, 225, s),
    alt: 'Graph of friction force f versus applied push F. From the origin, f rises in a straight line with f equal to F while the box stays at rest (static friction matches the push). The line peaks at the maximum static friction, mu s N, somewhere between 15 N and 20 N. Once the push exceeds that, the box slides and friction drops to a constant, lower kinetic value mu k N, shown as a horizontal line.',
    caption: 'Static friction self-adjusts up to $\\mu_s N$; after the box breaks free, kinetic friction is a smaller constant $\\mu_k N$.',
    size: 'md',
  }
})()

/** Part 3: four friction FBD examples. */
export const frictionFbdCasesFig: LessonFigureSpec = (() => {
  const cell = (x0: number, title: string, sub: string, forces: Parameters<typeof fbd>[2], extra = '') =>
    text(x0 + 62, 20, title, { size: 11, bold: true }) + text(x0 + 62, 34, sub, { size: 10, cls: 'fig-muted' }) + fbd(x0 + 62, 125, forces) + extra
  const s =
    cell(0, '1. Pushed right,', 'sliding right', [
      { ang: 90, len: 60, label: 'N' },
      { ang: 270, len: 60, label: 'W' },
      { ang: 0, len: 46, label: 'F', cls: 'fig-accent' },
      { ang: 180, len: 30, label: 'f_k', cls: 'fig-accent-2' },
    ]) +
    divider(126, 230) +
    cell(128, '2. Sliding right,', 'no push (slowing)', [
      { ang: 90, len: 60, label: 'N' },
      { ang: 270, len: 60, label: 'W' },
      { ang: 180, len: 30, label: 'f_k', cls: 'fig-accent-2' },
    ]) +
    divider(254, 230) +
    cell(256, '3. Box on a truck', 'speeding up forward', [
      { ang: 90, len: 60, label: 'N' },
      { ang: 270, len: 60, label: 'W' },
      { ang: 0, len: 32, label: 'f_s', cls: 'fig-accent-2' },
    ], vec([288, 214], 0, 40, { label: 'a', cls: 'fig-muted', w: 1.4 })) +
    divider(382, 230) +
    cell(384, '4. Block at rest', 'on a ramp (30°)', [
      { ang: 120, len: 52, label: 'N' },
      { ang: 270, len: 60, label: 'W' },
      { ang: 30, len: 30, label: 'f_s', cls: 'fig-accent-2' },
    ], line(...tipOf([446, 125], 210, 60), ...tipOf([446, 125], 30, 56), { w: 1, dash: '4 3', cls: 'fig-muted' }))
  return {
    svg: svg(510, 230, s),
    alt: 'Four dot force diagrams. 1, block pushed right and sliding right: N up, W down, applied force F right, kinetic friction f k left. 2, block sliding right with no push: N up, W down, only f k to the left, so it slows down. 3, box riding on a truck that speeds up forward (acceleration to the right): N up, W down, static friction f s pointing forward, to the right. 4, block at rest on a 30 degree ramp: N perpendicular to the ramp, W straight down, static friction f s pointing up the ramp.',
    caption: 'Friction is parallel to the surface and opposes sliding, or the *tendency* to slide. In case 3 that means static friction points forward.',
    size: 'lg',
  }
})()

/** Part 4: pulling up at 30° vs pushing down at 30° (20 kg, 80 N, μk = 0.25). */
export const pullVsPushFig: LessonFigureSpec = (() => {
  const k = 0.42 // px per newton
  const panel = (x0: number, title: string, pull: boolean) => {
    const P: Pt = [x0 + 110, 150]
    const N = pull ? 160 : 240
    const f = pull ? 40 : 60
    return (
      panelTitle(x0 + 8, title) +
      fbd(P[0], P[1], [
        { ang: 90, len: N * k, label: `N = ${N} N`, lx: P[0] + 46, ly: P[1] - N * k + 12 },
        { ang: 270, len: 200 * k, label: 'mg = 200 N' },
        { ang: pull ? 30 : -30, len: 80 * k, label: 'F = 80 N', cls: 'fig-accent' },
        { ang: 180, len: f * k, label: `f_k = ${f} N`, cls: 'fig-accent-2' },
      ]) +
      angleArc(P[0], P[1], 20, pull ? 0 : -30, pull ? 30 : 0, '', {})
    )
  }
  return {
    svg: svg(500, 268, panel(0, 'Pull up at 30°', true), divider(250, 268), panel(250, 'Push down at 30°', false)),
    alt: 'Two dot force diagrams for a 20 kilogram box moving right on a rough floor, mu k = 0.25. Left, pulling with F = 80 N at 30 degrees above horizontal: N = 160 N up, mg = 200 N down, friction f k = 40 N left. Right, pushing with F = 80 N at 30 degrees below horizontal: N = 240 N up, mg = 200 N down, friction f k = 60 N left. Arrows are to one scale, so the normal force and friction are visibly larger when pushing down.',
    caption: 'Pulling up lifts some weight off the floor ($N = mg - F\\sin\\theta$); pushing down presses harder ($N = mg + F\\sin\\theta$), so friction grows.',
    size: 'lg',
  }
})()

/** Part 5: the two graphical methods for μ. */
export const frictionGraphsFig: LessonFigureSpec[] = [
  (() => {
    const g = plot({ x: 46, y: 26, w: 220, h: 140, xr: [0, 10], yr: [0, 6], xLabel: 'N', yLabel: 'f', xTicks: [], yTicks: [] })
    const s =
      g.svg +
      g.seg([[0, 0], [10, 5]]) +
      [2, 4, 6, 8].map((n) => g.pt(n, n / 2, { r: 3.5 })).join('') +
      line(g.X(4), g.Y(2), g.X(8), g.Y(2), { w: 1.2, dash: '3 3', cls: 'fig-accent-2' }) +
      line(g.X(8), g.Y(2), g.X(8), g.Y(4), { w: 1.2, dash: '3 3', cls: 'fig-accent-2' }) +
      g.label(6, 2, 'ΔN', { dy: 16, cls: 'fig-accent-2' }) +
      g.label(8, 3, 'Δf', { dx: 8, anchor: 'start', cls: 'fig-accent-2' }) +
      g.label(2.6, 4.6, 'slope = Δf / ΔN = μ', { size: 12, cls: 'fig-accent' })
    return {
      svg: svg(300, 200, s),
      alt: 'Graph of friction f versus normal force N: data points lie on a straight line through the origin. A slope triangle marks a run of delta N and a rise of delta f; the slope delta f over delta N equals the coefficient of friction mu.',
      caption: '$f$ vs. $N$: a line through the origin; slope $= \\mu$.',
      size: 'sm' as const,
    }
  })(),
  (() => {
    const g = plot({ x: 46, y: 26, w: 220, h: 150, xr: [0, 10], yr: [-3, 7], xLabel: 'F/m', yLabel: 'a', xTicks: [], yTicks: [] })
    const s =
      g.svg +
      g.seg([[0, -2], [9, 7]]) +
      g.pt(0, -2, { cls: 'fig-accent-2' }) +
      g.label(0, -2, 'intercept = −μ_kg', { dx: 10, dy: 4, anchor: 'start', cls: 'fig-accent-2', size: 12 }) +
      g.label(5.2, 5.6, 'slope = 1', { size: 12, cls: 'fig-accent', anchor: 'end' })
    return {
      svg: svg(300, 205, s),
      alt: 'Graph of acceleration a versus F over m: a straight line with slope 1 that crosses the a axis below zero, at a = minus mu k g. The intercept gives the kinetic friction coefficient.',
      caption: '$a$ vs. $F/m$: slope 1, intercept $-\\mu_k g$.',
      size: 'sm' as const,
    }
  })(),
]

// ── Motion graphs ───────────────────────────────────────────────────────

/** Part 1: straight x-t lines and the worked slope example. */
export const xtLinesFig: LessonFigureSpec[] = [
  (() => {
    const g = plot({ x: 40, y: 24, w: 230, h: 150, xr: [0, 10], yr: [0, 10], xLabel: 't', yLabel: 'x', xTicks: [], yTicks: [] })
    const s =
      g.svg +
      g.seg([[0, 1], [5, 9.5]], { cls: 'fig-accent' }) +
      g.label(5, 9.5, 'steep +: fast, + direction', { dx: 6, anchor: 'start', size: 10, cls: 'fig-accent' }) +
      g.seg([[0, 1], [10, 5]], { cls: 'fig-accent' }) +
      g.label(10, 5, 'gentle +: slow', { dy: -8, anchor: 'end', size: 10, cls: 'fig-accent' }) +
      g.seg([[0, 8], [10, 2.5]], { cls: 'fig-accent-2' }) +
      g.label(10, 2.5, 'negative: − direction', { dy: 16, anchor: 'end', size: 10, cls: 'fig-accent-2' }) +
      g.seg([[0, 6.5], [10, 6.5]], { cls: '', w: 2 }) +
      g.label(10, 6.5, 'flat: at rest', { dy: -7, anchor: 'end', size: 10 })
    return {
      svg: svg(320, 205, s),
      alt: 'Position versus time graph with four straight lines: a steep rising line (fast motion in the positive direction), a gently rising line (slow motion in the positive direction), a falling line (motion in the negative direction), and a horizontal line (at rest).',
      caption: 'Slope of $x$-$t$ = velocity.',
      size: 'sm' as const,
    }
  })(),
  (() => {
    const g = plot({ x: 40, y: 24, w: 230, h: 150, xr: [0, 5], yr: [0, 16], xLabel: 't (s)', yLabel: 'x (m)', xTicks: [1, 2, 3, 4, 5], yTicks: [2, 4, 6, 8, 10, 12, 14, 16], grid: true })
    const s =
      g.svg +
      g.seg([[0, 2], [5, 17]], { cls: 'fig-accent' }) +
      g.pt(0, 2) +
      g.pt(4, 14) +
      line(g.X(0), g.Y(2), g.X(4), g.Y(2), { w: 1.4, dash: '4 3', cls: 'fig-accent-2' }) +
      line(g.X(4), g.Y(2), g.X(4), g.Y(14), { w: 1.4, dash: '4 3', cls: 'fig-accent-2' }) +
      g.label(2, 2, 'Δt = 4 s', { dy: 15, cls: 'fig-accent-2', size: 11 }) +
      g.label(4, 8, 'Δx = 12 m', { dx: 6, anchor: 'start', cls: 'fig-accent-2', size: 11 }) +
      g.label(1.4, 12, 'v = 12/4 = 3 m/s', { size: 11, cls: 'fig-accent' })
    return {
      svg: svg(320, 205, s),
      alt: 'Position versus time graph of a straight line through (0 s, 2 m) and (4 s, 14 m). A slope triangle shows a run of 4 s and a rise of 12 m, so the velocity is 12 over 4 = 3 meters per second.',
      caption: 'The worked example: $v = \\Delta x/\\Delta t = 3$ m/s.',
      size: 'sm' as const,
    }
  })(),
]

/** Part 1: curved x-t graph with a secant (average v) and a tangent (instantaneous v). */
export const tangentSecantFig: LessonFigureSpec = (() => {
  const f = (t: number) => 0.09 * t * t + 0.5
  const g = plot({ x: 44, y: 24, w: 260, h: 160, xr: [0, 10], yr: [0, 10], xLabel: 't', yLabel: 'x', xTicks: [], yTicks: [] })
  const t1 = 2
  const t2 = 8
  const tm = 6
  const slope = 0.18 * tm
  const s =
    g.svg +
    g.curve(f, 0, 10) +
    g.seg([[t1, f(t1)], [t2, f(t2)]], { cls: 'fig-muted', w: 1.8, dash: '6 4' }) +
    g.seg([[tm - 2.8, f(tm) - 2.8 * slope], [tm + 2.6, f(tm) + 2.6 * slope]], { cls: 'fig-accent-2', w: 1.8 }) +
    g.pt(t1, f(t1), { cls: 'fig-muted' }) +
    g.pt(t2, f(t2), { cls: 'fig-muted' }) +
    g.pt(tm, f(tm), { cls: 'fig-accent-2' }) +
    g.label(4.6, 4.4, 'secant: average v', { size: 11, cls: 'fig-muted', anchor: 'end' }) +
    g.label(4.9, 1.3, 'tangent: v at this instant', { size: 10.5, cls: 'fig-accent-2', anchor: 'start' })
  return {
    svg: svg(330, 210, s),
    alt: 'A position versus time graph that curves upward (concave up), so the object is speeding up in the positive direction. A dashed secant line joins two points on the curve; its slope is the average velocity between those times. A solid tangent line touches the curve at a single point; its slope is the instantaneous velocity at that moment.',
    caption: 'Concave-up $x$-$t$: velocity increasing. Secant slope = average velocity; tangent slope = instantaneous velocity.',
    size: 'md',
  }
})()

/** Part 2: v-t slope (acceleration) and area (displacement). */
export const vtSlopeAreaFig: LessonFigureSpec[] = [
  (() => {
    const g = plot({ x: 40, y: 24, w: 230, h: 150, xr: [0, 7], yr: [0, 18], xLabel: 't (s)', yLabel: 'v (m/s)', xTicks: [1, 2, 3, 4, 5, 6], yTicks: [4, 8, 12, 16], grid: true })
    const s =
      g.svg +
      g.seg([[0, 4], [6, 16]]) +
      line(g.X(0), g.Y(4), g.X(6), g.Y(4), { w: 1.4, dash: '4 3', cls: 'fig-accent-2' }) +
      line(g.X(6), g.Y(4), g.X(6), g.Y(16), { w: 1.4, dash: '4 3', cls: 'fig-accent-2' }) +
      g.label(3, 4, 'Δt = 6 s', { dy: 15, cls: 'fig-accent-2', size: 11 }) +
      g.label(6, 10, 'Δv = 12', { dx: 6, anchor: 'start', cls: 'fig-accent-2', size: 11 }) +
      g.label(2, 13, 'a = 12/6 = 2 m/s²', { size: 11, cls: 'fig-accent' })
    return {
      svg: svg(330, 205, s),
      alt: 'Velocity versus time graph: a straight line from 4 meters per second at t = 0 to 16 meters per second at t = 6 s. A slope triangle shows delta v = 12 over delta t = 6 s, so the acceleration is 2 meters per second squared.',
      caption: 'Slope of $v$-$t$ = acceleration: $a = 2\\ \\text{m/s}^2$.',
      size: 'sm' as const,
    }
  })(),
  (() => {
    const g = plot({ x: 40, y: 24, w: 230, h: 150, xr: [0, 6], yr: [0, 7], xLabel: 't (s)', yLabel: 'v (m/s)', xTicks: [1, 2, 3, 4, 5], yTicks: [1, 2, 3, 4, 5, 6], grid: true })
    const s =
      g.svg +
      g.area(() => 5, 0, 4) +
      g.seg([[0, 5], [4, 5]]) +
      g.label(2, 2.5, 'area = 5 × 4 = 20 m', { size: 11, cls: 'fig-accent' })
    return {
      svg: svg(330, 205, s),
      alt: 'Velocity versus time graph: a horizontal line at 5 meters per second from t = 0 to t = 4 s. The rectangle under it is shaded; its area, 5 times 4 = 20 m, is the displacement.',
      caption: 'Area under $v$-$t$ = displacement: $\\Delta x = 20$ m.',
      size: 'sm' as const,
    }
  })(),
]

/** Part 2: v-t graph crossing the time axis; positive and negative areas. */
export const vtCrossingFig: LessonFigureSpec = (() => {
  const g = plot({ x: 44, y: 22, w: 260, h: 170, xr: [0, 8], yr: [-6, 8], xLabel: 't', yLabel: 'v', xTicks: [], yTicks: [] })
  const f = (t: number) => 6 - 1.5 * t
  const s =
    g.svg +
    g.area(f, 0, 4, { cls: 'fig-accent' }) +
    g.area(f, 4, 7.5, { cls: 'fig-accent-2' }) +
    g.curve(f, 0, 7.5, { cls: '' }) +
    g.pt(4, 0) +
    g.label(4, 0, 'v = 0: stops, then reverses', { dx: 6, dy: -26, anchor: 'start', size: 11 }) +
    g.label(1.4, 1.8, '+ area', { size: 12, cls: 'fig-accent' }) +
    g.label(5.8, -1.6, '− area', { size: 12, cls: 'fig-accent-2' }) +
    g.label(1.2, -4.6, 'net Δx = (+ area) + (− area)', { size: 11, anchor: 'start' })
  return {
    svg: svg(330, 215, s),
    alt: 'Velocity versus time graph of a straight line with negative slope that starts above the time axis and crosses it. The triangle above the axis, before the crossing, is shaded as positive area (positive displacement). The triangle below the axis, after the crossing, is shaded as negative area (negative displacement). At the crossing, v = 0: the object stops for an instant and reverses direction.',
    caption: 'Area above the axis counts positive, area below counts negative; the crossing point is a turnaround.',
    size: 'md',
  }
})()

/** Part 3: a-t areas give Δv (rectangle and triangle examples). */
export const atAreaFig: LessonFigureSpec[] = [
  (() => {
    const g = plot({ x: 40, y: 24, w: 230, h: 140, xr: [0, 6], yr: [0, 4], xLabel: 't (s)', yLabel: 'a (m/s²)', xTicks: [1, 2, 3, 4, 5], yTicks: [1, 2, 3], grid: true })
    const s = g.svg + g.area(() => 3, 0, 5) + g.seg([[0, 3], [5, 3]]) + g.label(2.5, 1.5, 'Δv = 3 × 5 = 15 m/s', { size: 11, cls: 'fig-accent' })
    return {
      svg: svg(330, 195, s),
      alt: 'Acceleration versus time graph: a horizontal line at 3 meters per second squared from t = 0 to t = 5 s, with the rectangle under it shaded. Its area, 3 times 5 = 15 meters per second, is the change in velocity.',
      caption: 'Constant $a$: rectangle, $\\Delta v = 15$ m/s.',
      size: 'sm' as const,
    }
  })(),
  (() => {
    const g = plot({ x: 40, y: 24, w: 230, h: 140, xr: [0, 5], yr: [0, 7], xLabel: 't (s)', yLabel: 'a (m/s²)', xTicks: [1, 2, 3, 4], yTicks: [2, 4, 6], grid: true })
    const s = g.svg + g.area((t) => 1.5 * t, 0, 4) + g.seg([[0, 0], [4, 6]]) + g.label(2.9, 1.2, 'Δv = ½(4)(6) = 12 m/s', { size: 11, cls: 'fig-accent' })
    return {
      svg: svg(330, 195, s),
      alt: 'Acceleration versus time graph: a line rising from 0 at t = 0 to 6 meters per second squared at t = 4 s, with the triangle under it shaded. Its area, one half times 4 times 6 = 12 meters per second, is the change in velocity.',
      caption: 'Changing $a$: triangle, $\\Delta v = 12$ m/s.',
      size: 'sm' as const,
    }
  })(),
]

/** Three aligned graphs (x, v, a) sharing one time axis. */
function motionStack(o: {
  tMax: number
  x: { f: (t: number) => number; yr: [number, number]; ticks?: number[] }
  v: { f: (t: number) => number; yr: [number, number]; ticks?: number[] }
  a: { f: (t: number) => number; yr: [number, number]; ticks?: number[]; segs?: Pt[][] }
  tTicks?: number[]
  units?: boolean
  marks?: number[]
  extra?: (gx: ReturnType<typeof plot>, gv: ReturnType<typeof plot>, ga: ReturnType<typeof plot>) => string
}): string {
  const W = 260
  const mk = (y: number, yr: [number, number], ticks: number[] | undefined, lab: string, xl: string) =>
    plot({ x: 56, y, w: W, h: 70, xr: [0, o.tMax], yr, xLabel: xl, yLabel: lab, xTicks: o.tTicks ?? [], yTicks: ticks ?? [], noNumbers: !ticks })
  const u = o.units ?? false
  const gx = mk(22, o.x.yr, o.x.ticks, u ? 'x (m)' : 'x', u ? 't (s)' : 't')
  const gv = mk(130, o.v.yr, o.v.ticks, u ? 'v (m/s)' : 'v', u ? 't (s)' : 't')
  const ga = mk(238, o.a.yr, o.a.ticks, u ? 'a (m/s²)' : 'a', u ? 't (s)' : 't')
  let s = gx.svg + gv.svg + ga.svg + gx.curve(o.x.f, 0, o.tMax) + gv.curve(o.v.f, 0, o.tMax) + (o.a.segs ? o.a.segs.map((sg) => ga.seg(sg)).join('') : ga.curve(o.a.f, 0, o.tMax, { n: 400 }))
  for (const m of o.marks ?? []) s += line(gx.X(m), 22, gx.X(m), 318, { w: 1, dash: '3 4', cls: 'fig-muted' })
  if (o.extra) s += o.extra(gx, gv, ga)
  return s
}

/** Part 4: constant acceleration seen three ways. */
export const graphChainFig: LessonFigureSpec = {
  svg: svg(
    360,
    340,
    motionStack({
      tMax: 10,
      x: { f: (t) => 0.08 * t * t, yr: [0, 9] },
      v: { f: (t) => 0.16 * t, yr: [0, 1.8] },
      a: { f: () => 0.16, yr: [0, 0.25] },
      extra: (gx, gv, ga) =>
        gx.label(3.5, 5.5, 'parabola', { size: 11, cls: 'fig-accent' }) +
        gv.label(3, 1.2, 'straight line', { size: 11, cls: 'fig-accent' }) +
        ga.label(5, 0.16, 'horizontal line', { dy: -8, size: 11, cls: 'fig-accent' }),
    }),
  ),
  alt: 'Three stacked graphs sharing one time axis, for constant positive acceleration from rest. Top, position versus time: a concave-up parabola. Middle, velocity versus time: a straight line rising from zero. Bottom, acceleration versus time: a horizontal line. Going down, each graph is the slope of the one above it; going up, each is the area under the one below.',
  caption: 'Down the stack: take the slope. Up the stack: take the area.',
  size: 'md',
}

/** Part 5: ball thrown upward (up = +). */
export const thrownBallGraphsFig: LessonFigureSpec = {
  svg: svg(
    360,
    340,
    motionStack({
      tMax: 4,
      x: { f: (t) => 20 * t - 5 * t * t, yr: [0, 24] },
      v: { f: (t) => 20 - 10 * t, yr: [-24, 24] },
      a: { f: () => -10, yr: [-14, 6] },
      marks: [2],
      extra: (gx, gv, ga) =>
        gx.label(2, 20, 'top: slope = 0', { dy: -8, size: 10 }) +
        gv.label(0, 20, '+v_0', { dx: -6, anchor: 'end', size: 10 }) +
        gv.label(4, -20, '−v_0', { dx: 4, dy: 14, anchor: 'end', size: 10 }) +
        gv.label(2, 0, 'v = 0', { dx: 6, dy: -6, anchor: 'start', size: 10 }) +
        ga.label(0, -10, '−g', { dx: -6, anchor: 'end', size: 10 }),
    }),
  ),
  alt: 'Three stacked graphs for a ball thrown straight up and caught at the launch height, with up taken as positive. Top, position versus time: a downward-opening parabola whose peak is at the moment the ball is highest. Middle, velocity versus time: a straight line from +v0 down through zero (at the same moment as the peak) to minus v0. Bottom, acceleration versus time: a horizontal line at minus g for the whole flight, including the top.',
  caption: 'At the top, $v = 0$ but $a = -g$ still. A dashed line marks that instant on all three graphs.',
  size: 'md',
}

/** Part 5: the three-phase car trip. */
export const carTripGraphsFig: LessonFigureSpec = (() => {
  const x = (t: number) => (t <= 10 ? 1.5 * t * t : t <= 30 ? 150 + 30 * (t - 10) : 750 + 30 * (t - 30) - 1.5 * (t - 30) ** 2)
  const v = (t: number) => (t <= 10 ? 3 * t : t <= 30 ? 30 : 30 - 3 * (t - 30))
  const a = (t: number) => (t < 10 ? 3 : t < 30 ? 0 : -3)
  return {
    svg: svg(
      380,
      340,
      motionStack({
        tMax: 40,
        units: true,
        tTicks: [10, 20, 30, 40],
        x: { f: x, yr: [0, 900], ticks: [300, 600, 900] },
        v: { f: v, yr: [0, 36], ticks: [10, 20, 30] },
        a: { f: a, yr: [-4, 4], ticks: [-3, 3], segs: [[[0, 3], [10, 3]], [[10, 0], [30, 0]], [[30, -3], [40, -3]]] },
        marks: [10, 30],
      }),
    ),
    alt: 'Three stacked graphs of a car trip, aligned in time. Velocity: rises in a straight line from 0 to 30 meters per second over 0 to 10 s, stays flat at 30 meters per second from 10 to 30 s, then falls in a straight line to 0 at 40 s. Acceleration: +3 meters per second squared from 0 to 10 s, 0 from 10 to 30 s, minus 3 from 30 to 40 s. Position: a concave-up curve to 150 m at 10 s, a straight line to 750 m at 30 s, then a concave-down curve leveling off at 900 m at 40 s.',
    caption: 'Total displacement = area under $v$-$t$: $150 + 600 + 150 = 900$ m.',
    size: 'md',
  }
})()

// ── One- and two-dimensional motion ─────────────────────────────────────

/** 1D motion Part 1: positions on a number line with the origin at a mailbox. */
export const numberLineFig: LessonFigureSpec = (() => {
  const X = (m: number) => 200 + m * 3.2
  let ticks = ''
  for (let m = -40; m <= 60; m += 10) ticks += line(X(m), 96, X(m), 104, { w: 1.2 }) + text(X(m), 120, (m > 0 ? '+' : '') + m, { size: 10 })
  const car = (m: number, cls: 'fig-accent' | 'fig-accent-2') =>
    `<g class="${cls}"><rect x="${X(m) - 16}" y="62" width="32" height="14" rx="3" fill="currentColor" fill-opacity="0.25" stroke="currentColor" stroke-width="1.5"/><circle cx="${X(m) - 9}" cy="79" r="4" fill="currentColor"/><circle cx="${X(m) + 9}" cy="79" r="4" fill="currentColor"/></g>`
  const s =
    arrow(X(-45), 100, X(66), 100, { w: 1.6, head: 8 }) +
    text(X(66), 90, 'x (m)', { size: 11, anchor: 'end' }) +
    ticks +
    rect(X(0) - 6, 66, 12, 10, { w: 1.4 }) +
    line(X(0), 76, X(0), 96, { w: 1.4 }) +
    text(X(0), 56, 'mailbox (origin)', { size: 11 }) +
    car(50, 'fig-accent') +
    text(X(50), 46, 'x = +50 m', { size: 12, cls: 'fig-accent', italic: true }) +
    car(-30, 'fig-accent-2') +
    text(X(-30), 46, 'x = −30 m', { size: 12, cls: 'fig-accent-2', italic: true }) +
    vec([X(2), 150], 0, X(8) - X(2), { cls: 'fig-accent', w: 2 }) +
    dot(X(2), 150, 3) +
    text(X(5), 142, 'Δx = 8 − 2 = +6 m', { size: 11, cls: 'fig-accent', anchor: 'start' }) +
    text(X(2), 166, 'runner: x_i = 2 m to x_f = 8 m', { size: 10, cls: 'fig-muted', anchor: 'start' })
  return {
    svg: svg(420, 180, s),
    alt: 'A horizontal number line in meters from minus 40 to plus 60, with the origin at a mailbox. A car 50 m to the right of the mailbox is at x = +50 m; a car 30 m to the left is at x = minus 30 m. Below the line, an arrow from x = 2 m to x = 8 m shows a runner\'s displacement of +6 m.',
    caption: 'Position is measured from the chosen origin; displacement $\\Delta x = x_f - x_i$ is the arrow from start to finish.',
    size: 'md',
  }
})()

/** World-to-pixel helper for trajectories: metres, y up. */
const world = (ox: number, oy: number, k: number) => (x: number, y: number): Pt => [ox + x * k, oy - y * k]

/** Projectile Part 1: horizontal launch, strobe positions and velocity components. */
export const horizontalLaunchFig: LessonFigureSpec = (() => {
  const g = 10
  const v0 = 8
  const H = 20
  const P = world(50, 220, 9)
  const kv = 3.2 // px per m/s
  let s = ground(30, 330, 220) + line(30, P(0, H)[1], 50, P(0, H)[1], { w: 2 }) + line(30, P(0, H)[1], 30, 220, { w: 1.2, cls: 'fig-muted' })
  const ts = [0, 0.4, 0.8, 1.2, 1.6, 2.0]
  s += polyline(ts.map((t) => P(v0 * t, H - 0.5 * g * t * t)).concat([]), { w: 0 })
  const path: Pt[] = []
  for (let t = 0; t <= 2.0001; t += 0.05) path.push(P(v0 * t, H - 0.5 * g * t * t))
  s += polyline(path, { w: 1.2, dash: '4 3', cls: 'fig-muted' })
  for (const t of ts) {
    const p = P(v0 * t, H - 0.5 * g * t * t)
    s += circle(p[0], p[1], 5, { fill: 'solid', cls: 'fig-accent' })
  }
  for (const t of [0, 0.8, 1.6]) {
    const p = P(v0 * t, H - 0.5 * g * t * t)
    s += vec(p, 0, v0 * kv, { cls: 'fig-accent', w: 1.8, label: t === 0 ? 'v_x' : '', head: 7 })
    if (t > 0) s += vec(p, 270, g * t * kv, { cls: 'fig-accent-2', w: 1.8, label: t < 1 ? 'v_y' : '', head: 7, lx: p[0] - 12, ly: p[1] + g * t * kv * 0.6 })
  }
  // even horizontal spacing marks along the top
  for (const t of ts) s += line(P(v0 * t, 0)[0], 228, P(v0 * t, 0)[0], 234, { w: 1.2, cls: 'fig-muted' })
  s += text(190, 250, 'equal Δx in equal times (v_x constant)', { size: 11, cls: 'fig-muted' })
  return {
    svg: svg(360, 262, s),
    alt: 'A ball launched horizontally off a ledge, shown at equal time intervals. The dots are evenly spaced horizontally but drop farther in each successive interval, tracing a downward-curving parabola. At three of the dots, velocity components are drawn: the horizontal component v x is the same length every time, while the downward vertical component v y grows longer as the ball falls.',
    caption: 'Horizontal: constant $v_x$, even spacing. Vertical: free fall from $v_{0y} = 0$, so $v_y$ grows and the drops get bigger.',
    size: 'md',
  }
})()

/** Projectile Part 2: launch velocity components. */
export const launchComponentsFig: LessonFigureSpec = (() => {
  const O: Pt = [70, 190]
  const v = 170
  const th = 40
  const tip = tipOf(O, th, v)
  const s =
    arrow(O[0] - 20, O[1], 330, O[1], { w: 1.2, head: 7, cls: 'fig-muted' }) +
    arrow(O[0], O[1] + 10, O[0], 40, { w: 1.2, head: 7, cls: 'fig-muted' }) +
    vec(O, th, v, { label: 'v_0', w: 2.6 }) +
    vec(O, 0, v * Math.cos((th * Math.PI) / 180), { cls: 'fig-accent', dash: '6 3', w: 2 }) +
    line(tip[0], O[1], tip[0], tip[1], { w: 2, dash: '6 3', cls: 'fig-accent-2' }) +
    vec([tip[0], O[1]], 90, v * Math.sin((th * Math.PI) / 180), { cls: 'fig-accent-2', w: 2 }) +
    text((O[0] + tip[0]) / 2, O[1] + 20, 'v_{0x} = v_0 cos θ', { size: 13, cls: 'fig-accent', italic: true }) +
    text(tip[0] + 10, (O[1] + tip[1]) / 2 + 4, 'v_{0y} = v_0 sin θ', { size: 13, cls: 'fig-accent-2', italic: true, anchor: 'start' }) +
    angleArc(O[0], O[1], 40, 0, th, 'θ', { lr: 52 })
  return {
    svg: svg(380, 220, s),
    alt: 'A launch velocity arrow v0 drawn from the origin at angle theta above the horizontal. A dashed horizontal arrow along the x axis is the component v0x = v0 cos theta; a vertical arrow from the end of that component up to the tip of v0 is v0y = v0 sin theta. The three arrows form a right triangle with v0 as the hypotenuse.',
    caption: 'Cosine goes with the side next to $\\theta$ (horizontal); sine goes with the side opposite $\\theta$ (vertical).',
    size: 'md',
  }
})()

/** Projectile Part 5: velocity vectors at key points of a symmetric trajectory. */
export const projectileVelocitiesFig: LessonFigureSpec = (() => {
  const g = 10
  const v0 = 20
  const th = (50 * Math.PI) / 180
  const vx = v0 * Math.cos(th)
  const vy0 = v0 * Math.sin(th)
  const T = (2 * vy0) / g
  const P = world(40, 175, 8)
  const kv = 3
  const path: Pt[] = []
  for (let i = 0; i <= 80; i++) {
    const t = (T * i) / 80
    path.push(P(vx * t, vy0 * t - 0.5 * g * t * t))
  }
  let s = ground(20, 400, 175) + polyline(path, { w: 1.6, dash: '5 4', cls: 'fig-muted' })
  const labels = ['launch', '', 'top', '', 'landing']
  ;[0, 0.25, 0.5, 0.75, 1].forEach((f, i) => {
    const t = T * f
    const vy = vy0 - g * t
    const p = P(vx * t, vy0 * t - 0.5 * g * t * t)
    s += vec(p, 0, vx * kv, { cls: 'fig-accent', w: 1.8, head: 7 })
    if (Math.abs(vy) > 0.01) s += vec(p, vy > 0 ? 90 : 270, Math.abs(vy) * kv, { cls: 'fig-accent-2', w: 1.8, head: 7 })
    const ang = (Math.atan2(vy, vx) * 180) / Math.PI
    s += vec(p, ang, Math.hypot(vx, vy) * kv, { w: 2.2, head: 8 })
    s += circle(p[0], p[1], 4.5, { fill: 'solid' })
    if (labels[i]) s += text(i === 0 ? p[0] - 6 : i === 4 ? p[0] + 6 : p[0], i === 2 ? p[1] - 14 : i === 4 ? p[1] - 10 : p[1] + 20, labels[i], { size: 11, cls: 'fig-muted', anchor: i === 0 ? 'end' : i === 4 ? 'start' : 'middle' })
  })
  s +=
    text(20, 22, 'v (total)', { size: 11, anchor: 'start' }) +
    text(20, 38, 'v_x (same everywhere)', { size: 11, cls: 'fig-accent', anchor: 'start' }) +
    text(20, 54, 'v_y (changes)', { size: 11, cls: 'fig-accent-2', anchor: 'start' })
  return {
    svg: svg(420, 230, s),
    alt: 'A symmetric projectile path from launch to landing at the same height, with velocity drawn at five points: launch, halfway up, the top, halfway down, and landing. At every point the horizontal component v x is the same length. The vertical component v y points up and shrinks on the way up, is zero at the top (where the velocity is purely horizontal and the speed is smallest), then points down and grows on the way down. The landing velocity has the same size as the launch velocity, mirrored below the horizontal.',
    caption: 'Only $v_y$ changes. At the top $v_y = 0$, so the speed there is just $v_0\\cos\\theta$; landing speed equals launch speed on flat ground.',
    size: 'lg',
  }
})()

/** 2D motion Part 4: dropped ball vs horizontally launched ball (same times, same heights). */
export const dropVsLaunchFig: LessonFigureSpec = (() => {
  const g = 10
  const v0 = 9
  const H = 20
  const P = world(90, 222, 9)
  const ts = [0, 0.5, 1.0, 1.5, 2.0]
  let s = ground(30, 350, 222)
  for (const t of ts) {
    const y = H - 0.5 * g * t * t
    const a = P(0, y)
    const b = P(3 + v0 * t, y)
    s += line(a[0], a[1], b[0], b[1], { w: 1, dash: '2 3', cls: 'fig-muted' })
    s += circle(a[0], a[1], 5, { fill: 'solid', cls: 'fig-accent-2' })
    s += circle(b[0], b[1], 5, { fill: 'solid', cls: 'fig-accent' })
    if (t < 2) s += text(a[0] - 12, a[1] + 4, `t = ${t.toFixed(1)} s`, { size: 10, cls: 'fig-muted', anchor: 'end' })
  }
  s +=
    text(P(0, 0)[0] - 12, P(0, 0)[1] - 6, 't = 2.0 s', { size: 10, cls: 'fig-muted', anchor: 'end' }) +
    text(P(0, H)[0], P(0, H)[1] - 14, 'A: dropped', { size: 11, cls: 'fig-accent-2' }) +
    text(P(3, H)[0] + 14, P(0, H)[1] - 14, 'B: launched sideways', { size: 11, cls: 'fig-accent', anchor: 'start' }) +
    vec([P(3, H)[0] + 8, P(0, H)[1]], 0, 30, { cls: 'fig-accent', w: 1.6, head: 7 }) +
    text(190, 246, 'same height at every instant, so they land together', { size: 11, cls: 'fig-muted' })
  return {
    svg: svg(370, 256, s),
    alt: 'Strobe positions of two balls released at the same moment from the same height: ball A dropped straight down and ball B launched horizontally. At each time, t = 0 to 2.0 s in steps of 0.5 s, a dotted horizontal line connects the two balls, showing they are always at the same height even though B also moves sideways. Both reach the ground at the same time.',
    caption: 'Horizontal motion does not change the fall: both balls have $v_{0y} = 0$ and $a_y = -g$.',
    size: 'md',
  }
})()

/** 2D motion Part 1: 10 m/s at 60° and its components. */
export const vectorComponentsFig: LessonFigureSpec = (() => {
  const k = 16 // px per m/s
  const O: Pt = [60, 190]
  let grid = ''
  for (let i = 0; i <= 7; i++) grid += line(O[0] + i * k, 30, O[0] + i * k, O[1], { w: 0.6 })
  for (let j = 0; j <= 10; j++) grid += line(O[0], O[1] - j * k, O[0] + 7 * k, O[1] - j * k, { w: 0.6 })
  const tip = tipOf(O, 60, 10 * k)
  const s =
    `<g class="fig-muted">${grid}</g>` +
    arrow(O[0], O[1], O[0] + 7 * k + 16, O[1], { w: 1.4, head: 7 }) +
    arrow(O[0], O[1], O[0], 22, { w: 1.4, head: 7 }) +
    text(O[0] + 7 * k + 18, O[1] + 4, 'x', { size: 12, italic: true, anchor: 'start' }) +
    text(O[0] + 8, 26, 'y', { size: 12, italic: true, anchor: 'start' }) +
    vec(O, 0, 5 * k, { cls: 'fig-accent', w: 2.4 }) +
    vec([tip[0], O[1]], 90, 8.66 * k, { cls: 'fig-accent-2', w: 2.4 }) +
    vec(O, 60, 10 * k, { w: 2.6 }) +
    text(O[0] + 2.5 * k, O[1] + 16, 'v_x = 5 m/s', { size: 12, cls: 'fig-accent' }) +
    text(tip[0] + 8, O[1] - 4.3 * k, 'v_y = 8.66 m/s', { size: 12, cls: 'fig-accent-2', anchor: 'start' }) +
    text(O[0] + 1.2 * k, O[1] - 6 * k, 'v = 10 m/s', { size: 12, anchor: 'end' }) +
    angleArc(O[0], O[1], 28, 0, 60, '60°', { lr: 40, size: 11 })
  return {
    svg: svg(320, 215, s),
    alt: 'On a grid where each square is 1 meter per second, a velocity vector of 10 meters per second points 60 degrees above the positive x axis. Its horizontal component, 5 meters per second, runs along the x axis; its vertical component, 8.66 meters per second, rises from the end of the horizontal component to the tip of the vector.',
    caption: 'Grid squares are 1 m/s. $v_x = 10\\cos 60° = 5$ m/s and $v_y = 10\\sin 60° = 8.66$ m/s.',
    size: 'md',
  }
})()

/** 2D motion Part 2: tip-to-tail addition and Δv by subtraction. */
export const vectorAddSubtractFig: LessonFigureSpec[] = [
  (() => {
    const O: Pt = [40, 170]
    const A = tipOf(O, 20, 130)
    const B = tipOf(A, 75, 95)
    const Rang = (Math.atan2(O[1] - B[1], B[0] - O[0]) * 180) / Math.PI
    const s =
      vec(O, 20, 130, { label: 'A', cls: 'fig-accent', w: 2.4, lx: (O[0] + A[0]) / 2 + 6, ly: (O[1] + A[1]) / 2 + 20 }) +
      vec(A, 75, 95, { label: 'B', cls: 'fig-accent-2', w: 2.4, lx: (A[0] + B[0]) / 2 + 14, ly: (A[1] + B[1]) / 2 + 4 }) +
      vec(O, Rang, Math.hypot(B[0] - O[0], B[1] - O[1]), { label: 'R = A + B', w: 2.6, lx: (O[0] + B[0]) / 2 - 40, ly: (O[1] + B[1]) / 2 }) +
      dot(O[0], O[1], 3) +
      text(A[0] + 6, A[1] + 16, 'tail of B at tip of A', { size: 10, cls: 'fig-muted', anchor: 'start' })
    return {
      svg: svg(300, 200, s),
      alt: 'Tip-to-tail vector addition. Vector A points up and to the right at a shallow angle. Vector B starts at the tip of A and points steeply upward. The resultant R runs from the tail of A to the tip of B, closing the triangle.',
      caption: 'Tip-to-tail: $\\vec{R}$ runs from the tail of $\\vec{A}$ to the tip of $\\vec{B}$.',
      size: 'sm' as const,
    }
  })(),
  (() => {
    const O: Pt = [70, 165]
    const vi = tipOf(O, 15, 120)
    const vf = tipOf(O, 80, 115)
    const dAng = (Math.atan2(vi[1] - vf[1], vf[0] - vi[0]) * 180) / Math.PI
    const s =
      vec(O, 15, 120, { label: 'v_i', cls: 'fig-accent', w: 2.4 }) +
      vec(O, 80, 115, { label: 'v_f', cls: 'fig-accent', w: 2.4 }) +
      vec(vi, dAng, Math.hypot(vf[0] - vi[0], vf[1] - vi[1]), { label: 'Δv = v_f − v_i', cls: 'fig-accent-2', w: 2.4, lx: (vi[0] + vf[0]) / 2 + 52, ly: (vi[1] + vf[1]) / 2 }) +
      dot(O[0], O[1], 3)
    return {
      svg: svg(300, 200, s),
      alt: 'Vector subtraction for a change in velocity. The initial velocity v i and the final velocity v f are drawn from the same starting point, at different angles but similar lengths. The change in velocity, delta v = v f minus v i, is the arrow from the tip of v i to the tip of v f. It is long even though the two speeds are nearly equal, because the direction changed.',
      caption: 'Same tail: $\\Delta\\vec{v}$ points from the tip of $\\vec{v}_i$ to the tip of $\\vec{v}_f$.',
      size: 'sm' as const,
    }
  })(),
]

// ── Circular motion and gravitation ─────────────────────────────────────

/** UCM Part 3: velocity tangent and acceleration inward at four points (counterclockwise). */
export const ucmArrowsFig: LessonFigureSpec = (() => {
  const C: Pt = [180, 130]
  const R = 80
  let s = circle(C[0], C[1], R, { w: 1.4, dash: '5 4', cls: 'fig-muted' }) + dot(C[0], C[1], 3) + text(C[0] + 8, C[1] + 16, 'center', { size: 10, cls: 'fig-muted', anchor: 'start' })
  for (const ang of [0, 90, 180, 270]) {
    const p = tipOf(C, ang, R)
    s += vec(p, ang + 90, 52, { label: ang === 0 ? 'v' : '', cls: 'fig-accent', w: 2.2 })
    s += vec(p, ang + 180, 36, { label: ang === 0 ? 'a_c' : '', cls: 'fig-accent-2', w: 2.2, lx: ang === 0 ? p[0] - 22 : undefined, ly: ang === 0 ? p[1] - 8 : undefined })
    s += circle(p[0], p[1], 6, { fill: 'solid' })
  }
  // direction-of-travel arc arrow
  const a1 = tipOf(C, 30, R + 18)
  const a2 = tipOf(C, 60, R + 18)
  s += `<path d="M${a1[0].toFixed(1)},${a1[1].toFixed(1)} A${R + 18},${R + 18} 0 0 0 ${a2[0].toFixed(1)},${a2[1].toFixed(1)}" fill="none" stroke="currentColor" stroke-width="1.4" class="fig-muted"/>` + arrow(...tipOf(C, 55, R + 18), ...a2, { w: 1.4, head: 7, cls: 'fig-muted' }) + text(...(tipOf(C, 45, R + 34) as Pt), 'counterclockwise', { size: 10, cls: 'fig-muted', anchor: 'start' })
  return {
    svg: svg(360, 260, s),
    alt: 'An object moving counterclockwise around a circle, shown at four points. At each point the velocity v (blue) is tangent to the circle: up at the right side, left at the top, down at the left side, right at the bottom. The centripetal acceleration a c (red) always points from the object toward the center, so it is perpendicular to the velocity at every point.',
    caption: '$\\vec{v}$ is tangent; $\\vec{a}_c$ points to the center; they are always $90°$ apart.',
    size: 'md',
  }
})()

/** UCM Part 4: position, velocity and acceleration at one instant; straight-line exit if the string breaks. */
export const ucmThreeArrowsFig: LessonFigureSpec = (() => {
  const C: Pt = [140, 125]
  const R = 90
  const th = -35
  const p = tipOf(C, th, R)
  const s =
    circle(C[0], C[1], R, { w: 1.4, dash: '5 4', cls: 'fig-muted' }) +
    dot(C[0], C[1], 3) +
    vec(C, th, R - 7, { label: 'r (position)', w: 2, lx: (C[0] + p[0]) / 2 + 30, ly: (C[1] + p[1]) / 2 - 14 }) +
    vec(p, th + 90, 70, { label: 'v', cls: 'fig-accent', w: 2.4 }) +
    vec(tipOf(p, th - 90, 10), th + 180, 40, { label: 'a_c', cls: 'fig-accent-2', w: 2.4, lx: p[0] + 8, ly: p[1] + 32 }) +
    line(...tipOf(p, th + 90, 70), ...tipOf(p, th + 90, 160), { w: 1.4, dash: '6 4', cls: 'fig-accent' }) +
    text(tipOf(p, th + 90, 150)[0] - 8, tipOf(p, th + 90, 150)[1] + 4, 'path if the string breaks', { size: 10, cls: 'fig-accent', anchor: 'end' }) +
    circle(p[0], p[1], 6, { fill: 'solid' })
  return {
    svg: svg(380, 255, s),
    alt: 'An object on a counterclockwise circle with the center marked. Three arrows at the object: the position vector r from the center out to the object, the velocity v tangent to the circle, and the centripetal acceleration a c pointing back toward the center, opposite r and perpendicular to v. A dashed straight line continues along the tangent line, showing the straight path the object would follow if the string broke.',
    caption: '$\\vec{a}_c$ points opposite $\\vec{r}$. With no inward force the object leaves along the tangent, in a straight line.',
    size: 'md',
  }
})()

/** UCM Part 5: tangential and centripetal components of acceleration (speeding up). */
export const nonUniformAccelFig: LessonFigureSpec = (() => {
  const C: Pt = [140, 150]
  const R = 100
  const th = 30
  const p = tipOf(C, th, R)
  const ac = 60
  const at = 42
  const tot = Math.hypot(ac, at)
  const phi = (Math.atan2(at, ac) * 180) / Math.PI
  const s =
    path(`M${tipOf(C, -20, R).map((n) => n.toFixed(1)).join(',')} A${R},${R} 0 0 0 ${tipOf(C, 110, R).map((n) => n.toFixed(1)).join(',')}`, { w: 1.4, dash: '5 4', cls: 'fig-muted' }) +
    dot(C[0], C[1], 3) +
    line(...C, ...p, { w: 1, dash: '3 3', cls: 'fig-muted' }) +
    vec(p, th + 180, ac, { label: 'a_c', cls: 'fig-accent-2', w: 2.2, lx: tipOf(p, th + 180, ac)[0] + 4, ly: tipOf(p, th + 180, ac)[1] + 18 }) +
    vec(p, th + 90, at, { label: 'a_t', cls: 'fig-accent', w: 2.2 }) +
    vec(p, th + 180 - phi, tot, { label: 'a_{total}', w: 2.6, lx: tipOf(p, th + 180 - phi, tot)[0] - 30, ly: tipOf(p, th + 180 - phi, tot)[1] - 6 }) +
    angleArc(p[0], p[1], 30, th + 180 - phi, th + 180, 'φ', { lr: 40 }) +
    circle(p[0], p[1], 5.5, { fill: 'solid' })
  return {
    svg: svg(330, 220, s),
    alt: 'An object on a circular path that is speeding up. At the object, the centripetal component a c points toward the center and the tangential component a t points along the velocity, tangent to the path. The total acceleration is the diagonal of the right triangle they form, tilted from the radius by an angle phi toward the direction of motion.',
    caption: 'Speeding up: $a_t$ points along $\\vec{v}$. $a_{\\text{total}} = \\sqrt{a_c^2 + a_t^2}$ and $\\tan\\phi = a_t/a_c$.',
    size: 'md',
  }
})()

/** Centripetal Part 3: car on a flat curve (rear view) and its force diagram. */
export const flatCurveFig: LessonFigureSpec = (() => {
  const car =
    ground(20, 220, 170) +
    rect(70, 120, 90, 38, { fill: 'bg', w: 1.8 }) +
    rect(88, 100, 54, 22, { fill: 'bg', w: 1.6 }) +
    circle(88, 162, 8, { fill: 'solid' }) +
    circle(142, 162, 8, { fill: 'solid' }) +
    vec([60, 60], 180, 40, { cls: 'fig-muted', w: 1.4 }) +
    text(64, 52, 'center of the curve', { size: 10, cls: 'fig-muted', anchor: 'start' }) +
    text(115, 200, 'rear view of the car', { size: 10, cls: 'fig-muted' })
  const P: Pt = [330, 125]
  const d =
    panelTitle(255, 'Forces on the car') +
    fbd(P[0], P[1], [
      { ang: 90, len: 70, label: 'N = mg' },
      { ang: 270, len: 70, label: 'mg' },
      { ang: 180, len: 56, label: 'f_s', cls: 'fig-accent-2' },
    ]) +
    text(P[0] - 28, P[1] + 22, 'toward center', { size: 10, cls: 'fig-accent-2', anchor: 'end' })
  return {
    svg: svg(440, 225, car, divider(240, 225), d),
    alt: 'Left: rear view of a car on a flat road; the center of the curve is to the left. Right: dot force diagram of the car: normal force N up and weight mg down, equal in size, and static friction f s pointing horizontally to the left, toward the center of the curve. Friction is the only horizontal force, so it supplies the centripetal force.',
    caption: 'On a flat curve, static friction toward the center is the centripetal force: $f_s = mv^2/r$.',
    size: 'lg',
  }
})()

/** Centripetal Part 3: conical pendulum and the components of tension. */
export const conicalPendulumFig: LessonFigureSpec = (() => {
  const piv: Pt = [130, 30]
  const L = 150
  const th = 30
  const bob = tipOf(piv, 270 + th, L)
  const cy = bob[1]
  const r = bob[0] - piv[0]
  const k = 0.75
  const Tlen = 100 * k / Math.cos((th * Math.PI) / 180)
  const s =
    ground(80, 180, 30, { below: false }) +
    ellipse(piv[0], cy, r, 18, { w: 1.2, dash: '5 4', cls: 'fig-muted' }) +
    line(piv[0], piv[1], piv[0], cy, { w: 1, dash: '3 3', cls: 'fig-muted' }) +
    line(...piv, ...bob, { w: 1.6 }) +
    angleArc(piv[0], piv[1], 36, 270, 270 + th, 'θ', { lr: 46 }) +
    line(piv[0], cy, bob[0], cy, { w: 1, cls: 'fig-muted' }) +
    text((piv[0] + bob[0]) / 2, cy + 14, 'r', { size: 12, italic: true }) +
    text((piv[0] + bob[0]) / 2 + 12, (piv[1] + cy) / 2, 'L', { size: 12, italic: true, anchor: 'start' }) +
    circle(bob[0], bob[1], 8, { fill: 'solid' })
  const P: Pt = [340, 125]
  const Ttip = tipOf(P, 90 + th, Tlen)
  const d =
    panelTitle(262, 'Forces on the ball') +
    vec(P, 90 + th, Tlen, { label: 'T' }) +
    vec(P, 270, 100 * k, { label: 'mg' }) +
    vec(P, 90, 100 * k, { cls: 'fig-accent', dash: '5 3', w: 1.8 }) +
    vec(P, 180, Tlen * Math.sin((th * Math.PI) / 180), { cls: 'fig-accent-2', dash: '5 3', w: 1.8 }) +
    line(Ttip[0], Ttip[1], P[0], Ttip[1], { w: 1, dash: '2 3', cls: 'fig-muted' }) +
    line(Ttip[0], Ttip[1], Ttip[0], P[1], { w: 1, dash: '2 3', cls: 'fig-muted' }) +
    text(P[0] + 8, P[1] - 100 * k + 6, 'T cos θ = mg', { size: 11, cls: 'fig-accent', anchor: 'start', italic: true }) +
    text(Ttip[0] - 4, P[1] + 18, 'T sin θ = mv²/r', { size: 11, cls: 'fig-accent-2', anchor: 'middle', italic: true }) +
    dot(P[0], P[1], 4.5)
  return {
    svg: svg(440, 230, s, divider(245, 230), d),
    alt: 'Left: a conical pendulum. A ball hangs from a string of length L attached to the ceiling; the string makes angle theta with the vertical, and the ball moves in a horizontal circle of radius r directly below the attachment point. Right: force diagram of the ball: tension T along the string, up and toward the center, and weight mg down. Dashed components of T: T cos theta straight up, equal to mg, and T sin theta horizontal toward the center of the circle, equal to m v squared over r.',
    caption: 'Vertical: $T\\cos\\theta = mg$. Horizontal (toward the center): $T\\sin\\theta = mv^2/r$.',
    size: 'lg',
  }
})()

/** Centripetal Part 4: inside a vertical loop, top and bottom. */
export const verticalLoopFig: LessonFigureSpec = (() => {
  const C: Pt = [150, 135]
  const R = 85
  const top = tipOf(C, 90, R)
  const bot = tipOf(C, 270, R)
  const s =
    circle(C[0], C[1], R, { w: 2.2 }) +
    dot(C[0], C[1], 3) +
    text(C[0] - 8, C[1] + 4, 'center', { size: 10, cls: 'fig-muted', anchor: 'end' }) +
    // top: N and mg both down, toward center
    vec([top[0] - 8, top[1] + 6], 270, 30, { label: 'N', cls: 'fig-accent', lx: top[0] - 20, ly: top[1] + 40 }) +
    vec([top[0] + 8, top[1] + 6], 270, 46, { label: 'mg', lx: top[0] + 24, ly: top[1] + 52 }) +
    circle(top[0], top[1] + 6, 6, { fill: 'solid' }) +
    text(top[0], top[1] - 12, 'TOP: N + mg = mv²/r', { size: 11 }) +
    // bottom: N up (long), mg down
    vec([bot[0], bot[1] - 6], 90, 76, { label: 'N', cls: 'fig-accent', lx: bot[0] + 14, ly: bot[1] - 66 }) +
    vec([bot[0], bot[1] - 6], 270, 46, { label: 'mg', lx: bot[0] + 22, ly: bot[1] + 34 }) +
    circle(bot[0], bot[1] - 6, 6, { fill: 'solid' }) +
    text(bot[0] + 64, bot[1] + 4, 'BOTTOM: N − mg = mv²/r', { size: 11, anchor: 'start' })
  return {
    svg: svg(420, 270, s),
    alt: 'A vertical loop with the center marked. At the top, a rider inside the loop has two downward forces, both toward the center: the normal force N from the track and the weight mg; N is shorter than mg here. At the bottom, the normal force N points up toward the center and is much longer than the downward weight mg.',
    caption: 'At the bottom $N = mg + mv^2/r$ (feel heavier); at the top $N = mv^2/r - mg$ (feel lighter). Arrows are not to scale.',
    size: 'md',
  }
})()

/** Centripetal Part 5: frictionless banked curve. */
export const bankedCurveFig: LessonFigureSpec = (() => {
  const th = 25
  const A: Pt = [40, 200]
  const B: Pt = tipOf(A, th, 270)
  const road = polygon([A, B, [B[0], A[1]]], { fill: 'tint', opacity: 0.08, w: 1.8 })
  const carC = tipOf(tipOf(A, th, 150), 90 + th, 15)
  const k = 0.8
  const N = 100 * k / Math.cos((th * Math.PI) / 180)
  const Ntip = tipOf(carC, 90 + th, N)
  const s =
    road +
    angleArc(A[0], A[1], 40, 0, th, 'θ', { lr: 52 }) +
    block(carC[0], carC[1], 54, 30, th) +
    vec(carC, 90 + th, N, { label: 'N' }) +
    vec(carC, 270, 100 * k, { label: 'mg' }) +
    vec(carC, 90, 100 * k, { cls: 'fig-accent', dash: '5 3', w: 1.8 }) +
    vec(carC, 180, N * Math.sin((th * Math.PI) / 180), { cls: 'fig-accent-2', dash: '5 3', w: 1.8 }) +
    line(Ntip[0], Ntip[1], carC[0], Ntip[1], { w: 1, dash: '2 3', cls: 'fig-muted' }) +
    line(Ntip[0], Ntip[1], Ntip[0], carC[1], { w: 1, dash: '2 3', cls: 'fig-muted' }) +
    text(carC[0] + 8, carC[1] - 100 * k + 4, 'N cos θ = mg', { size: 11, cls: 'fig-accent', anchor: 'start', italic: true }) +
    text(carC[0] - 50, carC[1] + 18, 'N sin θ = mv²/r', { size: 11, cls: 'fig-accent-2', anchor: 'end', italic: true }) +
    vec([110, 232], 180, 60, { cls: 'fig-muted', w: 1.4 }) +
    text(114, 236, 'center of the curve', { size: 10, cls: 'fig-muted', anchor: 'start' })
  return {
    svg: svg(340, 245, s),
    alt: 'Cross-section of a road banked at angle theta: the center of the curve is to the left and the road rises toward the outside (right). A car sits on the slope. Its two forces: the normal force N, perpendicular to the road and so tilted toward the center, and the weight mg straight down. Dashed components of N: N cos theta straight up, balancing mg, and N sin theta horizontal, toward the center, supplying the centripetal force. No friction is drawn because the car is at the design speed.',
    caption: 'At the design speed the tilted normal force does both jobs: $N\\cos\\theta = mg$ and $N\\sin\\theta = mv^2/r$, so $\\tan\\theta = v^2/(rg)$.',
    size: 'md',
  }
})()

/** Gravitation Part 3: circular orbit, gravity as the centripetal force. */
export const orbitFig: LessonFigureSpec = (() => {
  const C: Pt = [150, 125]
  const R = 95
  const th = 35
  const p = tipOf(C, th, R)
  const s =
    circle(C[0], C[1], R, { w: 1.4, dash: '5 4', cls: 'fig-muted' }) +
    circle(C[0], C[1], 28, { fill: 'tint', opacity: 0.25, w: 1.6, cls: 'fig-accent' }) +
    text(C[0], C[1] + 5, 'M', { size: 14, italic: true }) +
    line(...C, ...p, { w: 1, dash: '3 3', cls: 'fig-muted' }) +
    text(...(tipOf(C, th + 10, R * 0.62) as Pt), 'r', { size: 13, italic: true }) +
    vec(p, th + 90, 60, { label: 'v', cls: 'fig-accent', w: 2.4 }) +
    vec(p, th + 180, 44, { label: 'F_g = GMm/r²', cls: 'fig-accent-2', w: 2.4, lx: p[0] + 46, ly: p[1] + 44 }) +
    circle(p[0], p[1], 6, { fill: 'solid' }) +
    text(p[0] + 10, p[1] + 4, 'm', { size: 13, italic: true, anchor: 'start' })
  return {
    svg: svg(330, 250, s),
    alt: 'A satellite of mass m in a circular orbit of radius r around a planet of mass M at the center. The satellite\'s velocity v is tangent to the orbit; the gravitational force F g = G M m over r squared points from the satellite toward the planet\'s center and is the only force acting.',
    caption: 'Gravity is the centripetal force: $GMm/r^2 = mv^2/r$, so $v = \\sqrt{GM/r}$.',
    size: 'md',
  }
})()

// ── Work and energy ─────────────────────────────────────────────────────

/** Work Part 1: force at angle θ to the displacement; sign of work. */
export const workAngleFig: LessonFigureSpec = (() => {
  const cell = (x0: number, title: string, ang: number, note: string, cls: 'fig-accent' | 'fig-accent-2' | '') => {
    const P: Pt = [x0 + 55, 120]
    return (
      text(x0 + 80, 22, title, { size: 12, bold: true }) +
      block(P[0], P[1], 36, 28) +
      vec([P[0] - 10, P[1] + 38], 0, 90, { label: 'd', cls: 'fig-muted', w: 1.6 }) +
      vec(P, ang, 70, { label: 'F', cls: cls || undefined, w: 2.4 }) +
      (ang !== 0 && ang !== 180 ? angleArc(P[0], P[1], 24, 0, ang, 'θ', { lr: 34 }) : '') +
      text(x0 + 80, 196, note, { size: 11, cls: cls || undefined })
    )
  }
  const s =
    cell(0, '0 ≤ θ < 90°', 35, 'W > 0', 'fig-accent') +
    divider(165, 210) +
    cell(168, 'θ = 90°', 90, 'W = 0', '') +
    divider(333, 210) +
    cell(336, '90° < θ ≤ 180°', 145, 'W < 0', 'fig-accent-2')
  return {
    svg: svg(500, 210, s),
    alt: 'Three panels, each with a box moving to the right (displacement d) and a force F at angle theta to the displacement. Left: F points up and forward at an angle less than 90 degrees, so the work is positive. Middle: F points straight up, perpendicular to d, so the work is zero. Right: F points up and backward at an angle greater than 90 degrees, so the work is negative.',
    caption: '$W = Fd\\cos\\theta$: only the part of $F$ along $\\vec{d}$ does work, and its sign sets the sign of $W$.',
    size: 'lg',
  }
})()

/** Work Part 4 example: 10 kg box pulled 8 m by 60 N at 30°, μk = 0.3. */
export const workBoxFig: LessonFigureSpec = (() => {
  const k = 0.9
  const P: Pt = [150, 130]
  const s =
    fbd(P[0], P[1], [
      { ang: 30, len: 60 * k, label: 'F = 60 N', cls: 'fig-accent' },
      { ang: 90, len: 70 * k, label: 'N = 70 N' },
      { ang: 270, len: 100 * k, label: 'mg = 100 N' },
      { ang: 180, len: 21 * k + 6, label: 'f_k = 21 N', cls: 'fig-accent-2' },
    ]) +
    angleArc(P[0], P[1], 22, 0, 30) +
    vec([60, 255], 0, 180, { label: 'd = 8 m', cls: 'fig-muted', w: 1.6, italic: false }) +
    lines(300, 70, ['W_F = +416 J', 'W_f = −168 J', 'W_N = 0', 'W_g = 0'], { size: 12, anchor: 'start', gap: 22 }) +
    text(300, 166, 'W_{net} = +248 J', { size: 12, anchor: 'start' }) +
    line(296, 146, 400, 146, { w: 1, cls: 'fig-muted' })
  return {
    svg: svg(420, 272, s),
    alt: 'Dot force diagram of a 10 kilogram box pulled 8 m to the right. The pull F = 60 N points 30 degrees above horizontal; N = 70 N points up; the weight mg = 100 N points down; kinetic friction f k = 21 N points left. A displacement arrow d = 8 m points right. A list gives the work by each force: the pull +416 J, friction minus 168 J, the normal force 0, gravity 0, for a net work of +248 J.',
    caption: 'Forces perpendicular to $\\vec{d}$ ($N$, $mg$) do no work; friction, opposite $\\vec{d}$, does negative work.',
    size: 'md',
  }
})()

/** GPE Part 2: three paths from A to B; gravity's work depends only on Δh. */
export const pathIndependenceFig: LessonFigureSpec = (() => {
  const A: Pt = [70, 200]
  const B: Pt = [280, 60]
  const wig: Pt[] = []
  for (let i = 0; i <= 60; i++) {
    const t = i / 60
    wig.push([A[0] + (B[0] - A[0]) * t + 40 * Math.sin(t * Math.PI * 3), A[1] + (B[1] - A[1]) * t - 30 * Math.sin(t * Math.PI)])
  }
  const s =
    line(30, A[1], 340, A[1], { w: 1, dash: '4 3', cls: 'fig-muted' }) +
    line(30, B[1], 340, B[1], { w: 1, dash: '4 3', cls: 'fig-muted' }) +
    text(26, A[1] + 4, 'h_1', { size: 12, anchor: 'end', italic: true }) +
    text(26, B[1] + 4, 'h_2', { size: 12, anchor: 'end', italic: true }) +
    polyline([A, [A[0], B[1]], B], { w: 2.2, cls: 'fig-accent' }) +
    text(A[0] - 6, 130, '1', { size: 13, bold: true, cls: 'fig-accent', anchor: 'end' }) +
    line(...A, ...B, { w: 2.2, cls: 'fig-accent-2' }) +
    text(190, 150, '2', { size: 13, bold: true, cls: 'fig-accent-2' }) +
    polyline(wig, { w: 2, dash: '6 3' }) +
    text(250, 150, '3', { size: 13, bold: true }) +
    dot(A[0], A[1], 5) +
    dot(B[0], B[1], 5) +
    text(A[0], A[1] + 18, 'A', { size: 13, bold: true }) +
    text(B[0] + 10, B[1] - 8, 'B', { size: 13, bold: true, anchor: 'start' }) +
    dblArrowV(330, A[1], B[1])
  return {
    svg: svg(380, 225, s),
    alt: 'Points A at height h1 and B at the higher height h2, joined by three different paths: path 1 goes straight up and then across, path 2 is a straight diagonal ramp, and path 3 is a winding curve. A double arrow on the right marks the height difference between the two levels.',
    caption: 'Every path gives $W_g = -mg(h_2 - h_1)$: only the vertical change matters.',
    size: 'md',
  }
})()

function dblArrowV(x: number, y1: number, y2: number): string {
  return arrow(x, y1, x, y2, { both: true, w: 1.4, head: 7, cls: 'fig-muted' }) + text(x - 6, (y1 + y2) / 2 + 4, 'Δh', { size: 12, anchor: 'end', cls: 'fig-muted' })
}

/** One LOL pair: initial bars, then final bars, under a shared title. */
function lol(x: number, y: number, title: string, a: { title: string; bars: { label: string; value: number }[] }, b: { title: string; bars: { label: string; value: number }[] }, o: { unit?: number; maxUnits?: number; values?: boolean } = {}): string {
  const w = barChartWidth(a.bars.length, { barW: 24, gap: 10 })
  const opts = { unit: o.unit ?? 16, barW: 24, gap: 10, maxUnits: o.maxUnits ?? 5, showValues: o.values }
  return (
    (title ? text(x + w + 12, y - (o.maxUnits ?? 5) * (o.unit ?? 16) - 30, title, { size: 12, bold: true }) : '') +
    barChart(x, y, a, opts) +
    barChart(x + w + 24, y, b, opts)
  )
}

/** GPE Part 5: dropped ball. */
export const barDroppedFig: LessonFigureSpec = {
  svg: svg(
    260,
    170,
    lol(20, 130, '', { title: 'Initial (top)', bars: [{ label: 'KE', value: 0 }, { label: 'PE_g', value: 4 }] }, { title: 'Final (ground)', bars: [{ label: 'KE', value: 4 }, { label: 'PE_g', value: 0 }] }),
  ),
  alt: 'Energy bar charts for a dropped ball. Initial, at the top: KE is zero and PE g is 4 blocks tall. Final, at the ground: KE is 4 blocks tall and PE g is zero. The total height is the same before and after.',
  caption: 'The $PE_g$ bar moves into the $KE$ bar; the total is unchanged.',
  size: 'sm',
}

/** GPE Part 5: 1 kg ball thrown up at 20 m/s (one block = 50 J). */
export const barThrownFig: LessonFigureSpec = (() => {
  const opts = { unit: 18, barW: 24, gap: 10, maxUnits: 4, showValues: false }
  const w = barChartWidth(2, { barW: 24, gap: 10 })
  const charts = [
    { title: 'Ground (h = 0)', bars: [{ label: 'KE', value: 4 }, { label: 'PE_g', value: 0 }] },
    { title: 'h = 10 m', bars: [{ label: 'KE', value: 2 }, { label: 'PE_g', value: 2 }] },
    { title: 'Peak (h = 20 m)', bars: [{ label: 'KE', value: 0 }, { label: 'PE_g', value: 4 }] },
  ]
  const s = charts.map((c, i) => barChart(30 + i * (w + 50), 120, c, opts)).join('') + text(200, 162, 'one block = 50 J (total 200 J)', { size: 11, cls: 'fig-muted' })
  return {
    svg: svg(400, 172, s),
    alt: 'Three energy bar charts for a 1 kilogram ball thrown upward at 20 meters per second, where one block is 50 J. At the ground: KE 4 blocks (200 J), PE g 0. At h = 10 m: KE 2 blocks and PE g 2 blocks (100 J each). At the peak, h = 20 m: KE 0 and PE g 4 blocks (200 J). The total is 200 J in every chart.',
    caption: 'Halfway up, the bars are equal: 100 J of $KE$ and 100 J of $PE_g$.',
    size: 'md',
  }
})()

/** GPE Part 5: block sliding down a rough ramp (one block = 10 J). */
export const barFrictionFig: LessonFigureSpec = {
  svg: svg(
    330,
    180,
    lol(
      20,
      130,
      '',
      { title: 'Top', bars: [{ label: 'KE', value: 0 }, { label: 'PE_g', value: 5 }, { label: 'E_{th}', value: 0 }] },
      { title: 'Bottom', bars: [{ label: 'KE', value: 3.27 }, { label: 'PE_g', value: 0 }, { label: 'E_{th}', value: 1.73 }] },
      { unit: 16, maxUnits: 5 },
    ) + text(160, 172, 'one block = 10 J', { size: 11, cls: 'fig-muted' }),
  ),
  alt: 'Energy bar charts for a 2 kilogram block sliding down a rough ramp, one block = 10 J. Top: PE g = 50 J, KE and thermal energy zero. Bottom: KE = 32.7 J, PE g = 0, thermal energy = 17.3 J. The two final bars add to the same 50 J.',
  caption: 'Friction turns 17.3 J into thermal energy, so only 32.7 J ends up as $KE$.',
  size: 'md',
}

/** Conservation of energy Part 3: ball dropped onto a spring (to scale, 50 px per m). */
export const springDropFig: LessonFigureSpec = (() => {
  const k = 50
  const floor = 250
  const L0 = 70 // uncompressed spring length (px)
  const top0 = floor - L0
  const x = 0.21 * k
  const panel = (x0: number, title: string, compressed: boolean) => {
    const cx = x0 + 80
    const springTop = compressed ? top0 + x : top0
    const ballY = compressed ? springTop - 10 : top0 - 2 * k - 10
    return (
      text(cx, 18, title, { size: 12, bold: true }) +
      ground(x0 + 30, x0 + 130, floor) +
      spring(cx, floor, cx, springTop, compressed ? 9 : 7, 9) +
      line(cx - 18, springTop, cx + 18, springTop, { w: 2.4 }) +
      line(x0 + 20, top0, x0 + 140, top0, { w: 1, dash: '4 3', cls: 'fig-muted' }) +
      circle(cx, ballY, 10, { fill: 'tint', opacity: 0.35, w: 1.8, cls: 'fig-accent' })
    )
  }
  const s =
    panel(0, 'Released', false) +
    arrow(40, top0 - 2 * k, 40, top0, { both: true, w: 1.3, head: 6, cls: 'fig-muted' }) +
    text(34, top0 - k + 4, '2 m', { size: 11, anchor: 'end' }) +
    text(140, top0 + 4, 'h = 0', { size: 10, cls: 'fig-muted', anchor: 'start' }) +
    divider(180, 265) +
    panel(190, 'Maximum compression', true) +
    arrow(320, top0, 320, top0 + x, { w: 1.3, head: 5, cls: 'fig-accent-2' }) +
    text(326, top0 + x / 2 + 4, 'x ≈ 0.21 m', { size: 11, anchor: 'start', cls: 'fig-accent-2' }) +
    text(326, top0 - 14, 'ball momentarily at rest', { size: 10, cls: 'fig-muted', anchor: 'start' })
  return {
    svg: svg(420, 265, s),
    alt: 'Two panels drawn to scale. Left: a 0.5 kilogram ball is released 2 m above the top of an uncompressed vertical spring; a dashed line marks the top of the spring as the reference level h = 0. Right: at maximum compression the ball is momentarily at rest on the spring, which is squeezed by x, about 0.21 m, below the reference line. The ball has fallen a total of 2 + x.',
    caption: 'From release to maximum compression the ball falls $2 + x$, and all of that $mgh$ ends up as $\\tfrac{1}{2}kx^2$.',
    size: 'md',
  }
})()

/** Conservation of energy Part 4: pendulum height h = L(1 − cos θ). */
export const pendulumHeightFig: LessonFigureSpec = (() => {
  const piv: Pt = [150, 30]
  const L = 170
  const th = 40
  const bob = tipOf(piv, 270 + th, L)
  const low: Pt = [piv[0], piv[1] + L]
  const s =
    ground(100, 200, 30, { below: false }) +
    line(...piv, ...low, { w: 1.2, dash: '4 3', cls: 'fig-muted' }) +
    line(...piv, ...bob, { w: 1.8 }) +
    angleArc(piv[0], piv[1], 40, 270, 270 + th, 'θ', { lr: 52 }) +
    path(`M${low[0]},${low[1]} A${L},${L} 0 0 0 ${bob[0].toFixed(1)},${bob[1].toFixed(1)}`, { w: 1.2, dash: '3 4', cls: 'fig-muted' }) +
    line(bob[0], bob[1], piv[0] - 10, bob[1], { w: 1, dash: '3 3', cls: 'fig-muted' }) +
    arrow(piv[0] - 30, piv[1], piv[0] - 30, bob[1], { both: true, w: 1.3, head: 6, cls: 'fig-accent' }) +
    text(piv[0] - 36, (piv[1] + bob[1]) / 2, 'L cos θ', { size: 12, anchor: 'end', italic: true, cls: 'fig-accent' }) +
    arrow(piv[0] - 30, bob[1], piv[0] - 30, low[1], { both: true, w: 1.3, head: 6, cls: 'fig-accent-2' }) +
    text(piv[0] - 36, (bob[1] + low[1]) / 2 + 4, 'h = L(1 − cos θ)', { size: 12, anchor: 'end', italic: true, cls: 'fig-accent-2' }) +
    text((piv[0] + bob[0]) / 2 + 8, (piv[1] + bob[1]) / 2, 'L', { size: 13, italic: true, anchor: 'start' }) +
    circle(bob[0], bob[1], 9, { fill: 'tint', opacity: 0.35, w: 1.8, cls: 'fig-accent' }) +
    circle(low[0], low[1], 9, { w: 1.4, dash: '3 2', cls: 'fig-muted' }) +
    text(bob[0] + 14, bob[1] + 4, 'release (v = 0)', { size: 11, anchor: 'start' }) +
    text(low[0] + 14, low[1] + 4, 'lowest point (v max)', { size: 11, anchor: 'start' })
  return {
    svg: svg(380, 225, s),
    alt: 'A pendulum of length L hangs from a pivot. It is released at angle theta from the vertical. The vertical distance from the pivot down to the release point is L cos theta; the remaining distance from the release height down to the lowest point of the swing is h = L(1 minus cos theta). The bob is at rest at release and fastest at the lowest point.',
    caption: 'The drop from release to the bottom is $h = L - L\\cos\\theta$, so $v_{\\text{bottom}} = \\sqrt{2gL(1 - \\cos\\theta)}$.',
    size: 'md',
  }
})()

/** Conservation of energy Part 7: four common AP bar-chart stories. */
export const lolScenariosFig: LessonFigureSpec = (() => {
  const opts = { unit: 12, barW: 24, gap: 10, maxUnits: 4 }
  const w = barChartWidth(4, { barW: 24, gap: 10 })
  const bars = (ke: number, pg: number, ps: number, th: number) => [
    { label: 'KE', value: ke },
    { label: 'PE_g', value: pg },
    { label: 'PE_s', value: ps },
    { label: 'ΔE_{th}', value: th },
  ]
  const x1 = 150
  const x2 = x1 + w + 40
  const row = (i: number, title: string, a: ReturnType<typeof bars>, b: ReturnType<typeof bars>) => {
    const y = 90 + i * 92
    return (
      text(10, y - 20, title, { size: 12, bold: true, anchor: 'start' }) +
      barChart(x1, y, { title: '', bars: a }, opts) +
      arrow(x1 + w + 8, y - 24, x2 - 8, y - 24, { w: 1.6, head: 7, cls: 'fig-muted' }) +
      barChart(x2, y, { title: '', bars: b }, opts)
    )
  }
  const s =
    text(x1 + w / 2, 22, 'before', { size: 12, bold: true }) +
    text(x2 + w / 2, 22, 'after', { size: 12, bold: true }) +
    row(0, 'Free fall', bars(0, 4, 0, 0), bars(4, 0, 0, 0)) +
    row(1, 'Spring launch', bars(0, 0, 4, 0), bars(4, 0, 0, 0)) +
    row(2, 'Friction stop', bars(4, 0, 0, 0), bars(0, 0, 0, 4)) +
    row(3, 'Projectile to top', bars(4, 0, 0, 0), bars(1, 3, 0, 0))
  return {
    svg: svg(x2 + w + 10, 400, s),
    alt: 'Four rows of before-and-after energy bar charts with bars KE, PE g, PE s and thermal energy. Free fall: 4 blocks of PE g become 4 blocks of KE. Spring launch on a level surface: 4 blocks of PE s become 4 blocks of KE. Friction stop: 4 blocks of KE become 4 blocks of thermal energy. Projectile from launch to the top of its path: 4 blocks of KE become 3 blocks of PE g plus 1 block of KE left over, because the horizontal velocity remains.',
    caption: 'In every story the bars before and after add to the same total.',
    size: 'lg',
  }
})()

// ── Momentum and collisions ─────────────────────────────────────────────

/** Impulse Part 4: three force-time graphs. */
export const forceTimeFig: LessonFigureSpec[] = [
  (() => {
    const g = plot({ x: 48, y: 24, w: 200, h: 120, xr: [0, 0.015], yr: [0, 1100], xLabel: 't (s)', yLabel: 'F (N)', xTicks: [0.005, 0.01], yTicks: [500, 1000], xTickFmt: (v) => v.toFixed(3) })
    const s = g.svg + g.area(() => 500, 0, 0.01) + g.seg([[0, 500], [0.01, 500], [0.01, 0]]) + g.label(0.005, 250, 'J = 5 N·s', { size: 12, cls: 'fig-accent' })
    return { svg: svg(300, 180, s), alt: 'Force versus time graph: a rectangle of height 500 N lasting from 0 to 0.01 s. Its area, the impulse, is 5 newton-seconds.', caption: 'Rectangle: $J = (500)(0.01) = 5$ N·s.', size: 'sm' as const }
  })(),
  (() => {
    const g = plot({ x: 48, y: 24, w: 200, h: 120, xr: [0, 0.015], yr: [0, 1100], xLabel: 't (s)', yLabel: 'F (N)', xTicks: [0.005, 0.01], yTicks: [500, 1000], xTickFmt: (v) => v.toFixed(3) })
    const s = g.svg + g.area((t) => 1e5 * t, 0, 0.01) + g.seg([[0, 0], [0.01, 1000], [0.01, 0]]) + g.label(0.0066, 250, 'J = 5 N·s', { size: 12, cls: 'fig-accent' })
    return { svg: svg(300, 180, s), alt: 'Force versus time graph: a triangle rising linearly from 0 to a peak of 1000 N at 0.01 s. Its area, the impulse, is one half times 1000 times 0.01 = 5 newton-seconds, the same as the rectangle with half the peak force.', caption: 'Triangle: $J = \\tfrac{1}{2}(1000)(0.01) = 5$ N·s.', size: 'sm' as const }
  })(),
  (() => {
    const g = plot({ x: 48, y: 24, w: 200, h: 130, xr: [0, 6], yr: [-7, 12], xLabel: 't (s)', yLabel: 'F (N)', xTicks: [1, 3, 4], yTicks: [-5, 5, 10], xNumbersAbove: true })
    const s =
      g.svg +
      g.area(() => 10, 0, 2) +
      g.area(() => -5, 2, 5, { cls: 'fig-accent-2' }) +
      g.seg([[0, 10], [2, 10], [2, -5], [5, -5], [5, 0]], { cls: '' }) +
      g.label(1, 4, '+20 N·s', { size: 11, cls: 'fig-accent' }) +
      g.label(2, 0, '2', { size: 11, dx: 8, dy: -6 }) +
      g.label(5, 0, '5', { size: 11, dx: 8, dy: -6 }) +
      g.label(3.5, -3.3, '−15 N·s', { size: 11, cls: 'fig-accent-2' })
    return { svg: svg(300, 190, s), alt: 'Force versus time graph: +10 N from 0 to 2 s (area +20 newton-seconds above the axis), then minus 5 N from 2 to 5 s (area minus 15 newton-seconds below the axis). The total impulse is +5 newton-seconds.', caption: 'Multi-part: $J = +20 - 15 = +5$ N·s.', size: 'sm' as const }
  })(),
]

/** A ball (circle) with a mass label and an optional velocity arrow. */
function ball(x: number, y: number, r: number, label: string, v?: { len: number; label: string; ang?: number; lx?: number; ly?: number }, cls: Cls2 = 'fig-accent'): string {
  let s = circle(x, y, r, { fill: 'tint', opacity: 0.3, w: 1.8, cls }) + text(x, y + 4.5, label, { size: 11 })
  if (v && v.len !== 0) s += vec(tipOf([x, y], v.ang ?? (v.len > 0 ? 0 : 180), r + 2), v.ang ?? (v.len > 0 ? 0 : 180), Math.abs(v.len), { label: v.label, w: 2.2, cls, lx: v.lx, ly: v.ly })
  return s
}
type Cls2 = 'fig-accent' | 'fig-accent-2' | ''

/** Conservation of momentum Part 2, example 1: head-on collision. */
export const headOnFig: LessonFigureSpec = (() => {
  const k = 9 // px per m/s
  const s =
    text(14, 40, 'Before', { size: 12, bold: true, anchor: 'start' }) +
    ball(90, 34, 20, '6 kg', { len: 5 * k, label: '+5 m/s' }) +
    ball(350, 34, 17, '4 kg', { len: -3 * k, label: '−3 m/s' }, 'fig-accent-2') +
    line(14, 70, 400, 70, { w: 1, dash: '3 4', cls: 'fig-muted' }) +
    text(14, 106, 'After', { size: 12, bold: true, anchor: 'start' }) +
    ball(90, 100, 20, '6 kg', { len: 1 * k, label: '+1 m/s' }) +
    ball(260, 100, 17, '4 kg', { len: 3 * k, label: '+3 m/s' }, 'fig-accent-2') +
    text(200, 140, 'p_{before} = 30 − 12 = +18 kg·m/s;  p_{after} = 6 + 12 = +18 kg·m/s', { size: 11, cls: 'fig-muted' })
  return {
    svg: svg(410, 150, s),
    alt: 'Before and after diagram of a head-on collision, positive to the right. Before: a 6 kilogram ball moves right at +5 meters per second toward a 4 kilogram ball moving left at minus 3 meters per second. After: the 6 kilogram ball moves right at +1 meter per second and the 4 kilogram ball has reversed, moving right at +3 meters per second. Total momentum is +18 kilogram meters per second before and after.',
    caption: 'Draw both moments, pick a + direction, and give every velocity a sign.',
    size: 'md',
  }
})()

/** Conservation of momentum Part 2, example 2: perfectly inelastic. */
export const stickFig: LessonFigureSpec = (() => {
  const k = 9
  const s =
    text(14, 40, 'Before', { size: 12, bold: true, anchor: 'start' }) +
    block(110, 34, 34, 26, 0, { label: '2 kg', size: 11 }) +
    vec([129, 34], 0, 8 * k, { label: '+8 m/s', w: 2.2, cls: 'fig-accent' }) +
    block(290, 30, 58, 36, 0, { label: '6 kg', size: 11 }) +
    text(290, 62, 'at rest', { size: 10, cls: 'fig-muted' }) +
    line(14, 78, 400, 78, { w: 1, dash: '3 4', cls: 'fig-muted' }) +
    text(14, 112, 'After', { size: 12, bold: true, anchor: 'start' }) +
    block(210, 106, 92, 36, 0, { label: '8 kg (stuck)', size: 11 }) +
    vec([258, 106], 0, 2 * k, { label: '+2 m/s', w: 2.2, cls: 'fig-accent' }) +
    text(200, 146, 'KE: 64 J before, 16 J after (48 J lost)', { size: 11, cls: 'fig-muted' })
  return {
    svg: svg(410, 156, s),
    alt: 'Before and after diagram of a perfectly inelastic collision. Before: a 2 kilogram block moving right at 8 meters per second approaches a 6 kilogram block at rest. After: the blocks are stuck together as one 8 kilogram object moving right at 2 meters per second. Kinetic energy drops from 64 J to 16 J.',
    caption: 'Momentum is conserved ($16 = 8v_f$) but kinetic energy is not.',
    size: 'md',
  }
})()

/** Conservation of momentum Part 4: 2D collision, before/after and the momentum triangle. */
export const twoDCollisionFig: LessonFigureSpec = (() => {
  const k = 13 // px per kg·m/s
  const O: Pt = [250, 110]
  const p1 = tipOf(O, 30, 6 * k)
  const pT = tipOf(O, 0, 10 * k)
  const p2ang = (Math.atan2(-(pT[1] - p1[1]), pT[0] - p1[0]) * 180) / Math.PI
  const scene =
    text(14, 22, 'Before', { size: 12, bold: true, anchor: 'start' }) +
    ball(30, 60, 12, '2', { len: 5 * 12, label: '5 m/s', lx: 72, ly: 50 }) +
    ball(160, 60, 14, '3', undefined, 'fig-accent-2') +
    text(160, 90, 'at rest', { size: 10, cls: 'fig-muted' }) +
    text(14, 122, 'After', { size: 12, bold: true, anchor: 'start' }) +
    ball(60, 170, 12, '2', { len: 3 * 12, label: '3 m/s, 30° above', ang: 30, lx: 110, ly: 132 }) +
    ball(60, 210, 14, '3', { len: 1.89 * 12, label: '1.89 m/s, 32° below', ang: -32, lx: 128, ly: 240 }, 'fig-accent-2')
  const tri =
    text(O[0] + 60, 22, 'Momentum (kg·m/s)', { size: 12, bold: true }) +
    vec(O, 0, 10 * k, { label: 'p_i = 10', w: 2.4, lx: O[0] + 65, ly: O[1] + 20 }) +
    vec(O, 30, 6 * k, { label: 'p_{1f} = 6', cls: 'fig-accent', w: 2.2, lx: (O[0] + p1[0]) / 2 - 20, ly: (O[1] + p1[1]) / 2 - 6 }) +
    vec(p1, p2ang, Math.hypot(pT[0] - p1[0], pT[1] - p1[1]), { label: 'p_{2f} = 5.66', cls: 'fig-accent-2', w: 2.2, lx: (p1[0] + pT[0]) / 2 + 44, ly: (p1[1] + pT[1]) / 2 - 4 })
  return {
    svg: svg(420, 255, scene, divider(200, 255), tri),
    alt: 'Left, before: a 2 kilogram ball moves right at 5 meters per second toward a 3 kilogram ball at rest. After: the 2 kilogram ball moves at 3 meters per second, 30 degrees above the x axis; the 3 kilogram ball moves at 1.89 meters per second, 32 degrees below the x axis. Right: the momentum vectors tip to tail. The 2 kilogram ball\'s final momentum (6 kilogram meters per second at 30 degrees) plus the 3 kilogram ball\'s final momentum (5.66 at minus 32 degrees) adds to the initial momentum, 10 kilogram meters per second along +x.',
    caption: 'Momentum is a vector: the two final momenta must add, tip to tail, to $\\vec{p}_i$.',
    size: 'lg',
  }
})()

/** Collisions Part 4: momentum-time graphs of two carts during a collision. */
export const momentumTimeFig: LessonFigureSpec = (() => {
  const g = plot({ x: 54, y: 24, w: 250, h: 150, xr: [0, 10], yr: [0, 10], xLabel: 't', yLabel: 'p', xTicks: [], yTicks: [] })
  const smooth = (t: number) => (t <= 3 ? 0 : t >= 7 ? 1 : 0.5 - 0.5 * Math.cos((Math.PI * (t - 3)) / 4))
  const pA = (t: number) => 7 - 4 * smooth(t)
  const pB = (t: number) => 1 + 4 * smooth(t)
  const s =
    g.svg +
    g.curve(pA, 0, 10, { cls: 'fig-accent' }) +
    g.curve(pB, 0, 10, { cls: 'fig-accent-2' }) +
    g.curve(() => 8, 0, 10, { cls: '', dash: '6 4', w: 1.8 }) +
    line(g.X(3), g.Y(0), g.X(3), g.Y(9.5), { w: 1, dash: '3 3', cls: 'fig-muted' }) +
    line(g.X(7), g.Y(0), g.X(7), g.Y(9.5), { w: 1, dash: '3 3', cls: 'fig-muted' }) +
    g.label(5, 9.6, 'collision', { size: 10, cls: 'fig-muted' }) +
    g.label(1.5, 7, 'cart A', { dy: 16, size: 11, cls: 'fig-accent' }) +
    g.label(1.5, 1, 'cart B', { dy: -8, size: 11, cls: 'fig-accent-2' }) +
    g.label(8.5, 8, 'total', { dy: -8, size: 11 })
  return {
    svg: svg(340, 205, s),
    alt: 'Momentum versus time for two carts during a collision. Before the collision, cart A has high constant momentum and cart B low constant momentum. During the collision, cart A\'s momentum falls along an S-shaped curve while cart B\'s rises along the mirror-image curve. Afterward both are constant again. A dashed horizontal line for the total momentum stays flat throughout.',
    caption: 'Mirror-image curves: at every instant the slopes (the forces) are equal and opposite, so the total stays flat.',
    size: 'md',
  }
})()

/** Collisions Part 5 example: 2D perfectly inelastic; momentum vectors add. */
export const twoDStickFig: LessonFigureSpec = (() => {
  const k = 9
  const O: Pt = [60, 125]
  const px = tipOf(O, 0, 12 * k)
  const tot = Math.hypot(12, 10)
  const s =
    vec(O, 0, 12 * k, { label: 'p_1 = (3)(4) = 12', cls: 'fig-accent', w: 2.4, lx: O[0] + 54, ly: O[1] + 20 }) +
    vec(px, 90, 10 * k, { label: 'p_2 = (2)(5) = 10', cls: 'fig-accent-2', w: 2.4, lx: px[0] + 62, ly: px[1] - 45 }) +
    vec(O, (Math.atan2(10, 12) * 180) / Math.PI, tot * k, { label: 'p_f = 15.6 kg·m/s', w: 2.6, lx: O[0] + 20, ly: O[1] - 74 }) +
    angleArc(O[0], O[1], 34, 0, 39.8, '39.8°', { lr: 52, size: 11 }) +
    text(170, 178, 'v_f = 15.6 / 5 = 3.12 m/s at 39.8°', { size: 11, cls: 'fig-muted' })
  return {
    svg: svg(340, 190, s),
    alt: 'Momentum vector addition for the 2D sticky collision. The 3 kilogram ball\'s momentum, 12 kilogram meters per second, points along +x. The 2 kilogram ball\'s momentum, 10 kilogram meters per second, points along +y and is drawn from the tip of the first. The total, 15.6 kilogram meters per second at 39.8 degrees above the x axis, closes the right triangle; dividing by 5 kg gives 3.12 meters per second.',
    caption: 'The stuck pair carries the vector sum of the two momenta.',
    size: 'md',
  }
})()

// ── Torque and rotation ─────────────────────────────────────────────────

/** Torque Part 1: τ = rF sin θ on a rod pivoted at one end. */
export const torqueAngleFig: LessonFigureSpec = (() => {
  const piv: Pt = [50, 150]
  const L = 200
  const end = tipOf(piv, 10, L)
  const th = 60
  const fAng = 10 + th
  const F = 90
  const s =
    polygon([tipOf(piv, 100, 6), tipOf(end, 100, 6), tipOf(end, -80, 6), tipOf(piv, -80, 6)], { fill: 'tint', opacity: 0.15, w: 1.6 }) +
    circle(piv[0], piv[1], 6, { fill: 'bg', w: 2 }) +
    dot(piv[0], piv[1], 2) +
    text(piv[0] - 12, piv[1] + 4, 'pivot', { size: 10, cls: 'fig-muted', anchor: 'end' }) +
    arrow(piv[0], piv[1] + 30, end[0], end[1] + 30, { both: true, w: 1.2, head: 6, cls: 'fig-muted' }) +
    text((piv[0] + end[0]) / 2, (piv[1] + end[1]) / 2 + 46, 'r', { size: 13, italic: true }) +
    line(...end, ...tipOf(end, 10, 50), { w: 1, dash: '3 3', cls: 'fig-muted' }) +
    vec(end, fAng, F, { label: 'F', w: 2.6, cls: 'fig-accent' }) +
    vec(end, fAng - th + 90, F * Math.sin((th * Math.PI) / 180), { cls: 'fig-accent-2', w: 1.8, dash: '5 3' }) +
    text(...(tipOf(end, 100, F * 0.866 + 14) as Pt), 'F sin θ', { size: 12, cls: 'fig-accent-2', italic: true, anchor: 'end' }) +
    angleArc(end[0], end[1], 26, 10, fAng, 'θ', { lr: 36 })
  return {
    svg: svg(340, 210, s),
    alt: 'A rod pivoted at its left end. A force F acts at the right end, a distance r from the pivot, at angle theta to the rod (measured from the extension of the rod). The dashed component F sin theta is perpendicular to the rod; only this component turns the rod.',
    caption: '$\\tau = rF\\sin\\theta$: only the part of $F$ perpendicular to $\\vec{r}$ creates torque. At $\\theta = 90°$ the torque is largest.',
    size: 'md',
  }
})()

/** Torque Part 2 example: beam hinged at a wall, cable at 60°; lever arm to the line of action. */
export const leverArmFig: LessonFigureSpec = (() => {
  const k = 110 // px per metre
  const hinge: Pt = [60, 200]
  const end: Pt = [hinge[0] + 2 * k, hinge[1]]
  const th = 120 // cable pulls up and back toward the wall at 60° above the beam
  const lineEnd = tipOf(end, th, 200)
  const lineBack = tipOf(end, th + 180, 40)
  // foot of perpendicular from hinge to the line of action
  const u = [Math.cos((th * Math.PI) / 180), -Math.sin((th * Math.PI) / 180)]
  const t = (hinge[0] - end[0]) * u[0] + (hinge[1] - end[1]) * u[1]
  const foot: Pt = [end[0] + u[0] * t, end[1] + u[1] * t]
  const s =
    wallLeft(hinge[0], 40, 240) +
    rect(hinge[0], hinge[1] - 5, 2 * k, 10, { fill: 'tint', opacity: 0.15, w: 1.6 }) +
    circle(hinge[0], hinge[1], 5, { fill: 'bg', w: 2 }) +
    text(hinge[0] + 6, hinge[1] + 24, 'hinge (axis)', { size: 10, cls: 'fig-muted', anchor: 'start' }) +
    line(...lineBack, ...lineEnd, { w: 1, dash: '6 4', cls: 'fig-muted' }) +
    text(lineEnd[0] + 10, lineEnd[1] + 4, 'line of action', { size: 10, cls: 'fig-muted', anchor: 'start' }) +
    vec(end, th, 80, { label: 'F = 100 N', cls: 'fig-accent', w: 2.6, lx: end[0] + 6, ly: end[1] - 84 }) +
    angleArc(end[0], end[1], 26, th, 180, '60°', { lr: 38, size: 10 }) +
    line(...hinge, ...foot, { w: 2, cls: 'fig-accent-2' }) +
    rightAngle(foot[0], foot[1], [-u[0], -u[1]], [(hinge[0] - foot[0]) / Math.hypot(hinge[0] - foot[0], hinge[1] - foot[1]), (hinge[1] - foot[1]) / Math.hypot(hinge[0] - foot[0], hinge[1] - foot[1])], 8, 'fig-accent-2') +
    text(150, 140, 'r⊥ = 1.73 m', { size: 12, cls: 'fig-accent-2', anchor: 'end' }) +
    arrow(hinge[0], hinge[1] + 34, end[0], end[1] + 34, { both: true, w: 1.2, head: 6, cls: 'fig-muted' }) +
    text((hinge[0] + end[0]) / 2, hinge[1] + 50, 'r = 2 m', { size: 12, italic: true })
  return {
    svg: svg(380, 262, s),
    alt: 'A horizontal beam 2 m long is hinged to a wall at its left end. At the right end a cable pulls with F = 100 N, up and back toward the wall at 60 degrees above the beam. The force\'s line of action is extended as a dashed line. A red segment from the hinge meets that line at a right angle: this perpendicular distance is the lever arm, r-perp = 2 sin 60 degrees = 1.73 m.',
    caption: 'The lever arm is the perpendicular distance from the axis to the line of action: $\\tau = r_\\perp F = (1.73)(100) = 173$ N·m.',
    size: 'md',
  }
})()

function wallLeft(x: number, y1: number, y2: number): string {
  let h = ''
  for (let y = y1 + 4; y < y2; y += 9) h += `<line x1="${x}" y1="${y}" x2="${x - 7}" y2="${y - 6}" stroke="currentColor" stroke-width="1"/>`
  return line(x, y1, x, y2, { w: 1.8 }) + `<g class="fig-muted">${h}</g>`
}

/** Torque Part 4 example: 4 m, 100 N beam, hinge + cable at 30°. */
export const beamCableFig: LessonFigureSpec = (() => {
  const k = 60
  const hinge: Pt = [50, 190]
  const end: Pt = [hinge[0] + 4 * k, hinge[1]]
  const anchor = tipOf(end, 150, 4 * k / Math.cos((30 * Math.PI) / 180))
  const s =
    wallLeft(hinge[0], 30, 240) +
    line(...end, hinge[0], anchor[1], { w: 1.4 }) +
    rect(hinge[0], hinge[1] - 5, 4 * k, 10, { fill: 'tint', opacity: 0.15, w: 1.6 }) +
    circle(hinge[0], hinge[1], 5, { fill: 'bg', w: 2 }) +
    vec(end, 150, 90, { label: 'T = 100 N', cls: 'fig-accent', w: 2.4, lx: end[0] - 60, ly: end[1] - 54 }) +
    angleArc(end[0], end[1], 30, 150, 180, '30°', { lr: 42, size: 10 }) +
    vec([hinge[0] + 2 * k, hinge[1] + 5], 270, 40, { label: 'W = 100 N', lx: hinge[0] + 2 * k + 44, ly: hinge[1] + 40 }) +
    dot(hinge[0] + 2 * k, hinge[1], 3) +
    vec(hinge, 30, 50, { label: 'H (hinge)', cls: 'fig-muted', w: 1.8, dash: '4 3' }) +
    arrow(hinge[0], hinge[1] + 56, end[0], end[1] + 56, { both: true, w: 1.1, head: 6, cls: 'fig-muted' }) +
    text(end[0] - 10, hinge[1] + 72, '4 m', { size: 11, anchor: 'end' })
  return {
    svg: svg(330, 262, s),
    alt: 'A uniform 4 m beam is hinged to a wall at its left end and held horizontal by a cable from its right end up to the wall, making 30 degrees with the beam. Forces on the beam: cable tension T = 100 N along the cable, up and toward the wall; the beam\'s weight W = 100 N acting down at its center, 2 m from the hinge; and an unknown hinge force H at the wall, drawn dashed.',
    caption: 'Torques about the hinge remove $H$: $T\\sin 30° (4) = 100(2)$, so $T = 100$ N.',
    size: 'md',
  }
})()

/** Torque Part 5: see-saw balance. */
export const seesawFig: LessonFigureSpec = (() => {
  const piv: Pt = [200, 140]
  const d1 = 70
  const d2 = 140
  const s =
    polygon([piv, [piv[0] - 18, piv[1] + 34], [piv[0] + 18, piv[1] + 34]], { fill: 'tint', opacity: 0.2, w: 1.6 }) +
    ground(120, 280, piv[1] + 34) +
    rect(40, piv[1] - 6, 320, 6, { fill: 'tint', opacity: 0.2, w: 1.6 }) +
    block(piv[0] - d1, piv[1] - 26, 40, 40, 0, { label: 'm_1' }) +
    block(piv[0] + d2, piv[1] - 20, 28, 28, 0, { label: 'm_2' }) +
    vec([piv[0] - d1, piv[1]], 270, 30, { label: 'm_1g', w: 2, lx: piv[0] - d1 - 24, ly: piv[1] + 26 }) +
    vec([piv[0] + d2, piv[1]], 270, 15, { label: 'm_2g', w: 2, lx: piv[0] + d2 + 24, ly: piv[1] + 18 }) +
    arrow(piv[0] - d1, 60, piv[0], 60, { both: true, w: 1.2, head: 6, cls: 'fig-accent' }) +
    text(piv[0] - d1 / 2, 52, 'd_1', { size: 13, italic: true, cls: 'fig-accent' }) +
    arrow(piv[0], 60, piv[0] + d2, 60, { both: true, w: 1.2, head: 6, cls: 'fig-accent-2' }) +
    text(piv[0] + d2 / 2, 52, 'd_2', { size: 13, italic: true, cls: 'fig-accent-2' }) +
    line(piv[0], 64, piv[0], piv[1] - 8, { w: 1, dash: '3 3', cls: 'fig-muted' })
  return {
    svg: svg(400, 200, s),
    alt: 'A balanced see-saw on a fulcrum. The heavier mass m1 sits a short distance d1 left of the fulcrum; the lighter mass m2 sits farther out, a distance d2 to the right. Weight arrows show m1 g longer than m2 g. Here m1 is twice m2 and d2 is twice d1.',
    caption: 'Balanced when $m_1 d_1 = m_2 d_2$: the heavier person sits closer to the fulcrum.',
    size: 'md',
  }
})()

/** Torque Part 5 example: 6 m beam, fulcrum 2 m from the left. */
export const beamWeightFig: LessonFigureSpec = (() => {
  const k = 55
  const x0 = 40
  const y = 140
  const X = (m: number) => x0 + m * k
  const s =
    rect(X(0), y - 6, 6 * k, 8, { fill: 'tint', opacity: 0.2, w: 1.6 }) +
    polygon([[X(2), y + 2], [X(2) - 14, y + 30], [X(2) + 14, y + 30]], { fill: 'tint', opacity: 0.2, w: 1.6 }) +
    vec([X(0), y + 2], 270, 60, { label: '300 N', w: 2.2, lx: X(0) + 30, ly: y + 52 }) +
    vec([X(3), y + 2], 270, 24, { label: '120 N (beam)', w: 2.2, lx: X(3) + 40, ly: y + 38 }) +
    vec([X(6), y + 2], 270, 24, { label: 'F = 120 N', w: 2.2, cls: 'fig-accent', lx: X(6) - 6, ly: y + 42 }) +
    vec([X(2), y - 6], 90, 108, { label: 'fulcrum: 540 N', cls: 'fig-muted', w: 1.8, lx: X(2), ly: y - 120 }) +
    [0, 1, 2, 3, 4, 5, 6].map((m) => line(X(m), y + 76, X(m), y + 82, { w: 1, cls: 'fig-muted' }) + text(X(m), y + 94, `${m} m`, { size: 10, cls: 'fig-muted' })).join('') +
    line(X(0), y + 79, X(6), y + 79, { w: 1, cls: 'fig-muted' })
  return {
    svg: svg(420, 245, s),
    alt: 'A uniform 6 m beam on a fulcrum 2 m from its left end, with a distance scale from 0 to 6 m below. A 300 N weight hangs at the left end (2 m left of the fulcrum). The beam\'s own 120 N weight acts at its center, 3 m from the left end, 1 m right of the fulcrum. A balancing force F = 120 N pushes down at the right end, 4 m right of the fulcrum. The fulcrum pushes up with 540 N.',
    caption: 'About the fulcrum: $300(2) - 120(1) - F(4) = 0$, so $F = 120$ N. The fulcrum force has no lever arm. Arrows are to one scale.',
    size: 'md',
  }
})()

/** Rotational kinematics Part 4: rolling without slipping = translation + rotation. */
export const rollingVelocityFig: LessonFigureSpec = (() => {
  const R = 40
  const v = 34
  const panel = (cx: number, title: string, top: number, mid: number, bot: number, cls: 'fig-accent' | 'fig-accent-2' | '') => {
    const cy = 110
    let s = text(cx, 22, title, { size: 12, bold: true }) + circle(cx, cy, R, { fill: 'tint', opacity: 0.08, w: 1.8 }) + dot(cx, cy, 3) + dot(cx, cy - R, 3) + dot(cx, cy + R, 3) + line(cx - 60, cy + R, cx + 60, cy + R, { w: 1.2, cls: 'fig-muted' })
    const arr = (y: number, val: number) => (val === 0 ? '' : vec([cx, y], val > 0 ? 0 : 180, Math.abs(val), { w: 2.2, cls: cls || undefined }))
    s += arr(cy - R, top) + arr(cy, mid) + arr(cy + R, bot)
    return s
  }
  const s =
    panel(70, 'Translation', v, v, v, 'fig-accent') +
    text(140, 114, '+', { size: 20 }) +
    panel(215, 'Rotation', v, 0, -v, 'fig-accent-2') +
    text(285, 114, '=', { size: 20 }) +
    panel(375, 'Rolling', 2 * v, v, 0, '') +
    text(375 + 2 * v + 8, 74, '2v_{cm}', { size: 12, anchor: 'start', italic: true }) +
    text(375 + v + 8, 114, 'v_{cm}', { size: 12, anchor: 'start', italic: true }) +
    text(375 + 8, 170, '0 (contact point)', { size: 11, anchor: 'start' })
  return {
    svg: svg(480, 185, s),
    alt: 'Three wheels. Translation: every point, top, center and bottom, moves forward with the same velocity v cm. Rotation about the center: the top moves forward at R omega, the center is still, the bottom moves backward at R omega. Their sum, rolling without slipping: the top moves forward at 2 v cm, the center at v cm, and the contact point at the bottom is instantaneously at rest.',
    caption: 'Rolling = translation + rotation with $R\\omega = v_{\\text{cm}}$: top $2v_{\\text{cm}}$, center $v_{\\text{cm}}$, contact point 0.',
    size: 'lg',
  }
})()

// ── Springs and SHM ─────────────────────────────────────────────────────

/** Elastic PE Part 1: F = kx is a straight line (k = 200 N/m). */
export const springForceGraphFig: LessonFigureSpec = (() => {
  const g = plot({ x: 54, y: 24, w: 230, h: 140, xr: [0, 0.25], yr: [0, 50], xLabel: 'x (m)', yLabel: 'F_{applied} (N)', xTicks: [0.1, 0.2], yTicks: [20, 40], grid: true })
  const s =
    g.svg +
    g.curve((x) => 200 * x, 0, 0.24, { cls: 'fig-accent' }) +
    g.pt(0.1, 20, { cls: 'fig-accent' }) +
    g.pt(0.2, 40, { cls: 'fig-accent' }) +
    g.label(0.1, 20, '(0.1, 20)', { dx: 8, dy: 14, size: 11, anchor: 'start' }) +
    g.label(0.2, 40, '(0.2, 40)', { dx: 8, dy: 14, size: 11, anchor: 'start' }) +
    g.label(0.01, 45, 'slope = k = 200 N/m', { size: 11, anchor: 'start', cls: 'fig-accent' })
  return {
    svg: svg(340, 200, s),
    alt: 'Graph of applied force versus stretch for a spring with k = 200 N/m: a straight line through the origin, passing through 20 N at 0.1 m and 40 N at 0.2 m. The slope of the line is the spring constant.',
    caption: 'A straight line through the origin: doubling the stretch doubles the force.',
    size: 'sm',
  }
})()

/** Elastic PE Part 3: work = area under F = kx. */
export const springWorkAreaFig: LessonFigureSpec[] = [
  (() => {
    const g = plot({ x: 50, y: 24, w: 200, h: 130, xr: [0, 1.2], yr: [0, 1.2], xLabel: 'x', yLabel: 'F', xTicks: [1], yTicks: [1], noNumbers: true })
    const s =
      g.svg +
      g.area((x) => x, 0, 1) +
      g.curve((x) => x, 0, 1.12) +
      g.guide(1, 1) +
      g.label(1, 0, 'A', { dy: 16, size: 12, italic: true }) +
      g.label(0, 1, 'kA', { dx: -8, dy: 4, size: 12, italic: true, anchor: 'end' }) +
      g.label(0.68, 0.22, '½kA²', { size: 12, cls: 'fig-accent' })
    return { svg: svg(290, 185, s), alt: 'Force versus stretch line F = kx. The shaded triangle from x = 0 to x = A has base A and height kA, so its area is one half k A squared, the work done to stretch the spring by A.', caption: 'Triangle: $W = \\tfrac{1}{2}(A)(kA) = \\tfrac{1}{2}kA^2$.', size: 'sm' as const }
  })(),
  (() => {
    const g = plot({ x: 50, y: 24, w: 200, h: 130, xr: [0, 1.2], yr: [0, 1.2], xLabel: 'x', yLabel: 'F', xTicks: [0.45, 1], yTicks: [], noNumbers: true })
    const s =
      g.svg +
      g.area((x) => x, 0.45, 1) +
      g.curve((x) => x, 0, 1.12) +
      g.guide(1, 1, { toY: false }) +
      g.guide(0.45, 0.45, { toY: false }) +
      g.label(0.45, 0, 'x_1', { dy: 16, size: 12, italic: true }) +
      g.label(1, 0, 'x_2', { dy: 16, size: 12, italic: true }) +
      g.label(0.74, 0.25, 'W', { size: 13, italic: true, cls: 'fig-accent' })
    return { svg: svg(290, 185, s), alt: 'The same F = kx line with the trapezoid between x1 and x2 shaded. Its area, one half k times x2 squared minus x1 squared, is the work needed to stretch the spring further from x1 to x2.', caption: 'Trapezoid: $W = \\tfrac{1}{2}k(x_2^2 - x_1^2)$.', size: 'sm' as const }
  })(),
]

/** Elastic PE Part 4: vertical spring finds a new equilibrium. */
export const verticalSpringFig: LessonFigureSpec = (() => {
  const top = 30
  const L0 = 90
  const x0 = 40
  const ceil = (cx: number) => ground(cx - 36, cx + 36, top, { below: false })
  const s =
    ceil(70) +
    spring(70, top, 70, top + L0, 7, 8) +
    line(58, top + L0, 82, top + L0, { w: 2.2 }) +
    text(70, top + L0 + 22, 'natural length', { size: 11 }) +
    line(20, top + L0, 380, top + L0, { w: 1, dash: '4 3', cls: 'fig-muted' }) +
    ceil(220) +
    spring(220, top, 220, top + L0 + x0, 9, 8) +
    block(220, top + L0 + x0 + 16, 34, 32, 0, { label: 'm' }) +
    arrow(170, top + L0, 170, top + L0 + x0, { both: true, w: 1.3, head: 6, cls: 'fig-accent-2' }) +
    text(164, top + L0 + x0 / 2 + 4, 'x_0', { size: 13, italic: true, anchor: 'end', cls: 'fig-accent-2' }) +
    line(190, top + L0 + x0 + 16, 380, top + L0 + x0 + 16, { w: 1, dash: '2 3', cls: 'fig-accent' }) +
    text(250, top + L0 + x0 + 30, 'new equilibrium', { size: 10, anchor: 'start', cls: 'fig-accent' }) +
    text(320, 22, 'FBD at equilibrium', { size: 11, bold: true }) +
    fbd(320, 96, [
      { ang: 90, len: 44, label: 'kx_0', cls: 'fig-accent' },
      { ang: 270, len: 44, label: 'mg' },
    ])
  return {
    svg: svg(390, 230, s),
    alt: 'Left: a spring hanging from a ceiling at its natural length. Middle: the same spring with mass m attached, stretched by x0 to a new equilibrium position, marked with a dashed line. Right: the free-body diagram of the mass at equilibrium, with the spring force k x0 up equal in length to the weight mg down.',
    caption: 'At the new equilibrium $kx_0 = mg$. The mass oscillates about this line, not about the natural length.',
    size: 'md',
  }
})()

/** Elastic PE Part 5 / Energy in SHM Part 1: energy versus position. */
export const springEnergyPositionFig: LessonFigureSpec = (() => {
  const A = 1
  const p = plot({ x: 40, y: 30, w: 280, h: 150, xr: [-1.25, 1.25], yr: [0, 1.25], xLabel: 'x', yLabel: 'E', xTicks: [-1, -0.707, 0.707, 1], yTicks: [1], noNumbers: true })
  const s =
    p.svg +
    p.curve(() => 1, -A, A, { w: 2.2, dash: '6 4' }) +
    p.curve((x) => x * x, -A, A, { cls: 'fig-accent' }) +
    p.curve((x) => 1 - x * x, -A, A, { cls: 'fig-accent-2' }) +
    p.label(-1, 0, '−A', { dy: 16, size: 12 }) +
    p.label(1, 0, '+A', { dy: 16, size: 12 }) +
    p.label(-0.707, 0, '−A/√2', { dy: 16, size: 10, cls: 'fig-muted' }) +
    p.label(0.707, 0, '+A/√2', { dy: 16, size: 10, cls: 'fig-muted' }) +
    p.guide(0.707, 0.5, { toY: false }) +
    p.guide(-0.707, 0.5, { toY: false }) +
    p.label(0.3, 1, 'E = ½kA²', { dy: -8, size: 11, anchor: 'start' }) +
    p.label(0.95, 0.9, 'PE_s', { dx: 8, size: 12, anchor: 'start', cls: 'fig-accent' }) +
    p.label(-0.55, 0.7, 'KE', { dx: -10, size: 12, anchor: 'end', cls: 'fig-accent-2' })
  return {
    svg: svg(360, 215, s),
    alt: 'Energy versus position for a mass on a spring oscillating between minus A and plus A. Elastic potential energy is an upward parabola, zero at x = 0 and maximum at the turning points. Kinetic energy is the inverted parabola, maximum at x = 0 and zero at plus and minus A. Total energy is a flat dashed line at one half k A squared. The two curves cross where x = plus or minus A over root 2, where each is half the total.',
    caption: 'PE and KE trade off but always add to $\\tfrac{1}{2}kA^2$. They are equal at $x = \\pm A/\\sqrt{2}$.',
    size: 'md',
  }
})()

/** Energy in SHM Part 1: energy versus time (twice the frequency of x). */
export const springEnergyTimeFig: LessonFigureSpec = (() => {
  const T = 1
  const w = (2 * Math.PI) / T
  const px = plot({ x: 50, y: 24, w: 280, h: 60, xr: [0, 1.05], yr: [-1.2, 1.2], xLabel: 't', yLabel: 'x', xTicks: [0.25, 0.5, 0.75, 1], yTicks: [], noNumbers: true })
  const pe = plot({ x: 50, y: 120, w: 280, h: 80, xr: [0, 1.05], yr: [0, 1.2], xLabel: 't', yLabel: 'E', xTicks: [0.5, 1], yTicks: [], noNumbers: true })
  const s =
    px.svg +
    px.curve((t) => Math.cos(w * t), 0, 1) +
    pe.svg +
    pe.curve(() => 1, 0, 1, { dash: '6 4', w: 2 }) +
    pe.curve((t) => Math.cos(w * t) ** 2, 0, 1, { cls: 'fig-accent' }) +
    pe.curve((t) => Math.sin(w * t) ** 2, 0, 1, { cls: 'fig-accent-2' }) +
    pe.label(0.5, 0, 'T/2', { dy: 16, size: 11 }) +
    pe.label(1, 0, 'T', { dy: 16, size: 11 }) +
    pe.label(1, 1, 'PE', { dx: 10, dy: 4, size: 11, anchor: 'start', cls: 'fig-accent' }) +
    pe.label(0.25, 1, 'KE', { dy: -6, size: 11, cls: 'fig-accent-2' }) +
    pe.label(0.62, 1, 'total', { dy: -6, size: 11 })
  return {
    svg: svg(380, 225, s),
    alt: 'Top: position versus time, a cosine curve completing one full cycle in one period T. Bottom: energy versus time on the same time axis. Potential energy starts at its maximum and follows cosine squared; kinetic energy follows sine squared. Each completes two full cycles in one period of the position. Their sum is a flat dashed line.',
    caption: 'PE and KE each peak twice per period: their frequency is double the frequency of $x$.',
    size: 'md',
  }
})()

/** Elastic PE Part 6: spring launcher on a 30° ramp. */
export const springRampFig: LessonFigureSpec = (() => {
  const k = 60 // px per metre along the ramp
  const inc = incline(40, 230, 5.4 * k * Math.cos(Math.PI / 6), 30, { arcR: 40, label: '30°' })
  const base = inc.blockAt(0.25 * k, 14)
  const springEnd = inc.blockAt(0.25 * k + 30, 14)
  const start = inc.blockAt(0.25 * k + 30 + 9, 18)
  const stop = inc.blockAt(0.25 * k + 30 + 9 + 4 * k, 18)
  const s =
    inc.svg +
    line(...tipOf(base, 120, 9), ...tipOf(base, 300, 7), { w: 2.4 }) +
    spring(...base, ...springEnd, 6, 6) +
    circle(...start, 9, { fill: 'tint', opacity: 0.35, w: 1.8, cls: 'fig-accent' }) +
    circle(...stop, 9, { w: 1.4, dash: '3 2', cls: 'fig-accent' }) +
    arrow(...tipOf(start, 120, 26), ...tipOf(stop, 120, 26), { both: true, w: 1.3, head: 6, cls: 'fig-accent' }) +
    text(...(tipOf([(start[0] + stop[0]) / 2, (start[1] + stop[1]) / 2], 120, 42) as Pt), 'd = 4 m', { size: 12, cls: 'fig-accent' }) +
    line(stop[0] + 12, stop[1], inc.top[0] + 40, stop[1], { w: 1, dash: '3 3', cls: 'fig-muted' }) +
    line(start[0] + 12, start[1], inc.top[0] + 40, start[1], { w: 1, dash: '3 3', cls: 'fig-muted' }) +
    arrow(inc.top[0] + 30, stop[1], inc.top[0] + 30, start[1], { both: true, w: 1.3, head: 6, cls: 'fig-accent-2' }) +
    text(inc.top[0] + 36, (stop[1] + start[1]) / 2 + 4, 'h = 2 m', { size: 12, anchor: 'start', cls: 'fig-accent-2' }) +
    text(base[0] + 6, base[1] + 26, 'k = 500 N/m, compressed 0.2 m', { size: 10, anchor: 'start', cls: 'fig-muted' })
  return {
    svg: svg(430, 260, s),
    alt: 'A frictionless ramp inclined at 30 degrees. At the bottom, a compressed spring launches a 0.5 kilogram ball up the ramp. The ball travels d = 4 m along the ramp before stopping, which raises it by h = 4 sin 30 degrees = 2 m.',
    caption: 'All $\\tfrac{1}{2}kx^2 = 10$ J of spring energy becomes $mgh$ at the stopping point. The spring is not drawn to scale.',
    size: 'md',
  }
})()

/** Intro to SHM Part 1: the restoring force always points toward equilibrium. */
export const restoringForceFig: LessonFigureSpec = (() => {
  const eqX = 210
  const row = (y: number, dx: number, label: string) => {
    const bx = eqX + dx
    let s =
      wallLeft(30, y - 22, y + 22) +
      spring(30, y, bx - 22, y, 8, 7) +
      block(bx, y, 44, 34, 0, { label: 'm', size: 12 }) +
      line(20, y + 17, 400, y + 17, { w: 1.2, cls: 'fig-muted' }) +
      text(400, y - 2, label, { size: 11, anchor: 'end' })
    if (dx !== 0) s += vec([bx, y - 26], dx > 0 ? 180 : 0, 46, { cls: 'fig-accent-2', w: 2.4 }) + text(bx + (dx > 0 ? 8 : -8), y - 22, 'F', { size: 13, italic: true, anchor: dx > 0 ? 'start' : 'end', cls: 'fig-accent-2' })
    else s += text(bx + 26, y - 24, 'F = 0', { size: 11, anchor: 'start', cls: 'fig-accent-2' })
    return s
  }
  const s =
    line(eqX, 16, eqX, 250, { w: 1, dash: '4 3', cls: 'fig-muted' }) +
    text(eqX, 268, 'x = 0', { size: 11, cls: 'fig-muted' }) +
    row(60, -60, 'x < 0: F right') +
    row(140, 0, 'x = 0: F = 0') +
    row(220, 70, 'x > 0: F left')
  return {
    svg: svg(410, 278, s),
    alt: 'A block on a horizontal spring shown at three positions, with a dashed vertical line marking equilibrium x = 0. Compressed (x less than 0): the spring force F points right, toward equilibrium. At x = 0: no force. Stretched (x greater than 0): F points left, toward equilibrium.',
    caption: 'The force (and acceleration) always points back toward $x = 0$: $F = -kx$.',
    size: 'md',
  }
})()

/** Intro to SHM Part 3: pendulum forces; mg sin θ is the restoring force. */
export const pendulumForcesFig: LessonFigureSpec = (() => {
  const piv: Pt = [130, 30]
  const L = 180
  const th = 28
  const bob = tipOf(piv, 270 + th, L)
  const mg = 80
  const along = 270 + th // from pivot to bob (down the string)
  const s =
    ground(80, 180, 30, { below: false }) +
    line(...piv, piv[0], piv[1] + L + 20, { w: 1, dash: '4 3', cls: 'fig-muted' }) +
    line(...piv, ...bob, { w: 1.8 }) +
    angleArc(piv[0], piv[1], 46, 270, 270 + th, 'θ', { lr: 58 }) +
    text((piv[0] + bob[0]) / 2 - 8, (piv[1] + bob[1]) / 2, 'L', { size: 13, italic: true, anchor: 'end' }) +
    vec(bob, along + 180, 70, { label: 'T', w: 2.2, lx: bob[0] - 22, ly: bob[1] - 52 }) +
    vec(bob, 270, mg, { label: 'mg', w: 2.4, lx: bob[0] + 12, ly: bob[1] + mg + 14 }) +
    vec(bob, along, mg * Math.cos((th * Math.PI) / 180), { label: 'mg cos θ', cls: 'fig-accent', w: 1.8, dash: '5 3', lx: bob[0] + 72, ly: bob[1] + 66 }) +
    vec(bob, th + 180, mg * Math.sin((th * Math.PI) / 180), { label: 'mg sin θ', cls: 'fig-accent-2', w: 2.2, lx: bob[0] - 66, ly: bob[1] + 38 }) +
    circle(...bob, 10, { fill: 'tint', opacity: 0.35, w: 1.8, cls: 'fig-accent' })
  return {
    svg: svg(340, 320, s),
    alt: 'A pendulum of length L displaced by angle theta from the vertical dashed line. Forces on the bob: tension T along the string toward the pivot, and weight mg straight down. The weight is split into mg cos theta along the string, away from the pivot, and mg sin theta tangent to the arc, pointing back toward the lowest point. The tangential component is the restoring force.',
    caption: 'The restoring force is $mg\\sin\\theta \\approx mg\\theta$ for small angles, which gives $T = 2\\pi\\sqrt{L/g}$.',
    size: 'md',
  }
})()

/** Intro to SHM Part 4: x, v, a versus t, starting at x = +A. */
export const shmGraphsFig: LessonFigureSpec = {
  svg: svg(
    360,
    340,
    motionStack({
      tMax: 1.05,
      tTicks: [0.25, 0.5, 0.75, 1],
      x: { f: (t) => Math.cos(2 * Math.PI * t), yr: [-1.25, 1.25] },
      v: { f: (t) => -Math.sin(2 * Math.PI * t), yr: [-1.25, 1.25] },
      a: { f: (t) => -Math.cos(2 * Math.PI * t), yr: [-1.25, 1.25] },
      marks: [0.25, 0.5, 0.75],
      extra: (gx, gv, ga) =>
        gx.label(0, 1, '+A', { dx: -8, dy: 4, size: 11, anchor: 'end' }) +
        gv.label(0.25, -1, '−Aω', { dx: 4, dy: 16, size: 11, anchor: 'start' }) +
        ga.label(0, -1, '−Aω²', { dx: -8, dy: 4, size: 11, anchor: 'end' }) +
        ga.label(0.25, 0, 'T/4', { dy: 16, size: 10 }) +
        ga.label(0.5, 0, 'T/2', { dy: 16, size: 10 }) +
        ga.label(0.75, 0, '3T/4', { dy: 16, size: 10 }) +
        ga.label(1, 0, 'T', { dy: 16, size: 10 }),
    }),
  ),
  alt: 'Three stacked graphs over one period T for SHM starting at x = +A. Position is a cosine: +A at t = 0, zero at T/4, minus A at T/2, zero at 3T/4, +A at T. Velocity is negative sine: zero at t = 0, most negative (minus A omega) at T/4, zero at T/2, most positive at 3T/4. Acceleration is negative cosine: most negative (minus A omega squared) at t = 0, zero at T/4, most positive at T/2. Dashed lines mark the quarter periods.',
  caption: 'Where $x$ is at an extreme, $v = 0$ and $a$ is extreme the other way; where $x = 0$, speed is greatest and $a = 0$.',
  size: 'md',
}

// ── Rotation ────────────────────────────────────────────────────────────

/** Rotational kinematics Part 1: arc length s = rθ. */
export const radianArcFig: LessonFigureSpec = (() => {
  const c: Pt = [120, 150]
  const r = 100
  const th = 57.3
  const P = tipOf(c, th, r)
  const s =
    circle(c[0], c[1], r, { w: 1.2, cls: 'fig-muted' }) +
    line(...c, c[0] + r + 20, c[1], { w: 1.2, dash: '4 3', cls: 'fig-muted' }) +
    line(...c, c[0] + r, c[1], { w: 1.8 }) +
    line(...c, ...P, { w: 1.8 }) +
    text(c[0] + r / 2, c[1] + 18, 'r', { size: 13, italic: true }) +
    path(`M${c[0] + r},${c[1]} A${r},${r} 0 0 0 ${P[0].toFixed(1)},${P[1].toFixed(1)}`, { w: 3.2, cls: 'fig-accent' }) +
    text(...(tipOf(c, th / 2, r + 16) as Pt), 's', { size: 14, italic: true, cls: 'fig-accent', anchor: 'start' }) +
    angleArc(c[0], c[1], 28, 0, th, 'θ', { lr: 40 }) +
    dot(...c, 3) +
    lines(250, 110, ['θ = s / r (radians)', 'When s = r, θ = 1 rad ≈ 57.3°', 'Full circle: s = 2πr, θ = 2π'], { size: 12, anchor: 'start' })
  return {
    svg: svg(450, 270, s),
    alt: 'A circle of radius r with two radii. The arc s between them is highlighted. The angle theta between the radii, in radians, equals s divided by r. Here s equals r, so theta is 1 radian, about 57.3 degrees.',
    caption: '$s = r\\theta$ works only with $\\theta$ in radians.',
    size: 'md',
  }
})()

/** Rotational kinematics Part 5: two point masses on a light rod. */
export const twoMassRodFig: LessonFigureSpec = (() => {
  const k = 220
  const ax: Pt = [50, 60]
  const m1 = ax[0] + 0.5 * k
  const m2 = ax[0] + 1.0 * k
  const s =
    line(ax[0], ax[1] - 40, ax[0], ax[1] + 56, { w: 1.4, dash: '6 3', cls: 'fig-muted' }) +
    text(ax[0] - 6, ax[1] - 30, 'axis', { size: 11, cls: 'fig-muted', anchor: 'end' }) +
    line(ax[0], ax[1], m2 + 20, ax[1], { w: 2.4 }) +
    circle(m1, ax[1], 14, { fill: 'tint', opacity: 0.35, w: 1.8, cls: 'fig-accent' }) +
    text(m1, ax[1] - 22, '3 kg', { size: 11 }) +
    circle(m2, ax[1], 14, { fill: 'tint', opacity: 0.35, w: 1.8, cls: 'fig-accent' }) +
    text(m2, ax[1] - 22, '3 kg', { size: 11 }) +
    arrow(ax[0], ax[1] + 26, m1, ax[1] + 26, { both: true, w: 1.2, head: 6, cls: 'fig-accent' }) +
    text((ax[0] + m1) / 2, ax[1] + 20, '0.5 m', { size: 11, cls: 'fig-accent' }) +
    arrow(ax[0], ax[1] + 50, m2, ax[1] + 50, { both: true, w: 1.2, head: 6, cls: 'fig-accent-2' }) +
    text((ax[0] + m2) / 2, ax[1] + 66, '1.0 m', { size: 11, cls: 'fig-accent-2' })
  return {
    svg: svg(320, 160, s),
    alt: 'A light rod pivoting about an axis at its left end. Two 3 kilogram masses sit on the rod, one 0.5 m from the axis and one 1.0 m from the axis.',
    caption: '$I = (3)(0.5)^2 + (3)(1.0)^2 = 3.75$ kg·m². The far mass contributes four times as much.',
    size: 'sm',
  }
})()

/** Angular momentum Part 5: the skater, seen from above. */
export const skaterFig: LessonFigureSpec = (() => {
  const panel = (cx: number, armR: number, title: string, rows: string[], spin: number) => {
    const cy = 100
    const rr = armR + 18
    const arc = param((t) => tipOf([cx, cy], 150 + t * spin, rr), 0, 1, 40)
    const n = arc.length
    return (
      text(cx, 20, title, { size: 12, bold: true }) +
      line(cx - armR, cy, cx + armR, cy, { w: 3 }) +
      circle(cx - armR, cy, 5, { fill: 'solid', noStroke: true }) +
      circle(cx + armR, cy, 5, { fill: 'solid', noStroke: true }) +
      circle(cx, cy, 16, { fill: 'tint', opacity: 0.3, w: 1.8, cls: 'fig-accent' }) +
      polyline(arc.slice(0, n - 1), { w: 1.8, cls: 'fig-accent-2' }) +
      arrow(...arc[n - 3], ...arc[n - 1], { head: 8, w: 1.8, cls: 'fig-accent-2' }) +
      lines(cx, 178, rows, { size: 11 })
    )
  }
  const s =
    panel(110, 70, 'Arms out', ['I = 4.0 kg·m²', 'ω = 3 rad/s'], 60) +
    arrow(205, 100, 245, 100, { w: 1.6, head: 7, cls: 'fig-muted' }) +
    panel(330, 26, 'Arms in', ['I = 1.2 kg·m²', 'ω = 10 rad/s'], 200)
  return {
    svg: svg(430, 210, s),
    alt: 'Top view of a spinning skater. Left, arms out: the hands are far from the axis, I = 4.0 kilogram square meters, and the spin is slow at 3 radians per second, shown by a short curved arrow. Right, arms in: the hands are close to the body, I = 1.2 kilogram square meters, and the spin is fast at 10 radians per second, shown by a long curved arrow. Angular momentum is 12 in both.',
    caption: '$L = I\\omega$ stays 12 kg·m²/s, so a smaller $I$ means a larger $\\omega$.',
    size: 'md',
  }
})()

// ── Fluids ──────────────────────────────────────────────────────────────

/** Fluids Part 3: column of fluid above depth h; P versus depth. */
export const pressureDepthFig: LessonFigureSpec = (() => {
  const surf = 50
  const h = 110
  const s =
    rect(20, surf, 200, 170, { fill: 'tint', opacity: 0.12, noStroke: true, cls: 'fig-accent' }) +
    polyline([[20, 30], [20, 220], [220, 220], [220, 30]], { w: 1.8 }) +
    line(20, surf, 220, surf, { w: 1.4, cls: 'fig-accent' }) +
    text(214, surf - 6, 'P_0', { size: 11, anchor: 'end' }) +
    rect(80, surf, 50, h, { fill: 'tint', opacity: 0.25, w: 1.4, dash: '4 3', cls: 'fig-accent' }) +
    line(70, surf + h, 140, surf + h, { w: 2.4 }) +
    text(105, surf + h + 16, 'area A', { size: 11 }) +
    vec([105, surf + 30], 270, 50, { label: 'W = ρ(Ah)g', w: 2.2, lx: 176, ly: surf + 60 }) +
    arrow(60, surf, 60, surf + h, { both: true, w: 1.3, head: 6, cls: 'fig-accent-2' }) +
    text(54, surf + h / 2 + 4, 'h', { size: 13, italic: true, anchor: 'end', cls: 'fig-accent-2' })
  const gx = 270
  const graph =
    arrow(gx, 50, 420, 50, { w: 1.4, head: 7 }) +
    text(420, 40, 'P', { size: 12, anchor: 'end' }) +
    arrow(gx, 50, gx, 214, { w: 1.4, head: 7 }) +
    text(gx + 6, 226, 'depth h', { size: 11, anchor: 'start' }) +
    line(gx + 40, 50, gx + 125, 200, { w: 2.6, cls: 'fig-accent' }) +
    text(gx + 40, 40, 'P_0', { size: 11 }) +
    text(gx + 88, 116, 'slope ρg', { size: 11, anchor: 'start', cls: 'fig-accent' })
  return {
    svg: svg(435, 235, s, graph),
    alt: 'Left: a container of fluid with a dashed column of cross-section A reaching from the surface down to depth h. The column\'s weight, rho times A h times g, pushes down on the area A at the bottom, so the pressure there is P0 + rho g h. Right: a graph of pressure versus depth, a straight line starting at P0 at the surface and increasing steadily with depth.',
    caption: 'The column above depth $h$ weighs $\\rho Ahg$, so $P = P_0 + \\rho g h$: a straight line in depth.',
    size: 'md',
  }
})()

/** Fluids Part 5: hydraulic press. */
export const hydraulicPressFig: LessonFigureSpec = (() => {
  const s =
    path('M30,90 L30,200 L330,200 L330,90 L200,90 L200,150 L80,150 L80,90', { fill: 'tint', opacity: 0.12, w: 1.8, cls: 'fig-accent' }) +
    rect(30, 84, 50, 8, { fill: 'solid', noStroke: true }) +
    rect(200, 84, 130, 8, { fill: 'solid', noStroke: true }) +
    vec([55, 30], 270, 50, { label: 'F_1', cls: 'fig-accent-2', w: 2.4, lx: 70, ly: 46 }) +
    vec([265, 84], 90, 60, { label: 'F_2 = (A_2/A_1)F_1', cls: 'fig-accent', w: 3, lx: 270, ly: 16 }) +
    text(55, 118, 'A_1', { size: 12 }) +
    text(265, 120, 'A_2', { size: 12 }) +
    text(180, 186, 'same added pressure P = F_1/A_1 everywhere', { size: 11, cls: 'fig-muted' })
  return {
    svg: svg(360, 215, s),
    alt: 'A hydraulic press: a closed fluid-filled container with a narrow piston of area A1 on the left and a wide piston of area A2 on the right, joined at the bottom. A small force F1 pushes down on the narrow piston; the added pressure F1 over A1 is transmitted throughout the fluid, so the wide piston is pushed up with the larger force F2 = (A2 over A1) times F1.',
    caption: 'Force is multiplied by $A_2/A_1$, but the big piston moves only $A_1/A_2$ as far.',
    size: 'md',
  }
})()

/** Buoyancy Part 4: three held-in-place cases, each with its own force diagram. */
export const submergedFbdFig: LessonFigureSpec = (() => {
  type F = { up: boolean; len: number; label: string; cls?: 'fig-accent' | '' }
  // Force diagram: a small box with up-forces from the top edge and down-forces from the bottom edge, side by side.
  const fd = (cx: number, cy: number, fs: F[]) => {
    let out = rect(cx - 14, cy - 10, 28, 20, { fill: 'bg', w: 1.6 })
    const ups = fs.filter((f) => f.up)
    const dns = fs.filter((f) => !f.up)
    const place = (list: F[], y: number, deg: number) =>
      list
        .map((f, i) => {
          const x = list.length === 1 ? cx : cx + (i === 0 ? -7 : 7)
          const side = list.length === 1 ? 1 : i === 0 ? -1 : 1
          const tipY = y + (deg === 90 ? -f.len : f.len)
          return vec([x, y], deg, f.len, { label: f.label, cls: f.cls || undefined, w: 2.2, lx: x + side * 16, ly: (y + tipY) / 2 + 4 })
        })
        .join('')
    out += place(ups, cy - 10, 90) + place(dns, cy + 10, 270)
    return out
  }
  const panel = (x0: number, title: string, scene: string, forces: F[], eq: string) =>
    text(x0 + 70, 18, title, { size: 12, bold: true }) +
    rect(x0, 50, 76, 150, { fill: 'tint', opacity: 0.12, noStroke: true, cls: 'fig-accent' }) +
    polyline([[x0, 34], [x0, 200], [x0 + 76, 200], [x0 + 76, 34]], { w: 1.6 }) +
    line(x0, 50, x0 + 76, 50, { w: 1.2, cls: 'fig-accent' }) +
    scene +
    fd(x0 + 112, 120, forces) +
    text(x0 + 70, 226, eq, { size: 11 })
  const s =
    panel(8, 'Held up', line(46, 30, 46, 110, { w: 1.4 }) + block(46, 125, 30, 30, 0), [
      { up: true, len: 30, label: 'T' },
      { up: true, len: 26, label: 'F_b', cls: 'fig-accent' },
      { up: false, len: 56, label: 'W' },
    ], 'T + F_b = W') +
    panel(152, 'Tied down', line(190, 200, 190, 140, { w: 1.4 }) + block(190, 125, 30, 30, 0), [
      { up: true, len: 56, label: 'F_b', cls: 'fig-accent' },
      { up: false, len: 26, label: 'W' },
      { up: false, len: 30, label: 'T' },
    ], 'F_b = W + T') +
    panel(298, 'On the bottom', block(336, 185, 30, 30, 0), [
      { up: true, len: 30, label: 'N' },
      { up: true, len: 26, label: 'F_b', cls: 'fig-accent' },
      { up: false, len: 56, label: 'W' },
    ], 'N + F_b = W')
  return {
    svg: svg(450, 238, s),
    alt: 'Three tanks of fluid, each with a block held in place and a force diagram beside it. Held up: a rope from above pulls up with tension T and buoyancy F b pushes up; together they balance the weight W, so T + F b = W. Tied down: a rope to the tank floor pulls down with T and the weight W pulls down; buoyancy F b alone balances both, F b = W + T. Resting on the bottom: the normal force N and buoyancy F b both push up and together balance the weight, N + F b = W.',
    caption: 'Always the same balance: the upward forces equal the downward forces.',
    size: 'lg',
  }
})()

/** Buoyancy Part 3: fraction submerged = density ratio. */
export const floatingFractionFig: LessonFigureSpec = (() => {
  const water = 110
  const H = 80
  const item = (cx: number, frac: number, name: string) => {
    const top = water - H * (1 - frac)
    return block(cx, top + H / 2, 56, H, 0) + rect(cx - 28, water, 56, H * frac, { fill: 'tint', opacity: 0.25, noStroke: true, cls: 'fig-accent' }) + text(cx, water + H * frac + 20, name, { size: 11, bold: true }) + text(cx, water + H * frac + 36, `${Math.round(frac * 100)}% under`, { size: 10, cls: 'fig-muted' })
  }
  const s =
    rect(10, water, 400, 130, { fill: 'tint', opacity: 0.12, noStroke: true, cls: 'fig-accent' }) +
    line(10, water, 410, water, { w: 1.6, cls: 'fig-accent' }) +
    item(70, 0.24, 'cork (240)') +
    item(170, 0.7, 'oak (700)') +
    item(270, 0.92, 'ice (917)') +
    item(370, 1.0, 'ρ = 1000')
  return {
    svg: svg(420, 245, s),
    alt: 'Four equal-size blocks floating in fresh water, drawn to scale. Cork (density 240) floats with 24 percent of its height under water; oak (700) with 70 percent; ice (917) with 92 percent; and a block with the same density as water (1000) is fully submerged with its top at the surface.',
    caption: 'Fraction submerged $= \\rho_{\\text{obj}}/\\rho_{\\text{fluid}}$.',
    size: 'md',
  }
})()

/** Continuity Part 2: a pipe narrows and the fluid speeds up. */
export const continuityPipeFig: LessonFigureSpec = (() => {
  const cy = 90
  const top = (x: number) => (x < 150 ? cy - 50 : x > 230 ? cy - 22 : cy - 50 + ((x - 150) / 80) * 28)
  const pts = (sgn: number): Pt[] => [20, 150, 230, 400].map((x) => [x, cy + sgn * (cy - top(x))] as Pt)
  const s =
    polygon([...pts(-1), ...pts(1).reverse()], { fill: 'tint', opacity: 0.12, noStroke: true, cls: 'fig-accent' }) +
    polyline(pts(-1), { w: 2 }) +
    polyline(pts(1), { w: 2 }) +
    ellipse(110, cy, 10, 50, { w: 1.2, dash: '3 3', cls: 'fig-muted' }) +
    ellipse(320, cy, 5, 22, { w: 1.2, dash: '3 3', cls: 'fig-muted' }) +
    vec([40, cy], 0, 30, { label: 'v_1', cls: 'fig-accent', w: 2.4, lx: 54, ly: cy - 10 }) +
    vec([290, cy], 0, 75, { label: 'v_2', cls: 'fig-accent-2', w: 2.4, lx: 330, ly: cy - 30 }) +
    text(110, cy + 72, 'A_1 (wide)', { size: 12 }) +
    text(320, cy + 44, 'A_2 (narrow)', { size: 12 }) +
    text(210, 22, 'A_1v_1 = A_2v_2', { size: 13 })
  return {
    svg: svg(420, 175, s),
    alt: 'A pipe that narrows from a wide section of cross-sectional area A1 to a narrow section of area A2. The velocity arrow in the narrow section, v2, is much longer than v1 in the wide section, because the same volume per second must pass both cross-sections.',
    caption: 'Same volume per second through every cross-section, so the narrow part flows faster.',
    size: 'md',
  }
})()

/** Continuity Part 4: one pipe splits into two. */
export const pipeJunctionFig: LessonFigureSpec = (() => {
  const s =
    path('M20,70 L170,70 L330,20 L340,48 L200,95 L340,142 L330,170 L170,120 L20,120 Z', { fill: 'tint', opacity: 0.12, w: 2, cls: 'fig-accent' }) +
    vec([60, 95], 0, 44, { label: 'Q_0 = A_0v_0', w: 2.4, lx: 80, ly: 145 }) +
    vec([260, 52], 18, 44, { label: 'Q_1 = A_1v_1', cls: 'fig-accent', w: 2.2, lx: 360, ly: 12 }) +
    vec([260, 138], -18, 44, { label: 'Q_2 = A_2v_2', cls: 'fig-accent-2', w: 2.2, lx: 360, ly: 196 }) +
    text(200, 210, 'Q_0 = Q_1 + Q_2', { size: 13 })
  return {
    svg: svg(420, 222, s),
    alt: 'A main pipe carrying flow rate Q0 = A0 v0 splits at a junction into two branches carrying Q1 = A1 v1 and Q2 = A2 v2. The flow in equals the total flow out: Q0 = Q1 + Q2.',
    caption: 'At a junction, flow in = flow out: $A_0 v_0 = A_1 v_1 + A_2 v_2$.',
    size: 'md',
  }
})()

/** Bernoulli Part 4: Torricelli jet from a tank, drawn to scale (h = 1.2, H = 1.0). */
export const torricelliFig: LessonFigureSpec = (() => {
  const k = 90
  const groundY = 230
  const hRel = 1.2
  const H = 1.0
  const holeY = groundY - H * k
  const surf = holeY - hRel * k
  const tankR = 120
  const R = 2 * Math.sqrt(hRel * H)
  const jet = param((t) => [tankR + t * R * k, holeY + ((t * R) ** 2 / (4 * hRel)) * k] as Pt, 0, 1, 60)
  const s =
    rect(20, surf, tankR - 20, groundY - surf, { fill: 'tint', opacity: 0.12, noStroke: true, cls: 'fig-accent' }) +
    polyline([[20, surf - 20], [20, groundY], [tankR, groundY], [tankR, surf - 20]], { w: 1.8 }) +
    line(20, surf, tankR, surf, { w: 1.4, cls: 'fig-accent' }) +
    ground(10, tankR + R * k + 40, groundY) +
    polyline(jet, { w: 2.4, cls: 'fig-accent' }) +
    vec([tankR, holeY], 0, 40, { label: 'v = √(2gh)', cls: 'fig-accent-2', w: 2.2, lx: tankR + 60, ly: holeY - 10 }) +
    arrow(tankR - 16, surf, tankR - 16, holeY, { both: true, w: 1.3, head: 6 }) +
    text(tankR - 22, (surf + holeY) / 2 + 4, 'h', { size: 13, italic: true, anchor: 'end' }) +
    arrow(tankR - 16, holeY, tankR - 16, groundY, { both: true, w: 1.3, head: 6, cls: 'fig-muted' }) +
    text(tankR - 22, (holeY + groundY) / 2 + 4, 'H', { size: 13, italic: true, anchor: 'end' }) +
    arrow(tankR, groundY + 18, tankR + R * k, groundY + 18, { both: true, w: 1.3, head: 6, cls: 'fig-accent' }) +
    text(tankR + (R * k) / 2, groundY + 34, 'R = 2√(hH)', { size: 12, cls: 'fig-accent' })
  return {
    svg: svg(tankR + R * k + 60, 270, s),
    alt: 'An open tank of water with a small hole in its side a depth h below the water surface and a height H above the ground. Water leaves the hole horizontally at speed v = square root of 2 g h and follows a parabolic path to the ground, landing a horizontal distance R = 2 times the square root of h H from the tank wall. Drawn to scale with h = 1.2 and H = 1.0.',
    caption: 'Exit speed from Bernoulli, then projectile motion: $R = 2\\sqrt{hH}$.',
    size: 'md',
  }
})()

/** Bernoulli Part 6: worked Venturi (A1 = 0.10, A2 = 0.025). */
export const venturiFig: LessonFigureSpec = (() => {
  const cy = 150
  const half = (x: number) => (x < 120 ? 50 : x < 170 ? 50 - ((x - 120) / 50) * 25 : x < 250 ? 25 : x < 300 ? 25 + ((x - 250) / 50) * 25 : 50)
  const xs = [20, 120, 170, 250, 300, 400]
  const up: Pt[] = xs.map((x) => [x, cy - half(x)])
  const dn: Pt[] = xs.map((x) => [x, cy + half(x)])
  const tube = (x: number, colH: number, label: string) => {
    const base = cy - half(x)
    return rect(x - 7, base - colH, 14, colH, { fill: 'tint', opacity: 0.35, noStroke: true, cls: 'fig-accent' }) + polyline([[x - 7, base - 110], [x - 7, base]], { w: 1.4 }) + polyline([[x + 7, base - 110], [x + 7, base]], { w: 1.4 }) + text(x + 12, base - colH + 4, label, { size: 11, anchor: 'start' })
  }
  const s =
    polygon([...up, ...dn.reverse()], { fill: 'tint', opacity: 0.12, noStroke: true, cls: 'fig-accent' }) +
    polyline(up, { w: 2 }) +
    polyline(xs.map((x) => [x, cy + half(x)] as Pt), { w: 2 }) +
    tube(70, 80, 'P_1 = 200 kPa') +
    tube(210, 40, 'P_2 = 170 kPa') +
    vec([50, cy], 0, 24, { label: 'v_1 = 2 m/s', cls: 'fig-accent', w: 2.2, lx: 70, ly: cy + 30 }) +
    vec([190, cy], 0, 60, { label: 'v_2 = 8 m/s', cls: 'fig-accent-2', w: 2.2, lx: 215, ly: cy + 44 }) +
    text(70, cy + 72, 'A_1 = 0.10 m²', { size: 11 }) +
    text(210, cy + 72, 'A_2 = 0.025 m²', { size: 11 })
  return {
    svg: svg(420, 235, s),
    alt: 'A horizontal Venturi tube: a wide section with area 0.10 square meters, a narrow throat with area 0.025 square meters, then wide again. Water moves at 2 meters per second in the wide section and 8 meters per second in the throat. Vertical pressure tubes above each section show a taller column over the wide section (200 kPa) than over the throat (170 kPa). Column heights are schematic, not to scale.',
    caption: 'Faster flow in the throat means lower pressure: $P_2 = 200 - 30 = 170$ kPa. Column heights are schematic.',
    size: 'md',
  }
})()

/** Bernoulli Part 1: choosing points 1 and 2 on a rising, narrowing pipe. */
export const bernoulliPipeFig: LessonFigureSpec = (() => {
  const s =
    path('M20,170 L150,170 L230,70 L400,70 L400,95 L240,95 L165,230 L20,230 Z', { fill: 'tint', opacity: 0.12, w: 2, cls: 'fig-accent' }) +
    dot(70, 200, 4, 'fig-accent') +
    text(70, 190, '1', { size: 13, bold: true }) +
    vec([84, 200], 0, 26, { cls: 'fig-accent', w: 2 }) +
    lines(70, 254, ['P_1, v_1, y_1'], { size: 12 }) +
    dot(330, 82, 4, 'fig-accent-2') +
    text(330, 64, '2', { size: 13, bold: true }) +
    vec([344, 82], 0, 52, { cls: 'fig-accent-2', w: 2 }) +
    lines(330, 120, ['P_2, v_2, y_2'], { size: 12 }) +
    line(300, 82, 300, 200, { w: 1, dash: '3 3', cls: 'fig-muted' }) +
    line(100, 200, 300, 200, { w: 1, dash: '3 3', cls: 'fig-muted' }) +
    arrow(290, 200, 290, 82, { both: true, w: 1.2, head: 6, cls: 'fig-muted' }) +
    text(284, 146, 'y_2 − y_1', { size: 11, anchor: 'end', cls: 'fig-muted' })
  return {
    svg: svg(420, 270, s),
    alt: 'A pipe that rises and narrows. Point 1 is in the low, wide section, where the fluid moves slowly; point 2 is in the high, narrow section, where it moves faster. Each point has its own pressure P, speed v and height y, and the height difference y2 minus y1 is marked.',
    caption: '$P + \\tfrac{1}{2}\\rho v^2 + \\rho g y$ is the same at points 1 and 2.',
    size: 'md',
  }
})()

/** Universal gravitation Part 1: equal and opposite attraction. */
export const gravitationPairFig: LessonFigureSpec = (() => {
  const s =
    circle(80, 70, 30, { fill: 'tint', opacity: 0.3, w: 1.8, cls: 'fig-accent' }) +
    text(80, 75, 'm_1', { size: 13, italic: true }) +
    circle(320, 70, 18, { fill: 'tint', opacity: 0.3, w: 1.8, cls: 'fig-accent-2' }) +
    text(320, 75, 'm_2', { size: 12, italic: true }) +
    vec([112, 70], 0, 60, { label: 'F (on 1 by 2)', w: 2.4, lx: 150, ly: 56 }) +
    vec([300, 70], 180, 60, { label: 'F (on 2 by 1)', w: 2.4, lx: 262, ly: 56 }) +
    arrow(80, 118, 320, 118, { both: true, w: 1.2, head: 6, cls: 'fig-muted' }) +
    text(200, 136, 'r (center to center)', { size: 11, cls: 'fig-muted' })
  return {
    svg: svg(400, 150, s),
    alt: 'Two masses, m1 and m2, separated by a center-to-center distance r. Each pulls the other toward itself with a force of the same size, F = G m1 m2 over r squared, drawn as equal-length arrows pointing toward each other.',
    caption: '$F = Gm_1m_2/r^2$ on each mass, equal in size and opposite in direction, even when the masses differ.',
    size: 'md',
  }
})()
