/**
 * Hand-drawn SVG figures for the AP Physics C: Electricity and Magnetism text lessons.
 *
 * Field lines are traced numerically from the charges (fieldLines in
 * src/data/lesson-figures/physics-draw.ts), graphs are plotted from the formulas, and
 * circuits match the component values in the lesson text. Colours come from the theme
 * classes only, and every figure carries alt text that states the physics.
 */
import type { LessonFigureSpec } from '@/lib/lesson-figure'
import {
  type Pt,
  angleArc,
  arrow,
  bField,
  battery,
  capacitor,
  charge,
  circle,
  dot,
  ellipse,
  fieldLines,
  inductor,
  line,
  lines,
  path,
  plot,
  polygon,
  rect,
  resistor,
  svg,
  switchOpen,
  text,
  tipOf,
  vec,
  wire,
} from '@/data/lesson-figures/physics-draw'

const divider = (x: number, h: number) => line(x, 12, x, h - 12, { w: 1, dash: '3 4', cls: 'fig-muted' })

// ── Charges and field lines ─────────────────────────────────────────────

/** Field lines: dipole (+q, −q) and two like charges (+q, +q). */
export const fieldLinePairsFig: LessonFigureSpec[] = [
  (() => {
    const qs = [{ x: 120, y: 110, q: 1 }, { x: 240, y: 110, q: -1 }]
    return {
      svg: svg(360, 220, fieldLines(qs, { box: [0, 0, 360, 220], perUnit: 12, arrowsAt: [0.25] }), charge(120, 110, 1, { label: '+q' }), charge(240, 110, -1, { label: '−q' })),
      alt: 'Field lines of a dipole: equal and opposite charges. Lines leave the positive charge on the left, curve around, and end on the negative charge on the right; the densest lines run straight between the two charges.',
      caption: 'Opposite charges: every line from $+q$ ends on $-q$.',
      size: 'sm' as const,
    }
  })(),
  (() => {
    const qs = [{ x: 120, y: 110, q: 1 }, { x: 240, y: 110, q: 1 }]
    return {
      svg: svg(360, 220, fieldLines(qs, { box: [0, 0, 360, 220], perUnit: 12, arrowsAt: [0.35] }), charge(120, 110, 1, { label: '+q' }), charge(240, 110, 1, { label: '+q' })),
      alt: 'Field lines of two equal positive charges. Lines leave both charges and bend away from each other; no line connects the charges, and midway between them the field is zero.',
      caption: 'Like charges: the lines repel and the field is zero at the midpoint.',
      size: 'sm' as const,
    }
  })(),
]

/** +2q and −q: twice as many lines leave +2q as end on −q. */
export const unequalChargesFig: LessonFigureSpec = (() => {
  const qs = [{ x: 140, y: 120, q: 2 }, { x: 250, y: 120, q: -1 }]
  return {
    svg: svg(400, 240, fieldLines(qs, { box: [0, 0, 400, 240], perUnit: 8, arrowsAt: [0.2] }), charge(140, 120, 1, { label: '+2q', r: 13 }), charge(250, 120, -1, { label: '−q' })),
    alt: 'Field lines for a charge +2q on the left and a charge minus q on the right, traced from the field. Sixteen lines leave +2q; eight of them end on minus q and the other eight curve away to infinity. Near each charge the lines are radial.',
    caption: 'Line count is proportional to charge: half the lines from $+2q$ end on $-q$, the rest escape.',
    size: 'md',
  }
})()

/** Point charge: radial field lines and circular equipotentials. */
export const equipotentialFig: LessonFigureSpec = (() => {
  const c: Pt = [130, 130]
  let s = ''
  for (let i = 0; i < 12; i++) {
    const a = i * 30 + 15
    s += line(...tipOf(c, a, 16), ...tipOf(c, a, 118), { w: 1.3, cls: 'fig-muted' })
    s += vec(tipOf(c, a, 92), a, 12, { cls: 'fig-muted', w: 1.3, head: 7 })
  }
  for (const r of [35, 60, 95]) s += circle(...c, r, { w: 1.6, dash: '5 4', cls: 'fig-accent' })
  s += charge(...c, 1, {})
  s += lines(270, 100, ['solid: field lines', 'dashed: equipotentials', 'always perpendicular'], { size: 12, anchor: 'start' })
  return {
    svg: svg(420, 260, s),
    alt: 'A positive point charge with straight field lines pointing radially outward and dashed circles centered on the charge marking equipotential surfaces. Every field line crosses every equipotential at a right angle. The circles get farther apart going outward because the field weakens.',
    caption: 'Field lines cross equipotentials at right angles; $\\vec{E}$ points toward lower $V$.',
    size: 'md',
  }
})()

/** Two charges on the x axis: both fields point +x at P. */
export const twoChargesAxisFig: LessonFigureSpec = (() => {
  const k = 900 // px per m
  const x0 = 60
  const y = 90
  const X = (m: number) => x0 + m * k
  const e = 50 // px per 10^6 N/C
  const P = X(0.15)
  const s =
    line(20, y, 380, y, { w: 1, cls: 'fig-muted' }) +
    charge(X(0), y, 1, { label: '+4.0 μC', ly: y + 30 }) +
    charge(X(0.3), y, -1, { label: '−2.0 μC', ly: y + 30 }) +
    dot(P, y, 4) +
    text(P, y + 30, 'P', { size: 13, bold: true }) +
    vec([P, y - 18], 0, 1.6 * e, { cls: 'fig-accent-2', w: 2.4 }) +
    text(P - 8, y - 22, 'E_1 = 1.60 × 10^6', { size: 13, italic: true, anchor: 'end', cls: 'fig-accent-2' }) +
    vec([P + 1.6 * e, y - 46], 0, 0.8 * e, { label: 'E_2 = 0.80 × 10^6', cls: 'fig-accent', w: 2.4, lx: P + 1.6 * e + 20, ly: y - 54 }) +
    line(P + 1.6 * e, y - 18, P + 1.6 * e, y - 46, { w: 1, dash: '2 3', cls: 'fig-muted' }) +
    vec([P, y + 50], 0, 2.4 * e, { label: 'E_{net} = 2.40 × 10^6 N/C', w: 2.8, lx: P + 60, ly: y + 70 }) +
    text(X(0.075), y + 20, '0.15 m', { size: 10, cls: 'fig-muted' }) +
    text(X(0.225), y + 20, '0.15 m', { size: 10, cls: 'fig-muted' })
  return {
    svg: svg(400, 175, s),
    alt: 'A +4.0 microcoulomb charge at x = 0 and a minus 2.0 microcoulomb charge at x = 0.30 m, with point P midway at 0.15 m. At P the field from the positive charge, 1.60 times 10 to the 6 N/C, points right, away from it; the field from the negative charge, 0.80 times 10 to the 6, also points right, toward it. Drawn tip to tail, they add to a net field of 2.40 times 10 to the 6 N/C to the right.',
    caption: 'Away from $+$, toward $-$: at $P$ both fields point $+x$ and add.',
    size: 'md',
  }
})()

