import type { PartFrq } from './types'
import { ARR, ARROW, BOX, CHARGE, CIRC, G, LINE, MASK, PATH, RING, SIGNS, SVG_OPEN, T } from '../../deck-figures/mcat-cp-electrostatics'

/**
 * End-of-lesson free-response questions for the AP Physics 2 electrostatics
 * video lessons.
 *
 *   ap2-es1  slot 1  lab  a hanging charged sphere pushed aside by its twin (Coulomb's law from a graph)
 *            slot 2  qqt  a bead between two charged spheres, one of which shares its charge
 *   ap2-es2  slot 1  tbr  field and potential of a charged metal sphere
 *            slot 2  mr   a charged oil drop between horizontal plates
 *
 * Numbers, checked against each other:
 *   es1-a  q = 10 nC on each sphere (Q0 = 20 nC), m = 0.50 g, L = 0.80 m:
 *          x = (k q² L / m g)(1/r²) = (1.47 × 10⁻⁴ m³)(1/r²) → 4.08, 3.00, 2.30, 1.47, 0.75 cm
 *          at r = 6, 7, 8, 10, 14 cm; the table carries those with scatter
 *          (4.0, 3.1, 2.3, 1.4, 0.8 cm), least-squares slope 1.45 × 10⁻⁴ m³, intercept 0.03 cm.
 *   es2-b  m g d / V0 = (3.0 × 10⁻¹⁵)(9.8)(8.0 × 10⁻³)/490 = 4.8 × 10⁻¹⁹ C = 3e.
 */

/** A vertical dimension line with end ticks. */
const VDIM = (x: number, y1: number, y2: number) =>
  `<path d="M${x - 6} ${y1} L${x + 6} ${y1} M${x} ${y1} L${x} ${y2} M${x - 6} ${y2} L${x + 6} ${y2}" fill="none" stroke="currentColor" stroke-width="2"/>`

/** A horizontal dimension line with end ticks. */
const HDIM = (x1: number, x2: number, y: number) =>
  `<path d="M${x1} ${y - 6} L${x1} ${y + 6} M${x1} ${y} L${x2} ${y} M${x2} ${y - 6} L${x2} ${y + 6}" fill="none" stroke="currentColor" stroke-width="2"/>`

const RECT = (x: number, y: number, w: number, h: number, rx = 2, fillOpacity = 0.18, sw = 2) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="currentColor" fill-opacity="${fillOpacity}" stroke="currentColor" stroke-width="${sw}"/>`

const DOT = (x: number, y: number, r = 4.5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="currentColor"/>`

/* ── es1-a: a hanging sphere pushed aside by an identical charged sphere ── */

const RULER_TICKS = Array.from({ length: 31 }, (_, i) => LINE(150 + 10 * i, 396, 150 + 10 * i, i % 5 === 0 ? 408 : 403, 1)).join('')

const pendulumSvg = `${SVG_OPEN} viewBox="0 0 560 430">
${G('muted', `${RECT(240, 22, 180, 12, 2, 0.25)}${LINE(330, 34, 330, 326, 1.5, true)}${LINE(392, 304, 392, 362, 1.5, true)}${LINE(210, 304, 210, 362, 1.5, true)}${RECT(80, 150, 16, 236, 2, 0.2)}${RECT(48, 386, 80, 12, 2, 0.2)}`)}
${RECT(96, 286, 101, 8, 2, 0.35, 1.5)}
${LINE(330, 34, 392, 290, 2)}
${PATH('M330 114 A80 80 0 0 0 348.8 111.8', 1.5)}
${T(342, 136, 15, 'θ', 'middle', '700')}
${MASK(392, 290, 13)}${MASK(210, 290, 13)}
${G('accent-2', `${CIRC(392, 290, 13, 2.5, 0.22)}${T(392, 296, 17, '+', 'middle', '700')}${CIRC(210, 290, 13, 2.5, 0.22)}${T(210, 296, 17, '+', 'middle', '700')}`)}
${T(414, 295, 16, 'A', 'start', '700')}
${T(210, 266, 16, 'B', 'middle', '700')}
${T(140, 276, 13, 'insulating rod', 'middle')}
${T(376, 150, 13, 'insulating thread,')}
${T(376, 167, 13, 'length L')}
${HDIM(330, 392, 326)}
${T(361, 347, 16, 'x', 'middle', '700')}
${HDIM(210, 392, 362)}
${T(290, 383, 16, 'r', 'middle', '700')}
${RECT(150, 396, 300, 20, 2, 0.08, 1.5)}${RULER_TICKS}
${T(460, 411, 13, 'ruler')}
</svg>`

const LAB_R = [0.06, 0.07, 0.08, 0.1, 0.14] // m
const LAB_X = [4.0, 3.1, 2.3, 1.4, 0.8] // cm
/** Grid for the lab graph: 12 × 10 squares; the sample uses 25 m⁻² and 0.5 cm per square. */
const GX = (inv: number) => +(70 + 1.6 * inv).toFixed(1)
const GY = (cm: number) => +(380 - 68 * cm).toFixed(1)
const GRID = G(
  'muted',
  `${Array.from({ length: 13 }, (_, i) => LINE(70 + 40 * i, 40, 70 + 40 * i, 380, 1)).join('')}${Array.from({ length: 11 }, (_, j) => LINE(70, 40 + 34 * j, 550, 40 + 34 * j, 1)).join('')}`,
)
const GRID_AXES = `${LINE(70, 40, 70, 380, 2.5)}${LINE(70, 380, 550, 380, 2.5)}`
const labGridSvg = `${SVG_OPEN} viewBox="0 0 570 400">
${GRID}${GRID_AXES}
</svg>`
const labGraphSvg = `${SVG_OPEN} viewBox="0 0 570 440">
${GRID}${GRID_AXES}
${[0, 50, 100, 150, 200, 250, 300].map((v) => T(GX(v), 399, 13, String(v), 'middle')).join('')}
${[0, 1, 2, 3, 4, 5].map((v) => T(62, GY(v) + 5, 13, v.toFixed(1), 'end')).join('')}
${T(310, 428, 15, '1/r² (m⁻²)', 'middle', '700')}
<text x="22" y="210" font-size="15" font-weight="700" text-anchor="middle" fill="currentColor" transform="rotate(-90 22 210)">x (cm)</text>
${G('accent', LINE(GX(0), GY(0.034), GX(300), GY(4.38), 2.5))}
${LAB_R.map((r, i) => DOT(GX(1 / (r * r)), GY(LAB_X[i]), 5)).join('')}
</svg>`

