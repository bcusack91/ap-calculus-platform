import type { PartFrq } from './types'
import { ARR, ARROW, BATV, BOX, BULB, CAPH, CAPV, DIM, LINE, METER, PATH, RES, SUB, SVG_OPEN, T, WIRE_BAT } from '../../deck-figures/mcat-cp-circuits'

/**
 * End-of-lesson free-response questions for the three AP Physics 2 circuits
 * video lessons (two per lesson: slot 1 and slot 2, different types).
 *
 *   ap2-circ1  a  qqt  hot-wire foam cutter (resistivity, Ohm's law, power at fixed potential difference)
 *              b  lab  emf and internal resistance of a lantern battery
 *   ap2-circ2  a  tbr  night-light: lamp in parallel with a photoresistor behind a series resistor
 *              b  mr   liquid-level sensor: two capacitors in series, one filled with a dielectric liquid
 *   ap2-circ3  a  mr   two batteries and a capacitor (Kirchhoff's rules, t = 0 and steady state)
 *              b  qqt  a second identical cell added in parallel (cells, junction and loop rules)
 *
 * Every figure is drawn here with the circuit symbols of the Circuits deck.
 * Curves on the sample graphs follow the derived expression exactly
 * (X/(R + 2X), κ/(κ + 1), 1 − e^(−t/τ)); the lab data scatter about
 * ΔV = 6.2 V − (0.75 Ω)I. Nothing is taken from a released exam question.
 */

const DOT = (x: number, y: number, r = 4) => `<circle cx="${x}" cy="${y}" r="${r}" fill="currentColor"/>`
const CONTACT = (x: number, y: number) => `<circle class="fig-bg" cx="${x}" cy="${y}" r="5" stroke="currentColor" stroke-width="2.5"/>`
const MUTED = (inner: string) => `<g class="fig-muted">${inner}</g>`
const BLUE = (inner: string) => `<g class="fig-accent">${inner}</g>`
const RED = (inner: string) => `<g class="fig-accent-2">${inner}</g>`

/* ── sketch axes (viewBox 520 × 345; plot area 380 × 230 from the origin at 90, 280) ── */
const AX = { x0: 90, y0: 280, w: 380, h: 230 }
const fx = (u: number) => AX.x0 + AX.w * u
const fy = (v: number) => AX.y0 - AX.h * v

function axes(
  id: string,
  o: { xLabel: string; yLabel: string; xTicks?: [number, string][]; yTicks?: [number, string][]; body?: string },
): string {
  const m = `arr-pf-${id}`
  return `${SVG_OPEN} viewBox="0 0 520 345">
<defs>${ARROW(m)}</defs>
${ARR(AX.x0, AX.y0, 498, AX.y0, m, 2.5)}${ARR(AX.x0, AX.y0, AX.x0, 36, m, 2.5)}
${T(AX.x0, 24, 16, o.yLabel, 'middle')}${T(280, 334, 16, o.xLabel, 'middle')}
${(o.xTicks ?? []).map(([u, l]) => `${LINE(fx(u), AX.y0 - 5, fx(u), AX.y0 + 5, 2)}${T(fx(u), AX.y0 + 22, 14, l, 'middle')}`).join('')}
${(o.yTicks ?? []).map(([v, l]) => `${LINE(AX.x0 - 5, fy(v), AX.x0 + 5, fy(v), 2)}${T(AX.x0 - 12, fy(v) + 5, 14, l, 'end')}`).join('')}
${o.body ?? ''}
</svg>`
}

/** A smooth curve through f sampled on u in [u0, u1] (normalized plot units). */
const curve = (f: (u: number) => number, u0 = 0, u1 = 1) => {
  const pts: [number, number][] = []
  for (let k = 0; k <= 80; k++) {
    const u = u0 + ((u1 - u0) * k) / 80
    pts.push([fx(u), fy(f(u))])
  }
  return BLUE(`<path d="${PATH(pts)}" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>`)
}
const asymptote = (v: number) => MUTED(LINE(AX.x0, fy(v), fx(1) + 10, fy(v), 2, true))

/* ── circ1-a: hot-wire foam cutter ───────────────────────────────────────── */
const foamCutterSvg = `${SVG_OPEN} viewBox="0 0 640 220">
${RED(LINE(110, 62, 530, 62, 4.5))}
${LINE(110, 62, 110, 172)}${LINE(110, 172, 250, 172)}${LINE(530, 62, 530, 172)}${LINE(530, 172, 390, 172)}
${DOT(110, 62, 5)}${DOT(530, 62, 5)}
${BOX(250, 142, 140, 60, 10, 2.5, 0.05)}
${T(320, 168, 15, 'power supply', 'middle', '700')}${T(320, 189, 15, 'ΔV', 'middle')}
${T(238, 164, 17, '+', 'end')}${T(402, 164, 17, '−', 'start')}
${T(320, 38, 15, 'nichrome wire (diameter d, resistivity ρ)', 'middle')}
${MUTED(DIM(110, 530, 92))}
${T(320, 116, 16, 'L', 'middle', '700')}
</svg>`

/* ── circ1-b: battery test circuit, grid and sample graph ────────────────── */
const batteryLabSvg = `${SVG_OPEN} viewBox="0 0 660 300">
<defs>${ARROW('arr-pf-lab')}</defs>
${MUTED(BOX(60, 64, 120, 190, 12, 2, 0.06, true))}
${LINE(120, 44, 120, 72)}${RES(120, 72, 120, 152)}${LINE(120, 152, 120, 194)}${BATV(120, 200)}${LINE(120, 206, 120, 268)}
${LINE(120, 44, 420, 44)}${LINE(470, 44, 540, 44)}
${LINE(420, 44, 464, 22, 3)}${CONTACT(420, 44)}${CONTACT(470, 44)}
${RES(540, 44, 540, 268)}${ARR(508, 190, 572, 124, 'arr-pf-lab', 2.5)}
${LINE(540, 268, 120, 268)}
${LINE(250, 44, 250, 268)}${METER(250, 156, 'V')}${METER(340, 44, 'A')}
${DOT(250, 44)}${DOT(250, 268)}
${T(142, 118, 18, 'r', 'start', '700')}${T(146, 206, 18, 'ε', 'start', '700')}
${T(106, 58, 17, '+', 'end')}${T(106, 264, 17, '−', 'end')}
${T(120, 290, 15, 'battery', 'middle')}
${T(445, 72, 15, 'switch', 'middle')}
${T(580, 152, 15, 'variable')}${T(580, 171, 15, 'resistor')}
</svg>`

const GRID = { x0: 90, y0: 290, cw: 40, ch: 25, nx: 12, ny: 10 }
const gridLines = () => {
  let s = ''
  for (let i = 0; i <= GRID.nx; i++) s += LINE(GRID.x0 + i * GRID.cw, GRID.y0, GRID.x0 + i * GRID.cw, GRID.y0 - GRID.ny * GRID.ch, 1)
  for (let j = 0; j <= GRID.ny; j++) s += LINE(GRID.x0, GRID.y0 - j * GRID.ch, GRID.x0 + GRID.nx * GRID.cw, GRID.y0 - j * GRID.ch, 1)
  return MUTED(s)
}
const gridFrame = `${LINE(GRID.x0, GRID.y0, GRID.x0 + GRID.nx * GRID.cw, GRID.y0, 2.5)}${LINE(GRID.x0, GRID.y0, GRID.x0, GRID.y0 - GRID.ny * GRID.ch, 2.5)}`
const blankGridSvg = `${SVG_OPEN} viewBox="0 0 600 350">
${gridLines()}${gridFrame}
</svg>`