/** Ring of charge: field on the axis; perpendicular parts cancel. */
export const ringAxisFig: LessonFigureSpec = (() => {
  const c: Pt = [90, 120]
  const R = 70
  const P: Pt = [300, 120]
  const top: Pt = [c[0], c[1] - R]
  const bot: Pt = [c[0], c[1] + R]
  const ang = (Math.atan2(R, P[0] - c[0]) * 180) / Math.PI // elevation of dq as seen from P
  const len = 70
  const s =
    ellipse(c[0], c[1], 22, R, { w: 2, cls: 'fig-accent-2' }) +
    line(20, c[1], 400, c[1], { w: 1, dash: '6 4', cls: 'fig-muted' }) +
    dot(...c, 3) +
    line(...top, ...P, { w: 1, dash: '3 3', cls: 'fig-muted' }) +
    line(...bot, ...P, { w: 1, dash: '3 3', cls: 'fig-muted' }) +
    dot(...top, 4, 'fig-accent-2') +
    text(top[0] - 8, top[1] - 6, 'dq', { size: 12, anchor: 'end', cls: 'fig-accent-2' }) +
    dot(...bot, 4, 'fig-accent-2') +
    text(bot[0] - 8, bot[1] + 14, 'dq′', { size: 12, anchor: 'end', cls: 'fig-accent-2' }) +
    vec(P, -ang, len, { label: 'dE', w: 2, lx: P[0] + len * Math.cos((ang * Math.PI) / 180) + 14, ly: P[1] + len * Math.sin((ang * Math.PI) / 180) + 6 }) +
    vec(P, ang, len, { label: 'dE′', w: 2, lx: P[0] + len * Math.cos((ang * Math.PI) / 180) + 14, ly: P[1] - len * Math.sin((ang * Math.PI) / 180) }) +
    vec(P, 0, 2 * len * Math.cos((ang * Math.PI) / 180), { label: 'net along axis', cls: 'fig-accent', w: 2.6, lx: P[0] + 66, ly: P[1] + 54 }) +
    dot(...P, 4) +
    text(P[0] - 4, P[1] + 18, 'P', { size: 13, bold: true, anchor: 'end' }) +
    arrow(c[0], c[1] + R + 18, P[0], c[1] + R + 18, { both: true, w: 1.1, head: 6, cls: 'fig-muted' }) +
    text((c[0] + P[0]) / 2, c[1] + R + 34, 'x', { size: 13, italic: true }) +
    arrow(c[0] + 30, c[1], c[0] + 30, top[1], { both: true, w: 1.1, head: 6, cls: 'fig-muted' }) +
    text(c[0] + 36, c[1] - R / 2, 'R', { size: 13, italic: true, anchor: 'start', cls: 'fig-muted' })
  return {
    svg: svg(420, 230, s),
    alt: 'A ring of charge of radius R seen at an angle, with its axis drawn dashed. Point P lies on the axis a distance x from the center. Two opposite charge elements dq and dq prime, at the top and bottom of the ring, each produce a field dE at P pointing away from them. Their components perpendicular to the axis cancel, leaving only components along the axis, which add.',
    caption: 'By symmetry only the axial parts survive: $E_x = \\dfrac{kQx}{(x^2 + R^2)^{3/2}}$.',
    size: 'md',
  }
})()

/** Dipole in a uniform field: equal and opposite forces make a torque. */
export const dipoleTorqueFig: LessonFigureSpec = (() => {
  const c: Pt = [190, 120]
  const th = 35
  const half = 60
  const pos = tipOf(c, th, half)
  const neg = tipOf(c, th + 180, half)
  let field = ''
  for (const y of [40, 80, 120, 160, 200]) field += vec([20, y], 0, 340, { cls: 'fig-muted', w: 1, head: 7 })
  const s =
    field +
    text(370, 34, 'E', { size: 14, italic: true, anchor: 'end', cls: 'fig-muted' }) +
    line(...neg, ...pos, { w: 2.2 }) +
    charge(...pos, 1, { r: 10 }) +
    charge(...neg, -1, { r: 10 }) +
    vec(tipOf(pos, 0, 12), 0, 60, { label: 'qE', cls: 'fig-accent-2', w: 2.6, lx: pos[0] + 84, ly: pos[1] - 4 }) +
    vec(tipOf(neg, 180, 12), 180, 60, { label: 'qE', cls: 'fig-accent', w: 2.6, lx: neg[0] - 84, ly: neg[1] - 4 }) +
    angleArc(c[0], c[1], 34, 0, th, 'θ', { lr: 46 }) +
    line(c[0], c[1], c[0] + 50, c[1], { w: 1, dash: '3 3' }) +
    vec(c, th, 34, { label: 'p', w: 2, lx: c[0] - 4, ly: c[1] - 26 })
  return {
    svg: svg(380, 230, s),
    alt: 'An electric dipole in a uniform field E pointing right. The dipole moment p, from the negative charge to the positive charge, makes angle theta with the field. The positive charge feels force qE to the right and the negative charge feels qE to the left. The net force is zero, but the pair of forces makes a torque that rotates p toward the field direction.',
    caption: '$\\vec{\\tau} = \\vec{p} \\times \\vec{E}$, $\\tau = pE\\sin\\theta$: the dipole twists to line up with $\\vec{E}$.',
    size: 'md',
  }
})()

// ── Gauss's law ─────────────────────────────────────────────────────────

/** Flux through a flat area tilted relative to a uniform field. */
export const fluxTiltFig: LessonFigureSpec = (() => {
  let field = ''
  for (const y of [50, 85, 120, 155, 190]) field += vec([20, y], 0, 360, { cls: 'fig-muted', w: 1, head: 7 })
  const c: Pt = [200, 120]
  const tilt = 40 // the area's normal makes 40° with E
  const half = 70
  const a = tipOf(c, 90 + tilt, half)
  const b = tipOf(c, 270 + tilt, half)
  const s =
    field +
    text(380, 40, 'E', { size: 14, italic: true, anchor: 'end', cls: 'fig-muted' }) +
    polygon([tipOf(a, 0, -10), tipOf(a, 0, 10), tipOf(b, 0, 10), tipOf(b, 0, -10)], { fill: 'tint', opacity: 0.35, w: 1.8, cls: 'fig-accent' }) +
    vec(c, tilt, 70, { label: 'n̂ (area A)', cls: 'fig-accent-2', w: 2.4, lx: c[0] + 74, ly: c[1] - 52 }) +
    line(c[0], c[1], c[0] + 80, c[1], { w: 1, dash: '3 3' }) +
    angleArc(c[0], c[1], 40, 0, tilt, 'θ', { lr: 52 })
  return {
    svg: svg(400, 215, s),
    alt: 'A flat surface of area A in a uniform electric field pointing right. The surface is tilted so that its normal vector n-hat makes angle theta with the field. Only the component of the field along the normal passes through the surface.',
    caption: '$\\Phi_E = EA\\cos\\theta$: largest when the field is along the normal ($\\theta = 0$), zero when it skims the surface.',
    size: 'md',
  }
})()

/** Gaussian surfaces for the three symmetries. */
export const gaussSphereFig: LessonFigureSpec = (() => {
  const c: Pt = [140, 125]
  let s = circle(...c, 42, { fill: 'tint', opacity: 0.3, w: 1.8, cls: 'fig-accent-2' }) + text(c[0] - 4, c[1] - 10, '+Q', { size: 13, bold: true, cls: 'fig-accent-2' })
  s += circle(...c, 90, { w: 1.8, dash: '6 4', cls: 'fig-accent' })
  for (let i = 0; i < 8; i++) s += vec(tipOf(c, i * 45 + 22.5, 90), i * 45 + 22.5, 26, { w: 1.8 })
  s +=
    arrow(...c, ...tipOf(c, -60, 90), { w: 1.2, head: 6, cls: 'fig-accent' }) +
    text(...(tipOf(c, -48, 60) as Pt), 'r', { size: 13, italic: true, cls: 'fig-accent' }) +
    lines(270, 100, ['Gaussian sphere, radius r', 'E ⟂ surface, same size everywhere', 'E(4πr²) = Q/ε₀'], { size: 12, anchor: 'start' })
  return {
    svg: svg(460, 250, s),
    alt: 'A sphere of charge +Q surrounded by a larger dashed concentric Gaussian sphere of radius r. Field arrows point radially outward through the Gaussian surface, perpendicular to it and equal in size everywhere on it, so the flux is E times 4 pi r squared.',
    caption: 'Spherical symmetry: $E(4\\pi r^2) = Q_{\\text{enc}}/\\varepsilon_0$, so $E = kQ/r^2$ outside.',
    size: 'md',
  }
})()

