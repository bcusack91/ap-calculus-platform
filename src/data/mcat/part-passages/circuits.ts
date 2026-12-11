import type { PartPassage } from './types'
import { ARR, ARROW, BATV, BOX, CAPV, DIM, LINE, METER, RES, SUB, SVG_OPEN, T, WIRE_BAT } from '../../deck-figures/mcat-cp-circuits'

/**
 * End-of-part practice passages for the four Circuits parts (slot 1).
 *
 *   mcat-circ1  sweat conductivity cell (current, voltage, resistance, series/parallel)
 *   mcat-circ2  agarose gel electrophoresis tank (Kirchhoff, networks, power, loads in series/parallel)
 *   mcat-circ3  coin cell + capacitive skin-hydration probe (EMF, cells and meters, capacitance, dielectrics)
 *   mcat-circ4  exponential-decay electroporator (capacitor networks, RC, membranes, energy and power)
 *
 * Every figure is drawn here from the passage's own set-up with the circuit
 * symbols of the Circuits deck; nothing is copied from a textbook, prep
 * company or AAMC item. Numbers in each figure are the passage's own and
 * follow the stated law exactly (Ohm's law lines, V = ε − Ir, V = V₀e^(−t/RC)).
 */

/** A filled junction dot. */
const DOT = (x: number, y: number, r = 4) => `<circle cx="${x}" cy="${y}" r="${r}" fill="currentColor"/>`
/** A switch contact: a small open circle that sits on the wire end. */
const CONTACT = (x: number, y: number) => `<circle class="fig-bg" cx="${x}" cy="${y}" r="5" stroke="currentColor" stroke-width="2.5"/>`
const MUTED = (inner: string) => `<g class="fig-muted">${inner}</g>`
const BLUE = (inner: string) => `<g class="fig-accent">${inner}</g>`
const RED = (inner: string) => `<g class="fig-accent-2">${inner}</g>`

/* ── Part 1: sweat conductivity cell ─────────────────────────────────────── */
const sweatCellSvg = `${SVG_OPEN} viewBox="0 0 640 280">
${BLUE(`<rect x="100" y="66" width="60" height="66" fill="currentColor" fill-opacity="0.14"/><rect x="160" y="88" width="320" height="22" fill="currentColor" fill-opacity="0.14"/><rect x="480" y="66" width="60" height="66" fill="currentColor" fill-opacity="0.14"/>`)}
<path d="M160 88 L160 66 L100 66 L100 132 L160 132 L160 110 L480 110 L480 132 L540 132 L540 66 L480 66 L480 88 Z" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>
${LINE(130, 50, 130, 116, 5)}${LINE(510, 50, 510, 116, 5)}
${LINE(130, 50, 130, 26)}${LINE(130, 26, 510, 26)}${LINE(510, 26, 510, 50)}${METER(320, 26, 'V')}
${LINE(130, 50, 60, 50)}${WIRE_BAT(60, 50, 246, 150)}${LINE(60, 246, 580, 246)}${LINE(580, 246, 580, 50)}${LINE(580, 50, 510, 50)}${METER(320, 246, 'A')}
${DOT(130, 50)}${DOT(510, 50)}
${T(40, 149, 17, '+', 'end')}${T(40, 171, 17, '−', 'end')}
${T(82, 200, 15, 'variable')}${T(82, 218, 15, 'source')}
${T(320, 80, 15, 'sweat sample', 'middle', '700')}
${T(130, 151, 14, 'Ag/AgCl', 'middle')}${T(130, 168, 14, 'electrode', 'middle')}${T(510, 151, 14, 'Ag/AgCl', 'middle')}${T(510, 168, 14, 'electrode', 'middle')}
${MUTED(DIM(170, 470, 140))}
${T(320, 164, 15, 'L = 2.0 cm', 'middle')}
${T(320, 186, 15, 'cross-sectional area A = 1.0 mm²', 'middle')}
</svg>`

/* ── Part 2: electrophoresis tank and its equivalent circuit ─────────────── */
const gelTankSvg = `${SVG_OPEN} viewBox="0 0 640 440">
${BLUE(`<rect x="72" y="80" width="496" height="100" fill="currentColor" fill-opacity="0.13"/><path d="M72 80 L568 80" stroke="currentColor" stroke-width="1.5"/>`)}
${MUTED(`<rect x="220" y="130" width="200" height="50" fill="currentColor" fill-opacity="0.3"/>${LINE(320, 60, 320, 88, 1.5)}`)}
<rect x="226" y="102" width="188" height="28" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-width="2"/>
<path d="M70 36 L70 182 L570 182 L570 36" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>
${RED(`${LINE(110, 24, 110, 146, 4.5)}${T(122, 56, 15, 'anode (+)')}`)}
${BLUE(`${LINE(530, 24, 530, 146, 4.5)}${T(518, 56, 15, 'cathode (−)', 'end')}`)}
${T(320, 54, 15, 'buffer layer over gel', 'middle')}
${T(320, 121, 15, 'gel', 'middle', '700')}
${DOT(226, 116)}${DOT(414, 116)}
${T(214, 121, 16, 'X', 'end', '700')}${T(426, 121, 16, 'Y', 'start', '700')}
${T(150, 168, 14, 'anode reservoir', 'middle')}${T(494, 168, 14, 'cathode reservoir', 'middle')}
${MUTED(`${T(70, 214, 14, 'Tank, side view (above); equivalent circuit (below)')}`)}
${WIRE_BAT(70, 300, 416, 358)}
${T(50, 357, 17, '+', 'end')}${T(50, 379, 17, '−', 'end')}
${T(100, 364, 16, '150 V', 'start', '700')}
${LINE(70, 300, 120, 300)}${RES(120, 300, 240, 300)}${LINE(240, 300, 270, 300)}
${LINE(270, 264, 270, 336)}${RES(270, 264, 410, 264)}${RES(270, 336, 410, 336)}${LINE(410, 264, 410, 336)}
${LINE(410, 300, 440, 300)}${RES(440, 300, 580, 300)}${LINE(580, 300, 580, 416)}${LINE(580, 416, 70, 416)}
${DOT(270, 300)}${DOT(410, 300)}
${T(260, 291, 16, 'X', 'end', '700')}${T(420, 291, 16, 'Y', 'start', '700')}
${T(180, 281, 15, `${SUB('R', 'A', 15)}= 75 Ω`, 'middle')}
${T(510, 281, 15, `${SUB('R', 'C', 15)}= 75 Ω`, 'middle')}
${T(340, 246, 15, `${SUB('R', 'gel', 15)}= 750 Ω`, 'middle')}
${T(340, 368, 15, `${SUB('R', 'layer', 15)}= 3000 Ω`, 'middle')}
</svg>`

/* ── Part 3: coin cell test circuit ──────────────────────────────────────── */
const cellTestSvg = `${SVG_OPEN} viewBox="0 0 640 300">
${MUTED(BOX(70, 62, 120, 186, 12, 2, 0.06, true))}
${LINE(130, 40, 130, 70)}${RES(130, 70, 130, 150)}${LINE(130, 150, 130, 189)}${BATV(130, 195)}${LINE(130, 201, 130, 260)}
${LINE(130, 40, 520, 40)}${RES(520, 40, 520, 260)}${LINE(520, 260, 130, 260)}
${LINE(280, 40, 280, 260)}${METER(280, 150, 'V')}${METER(400, 40, 'A')}
${DOT(280, 40)}${DOT(280, 260)}${DOT(130, 62, 4.5)}${DOT(130, 248, 4.5)}
${T(152, 116, 18, 'r', 'start', '700')}${T(158, 201, 18, 'ε', 'start', '700')}
${T(116, 56, 17, '+', 'end')}${T(116, 266, 17, '−', 'end')}
${T(130, 288, 15, 'coin cell', 'middle')}
${T(542, 146, 15, 'adjustable')}${T(542, 165, 15, 'load')}
</svg>`

/* ── Part 4: exponential-decay electroporator ────────────────────────────── */
const electroporatorSvg = `${SVG_OPEN} viewBox="0 0 650 290">
${WIRE_BAT(70, 60, 250, 155)}
${T(50, 154, 17, '+', 'end')}${T(50, 176, 17, '−', 'end')}
${T(100, 152, 15, 'charger,')}${T(100, 171, 15, SUB('V', '0', 15))}
${LINE(70, 60, 290, 60)}${LINE(390, 60, 540, 60)}
${LINE(340, 94, 296, 65, 3)}${LINE(340, 94, 340, 120)}
${CONTACT(290, 60)}${CONTACT(390, 60)}${DOT(340, 94, 4.5)}
${T(290, 44, 15, '1', 'middle')}${T(390, 44, 15, '2', 'middle')}${T(340, 68, 16, 'S', 'middle', '700')}
${LINE(290, 120, 390, 120)}
${LINE(290, 120, 290, 180)}${CAPV(290, 185)}${LINE(290, 190, 290, 250)}
${LINE(390, 120, 390, 180)}${CAPV(390, 185)}${LINE(390, 190, 390, 250)}
${DOT(340, 120)}${DOT(290, 250)}${DOT(390, 250)}
${T(264, 190, 15, '200 μF', 'end')}${T(416, 190, 15, '800 μF')}
${RES(540, 60, 540, 250)}${LINE(70, 250, 540, 250)}
${MUTED(BOX(510, 108, 60, 94, 8, 2, 0, true))}
${T(582, 150, 15, 'cuvette,')}${T(582, 169, 15, 'R')}
</svg>`

/* ══ Slot 2 (shown when a student repeats the part) ═══════════════════════
 *
 *   mcat-circ1  strain-gauge plethysmography of forearm blood flow (table + time-series chart)
 *   mcat-circ2  leakage current and grounding of bedside equipment (leakage circuit + table)
 *   mcat-circ3  condenser microphone of an electronic stethoscope (capsule drawing + table)
 *   mcat-circ4  whole-cell capacitance of a degranulating mast cell (recording circuit + table)
 *
 * Each uses a different context, figure and set of question angles from its
 * slot 1 twin above.
 */

/** A ground symbol hanging from (x, y). */
const GROUND = (x: number, y: number) => `${LINE(x, y, x, y + 12)}${LINE(x - 14, y + 12, x + 14, y + 12)}${LINE(x - 9, y + 18, x + 9, y + 18)}${LINE(x - 4, y + 24, x + 4, y + 24)}`

/* ── Part 2, slot 2: leakage path of a line-powered device ───────────────── */
const leakageSvg = `${SVG_OPEN} viewBox="0 0 640 330">
${WIRE_BAT(70, 100, 280, 190)}
${T(50, 189, 17, '+', 'end')}${T(50, 211, 17, '−', 'end')}
${T(96, 184, 16, '120 V', 'start', '700')}${T(96, 203, 14, 'supply')}
${MUTED(`<rect x="200" y="40" width="230" height="120" rx="14" fill="currentColor" fill-opacity="0.07"/>`)}
<path d="M200 86 L200 54 Q200 40 214 40 L416 40 Q430 40 430 54 L430 146 Q430 160 416 160 L214 160 Q200 160 200 146 L200 114" fill="none" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/>
${LINE(70, 100, 230, 100)}${RES(230, 100, 430, 100)}
${T(330, 78, 17, SUB('R', 'L', 17), 'middle', '700')}${T(330, 134, 14, 'leakage path', 'middle')}
${T(315, 28, 15, 'metal chassis of device', 'middle')}
${RES(290, 160, 290, 280)}${RES(390, 160, 390, 280)}
${LINE(70, 280, 390, 280)}
${DOT(430, 100, 4.5)}${DOT(290, 160, 4.5)}${DOT(390, 160, 4.5)}${DOT(290, 280)}${DOT(180, 280)}
${GROUND(180, 280)}${T(202, 304, 14, 'ground')}
${T(272, 216, 15, 'ground wire', 'end')}${T(272, 236, 15, `${SUB('R', 'G', 15)}= 0.20 Ω`, 'end')}
${T(408, 216, 15, 'path through patient')}${T(408, 236, 15, `${SUB('R', 'P', 15)}= 1.0 kΩ`)}
</svg>`

/* ── Part 3, slot 2: condenser microphone capsule and its test circuit ───── */
const capsuleSvg = `${SVG_OPEN} viewBox="0 0 640 310">
<defs>${ARROW('arr-pp-c3b')}</defs>
${MUTED(`<defs>${ARROW('arr-pp-c3b-m')}</defs>${ARR(40, 120, 96, 120, 'arr-pp-c3b-m', 2.5)}${ARR(40, 150, 96, 150, 'arr-pp-c3b-m', 2.5)}${ARR(40, 180, 96, 180, 'arr-pp-c3b-m', 2.5)}<rect x="110" y="72" width="62" height="12" fill="currentColor" fill-opacity="0.35"/><rect x="110" y="216" width="62" height="12" fill="currentColor" fill-opacity="0.35"/>${DIM(110, 160, 250)}`)}
${T(66, 104, 14, 'sound', 'middle')}
${BLUE(LINE(110, 84, 110, 216, 3))}
<rect x="160" y="84" width="12" height="132" fill="currentColor"/>
${T(135, 272, 16, 'd', 'middle', '700')}
${T(104, 296, 14, 'diaphragm', 'middle')}${T(196, 296, 14, 'backplate', 'middle')}
${MUTED(`${LINE(104, 282, 109, 232, 1.5)}${LINE(190, 282, 168, 232, 1.5)}`)}
${LINE(110, 72, 110, 40)}${LINE(110, 40, 400, 40)}
${LINE(172, 150, 230, 150)}${LINE(230, 150, 230, 270)}${LINE(230, 270, 545, 270)}
${LINE(310, 40, 310, 270)}${METER(310, 155, 'V')}
${T(336, 150, 15, 'electrometer')}
${LINE(460, 40, 545, 40)}${WIRE_BAT(545, 40, 270, 155)}
${LINE(400, 40, 454, 18, 3)}
${CONTACT(400, 40)}${CONTACT(460, 40)}
${T(430, 62, 16, 'S', 'middle', '700')}
${T(572, 161, 16, '40 V', 'start', '700')}
${T(525, 150, 17, '+', 'end')}${T(525, 174, 17, '−', 'end')}
${DOT(310, 40)}${DOT(310, 270)}
</svg>`