/** Lab data (group 2): load resistance (Ω) and terminal potential difference (V). */
const LAB_R = [2.0, 3.0, 5.0, 8.0, 12.0, 20.0]
const LAB_V = [4.52, 4.94, 5.4, 5.66, 5.84, 5.97]
const gx = (i: number) => GRID.x0 + (i / 2.4) * GRID.nx * GRID.cw
const gy = (v: number) => GRID.y0 - ((v - 4.0) / 2.5) * GRID.ny * GRID.ch
const labGraphSvg = `${SVG_OPEN} viewBox="0 0 600 350">
${gridLines()}${gridFrame}
${[0, 0.4, 0.8, 1.2, 1.6, 2.0, 2.4].map((i) => T(gx(i), GRID.y0 + 20, 14, i.toFixed(1), 'middle')).join('')}
${[4.0, 4.5, 5.0, 5.5, 6.0, 6.5].map((v) => T(GRID.x0 - 10, gy(v) + 5, 14, v.toFixed(1), 'end')).join('')}
${T(330, 340, 15, 'Current, I (A)', 'middle')}
<text x="26" y="165" font-size="15" text-anchor="middle" fill="currentColor" transform="rotate(-90 26 165)">Terminal potential difference, ΔV (V)</text>
${BLUE(LINE(gx(0), gy(6.2), gx(2.4), gy(6.2 - 0.75 * 2.4), 2.5))}
${LAB_R.map((r, k) => DOT(gx(LAB_V[k] / r), gy(LAB_V[k]), 5)).join('')}
</svg>`

/* ── circ2-a: night-light circuit and its graph ──────────────────────────── */
const nightLightSvg = `${SVG_OPEN} viewBox="0 0 660 300">
${WIRE_BAT(90, 50, 250, 150)}
${T(70, 149, 17, '+', 'end')}${T(70, 171, 17, '−', 'end')}${T(114, 157, 18, 'ε', 'start', '700')}
${LINE(90, 50, 140, 50)}${RES(140, 50, 280, 50)}${LINE(280, 50, 570, 50)}
${T(210, 30, 17, 'R', 'middle', '700')}
${LINE(330, 50, 330, 250)}${BULB(330, 150)}
${RES(450, 50, 450, 250)}
${LINE(570, 50, 570, 250)}${METER(570, 150, 'V')}
${LINE(570, 250, 90, 250)}
${DOT(330, 50)}${DOT(450, 50)}${DOT(330, 250)}${DOT(450, 250)}
${T(354, 146, 15, 'lamp,')}${T(354, 165, 15, 'R')}
${T(472, 146, 15, 'photo-')}${T(472, 165, 15, 'resistor, X')}
</svg>`

const nightAxes = { xLabel: 'X', yLabel: SUB('ΔV', 'L', 16) }
const nightAxesSvg = axes('night-blank', { ...nightAxes, xTicks: [[0, '0']] })
const nightGraphSvg = axes('night', {
  ...nightAxes,
  xTicks: [[0, '0'], [0.125, 'R'], [0.5, '4R'], [1, '8R']],
  yTicks: [[0.5 / 0.6, 'ε/2']],
  body: `${asymptote(0.5 / 0.6)}${curve((u) => (8 * u) / (1 + 16 * u) / 0.6)}`,
})

/* ── circ2-b: liquid-level sensor ────────────────────────────────────────── */
const levelSensorSvg = `${SVG_OPEN} viewBox="0 0 680 300">
${WIRE_BAT(90, 50, 270, 160)}
${T(70, 159, 17, '+', 'end')}${T(70, 181, 17, '−', 'end')}${T(114, 167, 17, 'V₀', 'start', '700')}
${LINE(90, 50, 255, 50)}${CAPH(260, 50)}${LINE(265, 50, 480, 50)}
${T(260, 96, 15, 'capacitor 1', 'middle')}${T(260, 115, 15, '(air)', 'middle')}
${BLUE(`<rect x="442" y="112" width="100" height="132" fill="currentColor" fill-opacity="0.16"/><path d="M442 112 L542 112" stroke="currentColor" stroke-width="1.5"/>`)}
<path d="M440 98 L440 246 L544 246 L544 98" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>
${LINE(480, 50, 480, 124)}${LINE(480, 124, 480, 226, 5)}
${LINE(504, 124, 504, 226, 5)}${LINE(504, 124, 504, 76)}${LINE(504, 76, 640, 76)}${LINE(640, 76, 640, 270)}${LINE(640, 270, 90, 270)}
${T(428, 168, 15, 'capacitor 2', 'end')}${T(428, 187, 15, 'in the tank', 'end')}
${T(554, 168, 15, 'liquid,')}${T(554, 187, 15, 'κ')}
</svg>`

const sensorAxes = {
  xLabel: 'Dielectric constant κ',
  yLabel: 'ΔV₁',
  xTicks: [1, 2, 3, 4, 5, 6, 7].map((k) => [(k - 1) / 6, String(k)] as [number, string]),
  yTicks: [[0.5 / 1.1, 'V₀/2'], [1 / 1.1, 'V₀']] as [number, string][],
}
const sensorAxesSvg = axes('sensor-blank', sensorAxes)
const sensorGraphSvg = axes('sensor', {
  ...sensorAxes,
  body: `${asymptote(1 / 1.1)}${curve((u) => (1 + 6 * u) / (2 + 6 * u) / 1.1)}${BLUE(DOT(fx(0), fy(0.5 / 1.1), 5))}`,
})

/* ── circ3-a: two batteries and a capacitor ──────────────────────────────── */
const twoBatterySvg = `${SVG_OPEN} viewBox="0 0 660 320">
${LINE(110, 50, 550, 50)}${LINE(110, 280, 550, 280)}
${RES(110, 50, 110, 160)}${LINE(110, 160, 110, 204)}${BATV(110, 210)}${LINE(110, 216, 110, 280)}
${RES(550, 50, 550, 160)}${LINE(550, 160, 550, 204)}${BATV(550, 210)}${LINE(550, 216, 550, 280)}
${LINE(330, 50, 330, 86)}${LINE(330, 136, 306, 92, 3)}${LINE(330, 136, 330, 205)}${CAPV(330, 210)}${LINE(330, 215, 330, 280)}
${CONTACT(330, 86)}${CONTACT(330, 136)}
${DOT(330, 50)}${DOT(330, 280)}
${T(330, 34, 17, 'a', 'middle', '700')}${T(330, 306, 17, 'b', 'middle', '700')}
${T(350, 116, 17, 'S', 'start', '700')}${T(358, 216, 17, 'C', 'start', '700')}
${T(134, 111, 17, 'R₁', 'start', '700')}${T(140, 217, 17, 'ε₁', 'start', '700')}
${T(526, 111, 17, 'R₂', 'end', '700')}${T(520, 217, 17, 'ε₂', 'end', '700')}
${T(84, 204, 17, '+', 'end')}${T(84, 226, 17, '−', 'end')}
${T(578, 204, 17, '+', 'start')}${T(578, 226, 17, '−', 'start')}
</svg>`

const capAxes = { xLabel: 'Time t', yLabel: SUB('ΔV', 'C', 16) }
const capAxesSvg = axes('cap-blank', { ...capAxes, xTicks: [[0, '0']] })
const capGraphSvg = axes('cap', {
  ...capAxes,
  xTicks: [[0, '0']],
  yTicks: [[0.8, '7.6 V']],
  body: `${asymptote(0.8)}${curve((u) => 0.8 * (1 - Math.exp(-5.5 * u)))}`,
})