export const gaussCylinderFig: LessonFigureSpec = (() => {
  const y = 120
  const x1 = 120
  const x2 = 300
  const r = 50
  let s = line(20, y, 400, y, { w: 3, cls: 'fig-accent-2' }) + text(26, y - 10, '+λ', { size: 13, bold: true, anchor: 'start', cls: 'fig-accent-2' })
  s += ellipse(x1, y, 16, r, { w: 1.6, dash: '5 4', cls: 'fig-accent' }) + ellipse(x2, y, 16, r, { w: 1.6, cls: 'fig-accent' })
  s += line(x1, y - r, x2, y - r, { w: 1.6, cls: 'fig-accent' }) + line(x1, y + r, x2, y + r, { w: 1.6, cls: 'fig-accent' })
  for (const x of [160, 210, 260]) s += vec([x, y - r], 90, 28, { w: 1.8 }) + vec([x, y + r], 270, 28, { w: 1.8 })
  s +=
    arrow(x2 + 26, y, x2 + 26, y - r, { both: true, w: 1.1, head: 6, cls: 'fig-accent' }) +
    text(x2 + 32, y - r / 2 + 4, 'r', { size: 13, italic: true, anchor: 'start', cls: 'fig-accent' }) +
    arrow(x1, y + r + 40, x2, y + r + 40, { both: true, w: 1.1, head: 6, cls: 'fig-muted' }) +
    text((x1 + x2) / 2, y + r + 56, 'ℓ', { size: 14, italic: true, cls: 'fig-muted' })
  return {
    svg: svg(420, 240, s),
    alt: 'An infinite line of charge with density +lambda running horizontally through a coaxial cylindrical Gaussian surface of radius r and length l. Field arrows point radially outward through the curved side; no field passes through the flat end caps because the field is parallel to them.',
    caption: 'Cylindrical symmetry: flux only through the curved side, $E(2\\pi r\\ell) = \\lambda\\ell/\\varepsilon_0$, so $E = 2k\\lambda/r$.',
    size: 'md',
  }
})()

export const gaussPillboxFig: LessonFigureSpec = (() => {
  const x = 200
  const s =
    polygon([[x - 10, 20], [x + 10, 50], [x + 10, 230], [x - 10, 200]], { fill: 'tint', opacity: 0.35, w: 1.6, cls: 'fig-accent-2' }) +
    text(x + 18, 40, '+σ', { size: 13, bold: true, anchor: 'start', cls: 'fig-accent-2' }) +
    rect(x - 70, 100, 140, 50, { w: 1.6, dash: '5 4', cls: 'fig-accent' }) +
    ellipse(x - 70, 125, 8, 25, { w: 1.6, cls: 'fig-accent' }) +
    ellipse(x + 70, 125, 8, 25, { w: 1.6, cls: 'fig-accent' }) +
    vec([x + 78, 125], 0, 40, { label: 'E', w: 2.2, lx: x + 128, ly: 120 }) +
    vec([x - 78, 125], 180, 40, { label: 'E', w: 2.2, lx: x - 128, ly: 120 }) +
    text(x + 70, 168, 'A', { size: 12, italic: true, cls: 'fig-accent' }) +
    text(x - 70, 168, 'A', { size: 12, italic: true, cls: 'fig-accent' })
  return {
    svg: svg(400, 240, s),
    alt: 'An infinite flat sheet of charge with surface density +sigma seen edge-on at a slant. A dashed cylindrical pillbox pierces the sheet, with flat end caps of area A on both sides. The field points perpendicular to the sheet, away from it, out through both end caps; none passes through the curved side.',
    caption: 'Planar symmetry: $2EA = \\sigma A/\\varepsilon_0$, so $E = \\sigma/(2\\varepsilon_0)$, the same at any distance.',
    size: 'md',
  }
})()

// ── Conductors ──────────────────────────────────────────────────────────

/** Charged conducting sphere: E(r) and V(r). */
export const conductorEVFig: LessonFigureSpec[] = [
  (() => {
    const g = plot({ x: 46, y: 24, w: 220, h: 120, xr: [0, 4], yr: [0, 1.2], xLabel: 'r', yLabel: 'E', xTicks: [1], yTicks: [], noNumbers: true })
    const s = g.svg + g.seg([[0, 0], [1, 0]], { cls: 'fig-accent' }) + g.curve((r) => 1 / (r * r), 1, 3.9, { cls: 'fig-accent' }) + g.pt(1, 0, { open: true, cls: 'fig-accent' }) + g.guide(1, 1, { toY: false }) + g.label(1, 0, 'R', { dy: 16, size: 12, italic: true }) + g.label(1, 1, 'kQ/R²', { dx: 8, size: 11, anchor: 'start' }) + g.label(0.5, 0, 'E = 0', { dy: -8, size: 11, cls: 'fig-accent' })
    return { svg: svg(300, 175, s), alt: 'Electric field versus distance r for a charged conducting sphere of radius R. The field is zero everywhere inside, jumps to kQ over R squared at the surface, and then falls off as 1 over r squared.', caption: '$E$: zero inside, jumps at the surface, then $kQ/r^2$.', size: 'sm' as const }
  })(),
  (() => {
    const g = plot({ x: 46, y: 24, w: 220, h: 120, xr: [0, 4], yr: [0, 1.2], xLabel: 'r', yLabel: 'V', xTicks: [1], yTicks: [], noNumbers: true })
    const s = g.svg + g.seg([[0, 1], [1, 1]], { cls: 'fig-accent-2' }) + g.curve((r) => 1 / r, 1, 3.9, { cls: 'fig-accent-2' }) + g.guide(1, 1, { toY: false }) + g.label(1, 0, 'R', { dy: 16, size: 12, italic: true }) + g.label(0.5, 1, 'kQ/R', { dy: -8, size: 11 }) + g.label(2.6, 1 / 2.6, 'kQ/r', { dy: -10, size: 11, cls: 'fig-accent-2' })
    return { svg: svg(300, 175, s), alt: 'Electric potential versus distance r for the same sphere. The potential is constant, kQ over R, everywhere inside and on the sphere, and then decreases as kQ over r outside. It is continuous at the surface.', caption: '$V$: constant $kQ/R$ inside, then $kQ/r$. No jump.', size: 'sm' as const }
  })(),
]

/** Concentric shells: +Q inner sphere, −Q outer shell. */
export const concentricShellsFig: LessonFigureSpec = (() => {
  const c: Pt = [140, 130]
  const a = 34
  const b = 78
  const cc = 98
  let s =
    path(`M${c[0] - cc},${c[1]} A${cc},${cc} 0 1 0 ${c[0] + cc},${c[1]} A${cc},${cc} 0 1 0 ${c[0] - cc},${c[1]} M${c[0] - b},${c[1]} A${b},${b} 0 1 1 ${c[0] + b},${c[1]} A${b},${b} 0 1 1 ${c[0] - b},${c[1]} Z`, { fill: 'tint', opacity: 0.25, w: 1.6, cls: 'fig-accent' }) +
    circle(...c, a, { fill: 'tint', opacity: 0.25, w: 1.6, cls: 'fig-accent-2' })
  for (let i = 0; i < 8; i++) {
    const ang = i * 45
    s += text(...(tipOf(c, ang, a - 9) as Pt), '+', { size: 11, cls: 'fig-accent-2' })
    s += text(...(tipOf(c, ang + 22, b + 6) as Pt), '−', { size: 12, cls: 'fig-accent' })
    s += vec(tipOf(c, ang + 22, a + 6), ang + 22, b - a - 18, { w: 1.2, cls: 'fig-muted', head: 6 })
  }
  s +=
    lines(270, 60, ['inner sphere: +Q (radius a)', 'shell inner surface (b): −Q', 'shell outer surface (c): 0'], { size: 11, anchor: 'start' }) +
    lines(270, 140, ['r < a: E = 0', 'a < r < b: E = kQ/r²', 'b < r < c: E = 0 (metal)', 'r > c: E = 0'], { size: 11, anchor: 'start', cls: 'fig-muted' })
  return {
    svg: svg(440, 245, s),
    alt: 'Cross-section of a solid conducting sphere of radius a carrying +Q, surrounded by a concentric conducting shell with inner radius b and outer radius c carrying minus Q. The +Q sits on the inner sphere\'s surface; the minus Q sits on the shell\'s inner surface at b; the outer surface at c is uncharged. Field arrows exist only in the gap between a and b.',
    caption: 'The field lives only in the gap $a < r < b$; everywhere else $E = 0$.',
    size: 'md',
  }
})()