/* ── Part 4, slot 2: whole-cell recording, equivalent circuit ────────────── */
const wholeCellSvg = `${SVG_OPEN} viewBox="0 0 640 300">
${WIRE_BAT(80, 60, 250, 155)}
${T(60, 154, 17, '+', 'end')}${T(60, 176, 17, '−', 'end')}
${T(108, 152, 15, 'amplifier')}${T(108, 171, 15, '(source)')}
${LINE(80, 60, 150, 60)}${RES(150, 60, 310, 60)}${LINE(310, 60, 550, 60)}
${T(230, 36, 17, SUB('R', 'a', 17), 'middle', '700')}${T(230, 92, 14, 'pipette tip', 'middle')}
${MUTED(BOX(374, 84, 240, 142, 12, 2, 0.06, true))}
${LINE(430, 60, 430, 150)}${CAPV(430, 155)}${LINE(430, 160, 430, 250)}
${RES(550, 60, 550, 250)}
${LINE(80, 250, 550, 250)}
${DOT(430, 60)}${DOT(430, 250)}${DOT(350, 60, 4.5)}
${T(350, 44, 14, 'cell interior', 'middle')}
${T(406, 161, 17, SUB('C', 'm', 17), 'end', '700')}${T(570, 161, 17, SUB('R', 'm', 17), 'start', '700')}
${T(490, 198, 14, 'cell', 'middle')}${T(490, 215, 14, 'membrane', 'middle')}
${T(300, 276, 14, 'bath (ground)', 'middle')}
</svg>`