/* ── circ3-b: one cell, then two cells in parallel ───────────────────────── */
const cellBranch = (x: number, name: string) =>
  `${MUTED(BOX(x - 38, 74, 106, 172, 12, 2, 0.06, true))}${LINE(x, 56, x, 82)}${RES(x, 82, x, 152)}${LINE(x, 152, x, 189)}${BATV(x, 195)}${LINE(x, 201, x, 264)}` +
  `${T(x + 20, 122, 17, 'r', 'start', '700')}${T(x + 24, 201, 17, 'ε', 'start', '700')}${T(x - 24, 191, 16, '+', 'end')}${T(x - 24, 213, 16, '−', 'end')}` +
  (name ? T(x + 15, 290, 15, name, 'middle') : '')
const lampBranch = (x: number) => `${LINE(x, 56, x, 264)}${BULB(x, 160)}${T(x + 26, 156, 15, 'lamp,')}${T(x + 26, 175, 15, 'R')}`
const oneCellSvg = `${SVG_OPEN} viewBox="0 0 440 300">
${cellBranch(110, 'cell')}${lampBranch(300)}
${LINE(110, 56, 300, 56)}${LINE(110, 264, 300, 264)}
</svg>`
const twoCellSvg = `${SVG_OPEN} viewBox="0 0 580 300">
${cellBranch(100, 'cell X')}${cellBranch(250, 'cell Y')}${lampBranch(440)}
${LINE(100, 56, 440, 56)}${LINE(100, 264, 440, 264)}
${DOT(250, 56)}${DOT(250, 264)}
</svg>`