/** Image charge for a grounded plane. */
export const imageChargeFig: LessonFigureSpec = (() => {
  const plane = 140
  const q: Pt = [200, 70]
  const img: Pt = [200, 210]
  const qs = [{ x: q[0], y: q[1], q: 1 }, { x: img[0], y: img[1], q: -1 }]
  const s =
    `<g>${fieldLines(qs, { box: [0, 0, 400, plane], perUnit: 14, arrowsAt: [0.35] })}</g>` +
    rect(0, plane, 400, 80, { fill: 'tint', opacity: 0.15, noStroke: true }) +
    line(0, plane, 400, plane, { w: 2.4 }) +
    text(392, plane + 18, 'grounded conductor', { size: 11, anchor: 'end' }) +
    charge(...q, 1, { label: '+q', lx: q[0] + 26, ly: q[1] + 4 }) +
    circle(...img, 11, { w: 1.4, dash: '3 2', cls: 'fig-accent' }) +
    text(img[0], img[1] + 5, '−q', { size: 11, cls: 'fig-accent' }) +
    text(img[0] + 22, img[1] + 5, 'image (not real)', { size: 10, anchor: 'start', cls: 'fig-muted' }) +
    arrow(q[0] - 40, q[1], q[0] - 40, plane, { both: true, w: 1.1, head: 6, cls: 'fig-muted' }) +
    text(q[0] - 46, (q[1] + plane) / 2 + 4, 'd', { size: 13, italic: true, anchor: 'end', cls: 'fig-muted' }) +
    arrow(img[0] - 40, plane, img[0] - 40, img[1], { both: true, w: 1.1, head: 6, cls: 'fig-muted' }) +
    text(img[0] - 46, (plane + img[1]) / 2 + 4, 'd', { size: 13, italic: true, anchor: 'end', cls: 'fig-muted' })
  return {
    svg: svg(400, 230, s),
    alt: 'A point charge +q a distance d above a flat grounded conductor. Its field lines, traced above the surface only, all end on the conductor and meet it at right angles. A dashed image charge minus q sits a distance d below the surface; it is not real, but together with +q it reproduces the true field above the plane.',
    caption: 'Above the plane, $+q$ and its image $-q$ give the real field; the force on $q$ is $kq^2/(2d)^2$ toward the plane.',
    size: 'md',
  }
})()

// ── Capacitors and dielectrics ──────────────────────────────────────────

/** Parallel-plate capacitor with uniform field. */
export const parallelPlateFig: LessonFigureSpec = (() => {
  const xL = 120
  const xR = 240
  let s = rect(xL - 8, 40, 8, 160, { fill: 'solid', noStroke: true, cls: 'fig-accent-2' }) + rect(xR, 40, 8, 160, { fill: 'solid', noStroke: true, cls: 'fig-accent' })
  for (let y = 52; y <= 190; y += 22) {
    s += text(xL - 18, y + 4, '+', { size: 12, cls: 'fig-accent-2' }) + text(xR + 20, y + 4, '−', { size: 13, cls: 'fig-accent' })
    s += vec([xL + 6, y], 0, xR - xL - 12, { w: 1.3, head: 7, cls: 'fig-muted' })
  }
  s +=
    arrow(xL, 216, xR, 216, { both: true, w: 1.1, head: 6 }) +
    text((xL + xR) / 2, 232, 'd', { size: 13, italic: true }) +
    text((xL + xR) / 2, 30, 'E = σ/ε₀ (uniform)', { size: 12 }) +
    text(xL - 30, 120, '+Q', { size: 13, bold: true, anchor: 'end', cls: 'fig-accent-2' }) +
    text(xR + 34, 120, '−Q', { size: 13, bold: true, anchor: 'start', cls: 'fig-accent' }) +
    text(xR + 34, 140, 'plate area A', { size: 11, anchor: 'start', cls: 'fig-muted' })
  return {
    svg: svg(380, 242, s),
    alt: 'Two parallel plates of area A separated by distance d. The left plate carries +Q and the right plate minus Q. Between them the field is uniform, with equally spaced parallel arrows pointing from the positive plate to the negative plate, of magnitude sigma over epsilon zero.',
    caption: '$E = \\sigma/\\varepsilon_0$, $V = Ed$, so $C = Q/V = \\varepsilon_0 A/d$.',
    size: 'md',
  }
})()

/** 2 μF and 3 μF in series, in parallel with 5 μF, across 12 V. */
export const capNetworkFig: LessonFigureSpec = (() => {
  const xb = 75
  const xr = 330
  const top = 40
  const bot = 200
  const s =
    battery(xb, bot, xb, top, '12 V', { side: 1 }) +
    wire([[xb, top], [xr, top], [xr, bot], [xb, bot]]) +
    wire([[200, top], [200, 70]]) +
    capacitor(200, 70, 200, 115, '2 μF', -1) +
    capacitor(200, 115, 200, 170, '3 μF', -1) +
    wire([[200, 170], [200, bot]]) +
    capacitor(xr, top, xr, bot, '5 μF', -1) +
    dot(200, top, 3.5) +
    dot(200, bot, 3.5)
  return {
    svg: svg(400, 230, s),
    alt: 'Circuit: a 12 V battery connected across two parallel branches. One branch has a 2 microfarad and a 3 microfarad capacitor in series. The other branch is a single 5 microfarad capacitor.',
    caption: 'Series pair: $C_s = 1.2$ μF. With the 5 μF in parallel: $C_{eq} = 6.2$ μF, $Q = 74.4$ μC.',
    size: 'md',
  }
})()

/** Dielectric in a capacitor: bound charges reduce the field. */
export const dielectricFig: LessonFigureSpec = (() => {
  const xL = 110
  const xR = 290
  let s = rect(xL - 8, 40, 8, 160, { fill: 'solid', noStroke: true, cls: 'fig-accent-2' }) + rect(xR, 40, 8, 160, { fill: 'solid', noStroke: true, cls: 'fig-accent' })
  s += rect(xL + 20, 44, xR - xL - 40, 152, { fill: 'tint', opacity: 0.18, w: 1.4, cls: 'fig-muted' })
  for (let y = 56; y <= 190; y += 26) {
    s += text(xL - 18, y + 4, '+', { size: 12, cls: 'fig-accent-2' }) + text(xR + 18, y + 4, '−', { size: 13, cls: 'fig-accent' })
    s += text(xL + 28, y + 4, '−', { size: 11, cls: 'fig-accent' }) + text(xR - 28, y + 4, '+', { size: 11, cls: 'fig-accent-2' })
  }
  for (const y of [70, 120, 170]) {
    s += vec([xL + 2, y - 8], 0, xR - xL - 4, { w: 1.2, head: 7, cls: 'fig-muted' })
  }
  for (const [x, y] of [[170, 95], [230, 95], [170, 145], [230, 145]] as Pt[]) s += ellipse(x, y, 16, 8, { w: 1.2 }) + text(x - 8, y + 3.5, '−', { size: 9 }) + text(x + 8, y + 3.5, '+', { size: 9 })
  s +=
    text((xL + xR) / 2, 30, 'κ: field inside reduced to E₀/κ', { size: 12 }) +
    text((xL + xR) / 2, 222, 'bound charges on the slab faces oppose the free charges', { size: 10, cls: 'fig-muted' })
  return {
    svg: svg(400, 232, s),
    alt: 'A parallel-plate capacitor with a dielectric slab between the plates. The molecules in the slab are polarized, drawn as small ellipses with their negative ends toward the positive plate. This leaves a layer of negative bound charge on the slab face next to the positive plate and positive bound charge on the face next to the negative plate. These bound charges partly cancel the field of the free charges, so the field inside is reduced by the factor kappa.',
    caption: 'Polarization leaves bound surface charge that weakens the field, so $C = \\kappa C_0$.',
    size: 'md',
  }
})()