/* ── es1-b: a bead on the line between two charged spheres ───────────────── */

const beadSvg = `${SVG_OPEN} viewBox="0 0 640 200">
${G('muted', LINE(50, 90, 600, 90, 1.5, true))}
${MASK(110, 90, 22)}${MASK(530, 90, 22)}
${CHARGE(110, 90, 22, '+')}
${CHARGE(530, 90, 22, '+')}
${G('accent-2', DOT(250, 90, 7))}
${T(110, 50, 16, 'X  (+Q)', 'middle', '700')}
${T(530, 50, 16, 'Y  (+Q)', 'middle', '700')}
${T(250, 50, 16, 'bead  (+q₀)', 'middle', '700')}
${T(250, 118, 16, 'P', 'middle', '700')}
${HDIM(110, 250, 150)}
${T(180, 176, 17, 'd', 'middle', '700')}
${HDIM(250, 530, 150)}
${T(390, 176, 17, '2d', 'middle', '700')}
</svg>`

/* ── es2-a: a charged metal sphere, points A, B and C ───────────────────── */

const SPHERE = { x: 230, y: 270, R: 64 }
const sphereBase = `${G('muted', `${RECT(222, 334, 16, 50, 2, 0.2)}${RECT(190, 384, 80, 10, 2, 0.2)}`)}
${CIRC(SPHERE.x, SPHERE.y, SPHERE.R, 2.5, 0.1)}
${SIGNS('+', RING(SPHERE.x, SPHERE.y, 53, 5, 54), 17)}
${LINE(SPHERE.x, SPHERE.y, SPHERE.x - SPHERE.R, SPHERE.y, 1.5, true)}
${DOT(SPHERE.x, SPHERE.y, 2.5)}
${T(198, 262, 15, 'R', 'middle', '700')}
${DOT(262, 270)}${DOT(326, 270)}${DOT(230, 78)}
${T(262, 259, 16, 'A', 'middle', '700')}
${T(326, 296, 16, 'B', 'middle', '700')}
${T(216, 84, 16, 'C', 'end', '700')}
${T(286, 372, 13, 'insulating stand')}`
const sphereSvg = `${SVG_OPEN} viewBox="0 0 500 404">
${sphereBase}
</svg>`
const sphereAnswerSvg = `${SVG_OPEN} viewBox="0 0 500 404">
${sphereBase}
${G('accent', `<defs>${ARROW('arr-pf-es2a')}</defs>${ARR(326, 270, 470, 270, 'arr-pf-es2a', 2.5)}${ARR(230, 78, 230, 42, 'arr-pf-es2a', 2.5)}${T(398, 258, 14, 'E at B', 'middle', '700')}${T(244, 60, 14, 'E at C (one-fourth as long)', 'start', '700')}${T(262, 292, 14, 'E = 0', 'middle', '700')}`)}
</svg>`

/** Axes for the E(r) and V(r) sketches: r from 0 to 4R, one labeled tick on the vertical axis. */
const RX = (s: number) => 80 + 100 * s
const curve = (inside: 'zero' | 'flat') => {
  const pts = Array.from({ length: 31 }, (_, i) => 1 + i / 10).map((s) => `${RX(s)} ${(270 - 180 / (inside === 'zero' ? s * s : s)).toFixed(1)}`)
  const head = inside === 'zero' ? LINE(80, 270, 180, 270, 4.5) : LINE(80, 90, 180, 90, 3)
  return G('accent', `${head}${PATH(`M${pts.join(' L')}`, 3)}`)
}
const axes = (yName: string, tick: string, sample?: 'zero' | 'flat') => `${SVG_OPEN} viewBox="0 0 540 320">
<defs>${ARROW(`arr-pf-ax-${yName}${sample ?? ''}`)}</defs>
${ARR(80, 270, 516, 270, `arr-pf-ax-${yName}${sample ?? ''}`, 2)}
${ARR(80, 270, 80, 34, `arr-pf-ax-${yName}${sample ?? ''}`, 2)}
${[1, 2, 3, 4].map((s) => `${LINE(RX(s), 264, RX(s), 276, 2)}${T(RX(s), 295, 15, s === 1 ? 'R' : `${s}R`, 'middle')}`).join('')}
${LINE(74, 90, 86, 90, 2)}
${T(66, 95, 15, tick, 'end')}
${T(66, 275, 15, '0', 'end')}
${T(80, 295, 15, '0', 'middle')}
${T(526, 275, 16, 'r', 'start', '700')}
${T(80, 24, 16, yName, 'middle', '700')}
${sample ? `${G('muted', LINE(180, 90, 180, 270, 1.5, true))}${curve(sample)}` : ''}
</svg>`

/* ── es2-b: an oil drop between horizontal plates ───────────────────────── */