export const CIRCUITS_PART_PASSAGES: PartPassage[] = [
  /* ══ Circuits Part 1: Current & Resistance ═══════════════════════════════ */
  {
    id: 'pp-mcat-circ1-a',
    lessonKey: 'mcat-circ1',
    slot: 1,
    title: 'Sweat Conductivity Screening for Cystic Fibrosis',
    blocks: [
      {
        text: String.raw`In cystic fibrosis (CF), a defective chloride channel in the sweat duct prevents the reabsorption of salt, so the sweat that reaches the skin carries an abnormally high concentration of $\text{Na}^+$ and $\text{Cl}^-$. Because these ions are the charge carriers in sweat, the electrical conductivity of a sweat sample, $\sigma = 1/\rho$ (where $\rho$ is the resistivity), can serve as a screening measurement. At a fixed temperature, $\sigma$ is directly proportional to the total ion concentration over the clinical range, and a result is reported as the concentration of the NaCl solution that has the same conductivity at 25 °C (the NaCl-equivalent concentration).`,
      },
      {
        text: String.raw`Researchers evaluated the conductivity cell shown in Figure 1. A sweat sample fills a glass capillary of length $L = 2.0\ \text{cm}$ and uniform cross-sectional area $A = 1.0\ \text{mm}^2$. Each end of the capillary opens into a chamber that holds a silver/silver chloride electrode, which exchanges charge with the solution without a significant potential drop at its surface. A variable source applies a potential difference $V$ between the electrodes, a voltmeter records $V$, and an ammeter in series records the current $I$. The resistance of the wires, electrodes and chambers is negligible compared with that of the sample in the capillary.`,
      },
      {
        figure: {
          label: 'Figure 1',
          caption: 'Conductivity cell. The sample fills the capillary between the two electrode chambers.',
          svg: sweatCellSvg,
          alt: 'A horizontal capillary, 2.0 cm long with a cross-sectional area of 1.0 square millimeters, filled with sweat sample and joining two chambers that each hold a silver/silver chloride electrode. A voltmeter is connected between the two electrodes. A variable source and an ammeter are connected in series with the electrodes, with the positive terminal of the source wired to the left electrode.',
        },
      },
      {
        text: 'The cell was first filled with a 50 mmol/L NaCl standard, and $I$ was recorded at several values of $V$. The capillary was then rinsed, dried and refilled, and the measurements were repeated with sweat collected from two patients (Figure 2). All of these measurements were made with the cell held at 25 °C.',
      },
      {
        figure: {
          label: 'Figure 2',
          caption: 'Current through the capillary as a function of the applied potential difference at 25 °C.',
          chart: {
            title: 'Figure 2. Current through the capillary as a function of the applied potential difference',
            kind: 'line',
            xLabel: 'Applied potential difference',
            xUnit: 'V',
            yLabel: 'Current',
            yUnit: 'μA',
            xValues: [0, 0.4, 0.8, 1.2, 1.6],
            yValues: [0, 10, 20, 30, 40],
            seriesLabel: '50 mmol/L NaCl standard',
            comparisonSeries: [
              { label: 'Patient 1', yValues: [0, 5, 10, 15, 20] },
              { label: 'Patient 2', yValues: [0, 20, 40, 60, 80] },
            ],
            hidePointLabels: true,
          },
        },
      },
      {
        text: 'In this clinic, a sweat conductivity above 80 mmol/L NaCl-equivalent is considered consistent with CF, and a value below 50 mmol/L makes the diagnosis unlikely. The researchers identified two sources of error. First, the conductivity of a solution is also proportional to the mobility of its ions, which increases by about 2% for each 1 °C rise in temperature, so a sample that has not yet reached 25 °C is misread. Second, a film of sample left on the outer wall of the capillary, bridging the two electrode chambers, changed the reading until the capillary was wiped dry.',
      },
    ],
    questions: [
      {
        kind: 'passage',
        module: 3,
        sirs: 2,
        skill: 'Resistivity from an I-V line and geometry',
        question: 'What is the resistivity of the 50 mmol/L NaCl standard at 25 °C?',
        options: [String.raw`$0.020\ \Omega\cdot\text{m}$`, String.raw`$1.0\ \Omega\cdot\text{m}$`, String.raw`$2.0\ \Omega\cdot\text{m}$`, String.raw`$2.0 \times 10^{3}\ \Omega\cdot\text{m}$`],
        correctAnswer: 2,
        explanation: String.raw`On the standard's line, 1.6 V drives 40 μA, so $R = V/I = 1.6\ \text{V} / (4.0 \times 10^{-5}\ \text{A}) = 4.0 \times 10^{4}\ \Omega$. Rearranging $R = \rho L/A$ gives $\rho = RA/L$. With $A = 1.0\ \text{mm}^2 = 1.0 \times 10^{-6}\ \text{m}^2$ and $L = 2.0 \times 10^{-2}\ \text{m}$, $\rho = (4.0 \times 10^{4})(1.0 \times 10^{-6})/(2.0 \times 10^{-2}) = 2.0\ \Omega\cdot\text{m}$.`,
        optionExplanations: [
          String.raw`This results from leaving the length as 2.0 (in centimeters) instead of converting it to $2.0 \times 10^{-2}$ m.`,
          String.raw`This is the resistivity of the sample from Patient 2, whose line gives $R = 2.0 \times 10^{4}\ \Omega$, not of the standard.`,
          String.raw`Correct. $R = 1.6\ \text{V}/40\ \mu\text{A} = 4.0 \times 10^{4}\ \Omega$, and $\rho = RA/L = (4.0 \times 10^{4})(1.0 \times 10^{-6})/(2.0 \times 10^{-2}) = 2.0\ \Omega\cdot\text{m}$.`,
          String.raw`This results from converting $1.0\ \text{mm}^2$ to $1.0 \times 10^{-3}\ \text{m}^2$; the factor of $10^{-3}$ must be squared for an area.`,
        ],
      },
      {
        kind: 'passage',
        module: 3,
        sirs: 4,
        skill: 'Conductance from I-V lines (current at fixed voltage)',
        question: "Based on Figure 2 and the clinic's criteria, which patients have a sweat conductivity that is consistent with CF?",
        options: ['Patient 1 only', 'Patient 2 only', 'Both Patient 1 and Patient 2', 'Neither Patient 1 nor Patient 2'],
        correctAnswer: 1,
        explanation: 'In the same capillary at the same voltage, the current is proportional to the conductivity of the sample, which is proportional to its ion concentration. Patient 1 passes half the current of the 50 mmol/L standard at every voltage, so the result is 25 mmol/L, below 50 mmol/L. Patient 2 passes twice the current of the standard, so the result is 100 mmol/L, above the 80 mmol/L criterion. Only Patient 2 is consistent with CF.',
        optionExplanations: [
          'This inverts the relation between current and concentration. The smaller current of Patient 1 means a larger resistance and a lower ion concentration (25 mmol/L), not a higher one.',
          'Correct. Twice the current of the 50 mmol/L standard gives 100 mmol/L for Patient 2 (above 80), and half the current gives 25 mmol/L for Patient 1 (below 50).',
          'Patient 2 is at 100 mmol/L, but Patient 1, with half the current of the standard, is at 25 mmol/L; a line that differs from the standard is not in itself abnormal.',
          'This reads the 80 μA carried by Patient 2 at 1.6 V as 80 mmol/L, which is not above the criterion. The concentration comes from the ratio to the standard: 100 mmol/L.',
        ],
      },
      {
        kind: 'pseudo-discrete',
        module: 1,
        sirs: 2,
        skill: 'Charge and number of carriers from a current',
        question: String.raw`A sweat sample in a capillary carries a steady current of 40 μA for 20 s. Assuming that the current is carried entirely by $\text{Na}^+$ and $\text{Cl}^-$, approximately how many ions in total (cations and anions combined) cross a given cross-section of the capillary during this time? (Note: $e = 1.6 \times 10^{-19}\ \text{C}$)`,
        options: [String.raw`$2.5 \times 10^{14}$`, String.raw`$5.0 \times 10^{15}$`, String.raw`$1.0 \times 10^{16}$`, String.raw`$5.0 \times 10^{18}$`],
        correctAnswer: 1,
        explanation: String.raw`The charge that passes is $\Delta Q = I\,\Delta t = (4.0 \times 10^{-5}\ \text{A})(20\ \text{s}) = 8.0 \times 10^{-4}\ \text{C}$. Each ion carries a charge of magnitude $e$, and cations moving one way and anions moving the other way both add to the current, so the total number of ions crossing is $\Delta Q/e = (8.0 \times 10^{-4})/(1.6 \times 10^{-19}) = 5.0 \times 10^{15}$.`,
        optionExplanations: [
          String.raw`This is $I/e$ for 40 μA: the number of ions that cross in 1 s. The current must be multiplied by the 20 s it flows.`,
          String.raw`Correct. $\Delta Q = (4.0 \times 10^{-5}\ \text{A})(20\ \text{s}) = 8.0 \times 10^{-4}\ \text{C}$, and $\Delta Q/e = 5.0 \times 10^{15}$ monovalent ions.`,
          'This doubles the count for the two kinds of ion. The oppositely directed flows of cations and anions together make up the 40 μA; each does not carry 40 μA separately.',
          String.raw`This treats 40 μA as 40 mA. A microampere is $10^{-6}$ A, so the result is too large by a factor of 1000.`,
        ],
      },
      {
        kind: 'passage',
        module: 2,
        sirs: 2,
        skill: 'Direction of ion drift and potential energy change (sign of q)',
        question: String.raw`With the source in Figure 1 set to 1.2 V, a chloride ion drifts from one end of the capillary to the other. Toward which electrode does the ion move, and what is the change in its electric potential energy? (Note: $e = 1.6 \times 10^{-19}\ \text{C}$)`,
        options: [
          String.raw`Toward the left electrode; $-1.9 \times 10^{-19}\ \text{J}$`,
          String.raw`Toward the left electrode; $+1.9 \times 10^{-19}\ \text{J}$`,
          String.raw`Toward the right electrode; $-1.9 \times 10^{-19}\ \text{J}$`,
          String.raw`Toward the right electrode; $+1.9 \times 10^{-19}\ \text{J}$`,
        ],
        correctAnswer: 0,
        explanation: String.raw`In Figure 1 the positive terminal of the source is wired to the left electrode, so the left end of the capillary is at the higher potential. A negative ion drifts toward higher potential, so the chloride ion moves toward the left electrode, through $\Delta V = +1.2\ \text{V}$. Then $\Delta U = q\,\Delta V = (-e)(+1.2\ \text{V}) = -1.2\ \text{eV} \approx -1.9 \times 10^{-19}\ \text{J}$.`,
        optionExplanations: [
          String.raw`Correct. The left electrode is positive, the anion drifts toward it, and $\Delta U = (-e)(+1.2\ \text{V}) \approx -1.9 \times 10^{-19}\ \text{J}$.`,
          'The direction is right, but this assumes that a charge moving to higher potential gains energy. That holds only for a positive charge; for the anion, q is negative.',
          'This is the motion and energy change of a positive ion such as sodium, which drifts toward the negative (right) electrode. Chloride drifts the opposite way.',
          String.raw`This applies $\Delta U = q\,\Delta V$ correctly to an anion moving toward the negative electrode, but an anion does not drift that way; the field pushes it toward the positive electrode.`,
        ],
      },
      {
        kind: 'passage',
        module: 4,
        sirs: 3,
        skill: 'Parallel path lowers equivalent resistance',
        question: 'Until it is wiped away, the film of sample on the outer wall of the capillary would most likely cause the reported NaCl-equivalent concentration to be:',
        options: [
          'too low, because the film adds resistance in series with the sample and reduces the current.',
          'too low, because the film diverts current from the sample and reduces the ammeter reading.',
          'unchanged, because the film has the same resistivity as the sample inside the capillary.',
          'too high, because the film adds a path in parallel with the sample and increases the current.',
        ],
        correctAnswer: 3,
        explanation: 'The film joins the same two electrode chambers as the capillary, so it is a second path in parallel with the sample. A parallel path lowers the equivalent resistance between the electrodes, so the source drives more total current, all of which passes through the ammeter. The instrument, which assumes the geometry of the capillary alone, interprets the larger current as a higher conductivity and reports a higher concentration.',
        optionExplanations: [
          'The film connects the same two chambers as the capillary, so it is in parallel with the sample, not in series; current does not have to pass through both in turn.',
          'The voltage across the sample is unchanged, so its current is unchanged; the current in the film is extra, and the ammeter, which is in the main loop, reads the larger total.',
          'The resistivity is the same, but the reading is calculated from the measured resistance, which depends on geometry; the film adds conducting cross-section between the electrodes.',
          'Correct. A second path between the same two chambers is in parallel; the equivalent resistance falls, the measured current rises, and the reported concentration is too high.',
        ],
      },
      {
        kind: 'passage',
        module: 1,
        sirs: 2,
        skill: 'Temperature dependence of electrolytic conduction',
        question: 'A sweat sample with a true NaCl-equivalent concentration of 70 mmol/L is measured while it is still at 35 °C. The reported concentration will be closest to:',
        options: ['56 mmol/L', '70 mmol/L', '71 mmol/L', '84 mmol/L'],
        correctAnswer: 3,
        explanation: 'The sample is 10 °C above the 25 °C at which results are defined. Ion mobility, and with it the conductivity, is higher by about 2% per °C, or about 20%. The cell therefore passes about 20% more current, and the instrument reports about $1.2 \\times 70 = 84$ mmol/L. The error moves a sample that is below the 80 mmol/L criterion above it.',
        optionExplanations: [
          'This lowers the reading by 20%. Resistance that rises on heating describes a metal; ions in solution become more mobile when warm, so the conductivity rises.',
          'The concentration is unchanged, but the instrument infers it from the conductivity, which also depends on ion mobility and therefore on temperature.',
          'This applies the 2% increase once. The increase is about 2% for each of the 10 °C by which the sample is too warm.',
          'Correct. Ten degrees at about 2% per °C raises the conductivity by about 20%, and $1.2 \\times 70 = 84$ mmol/L.',
        ],
      },
    ],
  },

  /* ══ Circuits Part 2: Kirchhoff & Power ══════════════════════════════════ */
  {
    id: 'pp-mcat-circ2-a',
    lessonKey: 'mcat-circ2',
    slot: 1,
    title: 'Joule Heating During Agarose Gel Electrophoresis',
    blocks: [
      {
        text: 'In agarose gel electrophoresis, DNA fragments migrate through a gel that is submerged in a conducting buffer, under an applied electric field. Because the buffer and the buffer-saturated gel are electrolytic conductors, the tank also behaves as a resistive load on the power supply, and the electrical energy it absorbs is converted to heat. Excessive heating distorts the DNA bands and can melt the gel.',
      },
      {
        text: String.raw`A horizontal tank and its equivalent circuit are shown in Figure 1. The power supply, which can be treated as an ideal source, is operated in constant-voltage mode at 150 V. Current enters the buffer at the anode and crosses the anode reservoir (resistance $R_A$). Above the platform it divides between two paths, the gel ($R_{gel}$) and the thin layer of buffer that covers the gel ($R_{layer}$), and it then crosses the cathode reservoir ($R_C$). The speed at which a DNA fragment migrates is proportional to the electric field in the gel, which is the potential difference between the ends of the gel (points X and Y) divided by the length of the gel.`,
      },
      {
        figure: {
          label: 'Figure 1',
          caption: 'Electrophoresis tank in side view and its equivalent circuit. Resistances are for 1.0× buffer at the start of a run.',
          svg: gelTankSvg,
          alt: 'Top: side view of a buffer-filled tank with the anode in the left reservoir and the cathode in the right reservoir. A gel rests on a central platform, with its ends marked X (anode side) and Y (cathode side), and is covered by a thin layer of buffer. Bottom: the equivalent circuit. A 150 V source is connected to R A, 75 ohms, which leads to point X. Between X and Y, R gel, 750 ohms, and R layer, 3000 ohms, are in parallel. From Y, R C, 75 ohms, leads back to the negative terminal of the source.',
        },
      },
      {
        text: 'The resistances in Figure 1 were determined for a tank filled with buffer at its standard working concentration (1.0×). To study heating, researchers filled the tank with buffer at 0.5×, 1.0× or 2.0× the working concentration. In each case the gel was cast in the same buffer that filled the tank. The conductivity of the buffer is proportional to its concentration, so at a given temperature every resistance in Figure 1 scales inversely with the concentration. For each run, the supply current was recorded at the start, and the rise in the temperature of the buffer was recorded after 10 min at 150 V (Table 1).',
      },
      {
        figure: {
          label: 'Table 1',
          caption: 'Initial supply current and temperature rise of the buffer after 10 min at 150 V.',
          table: ['| Buffer concentration | Initial supply current (mA) | Temperature rise after 10 min (°C) |', '| :-: | :-: | :-: |', '| 0.5× | 100 | 4.0 |', '| 1.0× | 200 | 8.4 |', '| 2.0× | 400 | 18.0 |'].join('\n'),
        },
      },
      {
        text: 'The researchers also observed that the supply current increased steadily during every run. They attributed the increase to the warming of the buffer, and they noted that the increase was smallest in the 0.5× run and largest in the 2.0× run.',
      },
    ],
    questions: [
      {
        kind: 'passage',
        module: 2,
        sirs: 2,
        skill: 'Network change: follow the chain from equivalent resistance',
        question: String.raw`Suppose that the buffer layer over the gel is made deeper, which lowers $R_{layer}$ and leaves the other resistances in Figure 1 essentially unchanged. With the supply held at 150 V, how do the supply current and the migration speed of the DNA change?`,
        options: [
          'The supply current increases, and the DNA migrates more slowly.',
          'The supply current increases, and the DNA migrates more quickly.',
          'The supply current decreases, and the DNA migrates more slowly.',
          'The supply current decreases, and the DNA migrates more quickly.',
        ],
        correctAnswer: 0,
        explanation: String.raw`Lowering $R_{layer}$ lowers the resistance of the parallel pair and therefore the equivalent resistance of the tank, so at 150 V the supply current rises. The larger current produces larger drops across $R_A$ and $R_C$, which are in series with the pair, so less of the 150 V is left between X and Y. The field in the gel falls and the DNA migrates more slowly.`,
        optionExplanations: [
          String.raw`Correct. The equivalent resistance falls, the current rises, the series drops across $R_A$ and $R_C$ grow, and the smaller voltage between X and Y gives a weaker field in the gel.`,
          'The current does increase, but the extra current flows in the layer; the larger drops across the reservoirs leave a smaller voltage, and so a weaker field, across the gel.',
          'The DNA does slow, but a lower resistance in one parallel branch lowers the equivalent resistance, so the supply current rises at fixed voltage; it does not fall.',
          'This treats the deeper layer as added resistance. A lower branch resistance raises the supply current, and the larger series drops then reduce the voltage across the gel.',
        ],
      },
      {
        kind: 'passage',
        module: 1,
        sirs: 2,
        skill: 'Loop rule and node potentials',
        question: 'At the start of a run in 1.0× buffer the supply current is 0.20 A. If the negative terminal of the supply is taken as 0 V, what is the electric potential at point X?',
        options: ['15 V', '120 V', '135 V', '150 V'],
        correctAnswer: 2,
        explanation: String.raw`The positive terminal is at 150 V. Walking from it with the current through $R_A$, the potential drops by $IR_A = (0.20\ \text{A})(75\ \Omega) = 15\ \text{V}$, so point X is at $150 - 15 = 135\ \text{V}$. Continuing around the loop, the gel region drops 120 V to leave Y at 15 V, and $R_C$ drops the last 15 V to return to 0 V.`,
        optionExplanations: [
          String.raw`This is the drop across $R_A$ (and also the potential at Y), not the potential at X; the 15 V must be subtracted from 150 V.`,
          'This is the potential difference between X and Y, the drop across the gel region, rather than the potential at X measured from the negative terminal.',
          String.raw`Correct. Starting at 150 V and crossing $R_A$ with the current lowers the potential by $(0.20)(75) = 15$ V, to 135 V.`,
          'This ignores the drop across the anode reservoir; X would be at 150 V only if it were joined to the positive terminal by a path of negligible resistance.',
        ],
      },
      {
        kind: 'passage',
        module: 3,
        sirs: 4,
        skill: 'Power at fixed voltage; extrapolating a trend',
        question: 'If the experiment were repeated with 4.0× buffer, the temperature rise of the buffer after 10 min at 150 V would be closest to:',
        options: ['18 °C', '27 °C', '40 °C', '72 °C'],
        correctAnswer: 2,
        explanation: String.raw`At 4.0× every resistance starts at half its 2.0× value, so at the fixed 150 V the initial current doubles to 800 mA and the initial power $P = IV$ doubles. If the power stayed constant during a run, the rise would double to 36 °C. Table 1 shows that each doubling of concentration slightly more than doubles the rise (4.0, 8.4, 18.0 °C), because the current climbs during the run, and most in the most concentrated buffer. The rise is therefore a little more than 36 °C, about 40 °C.`,
        optionExplanations: [
          String.raw`This assumes that a fixed supply voltage means a fixed power. At fixed voltage the power is $V^2/R$, and the resistance of the tank has halved.`,
          'This adds another 9 °C or so, as if the rise grew by a fixed amount. In Table 1 the rise at least doubles each time the concentration doubles.',
          'Correct. Halving the resistance at fixed voltage doubles the initial power, and the trend in Table 1 is a little more than doubling: slightly above 36 °C.',
          String.raw`This quadruples the rise, from $P = I^2R$ with only the current changed. Doubling $I$ would quadruple the power if $R$ stayed the same, but $R$ has halved.`,
        ],
      },
      {
        kind: 'passage',
        module: 4,
        sirs: 2,
        skill: 'Ranking power in a mixed series-parallel circuit',
        question: 'At the start of a run in 1.0× buffer, which ranking of the rates at which heat is generated in the gel, in the buffer layer over the gel, and in the anode reservoir is correct?',
        options: [
          'Anode reservoir > gel > buffer layer',
          'Buffer layer > gel > anode reservoir',
          'Gel > anode reservoir > buffer layer',
          'Gel > buffer layer > anode reservoir',
        ],
        correctAnswer: 3,
        explanation: String.raw`The gel and the layer are in parallel and share the same voltage, so $P = V^2/R$ and the smaller resistance dissipates more: the gel (750 Ω) generates four times the heat of the layer (3000 Ω). The pair has a resistance of 600 Ω, so the tank totals 750 Ω and draws 0.20 A, leaving 120 V across the pair: 19.2 W in the gel and 4.8 W in the layer. The anode reservoir carries the full 0.20 A but has only 75 Ω: $I^2R = 3.0$ W.`,
        optionExplanations: [
          'This ranks the reservoir first because it carries all of the current. That rule works for equal resistances; here the reservoir has only 75 Ω and dissipates 3.0 W.',
          String.raw`This gives the larger resistance the larger power, which holds for a shared current. The gel and the layer share a voltage, so $P = V^2/R$ favors the smaller resistance.`,
          String.raw`This ranks by current alone (0.20 A in the reservoir, 0.04 A in the layer). Power is $I^2R$: 3.0 W in the 75 Ω reservoir and 4.8 W in the 3000 Ω layer.`,
          'Correct. With 120 V across the pair, the gel dissipates 19.2 W and the layer 4.8 W; the reservoir, with 0.20 A through 75 Ω, dissipates 3.0 W.',
        ],
      },
      {
        kind: 'pseudo-discrete',
        module: 3,
        sirs: 2,
        skill: 'Current through the body (I = V/R)',
        question: 'The lid of an electrophoresis tank disconnects the power supply when it is opened. If the wet hands of a researcher, with a hand-to-hand resistance of 1.5 kΩ, were to bridge the two electrodes while 150 V was applied, what current would pass through the body?',
        options: [String.raw`$1.0 \times 10^{-4}\ \text{A}$`, String.raw`$0.10\ \text{A}$`, String.raw`$10\ \text{A}$`, String.raw`$100\ \text{A}$`],
        correctAnswer: 1,
        explanation: String.raw`The body is connected across the full supply voltage, so $I = V/R_{body} = 150\ \text{V}/(1.5 \times 10^{3}\ \Omega) = 0.10\ \text{A}$. It is the current through the body that does the harm, and wet skin, with its low resistance, allows a large one.`,
        optionExplanations: [
          String.raw`This takes 1.5 kΩ as $1.5 \times 10^{6}\ \Omega$. The prefix kilo is $10^{3}$, so the current is 1000 times larger.`,
          String.raw`Correct. $I = V/R = 150\ \text{V}/1500\ \Omega = 0.10\ \text{A}$.`,
          String.raw`This is $R/V = 1500/150$. Ohm's law gives the current as the voltage divided by the resistance, not the reverse.`,
          'This divides 150 by 1.5 without converting kilohms to ohms, which overstates the current by a factor of 1000.',
        ],
      },
      {
        kind: 'passage',
        module: 3,
        sirs: 3,
        skill: 'Testing a Joule-heating explanation (control of temperature)',
        question: "Which additional experiment would best test the researchers' explanation for the increase in supply current during a run?",
        options: [
          'Repeating a run while a cooling coil holds the buffer at its starting temperature',
          'Repeating a run while the temperature of the buffer is recorded once every minute',
          'Repeating a run at 75 V so that the temperature of the buffer rises more slowly',
          'Repeating a run that starts with the buffer chilled to 4 °C instead of room temperature',
        ],
        correctAnswer: 0,
        explanation: 'The researchers attribute the rising current to the warming of the buffer. The most direct test removes the proposed cause while leaving everything else the same: if the buffer is held at its starting temperature and the current at 150 V then stays constant, the explanation is supported; if the current still rises, another cause is at work.',
        optionExplanations: [
          'Correct. Holding the temperature constant removes the proposed cause while keeping the voltage, buffer and geometry the same, so a steady current would support the explanation.',
          'A temperature record would show that current and temperature rise together, but anything else that changes with time during a run would give the same correlation.',
          'Halving the voltage changes the current and the heating together, and the buffer still warms, so a slower rise in current could not be assigned to temperature alone.',
          'A colder start changes the initial resistance, but the buffer still warms throughout the run, so temperature and elapsed time still change together.',
        ],
      },
    ],
  },

  /* ══ Circuits Part 3: EMF & Capacitance ══════════════════════════════════ */
  {
    id: 'pp-mcat-circ3-a',
    lessonKey: 'mcat-circ3',
    slot: 1,
    title: 'A Coin-Cell-Powered Capacitive Probe for Skin Hydration',
    blocks: [
      {
        text: 'The water content of the stratum corneum, the outermost layer of the skin, is commonly assessed by capacitance. Water has a far larger dielectric constant than the proteins and lipids of dry skin, so the capacitance of a sensing capacitor whose electric field passes through the stratum corneum rises as the tissue becomes hydrated. Researchers designed a handheld probe in which a single lithium coin cell charges a sensing capacitor and powers the circuit that reads it. Because the performance of the probe depends both on the cell and on the dielectric behavior of the tissue, each was examined in a separate experiment.',
      },
      {
        text: String.raw`In Experiment 1, the coin cell was characterized with the circuit in Figure 1. The cell is modeled as an ideal source of EMF $\varepsilon$ in series with an internal resistance $r$. The adjustable load was set to several values, and at each setting the current $I$ and the terminal voltage $V_{term}$ were read from meters that can be treated as ideal. Measurements were made on a fresh cell and on a cell that had already powered a probe for several months (Figure 2). The measurement circuit of the probe draws brief pulses of current of 20 mA, and it does not operate correctly when the voltage supplied to it is below 2.0 V.`,
      },
      {
        figure: {
          label: 'Figure 1',
          caption: 'Circuit used in Experiment 1. The dashed box encloses the model of the coin cell.',
          svg: cellTestSvg,
          alt: 'A circuit diagram. A dashed box labeled coin cell encloses an EMF in series with an internal resistance r, between a positive terminal at the top and a negative terminal at the bottom. A voltmeter is connected directly across the two terminals. An ammeter and an adjustable load are connected in series between the terminals.',
        },
      },
      {
        figure: {
          label: 'Figure 2',
          caption: 'Terminal voltage of a fresh coin cell and a used coin cell as a function of the current delivered.',
          chart: {
            title: 'Figure 2. Terminal voltage of a fresh and a used coin cell as a function of the current delivered',
            kind: 'line',
            xLabel: 'Current',
            xUnit: 'mA',
            yLabel: 'Terminal voltage',
            yUnit: 'V',
            xValues: [0, 5, 10, 15, 20],
            yValues: [3.0, 2.875, 2.75, 2.625, 2.5],
            seriesLabel: 'Fresh cell',
            comparisonSeries: [{ label: 'Used cell', yValues: [3.0, 2.5, 2.0, 1.5, 1.0] }],
            hidePointLabels: true,
          },
        },
      },
      {
        text: 'In Experiment 2, a model of the sensing capacitor was used to measure the dielectric behavior of the stratum corneum directly. A parallel-plate capacitor with a plate separation of 0.20 mm and a capacitance of 40 pF when filled with air was connected to the fresh cell from Experiment 1 until it was charged to 3.00 V, and it was then disconnected. A stack of sheets of excised stratum corneum, cut to fill the gap completely, was slid between the plates, and the potential difference across the plates was read with an electrometer, a voltmeter whose resistance is so large that it draws no measurable charge from the plates. The plates were coated with a thin insulating film so that no charge could leak through the tissue.',
      },
      {
        text: 'With a stack of sheets that had been stored in dry air, the reading fell from 3.00 V to 0.50 V. When the experiment was repeated from the start with a stack that had been equilibrated in humid air, the reading fell from 3.00 V to 0.10 V.',
      },
    ],
    questions: [
      {
        kind: 'passage',
        module: 1,
        sirs: 4,
        skill: 'Terminal voltage line: internal resistance under load',
        question: 'Based on Figure 2, what is the internal resistance of the used cell, and can that cell supply the voltage that the measurement circuit of the probe requires during a pulse?',
        options: [
          '25 Ω; it can supply the required voltage.',
          '50 Ω; it can supply the required voltage.',
          '100 Ω; it cannot supply the required voltage.',
          '150 Ω; it cannot supply the required voltage.',
        ],
        correctAnswer: 2,
        explanation: String.raw`The used cell's line falls from 3.0 V at zero current to 1.0 V at 20 mA. From $V_{term} = \varepsilon - Ir$, the internal resistance is the size of the slope: $r = (3.0 - 1.0)\ \text{V}/0.020\ \text{A} = 100\ \Omega$. During a 20 mA pulse the terminals are at 1.0 V, below the 2.0 V that the circuit needs, even though the EMF is still 3.0 V.`,
        optionExplanations: [
          String.raw`This is the fresh cell, whose line falls only 0.5 V in 20 mA: $r = 25\ \Omega$ and 2.5 V at 20 mA. The question asks about the used cell.`,
          String.raw`This divides the used cell's terminal voltage at 20 mA by the current, $1.0\ \text{V}/0.020\ \text{A}$. That ratio is the load resistance; $r$ comes from the drop $\varepsilon - V_{term}$.`,
          String.raw`Correct. $r = (3.0 - 1.0)\ \text{V}/0.020\ \text{A} = 100\ \Omega$, and at 20 mA the terminal voltage is 1.0 V, below the required 2.0 V.`,
          String.raw`The cell does fail, but $3.0\ \text{V}/0.020\ \text{A} = 150\ \Omega$ is the EMF divided by the current, which is the whole resistance of the loop ($R + r$), not $r$.`,
        ],
      },
      {
        kind: 'passage',
        module: 2,
        sirs: 3,
        skill: 'Voltmeter connected in series',
        question: 'Suppose that in Experiment 1, with the fresh cell and the load set to 275 Ω, the voltmeter had been connected in series with the load instead of across the terminals of the cell. Which readings would the ammeter and the voltmeter give?',
        options: ['About 0 mA and about 0 V', 'About 0 mA and about 3.0 V', 'About 10 mA and about 0 V', 'About 10 mA and about 2.75 V'],
        correctAnswer: 1,
        explanation: String.raw`An ideal voltmeter has a nearly infinite resistance. Placed in series, it reduces the current in the loop to almost zero, so the ammeter reads about 0 mA. With almost no current, the internal resistance and the load drop almost nothing ($V = IR \approx 0$), so nearly the whole EMF of 3.0 V appears across the voltmeter.`,
        optionExplanations: [
          'The current is about zero, but zero current does not mean zero voltage: with no drops across the load or the internal resistance, the whole EMF sits across the meter.',
          'Correct. The very large resistance of the voltmeter stops the current, and with no drop across the load or the internal resistance the meter reads the EMF, 3.0 V.',
          'This gives the voltmeter the properties of an ammeter. A meter of negligible resistance would leave the 10 mA unchanged and have no voltage across it; a voltmeter is the opposite.',
          String.raw`These are the readings with the voltmeter connected correctly, across the terminals: $I = 3.0/(275 + 25) = 10$ mA and $V_{term} = 2.75$ V.`,
        ],
      },
      {
        kind: 'pseudo-discrete',
        module: 2,
        sirs: 2,
        skill: 'Milliamp-hour rating: charge and energy',
        question: 'A lithium coin cell of the kind used in the probe is rated at 200 mAh and has an EMF of 3.0 V. Approximately how much energy can a fresh cell deliver?',
        options: [String.raw`$0.60\ \text{J}$`, String.raw`$36\ \text{J}$`, String.raw`$7.2 \times 10^{2}\ \text{J}$`, String.raw`$2.2 \times 10^{3}\ \text{J}$`],
        correctAnswer: 3,
        explanation: String.raw`A milliamp-hour rating is a charge: $200\ \text{mAh} = (0.200\ \text{A})(3600\ \text{s}) = 720\ \text{C}$. Each coulomb delivered carries about 3.0 J, so the energy is approximately $QV = (720\ \text{C})(3.0\ \text{V}) \approx 2.2 \times 10^{3}\ \text{J}$.`,
        optionExplanations: [
          'This multiplies 0.200 Ah by 3.0 V without converting hours to seconds; the result, 0.60, is in watt-hours rather than joules.',
          'This converts the hour to 60 rather than 3600: an hour was changed to minutes, but a coulomb is an ampere times a second.',
          'This is the charge, 720 C, read as an energy. A milliamp-hour rating measures charge; it must be multiplied by the voltage to give energy.',
          String.raw`Correct. $200\ \text{mAh} = 720\ \text{C}$, and $QV = (720)(3.0) \approx 2.2 \times 10^{3}\ \text{J}$.`,
        ],
      },
      {
        kind: 'passage',
        module: 3,
        sirs: 2,
        skill: 'Uniform field between plates (E = V/d)',
        question: 'In Experiment 2, what was the magnitude of the electric field between the plates after the stack equilibrated in humid air had been inserted?',
        options: [String.raw`$5.0 \times 10^{2}\ \text{V/m}$`, String.raw`$2.5 \times 10^{3}\ \text{V/m}$`, String.raw`$1.5 \times 10^{4}\ \text{V/m}$`, String.raw`$5.0 \times 10^{5}\ \text{V/m}$`],
        correctAnswer: 0,
        explanation: String.raw`The field between parallel plates is uniform, $E = V/d$, with the voltage that is across the plates at that moment and the gap in meters. After the humid stack was inserted the reading was 0.10 V, and $d = 0.20\ \text{mm} = 2.0 \times 10^{-4}\ \text{m}$, so $E = 0.10/(2.0 \times 10^{-4}) = 5.0 \times 10^{2}\ \text{V/m}$.`,
        optionExplanations: [
          String.raw`Correct. $E = V/d = 0.10\ \text{V}/(2.0 \times 10^{-4}\ \text{m}) = 5.0 \times 10^{2}\ \text{V/m}$.`,
          'This uses 0.50 V, the reading with the stack stored in dry air, instead of the 0.10 V read with the stack equilibrated in humid air.',
          'This uses 3.00 V, the voltage before the stack was inserted. The capacitor was isolated, so the voltage, and with it the field, fell when the dielectric went in.',
          String.raw`This takes 0.20 mm as $2.0 \times 10^{-7}\ \text{m}$. A millimeter is $10^{-3}$ m, so the gap is $2.0 \times 10^{-4}$ m.`,
        ],
      },
      {
        kind: 'passage',
        module: 4,
        sirs: 4,
        skill: 'Dielectric constant from the voltage of an isolated capacitor',
        question: 'Based on the results of Experiment 2, the dielectric constant of the stack of sheets stored in dry air is closest to:',
        options: ['0.17', '2.5', '5.0', '6.0'],
        correctAnswer: 3,
        explanation: String.raw`The capacitor was isolated, so its charge was fixed, and a dielectric that fills the gap multiplies the capacitance by $\kappa$. With $Q$ fixed, $V = Q/C$ falls by the factor $\kappa$. For the dry stack, $\kappa = 3.00\ \text{V}/0.50\ \text{V} = 6.0$.`,
        optionExplanations: [
          String.raw`This inverts the ratio, $0.50/3.00$. A dielectric constant is never less than 1; the voltage of an isolated capacitor falls by the factor $\kappa$.`,
          'This is the size of the change in the reading, 3.00 V minus 0.50 V. The dielectric constant is the ratio of the two readings, not their difference.',
          'This is the ratio of the dry reading to the humid reading, 0.50 V to 0.10 V, which compares the two stacks with each other rather than the dry stack with air.',
          String.raw`Correct. With the charge fixed, the voltage falls by the factor $\kappa$: $3.00/0.50 = 6.0$.`,
        ],
      },
      {
        kind: 'passage',
        module: 4,
        sirs: 2,
        skill: 'Energy of an isolated capacitor with a dielectric',
        question: 'How much energy was stored in the capacitor in Experiment 2 after the stack equilibrated in humid air had been inserted?',
        options: ['0.20 pJ', '6.0 pJ', '180 pJ', '5400 pJ'],
        correctAnswer: 1,
        explanation: String.raw`The capacitor was charged in air: $Q = CV = (40\ \text{pF})(3.00\ \text{V}) = 120\ \text{pC}$, and it stored $\frac{1}{2}QV = 180\ \text{pJ}$. It was then isolated, so $Q$ stayed at 120 pC while the voltage fell to 0.10 V. The stored energy became $U = \frac{1}{2}QV = \frac{1}{2}(120\ \text{pC})(0.10\ \text{V}) = 6.0\ \text{pJ}$, lower by the same factor of 30 as the voltage.`,
        optionExplanations: [
          String.raw`This puts the new voltage into $\frac{1}{2}CV^2$ with the air value of 40 pF. The capacitance rose by a factor of 30 when the stack went in; both must be updated.`,
          String.raw`Correct. $Q$ is fixed at 120 pC, so $U = \frac{1}{2}QV = \frac{1}{2}(120\ \text{pC})(0.10\ \text{V}) = 6.0\ \text{pJ}$.`,
          String.raw`This is the energy before the stack was inserted, $\frac{1}{2}(40\ \text{pF})(3.00\ \text{V})^2$. The charge is unchanged, but the voltage, and so the energy, fell.`,
          String.raw`This is the result if the cell had stayed connected: with $V$ fixed at 3.00 V and 30 times the capacitance, the energy would be $30 \times 180$ pJ.`,
        ],
      },
    ],
  },

  /* ══ Circuits Part 4: Capacitor Networks & Bioelectricity ════════════════ */
  {
    id: 'pp-mcat-circ4-a',
    lessonKey: 'mcat-circ4',
    slot: 1,
    title: 'Exponential-Decay Electroporation of Mammalian Cells',
    blocks: [
      {
        text: String.raw`Electroporation introduces DNA into cells by exposing them to a brief, strong electric field. The cell membrane is a thin insulator between two conducting solutions, so an applied field drives ions in the cytoplasm and in the surrounding medium toward the membrane, where they accumulate and charge it like a capacitor. For a spherical cell of radius $a$ in a uniform field of magnitude $E$, the largest induced transmembrane voltage, found where the membrane faces the electrodes, is $\Delta V_m = 1.5\,Ea$. When $\Delta V_m$ exceeds about 1 V, the membrane breaks down locally and transient pores open. The pores are conducting pathways through the bilayer, and DNA can enter the cell through them.`,
      },
      {
        text: String.raw`In an exponential-decay electroporator (Figure 1), a capacitor bank is charged to a set voltage $V_0$ with switch S in position 1. Moving S to position 2 connects the bank across a cuvette in which the cell suspension fills the gap between two flat, parallel electrodes. The suspension behaves as a resistor $R$, the field between the electrodes is uniform, and the voltage across the cuvette decays with the time constant $\tau = RC$, where $C$ is the capacitance of the bank.`,
      },
      {
        figure: {
          label: 'Figure 1',
          caption: 'Exponential-decay electroporator. S is shown in position 1 (charging).',
          svg: electroporatorSvg,
          alt: 'A circuit diagram. A charger of voltage V zero is wired to contact 1 of a two-position switch S. The arm of the switch is connected to the top of a bank of two capacitors, 200 microfarads and 800 microfarads, which are in parallel with each other. Contact 2 of the switch leads to a cuvette, drawn as a resistor R. The charger, the bottom of the capacitor bank and the cuvette share a common return wire. The switch arm is shown touching contact 1.',
        },
      },
      {
        text: String.raw`Researchers electroporated cultured mammalian cells of radius 10 μm in cuvettes with an electrode gap of 0.20 cm. The bank consisted of a 200 μF capacitor and an 800 μF capacitor connected in parallel, and $V_0$ was 270 V. Identical samples of cells were mixed with plasmid DNA and suspended either in phosphate-buffered saline (buffer A) or in a buffer in which sucrose partially replaced the salt (buffer B). The voltage across the cuvette during each pulse is shown in Figure 2. The resistance of the wires, switch and electrodes was negligible.`,
      },
      {
        figure: {
          label: 'Figure 2',
          caption: 'Voltage across the cuvette after S is moved to position 2, for cells suspended in buffer A and in buffer B.',
          chart: {
            title: 'Figure 2. Voltage across the cuvette after S is moved to position 2',
            kind: 'line',
            xLabel: 'Time',
            xUnit: 'ms',
            yLabel: 'Voltage across cuvette',
            yUnit: 'V',
            xValues: [0, 10, 20, 30, 40, 50, 60],
            yValues: [270, 164, 99, 60, 37, 22, 13],
            seriesLabel: 'Buffer A',
            comparisonSeries: [{ label: 'Buffer B', yValues: [270, 210, 164, 128, 99, 77, 60] }],
          },
        },
      },
      {
        text: 'After the pulse, the cells were returned to growth medium, and the fraction of cells expressing a fluorescent protein encoded by the plasmid was counted 24 h later. Cells pulsed in buffer B showed higher expression than cells pulsed in buffer A. Cells that were mixed with the plasmid in either buffer but never pulsed showed no expression.',
      },
    ],
    questions: [
      {
        kind: 'passage',
        module: 2,
        sirs: 4,
        skill: 'Time constant read from a discharge curve',
        question: 'Based on Figure 2, the resistance of the cell suspension in buffer A is closest to:',
        options: ['10 Ω', '20 Ω', '40 Ω', '125 Ω'],
        correctAnswer: 1,
        explanation: String.raw`After one time constant a discharging capacitor has about 37% of its initial voltage: $0.37 \times 270\ \text{V} \approx 100\ \text{V}$, which the buffer A curve reaches at 20 ms, so $\tau = 20$ ms. The two capacitors are in parallel, so $C = 200 + 800 = 1000\ \mu\text{F} = 1.0 \times 10^{-3}\ \text{F}$. Then $R = \tau/C = (2.0 \times 10^{-2}\ \text{s})/(1.0 \times 10^{-3}\ \text{F}) = 20\ \Omega$.`,
        optionExplanations: [
          'This takes the time constant as 10 ms, where 164 V (about 61%) remains. About 63% is the fraction lost after one time constant, not the fraction left.',
          String.raw`Correct. The voltage falls to 37% of 270 V (about 100 V) at 20 ms, and $R = \tau/C = 0.020\ \text{s}/(1.0 \times 10^{-3}\ \text{F}) = 20\ \Omega$.`,
          'This reads the time constant from the buffer B curve, which reaches about 100 V at 40 ms; the question asks about buffer A.',
          String.raw`This combines the parallel capacitors with the series (reciprocal) rule, giving 160 μF; capacitances in parallel add, to 1000 μF.`,
        ],
      },
      {
        kind: 'passage',
        module: 4,
        sirs: 2,
        skill: 'Same stored energy, different peak power',
        question: 'Based on Figure 2, how did the pulse delivered to the sample in buffer B compare with the pulse delivered to the sample in buffer A?',
        options: [
          'It delivered the same energy at half the peak power.',
          'It delivered the same energy at twice the peak power.',
          'It delivered twice the energy at the same peak power.',
          'It delivered half the energy at half the peak power.',
        ],
        correctAnswer: 0,
        explanation: String.raw`Both curves start at 270 V on the same bank, so the bank stored the same energy, $\frac{1}{2}CV_0^2$, and in each case all of it was dissipated in the sample. The buffer B curve takes 40 ms to fall to about 100 V, against 20 ms in buffer A, so $\tau = RC$ and therefore $R$ are twice as large. The peak power, at the first instant when the full 270 V is across the cuvette, is $V_0^2/R$, which is half as large in buffer B.`,
        optionExplanations: [
          String.raw`Correct. The stored energy $\frac{1}{2}CV_0^2$ is the same, and the peak power $V_0^2/R$ is halved because the slower decay shows that $R$ is doubled.`,
          'The energy is the same, but the slower decay means a larger resistance, not a smaller one; the same 270 V across twice the resistance gives half the peak power.',
          'The same starting voltage does not mean the same peak power, because the resistances differ, and a longer pulse cannot deliver more energy than the bank stored.',
          String.raw`The peak power is halved, but the energy is not: the pulse lasts twice as long, and all of the stored $\frac{1}{2}CV_0^2$ is delivered in either buffer.`,
        ],
      },
      {
        kind: 'passage',
        module: 1,
        sirs: 2,
        skill: 'Capacitors in series and the resulting time constant',
        question: 'If the two capacitors of the bank had mistakenly been connected in series with each other rather than in parallel, the time constant of the pulse in buffer A would have been closest to:',
        options: ['3.2 ms', '4.0 ms', '20 ms', '125 ms'],
        correctAnswer: 0,
        explanation: String.raw`In series the equivalent capacitance is $(200)(800)/(200 + 800) = 160\ \mu\text{F}$, smaller than the smaller capacitor, instead of the $1000\ \mu\text{F}$ of the parallel bank. With the same sample resistance, $\tau = RC$ scales with $C$. Figure 2 gives $\tau = 20$ ms for the parallel bank in buffer A, so the series pair would give $(160/1000)(20\ \text{ms}) = 3.2\ \text{ms}$.`,
        optionExplanations: [
          String.raw`Correct. $C_{series} = 160\ \mu\text{F}$, which is 0.16 of the parallel value, so $\tau = 0.16 \times 20\ \text{ms} = 3.2\ \text{ms}$.`,
          'This uses 200 μF, the smaller capacitor alone. A series pair has a capacitance below that of its smaller member: 160 μF.',
          'This leaves the capacitance at 1000 μF, as if the capacitances added in series as well. That sum is the parallel rule.',
          String.raw`This scales the time constant inversely with capacitance, $20\ \text{ms} \times (1000/160)$. With $R$ fixed, $\tau = RC$ is directly proportional to $C$.`,
        ],
      },
      {
        kind: 'passage',
        module: 3,
        sirs: 2,
        skill: 'Uniform field (E = V/d) and induced membrane voltage',
        question: 'What was the largest transmembrane voltage induced in the cells at the start of each pulse?',
        options: ['0.020 V', '1.4 V', '2.0 V', '4.0 V'],
        correctAnswer: 2,
        explanation: String.raw`At the start of the pulse the full 270 V is across the 0.20 cm gap, and the field between the parallel electrodes is uniform: $E = V_0/d = 270\ \text{V}/(2.0 \times 10^{-3}\ \text{m}) = 1.35 \times 10^{5}\ \text{V/m}$. Then $\Delta V_m = 1.5\,Ea = (1.5)(1.35 \times 10^{5}\ \text{V/m})(1.0 \times 10^{-5}\ \text{m}) \approx 2.0\ \text{V}$, which is above the threshold of about 1 V.`,
        optionExplanations: [
          String.raw`This leaves the gap as 0.20 (in centimeters) when computing the field. The gap is $2.0 \times 10^{-3}$ m, which makes the field 100 times larger.`,
          String.raw`This is $Ea$ alone, 1.35 V. The relation in the passage includes a factor of 1.5.`,
          String.raw`Correct. $E = 270/(2.0 \times 10^{-3}) = 1.35 \times 10^{5}\ \text{V/m}$, and $(1.5)(1.35 \times 10^{5})(1.0 \times 10^{-5}) \approx 2.0\ \text{V}$.`,
          'This uses the diameter of the cell, 20 μm, in place of its radius, 10 μm, which doubles the result.',
        ],
      },
      {
        kind: 'pseudo-discrete',
        module: 3,
        sirs: 1,
        skill: 'Membrane as an RC circuit: conducting paths in parallel',
        question: 'A pore that opens in a cell membrane is a conducting pathway through the lipid bilayer, in the same way as an open ion channel. Compared with a region of intact membrane, the same region with open pores has:',
        options: [
          'a higher resistance and a longer time constant, because the pores add resistance in series.',
          'the same resistance and time constant, because the bilayer between the pores still insulates.',
          'a lower resistance and a longer time constant, because the leak through the pores slows charging.',
          'a lower resistance and a shorter time constant, because the pores add paths in parallel.',
        ],
        correctAnswer: 3,
        explanation: String.raw`Each pore is one more conducting path across the membrane, in parallel with the paths already there, so the membrane resistance $R_m$ falls. The capacitance $C_m$ belongs to the bilayer and is essentially unchanged, so the time constant $\tau = R_mC_m$ becomes shorter.`,
        optionExplanations: [
          'This treats the pores as resistors in series. They cross the membrane side by side with the existing paths, so they are in parallel and lower its resistance.',
          'The bilayer between the pores does still insulate, but the resistance of the region is set by all of its parallel paths together, and the pores add new ones.',
          String.raw`The resistance does fall, but a leakier membrane responds faster, not slower: with the capacitance unchanged, $\tau = R_mC_m$ falls with $R_m$.`,
          String.raw`Correct. Pores add parallel paths, so $R_m$ falls, and with $C_m$ unchanged $\tau = R_mC_m$ is shorter.`,
        ],
      },
      {
        kind: 'passage',
        module: 2,
        sirs: 3,
        skill: 'What sets an RC time constant (experimental design)',
        question: 'To test whether the higher expression in buffer B resulted from the longer pulse rather than from a chemical effect of the buffer on the cells, which additional experiment would be most useful?',
        options: [
          'Pulsing cells in buffer A with the charging voltage raised to 540 V',
          'Pulsing cells in buffer A with the capacitance of the bank doubled',
          'Pulsing cells in buffer B with the capacitance of the bank doubled',
          'Pulsing cells in buffer A in a cuvette with a gap of 0.10 cm',
        ],
        correctAnswer: 1,
        explanation: String.raw`The test should give cells in buffer A the same pulse that cells in buffer B received: the same initial voltage and field, with $\tau = 40$ ms. Because $\tau = RC$, doubling the capacitance with buffer A doubles the time constant from 20 ms to 40 ms without changing $V_0$ or the chemistry. If expression then matches that in buffer B, pulse length is the cause.`,
        optionExplanations: [
          String.raw`The charging voltage does not affect $\tau = RC$. Raising it changes the field strength, a third variable, and leaves the pulse in buffer A at 20 ms.`,
          String.raw`Correct. Doubling $C$ with buffer A gives $\tau = 40$ ms at the same $V_0$, reproducing the length of the buffer B pulse without buffer B.`,
          'This lengthens the pulse in buffer B to 80 ms, so the buffer and the pulse length still change together and their effects cannot be separated.',
          'A narrower gap doubles the field at the same voltage and also halves the resistance of the suspension, shortening the pulse; two variables change and neither matches buffer B.',
        ],
      },
    ],
  },

  /* ══ Circuits Part 1, slot 2 ═════════════════════════════════════════════ */
  {
    id: 'pp-mcat-circ1-b',
    lessonKey: 'mcat-circ1',
    slot: 2,
    title: 'Strain-Gauge Plethysmography of Forearm Blood Flow',
    blocks: [
      {
        text: 'Blood flow to the forearm can be measured without entering a vessel by venous occlusion plethysmography. A cuff around the upper arm is inflated to a pressure that stops venous blood from leaving the forearm but does not impede the arterial blood that enters it, so that for several seconds the forearm swells at the rate of arterial inflow. The swelling is detected by a strain gauge: a fine, sealed silicone tube filled with a liquid metal, an alloy of gallium and indium, wrapped once around the forearm so that the length of the alloy column equals the circumference of the limb.',
      },
      {
        text: 'A source drives a constant current of 5.0 mA through the alloy column, which is joined to the source by long copper leads. A voltmeter, connected directly to the two ends of the column rather than to the terminals of the source, records the potential difference across the column. Before the gauge was used, it was mounted on a frame that fixed its length and was held at skin temperature, and the voltmeter reading was recorded at several lengths (Table 1).',
      },
      {
        figure: {
          label: 'Table 1',
          caption: 'Voltmeter reading at several lengths of the gauge, at a constant current of 5.0 mA.',
          table: ['| Length of gauge (cm) | Voltmeter reading (mV) |', '| :-: | :-: |', '| 25.0 | 10.0 |', '| 27.5 | 12.1 |', '| 30.0 | 14.4 |', '| 32.5 | 16.9 |'].join('\n'),
        },
      },
      {
        text: 'The gauge was then placed around the forearm of a volunteer, at a point where the circumference was 25.0 cm, and it was left in contact with the skin for several minutes before any recording was made. Over the few seconds of a recording the length of the forearm segment under the gauge does not change, so the volume of the segment is proportional to the square of its circumference. Blood flow is reported as the volume of blood that enters each 100 mL of tissue per minute.',
      },
      {
        text: 'The cuff was inflated with the volunteer at rest, and it was inflated again immediately after a period of rhythmic handgrip exercise. Figure 1 shows the increase in the voltmeter reading after each inflation. In both recordings the reading at the moment of inflation was 10.00 mV.',
      },
      {
        figure: {
          label: 'Figure 1',
          caption: 'Increase in the voltmeter reading after inflation of the cuff, at rest and after exercise.',
          chart: {
            title: 'Figure 1. Increase in the voltmeter reading after inflation of the cuff',
            kind: 'line',
            xLabel: 'Time after inflation',
            xUnit: 's',
            yLabel: 'Increase in voltmeter reading',
            yUnit: 'μV',
            xValues: [0, 2, 4, 6, 8, 10],
            yValues: [0, 10, 20, 30, 40, 50],
            seriesLabel: 'At rest',
            comparisonSeries: [{ label: 'After exercise', yValues: [0, 50, 100, 150, 200, 250] }],
            hidePointLabels: true,
          },
        },
      },
    ],
    questions: [
      {
        kind: 'passage',
        module: 3,
        sirs: 4,
        skill: 'Resistance from a measured voltage and current (data, not proportional scaling)',
        question: 'What was the resistance of the alloy column when the gauge was held at a length of 30.0 cm?',
        options: [String.raw`$0.35\ \Omega$`, String.raw`$2.40\ \Omega$`, String.raw`$2.88\ \Omega$`, String.raw`$72\ \Omega$`],
        correctAnswer: 2,
        explanation: String.raw`Table 1 gives 14.4 mV across the column at 30.0 cm while it carries 5.0 mA, so $R = V/I = (14.4 \times 10^{-3}\ \text{V})/(5.0 \times 10^{-3}\ \text{A}) = 2.88\ \Omega$. The resistance has risen by more than the 20% increase in length (from $2.00\ \Omega$ at 25.0 cm), because the column also becomes narrower as it is stretched.`,
        optionExplanations: [
          String.raw`This is $I/V = 5.0/14.4$, the conductance of the column in siemens. Resistance is the voltage divided by the current.`,
          String.raw`This scales the $2.00\ \Omega$ found at 25.0 cm in proportion to the length (a factor of 1.2). Table 1 shows that the reading, and so the resistance, rises by a factor of 1.44.`,
          String.raw`Correct. $R = V/I = 14.4\ \text{mV}/5.0\ \text{mA} = 2.88\ \Omega$.`,
          String.raw`This multiplies 14.4 by 5.0. Ohm's law gives the resistance as $V/I$, not as the product of the two readings.`,
        ],
      },
      {
        kind: 'passage',
        module: 3,
        sirs: 4,
        skill: 'Resistance of a stretched conductor (R ∝ L²) applied to a recording',
        question: 'Based on Table 1 and Figure 1, the exercise increased the blood flow to the forearm by approximately:',
        options: ['3.0 mL per 100 mL per minute', '6.0 mL per 100 mL per minute', '12 mL per 100 mL per minute', '24 mL per 100 mL per minute'],
        correctAnswer: 2,
        explanation: String.raw`In Table 1 the reading at constant current, and therefore the resistance, is proportional to the square of the length ($27.5/25.0 = 1.10$ and $12.1/10.0 = 1.21$). The volume of the forearm segment is proportional to the square of its circumference, which is the length of the gauge, so the reading is proportional to the volume. At rest the reading rose by 50 μV on 10.00 mV, or 0.50%, in 10 s: 3.0% per minute, or 3.0 mL per 100 mL per minute. After exercise it rose by 250 μV, or 2.5%, in 10 s: 15 mL per 100 mL per minute. The increase is 12 mL per 100 mL per minute.`,
        optionExplanations: [
          'This is the flow at rest (0.50% in 10 s, or 3.0% per minute), not the amount by which the exercise increased the flow.',
          'This halves both flows: it converts the rise in resistance to a rise in length, which is half as large, and then takes the volume to rise by the same fraction as the length.',
          'Correct. Resistance and volume both vary as the square of the length of the gauge, so 0.50% and 2.5% in 10 s give 3.0 and 15 mL per 100 mL per minute: an increase of 12.',
          'This doubles both flows: it takes the resistance to be proportional to the length, so that the circumference rises by 0.50% and 2.5%, and then squares the circumference for the volume.',
        ],
      },
      {
        kind: 'pseudo-discrete',
        module: 3,
        sirs: 1,
        skill: 'Resistance and cross-sectional area (diameter squared)',
        question: 'A second gauge is filled with the same alloy and has the same length as the first, but the bore of its tubing has twice the diameter. Compared with the resistance of the first gauge, the resistance of the second gauge is:',
        options: ['one-sixteenth as large.', 'one-fourth as large.', 'one-half as large.', 'twice as large.'],
        correctAnswer: 1,
        explanation: String.raw`For a conductor, $R = \rho L/A$. The resistivity and the length are the same for the two gauges, and the cross-sectional area is proportional to the square of the diameter, so doubling the diameter multiplies the area by 4 and divides the resistance by 4.`,
        optionExplanations: [
          'This uses the fourth power of the diameter, which applies to the resistance to fluid flow in a tube (Poiseuille flow). Electrical resistance varies inversely with the area, the square of the diameter.',
          String.raw`Correct. Twice the diameter gives 4 times the area, and $R = \rho L/A$ falls to one-fourth.`,
          'This scales the resistance inversely with the diameter. The resistance follows the cross-sectional area, which is proportional to the square of the diameter.',
          'This inverts the relation. A wider column offers more area for the current, so its resistance is lower, not higher.',
        ],
      },
      {
        kind: 'passage',
        module: 2,
        sirs: 2,
        skill: 'Energy from charge and potential difference (W = qΔV)',
        question: 'With the gauge on the frame at a length of 25.0 cm, how much electrical energy was converted to heat in the alloy column during 5.0 min?',
        options: [String.raw`$2.5 \times 10^{-4}\ \text{J}$`, String.raw`$1.5 \times 10^{-2}\ \text{J}$`, String.raw`$1.5\ \text{J}$`, String.raw`$15\ \text{J}$`],
        correctAnswer: 1,
        explanation: String.raw`The charge that passed through the column was $\Delta Q = I\,\Delta t = (5.0 \times 10^{-3}\ \text{A})(300\ \text{s}) = 1.5\ \text{C}$. Each coulomb lost an energy equal to the potential difference across the column, 10.0 mV (Table 1), so the energy converted was $W = \Delta Q\,\Delta V = (1.5\ \text{C})(1.0 \times 10^{-2}\ \text{V}) = 1.5 \times 10^{-2}\ \text{J}$.`,
        optionExplanations: [
          String.raw`This multiplies the power, $IV = 5.0 \times 10^{-5}\ \text{W}$, by 5.0 without converting the minutes to 300 s.`,
          String.raw`Correct. $\Delta Q = (5.0\ \text{mA})(300\ \text{s}) = 1.5\ \text{C}$, and $W = \Delta Q\,\Delta V = (1.5\ \text{C})(0.010\ \text{V}) = 1.5 \times 10^{-2}\ \text{J}$.`,
          'This is the charge that passed, 1.5 C, reported as an energy. The charge must be multiplied by the potential difference it fell through.',
          'This uses 10.0 as the potential difference in volts. The reading is in millivolts, so the result is too large by a factor of 1000.',
        ],
      },
      {
        kind: 'passage',
        module: 4,
        sirs: 3,
        skill: 'Series elements share a current and add their voltages',
        question: 'The voltmeter was connected to the ends of the alloy column rather than to the terminals of the source most likely because, with the voltmeter at the source, the copper leads would be:',
        options: [
          'in parallel with the column and would carry part of the 5.0 mA around it.',
          'in parallel with the column and would lower the resistance that is measured.',
          'in series with the column and would reduce the current that the source drives.',
          'in series with the column and would add the voltage drop across them to the reading.',
        ],
        correctAnswer: 3,
        explanation: 'The leads carry the current from the source to the column and back, so they are in series with it and carry the same 5.0 mA. Between the terminals of the source, the voltmeter would read the sum of the voltages across the column and the two leads. The voltage across the leads does not change when the gauge is stretched, so a given swelling would produce a smaller fractional change in the reading. Connected at the ends of the column, the voltmeter reads the voltage across the column alone.',
        optionExplanations: [
          'The leads do not join the two ends of the column to each other; each joins one end of the column to the source. All of the current passes through the leads and the column in turn.',
          'A lower measured resistance would follow from a path in parallel with the column, but the leads provide no second path between its ends; they are in series with it.',
          'The leads are in series with the column, but the source holds the current constant at 5.0 mA whatever resistance it drives, so the leads do not reduce the current.',
          'Correct. Series elements carry the same current and their voltages add, so a voltmeter at the source would read the column and the leads together.',
        ],
      },
      {
        kind: 'passage',
        module: 1,
        sirs: 2,
        skill: 'Temperature dependence of conduction in a metal',
        question: 'If a recording had been started while the gauge was still warming toward skin temperature, at a time when the volume of the forearm was constant, the instrument would most likely have indicated:',
        options: [
          'a swelling forearm, because the ions of a warmer metal scatter its electrons more often.',
          'a swelling forearm, because the source supplies a larger current to a warmer metal.',
          'a shrinking forearm, because the charge carriers of a warmer metal drift more freely.',
          'a shrinking forearm, because a warmer metal contains more ions to carry the current.',
        ],
        correctAnswer: 0,
        explanation: 'The alloy is a metal, so its current is carried by electrons that move among positive ions. As the metal warms, the ions vibrate more strongly and scatter the electrons more often, and the resistance rises. At a constant 5.0 mA the voltmeter reading rises with the resistance, and the instrument interprets a rising reading as a lengthening gauge, that is, as a swelling forearm.',
        optionExplanations: [
          'Correct. Warming a metal raises its resistance, so the reading at constant current rises, just as it does when the gauge is stretched.',
          'A larger current would raise the reading, but the source holds the current at 5.0 mA; it is the resistance of the column that changes with temperature.',
          'This describes an electrolyte, in which warm ions move more easily and the resistance falls. In a metal, warming increases scattering and the resistance rises.',
          'The current in the alloy is carried by electrons, not by ions, and warming does not add carriers; this is the behavior of a solution, not of a metal.',
        ],
      },
    ],
  },

  /* ══ Circuits Part 2, slot 2 ═════════════════════════════════════════════ */
  {
    id: 'pp-mcat-circ2-b',
    lessonKey: 'mcat-circ2',
    slot: 2,
    title: 'Leakage Current and the Grounding of Bedside Equipment',
    blocks: [
      {
        text: String.raw`The metal chassis of a line-powered medical device is insulated from the conductors that carry its supply current, but no insulation is perfect, and a small leakage current reaches the chassis. The leakage path can be modeled as a single large resistance $R_L$ between the supply conductor, which is treated here as a constant 120 V source, and the chassis (Figure 1). The chassis is joined to ground by the ground wire of the power cord, which has a resistance $R_G$ of 0.20 Ω. A patient who is connected to the chassis through a saline-filled catheter, and who also touches a grounded object such as a bed rail, provides a second path from the chassis to ground. The resistance $R_P$ of this path can be as low as 1.0 kΩ, and because the catheter ends near the heart, currents far too small to be felt at the skin can disturb the cardiac rhythm.`,
      },
      {
        figure: {
          label: 'Figure 1',
          caption: 'Model of the leakage path of a device, with the two paths from its chassis to ground.',
          svg: leakageSvg,
          alt: 'A circuit diagram. The positive terminal of a 120 V supply is connected through a leakage resistance R L to the metal chassis of a device. Two resistors lead from the chassis to ground, side by side: the ground wire, R G, 0.20 ohms, and the path through the patient, R P, 1.0 kilohm. The negative terminal of the supply is connected to ground.',
        },
      },
      {
        text: String.raw`Researchers surveyed three devices in use at one bedside. The leakage current of each device was measured by disconnecting its ground wire, joining its chassis to ground through a 1.0 kΩ resistor, and reading the voltage across that resistor with a voltmeter of very high resistance. The researchers assumed that, because $R_L$ is very large, the leakage current of a device does not depend on the resistance of the path from its chassis to ground. The results are shown in Table 1 with the rated power of each device, the power that it draws from the 120 V supply in normal operation.`,
      },
      {
        figure: {
          label: 'Table 1',
          caption: 'Rated power and measured leakage current of three bedside devices.',
          table: ['| Device | Rated power at 120 V (W) | Leakage current (μA) |', '| :-- | :-: | :-: |', '| Patient monitor | 120 | 20 |', '| Ventilator | 360 | 30 |', '| Fluid warmer | 480 | 50 |'].join('\n'),
        },
      },
      {
        text: 'At the bedside, all three devices were plugged into one multiple-outlet strip. In such a strip the supply conductors of the outlets are connected in parallel, and the ground contacts of all of the outlets are joined to a single ground conductor in the cord of the strip. The researchers examined the consequences of a break in that conductor between the strip and the wall plug, a fault that does not affect the operation of the devices and can therefore go unnoticed.',
      },
    ],
    questions: [
      {
        kind: 'passage',
        module: 1,
        sirs: 4,
        skill: 'Junction rule: currents that share one path add',
        question: 'The ground conductor in the cord of the strip breaks between the strip and the wall plug while all three devices are operating, and the patient described in the passage is connected to the chassis of the monitor. The current through the patient is closest to:',
        options: ['20 μA', '50 μA', '100 μA', '120 mA'],
        correctAnswer: 2,
        explanation: 'The ground contacts of the strip join the three ground wires, so the three chassis form one node. With that conductor broken between the strip and the wall plug, the chassis remain joined to one another but not to ground, and the only path from that node to ground is through the patient. Charge cannot accumulate at a node, so the current that leaves through the patient equals the sum of the leakage currents that arrive: 20 + 30 + 50 = 100 μA. The 1.0 kΩ of the patient is negligible beside the leakage resistances, so each leakage current keeps its measured value.',
        optionExplanations: [
          'This is the leakage current of the monitor alone. The chassis of all three devices are joined through the ground contacts of the strip, so all three leakage currents reach the patient.',
          'This is the largest single leakage current, that of the fluid warmer. Currents that arrive at the same node add; the largest does not replace the others.',
          'Correct. The three chassis are one node whose only remaining path to ground is the patient, so the current is 20 + 30 + 50 = 100 μA.',
          String.raw`This is $120\ \text{V}/1.0\ \text{k}\Omega$, which places the whole supply voltage across the patient. Almost all of the 120 V is dropped across the leakage resistances, which are in series with the patient.`,
        ],
      },
      {
        kind: 'passage',
        module: 2,
        sirs: 2,
        skill: 'Current divider between very unequal parallel paths',
        question: 'The fluid warmer is plugged directly into a wall outlet, with its ground wire intact, and the patient described in the passage is connected to its chassis. Approximately what current passes through the patient?',
        options: [String.raw`$1.0 \times 10^{-8}\ \text{A}$`, String.raw`$1.0 \times 10^{-5}\ \text{A}$`, String.raw`$2.5 \times 10^{-5}\ \text{A}$`, String.raw`$5.0 \times 10^{-5}\ \text{A}$`],
        correctAnswer: 0,
        explanation: String.raw`The ground wire and the patient are two paths in parallel between the chassis and ground, and the 50 μA leakage current of the fluid warmer divides between them inversely with their resistances. The share in the patient is $I_P = I\,R_G/(R_G + R_P) \approx (50\ \mu\text{A})(0.20/1000) = (5.0 \times 10^{-5})(2.0 \times 10^{-4})\ \text{A} = 1.0 \times 10^{-8}\ \text{A}$. Nearly all of the current takes the ground wire.`,
        optionExplanations: [
          String.raw`Correct. The patient carries the fraction $R_G/(R_G + R_P) \approx 0.20/1000 = 2.0 \times 10^{-4}$ of the 50 μA, which is $1.0 \times 10^{-8}\ \text{A}$.`,
          String.raw`This takes the ratio of the resistances as 0.20 instead of $2.0 \times 10^{-4}$, as if $R_P$ were 1.0 Ω; the kilohms must be converted, giving $0.20\ \Omega/1000\ \Omega$.`,
          'This divides the 50 μA equally between the two paths. Parallel paths share current equally only when their resistances are equal.',
          String.raw`This sends the whole leakage current through the patient, which is the result of putting the resistance of the patient, rather than that of the ground wire, in the numerator of the current divider.`,
        ],
      },
      {
        kind: 'passage',
        module: 1,
        sirs: 2,
        skill: 'Loop rule with no current: the source voltage appears across the gap',
        question: String.raw`The ground wire of the monitor is disconnected, and nothing else touches its chassis. A voltmeter whose resistance is far larger than $R_L$ is then connected between the chassis and ground. The voltmeter reads approximately:`,
        options: ['0 V', '20 mV', '60 V', '120 V'],
        correctAnswer: 3,
        explanation: String.raw`With the ground wire removed, the only path from the chassis to ground is the voltmeter, whose resistance is far larger than $R_L$, so essentially no current flows. With no current there is no potential drop across $R_L$. The changes in potential around the loop must add to zero, so the whole 120 V of the supply appears between the chassis and ground.`,
        optionExplanations: [
          String.raw`No current does not mean no voltage. With no drop across $R_L$, the chassis is at the potential of the supply conductor, and the full 120 V appears across the gap to ground.`,
          'This is the reading across the 1.0 kΩ resistor used to measure the leakage current of the monitor (20 μA through 1.0 kΩ). Here no such low-resistance path to ground is present.',
          String.raw`This divides the supply voltage equally between $R_L$ and the voltmeter. Series elements share voltage in proportion to resistance, and the voltmeter has by far the larger resistance.`,
          String.raw`Correct. Essentially no current flows, so nothing is dropped across $R_L$, and the loop rule places the whole 120 V between the chassis and ground.`,
        ],
      },
      {
        kind: 'pseudo-discrete',
        module: 3,
        sirs: 2,
        skill: 'Rating to resistance, then current at a new voltage',
        question: 'The heating element of a fluid warmer rated at 480 W for a 120 V supply has a constant resistance. If the supply voltage falls to 90 V, what current does the element draw?',
        options: ['2.25 A', '3.0 A', '4.0 A', '5.3 A'],
        correctAnswer: 1,
        explanation: String.raw`The rating gives the resistance of the element: $R = V^2/P = (120\ \text{V})^2/480\ \text{W} = 30\ \Omega$. At 90 V the element draws $I = V/R = 90\ \text{V}/30\ \Omega = 3.0\ \text{A}$. Its power falls to $(90\ \text{V})(3.0\ \text{A}) = 270\ \text{W}$.`,
        optionExplanations: [
          String.raw`This scales the rated current of 4.0 A by $(90/120)^2$. The power varies with the square of the voltage; the current through a fixed resistance is directly proportional to the voltage.`,
          String.raw`Correct. $R = (120)^2/480 = 30\ \Omega$, and $I = 90\ \text{V}/30\ \Omega = 3.0\ \text{A}$.`,
          String.raw`This is the current at the rated voltage, $480\ \text{W}/120\ \text{V}$. With a fixed resistance, a lower voltage drives a smaller current.`,
          String.raw`This is $480\ \text{W}/90\ \text{V}$, which assumes that the element still dissipates 480 W. The resistance is what stays constant, so the power falls with the voltage.`,
        ],
      },
      {
        kind: 'passage',
        module: 4,
        sirs: 2,
        skill: 'Parallel loads on one supply: total current from rated powers',
        question: 'When all three devices operate at their rated power from the strip, what current does each supply conductor in the cord of the strip carry?',
        options: [String.raw`$1.0 \times 10^{-4}\ \text{A}$`, String.raw`$0.125\ \text{A}$`, String.raw`$4.0\ \text{A}$`, String.raw`$8.0\ \text{A}$`],
        correctAnswer: 3,
        explanation: String.raw`The outlets of the strip are in parallel, so each device has the full 120 V across it and draws $I = P/V$: 1.0 A for the monitor, 3.0 A for the ventilator and 4.0 A for the fluid warmer. The cord of the strip is in series with all of the branches and carries their sum, 8.0 A, which is also the total power divided by the voltage, $960\ \text{W}/120\ \text{V}$.`,
        optionExplanations: [
          'This is the sum of the three leakage currents, 100 μA. The leakage current reaches the chassis through the insulation; the supply current is set by the rated power.',
          String.raw`This is $V/P = 120/960$. The current drawn at a fixed voltage is the power divided by the voltage, not the reverse.`,
          'This is the current of the fluid warmer alone. The cord supplies all three parallel branches, and the branch currents add.',
          String.raw`Correct. $I = P_{total}/V = (120 + 360 + 480)\ \text{W}/120\ \text{V} = 8.0\ \text{A}$.`,
        ],
      },
      {
        kind: 'passage',
        module: 2,
        sirs: 3,
        skill: 'Testing an assumption: a current set by a much larger series resistance',
        question: 'To test their assumption about the leakage current, the researchers repeated the measurement on the monitor with a 2.0 kΩ resistor in place of the 1.0 kΩ resistor. Which voltmeter reading would support the assumption?',
        options: ['10 mV', '20 mV', '40 mV', '80 mV'],
        correctAnswer: 2,
        explanation: String.raw`With the 1.0 kΩ resistor, the 20 μA leakage current of the monitor produced a reading of $(20\ \mu\text{A})(1.0\ \text{k}\Omega) = 20\ \text{mV}$. If the leakage current does not depend on the resistance between the chassis and ground, the same 20 μA flows through the 2.0 kΩ resistor, and the reading doubles to $(20\ \mu\text{A})(2.0\ \text{k}\Omega) = 40\ \text{mV}$.`,
        optionExplanations: [
          'This halves the reading. A reading that fell as the resistance rose would mean that the current had fallen to one-fourth, which contradicts the assumption.',
          'An unchanged reading would mean that the current had halved, as it would if the chassis behaved as a fixed 20 mV source. The assumption is a fixed current, not a fixed voltage.',
          String.raw`Correct. A fixed 20 μA through twice the resistance gives twice the voltage: $(20\ \mu\text{A})(2.0\ \text{k}\Omega) = 40\ \text{mV}$.`,
          'This quadruples the reading, as if the voltage varied with the square of the resistance. At a fixed current the voltage is proportional to the resistance.',
        ],
      },
    ],
  },

  /* ══ Circuits Part 3, slot 2 ═════════════════════════════════════════════ */
  {
    id: 'pp-mcat-circ3-b',
    lessonKey: 'mcat-circ3',
    slot: 2,
    title: 'The Condenser Microphone of an Electronic Stethoscope',
    blocks: [
      {
        text: 'An electronic stethoscope converts the faint pressure variations of heart and lung sounds into an electrical signal with a condenser microphone. The capsule of the microphone is a parallel-plate capacitor with air between its plates: one plate is a thin, metal-coated diaphragm that moves in response to sound, and the other is a rigid backplate. A displacement of the diaphragm changes the separation of the plates, and the circuit of the stethoscope detects the electrical change that results.',
      },
      {
        text: 'The stethoscope that was studied is powered by a pack of two rechargeable nickel-metal hydride cells connected in series, and a converter circuit uses the pack to maintain the 40 V that is applied to the capsule. In Experiment 1, a voltmeter connected across the terminals of the pack read 2.40 V with the stethoscope switched off and 2.37 V with it switched on and drawing 0.20 A from the pack.',
      },
      {
        text: String.raw`In Experiment 2, the capsule was removed and its diaphragm was replaced by a rigid plate of the same area, whose distance $d$ from the backplate was set with a micrometer screw (Figure 1). In Experiment 2A, switch S remained closed, so that the capsule stayed connected to a 40 V source while $d$ was changed, and the charge on the plates was determined at each setting. In Experiment 2B, the capsule was charged to 40 V at $d = 20\ \mu\text{m}$ and S was opened; $d$ was then changed, and the potential difference between the plates was read with an electrometer, a voltmeter that draws no measurable charge from the plates. The results are shown in Table 1. The manufacturer specifies that the electric field between the plates of the capsule must not exceed $3.0 \times 10^{6}\ \text{V/m}$.`,
      },
      {
        figure: {
          label: 'Figure 1',
          caption: 'The capsule in cross-section, with the circuit used in Experiment 2, in which a rigid plate took the place of the diaphragm. S is shown open.',
          svg: capsuleSvg,
          alt: 'Left: a microphone capsule in cross-section. Sound arrives from the left at a thin diaphragm, which faces a thick backplate across an air gap of width d; insulating spacers hold the two plates apart. Right: the circuit. The diaphragm and the backplate are each wired to an electrometer, drawn as a voltmeter, which is connected across the plates. A 40 V source is connected across the plates through a switch S, which is shown open.',
        },
      },
      {
        figure: {
          label: 'Table 1',
          caption: 'Results of Experiment 2.',
          table: ['| $d$ (μm) | Experiment 2A: charge on each plate (nC) | Experiment 2B: potential difference (V) |', '| :-: | :-: | :-: |', '| 16 | 2.5 | 32 |', '| 20 | 2.0 | 40 |', '| 25 | 1.6 | 50 |'].join('\n'),
        },
      },
    ],
    questions: [
      {
        kind: 'passage',
        module: 1,
        sirs: 2,
        skill: 'Internal resistance from two readings; terminal voltage while charging',
        question: 'When the stethoscope is placed in its charging cradle, the cradle drives a current of 0.40 A backward through the pack. Based on Experiment 1, what is the potential difference across the terminals of the pack while it is being charged?',
        options: ['2.34 V', '2.40 V', '2.43 V', '2.46 V'],
        correctAnswer: 3,
        explanation: String.raw`With the stethoscope off, no current flows and the voltmeter reads the EMF of the pack, 2.40 V. With 0.20 A flowing, the terminal voltage is lower by $Ir$, so $r = (2.40 - 2.37)\ \text{V}/0.20\ \text{A} = 0.15\ \Omega$. During charging the current is forced backward through the pack, and the drop across the internal resistance adds to the EMF: $V = \varepsilon + Ir = 2.40 + (0.40)(0.15) = 2.46\ \text{V}$.`,
        optionExplanations: [
          String.raw`This is $\varepsilon - Ir = 2.40 - 0.06$, the sign for a pack that is delivering 0.40 A. While a pack is charged, the internal drop adds to the EMF.`,
          'This is the EMF alone. The charging current also passes through the internal resistance of the pack, and the terminal voltage includes that drop.',
          String.raw`This adds the 0.06 V internal drop to 2.37 V, the terminal voltage under load. The drop adds to the EMF, 2.40 V.`,
          String.raw`Correct. $r = 0.030\ \text{V}/0.20\ \text{A} = 0.15\ \Omega$, and $V = \varepsilon + Ir = 2.40 + 0.06 = 2.46\ \text{V}$.`,
        ],
      },
      {
        kind: 'pseudo-discrete',
        module: 2,
        sirs: 1,
        skill: 'EMF and free energy of a cell reaction (ΔG = −nFE)',
        question: String.raw`The discharge reaction of a nickel-metal hydride cell transfers 1 mol of electrons per mole of reaction, and the EMF of the cell is 1.2 V. What is $\Delta G$ for the discharge reaction? (Note: $F = 9.65 \times 10^{4}\ \text{C/mol}$)`,
        options: [String.raw`$-232\ \text{kJ/mol}$`, String.raw`$-116\ \text{kJ/mol}$`, String.raw`$+116\ \text{kJ/mol}$`, String.raw`$+232\ \text{kJ/mol}$`],
        correctAnswer: 1,
        explanation: String.raw`The EMF of a cell is set by the free energy change of its reaction: $\Delta G = -nFE = -(1)(9.65 \times 10^{4}\ \text{C/mol})(1.2\ \text{V}) \approx -1.16 \times 10^{5}\ \text{J/mol} = -116\ \text{kJ/mol}$. The sign is negative because the discharge reaction is spontaneous.`,
        optionExplanations: [
          'This uses 2.4 V, the EMF of the two-cell pack, or counts 2 mol of electrons. The reaction in one cell transfers 1 mol of electrons through 1.2 V.',
          String.raw`Correct. $\Delta G = -nFE = -(1)(9.65 \times 10^{4})(1.2) \approx -116\ \text{kJ/mol}$.`,
          String.raw`The size is right, but the sign is not: a cell that delivers a positive EMF runs a spontaneous reaction, for which $\Delta G$ is negative.`,
          'This has the sign of a reaction that must be driven, and it also uses the EMF of the two-cell pack instead of the 1.2 V of one cell.',
        ],
      },
      {
        kind: 'passage',
        module: 3,
        sirs: 4,
        skill: 'Capacitance and gap; field of an isolated capacitor (from data)',
        question: String.raw`Which of the following conclusions are supported by Table 1?

I. The capacitance of the capsule is inversely proportional to $d$.
II. In Experiment 2B, the electric field between the plates is the same at all three values of $d$.
III. In Experiment 2B, the charge on each plate increases as $d$ increases.`,
        options: ['I only', 'II only', 'I and II only', 'I, II and III'],
        correctAnswer: 2,
        explanation: String.raw`In Experiment 2A the voltage is fixed at 40 V, so the capacitance $C = Q/V$ is 62.5 pF, 50 pF and 40 pF at 16, 20 and 25 μm. The product $Cd$ is the same each time, so I is supported. In Experiment 2B the field is $E = V/d$: $32/16$, $40/20$ and $50/25$ all equal 2.0 V/μm, so II is supported. In Experiment 2B the capsule is isolated and its charge cannot change; the product $CV$ is $62.5 \times 32 = 50 \times 40 = 40 \times 50 = 2000\ \text{pC}$ at every setting, so III is not supported.`,
        optionExplanations: [
          String.raw`Statement I is supported, but so is II: in Experiment 2B, $V/d$ is 2.0 V/μm at all three settings.`,
          String.raw`Statement II is supported, but so is I: at a fixed 40 V the charge, and so the capacitance, falls in exact inverse proportion to $d$ ($2.5 \times 16 = 2.0 \times 20 = 1.6 \times 25$).`,
          String.raw`Correct. $Q/V$ at 40 V is inversely proportional to $d$, and $V/d$ in Experiment 2B is constant; the charge of the isolated capsule stays at 2.0 nC.`,
          'Statement III confuses the rising voltage with a rising charge. With S open, no charge can reach or leave the plates, so the charge stays at 2.0 nC while the voltage changes.',
        ],
      },
      {
        kind: 'passage',
        module: 4,
        sirs: 2,
        skill: 'Energy of an isolated capacitor as the plates are separated',
        question: String.raw`In Experiment 2B, how much work was done on the movable plate by the micrometer screw as $d$ was increased from 20 μm to 25 μm? (Assume that all of this work was stored in the capsule.)`,
        options: ['8.0 nJ', '10 nJ', '20 nJ', '50 nJ'],
        correctAnswer: 1,
        explanation: String.raw`The capsule was charged to 40 V at 20 μm, where Table 1 shows that it holds 2.0 nC, and it was then isolated, so the charge stayed at 2.0 nC. The stored energy $U = \frac{1}{2}QV$ rose from $\frac{1}{2}(2.0\ \text{nC})(40\ \text{V}) = 40\ \text{nJ}$ to $\frac{1}{2}(2.0\ \text{nC})(50\ \text{V}) = 50\ \text{nJ}$. The plates attract each other, so the screw had to do work to separate them, and that work is the 10 nJ gained.`,
        optionExplanations: [
          String.raw`This is the size of the energy change in Experiment 2A, where the voltage stays at 40 V and the charge falls from 2.0 nC to 1.6 nC. In Experiment 2B the charge is fixed and the voltage rises.`,
          String.raw`Correct. With $Q$ fixed at 2.0 nC, $U = \frac{1}{2}QV$ rises from 40 nJ to 50 nJ, so 10 nJ of work was done.`,
          String.raw`This is $Q\,\Delta V = (2.0\ \text{nC})(10\ \text{V})$, which omits the factor of one-half in the energy of a capacitor.`,
          'This is the energy stored at 25 μm, not the change in the stored energy. The capsule already held 40 nJ at 20 μm.',
        ],
      },
      {
        kind: 'passage',
        module: 3,
        sirs: 2,
        skill: 'Uniform field at fixed voltage (E = V/d) against a rated limit',
        question: String.raw`If $d$ were reduced steadily below 16 μm in Experiment 2A, the field between the plates would reach the limit specified by the manufacturer when $d$ reached approximately:`,
        options: ['0.80 μm', '1.3 μm', '11 μm', '13 μm'],
        correctAnswer: 3,
        explanation: String.raw`In Experiment 2A the source holds the plates at 40 V, so the field $E = V/d$ grows as the gap narrows. It reaches the specified limit when $d = V/E = 40\ \text{V}/(3.0 \times 10^{6}\ \text{V/m}) \approx 1.3 \times 10^{-5}\ \text{m} = 13\ \mu\text{m}$.`,
        optionExplanations: [
          'This uses 2.40 V, the EMF of the pack. The potential difference across the plates in Experiment 2A is the 40 V of the source.',
          String.raw`This slips a power of ten: $40/(3.0 \times 10^{6})\ \text{m}$ is $1.3 \times 10^{-5}$ m, which is 13 μm, not 1.3 μm.`,
          'This uses 32 V, the potential difference at 16 μm in Experiment 2B. In Experiment 2A the plates stay at 40 V.',
          String.raw`Correct. $d = V/E = 40/(3.0 \times 10^{6}) \approx 1.3 \times 10^{-5}\ \text{m} = 13\ \mu\text{m}$.`,
        ],
      },
      {
        kind: 'passage',
        module: 3,
        sirs: 3,
        skill: 'Isolated capacitor: checking that the charge stayed on the plates',
        question: String.raw`Which additional step in Experiment 2B would best show that the changes in the electrometer reading were caused by the changes in $d$ and not by charge leaking from the plates?`,
        options: [
          'Returning the plate to 20 μm and confirming that the reading returns to 40 V',
          'Closing switch S again and confirming that the reading returns to 40 V',
          'Repeating the experiment with the capsule charged to 20 V at the start',
          'Repeating the experiment with a voltmeter of lower resistance as the meter',
        ],
        correctAnswer: 0,
        explanation: 'If the charge on the plates is unchanged, the capsule returns to exactly its starting state when the gap is restored: the same charge on the same capacitance gives the same 40 V. Any charge that had leaked away would leave the reading at 20 μm below 40 V. The step tests the one quantity, the charge, that the interpretation of Experiment 2B assumes to be constant.',
        optionExplanations: [
          'Correct. The same charge at the same gap gives the same voltage, so a return to 40 V shows that no charge was lost while the gap was changed.',
          'With S closed the source sets the plates to 40 V whatever charge they held before, so this reading would be 40 V whether or not charge had leaked.',
          'Halving the starting voltage halves the charge and every reading, with or without a leak, so it cannot separate the two explanations.',
          'A meter of lower resistance would itself drain charge from the plates, adding to any leak instead of testing for one.',
        ],
      },
    ],
  },

  /* ══ Circuits Part 4, slot 2 ═════════════════════════════════════════════ */
  {
    id: 'pp-mcat-circ4-b',
    lessonKey: 'mcat-circ4',
    slot: 2,
    title: 'Membrane Capacitance During Mast Cell Degranulation',
    blocks: [
      {
        text: 'Mast cells store histamine in membrane-bounded secretory granules. When a mast cell is stimulated, the granules fuse with the plasma membrane and release their contents, and the membrane of each fused granule becomes part of the cell surface. Because a lipid bilayer has nearly the same thickness and composition everywhere, the capacitance of a membrane is proportional to its area, and the fusion of granules can be followed electrically. In these cells, the membrane of a single granule has a capacitance of about 0.020 pF.',
      },
      {
        text: String.raw`In a whole-cell recording (Figure 1), a saline-filled glass pipette is sealed against the cell and the patch of membrane under its tip is ruptured, which gives an amplifier electrical access to the cell interior through the access resistance $R_a$ of the pipette tip. The cell membrane is represented by its capacitance $C_m$ in parallel with the resistance $R_m$ of its ion channels. The amplifier acts as an ideal source whose voltage can be changed almost instantaneously. In mast cells $R_m$ is several hundred times larger than $R_a$, and under this condition the current that follows a step in the applied voltage decays from its peak to its steady value with the time constant $\tau = R_aC_m$.`,
      },
      {
        figure: {
          label: 'Figure 1',
          caption: 'Equivalent circuit of a whole-cell recording. The dashed box encloses the model of the cell membrane.',
          svg: wholeCellSvg,
          alt: 'A circuit diagram. An amplifier, drawn as a source, is connected through the access resistance R a of the pipette tip to the cell interior. From the cell interior, the membrane capacitance C m and the membrane resistance R m lead side by side, in parallel, to the bath, which is grounded and connected to the other terminal of the amplifier. A dashed box labeled cell membrane encloses C m and R m.',
        },
      },
      {
        text: 'Researchers held the interior of a mast cell at −60 mV relative to the bath and applied steps of +10 mV. For each step they recorded the peak current at the instant of the step, the time constant of the decay that followed, and the steady current that remained once the decay was complete, each measured as a change from the current that flowed before the step. The measurements were made before the cell was stimulated and again after stimulation had caused degranulation (Table 1).',
      },
      {
        figure: {
          label: 'Table 1',
          caption: 'Response of the current to a +10 mV step before stimulation and after degranulation.',
          table: ['| Condition | Peak current (nA) | Time constant (μs) | Steady current (pA) |', '| :-- | :-: | :-: | :-: |', '| Before stimulation | 1.0 | 60 | 2.0 |', '| After degranulation | 1.0 | 180 | 2.0 |'].join('\n'),
        },
      },
    ],
    questions: [
      {
        kind: 'passage',
        module: 2,
        sirs: 4,
        skill: 'RC step response: what the peak, the time constant and the steady current each report',
        question: 'Which conclusion about the effect of degranulation is supported by Table 1?',
        options: [
          'The membrane capacitance increased, and the membrane resistance did not change.',
          'The membrane capacitance increased, and the membrane resistance decreased.',
          'The access resistance increased, and the membrane capacitance did not change.',
          'The access resistance increased, and the membrane resistance decreased.',
        ],
        correctAnswer: 0,
        explanation: String.raw`The voltage across a capacitor cannot jump, so at the instant of the step the whole 10 mV appears across $R_a$ and the peak current is $\Delta V/R_a$. The peak is unchanged, so $R_a$ is unchanged, and the tripling of $\tau = R_aC_m$ must come from a tripling of $C_m$. Once the capacitance has finished charging it carries no current, and the steady current, $\Delta V/(R_a + R_m)$, flows through the membrane resistance. The steady current is unchanged, so $R_m$ is unchanged.`,
        optionExplanations: [
          String.raw`Correct. The same peak current means the same $R_a$, so the longer time constant shows a larger $C_m$; the same steady current means the same $R_m$.`,
          String.raw`The capacitance did increase, but a lower $R_m$ would pass a larger steady current for the same 10 mV step, and the steady current stayed at 2.0 pA.`,
          String.raw`A larger $R_a$ would lengthen the time constant, but it would also reduce the peak current, $\Delta V/R_a$, which stayed at 1.0 nA.`,
          String.raw`Neither change fits Table 1: a larger $R_a$ would lower the peak current, and a smaller $R_m$ would raise the steady current.`,
        ],
      },
      {
        kind: 'passage',
        module: 2,
        sirs: 2,
        skill: 'Charge delivered to a capacitance through a resistance (Q = CΔV, C = τ/R)',
        question: 'Before stimulation, approximately how much charge did a +10 mV step add to the membrane capacitance?',
        options: [String.raw`$1.2 \times 10^{-16}\ \text{C}$`, String.raw`$3.0 \times 10^{-14}\ \text{C}$`, String.raw`$6.0 \times 10^{-14}\ \text{C}$`, String.raw`$6.0 \times 10^{-13}\ \text{C}$`],
        correctAnswer: 2,
        explanation: String.raw`The peak current gives the access resistance: $R_a = \Delta V/I_{peak} = (1.0 \times 10^{-2}\ \text{V})/(1.0 \times 10^{-9}\ \text{A}) = 1.0 \times 10^{7}\ \Omega$. Then $C_m = \tau/R_a = (6.0 \times 10^{-5}\ \text{s})/(1.0 \times 10^{7}\ \Omega) = 6.0 \times 10^{-12}\ \text{F}$. Because $R_m$ is so much larger than $R_a$, essentially the whole step ends up across the membrane, and the added charge is $\Delta Q = C_m\,\Delta V = (6.0 \times 10^{-12}\ \text{F})(1.0 \times 10^{-2}\ \text{V}) = 6.0 \times 10^{-14}\ \text{C}$.`,
        optionExplanations: [
          String.raw`This multiplies the time constant by the steady current, $(60\ \mu\text{s})(2.0\ \text{pA})$. The steady current flows through $R_m$; the capacitance is found from the peak current and the time constant.`,
          String.raw`This includes a factor of one-half, which belongs to the energy $\frac{1}{2}C(\Delta V)^2$ and not to the charge $C\,\Delta V$.`,
          String.raw`Correct. $R_a = 10\ \text{mV}/1.0\ \text{nA} = 1.0 \times 10^{7}\ \Omega$, $C_m = \tau/R_a = 6.0\ \text{pF}$, and $\Delta Q = C_m\,\Delta V = 6.0 \times 10^{-14}\ \text{C}$.`,
          String.raw`This slips a power of ten, for example by taking 60 μs as $6.0 \times 10^{-4}$ s. The time constant is $6.0 \times 10^{-5}$ s.`,
        ],
      },
      {
        kind: 'passage',
        module: 1,
        sirs: 2,
        skill: 'Capacitances in parallel add (membrane area)',
        question: 'Approximately how many granules fused with the plasma membrane during degranulation?',
        options: ['300', '600', '900', '6000'],
        correctAnswer: 1,
        explanation: String.raw`The peak current gives $R_a = 10\ \text{mV}/1.0\ \text{nA} = 1.0 \times 10^{7}\ \Omega$, so $C_m = \tau/R_a$ was 6.0 pF before stimulation and 18 pF afterward. The membrane of a fused granule lies between the same two conducting solutions as the rest of the cell surface, so it is in parallel with the plasma membrane and its capacitance adds. The increase of 12 pF corresponds to $12\ \text{pF}/0.020\ \text{pF} = 600$ granules.`,
        optionExplanations: [
          'This divides the capacitance before stimulation, 6.0 pF, by the capacitance of one granule. The number of granules that fused follows from the increase in capacitance.',
          'Correct. The capacitance rose from 6.0 pF to 18 pF, and each fused granule added 0.020 pF in parallel: 12 pF/0.020 pF = 600.',
          'This divides the final capacitance, 18 pF, by the capacitance of one granule. The first 6.0 pF belonged to the plasma membrane before any granule fused.',
          'This takes the capacitance of one granule as 0.0020 pF, a slip of a power of ten. At 0.020 pF each, 12 pF corresponds to 600 granules.',
        ],
      },
      {
        kind: 'passage',
        module: 4,
        sirs: 2,
        skill: 'What is held constant: an isolated capacitance (Q fixed) that grows',
        question: 'Suppose that the same degranulation occurred in a cell that was not connected to an amplifier, starting from a membrane potential of −60 mV, that the granule membranes were uncharged before they fused, and that no charge crossed the membrane during fusion. Immediately afterward, the membrane potential and the energy stored in the membrane capacitance would be:',
        options: [
          '−60 mV and three times the initial energy.',
          '−60 mV and one-third of the initial energy.',
          '−20 mV and one-ninth of the initial energy.',
          '−20 mV and one-third of the initial energy.',
        ],
        correctAnswer: 3,
        explanation: String.raw`Table 1 shows that degranulation tripled the membrane capacitance (the time constant tripled while the peak current, and so $R_a$, did not change). With no amplifier and no charge crossing the membrane, the charge $Q$ is fixed, so $V = Q/C$ falls to one-third of its magnitude, from −60 mV to −20 mV. The energy $U = Q^2/2C$ also falls to one-third.`,
        optionExplanations: [
          String.raw`This is the result when an amplifier holds the potential at −60 mV: with $V$ fixed, $U = \frac{1}{2}CV^2$ triples. Here nothing supplies charge, so $Q$, not $V$, is fixed.`,
          String.raw`The energy is right, but the potential cannot stay at −60 mV: the same charge on three times the capacitance gives one-third of the voltage.`,
          String.raw`The potential is right, but this puts the new voltage into $\frac{1}{2}CV^2$ with the old capacitance. With both updated, $U = \frac{1}{2}(3C)(V/3)^2$ is one-third of the initial energy.`,
          String.raw`Correct. With $Q$ fixed and $C$ tripled, $V = Q/C$ falls to −20 mV and $U = Q^2/2C$ falls to one-third.`,
        ],
      },
      {
        kind: 'pseudo-discrete',
        module: 3,
        sirs: 1,
        skill: 'Where the charge of a membrane potential is stored',
        question: 'The interior of a resting cell is at a negative potential relative to the fluid around it. Which statement best describes the charge that is responsible for this potential?',
        options: [
          'Excess anions are spread through the cytoplasm, and excess cations through the outside fluid.',
          'Excess anions lie along the inner face of the membrane, and excess cations along its outer face.',
          'Excess anions lie along the outer face of the membrane, and excess cations along its inner face.',
          'Excess anions are held within the core of the bilayer, and excess cations along its two faces.',
        ],
        correctAnswer: 1,
        explanation: 'The membrane is a capacitor: an insulating bilayer between two conducting solutions. Its potential comes from a small separated charge that sits on the two faces of the bilayer, like the charge on the plates of a capacitor. A negative interior means a thin layer of excess negative charge on the inner face and of excess positive charge on the outer face. Away from the membrane, the cytoplasm and the outside fluid each contain equal amounts of positive and negative charge.',
        optionExplanations: [
          'The bulk solutions are electrically neutral. The separated charge is a very small number of ions, and it is confined to thin layers at the two faces of the membrane.',
          'Correct. The separated charge sits at the faces of the bilayer, as on the plates of a capacitor, with the negative layer on the inside.',
          'This arrangement would make the interior positive. A negative interior has its layer of excess negative charge on the inner face.',
          'The core of the bilayer is an insulator and holds no free ions; it is the gap of the capacitor, and the charge lies on either side of it.',
        ],
      },
      {
        kind: 'passage',
        module: 3,
        sirs: 3,
        skill: 'Control experiment for a capacitance change attributed to added membrane',
        question: 'Which additional experiment would best test whether the change shown in Table 1 was caused by the fusion of granules rather than by some other effect of the stimulus on the membrane?',
        options: [
          'Repeating the measurements on stimulated cells in which a toxin prevents granule fusion',
          'Repeating the measurements on stimulated cells with a pipette of larger access resistance',
          'Repeating the measurements on stimulated cells with voltage steps of +20 mV',
          'Repeating the measurements on unstimulated cells held at a potential of −80 mV',
        ],
        correctAnswer: 0,
        explanation: 'The claim is that the time constant lengthened because fused granules added membrane area, and with it capacitance. The direct test applies the same stimulus while removing only the proposed cause. If stimulated cells that cannot fuse their granules show no change in the time constant, fusion is responsible; if the time constant still lengthens, the stimulus acts on the membrane in some other way.',
        optionExplanations: [
          'Correct. The stimulus is kept and only fusion is removed, so a time constant that stays at 60 μs would show that fusion caused the change.',
          String.raw`A larger $R_a$ lengthens $\tau = R_aC_m$ before and after stimulation alike. It changes the scale of the measurement, not the cause of the change.`,
          'A larger step doubles the peak and steady currents but leaves the time constant, which does not depend on the size of the step, exactly as before.',
          'Cells that are never stimulated cannot show what the stimulus does, and the holding potential is not the variable in question.',
        ],
      },
    ],
  },
]