/** Half-filled capacitor: slab parallel to plates (series) vs side by side (parallel). */
export const halfFilledFig: LessonFigureSpec = (() => {
  const cap = (x0: number, title: string, fill: string, cap1: string) =>
    text(x0 + 90, 20, title, { size: 12, bold: true }) +
    rect(x0 + 40, 40, 8, 140, { fill: 'solid', noStroke: true }) +
    rect(x0 + 132, 40, 8, 140, { fill: 'solid', noStroke: true }) +
    fill +
    text(x0 + 90, 204, cap1, { size: 11 })
  const s =
    cap(0, 'A: layer (series)', rect(48, 40, 42, 140, { fill: 'tint', opacity: 0.35, w: 1.2, cls: 'fig-accent' }) + text(69, 114, 'κ', { size: 14, italic: true }) + text(111, 114, 'vac', { size: 10, cls: 'fig-muted' }), 'thickness d/2 each') +
    divider(200, 220) +
    cap(210, 'B: side by side (parallel)', rect(258, 40, 84, 70, { fill: 'tint', opacity: 0.35, w: 1.2, cls: 'fig-accent' }) + text(300, 80, 'κ', { size: 14, italic: true }) + text(300, 150, 'vacuum', { size: 10, cls: 'fig-muted' }), 'area A/2 each')
  return {
    svg: svg(400, 220, s),
    alt: 'Two parallel-plate capacitors, each half filled with a dielectric of constant kappa. A: the slab is a layer filling half the gap, parallel to the plates, so it acts as two capacitors in series, each of thickness d over 2. B: the slab fills the full gap over half the plate area, so it acts as two capacitors in parallel, each of area A over 2.',
    caption: 'A is a series pair, B is a parallel pair, and $C_B > C_A$ for any $\\kappa > 1$.',
    size: 'md',
  }
})()

// ── DC circuits ─────────────────────────────────────────────────────────

/** 12 V with 4 Ω in series with (6 Ω ∥ 3 Ω). */
export const mixedNetworkFig: LessonFigureSpec = (() => {
  const xb = 70
  const top = 40
  const bot = 200
  const s =
    battery(xb, bot, xb, top, '12 V', { side: 1 }) +
    wire([[xb, top], [90, top]]) +
    resistor(90, top, 180, top, '4 Ω') +
    wire([[180, top], [250, top], [250, 70]]) +
    wire([[250, 70], [210, 70], [210, 90]]) +
    wire([[250, 70], [310, 70], [310, 90]]) +
    resistor(210, 90, 210, 160, '6 Ω', -1) +
    resistor(310, 90, 310, 160, '3 Ω', 1) +
    wire([[210, 160], [210, 180], [310, 180], [310, 160]]) +
    wire([[250, 180], [250, bot], [xb, bot]]) +
    dot(250, 70, 3.5) +
    dot(250, 180, 3.5) +
    vec([180, bot], 180, 36, { label: 'I = 2 A', cls: 'fig-accent', w: 1.8, head: 7, lx: 162, ly: bot + 20 })
  return {
    svg: svg(380, 232, s),
    alt: 'Circuit: a 12 V battery drives current through a 4 ohm resistor and then through a parallel pair, a 6 ohm and a 3 ohm resistor side by side, before returning to the battery. The total current is 2 amperes.',
    caption: '$6 \\parallel 3 = 2\\ \\Omega$, plus 4 gives $6\\ \\Omega$, so $I = 2$ A and the parallel pair sees 4 V.',
    size: 'md',
  }
})()

/** Two-loop circuit: 12 V, R1 = 4 Ω ∥ R2 = 6 Ω between A and B, R3 = 2 Ω return. */
export const twoLoopFig: LessonFigureSpec = (() => {
  const xb = 70
  const top = 40
  const bot = 220
  const x1 = 170
  const x2 = 290
  const A: Pt = [230, top]
  const B: Pt = [230, 160]
  const s =
    battery(xb, bot, xb, top, '12 V', { side: 1 }) +
    wire([[xb, top], A]) +
    wire([A, [x1, top], [x1, 70]]) +
    wire([A, [x2, top], [x2, 70]]) +
    resistor(x1, 70, x1, 130, 'R_1 = 4 Ω', 1) +
    resistor(x2, 70, x2, 130, 'R_2 = 6 Ω', 1) +
    wire([[x1, 130], [x1, B[1]], [x2, B[1]], [x2, 130]]) +
    wire([B, [B[0], 180]]) +
    resistor(B[0], 180, B[0], bot, '', 1) +
    text(B[0] + 16, 204, 'R_3 = 2 Ω', { size: 13, anchor: 'start' }) +
    wire([[B[0], bot], [xb, bot]]) +
    dot(...A, 3.5) +
    text(A[0], A[1] - 8, 'A', { size: 12, bold: true }) +
    dot(...B, 3.5) +
    text(B[0] + 8, B[1] + 16, 'B', { size: 12, bold: true, anchor: 'start' }) +
    vec([215, top + 12], 180, 26, { cls: 'fig-accent', w: 1.6, head: 7 }) +
    text(202, top + 28, 'I_1', { size: 12, anchor: 'middle', cls: 'fig-accent' }) +
    vec([245, top + 12], 0, 26, { cls: 'fig-accent', w: 1.6, head: 7 }) +
    text(258, top + 28, 'I_2', { size: 12, anchor: 'middle', cls: 'fig-accent' }) +
    vec([150, bot], 180, 36, { label: 'I_3', cls: 'fig-accent-2', w: 1.8, head: 7, lx: 132, ly: bot + 18 }) +
    vec([110, top], 0, 36, { cls: 'fig-accent-2', w: 1.8, head: 7 }) +
    text(128, top - 8, 'I_3', { size: 12, cls: 'fig-accent-2' })
  return {
    svg: svg(400, 245, s),
    alt: 'Two-loop circuit. A 12 V battery feeds node A. From A, two branches run down to node B: R1 = 4 ohms carrying I1 and R2 = 6 ohms carrying I2. From B the current I3 returns through R3 = 2 ohms to the battery. At node A, I3 = I1 + I2.',
    caption: 'Junction rule at A: $I_3 = I_1 + I_2$. Loop rule: $12 = V_{AB} + 2I_3$.',
    size: 'md',
  }
})()

/** Real battery: EMF with internal resistance r driving load R. */
export const internalResistanceFig: LessonFigureSpec = (() => {
  const s =
    rect(20, 50, 110, 150, { w: 1.4, dash: '5 4', cls: 'fig-muted' }) +
    text(100, 193, 'real battery', { size: 10, cls: 'fig-muted' }) +
    battery(60, 180, 60, 110, 'ℰ', { side: 1 }) +
    resistor(60, 110, 60, 60, '', 1) +
    text(78, 89, 'r', { size: 13, italic: true, anchor: 'start' }) +
    wire([[60, 180], [60, 200], [60, 220], [300, 220], [300, 170]]) +
    wire([[60, 60], [60, 30], [300, 30], [300, 80]]) +
    resistor(300, 80, 300, 170, 'R', -1) +
    dot(130, 30, 4) +
    text(136, 22, 'a', { size: 12, anchor: 'start' }) +
    dot(130, 220, 4) +
    text(136, 238, 'b', { size: 12, anchor: 'start' }) +
    text(180, 128, 'V_{ab} = ℰ − Ir', { size: 13, anchor: 'start' }) +
    vec([200, 30], 0, 36, { label: 'I', cls: 'fig-accent', w: 1.8, head: 7, lx: 218, ly: 22 })
  return {
    svg: svg(360, 250, s),
    alt: 'A real battery, drawn as a dashed box containing an ideal EMF in series with an internal resistance r, connected at terminals a and b to an external load resistor R. Current I flows around the loop. The terminal voltage between a and b is the EMF minus I r.',
    caption: 'Terminal voltage $V = \\mathcal{E} - Ir$ drops as the current grows.',
    size: 'md',
  }
})()

/** Maximum power transfer: P peaks at R = r. */
export const maxPowerFig: LessonFigureSpec = (() => {
  const g = plot({ x: 50, y: 24, w: 290, h: 150, xr: [0, 5], yr: [0, 1.2], xLabel: 'R/r', yLabel: 'P/P_{max}', xTicks: [1, 2, 3, 4], yTicks: [0.5, 1] })
  const P = (x: number) => (4 * x) / (1 + x) ** 2
  const eff = (x: number) => x / (1 + x)
  const s =
    g.svg +
    g.curve(P, 0, 5, { cls: 'fig-accent' }) +
    g.curve(eff, 0, 5, { cls: 'fig-accent-2', dash: '6 4' }) +
    g.guide(1, 1) +
    g.pt(1, 1, { cls: 'fig-accent' }) +
    g.label(1, 1, 'max at R = r', { dx: 8, dy: -8, size: 11, anchor: 'start', cls: 'fig-accent' }) +
    g.label(4.2, eff(4.2), 'efficiency', { dy: -8, size: 11, cls: 'fig-accent-2' }) +
    g.label(4.2, P(4.2), 'power', { dy: -8, size: 11, cls: 'fig-accent' })
  return {
    svg: svg(400, 205, s),
    alt: 'Power delivered to a load R, as a fraction of the maximum, plotted against R over r. The curve rises from zero, peaks at 1 when R equals the internal resistance r, and falls slowly for larger R. A dashed efficiency curve, R over (R + r), rises steadily: it is 50 percent at the power peak and keeps growing with R.',
    caption: 'Power peaks at $R = r$ ($P_{\\max} = \\mathcal{E}^2/4r$) where efficiency is only 50%.',
    size: 'md',
  }
})()