export const CIRCUITS_PART_FRQS: PartFrq[] = [
  /* ══ ap2-circ1, slot 1: Qualitative/Quantitative Translation ═════════════ */
  {
    id: 'pf-ap2-circ1-a',
    lessonKey: 'ap2-circ1',
    slot: 1,
    type: 'qqt',
    title: 'A Hot-Wire Foam Cutter',
    minutes: 20,
    blocks: [
      {
        text: String.raw`A student builds a foam cutter by stretching a nichrome wire of length $L$, diameter $d$ and resistivity $\rho$ between two posts and connecting the ends of the wire to a power supply, as shown in Figure 1. The power supply maintains a constant potential difference $\Delta V$ across the wire, whatever the current in the wire. The connecting leads have negligible resistance. Thermal energy is dissipated in the wire at a rate $P$. Assume that the resistivity of nichrome does not change as the wire warms.`,
      },
      {
        figure: {
          label: 'Figure 1',
          caption: 'The foam cutter. The power supply keeps the potential difference across the wire constant.',
          svg: foamCutterSvg,
          alt: 'A straight horizontal nichrome wire of length L, diameter d and resistivity rho is held between two posts. Leads run from each end of the wire down to the positive and negative terminals of a power supply that maintains a potential difference delta V.',
        },
      },
    ],
    parts: [
      {
        label: '(a)',
        prompt: String.raw`The student replaces the wire with a nichrome wire of the same length but a larger diameter and connects it to the same power supply. Indicate whether the rate at which thermal energy is dissipated in the new wire is greater than, less than, or equal to $P$. Justify your answer in terms of the charge that moves through the wire and the energy that charge transfers, without manipulating equations.`,
        rubric: [
          { description: 'For linking the larger cross-sectional area to easier charge flow: the thicker wire has a smaller resistance, or more charge can pass through its cross section each second' },
          { description: 'For indicating that the potential difference across the wire is unchanged, so the current (the charge that passes each second) is larger in the new wire' },
          { description: String.raw`For concluding that the rate is greater than $P$ because each unit of charge transfers the same energy as before and more charge passes each second` },
        ],
        sampleAnswer: String.raw`Greater than $P$.

The new wire is made of the same material and has the same length, but its cross-sectional area is larger, so charge has more room to move along it and its resistance is smaller. The power supply keeps the same potential difference across the wire, so the wire with the smaller resistance carries the larger current: more charge passes through it each second.

The potential difference is the energy transferred per unit of charge that moves through the wire, and it has not changed. More charge passes each second and each coulomb still gives up the same energy, so more energy is dissipated each second.`,
      },
      {
        label: '(b)',
        prompt: String.raw`Derive an expression for $P$ for the original wire in terms of $\Delta V$, $\rho$, $L$, $d$ and physical constants, as appropriate. Begin your derivation by writing a fundamental physics principle or an equation from the reference information.`,
        rubric: [
          { description: String.raw`For a correct expression for the power in terms of $\Delta V$ and $R$ (from $P = I\Delta V$ with $I = \Delta V/R$, or $P = (\Delta V)^2/R$ directly)` },
          { description: String.raw`For writing the resistance of the wire in terms of $\rho$, $L$ and $d$, using $R = \rho L/A$ with $A = \pi (d/2)^2$` },
          { description: String.raw`For a correct final expression, $P = \dfrac{\pi d^2 (\Delta V)^2}{4\rho L}$` },
        ],
        sampleAnswer: String.raw`$P = I\Delta V$ and $I = \dfrac{\Delta V}{R}$, so $P = \dfrac{(\Delta V)^2}{R}$.

The resistance of the wire is $R = \dfrac{\rho L}{A}$ with $A = \pi\left(\dfrac{d}{2}\right)^2 = \dfrac{\pi d^2}{4}$, so $R = \dfrac{4\rho L}{\pi d^2}$.

$$P = \frac{(\Delta V)^2}{4\rho L/(\pi d^2)} = \frac{\pi d^2 (\Delta V)^2}{4\rho L}$$`,
      },
      {
        label: '(c)',
        prompt: String.raw`Explain whether the expression you derived in part (b) is consistent with your answer to part (a). Refer to how $P$ depends on the diameter of the wire in your expression.`,
        rubric: [
          { description: String.raw`For describing how $P$ depends on $d$ in the expression from part (b), with the other quantities unchanged (in the correct expression $P$ is proportional to $d^2$, so a larger $d$ gives a larger $P$)` },
          { description: 'For stating whether that dependence agrees with the answer to part (a), consistent with the expression from part (b) and the answer given in part (a)' },
        ],
        sampleAnswer: String.raw`Both wires have the same $\Delta V$, $\rho$ and $L$, so in the expression from part (b) the only quantity that changes is $d$, and $P$ is proportional to $d^2$. A larger diameter therefore gives a larger $P$. This is consistent with part (a), where the thicker wire was found to dissipate energy at a greater rate. For example, a wire with twice the diameter would dissipate energy four times as fast.`,
      },
    ],
  },

  /* ══ ap2-circ1, slot 2: Experimental Design and Analysis ═════════════════ */
  {
    id: 'pf-ap2-circ1-b',
    lessonKey: 'ap2-circ1',
    slot: 2,
    type: 'lab',
    title: 'The Emf and Internal Resistance of a Battery',
    minutes: 30,
    blocks: [
      {
        text: String.raw`A group of students is asked to determine the emf $\varepsilon$ and the internal resistance $r$ of a lantern battery. The students know that when the battery supplies a current, the potential difference across its terminals is less than its emf.`,
      },
      {
        text: 'In addition to the battery, the students have access to the following equipment: a variable resistor whose resistance can be set to any value between 1 Ω and 50 Ω, an ammeter, a voltmeter, a switch, and connecting wires of negligible resistance. Both meters can be treated as ideal.',
      },
    ],
    parts: [
      {
        label: '(a)',
        prompt: String.raw`Describe a procedure the students could use to collect the data needed to determine $\varepsilon$ and $r$. State the quantities that are measured and how each meter is connected, and include steps that reduce experimental uncertainty. You may draw a labeled circuit diagram to support your description.`,
        rubric: [
          { description: 'For correct meter placement in a circuit that connects the variable resistor to the battery: the ammeter in series, and the voltmeter in parallel across the battery terminals or across the variable resistor (the same reading with ideal meters)' },
          { description: 'For measuring the terminal potential difference and the current at several (at least four) different settings of the variable resistor' },
          { description: 'For a valid step that reduces uncertainty, such as repeating the readings at each setting and averaging, or opening the switch between readings so that the battery does not run down or warm up' },
        ],
        sampleAnswer: String.raw`Connect the battery, the switch, the ammeter and the variable resistor in a single loop, so the ammeter reads the current $I$ in the battery. Connect the voltmeter directly across the two terminals of the battery, so it reads the terminal potential difference $\Delta V$.

Set the variable resistor to its largest value. Close the switch, record $I$ and $\Delta V$, and open the switch again. Lower the resistance and repeat, for at least six settings that spread the current over as wide a range as possible.

To reduce uncertainty, take each pair of readings three times and average them, and keep the switch closed only long enough to read the meters, so the battery does not run down or warm up during the experiment.`,
        sampleFigure: {
          label: 'Sample diagram',
          caption: 'The ammeter is in series with the battery; the voltmeter is across its terminals.',
          svg: batteryLabSvg,
          alt: 'A battery, drawn as an emf in series with an internal resistance r, is connected in one loop with an ammeter, a switch and a variable resistor. A voltmeter is connected across the two terminals of the battery.',
        },
      },
      {
        label: '(b)',
        prompt: String.raw`Describe how the data from part (a) could be graphed to produce a straight line, and explain how $\varepsilon$ and $r$ would each be determined from that line.`,
        rubric: [
          { description: String.raw`For indicating a graph of terminal potential difference as a function of current (or another pair of quantities that $\Delta V = \varepsilon - Ir$ predicts to be linear)` },
          { description: String.raw`For indicating that $r$ is the magnitude of the slope and $\varepsilon$ is the vertical intercept (or a correct equivalent for the quantities graphed)` },
        ],
        sampleAnswer: String.raw`Graph the terminal potential difference $\Delta V$ on the vertical axis against the current $I$ on the horizontal axis. Because $\Delta V = \varepsilon - Ir$, the points should lie on a straight line with a negative slope.

The slope of the best-fit line is $-r$, so the internal resistance is the magnitude of the slope. The line meets the vertical axis ($I = 0$) at $\Delta V = \varepsilon$, so the emf is the vertical intercept.`,
      },
      {
        label: '(c)(i)',
        prompt: String.raw`A second group of students has no ammeter. They connect resistors of known resistance $R$ across a different battery, one at a time, and measure the potential difference $\Delta V$ across the terminals of the battery each time. Their data are shown in Table 1.

Indicate two quantities that could be graphed to produce a straight line from which the emf and internal resistance of this battery can be determined. At least one of them must be calculated from the data in Table 1 before it can be plotted in part (c)(ii).`,
        figure: {
          label: 'Table 1',
          caption: 'Terminal potential difference of the battery for six load resistors.',
          table: `| Resistance $R$ (Ω) | Terminal potential difference $\\Delta V$ (V) |\n|---|---|\n${LAB_R.map((r, k) => `| ${r.toFixed(1)} | ${LAB_V[k].toFixed(2)} |`).join('\n')}`,
        },
        rubric: [
          { description: String.raw`For indicating a pair of quantities that gives a straight line: $\Delta V$ and the current $I = \Delta V/R$, or another valid pair such as $1/\Delta V$ and $1/R$` },
        ],
        sampleAnswer: String.raw`Graph $\Delta V$ (vertical axis) against the current in the battery, $I$ (horizontal axis). The current is the same as the current in the load resistor, $I = \Delta V/R$:

| $R$ (Ω) | $\Delta V$ (V) | $I = \Delta V/R$ (A) |
|---|---|---|
| 2.0 | 4.52 | 2.26 |
| 3.0 | 4.94 | 1.65 |
| 5.0 | 5.40 | 1.08 |
| 8.0 | 5.66 | 0.71 |
| 12.0 | 5.84 | 0.49 |
| 20.0 | 5.97 | 0.30 |`,
      },
      {
        label: '(c)(ii)',
        prompt: 'On a copy of the grid shown in Figure 1, plot the quantities you indicated in part (c)(i), calculating the values you need. Label each axis with the quantity, a scale and units, and draw a best-fit line for the data.',
        figure: {
          label: 'Figure 1',
          caption: 'Choose a scale for each axis so that the data fill most of the grid. An axis does not have to start at zero.',
          svg: blankGridSvg,
          alt: 'A blank rectangular graphing grid, twelve squares wide and ten squares tall, with no labels or scales on either axis.',
        },
        rubric: [
          { description: 'For six points correctly calculated and plotted on axes labeled with the quantities from part (c)(i), with units and linear scales' },
          { description: 'For a straight best-fit line that follows the trend of the points, with points on both sides of it (not drawn point to point)' },
        ],
        sampleAnswer: String.raw`The current is on the horizontal axis from 0 to 2.4 A (0.2 A per square) and the terminal potential difference is on the vertical axis from 4.0 V to 6.5 V (0.25 V per square). The six points fall close to one straight line that slopes downward. The best-fit line drawn through them crosses the vertical axis at about 6.2 V and passes through about (2.00 A, 4.70 V).`,
        sampleFigure: {
          label: 'Sample graph',
          caption: 'Terminal potential difference as a function of current, with a best-fit line.',
          svg: labGraphSvg,
          alt: 'A graph of terminal potential difference in volts against current in amperes. Six data points at about (0.30, 5.97), (0.49, 5.84), (0.71, 5.66), (1.08, 5.40), (1.65, 4.94) and (2.26, 4.52) lie close to a straight best-fit line that falls from 6.2 volts at zero current to 4.4 volts at 2.4 amperes.',
        },
      },
      {
        label: '(c)(iii)',
        prompt: 'Using your best-fit line, calculate the internal resistance and the emf of this battery.',
        rubric: [
          { description: 'For a slope calculated from two well-separated points on the best-fit line, and $r$ equal to its magnitude (or the equivalent for the quantities graphed), with units' },
          { description: 'For an emf, with units, that follows from the intercept of the line drawn (about 6.2 V)' },
        ],
        sampleAnswer: String.raw`Two points on the best-fit line are (0 A, 6.20 V) and (2.00 A, 4.70 V).

$$\text{slope} = \frac{4.70\ \text{V} - 6.20\ \text{V}}{2.00\ \text{A} - 0\ \text{A}} = -0.75\ \text{V/A}$$

Since $\Delta V = \varepsilon - Ir$, the slope is $-r$, so $r = 0.75\ \Omega$. The emf is the value of $\Delta V$ on the line at $I = 0$: $\varepsilon = 6.2\ \text{V}$.`,
      },
    ],
  },

  /* ══ ap2-circ2, slot 1: Translation Between Representations ══════════════ */
  {
    id: 'pf-ap2-circ2-a',
    lessonKey: 'ap2-circ2',
    slot: 1,
    type: 'tbr',
    title: 'A Night-Light Circuit',
    minutes: 25,
    blocks: [
      {
        text: String.raw`A student designs a night-light that turns a lamp on as a room gets dark. A battery of emf $\varepsilon$ and negligible internal resistance is connected to a resistor of resistance $R$. That resistor is in series with a parallel combination of two elements: a lamp and a photoresistor. The lamp can be treated as an ohmic resistor whose resistance is also $R$.`,
      },
      {
        text: String.raw`The resistance $X$ of the photoresistor depends on the light that falls on it: $X$ is close to zero in a brightly lit room and becomes very large in a dark room. The potential difference across the lamp is $\Delta V_L$.`,
      },
    ],
    parts: [
      {
        label: '(a)',
        prompt: String.raw`Draw a circuit diagram of the night-light using standard circuit symbols. Represent the photoresistor as a resistor labeled $X$ and label the other elements. Include a voltmeter connected so that it reads $\Delta V_L$.`,
        rubric: [
          { description: String.raw`For a closed circuit in which the battery and the resistor $R$ are in series, so that all of the current in the battery passes through $R$` },
          { description: String.raw`For drawing the lamp and the photoresistor on separate branches joined at the same two junctions, with that pair in series with $R$` },
          { description: 'For a voltmeter connected in parallel with the lamp (between the same two junctions), not in line with it' },
        ],
        sampleAnswer: String.raw`The battery and the resistor $R$ are in one path, so all of the battery current passes through $R$. The path then reaches a junction and splits into two branches, one holding the lamp and one holding the photoresistor $X$. The branches rejoin at a second junction, and one wire returns to the battery. The voltmeter is connected between the same two junctions as the lamp, in parallel with it.`,
        sampleFigure: {
          label: 'Sample diagram',
          caption: 'The lamp, the photoresistor and the voltmeter all join the same two junctions.',
          svg: nightLightSvg,
          alt: 'A battery of emf epsilon is connected to a resistor R. After the resistor, the circuit splits into three vertical branches between the top wire and the bottom wire: a lamp of resistance R, a photoresistor labeled X, and a voltmeter. The bottom wire returns to the negative terminal of the battery.',
        },
      },
      {
        label: '(b)',
        prompt: String.raw`Derive an expression for $\Delta V_L$ in terms of $\varepsilon$, $R$ and $X$. Begin your derivation by writing a fundamental physics principle or an equation from the reference information.`,
        rubric: [
          { description: String.raw`For a correct relation for the parallel pair: the equivalent resistance $R_p = \dfrac{RX}{R + X}$, or the junction rule $I = \dfrac{\Delta V_L}{R} + \dfrac{\Delta V_L}{X}$ with the same potential difference across the lamp and the photoresistor` },
          { description: String.raw`For a correct relation that includes the series resistor: the total resistance $R + R_p$, the loop rule $\varepsilon - IR - \Delta V_L = 0$, or an equivalent voltage-divider relation` },
          { description: String.raw`For combining the parallel relation with the series relation (for example $\Delta V_L = IR_p$ with $I = \varepsilon/(R + R_p)$, substituting the junction-rule current into the loop equation, or $\Delta V_L = \varepsilon R_p/(R + R_p)$)` },
          { description: String.raw`For a correct final expression, $\Delta V_L = \dfrac{\varepsilon X}{R + 2X}$` },
        ],
        sampleAnswer: String.raw`The lamp and the photoresistor are in parallel:

$$\frac{1}{R_p} = \frac{1}{R} + \frac{1}{X} \quad\Rightarrow\quad R_p = \frac{RX}{R + X}$$

This combination is in series with the resistor $R$, so the total resistance is

$$R_{\text{tot}} = R + \frac{RX}{R + X} = \frac{R(R + 2X)}{R + X}$$

The current in the battery is $I = \dfrac{\varepsilon}{R_{\text{tot}}} = \dfrac{\varepsilon (R + X)}{R(R + 2X)}$.

The lamp has the same potential difference as the parallel combination:

$$\Delta V_L = IR_p = \frac{\varepsilon (R + X)}{R(R + 2X)} \cdot \frac{RX}{R + X} = \frac{\varepsilon X}{R + 2X}$$`,
      },
      {
        label: '(c)',
        prompt: String.raw`On a copy of the axes shown in Figure 1, sketch a graph of $\Delta V_L$ as a function of $X$, from $X = 0$ to values of $X$ much larger than $R$. Label the value of any horizontal asymptote in terms of $\varepsilon$.`,
        figure: {
          label: 'Figure 1',
          caption: 'Axes for the sketch in part (c).',
          svg: nightAxesSvg,
          alt: 'A blank pair of axes. The vertical axis is labeled delta V sub L and the horizontal axis is labeled X, with zero marked at the origin.',
        },
        rubric: [
          { description: 'For a curve that starts at the origin' },
          { description: 'For a curve that rises continuously and is concave down (its slope decreases as $X$ increases)' },
          { description: String.raw`For a curve that levels off toward a horizontal asymptote labeled $\varepsilon/2$ (or with the large-$X$ limit of the expression from part (b))` },
        ],
        sampleAnswer: String.raw`The curve starts at the origin, because $\Delta V_L = 0$ when $X = 0$. It rises steeply at first and then more and more gently (concave down), and it levels off toward a horizontal dashed line labeled $\varepsilon/2$ without reaching it. For example, the expression from part (b) gives $\varepsilon/3$ at $X = R$ and $0.44\varepsilon$ at $X = 4R$.`,
        sampleFigure: {
          label: 'Sample graph',
          caption: 'The potential difference across the lamp rises from zero toward half of the emf.',
          svg: nightGraphSvg,
          alt: 'A graph of the potential difference across the lamp against the photoresistor resistance X. The curve starts at the origin, rises steeply, bends over (concave down) and approaches a dashed horizontal line labeled epsilon over 2.',
        },
      },
      {
        label: '(d)',
        prompt: String.raw`Consider two limiting cases: a brightly lit room, where $X$ is close to zero, and a dark room, where $X$ is very large. For each case, explain how the value of $\Delta V_L$ shown by your graph in part (c) agrees with what your circuit diagram in part (a) predicts.`,
        rubric: [
          { description: String.raw`For explaining that when $X$ is close to zero the photoresistor acts as a wire across the lamp, so the two junctions are at the same potential and $\Delta V_L = 0$, and comparing this with the starting point of the graph drawn in part (c)` },
          { description: String.raw`For explaining that when $X$ is very large almost no current is in the photoresistor branch, so the lamp is effectively in series with an equal resistance and takes half of the emf, and comparing this with the large-$X$ end of the graph drawn in part (c)` },
        ],
        sampleAnswer: String.raw`Bright room: in the diagram, a photoresistor with $X \approx 0$ is like a plain wire joining the two junctions that the lamp is connected to. The two junctions are then at the same potential, so there is no potential difference across the lamp, the whole emf is across the series resistor, and the lamp is off. The graph shows the same thing: it starts at $\Delta V_L = 0$ at $X = 0$.

Dark room: when $X$ is very large, almost no current is in the photoresistor branch, so that branch can be left out of the diagram. What remains is the lamp (resistance $R$) in series with the resistor $R$. Two equal resistances in series share the emf equally, so $\Delta V_L$ approaches $\varepsilon/2$ and the lamp is at its brightest. The graph levels off at the asymptote $\varepsilon/2$, as the diagram predicts.`,
      },
    ],
  },

  /* ══ ap2-circ2, slot 2: Mathematical Routines ════════════════════════════ */
  {
    id: 'pf-ap2-circ2-b',
    lessonKey: 'ap2-circ2',
    slot: 2,
    type: 'mr',
    title: 'A Capacitive Liquid-Level Sensor',
    minutes: 20,
    blocks: [
      {
        text: String.raw`Two identical parallel-plate capacitors, each with plate area $A$ and plate separation $d$, are connected in series to a battery that maintains a potential difference $V_0$, as shown in Figure 1. Both capacitors are uncharged before they are connected. The gap of capacitor 1 always contains air, with a dielectric constant of 1.0.`,
      },
      {
        text: String.raw`Capacitor 2 is mounted inside a tank. When the tank is empty, the gap of capacitor 2 contains air. When the tank is full, a nonconducting liquid of dielectric constant $\kappa$ completely fills the gap, as shown. The battery remains connected at all times. To detect when the tank is full, an instrument that draws negligible charge monitors the potential difference $\Delta V_1$ across capacitor 1.`,
      },
      {
        figure: {
          label: 'Figure 1',
          caption: 'The sensor with the tank full. The liquid fills the gap of capacitor 2.',
          svg: levelSensorSvg,
          alt: 'A battery of potential difference V zero is connected in series with two parallel-plate capacitors. Capacitor 1 has air between its plates. Capacitor 2 sits inside a tank, and a liquid of dielectric constant kappa fills the tank and the gap between the plates of capacitor 2.',
        },
      },
    ],
    parts: [
      {
        label: '(a)',
        prompt: String.raw`The tank is full. Derive an expression for $\Delta V_1$ in terms of $V_0$ and $\kappa$. Begin your derivation by writing a fundamental physics principle or an equation from the reference information.`,
        rubric: [
          { description: String.raw`For indicating that the capacitance of capacitor 2 is $\kappa$ times the capacitance of capacitor 1 ($C_2 = \kappa\varepsilon_0 A/d = \kappa C_1$)` },
          { description: String.raw`For indicating that capacitors in series store the same charge, $Q = C_1\Delta V_1 = C_2\Delta V_2$ (or for a correct equivalent capacitance of the series pair)` },
          { description: String.raw`For indicating that the potential differences across the two capacitors add to $V_0$ (or for using $Q = C_{\text{eq}}V_0$)` },
          { description: String.raw`For a correct final expression, $\Delta V_1 = \dfrac{\kappa}{\kappa + 1}V_0$` },
        ],
        sampleAnswer: String.raw`Capacitor 1: $C_1 = \dfrac{\varepsilon_0 A}{d}$. Capacitor 2, filled with the liquid: $C_2 = \dfrac{\kappa\varepsilon_0 A}{d} = \kappa C_1$.

Capacitors in series store the same charge $Q$:

$$Q = C_1\Delta V_1 = C_2\Delta V_2 \quad\Rightarrow\quad \Delta V_2 = \frac{C_1}{C_2}\Delta V_1 = \frac{\Delta V_1}{\kappa}$$

By the loop rule, the two potential differences add to the potential difference of the battery:

$$V_0 = \Delta V_1 + \Delta V_2 = \Delta V_1\left(1 + \frac{1}{\kappa}\right) = \Delta V_1\,\frac{\kappa + 1}{\kappa}$$

$$\Delta V_1 = \frac{\kappa}{\kappa + 1}V_0$$`,
      },
      {
        label: '(b)',
        prompt: String.raw`In one sensor, $A = 0.020\ \text{m}^2$, $d = 1.0\ \text{mm}$ and $V_0 = 14\ \text{V}$, and the liquid has $\kappa = 2.5$. Use $\varepsilon_0 = 8.85 \times 10^{-12}\ \text{C}^2/(\text{N}\cdot\text{m}^2)$.

(i) Calculate the capacitance of capacitor 1.

(ii) Calculate the magnitude of the charge on each plate of capacitor 1 when the tank is full.`,
        rubric: [
          { description: String.raw`For a correct substitution into $C = \varepsilon_0 A/d$ with $d$ in meters, giving $C_1 \approx 1.8 \times 10^{-10}\ \text{F}$` },
          { description: String.raw`For using $Q = C_1\Delta V_1$ with $\Delta V_1 = 10\ \text{V}$ from the expression in part (a), giving $Q \approx 1.8 \times 10^{-9}\ \text{C}$ (or a value consistent with parts (a) and (b)(i))` },
        ],
        sampleAnswer: String.raw`(i) $C_1 = \dfrac{\varepsilon_0 A}{d} = \dfrac{(8.85 \times 10^{-12})(0.020\ \text{m}^2)}{1.0 \times 10^{-3}\ \text{m}} = 1.8 \times 10^{-10}\ \text{F}$ (about 180 pF).

(ii) From part (a), $\Delta V_1 = \dfrac{\kappa}{\kappa + 1}V_0 = \dfrac{2.5}{3.5}(14\ \text{V}) = 10\ \text{V}$.

$Q = C_1\Delta V_1 = (1.77 \times 10^{-10}\ \text{F})(10\ \text{V}) = 1.8 \times 10^{-9}\ \text{C}$`,
      },
      {
        label: '(c)',
        prompt: String.raw`The sensor could be used with liquids of different dielectric constants. On a copy of the axes shown in Figure 2, sketch a graph of $\Delta V_1$ with the tank full as a function of the dielectric constant $\kappa$ of the liquid, for values of $\kappa$ from 1 to 7.`,
        figure: {
          label: 'Figure 2',
          caption: 'Axes for the sketch in part (c). The horizontal axis starts at a dielectric constant of 1.',
          svg: sensorAxesSvg,
          alt: 'A blank pair of axes. The vertical axis is labeled delta V sub 1 and has tick marks at V zero over 2 and at V zero. The horizontal axis is labeled dielectric constant kappa and runs from 1 at the vertical axis to 7.',
        },
        rubric: [
          { description: String.raw`For a curve that starts at $\Delta V_1 = V_0/2$ at $\kappa = 1$` },
          { description: String.raw`For a curve that rises all the way to $\kappa = 7$ with a decreasing slope (concave down) and stays below $V_0$` },
        ],
        sampleAnswer: String.raw`At $\kappa = 1$ the two capacitors are identical, so the curve starts at $V_0/2$. As $\kappa$ increases the curve rises, steeply at first and then more gently (concave down), toward $V_0$ without reaching it. At $\kappa = 7$ it is at $\tfrac{7}{8}V_0$.`,
        sampleFigure: {
          label: 'Sample graph',
          caption: 'The potential difference across capacitor 1 rises from half of the battery potential difference toward all of it.',
          svg: sensorGraphSvg,
          alt: 'A graph of the potential difference across capacitor 1 against dielectric constant from 1 to 7. The curve starts at V zero over 2 at a dielectric constant of 1, rises with a decreasing slope, and approaches but stays below a dashed horizontal line at V zero, reaching seven eighths of V zero at a dielectric constant of 7.',
        },
      },
      {
        label: '(d)',
        prompt: String.raw`The liquid is replaced by a nonconducting liquid with a larger dielectric constant, and the tank is filled again. Indicate whether the energy stored in capacitor 1 with the tank full is now greater than, less than, or the same as it was with the original liquid. Justify your answer with reference to the expression you derived in part (a).`,
        rubric: [
          { description: String.raw`For using the expression from part (a) to show how $\Delta V_1$ changes when $\kappa$ is larger (with the correct expression it increases, for example because $\dfrac{\kappa}{\kappa + 1} = \dfrac{1}{1 + 1/\kappa}$)` },
          { description: String.raw`For an energy comparison that follows from that change in $\Delta V_1$, using $U_1 = \tfrac{1}{2}C_1(\Delta V_1)^2$ or an equivalent form, with $C_1$ unchanged (greater, with the correct expression)` },
        ],
        sampleAnswer: String.raw`Greater.

The expression from part (a) can be written $\Delta V_1 = \dfrac{V_0}{1 + 1/\kappa}$. A larger $\kappa$ makes $1/\kappa$ smaller, so the denominator is smaller and $\Delta V_1$ is larger.

Capacitor 1 is unchanged (same plates, same gap, air), so $C_1$ is the same as before. The energy it stores is $U_1 = \tfrac{1}{2}C_1(\Delta V_1)^2$, so a larger $\Delta V_1$ with the same $C_1$ means more stored energy.`,
      },
    ],
  },

  /* ══ ap2-circ3, slot 1: Mathematical Routines ════════════════════════════ */
  {
    id: 'pf-ap2-circ3-a',
    lessonKey: 'ap2-circ3',
    slot: 1,
    type: 'mr',
    title: 'Two Batteries and a Capacitor',
    minutes: 20,
    blocks: [
      {
        text: String.raw`In the circuit shown in Figure 1, battery 1 has emf $\varepsilon_1$ and battery 2 has emf $\varepsilon_2$, where $\varepsilon_1 > \varepsilon_2$. Both batteries have negligible internal resistance, and the positive terminal of each battery is toward the top wire. A resistor of resistance $R_1$ is in series with battery 1, and a resistor of resistance $R_2$ is in series with battery 2.`,
      },
      {
        text: String.raw`The middle branch, between junctions a and b, contains an open switch S and a capacitor of capacitance $C$ that is initially uncharged. The switch has been open for a long time. At time $t = 0$ the switch is closed.`,
      },
      {
        figure: {
          label: 'Figure 1',
          caption: 'The circuit before the switch is closed.',
          svg: twoBatterySvg,
          alt: 'A circuit with three vertical branches between a top wire and a bottom wire. The left branch holds resistor R1 above battery 1 of emf epsilon 1, with the positive terminal of the battery on top. The right branch holds resistor R2 above battery 2 of emf epsilon 2, also with its positive terminal on top. The middle branch runs from junction a on the top wire through an open switch S and a capacitor C to junction b on the bottom wire.',
        },
      },
    ],
    parts: [
      {
        label: '(a)',
        prompt: String.raw`Derive an expression for the current in the capacitor branch immediately after the switch is closed, in terms of $\varepsilon_1$, $\varepsilon_2$, $R_1$ and $R_2$. Begin your derivation by writing Kirchhoff's rules for the circuit.`,
        rubric: [
          { description: 'For indicating that the potential difference across the capacitor is zero immediately after the switch is closed, because it is still uncharged' },
          { description: String.raw`For correct loop-rule equations (or equivalent statements that each resistor has the full emf of its battery across it) for both battery branches, giving $I_1 = \varepsilon_1/R_1$ and $I_2 = \varepsilon_2/R_2$` },
          { description: String.raw`For applying the junction rule at a or b to add the two currents, $I_C = \dfrac{\varepsilon_1}{R_1} + \dfrac{\varepsilon_2}{R_2}$ (or the sum of the two branch currents found)` },
        ],
        sampleAnswer: String.raw`Immediately after the switch is closed the capacitor is still uncharged, so the potential difference across it is zero.

Loop rule, left loop (battery 1, $R_1$, capacitor branch): $\varepsilon_1 - I_1R_1 - 0 = 0$, so $I_1 = \dfrac{\varepsilon_1}{R_1}$, directed up through battery 1 toward junction a.

Loop rule, right loop (battery 2, $R_2$, capacitor branch): $\varepsilon_2 - I_2R_2 - 0 = 0$, so $I_2 = \dfrac{\varepsilon_2}{R_2}$, directed up through battery 2 toward junction a.

Junction rule at a: both currents arrive at a and leave through the capacitor branch.

$$I_C = I_1 + I_2 = \frac{\varepsilon_1}{R_1} + \frac{\varepsilon_2}{R_2}$$`,
      },
      {
        label: '(b)',
        prompt: String.raw`Derive an expression for the potential difference $\Delta V_C$ across the capacitor a long time after the switch is closed, in terms of $\varepsilon_1$, $\varepsilon_2$, $R_1$ and $R_2$.`,
        rubric: [
          { description: String.raw`For correct Kirchhoff equations for the steady state, with no current in the capacitor branch: the outer-loop equation $\varepsilon_1 - IR_1 - IR_2 - \varepsilon_2 = 0$, or one loop equation for each battery branch ($\varepsilon_1 - I_1R_1 = \Delta V_C$ and $\varepsilon_2 - I_2R_2 = \Delta V_C$) with the junction equation $I_1 + I_2 = 0$` },
          { description: String.raw`For a correct expression, $\Delta V_C = \dfrac{\varepsilon_1R_2 + \varepsilon_2R_1}{R_1 + R_2}$ (or an equivalent form)` },
        ],
        sampleAnswer: String.raw`After a long time the capacitor is fully charged and the current in its branch is zero. By the junction rule, the same current $I$ is then in both resistors, around the outer loop.

Loop rule around the outer loop, in the direction battery 1 drives current (up through battery 1, down through battery 2):

$$\varepsilon_1 - IR_1 - IR_2 - \varepsilon_2 = 0 \quad\Rightarrow\quad I = \frac{\varepsilon_1 - \varepsilon_2}{R_1 + R_2}$$

The capacitor is connected between a and b. Going from b to a through the left branch:

$$\Delta V_C = V_a - V_b = \varepsilon_1 - IR_1 = \varepsilon_1 - \frac{(\varepsilon_1 - \varepsilon_2)R_1}{R_1 + R_2} = \frac{\varepsilon_1R_2 + \varepsilon_2R_1}{R_1 + R_2}$$`,
      },
      {
        label: '(c)',
        prompt: String.raw`In one version of the circuit, $\varepsilon_1 = 10\ \text{V}$, $\varepsilon_2 = 4.0\ \text{V}$, $R_1 = 20\ \Omega$, $R_2 = 30\ \Omega$ and $C = 250\ \mu\text{F}$. Calculate the charge stored on the capacitor a long time after the switch is closed.`,
        rubric: [
          { description: String.raw`For substituting into the expression from part (b) and using $Q = C\Delta V_C$ to obtain $Q = 1.9 \times 10^{-3}\ \text{C}$ (or a value consistent with part (b))` },
        ],
        sampleAnswer: String.raw`$\Delta V_C = \dfrac{\varepsilon_1R_2 + \varepsilon_2R_1}{R_1 + R_2} = \dfrac{(10\ \text{V})(30\ \Omega) + (4.0\ \text{V})(20\ \Omega)}{20\ \Omega + 30\ \Omega} = \dfrac{380}{50}\ \text{V} = 7.6\ \text{V}$

$Q = C\Delta V_C = (250 \times 10^{-6}\ \text{F})(7.6\ \text{V}) = 1.9 \times 10^{-3}\ \text{C}$`,
      },
      {
        label: '(d)',
        prompt: String.raw`For the circuit in part (c), sketch on a copy of the axes shown in Figure 2 a graph of $\Delta V_C$ as a function of time, from $t = 0$ until long after the switch is closed. Label the final value of $\Delta V_C$ on the vertical axis.`,
        figure: {
          label: 'Figure 2',
          caption: 'Axes for the sketch in part (d).',
          svg: capAxesSvg,
          alt: 'A blank pair of axes. The vertical axis is labeled delta V sub C and the horizontal axis is labeled time t, with zero marked at the origin.',
        },
        rubric: [
          { description: String.raw`For a curve that starts at $\Delta V_C = 0$ at $t = 0$ and rises continuously, with no jump` },
          { description: 'For a curve that is concave down and levels off at a constant value labeled 7.6 V (or the potential difference consistent with parts (b) and (c))' },
        ],
        sampleAnswer: String.raw`The curve starts at the origin, because the capacitor is uncharged at $t = 0$ and the potential difference across a capacitor cannot jump. It rises steeply at first, while the charging current is large, then more and more gently (concave down), and it levels off at a horizontal line labeled 7.6 V on the vertical axis.`,
        sampleFigure: {
          label: 'Sample graph',
          caption: 'The potential difference across the capacitor rises from zero and levels off at 7.6 V.',
          svg: capGraphSvg,
          alt: 'A graph of the potential difference across the capacitor against time. The curve starts at the origin, rises steeply, bends over (concave down) and levels off at a dashed horizontal line labeled 7.6 volts.',
        },
      },
      {
        label: '(e)',
        prompt: String.raw`Resistor $R_2$ is replaced by a resistor of greater resistance. The capacitor is discharged, and the procedure is repeated. Indicate whether the potential difference across the capacitor a long time after the switch is closed is now greater than, less than, or the same as before. Justify your answer with reference to the expression you derived in part (b).`,
        rubric: [
          { description: String.raw`For using the expression from part (b) to show how $\Delta V_C$ changes when $R_2$ is larger (with the correct expression, the term subtracted from $\varepsilon_1$, $\dfrac{(\varepsilon_1 - \varepsilon_2)R_1}{R_1 + R_2}$, is smaller)` },
          { description: String.raw`For an answer that follows from that dependence (greater than before, with the correct expression)` },
        ],
        sampleAnswer: String.raw`Greater.

From part (b), $\Delta V_C = \varepsilon_1 - \dfrac{(\varepsilon_1 - \varepsilon_2)R_1}{R_1 + R_2}$. Because $\varepsilon_1 > \varepsilon_2$, the second term is positive. A larger $R_2$ makes its denominator larger, so less is subtracted from $\varepsilon_1$ and $\Delta V_C$ is greater (closer to $\varepsilon_1$).

Physically, a larger $R_2$ reduces the steady current around the outer loop, so the potential difference across $R_1$ is smaller and more of $\varepsilon_1$ appears between a and b.`,
      },
    ],
  },

  /* ══ ap2-circ3, slot 2: Qualitative/Quantitative Translation ═════════════ */
  {
    id: 'pf-ap2-circ3-b',
    lessonKey: 'ap2-circ3',
    slot: 2,
    type: 'qqt',
    title: 'Adding a Second Cell in Parallel',
    minutes: 20,
    blocks: [
      {
        text: String.raw`A camping lantern contains a lamp of resistance $R$ connected to a single cell of emf $\varepsilon$ and internal resistance $r$, as shown in Figure 1. The current in the lamp is $I_1$.`,
      },
      {
        figure: {
          label: 'Figure 1',
          caption: 'The lantern with one cell.',
          svg: oneCellSvg,
          alt: 'A single cell, drawn as an emf epsilon in series with an internal resistance r, is connected in one loop to a lamp of resistance R.',
        },
      },
      {
        text: String.raw`A second, identical cell is then connected in parallel with the first, positive terminal to positive terminal, as shown in Figure 2. The current in the lamp is now $I_2$. Treat the lamp as an ohmic resistor, and assume that the connecting wires have negligible resistance.`,
      },
      {
        figure: {
          label: 'Figure 2',
          caption: 'The lantern with two identical cells, X and Y, in parallel.',
          svg: twoCellSvg,
          alt: 'Two identical cells, X and Y, each drawn as an emf epsilon in series with an internal resistance r, are connected side by side between the same top wire and bottom wire, with both positive terminals toward the top wire. A lamp of resistance R is connected between the same two wires.',
        },
      },
    ],
    parts: [
      {
        label: '(a)',
        prompt: String.raw`Indicate whether $I_2$ is greater than, less than, or equal to $I_1$. Justify your answer with qualitative reasoning, without manipulating equations.`,
        rubric: [
          { description: 'For indicating, or clearly implying, that the emf driving the lamp is unchanged by the second cell (two identical cells in parallel provide the emf of one)' },
          { description: 'For indicating that the two equal internal resistances, side by side, act like one smaller internal resistance (a supporting statement that the two cells share the lamp current is acceptable but not required)' },
          { description: String.raw`For concluding that $I_2$ is greater than $I_1$ because the same emf now drives a circuit of smaller total resistance (or because less potential difference is lost inside the cells, leaving more across the lamp)` },
        ],
        sampleAnswer: String.raw`$I_2$ is greater than $I_1$.

Both cells are connected between the same two wires, so together they provide the same emf as one cell, not twice as much. What changes is the resistance inside the source. The two equal internal resistances are side by side, so charge has two paths through the cells where it had one, and together they act like a single internal resistance that is smaller than that of one cell. The lamp is unchanged, so the same emf now drives a circuit with a smaller total resistance, and the current in the lamp is larger.

In terms of potential difference: the two cells share the lamp current, so less potential difference is lost inside the cells and more of the emf appears across the lamp.`,
      },
      {
        label: '(b)',
        prompt: String.raw`Derive an expression for $I_2$ in terms of $\varepsilon$, $r$ and $R$. Begin your derivation by writing Kirchhoff's junction rule and loop rule for the circuit in Figure 2.`,
        rubric: [
          { description: String.raw`For a correct junction-rule relation between the lamp current and the currents in the two cells: $I_2 = I_X + I_Y$, or each cell carrying $I_2/2$ by symmetry` },
          { description: String.raw`For a correct loop-rule equation for a loop that contains a cell and the lamp, such as $\varepsilon - I_Xr - I_2R = 0$, or an equivalent equation` },
          { description: String.raw`For a correct final expression, $I_2 = \dfrac{\varepsilon}{R + r/2} = \dfrac{2\varepsilon}{2R + r}$` },
        ],
        sampleAnswer: String.raw`Let $I_X$ and $I_Y$ be the currents up through cells X and Y.

Junction rule at the top junction: $I_2 = I_X + I_Y$.

Loop rule, loop through cell X and the lamp: $\varepsilon - I_Xr - I_2R = 0$.

Loop rule, loop through cell Y and the lamp: $\varepsilon - I_Yr - I_2R = 0$.

Comparing the two loop equations gives $I_X = I_Y$, so from the junction rule $I_X = \dfrac{I_2}{2}$. Substituting into the first loop equation:

$$\varepsilon - \frac{I_2}{2}r - I_2R = 0 \quad\Rightarrow\quad I_2 = \frac{\varepsilon}{R + r/2} = \frac{2\varepsilon}{2R + r}$$`,
      },
      {
        label: '(c)',
        prompt: String.raw`With one cell, the current in the lamp is $I_1 = \dfrac{\varepsilon}{R + r}$. Explain whether the expression you derived in part (b) is consistent with your answer to part (a).`,
        rubric: [
          { description: String.raw`For comparing the expression from part (b) with the expression for $I_1$ (with the correct expression, the numerators are the same and the denominator $R + r/2$ is smaller than $R + r$)` },
          { description: String.raw`For stating which current the comparison shows to be larger and whether that agrees with the answer to part (a), consistent with the expression from part (b)` },
        ],
        sampleAnswer: String.raw`The two expressions have the same numerator, $\varepsilon$, which matches the reasoning in part (a) that the emf is not doubled. The denominators differ: $R + r/2$ for two cells and $R + r$ for one. Since $r/2 < r$, the denominator for two cells is smaller, so $I_2 > I_1$. This is consistent with part (a). The expressions also show that the increase is small when $r$ is much smaller than $R$, and that $I_2$ is always less than $2I_1$.`,
      },
    ],
  },
]