const platesSvg = `${SVG_OPEN} viewBox="0 0 560 300">
${LINE(140, 75, 60, 75, 2)}${LINE(60, 75, 60, 122, 2)}${LINE(60, 178, 60, 225, 2)}${LINE(60, 225, 140, 225, 2)}
${BOX(18, 122, 84, 56, 8, 2)}
${T(60, 146, 13, 'power', 'middle')}
${T(60, 163, 13, 'supply', 'middle')}
${RECT(140, 70, 300, 10, 2, 0.3)}
${RECT(140, 220, 300, 10, 2, 0.3)}
${T(290, 56, 14, 'upper plate', 'middle')}
${T(290, 252, 14, 'lower plate', 'middle')}
${DOT(290, 150, 6)}
${T(304, 146, 14, 'oil drop')}
${T(304, 164, 14, '(mass m, charge −q)')}
${VDIM(470, 80, 220)}
${T(482, 156, 17, 'd', 'start', '700')}
${G('muted', `${VDIM(200, 150, 220)}${T(190, 190, 14, 'd/2', 'end')}`)}
</svg>`

const fbdDotSvg = `${SVG_OPEN} viewBox="0 0 400 260">
${DOT(200, 130, 7)}
</svg>`
const fbdAnswerSvg = `${SVG_OPEN} viewBox="0 0 400 260">
${G('accent-2', `<defs>${ARROW('arr-pf-es2b-e')}</defs>${ARR(200, 130, 200, 20, 'arr-pf-es2b-e', 3)}${T(214, 60, 14, 'electric force (2mg)', 'start', '700')}`)}
${G('accent', `<defs>${ARROW('arr-pf-es2b-g')}</defs>${ARR(200, 130, 200, 185, 'arr-pf-es2b-g', 3)}${T(214, 172, 14, 'gravitational force (mg)', 'start', '700')}`)}
${DOT(200, 130, 7)}
</svg>`