/** Series RC circuit with a switch. */
export const rcCircuitFig: LessonFigureSpec = (() => {
  const s =
    battery(40, 170, 40, 50, 'ℰ', { side: 1 }) +
    wire([[40, 50], [70, 50]]) +
    switchOpen(70, 50, 130, 50, 'S', 1) +
    wire([[130, 50], [150, 50]]) +
    resistor(150, 50, 260, 50, 'R') +
    wire([[260, 50], [300, 50], [300, 80]]) +
    capacitor(300, 80, 300, 140, 'C', -1) +
    wire([[300, 140], [300, 170], [40, 170]])
  return {
    svg: svg(360, 195, s),
    alt: 'Series RC circuit: a battery of EMF epsilon, an open switch S, a resistor R and a capacitor C connected in one loop. When the switch closes, current flows and the capacitor charges.',
    caption: 'Loop rule after the switch closes: $\\mathcal{E} - IR - q/C = 0$.',
    size: 'sm',
  }
})()

/** RC charging and discharging graphs. */
export const rcGraphsFig: LessonFigureSpec[] = [
  (() => {
    const g = plot({ x: 46, y: 24, w: 240, h: 120, xr: [0, 5], yr: [0, 1.2], xLabel: 't', yLabel: '', xTicks: [1, 2, 3], yTicks: [], noNumbers: true })
    const s =
      g.svg +
      g.curve(() => 1, 0, 5, { dash: '5 4', w: 1.2, cls: 'fig-muted' }) +
      g.curve((t) => 1 - Math.exp(-t), 0, 5, { cls: 'fig-accent' }) +
      g.curve((t) => Math.exp(-t), 0, 5, { cls: 'fig-accent-2' }) +
      g.guide(1, 1 - Math.exp(-1), { toY: false }) +
      g.label(1, 0, 'τ', { dy: 16, size: 12, italic: true }) +
      g.label(2, 0, '2τ', { dy: 16, size: 11, italic: true }) +
      g.label(3, 0, '3τ', { dy: 16, size: 11, italic: true }) +
      g.label(0, 1, 'ℰ', { dx: -8, dy: 4, size: 12, anchor: 'end' }) +
      g.label(3.6, 1 - Math.exp(-3.6), 'V_C', { dy: -8, size: 12, cls: 'fig-accent' }) +
      g.label(1.6, Math.exp(-1.6), 'V_R (and I)', { dx: 6, dy: -4, size: 11, anchor: 'start', cls: 'fig-accent-2' }) +
      g.label(1, 1 - Math.exp(-1), '63%', { dx: 6, dy: 14, size: 10, anchor: 'start', cls: 'fig-muted' })
    return { svg: svg(320, 175, s), alt: 'Charging: capacitor voltage rises from zero toward the EMF, reaching 63 percent at one time constant tau. The resistor voltage, and so the current, starts at its maximum and decays toward zero. At every moment the two voltages add to the EMF.', caption: 'Charging: $V_C = \\mathcal{E}(1 - e^{-t/\\tau})$, $I = (\\mathcal{E}/R)e^{-t/\\tau}$.', size: 'sm' as const }
  })(),
  (() => {
    const g = plot({ x: 46, y: 24, w: 240, h: 120, xr: [0, 5], yr: [0, 1.2], xLabel: 't', yLabel: '', xTicks: [1, 2, 3], yTicks: [], noNumbers: true })
    const s =
      g.svg +
      g.curve((t) => Math.exp(-t), 0, 5, { cls: 'fig-accent' }) +
      g.guide(1, Math.exp(-1), { toY: false }) +
      g.label(1, 0, 'τ', { dy: 16, size: 12, italic: true }) +
      g.label(2, 0, '2τ', { dy: 16, size: 11, italic: true }) +
      g.label(3, 0, '3τ', { dy: 16, size: 11, italic: true }) +
      g.label(0, 1, 'V_0', { dx: -8, dy: 4, size: 12, anchor: 'end' }) +
      g.label(1, Math.exp(-1), '37%', { dx: 6, dy: -4, size: 10, anchor: 'start', cls: 'fig-muted' }) +
      g.label(2.6, Math.exp(-2.6), 'V_C, Q and current', { dy: -10, size: 11, anchor: 'start', cls: 'fig-accent' })
    return { svg: svg(320, 175, s), alt: 'Discharging: the capacitor voltage, its charge and the size of the current all start at their maximum and decay exponentially, falling to 37 percent at one time constant and to about 5 percent by three time constants.', caption: 'Discharging: everything decays as $e^{-t/RC}$.', size: 'sm' as const }
  })(),
]

/** RL circuit and its current growth. */
export const rlFig: LessonFigureSpec[] = [
  {
    svg: svg(
      330,
      190,
      battery(40, 160, 40, 40, 'ℰ', { side: 1 }) +
        wire([[40, 40], [70, 40]]) +
        switchOpen(70, 40, 130, 40, 'S', 1) +
        wire([[130, 40], [150, 40]]) +
        resistor(150, 40, 250, 40, 'R') +
        wire([[250, 40], [280, 40], [280, 70]]) +
        inductor(280, 70, 280, 130, 'L', -1) +
        wire([[280, 130], [280, 160], [40, 160]]),
    ),
    alt: 'Series RL circuit: a battery of EMF epsilon, a switch S, a resistor R and an inductor L in one loop.',
    caption: 'Loop rule: $\\mathcal{E} - IR - L\\,dI/dt = 0$.',
    size: 'sm',
  },
  (() => {
    const g = plot({ x: 46, y: 24, w: 240, h: 120, xr: [0, 5], yr: [0, 1.2], xLabel: 't', yLabel: '', xTicks: [1], yTicks: [], noNumbers: true })
    const s =
      g.svg +
      g.curve(() => 1, 0, 5, { dash: '5 4', w: 1.2, cls: 'fig-muted' }) +
      g.curve((t) => 1 - Math.exp(-t), 0, 5, { cls: 'fig-accent' }) +
      g.curve((t) => Math.exp(-t), 0, 5, { cls: 'fig-accent-2' }) +
      g.seg([[0, 0], [1, 1]], { dash: '4 3', w: 1.2, cls: 'fig-accent' }) +
      g.label(1, 0, 'τ = L/R', { dy: 16, size: 11 }) +
      g.label(0, 1, 'ℰ/R', { dx: -8, dy: 4, size: 11, anchor: 'end' }) +
      g.label(3.4, 1 - Math.exp(-3.4), 'I', { dy: -8, size: 12, italic: true, cls: 'fig-accent' }) +
      g.label(1.7, Math.exp(-1.7), 'V_L / R', { dx: 6, dy: -4, size: 11, anchor: 'start', cls: 'fig-accent-2' })
    return { svg: svg(320, 175, s), alt: 'After the switch closes, the current I rises from zero toward EMF over R, with initial slope EMF over L, shown by a dashed tangent that reaches the final value at one time constant tau = L over R. The inductor voltage starts at the full EMF and decays to zero.', caption: 'Growth: $I = (\\mathcal{E}/R)(1 - e^{-t/\\tau})$; the inductor fights the change, not the current.', size: 'sm' as const }
  })(),
]

// ── Induction ───────────────────────────────────────────────────────────

/** Rod falling on vertical rails through a field into the page. */
export const slidingRodFig: LessonFigureSpec = (() => {
  const xl = 80
  const xr = 240
  const rodY = 150
  const s =
    bField(100, 70, 220, 220, 'in', 30) +
    line(xl, 30, xl, 240, { w: 2.4 }) +
    line(xr, 30, xr, 240, { w: 2.4 }) +
    resistor(xl, 30, xr, 30, 'R = 2.0 Ω') +
    rect(xl - 4, rodY - 4, xr - xl + 8, 8, { fill: 'solid', noStroke: true, cls: 'fig-accent' }) +
    vec([160, rodY + 6], 270, 60, { label: 'mg', w: 2.2, lx: 176, ly: rodY + 64 }) +
    vec([160, rodY - 6], 90, 40, { label: 'F_B = BIL', cls: 'fig-accent-2', w: 2.2, lx: 196, ly: rodY - 34 }) +
    vec([230, 44], 180, 22, { cls: 'fig-accent', w: 1.8, head: 7 }) +
    text(202, 49, 'I', { size: 12, italic: true, cls: 'fig-accent', anchor: 'end' }) +
    vec([xr + 30, rodY - 20], 270, 40, { label: 'v', w: 1.8, dash: '4 3', lx: xr + 44, ly: rodY + 4 }) +
    text(xr + 20, 80, 'B = 0.80 T', { size: 11, anchor: 'start', cls: 'fig-muted' }) +
    text(xr + 20, 96, '(into page)', { size: 10, anchor: 'start', cls: 'fig-muted' }) +
    text(xr + 20, 210, 'L = 0.50 m', { size: 11, anchor: 'start', cls: 'fig-muted' }) +
    text(xr + 20, 226, 'm = 0.10 kg', { size: 11, anchor: 'start', cls: 'fig-muted' })
  return {
    svg: svg(340, 250, s),
    alt: 'Two vertical conducting rails joined at the top by a 2.0 ohm resistor, in a 0.80 tesla field pointing into the page. A 0.10 kilogram rod of length 0.50 m falls with speed v, sliding on the rails. The induced current in the rod flows to the right, and the magnetic force on it, F B = BIL, points up, opposing the fall. Weight mg points down.',
    caption: 'Drawn with $\\vec{B}$ into the page. Terminal speed when $B^2L^2v/R = mg$: $v_t = 12.25$ m/s.',
    size: 'md',
  }
})()

/** Square loop pulled out of a field. */
export const loopExitFig: LessonFigureSpec = (() => {
  const edge = 220
  const L = 100
  const x0 = 170 // loop left side, inside the field
  const y0 = 60
  const s =
    rect(20, 30, edge - 20, 170, { fill: 'tint', opacity: 0.08, noStroke: true, cls: 'fig-accent' }) +
    bField(40, 45, edge - 10, 190, 'in', 30) +
    line(edge, 25, edge, 205, { w: 1.2, dash: '5 4', cls: 'fig-muted' }) +
    text(edge + 6, 222, 'field edge', { size: 10, anchor: 'start', cls: 'fig-muted' }) +
    rect(x0, y0, L, L, { w: 2.4 }) +
    text(edge + 6, y0 + L + 16, 'side L = 0.20 m', { size: 11, anchor: 'start' }) +
    vec([x0 + L + 10, y0 + L / 2], 0, 50, { label: 'v = 2.0 m/s', w: 2.2, lx: x0 + L + 70, ly: y0 + L / 2 - 10 }) +
    vec([x0 - 4, y0 + L / 2], 180, 40, { label: 'F = BIL', cls: 'fig-accent-2', w: 2.4, lx: x0 - 60, ly: y0 + L / 2 - 10 }) +
    vec([x0, y0 + 30], 90, 1, { cls: 'fig-accent', head: 8 }) +
    text(x0 + 8, y0 + 34, 'I', { size: 12, italic: true, anchor: 'start', cls: 'fig-accent' }) +
    text(100, 216, 'B = 0.60 T into page', { size: 11, cls: 'fig-muted' })
  return {
    svg: svg(420, 232, s),
    alt: 'A square loop of side 0.20 m being pulled to the right at 2.0 meters per second out of a region of uniform 0.60 tesla field pointing into the page. Only the left side of the loop is still in the field. As the flux into the page decreases, the induced current flows clockwise, upward in the left side, and the magnetic force on that side, BIL, points left, opposing the motion.',
    caption: 'Drawn with $\\vec{B}$ into the page: the current is clockwise and the force on the side still in the field opposes $\\vec{v}$.',
    size: 'md',
  }
})()

// ── Magnetic fields and forces ──────────────────────────────────────────

/** Positive charge circling in B into the page. */
export const chargeCircleFig: LessonFigureSpec = (() => {
  const c: Pt = [160, 120]
  const r = 80
  const P: Pt = [c[0], c[1] + r] // bottom of the circle, moving right
  const s =
    bField(30, 50, 300, 220, 'in', 30) +
    circle(...c, r, { w: 1.6, dash: '6 4', cls: 'fig-accent' }) +
    dot(...c, 3) +
    line(...c, ...P, { w: 1, dash: '3 3', cls: 'fig-muted' }) +
    text(c[0] - 6, c[1] + r / 2, 'r', { size: 13, italic: true, anchor: 'end' }) +
    charge(...P, 1, { r: 9 }) +
    vec([P[0] + 12, P[1]], 0, 50, { label: 'v', w: 2.4, lx: P[0] + 72, ly: P[1] + 4 }) +
    vec([P[0], P[1] - 12], 90, 40, { label: 'F = qvB', cls: 'fig-accent-2', w: 2.4, lx: P[0] + 40, ly: P[1] - 40 }) +
    vec(tipOf(c, 135, r), 225, 1, { cls: 'fig-accent', head: 8 }) +
    text(318, 28, 'B into page', { size: 11, anchor: 'end', cls: 'fig-muted' })
  return {
    svg: svg(330, 230, s),
    alt: 'A positive charge in a uniform magnetic field pointing into the page. At the bottom of its path it moves right with velocity v, and the magnetic force qvB points up, toward the center of a circle of radius r. The charge travels counterclockwise around the circle.',
    caption: '$qvB = mv^2/r$, so $r = mv/(qB)$ and $T = 2\\pi m/(qB)$, independent of speed.',
    size: 'sm',
  }
})()

/** Velocity selector feeding a mass spectrometer. */
export const massSpecFig: LessonFigureSpec = (() => {
  const y = 170
  const xs0 = 30
  const xs1 = 170
  const R = 60
  const s =
    rect(xs0, y - 30, xs1 - xs0, 60, { fill: 'tint', opacity: 0.1, w: 1.2, cls: 'fig-muted' }) +
    line(xs0, y - 30, xs1, y - 30, { w: 2.2, cls: 'fig-accent-2' }) +
    text(xs0 + 4, y - 36, '+ + + + + + +', { size: 11, anchor: 'start', cls: 'fig-accent-2' }) +
    line(xs0, y + 30, xs1, y + 30, { w: 2.2, cls: 'fig-accent' }) +
    text(xs0 + 4, y + 44, '− − − − − − −', { size: 11, anchor: 'start', cls: 'fig-accent' }) +
    bField(50, y - 15, 150, y - 15, 'in', 33) +
    bField(50, y + 15, 150, y + 15, 'in', 33) +
    text((xs0 + xs1) / 2, y + 64, 'selector: E down, B_1 in', { size: 10, cls: 'fig-muted' }) +
    line(10, y, xs1, y, { w: 1.6, dash: '5 3' }) +
    vec([xs1 - 50, y], 0, 40, { label: 'v', w: 2, lx: xs1 - 37, ly: y - 6 }) +
    text((xs0 + xs1) / 2, y + 78, 'only v = E/B_1 passes', { size: 10, cls: 'fig-muted' }) +
    rect(xs1, 20, 230, 190, { fill: 'tint', opacity: 0.08, noStroke: true, cls: 'fig-accent' }) +
    bField(xs1 + 84, 52, xs1 + 224, 200, 'in', 35, 'fig-muted') +
    line(xs1, 20, xs1, 210, { w: 2.4 }) +
    path(`M${xs1},${y} A${R},${R} 0 0 0 ${xs1},${y - 2 * R}`, { w: 2.4, cls: 'fig-accent' }) +
    vec([xs1 + R, y - R], 90, 1, { cls: 'fig-accent', head: 8 }) +
    arrow(xs1 + 16, y, xs1 + 16, y - 2 * R, { both: true, w: 1, head: 5, cls: 'fig-accent-2' }) +
    text(xs1 + 24, y - R + 4, '2r', { size: 12, anchor: 'start', cls: 'fig-accent-2' }) +
    text(xs1 + 120, 38, 'B_2 into page', { size: 11, cls: 'fig-muted' }) +
    text(xs1 - 8, y - 2 * R + 4, 'detector', { size: 10, anchor: 'end', cls: 'fig-muted' })
  return {
    svg: svg(410, 256, s),
    alt: 'A mass spectrometer. Positive ions move right through a velocity selector, between a positive plate above and a negative plate below (electric field down) with magnetic field B1 into the page. Only ions with v = E over B1 pass straight through. They then enter a region with field B2 into the page and curve upward in a semicircle of radius r, striking a detector a distance 2r above the entry point.',
    caption: 'Selector: $qE = qvB_1$. Then $r = mv/(qB_2)$, so heavier ions land farther away.',
    size: 'md',
  }
})()