export const ELECTROSTATICS_PART_FRQS: PartFrq[] = [
  /* ═══════════════ ap2-es1: electric charge and Coulomb's law ═══════════════ */
  {
    id: 'pf-ap2-es1-a',
    lessonKey: 'ap2-es1',
    slot: 1,
    type: 'lab',
    title: 'Finding the Charge on a Sphere from the Deflection of Its Twin',
    minutes: 30,
    blocks: [
      {
        text: String.raw`A group of students wants to determine the charge that was placed on a small conducting sphere. Sphere A, of mass $m$, hangs from a light insulating thread of length $L$. An identical sphere B is mounted on an insulating rod attached to a movable stand, with its center at the same height as the center of A. Both spheres are initially uncharged. Sphere B is given an unknown positive charge $Q_0$, touched briefly to sphere A, and moved away. When B is then brought toward A, sphere A is pushed aside and comes to rest with the thread at a small angle $\theta$ to the vertical, as shown in Figure 1.`,
      },
      {
        figure: {
          label: 'Figure 1',
          caption: 'Sphere A at rest after sphere B is brought near (angle exaggerated)',
          svg: pendulumSvg,
          alt: 'Sphere A hangs on a thread of length L from a support and is pushed to the right, so the thread makes an angle theta with the vertical. Sphere B sits to the left of A at the same height on a horizontal insulating rod held by a stand. The horizontal displacement of A from the vertical line is labeled x, and the center-to-center distance between B and A is labeled r. A ruler lies horizontally just below the spheres.',
        },
      },
      {
        text: String.raw`In addition to the apparatus shown, the students have an electronic balance and a meterstick. The ruler in Figure 1 is marked in millimeters and is fixed horizontally just below the spheres. The radius of each sphere is much smaller than any separation used.`,
      },
    ],
    parts: [
      {
        label: '(a)',
        prompt: String.raw`Describe an experimental procedure the students could use to collect the data needed to determine $Q_0$ from a graph. State each quantity to be measured and the equipment used to measure it, and include steps that reduce experimental uncertainty.`,
        rubric: [
          { description: String.raw`For using the ruler or meterstick to measure both the displacement $x$ of A from its hanging position and the center-to-center separation $r$ while A is at rest` },
          { description: String.raw`For measuring $m$ with the balance and $L$ (support to center of A) with the meterstick` },
          { description: String.raw`For repeating the measurements at several (at least four) different separations` },
          { description: String.raw`For a step that reduces experimental uncertainty, such as repeating each separation and averaging, reading the ruler from directly in front once A has stopped swinging, or repeating the first separation at the end to check that charge has not leaked away` },
        ],
        sampleAnswer: String.raw`Before hanging sphere A, measure its mass $m$ with the balance. Measure the length $L$ of the thread, from the support to the center of A, with the meterstick. With B far away, record the ruler reading under the center of A while it hangs straight down.

Move the stand so that B is near A and wait until A is at rest. Sighting from directly in front of the ruler, record the ruler readings under the centers of A and B. The displacement $x$ of A is its reading minus its straight-down reading, and the separation $r$ is the difference between the readings for A and B.

Repeat for at least five positions of the stand, so that $r$ covers a wide range. To reduce uncertainty, take each position three times and average the values of $x$ and $r$, and repeat the first position at the end to check that the spheres have not lost charge.`,
      },
      {
        label: '(b)',
        prompt: String.raw`The students want a graph that is a straight line if Coulomb's law describes the force between the spheres. Indicate what should be plotted on each axis, and state how each plotted quantity is obtained from the measurements in part (a).`,
        rubric: [
          { description: String.raw`For indicating a pair of quantities that gives a straight line: the electric force on A, found from $F = mgx/L$ (or $x$ itself), and $1/r^2$, or an equivalent pair such as $\sqrt{x}$ and $1/r$` },
        ],
        sampleAnswer: String.raw`Sphere A is at rest, so the forces on it balance: $T\cos\theta = mg$ and $T\sin\theta = F$, where $F$ is the electric force. Dividing, $F = mg\tan\theta$, and for a small angle $\tan\theta \approx x/L$, so $F = mgx/L$ for each trial.

The spheres are identical conductors, so after touching each carries $Q_0/2$, and Coulomb's law gives $F = \dfrac{k(Q_0/2)^2}{r^2}$.

Plot $F = mgx/L$ on the vertical axis and $1/r^2$, calculated from each measured $r$, on the horizontal axis. The points should lie on a straight line through the origin. (Because $m$, $g$ and $L$ are the same in every trial, $x$ plotted against $1/r^2$ is a straight line too.)`,
      },
      {
        label: '(c)',
        prompt: String.raw`The students use a sphere A of mass $m = 5.0 \times 10^{-4}$ kg on a thread of length $L = 0.80$ m and obtain the data below. The angles are small enough that $\tan\theta \approx x/L$.

| Trial | Separation $r$ (m) | Displacement $x$ (cm) |
| :-: | :-: | :-: |
| 1 | 0.060 | 4.0 |
| 2 | 0.070 | 3.1 |
| 3 | 0.080 | 2.3 |
| 4 | 0.100 | 1.4 |
| 5 | 0.140 | 0.8 |

On a copy of the grid in Figure 2, plot the quantities you indicated in part (b). You may plot $x$ in place of the force. Calculate any values you need, label both axes with the quantities and their units, mark a numerical scale on each axis, and draw a best-fit line.`,
        figure: {
          label: 'Figure 2',
          caption: 'Grid for the graph in part (c)',
          svg: labGridSvg,
          alt: 'A blank graph grid, 12 squares wide and 10 squares tall, with unlabeled horizontal and vertical axes along the bottom and left edges.',
        },
        rubric: [
          { description: String.raw`For labeling both axes with the plotted quantities and their units` },
          { description: String.raw`For plotting the five data points correctly on linear scales, using the pair of quantities chosen in part (b) (for $x$ against $1/r^2$, the points are at $1/r^2 = 278$, 204, 156, 100 and 51 m$^{-2}$)` },
          { description: String.raw`For a straight best-fit line that follows the trend of the points, with points on both sides of it (not a line drawn from point to point)` },
        ],
        sampleAnswer: String.raw`Plot $x$ against $1/r^2$. Since $mgx/L = kq^2/r^2$, where $q$ is the charge on each sphere, $x$ is directly proportional to $1/r^2$.

| Trial | $1/r^2$ (m$^{-2}$) | $x$ (cm) |
| :-: | :-: | :-: |
| 1 | 278 | 4.0 |
| 2 | 204 | 3.1 |
| 3 | 156 | 2.3 |
| 4 | 100 | 1.4 |
| 5 | 51 | 0.8 |

The horizontal axis is $1/r^2$ from 0 to 300 m$^{-2}$ (25 m$^{-2}$ per square), and the vertical axis is $x$ from 0 to 5.0 cm (0.5 cm per square). The best-fit line is straight, passes very close to the origin, and has two points slightly above it, two slightly below it and one on it.`,
        sampleFigure: {
          label: 'Sample graph',
          caption: 'Displacement of sphere A as a function of $1/r^2$, with the best-fit line',
          svg: labGraphSvg,
          alt: 'A graph of displacement x in centimeters, from 0 to 5.0, against one over r squared in inverse square meters, from 0 to 300. Five data points rise from about 0.8 centimeters at 51 to 4.0 centimeters at 278. A straight best-fit line runs from near the origin to about 4.4 centimeters at 300.',
        },
      },
      {
        label: '(d)',
        prompt: String.raw`Use your best-fit line to calculate the charge $Q_0$ that was placed on sphere B before it touched sphere A.`,
        rubric: [
          { description: String.raw`For calculating the slope from two points that lie on the best-fit line and are far apart (data points only if the line passes through them)` },
          { description: String.raw`For a value of $Q_0$ that follows correctly from your own slope, with the slope converted to SI units and a charge of $Q_0/2$ on each sphere (about $2 \times 10^{-8}$ C for the sample line). A slope left in centimeters, or an answer that is the charge on one sphere, does not earn this point` },
        ],
        sampleAnswer: String.raw`Two points on the line are (100 m$^{-2}$, 1.48 cm) and (250 m$^{-2}$, 3.66 cm), so

$\text{slope} = \dfrac{(3.66 - 1.48)\ \text{cm}}{(250 - 100)\ \text{m}^{-2}} = 0.0145\ \text{cm}\cdot\text{m}^2 = 1.45 \times 10^{-4}\ \text{m}^3$.

With charge $q$ on each sphere, $\dfrac{mgx}{L} = \dfrac{kq^2}{r^2}$, so $x = \dfrac{kq^2L}{mg}\left(\dfrac{1}{r^2}\right)$ and the slope is $\dfrac{kq^2L}{mg}$.

$q = \sqrt{\dfrac{(\text{slope})\,mg}{kL}} = \sqrt{\dfrac{(1.45 \times 10^{-4})(5.0 \times 10^{-4})(9.8)}{(9.0 \times 10^{9})(0.80)}} = 9.9 \times 10^{-9}$ C.

The charge $Q_0$ was shared equally by the two identical spheres, so $Q_0 = 2q = 2.0 \times 10^{-8}$ C.`,
      },
    ],
  },
  {
    id: 'pf-ap2-es1-b',
    lessonKey: 'ap2-es1',
    slot: 2,
    type: 'qqt',
    title: 'A Charged Bead Between Two Charged Spheres',
    minutes: 20,
    blocks: [
      {
        text: String.raw`Two identical small conducting spheres, X and Y, are held on insulating stands with their centers a distance $3d$ apart. Each sphere carries a charge $+Q$. A small bead with charge $+q_0$ is fixed at point P on the line joining the centers of the spheres, a distance $d$ from the center of X and a distance $2d$ from the center of Y, as shown in Figure 1. The spheres and the bead can be treated as point charges.`,
      },
      {
        figure: {
          label: 'Figure 1',
          caption: 'The bead at point P between spheres X and Y',
          svg: beadSvg,
          alt: 'Sphere X with charge plus Q is on the left and sphere Y with charge plus Q is on the right, on one horizontal line. A bead with charge plus q-zero is at point P on the line between them, a distance d from X and a distance 2d from Y.',
        },
      },
      {
        text: String.raw`A third conducting sphere, Z, is identical to X and Y, is initially uncharged, and is held by an insulating handle. Sphere Z is touched briefly to sphere Y and is then taken far away. Spheres X and Y and the bead do not move.`,
      },
    ],
    parts: [
      {
        label: '(a)',
        prompt: String.raw`Indicate whether the magnitude of the net electric force on the bead after sphere Z is taken away is greater than, less than, or equal to the magnitude of the net electric force on the bead before sphere Z touched sphere Y. Justify your answer without manipulating equations.`,
        rubric: [
          { description: String.raw`For indicating that the force Y exerts on the bead decreases, because Y gives up some of its charge to Z` },
          { description: String.raw`For indicating that the forces X and Y exert on the bead are in opposite directions` },
          { description: String.raw`For indicating that the force from X is the larger of the two, because X is closer to the bead and its charge is at least as large as the charge on Y` },
          { description: String.raw`For concluding that the net force is greater, because the force from X does not change and a smaller force now opposes it` },
        ],
        sampleAnswer: String.raw`Greater than. The bead and both spheres are positive, so X pushes the bead to the right and Y pushes it to the left: the two forces oppose each other. Before the contact the charges on X and Y are equal, and X is closer to the bead, so the push from X is the larger one and the net force points to the right, away from X.

When the neutral sphere Z touches Y, the two identical conductors share the charge on Y, so Y is left with less charge and pushes the bead to the left with a smaller force. The force from X depends only on X, the bead and their separation, so it does not change. A smaller force now opposes the same larger force, so the net force on the bead is greater than before.`,
      },
      {
        label: '(b)',
        prompt: String.raw`Take the direction from X toward Y as positive. Starting from Coulomb's law, derive an expression for the net electric force $F_{\text{net}}$ on the bead when sphere X has charge $+Q$ and sphere Y has charge $+Q_Y$. Express your answer in terms of $Q$, $Q_Y$, $q_0$, $d$ and physical constants.`,
        rubric: [
          { description: String.raw`For applying Coulomb's law to each sphere and the bead with that sphere's own separation: $F_X = \dfrac{kQq_0}{d^2}$ and $F_Y = \dfrac{kQ_Yq_0}{(2d)^2}$` },
          { description: String.raw`For giving the two forces opposite signs and combining them into $F_{\text{net}} = \dfrac{kq_0}{d^2}\left(Q - \dfrac{Q_Y}{4}\right)$ or an equivalent expression` },
        ],
        sampleAnswer: String.raw`Coulomb's law, $F = \dfrac{k|q_1q_2|}{r^2}$, applied to each sphere and the bead:

$F_X = \dfrac{kQq_0}{d^2}$, directed away from X, which is the positive direction.

$F_Y = \dfrac{kQ_Yq_0}{(2d)^2} = \dfrac{kQ_Yq_0}{4d^2}$, directed away from Y, which is the negative direction.

$F_{\text{net}} = F_X - F_Y = \dfrac{kQq_0}{d^2} - \dfrac{kQ_Yq_0}{4d^2} = \dfrac{kq_0}{d^2}\left(Q - \dfrac{Q_Y}{4}\right)$`,
      },
      {
        label: '(c)',
        prompt: String.raw`Does your expression from part (b) agree with your answer to part (a)? Explain, referring to the expression and to the charge on sphere Y before and after sphere Z touches it.`,
        rubric: [
          { description: String.raw`For using the charge on Y before ($Q_Y = Q$) and after (a smaller $Q_Y$; $Q/2$ for identical spheres) in your expression from part (b)` },
          { description: String.raw`For a statement of whether the net force increases or decreases that follows correctly from your own expression in part (b), compared explicitly with your answer to part (a). With the expression above, $F_{\text{net}}$ rises from $\dfrac{3kQq_0}{4d^2}$ to $\dfrac{7kQq_0}{8d^2}$, which agrees with "greater than". This point can be earned with an incorrect expression or an incorrect part (a), provided the comparison is consistent with them` },
        ],
        sampleAnswer: String.raw`Yes. Before the contact $Q_Y = Q$, so $F_{\text{net}} = \dfrac{kq_0}{d^2}\left(Q - \dfrac{Q}{4}\right) = \dfrac{3kQq_0}{4d^2}$.

Identical conducting spheres share charge equally, so after the contact $Q_Y = Q/2$ and $F_{\text{net}} = \dfrac{kq_0}{d^2}\left(Q - \dfrac{Q}{8}\right) = \dfrac{7kQq_0}{8d^2}$.

In the expression $Q_Y$ appears in a term that is subtracted, so a smaller $Q_Y$ gives a larger $F_{\text{net}}$: the net force rises from $\tfrac{3}{4}$ to $\tfrac{7}{8}$ of $\dfrac{kQq_0}{d^2}$. This agrees with the claim in part (a) that the net force on the bead is greater after the contact.`,
      },
    ],
  },

  /* ═══════════════ ap2-es2: electric fields and electric potential ═══════════════ */
  {
    id: 'pf-ap2-es2-a',
    lessonKey: 'ap2-es2',
    slot: 1,
    type: 'tbr',
    title: 'Field and Potential of a Charged Metal Sphere',
    minutes: 25,
    blocks: [
      {
        text: String.raw`A solid metal sphere of radius $R$ rests on an insulating stand, far from all other objects. The sphere carries a positive charge $+Q$ and is in electrostatic equilibrium. Figure 1 shows a cross section through the center of the sphere. Point A is inside the metal, a distance $R/2$ from the center. Point B is a distance $3R/2$ from the center, and point C is a distance $3R$ from the center.`,
      },
      {
        figure: {
          label: 'Figure 1',
          caption: 'Cross section of the charged sphere, with points A, B and C',
          svg: sphereSvg,
          alt: 'A circle of radius R on an insulating stand, with plus signs just inside its edge. Point A is inside the circle, halfway from the center to the right edge. Point B is outside the circle, directly to the right of the center at one and a half radii. Point C is directly above the center at three radii.',
        },
      },
      {
        text: String.raw`Outside the sphere, the electric field and the electric potential are the same as those of a point charge $+Q$ located at the center of the sphere. The electric potential is zero very far from the sphere.`,
      },
    ],
    parts: [
      {
        label: '(a)',
        prompt: String.raw`On a copy of Figure 1, draw an arrow that starts on point B and an arrow that starts on point C to represent the electric field at each point. The relative lengths of the two arrows should reflect the relative magnitudes of the fields. At point A, draw an arrow if the electric field is not zero, or write "$E = 0$" if it is zero.`,
        rubric: [
          { description: String.raw`For arrows at B and at C that each point directly away from the center of the sphere` },
          { description: String.raw`For an arrow at B that is noticeably longer than the arrow at C (at least twice as long; the exact ratio is 4 to 1)` },
          { description: String.raw`For writing "$E = 0$" at A, with no arrow drawn there` },
        ],
        sampleAnswer: String.raw`At B the arrow points to the right, directly away from the center of the sphere, because the field of a positive charge points away from it. At C the arrow points straight up, also directly away from the center. C is twice as far from the center as B ($3R$ compared with $3R/2$) and the field outside falls off as $1/r^2$, so the arrow at C is one-fourth as long as the arrow at B. Point A is inside a conductor in equilibrium, so $E = 0$ there and no arrow is drawn.`,
        sampleFigure: {
          label: 'Sample diagram',
          caption: 'Electric field arrows at B and C; the field at A is zero',
          svg: sphereAnswerSvg,
          alt: 'The sphere diagram with a long arrow starting at B and pointing to the right, away from the center, and a short arrow starting at C and pointing straight up, one-fourth as long. The label E equals 0 is written beside point A, where no arrow is drawn.',
        },
      },
      {
        label: '(b)',
        prompt: String.raw`A proton of mass $m_p$ and charge $+e$ is released from rest just outside the surface of the sphere, a distance $R$ from its center. The only force on the proton is the electric force from the sphere. Starting from conservation of energy, derive an expression for the speed $v$ of the proton when it is a distance $3R$ from the center of the sphere. Express your answer in terms of $Q$, $R$, $m_p$, $e$ and physical constants.`,
        rubric: [
          { description: String.raw`For a conservation of energy statement that includes electric potential energy at both positions and kinetic energy at $3R$, with zero initial kinetic energy` },
          { description: String.raw`For correct potential energies at the two positions: $\dfrac{keQ}{R}$ and $\dfrac{keQ}{3R}$ (or $\text{eV}$ with $V = kQ/r$)` },
          { description: String.raw`For a correct final expression: $v = \sqrt{\dfrac{4keQ}{3m_pR}}$ or equivalent` },
        ],
        sampleAnswer: String.raw`$K_i + U_i = K_f + U_f$, with $K_i = 0$.

Outside the sphere the potential is that of a point charge, $V = \dfrac{kQ}{r}$, and the proton's potential energy is $U = eV = \dfrac{keQ}{r}$.

$0 + \dfrac{keQ}{R} = \dfrac{1}{2}m_pv^2 + \dfrac{keQ}{3R}$

$\dfrac{1}{2}m_pv^2 = \dfrac{keQ}{R}\left(1 - \dfrac{1}{3}\right) = \dfrac{2keQ}{3R}$

$v = \sqrt{\dfrac{4keQ}{3m_pR}}$`,
      },
      {
        label: '(c)(i)',
        prompt: String.raw`On a copy of the axes in Figure 2, sketch a graph of the magnitude $E$ of the electric field as a function of the distance $r$ from the center of the sphere, from $r = 0$ to $r = 4R$. On the vertical axis, $E_0 = kQ/R^2$ is the magnitude of the field just outside the surface of the sphere.`,
        figure: {
          label: 'Figure 2',
          caption: 'Axes for the graph of $E$ as a function of $r$',
          svg: axes('E', 'E₀'),
          alt: 'Blank axes. The horizontal axis is the distance r, with tick marks at R, 2R, 3R and 4R. The vertical axis is the field magnitude E, with one tick mark labeled E-zero near the top.',
        },
        rubric: [
          { description: String.raw`For a graph with $E = 0$ for all $r < R$` },
          { description: String.raw`For a concave-up curve for $r > R$ that starts at $E_0$ at $r = R$ and has fallen to about $E_0/4$ at $r = 2R$ (clearly below half of $E_0$), without reaching zero` },
        ],
        sampleAnswer: String.raw`For $r < R$ the graph lies on the horizontal axis, because the field inside the metal is zero. At $r = R$ the graph jumps up to $E_0$. For $r > R$ it follows $E = kQ/r^2$: a concave-up curve that falls steeply at first, passes through $E_0/4$ at $2R$, $E_0/9$ at $3R$ and $E_0/16$ at $4R$, and approaches zero without reaching it.`,
        sampleFigure: {
          label: 'Sample graph',
          caption: 'Magnitude of the electric field as a function of $r$',
          svg: axes('E', 'E₀', 'zero'),
          alt: 'The graph of E against r. E is zero from r equals 0 to r equals R. A dashed vertical guide at r equals R marks where it jumps to E-zero. It then falls along a concave-up curve through one-fourth of E-zero at 2R and close to zero at 4R.',
        },
      },
      {
        label: '(c)(ii)',
        prompt: String.raw`On a copy of the axes in Figure 3, sketch a graph of the electric potential $V$ as a function of the distance $r$ from the center of the sphere, from $r = 0$ to $r = 4R$. On the vertical axis, $V_0 = kQ/R$ is the potential at the surface of the sphere.`,
        figure: {
          label: 'Figure 3',
          caption: 'Axes for the graph of $V$ as a function of $r$',
          svg: axes('V', 'V₀'),
          alt: 'Blank axes. The horizontal axis is the distance r, with tick marks at R, 2R, 3R and 4R. The vertical axis is the potential V, with one tick mark labeled V-zero near the top.',
        },
        rubric: [
          { description: String.raw`For a horizontal line at $V_0$ for all $r \le R$` },
          { description: String.raw`For a curve that is continuous at $r = R$ and decreases with a concave-up shape, staying above zero out to $r = 4R$` },
        ],
        sampleAnswer: String.raw`For $r \le R$ the graph is a horizontal line at $V_0$, because every point of a conductor in equilibrium is at the same potential as its surface. For $r > R$ it follows $V = kQ/r$: starting at $V_0$ with no jump, a concave-up curve that passes through $V_0/2$ at $2R$, $V_0/3$ at $3R$ and $V_0/4$ at $4R$, and approaches zero without reaching it.`,
        sampleFigure: {
          label: 'Sample graph',
          caption: 'Electric potential as a function of $r$',
          svg: axes('V', 'V₀', 'flat'),
          alt: 'The graph of V against r. V is constant at V-zero from r equals 0 to r equals R, then falls along a concave-up curve through half of V-zero at 2R, one-third at 3R and one-fourth at 4R.',
        },
      },
      {
        label: '(d)',
        prompt: String.raw`The electric field at a point is related to how the electric potential changes with position near that point. Explain how the shape of your potential graph in part (c)(ii) is consistent with both your field graph in part (c)(i) and the directions of the arrows you drew in part (a).`,
        rubric: [
          { description: String.raw`For linking the steepness (slope) of the potential graph to the size of the field in at least one region: the $V$ graph is flat for $r < R$, where $E = 0$, or it becomes less steep as $r$ increases beyond $R$, where $E$ decreases` },
          { description: String.raw`For stating that the field points toward lower potential, which is outward because the $V$ graph falls as $r$ increases, as the arrows in part (a) show` },
        ],
        sampleAnswer: String.raw`The magnitude of the field is the rate at which the potential changes with distance, $E = \left|\dfrac{\Delta V}{\Delta r}\right|$, which is the steepness of the $V$ graph. For $r < R$ the $V$ graph is horizontal, so its slope is zero, matching $E = 0$ inside the sphere. For $r > R$ the $V$ graph is steepest just outside the surface and becomes flatter as $r$ increases, matching an $E$ graph that is largest at $r = R$ and falls toward zero.

The field points from higher potential toward lower potential. Outside the sphere the $V$ graph falls as $r$ increases, so the field points in the direction of increasing $r$: directly away from the sphere, as the arrows at B and C show.`,
      },
    ],
  },
  {
    id: 'pf-ap2-es2-b',
    lessonKey: 'ap2-es2',
    slot: 2,
    type: 'mr',
    title: 'A Charged Oil Drop Between Parallel Plates',
    minutes: 20,
    blocks: [
      {
        text: String.raw`Two large horizontal metal plates are a distance $d$ apart inside a chamber from which the air has been removed. The plates are connected to a variable power supply that sets the potential difference between them, and the electric field between the plates is uniform. A tiny oil drop of mass $m$ carries a few excess electrons, so its charge is $-q$, where $q$ is a positive quantity. When the potential difference between the plates is $V_0$, the drop remains at rest at a point midway between the plates, as shown in Figure 1.`,
      },
      {
        figure: {
          label: 'Figure 1',
          caption: 'The oil drop at rest midway between the plates',
          svg: platesSvg,
          alt: 'Two horizontal plates, one above the other, a distance d apart and connected by wires to a variable power supply. An oil drop of mass m and charge negative q sits midway between the plates, a distance d over 2 above the lower plate.',
        },
      },
    ],
    parts: [
      {
        label: '(a)',
        prompt: String.raw`Starting from Newton's second law, derive an expression for $q$ in terms of $m$, $d$, $V_0$ and physical constants.`,
        rubric: [
          { description: String.raw`For setting the net force on the drop equal to zero, so that the magnitude of the electric force equals the weight: $qE = mg$` },
          { description: String.raw`For substituting $E = V_0/d$ to reach $q = \dfrac{mgd}{V_0}$` },
        ],
        sampleAnswer: String.raw`The drop is at rest, so $\Sigma F = ma = 0$. The electric force acts upward and the gravitational force acts downward:

$qE - mg = 0$

The field between the plates is uniform, with $E = \dfrac{V_0}{d}$, so

$\dfrac{qV_0}{d} = mg \quad\Rightarrow\quad q = \dfrac{mgd}{V_0}$`,
      },
      {
        label: '(b)',
        prompt: String.raw`For one drop, $m = 3.0 \times 10^{-15}$ kg, $d = 8.0$ mm and $V_0 = 490$ V. Calculate the number of excess electrons on the drop.`,
        rubric: [
          { description: String.raw`For substituting into the expression from part (a) with $d$ in meters ($q = 4.8 \times 10^{-19}$ C, or a value consistent with part (a))` },
          { description: String.raw`For dividing the charge by $e = 1.6 \times 10^{-19}$ C to obtain the number of electrons (3, or a number consistent with the calculated charge)` },
        ],
        sampleAnswer: String.raw`$q = \dfrac{mgd}{V_0} = \dfrac{(3.0 \times 10^{-15}\ \text{kg})(9.8\ \text{m/s}^2)(8.0 \times 10^{-3}\ \text{m})}{490\ \text{V}} = 4.8 \times 10^{-19}$ C

$n = \dfrac{q}{e} = \dfrac{4.8 \times 10^{-19}\ \text{C}}{1.6 \times 10^{-19}\ \text{C}} = 3$ excess electrons`,
      },
      {
        label: '(c)(i)',
        prompt: String.raw`The potential difference between the plates is suddenly increased to $2V_0$, and the drop moves toward the upper plate. On a copy of the dot in Figure 2, which represents the drop, draw and label the forces (not components) exerted on the drop while it is moving between the plates. Each force must be a distinct arrow that starts on the dot, and the relative lengths of the arrows should reflect the relative magnitudes of the forces.`,
        figure: {
          label: 'Figure 2',
          caption: 'Dot representing the oil drop',
          svg: fbdDotSvg,
          alt: 'A single dot representing the oil drop, with empty space around it for drawing force arrows.',
        },
        rubric: [
          { description: String.raw`For exactly two labeled arrows that start on the dot: an electric force directed upward and a gravitational force directed downward` },
          { description: String.raw`For an upward arrow that is clearly longer than the downward arrow (the exact ratio is 2 to 1)` },
        ],
        sampleAnswer: String.raw`Two forces act on the drop. The electric force points up and the gravitational force points down. Doubling the potential difference doubles the field and so doubles the electric force, from $mg$ to $2mg$, so the upward arrow is twice as long as the downward arrow.`,
        sampleFigure: {
          label: 'Sample diagram',
          caption: 'Forces on the drop when the potential difference is $2V_0$',
          svg: fbdAnswerSvg,
          alt: 'A dot with two arrows starting on it: an upward arrow labeled electric force, 2mg, and a downward arrow half as long labeled gravitational force, mg.',
        },
      },
      {
        label: '(c)(ii)',
        prompt: String.raw`Derive an expression for the speed $v$ of the drop at the instant it reaches the upper plate, in terms of $d$ and physical constants.`,
        rubric: [
          { description: String.raw`For applying Newton's second law with the electric force for a potential difference of $2V_0$ and the weight, $\dfrac{q(2V_0)}{d} - mg = ma$ (or the work-energy theorem with the work done by both forces over the distance $d/2$)` },
          { description: String.raw`For a final expression in terms of $d$ and $g$ only that follows correctly from that equation, your expression for $q$ from part (a), and a displacement of $d/2$ from rest. With $q = mgd/V_0$ this is $v = \sqrt{gd}$` },
        ],
        sampleAnswer: String.raw`Take up as positive. The field is now $\dfrac{2V_0}{d}$, so

$\Sigma F = \dfrac{q(2V_0)}{d} - mg = ma$

From part (a), $\dfrac{qV_0}{d} = mg$, so the electric force is $2mg$:

$2mg - mg = ma \quad\Rightarrow\quad a = g$, directed upward.

The acceleration is constant, and the drop starts from rest and rises a distance $d/2$:

$v^2 = 0 + 2a\left(\dfrac{d}{2}\right) = gd \quad\Rightarrow\quad v = \sqrt{gd}$

Check with energy: the drop moves through a potential difference of $V_0$ (half of $2V_0$), so $qV_0 - mg\dfrac{d}{2} = \dfrac{1}{2}mv^2$. With $qV_0 = mgd$ this gives $\dfrac{1}{2}mv^2 = \dfrac{mgd}{2}$, the same result.`,
      },
      {
        label: '(d)',
        prompt: String.raw`The procedure is repeated between the same plates with a second drop that has charge $-q$ and mass $2m$. The potential difference is first adjusted so that this drop is at rest midway between the plates and is then suddenly doubled. Indicate whether the speed of the second drop when it reaches the upper plate is greater than, less than, or equal to the speed $v$ found in part (c)(ii). Justify your answer by referring to your expression from part (c)(ii).`,
        rubric: [
          { description: String.raw`For a claim (greater than, less than, or equal to) that is supported by a reference to your expression from part (c)(ii) and matches what that expression predicts. With $v = \sqrt{gd}$ the claim is "equal to". A claim with no supporting reasoning does not earn this point` },
          { description: String.raw`For reasoning from how your expression depends on the quantities that changed: with $v = \sqrt{gd}$, the mass and the charge of the drop do not appear, and $d$ and $g$ are the same for both drops` },
        ],
        sampleAnswer: String.raw`Equal to $v$. The expression $v = \sqrt{gd}$ depends only on $g$ and the plate separation $d$. The mass and the charge of the drop do not appear in it, and $d$ is unchanged. The heavier drop needs twice the potential difference to stay at rest, but once that potential difference is doubled the electric force is again twice the drop's weight, so the net force is equal to its weight, its acceleration is $g$ upward, and it reaches the upper plate, a distance $d/2$ away, with the same speed.`,
      },
    ],
  },
]