/** Parallel wires with currents in the same direction attract. */
export const parallelWiresFig: LessonFigureSpec = (() => {
  const x1 = 120
  const x2 = 250
  const s =
    line(x1, 20, x1, 220, { w: 3 }) +
    line(x2, 20, x2, 220, { w: 3 }) +
    vec([x1 - 16, 150], 90, 50, { label: 'I_1', cls: 'fig-accent', w: 2, lx: x1 - 30, ly: 122 }) +
    vec([x2 + 16, 150], 90, 50, { label: 'I_2', cls: 'fig-accent', w: 2, lx: x2 + 30, ly: 122 }) +
    vec([x1 + 4, 80], 0, 40, { label: 'F', cls: 'fig-accent-2', w: 2.6, lx: x1 + 52, ly: 72 }) +
    vec([x2 - 4, 80], 180, 40, { label: 'F', cls: 'fig-accent-2', w: 2.6, lx: x2 - 52, ly: 72 }) +
    bField(x2 - 14, 180, x2 - 14, 210, 'in', 30, 'fig-muted') +
    text(x2 - 24, 214, 'B_1', { size: 11, anchor: 'end', cls: 'fig-muted' }) +
    arrow(x1, 236, x2, 236, { both: true, w: 1.1, head: 6, cls: 'fig-muted' }) +
    text((x1 + x2) / 2, 252, 'd', { size: 13, italic: true, cls: 'fig-muted' })
  return {
    svg: svg(370, 260, s),
    alt: 'Two long parallel wires a distance d apart, both carrying current upward. The field of the left wire at the right wire points into the page. The force on each wire, F, points toward the other wire: parallel currents attract.',
    caption: '$F/L = \\mu_0 I_1 I_2/(2\\pi d)$: same direction attracts, opposite directions repel.',
    size: 'sm',
  }
})()

/** Thick wire: Amperian loops and B(r). */
export const thickWireFig: LessonFigureSpec = (() => {
  const c: Pt = [110, 120]
  const a = 50
  const g = plot({ x: 250, y: 40, w: 160, h: 130, xr: [0, 3], yr: [0, 1.2], xLabel: 'r', yLabel: 'B', xTicks: [1], yTicks: [], noNumbers: true })
  const s =
    circle(...c, a, { fill: 'tint', opacity: 0.3, w: 1.8, cls: 'fig-accent' }) +
    bField(c[0], c[1], c[0], c[1], 'out', 30, '') +
    text(c[0] + 10, c[1] - 8, 'I', { size: 12, italic: true, anchor: 'start' }) +
    circle(...c, 25, { w: 1.6, dash: '5 3', cls: 'fig-accent-2' }) +
    circle(...c, 85, { w: 1.6, dash: '5 3', cls: 'fig-accent-2' }) +
    vec(tipOf(c, 90, 85), 180, 1, { cls: 'fig-accent-2', head: 8 }) +
    vec(tipOf(c, 90, 25), 180, 1, { cls: 'fig-accent-2', head: 7 }) +
    text(c[0], c[1] + a + 14, 'a', { size: 12, italic: true }) +
    text(c[0], 228, 'current out of page', { size: 10, cls: 'fig-muted' }) +
    g.svg +
    g.seg([[0, 0], [1, 1]], { cls: 'fig-accent' }) +
    g.curve((r) => 1 / r, 1, 2.9, { cls: 'fig-accent' }) +
    g.guide(1, 1, { toY: false }) +
    g.label(1, 0, 'a', { dy: 16, size: 12, italic: true }) +
    g.label(0.5, 0.5, '∝ r', { dx: -6, size: 11, anchor: 'end', cls: 'fig-accent' }) +
    g.label(2, 0.5, '∝ 1/r', { dy: -10, size: 11, cls: 'fig-accent' })
  return {
    svg: svg(430, 240, s),
    alt: 'Left: cross-section of a thick wire of radius a carrying current out of the page, spread uniformly. Two dashed circular Amperian loops are drawn, one inside the wire and one outside, with arrows showing the counterclockwise direction of B. Right: B versus r rises linearly from zero to a maximum at the surface r = a, then falls off as 1 over r.',
    caption: 'Inside, the loop encloses $I r^2/a^2$, so $B = \\mu_0 I r/(2\\pi a^2)$; outside, $B = \\mu_0 I/(2\\pi r)$.',
    size: 'md',
  }
})()

/** Rectangular loop beside a long wire (20 A; loop 5.0 A, a = 0.050 m, far side 0.15 m). */
export const loopBesideWireFig: LessonFigureSpec = (() => {
  const k = 1000 // px per m
  const wx = 70
  const near = wx + 0.05 * k
  const far = wx + 0.15 * k
  const top = 40
  const bot = 190
  const s =
    line(wx, 15, wx, 215, { w: 3 }) +
    vec([wx - 14, 140], 90, 50, { cls: 'fig-accent', w: 2 }) +
    text(wx - 22, 118, 'I_1', { size: 12, italic: true, anchor: 'end', cls: 'fig-accent' }) +
    text(wx - 22, 134, '20 A', { size: 10, anchor: 'end', cls: 'fig-accent' }) +
    polygon([[near, top], [far, top], [far, bot], [near, bot]], { w: 2.2 }) +
    vec([near, 130], 90, 1, { cls: 'fig-accent', head: 8 }) +
    vec([far, 100], 270, 1, { cls: 'fig-accent', head: 8 }) +
    text(far + 8, 100, 'I_2 = 5.0 A', { size: 11, anchor: 'start', cls: 'fig-accent' }) +
    vec([near - 4, 70], 180, 30, { cls: 'fig-accent-2', w: 2.4 }) +
    text(near + 8, 74, '1.2 × 10^{−4} N', { size: 11, anchor: 'start', cls: 'fig-accent-2' }) +
    vec([far + 4, 160], 0, 10, { label: '4.0 × 10^{−5} N', cls: 'fig-accent-2', w: 2.4, lx: far + 60, ly: 152 }) +
    arrow(wx, bot + 14, near, bot + 14, { both: true, w: 1, head: 5, cls: 'fig-muted' }) +
    text((wx + near) / 2, bot + 28, 'a', { size: 12, italic: true, cls: 'fig-muted' }) +
    arrow(wx, 22, far, 22, { both: true, w: 1, head: 5, cls: 'fig-muted' }) +
    text((wx + far) / 2 + 30, 18, '0.15 m', { size: 10, cls: 'fig-muted' }) +
    text(far + 8, (top + bot) / 2 - 30, 'L = 0.30 m', { size: 10, anchor: 'start', cls: 'fig-muted' })
  return {
    svg: svg(410, 240, s),
    alt: 'A long straight wire carrying 20 amperes upward, with a rectangular loop to its right in the same plane. The loop\'s near side is a = 0.050 m from the wire and its far side 0.15 m away; the loop carries 5.0 amperes clockwise, so the near side\'s current is upward, parallel to the wire. The near side is pulled toward the wire with 1.2 times 10 to the minus 4 newtons; the far side is pushed away with the smaller 4.0 times 10 to the minus 5 newtons. Not to scale.',
    caption: 'The near side is closer, so its attraction wins: $F_{\\text{net}} = 8.0 \\times 10^{-5}$ N toward the wire. Not to scale.',
    size: 'md',
  }
})()

