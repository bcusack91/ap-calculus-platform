import type { PartPassage } from './types'
import { ARR, ARROW, BOX, CIRC, DIM, G, LINE, PATH, SVG_OPEN, T } from '../../deck-figures/mcat-cp-electrostatics'

/**
 * End-of-part practice passages for the Magnetism series.
 *
 * Slot 1 (first time through a part):
 *  - mcat-mg1: an electromagnetic blood-flow probe (clinical device).
 *  - mcat-mg2: a current balance in a solenoid (laboratory instrument).
 *  - mcat-mg3: induction and the magnetic sense of sharks (biological system).
 * Slot 2 (on a repeat of the part):
 *  - mcat-mg1: the secondary-electron filter of a scanning electron microscope.
 *  - mcat-mg2: a drone survey of a direct-current transmission line.
 *  - mcat-mg3: the eddy-current brake and speed sensor of a cycle ergometer.
 *
 * Figures are our own drawings. Colours: the magnetic field is blue
 * (fig-accent); velocity, current and force symbols are red (fig-accent-2);
 * apparatus is drawn in the text color; guides are grey (fig-muted).
 * Markers are defined inside the color group that uses them.
 */

/** Out-of-page symbol: a ring with a center dot. */
const DOT = (cx: number, cy: number, r = 8) =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="${cx}" cy="${cy}" r="${+(r * 0.32).toFixed(1)}" fill="currentColor"/>`

/** Into-page symbol: a ring with a cross. */
const CROSS = (cx: number, cy: number, r = 8) => {
  const k = +(r * 0.62).toFixed(1)
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="currentColor" stroke-width="2"/><path d="M${cx - k} ${cy - k} L${cx + k} ${cy + k} M${cx - k} ${cy + k} L${cx + k} ${cy - k}" fill="none" stroke="currentColor" stroke-width="2"/>`
}

/* ── mcat-mg1, Figure 1: cross-section of the flow probe ─────────────────── */
const flowProbeSvg = `${SVG_OPEN} viewBox="0 0 700 400">
<defs>${ARROW('arr-pp-mg1-k')}</defs>
<rect x="40" y="120" width="130" height="160" rx="6" fill="currentColor" fill-opacity="0.10" stroke="currentColor" stroke-width="2.5"/>
<rect x="470" y="120" width="130" height="160" rx="6" fill="currentColor" fill-opacity="0.10" stroke="currentColor" stroke-width="2.5"/>
${T(105, 196, 17, 'pole face', 'middle')}${T(105, 222, 24, 'N', 'middle', '700')}
${T(535, 196, 17, 'pole face', 'middle')}${T(535, 222, 24, 'S', 'middle', '700')}
${CIRC(320, 200, 80, 2.5, 0.1)}
<circle class="fig-bg" cx="320" cy="200" r="66" stroke="currentColor" stroke-width="2"/>
${G('accent', `<defs>${ARROW('arr-pp-mg1-b')}</defs>${[150, 200, 250].map((y) => `${ARR(178, y, 232, y, 'arr-pp-mg1-b')}${ARR(408, y, 462, y, 'arr-pp-mg1-b')}`).join('')}${T(205, 136, 20, 'B', 'middle', '700')}${T(435, 136, 20, 'B', 'middle', '700')}`)}
${G('accent-2', `${[[320, 200], [286, 172], [354, 172], [286, 228], [354, 228]].map(([x, y]) => DOT(x, y)).join('')}${DOT(52, 362)}${T(70, 368, 17, 'blood velocity v (out of the page)')}`)}
<rect x="308" y="108" width="24" height="12" fill="currentColor"/>
<rect x="308" y="280" width="24" height="12" fill="currentColor"/>
${T(296, 114, 20, 'X', 'end', '700')}${T(296, 298, 20, 'Y', 'end', '700')}
${PATH('M320 108 L320 50 L650 50 L650 178', 2)}
${PATH('M320 292 L320 345 L650 345 L650 222', 2)}
<circle class="fig-bg" cx="650" cy="200" r="22" stroke="currentColor" stroke-width="2.5"/>
${T(650, 207, 20, 'V', 'middle', '700')}
${ARR(250, 76, 276, 132, 'arr-pp-mg1-k', 1.5)}${T(180, 70, 16, 'artery wall')}
${T(320, 255, 14, 'blood', 'middle')}
</svg>`

/* ── mcat-mg2, Figure 1: top view of the current balance ─────────────────── */
const balanceSvg = `${SVG_OPEN} viewBox="0 0 700 380">
${G('muted', `<rect x="250" y="100" width="410" height="180" rx="4" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-width="2"/>${Array.from({ length: 20 }, (_, i) => 260 + i * 20.5).map((x) => `${LINE(+x.toFixed(1), 92, +x.toFixed(1), 108, 2)}${LINE(+x.toFixed(1), 272, +x.toFixed(1), 288, 2)}`).join('')}`)}
${T(455, 80, 17, 'solenoid (1,200 turns, current Iₛ)', 'middle')}
${G('accent', `<defs>${ARROW('arr-pp-mg2-b')}</defs>${[130, 250].map((y) => `${ARR(290, y, 370, y, 'arr-pp-mg2-b')}${ARR(540, y, 620, y, 'arr-pp-mg2-b')}`).join('')}${ARR(540, 190, 620, 190, 'arr-pp-mg2-b')}${T(636, 196, 20, 'B', 'start', '700')}`)}
${PATH('M150 160 L470 160 L470 220 L150 220', 4)}
${LINE(150, 130, 150, 250, 3, true)}
${T(150, 118, 16, 'pivot axis', 'middle')}
${T(30, 196, 16, 'to supply', 'start')}
${LINE(50, 160, 150, 160, 2)}${LINE(50, 220, 150, 220, 2)}
${T(482, 158, 20, 'P', 'start', '700')}${T(482, 236, 20, 'Q', 'start', '700')}
${G('accent-2', `<defs>${ARROW('arr-pp-mg2-i')}</defs>${ARR(170, 146, 230, 146, 'arr-pp-mg2-i', 2.5)}${ARR(230, 234, 170, 234, 'arr-pp-mg2-i', 2.5)}${ARR(484, 172, 484, 212, 'arr-pp-mg2-i', 2.5)}${T(200, 136, 17, 'I = 2.0 A', 'middle', '700')}${DOT(440, 190)}${T(426, 196, 17, 'F', 'end', '700')}`)}
${T(360, 196, 15, 'frame', 'middle')}
${T(40, 330, 16, 'Top view. Out of the page is vertically upward.')}
${G('accent-2', `${DOT(48, 354, 7)}${T(64, 360, 16, 'force on PQ (out of the page)')}`)}
${T(470, 330, 16, 'PQ = 5.0 cm', 'middle')}
</svg>`

/* ── mcat-mg3, Figure 1: hammerhead seen from above ──────────────────────── */
const sharkSvg = `${SVG_OPEN} viewBox="0 0 640 380">
${G('accent', `${[[80, 60], [330, 60], [450, 60], [570, 60], [570, 190], [80, 310], [330, 310], [450, 310], [570, 310]].map(([x, y]) => CROSS(x, y)).join('')}${CROSS(48, 356, 7)}${T(64, 362, 16, 'vertical component of B = 40 μT (into the page)')}`)}
<path d="M208 172 C270 160 370 174 460 186 L512 148 L498 190 L512 232 L460 194 C370 206 270 220 208 208 Z" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>
<path d="M268 166 L310 122 L298 169 Z" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>
<path d="M268 214 L310 258 L298 211 Z" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>
<rect x="180" y="95" width="30" height="190" rx="14" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-width="2.5"/>
<circle cx="195" cy="97" r="4" fill="currentColor"/><circle cx="195" cy="283" r="4" fill="currentColor"/>
${T(195, 84, 20, 'Q', 'middle', '700')}${T(195, 308, 20, 'P', 'middle', '700')}
${G('muted', `<path d="M134 95 L146 95 M140 95 L140 285 M134 285 L146 285" fill="none" stroke="currentColor" stroke-width="2"/>`)}
${T(128, 196, 17, '0.50 m', 'end')}
${G('accent-2', `<defs>${ARROW('arr-pp-mg3-v')}</defs>${ARR(425, 120, 335, 120, 'arr-pp-mg3-v')}${T(380, 108, 17, 'v = 0.80 m/s', 'middle', '700')}`)}
${T(390, 246, 15, 'Top view', 'middle')}
</svg>`

/* ── mcat-mg1 (slot 2), Figure 1: filter, lens and specimen of the SEM ───── */
const semFilterSvg = `${SVG_OPEN} viewBox="0 0 640 470">
${BOX(92, 135, 104, 70, 8, 2.5, 0.1)}${T(144, 176, 16, 'detector', 'middle')}
<rect x="236" y="110" width="12" height="120" fill="currentColor" fill-opacity="0.15" stroke="currentColor" stroke-width="2" stroke-dasharray="5 4"/>
<rect x="412" y="110" width="12" height="120" fill="currentColor" fill-opacity="0.35" stroke="currentColor" stroke-width="2"/>
${T(242, 98, 16, 'left plate (+)', 'middle')}${T(418, 98, 16, 'right plate (−)', 'middle')}
${T(444, 176, 16, 'filter')}
${G('accent', `${[[278, 135], [382, 135], [278, 170], [382, 170], [278, 205], [382, 205]].map(([x, y]) => DOT(x, y, 7)).join('')}${DOT(58, 440, 7)}${T(74, 446, 16, 'magnetic field of the filter (out of the page)')}`)}
${G('muted', `<rect x="236" y="288" width="66" height="54" rx="4" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-width="2"/><rect x="358" y="288" width="66" height="54" rx="4" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-width="2"/>`)}
${T(444, 320, 16, 'objective lens')}
<rect x="262" y="396" width="136" height="12" fill="currentColor" fill-opacity="0.45" stroke="currentColor" stroke-width="2"/>
${T(412, 407, 16, 'specimen')}
${G('accent-2', `<defs>${ARROW('arr-pp-mg1b-v')}</defs>${ARR(330, 28, 330, 392, 'arr-pp-mg1b-v')}${T(342, 46, 16, 'primary beam')}${ARR(312, 390, 312, 352, 'arr-pp-mg1b-v', 2.5)}${T(224, 378, 16, 'secondary electrons', 'end')}`)}
</svg>`

/* ── mcat-mg2 (slot 2), Figure 1: the two conductors seen end-on ─────────── */
const hvdcSvg = `${SVG_OPEN} viewBox="0 0 680 400">
${T(40, 44, 16, '← west')}${T(640, 44, 16, 'east →', 'end')}
${G('muted', `${LINE(50, 140, 630, 140, 2, true)}${DIM(250, 390, 186)}${LINE(40, 316, 640, 316, 2.5)}${Array.from({ length: 20 }, (_, i) => 55 + i * 30).map((x) => LINE(x, 316, x - 12, 330, 1.5)).join('')}`)}
${T(320, 210, 16, '10 m', 'middle')}
${T(56, 130, 15, 'survey line')}${T(56, 306, 15, 'ground')}
${T(250, 104, 16, 'west conductor', 'middle')}${T(390, 104, 16, 'east conductor', 'middle')}
${G('accent-2', `${CROSS(250, 140, 12)}${DOT(390, 140, 12)}${CROSS(52, 356, 7)}${T(68, 362, 15, 'current toward the north')}${DOT(300, 356, 7)}${T(316, 362, 15, 'current toward the south')}`)}
${G('accent', `<defs>${ARROW('arr-pp-mg2b-b')}</defs>${T(566, 196, 15, 'field of Earth', 'middle')}${ARR(536, 212, 536, 276, 'arr-pp-mg2b-b')}${T(536, 298, 15, '45 μT', 'middle')}${CROSS(600, 244, 9)}${T(600, 298, 15, '18 μT', 'middle')}`)}
${T(40, 388, 15, 'View looking north: into the page (cross) is north, out of the page (dot) is south.')}
</svg>`

/* ── mcat-mg3 (slot 2), Figure 1: the brake disk seen face-on ────────────── */
const ergometerSvg = `${SVG_OPEN} viewBox="0 0 660 430">
<defs>${ARROW('arr-pp-mg3b-k')}</defs>
${CIRC(250, 210, 150, 2.5, 0.07)}
<circle cx="250" cy="210" r="8" fill="currentColor"/>
${T(250, 240, 15, 'axle', 'middle')}${T(250, 120, 16, 'copper disk', 'middle')}
${PATH('M334 64.5 A168 168 0 0 1 402.3 139', 2.5, false, 'arr-pp-mg3b-k')}${T(394, 76, 16, 'rotation')}
${G('accent', `<rect x="360" y="170" width="46" height="80" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="2" stroke-dasharray="6 4"/>${[[383, 190], [383, 230]].map(([x, y]) => DOT(x, y, 7)).join('')}${DOT(58, 398, 7)}${T(74, 404, 15, 'magnetic field B between the pole faces (out of the page)')}`)}
${LINE(368, 210, 400, 210, 4)}<circle cx="368" cy="210" r="4.5" fill="currentColor"/><circle cx="400" cy="210" r="4.5" fill="currentColor"/>
${T(352, 216, 18, 'P', 'end', '700')}${T(414, 204, 18, 'Q', 'start', '700')}
${G('accent-2', `<defs>${ARROW('arr-pp-mg3b-v')}</defs>${ARR(450, 186, 450, 238, 'arr-pp-mg3b-v')}${T(462, 218, 18, 'v', 'start', '700')}`)}
${T(428, 272, 15, 'PQ = w = 4.0 cm')}
<rect x="104" y="200" width="40" height="20" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-width="2"/>${LINE(124, 200, 124, 220, 2)}${T(114, 215, 14, 'N', 'middle', '700')}${T(134, 215, 14, 'S', 'middle', '700')}${T(152, 215, 15, 'magnet')}
${BOX(52, 186, 34, 48, 4, 2.5, 0.1)}${T(60, 174, 15, 'pickup coil', 'middle')}
</svg>`

export const MAGNETISM_PART_PASSAGES: PartPassage[] = [
  /* ════════════════════════ Part 1: fields and forces ════════════════════════ */
  {
    id: 'pp-mcat-mg1-a',
    lessonKey: 'mcat-mg1',
    slot: 1,
    title: 'An electromagnetic flow probe for arterial blood',
    blocks: [
      {
        text: 'Blood plasma is an electrolyte solution whose most abundant charge carriers are $\\text{Na}^+$ and $\\text{Cl}^-$ ions. These ions are carried along at the speed of the blood. An electromagnetic flow probe uses their motion to measure the mean speed of blood in a surgically exposed artery without opening the vessel. The probe is a C-shaped cuff that fits around the artery. An electromagnet in the cuff produces a nearly uniform magnetic field $B$ across the vessel, perpendicular to the flow. Two electrodes, X and Y, touch the outer wall at opposite ends of the diameter that is perpendicular to both the field and the flow (Figure 1).',
      },
      {
        figure: {
          label: 'Figure 1',
          caption: 'Cross-section of the flow probe around an artery. Blood flows out of the page.',
          svg: flowProbeSvg,
          alt: 'Cross-section of an artery between two magnet pole faces. The north pole face is on the left and the south pole face is on the right, and the magnetic field B points from left to right across the vessel. Blood velocity points out of the page. Electrode X touches the top of the artery wall and electrode Y touches the bottom; both are wired to a voltmeter.',
        },
      },
      {
        text: 'Ions moving with the blood are deflected by the field, and charge of opposite sign collects near the two electrodes. The separated charge sets up an electric field across the vessel. Within microseconds the electric force on an ion balances the magnetic force on it, and a steady potential difference $\\Delta V$ is established across the inner diameter $d$ of the vessel. A voltmeter connected to X and Y records $\\Delta V$.',
      },
      {
        text: 'The probe was calibrated by pumping saline at known mean speeds through a rigid tube clamped in the cuff, with the electromagnet set to produce a field of either 200 G or 100 G, where 1 G = $10^{-4}$ T (Figure 2).',
      },
      {
        figure: {
          label: 'Figure 2',
          caption: 'Potential difference between the electrodes as a function of mean saline speed in the calibration tube, at two field settings.',
          chart: {
            title: 'Calibration of the flow probe',
            kind: 'line',
            hidePointLabels: true,
            xLabel: 'Mean saline speed',
            xUnit: 'm/s',
            yLabel: 'Potential difference',
            yUnit: 'μV',
            xValues: [0.1, 0.2, 0.3, 0.4, 0.5],
            yValues: [10, 20, 30, 40, 50],
            seriesLabel: '200 G',
            comparisonSeries: [{ label: '100 G', yValues: [5, 10, 15, 20, 25] }],
          },
        },
      },
      {
        text: 'Metal electrodes in contact with an electrolyte develop contact potentials that drift slowly and can be larger than the flow signal. For this reason the current in the electromagnet is reversed 200 times per second, and the instrument reports half the difference between the voltages recorded for the two field directions. In a later measurement, the cuff was closed around an artery of inner diameter 4.0 mm and secured with a titanium clip. At the 200 G setting, the reported signal was 36 μV.',
      },
    ],
    questions: [
      {
        kind: 'passage',
        module: 2,
        sirs: 2,
        skill: 'Magnetic force on a moving charge (direction)',
        question: 'For the blood flow shown in Figure 1, the magnetic forces on a $\\text{Na}^+$ ion and on a $\\text{Cl}^-$ ion in the vessel are directed toward which electrodes?',
        options: [
          '$\\text{Na}^+$ toward X and $\\text{Cl}^-$ toward X',
          '$\\text{Na}^+$ toward X and $\\text{Cl}^-$ toward Y',
          '$\\text{Na}^+$ toward Y and $\\text{Cl}^-$ toward X',
          '$\\text{Na}^+$ toward Y and $\\text{Cl}^-$ toward Y',
        ],
        correctAnswer: 1,
        explanation: 'Both ions move out of the page with the blood, and $B$ points to the right. For a positive charge, fingers along $v$ (out of the page) curled toward $B$ (right) put the thumb toward the top of the page, so $\\text{Na}^+$ is pushed toward X. A negative charge with the same velocity feels the opposite force, so $\\text{Cl}^-$ is pushed toward Y.',
        optionExplanations: [
          'Both ions would go to the same electrode only if they moved in opposite directions, as carriers of opposite sign do in a current-carrying strip; here both move with the blood.',
          'Correct. The right-hand rule gives a force toward X on the positive ion, and the force on a negative ion with the same velocity is reversed, toward Y.',
          'This reverses both forces, the result of curling from the field toward the velocity or of using the left hand.',
          'This assigns the wrong direction to the positive ion and then forgets to flip the force for the negative ion.',
        ],
      },
      {
        kind: 'passage',
        module: 4,
        sirs: 4,
        skill: 'Crossed fields: balance of electric and magnetic forces (reading a graph)',
        question: 'Based on Figure 2, what is the inner diameter of the calibration tube?',
        options: ['0.50 mm', '2.5 mm', '5.0 mm', '10 mm'],
        correctAnswer: 2,
        explanation: 'At balance $qE = qvB$, so $E = vB$ and $\\Delta V = Ed = vBd$. On the 200 G line, $\\Delta V = 50\\ \\mu\\text{V}$ at $v = 0.50$ m/s, and 200 G is $0.020$ T. Then $d = \\dfrac{\\Delta V}{vB} = \\dfrac{50 \\times 10^{-6}}{(0.50)(0.020)} = 5.0 \\times 10^{-3}$ m, or 5.0 mm.',
        optionExplanations: [
          'This comes from converting 200 G to 0.20 T, a factor of ten too large, which makes the diameter ten times too small.',
          'This pairs the voltages of the 100 G line with the 200 G field strength, which halves the result.',
          'Correct. With $\\Delta V = vBd$, the 200 G line gives $d = (50 \\times 10^{-6})/(0.50 \\times 0.020)$ m, which is 5.0 mm.',
          'This pairs the voltages of the 200 G line with the 100 G field strength, which doubles the result.',
        ],
      },
      {
        kind: 'passage',
        module: 4,
        sirs: 2,
        skill: 'Crossed fields: v = E/B with E = ΔV/d',
        question: 'What was the mean speed of the blood in the artery during the later measurement?',
        options: ['0.045 m/s', '0.29 m/s', '0.36 m/s', '0.45 m/s'],
        correctAnswer: 3,
        explanation: 'The electric field across the vessel is $E = \\Delta V/d = (36 \\times 10^{-6}\\ \\text{V})/(4.0 \\times 10^{-3}\\ \\text{m}) = 9.0 \\times 10^{-3}$ V/m. Force balance gives $v = E/B = (9.0 \\times 10^{-3})/(0.020) = 0.45$ m/s, with 200 G written as 0.020 T.',
        optionExplanations: [
          'This uses 0.20 T for 200 G; one gauss is $10^{-4}$ T, so the field is 0.020 T and the speed is ten times larger.',
          'This reads 0.36 m/s from Figure 2 and then scales by 4.0/5.0; a narrower vessel needs a higher speed for the same voltage, not a lower one.',
          'This reads the speed for 36 μV directly from Figure 2, which applies to the wider calibration tube and not to the 4.0 mm artery.',
          'Correct. $v = \\Delta V/(Bd) = (36 \\times 10^{-6})/(0.020 \\times 4.0 \\times 10^{-3})$, which is 0.45 m/s.',
        ],
      },
      {
        kind: 'passage',
        module: 2,
        sirs: 3,
        skill: 'Magnetic force reverses with the field (experimental design)',
        question: 'The instrument reports half the difference between the two readings. This removes a contact potential but keeps the flow signal because, when the field is reversed:',
        options: [
          'the flow voltage changes sign and the contact potential is unchanged.',
          'the flow voltage is unchanged and the contact potential changes sign.',
          'the flow voltage changes sign and the contact potential falls to zero.',
          'the flow voltage is unchanged and the contact potential falls to zero.',
        ],
        correctAnswer: 0,
        explanation: 'The magnetic force on a moving ion reverses when $B$ reverses, so the charge separation and the flow voltage change sign. A contact potential $V_c$ is set by the electrode and the electrolyte, not by the field. The two readings are $+vBd + V_c$ and $-vBd + V_c$; half their difference is $vBd$, and $V_c$ cancels.',
        optionExplanations: [
          'Correct. The readings are $+vBd + V_c$ and $-vBd + V_c$, so half the difference is the flow voltage alone.',
          'The magnetic force, and with it the flow voltage, reverses with the field; with these outcomes the subtraction would keep the contact potential and remove the flow signal.',
          'The flow voltage does change sign, but a contact potential does not depend on the field; if it vanished in one reading, half of it would remain after the subtraction.',
          'The force on each ion reverses with the field, so the flow voltage cannot stay the same; with these outcomes the result would be half the contact potential and no flow signal.',
        ],
      },
      {
        kind: 'passage',
        module: 3,
        sirs: 2,
        skill: 'Circular motion in a field: radius',
        question: 'If a $\\text{Na}^+$ ion moving at 0.50 m/s perpendicular to the field at the 200 G setting were free of collisions, it would follow a circular path of approximately what radius? ($\\text{Na}^+$: mass $3.8 \\times 10^{-26}$ kg, charge $1.6 \\times 10^{-19}$ C)',
        options: [
          '$5.9 \\times 10^{-10}$ m',
          '$5.9 \\times 10^{-7}$ m',
          '$5.9 \\times 10^{-6}$ m',
          '$1.2 \\times 10^{-5}$ m',
        ],
        correctAnswer: 2,
        explanation: 'The magnetic force supplies the centripetal force, $qvB = mv^2/r$, so $r = \\dfrac{mv}{qB}$. With $B = 200\\ \\text{G} = 0.020$ T, $r = \\dfrac{(3.8 \\times 10^{-26})(0.50)}{(1.6 \\times 10^{-19})(0.020)} = \\dfrac{1.9 \\times 10^{-26}}{3.2 \\times 10^{-21}} \\approx 5.9 \\times 10^{-6}$ m.',
        optionExplanations: [
          'This puts 200 into the formula as if the field were 200 T, without converting gauss to tesla.',
          'This converts 200 G to 0.20 T, a factor of ten too large, which makes the radius ten times too small.',
          'Correct. $r = mv/(qB)$ with $B = 0.020$ T gives about $5.9 \\times 10^{-6}$ m.',
          'This uses the 100 G setting (0.010 T) instead of the 200 G setting, which doubles the radius.',
        ],
      },
      {
        kind: 'pseudo-discrete',
        module: 1,
        sirs: 1,
        skill: 'Magnetic materials: paramagnetism',
        question: 'Titanium is paramagnetic. Which statement describes a titanium clip placed near the electromagnet of the probe?',
        options: [
          'It is weakly attracted to the magnet and keeps no magnetization once the field is switched off.',
          'It is strongly attracted to the magnet and can stay magnetized after the field is switched off.',
          'It is weakly repelled by the magnet and keeps no magnetization once the field is switched off.',
          'It is attracted to the north pole face and repelled by the south pole face of the magnet.',
        ],
        correctAnswer: 0,
        explanation: 'A paramagnetic material has unpaired electrons whose small magnetic moments line up partly with an applied field. The result is a weak attraction toward the magnet, and the alignment is lost as soon as the field is removed.',
        optionExplanations: [
          'Correct. Paramagnetic materials are weakly attracted to a magnet, and their alignment disappears when the field is removed.',
          'This describes a ferromagnetic material such as iron or steel, whose domains line up strongly and can stay aligned.',
          'This describes a material in which diamagnetism dominates, such as water or copper, which is weakly repelled.',
          'This describes a permanent magnet with poles of its own; an unmagnetized paramagnetic object is drawn weakly toward either pole.',
        ],
      },
    ],
  },

  /* ════════════════════════ Part 2: currents and fields ══════════════════════ */
  {
    id: 'pp-mcat-mg2-a',
    lessonKey: 'mcat-mg2',
    slot: 1,
    title: 'A current balance for measuring the field inside a solenoid',
    blocks: [
      {
        text: 'The magnetic field inside a current-carrying coil can be found directly from the force it exerts on a known current. In one laboratory instrument, a current balance, a rigid U-shaped copper frame is mounted on a pivot so that its closed end extends into an air-filled solenoid (Figure 1). The solenoid has 1,200 turns wound evenly over a length of 0.50 m and carries a current $I_s$. The two long arms of the frame lie parallel to the axis of the solenoid. The end segment PQ, 5.0 cm long, is perpendicular to the axis and sits near the center of the solenoid.',
      },
      {
        figure: {
          label: 'Figure 1',
          caption: 'Top view of the current balance. The frame pivots about the dashed axis; the pan for the balancing masses hangs from PQ.',
          svg: balanceSvg,
          alt: 'Top view of a U-shaped wire frame whose closed end, segment PQ, lies inside a solenoid. The magnetic field B inside the solenoid points to the right, along the solenoid axis. The frame current of 2.0 A flows to the right along the upper arm, from P to Q toward the bottom of the page along the end segment, and back to the left along the lower arm. The force on PQ points out of the page, which is vertically upward. The frame pivots about an axis outside the solenoid.',
        },
      },
      {
        text: 'With no current in the frame, the balance is levelled. A frame current of 2.0 A is then switched on in the direction shown in Figure 1. The magnetic force on PQ is vertically upward and tips the frame. Small masses are placed on a light pan that hangs from PQ until the frame is level again, so that the weight of the added mass equals the magnetic force on PQ. Table 1 lists the balancing mass for four values of the solenoid current (take $g = 10\\ \\text{m/s}^2$).',
      },
      {
        figure: {
          label: 'Table 1',
          caption: 'Balancing mass at a frame current of 2.0 A.',
          table: '| Solenoid current $I_s$ (A) | Balancing mass (mg) |\n|---|---|\n| 0.50 | 15 |\n| 1.0 | 30 |\n| 1.5 | 45 |\n| 2.0 | 60 |',
        },
      },
      {
        text: 'The experimenters noted that a long straight lead carrying the solenoid current passed 4.0 cm from PQ. They estimated that the field of this lead at PQ was less than 1% of the field of the solenoid and neglected it.',
      },
      {
        text: 'In a second configuration the solenoid was removed, and a long straight copper bar was fixed parallel to PQ, 1.0 cm directly below it. The bar and PQ were connected so that they carried equal currents in opposite directions, and the magnetic force on PQ was determined for several values of the current.',
      },
    ],
    questions: [
      {
        kind: 'passage',
        module: 1,
        sirs: 2,
        skill: 'Force on a current-carrying wire (solving for B)',
        question: 'Based on Table 1, what is the magnitude of the magnetic field at PQ when the solenoid current is 2.0 A?',
        options: ['0.060 mT', '0.60 mT', '6.0 mT', '60 mT'],
        correctAnswer: 2,
        explanation: 'The magnetic force equals the weight of the balancing mass: $F = mg = (60 \\times 10^{-6}\\ \\text{kg})(10\\ \\text{m/s}^2) = 6.0 \\times 10^{-4}$ N. PQ is perpendicular to the field, so $F = ILB$ and $B = \\dfrac{F}{IL} = \\dfrac{6.0 \\times 10^{-4}}{(2.0)(0.050)} = 6.0 \\times 10^{-3}$ T, or 6.0 mT.',
        optionExplanations: [
          'This leaves the length of PQ as 5.0 instead of 0.050 m, which makes the field one hundred times too small.',
          'This uses the mass in kilograms as the force, leaving out the factor $g$ = 10 m/s².',
          'Correct. $B = mg/(IL) = (6.0 \\times 10^{-4}\\ \\text{N})/(2.0\\ \\text{A} \\times 0.050\\ \\text{m})$, which is 6.0 mT.',
          'This converts 60 mg to $6.0 \\times 10^{-4}$ kg instead of $6.0 \\times 10^{-5}$ kg, a prefix slip of a factor of ten.',
        ],
      },
      {
        kind: 'passage',
        module: 1,
        sirs: 3,
        skill: 'Force on a wire: dependence on the angle between current and field',
        question: 'Why is it important to the method that the two long arms of the frame lie parallel to the axis of the solenoid?',
        options: [
          'The field of the solenoid then exerts equal upward forces on the two arms.',
          'The field of the solenoid then exerts no force on either of the two arms.',
          'The fields of the two arms then cancel each other at the position of PQ.',
          'The currents in the two arms then exert no magnetic force on each other.',
        ],
        correctAnswer: 1,
        explanation: 'The field inside the solenoid points along its axis. A current parallel or antiparallel to the field feels no force, because $F = ILB \\sin\\theta$ is zero at 0° and 180°. With the arms along the axis, the whole measured force comes from PQ, whose length is known.',
        optionExplanations: [
          'Currents along the field feel no force at all, so the arms contribute nothing; if they did, the length to use in $F = ILB$ would be unknown.',
          'Correct. $\\sin\\theta = 0$ for the arms, so only PQ, of known length and perpendicular to $B$, feels a force.',
          'Between two arms that carry opposite currents the fields point the same way and add; in any case the field of the frame itself is not what the balance measures.',
          'Antiparallel currents repel each other whatever their orientation in the solenoid, and that force lies in the plane of the frame, where it does not affect the balance.',
        ],
      },
      {
        kind: 'passage',
        module: 2,
        sirs: 2,
        skill: 'Field of a long straight wire (compared with a measured field)',
        question: 'At a solenoid current of 0.50 A, do the data support the estimate that the field of the lead at PQ is less than 1% of the field of the solenoid? ($\\mu_0 = 4\\pi \\times 10^{-7}\\ \\text{T·m/A}$)',
        options: [
          'Yes; the field of the lead is about 0.002% of the field of the solenoid.',
          'Yes; the field of the lead is about 0.2% of the field of the solenoid.',
          'No; the field of the lead is about 1.7% of the field of the solenoid.',
          'No; the field of the lead is about 4% of the field of the solenoid.',
        ],
        correctAnswer: 1,
        explanation: 'The lead carries 0.50 A at $r = 0.040$ m, so $B_{\\text{lead}} = \\dfrac{\\mu_0 I}{2\\pi r} = (2 \\times 10^{-7})\\dfrac{0.50}{0.040} = 2.5 \\times 10^{-6}$ T. From Table 1, $B_{\\text{solenoid}} = \\dfrac{mg}{IL} = \\dfrac{(15 \\times 10^{-6})(10)}{(2.0)(0.050)} = 1.5 \\times 10^{-3}$ T. The ratio is about $1.7 \\times 10^{-3}$, or roughly 0.2%, which is below 1%.',
        optionExplanations: [
          'This leaves the distance to the lead as 4.0 instead of 0.040 m, which makes the field of the lead one hundred times too small.',
          'Correct. $2.5 \\times 10^{-6}$ T from the lead against $1.5 \\times 10^{-3}$ T from the solenoid is a ratio of about 0.2%.',
          'This uses the balancing mass in kilograms as the force, leaving out $g$, so the field of the solenoid comes out ten times too small.',
          'This divides by $r^2$ for the lead, the dependence for the electric field of a point charge, instead of by $r$.',
        ],
      },
      {
        kind: 'passage',
        module: 3,
        sirs: 2,
        skill: 'Force between parallel currents (direction and scaling)',
        question: 'In the second configuration, what is the direction of the magnetic force on PQ, and what happens to its magnitude if both currents are doubled and the separation is increased to 2.0 cm?',
        options: [
          'Downward; the magnitude is unchanged.',
          'Downward; the magnitude doubles.',
          'Upward; the magnitude is unchanged.',
          'Upward; the magnitude doubles.',
        ],
        correctAnswer: 3,
        explanation: 'Parallel wires carrying currents in opposite directions repel, and the bar is below PQ, so PQ is pushed upward. The force per length is $\\dfrac{\\mu_0 I_1 I_2}{2\\pi d}$: doubling both currents multiplies it by 4 and doubling the separation halves it, a net factor of 2.',
        optionExplanations: [
          'This has opposite currents attracting, and it also uses a $1/d^2$ dependence on separation.',
          'The factor of 2 is right, but opposite currents repel, so the force on PQ points away from the bar.',
          'The direction is right, but the force falls as $1/d$, not $1/d^2$, so the factor is 4/2 and not 4/4.',
          'Correct. Opposite currents repel, and $F \\propto I_1 I_2/d$ gives a factor of $(2)(2)/2 = 2$.',
        ],
      },
      {
        kind: 'passage',
        module: 4,
        sirs: 4,
        skill: 'Solenoid field proportional to current (using tabulated data)',
        question: 'If the frame current were raised to 4.0 A and the solenoid current set to 1.2 A, what balancing mass would the trend in Table 1 predict?',
        options: ['18 mg', '36 mg', '72 mg', '144 mg'],
        correctAnswer: 2,
        explanation: 'Table 1 shows 30 mg per ampere of solenoid current at a frame current of 2.0 A, so the field is proportional to $I_s$ and 1.2 A would need 36 mg. The force $ILB$ is also proportional to the frame current, so doubling it to 4.0 A doubles the mass to 72 mg.',
        optionExplanations: [
          'This halves the mass when the frame current doubles, inverting the proportionality between force and current.',
          'This scales for the solenoid current only and ignores the doubling of the frame current.',
          'Correct. $(30\\ \\text{mg/A})(1.2\\ \\text{A}) = 36$ mg at 2.0 A, and twice that at 4.0 A.',
          'This multiplies by 4 for the doubled frame current, as if the force depended on the square of the current.',
        ],
      },
      {
        kind: 'pseudo-discrete',
        module: 4,
        sirs: 1,
        skill: 'Solenoid field: current and turns per meter',
        question: 'Which change to a long air-filled solenoid would most increase the magnetic field at its center, if the current is kept the same?',
        options: [
          'Winding the same number of turns over half the length',
          'Winding the same number of turns on a tube of twice the diameter',
          'Winding twice the number of turns over twice the length',
          'Reversing the direction of the current in every turn',
        ],
        correctAnswer: 0,
        explanation: 'The field inside a solenoid grows with its current and with the number of turns per meter. Putting the same turns on half the length doubles the turns per meter, so the field at the center doubles.',
        optionExplanations: [
          'Correct. The turns per meter double, which doubles the field for a given current.',
          'The field inside depends on the current and the turns per meter; the same turns over the same length give the same field.',
          'Twice the turns over twice the length is the same number of turns per meter, so the field is unchanged.',
          'Reversing the current reverses the direction of the field and swaps the north and south ends, but its magnitude stays the same.',
        ],
      },
    ],
  },

  /* ════════════════════════ Part 3: induction ════════════════════════════════ */
  {
    id: 'pp-mcat-mg3-a',
    lessonKey: 'mcat-mg3',
    slot: 1,
    title: 'Electromagnetic induction and the magnetic sense of sharks',
    blocks: [
      {
        text: 'Sharks detect weak electric fields with the ampullae of Lorenzini, jelly-filled canals that open at pores in the skin of the head. The receptors respond to potential differences of less than 1 μV between pores. One hypothesis for how sharks sense the magnetic field of Earth holds that swimming through the field produces an emf across the conducting tissue of the head, which the ampullae then detect. Figure 1 shows a hammerhead shark, whose head measures 0.50 m between its tips P and Q, swimming horizontally at 0.80 m/s toward the left of the page. At this location the field of Earth has a magnitude of 50 μT and a vertical component of 40 μT directed downward. Only the vertical component is perpendicular to both the velocity and the line PQ. The emf predicted in this way is an open-circuit value; in the sea, the conducting water around the head completes the circuit.',
      },
      {
        figure: {
          label: 'Figure 1',
          caption: 'A hammerhead shark seen from above, swimming through the vertical component of the field of Earth.',
          svg: sharkSvg,
          alt: 'Top view of a hammerhead shark swimming toward the left of the page at 0.80 m/s. Its wide head is perpendicular to the velocity and measures 0.50 m between tip Q, toward the top of the page, and tip P, toward the bottom of the page. The vertical component of the magnetic field, 40 microtesla, points into the page everywhere.',
        },
      },
      {
        text: 'To test whether sharks can also detect induction when they are not swimming, researchers held juvenile sharks at rest in a seawater tank. A pair of large horizontal coils above and below the tank produced a uniform vertical field throughout it. In Conditions 1, 2, 3 and 5 the field was initially 40 μT downward; the coil current then changed the field at a steady rate to a final value. In Condition 4 the field had been held at 120 μT downward for 10 minutes and stayed constant. A response was scored when the heart rate of a shark slowed during the ramp or, in Condition 4, during a 4.0 s observation period (Table 1).',
      },
      {
        figure: {
          label: 'Table 1',
          caption: 'Field conditions and the number of sharks that responded.',
          table: '| Condition | Final field (μT) | Ramp time (s) | Sharks responding (of 20) |\n|---|---|---|---|\n| 1 | 80, downward | 4.0 | 3 |\n| 2 | 80, downward | 1.0 | 17 |\n| 3 | 120, downward | 4.0 | 9 |\n| 4 | 120, downward | no ramp | 1 |\n| 5 | 40, upward | 1.0 | 19 |',
        },
      },
      {
        text: 'To monitor the stimulus, a flat pickup coil of 200 turns, each of area 0.050 m², lay on the floor of the tank with its plane horizontal. The coil was connected to a high-resistance amplifier, so that no current flowed in it, and the emf across its open ends was recorded in every condition.',
      },
    ],
    questions: [
      {
        kind: 'passage',
        module: 4,
        sirs: 2,
        skill: 'Motional emf (magnitude and polarity)',
        question: 'According to the hypothesis, what is the open-circuit emf between the tips of the head of the shark in Figure 1, and which tip is at the higher potential?',
        options: [
          '16 μV, with P at the higher potential',
          '16 μV, with Q at the higher potential',
          '20 μV, with P at the higher potential',
          '20 μV, with Q at the higher potential',
        ],
        correctAnswer: 0,
        explanation: 'Only the vertical component is perpendicular to both the velocity and PQ, so $\\varepsilon = BLv = (40 \\times 10^{-6}\\ \\text{T})(0.50\\ \\text{m})(0.80\\ \\text{m/s}) = 1.6 \\times 10^{-5}$ V, or 16 μV. For a positive charge, fingers along $v$ (left) curled toward $B$ (into the page) put the thumb toward the bottom of the page, so positive charge is driven toward P and P is at the higher potential.',
        optionExplanations: [
          'Correct. $\\varepsilon = (40\\ \\mu\\text{T})(0.50\\ \\text{m})(0.80\\ \\text{m/s}) = 16\\ \\mu\\text{V}$, and the right-hand rule sends positive charge toward P.',
          'The magnitude is right, but the force on positive charge points toward P; Q is where the electrons are driven.',
          'The polarity is right, but this uses the full 50 μT instead of the 40 μT component perpendicular to the velocity and the head.',
          'This uses the full 50 μT instead of the 40 μT component perpendicular to the velocity and the head, and it also reverses the polarity.',
        ],
      },
      {
        kind: 'passage',
        module: 1,
        sirs: 2,
        skill: 'Magnetic flux: angle measured from the normal',
        question: 'Suppose the pickup coil had been left propped on a rock, with its plane tilted 30° from the horizontal. What would be the magnetic flux through each turn at the end of the ramp in Condition 3? ($\\cos 30° = 0.87$)',
        options: [
          '$3.0 \\times 10^{-6}\\ \\text{Wb}$',
          '$5.2 \\times 10^{-6}\\ \\text{Wb}$',
          '$6.0 \\times 10^{-6}\\ \\text{Wb}$',
          '$1.0 \\times 10^{-3}\\ \\text{Wb}$',
        ],
        correctAnswer: 1,
        explanation: 'Flux is $\\Phi = BA\\cos\\theta$, with $\\theta$ measured from the field to the normal of the coil. The field is vertical, and tilting the plane 30° from the horizontal tilts the normal 30° from the vertical. So $\\Phi = (120 \\times 10^{-6})(0.050)(0.87) = (6.0 \\times 10^{-6})(0.87) \\approx 5.2 \\times 10^{-6}$ Wb.',
        optionExplanations: [
          'This uses $\\cos 60°$, taking the 60° angle between the field and the plane of the coil instead of the angle to its normal.',
          'Correct. The normal is 30° from the vertical field, and $BA\\cos 30° = (6.0 \\times 10^{-6}\\ \\text{Wb})(0.87)$.',
          'This is $BA$ with no angle factor, the flux through a turn when the coil lies flat on the floor.',
          'This multiplies the flux through one turn by the 200 turns; the question asks for the flux through each turn.',
        ],
      },
      {
        kind: 'pseudo-discrete',
        module: 4,
        sirs: 1,
        skill: 'Motional emf without a closed circuit',
        question: 'A straight copper rod that is not part of any circuit moves at constant velocity through a uniform magnetic field, perpendicular to both the field and its own length. Which statement describes the rod?',
        options: [
          'It has no emf between its ends, carries no current, and feels no magnetic force opposing its motion.',
          'It has an emf between its ends, carries a steady current, and feels a magnetic force opposing its motion.',
          'It has an emf between its ends, carries no current, but feels a magnetic force opposing its motion.',
          'It has an emf between its ends, carries no current, and feels no magnetic force opposing its motion.',
        ],
        correctAnswer: 3,
        explanation: 'The magnetic force on the charges carried along with the rod pushes them toward its ends until the ends are charged, so there is an emf $BLv$ between them. With no closed path, no current flows. The force that opposes the motion is the force $ILB$ on a current in the rod, so with no current there is none.',
        optionExplanations: [
          'The charges in the moving rod feel a magnetic force along the rod, so its ends charge up and there is an emf even with no circuit.',
          'A steady current needs a closed conducting path; an isolated rod has none.',
          'The opposing force is $ILB$ on the current in the rod; with no current there is no such force.',
          'Correct. An isolated moving rod has the emf $BLv$ but no current, and so no force opposing its motion.',
        ],
      },
      {
        kind: 'passage',
        module: 2,
        sirs: 4,
        skill: "Faraday's law: rate of change, not field strength (interpreting data)",
        question: 'Which conclusion is best supported by the data in Table 1?',
        options: [
          'The response depends on the strength of the final field, whether or not the field is changing.',
          'The response depends on the total change in the field, whatever the time taken for the change.',
          'The response increases with the rate at which the field changes during the ramp.',
          'The response requires a reversal in the direction of the field during the ramp.',
        ],
        correctAnswer: 2,
        explanation: 'The rates of change are 10, 40, 20, 0 and 80 μT/s for Conditions 1 to 5, and the numbers responding are 3, 17, 9, 1 and 19: the response rises in step with the rate. Conditions 1 and 2 have the same change in field but very different responses, and Conditions 3 and 4 have the same final field but very different responses.',
        optionExplanations: [
          'Conditions 3 and 4 end at the same 120 μT, yet 9 sharks responded in one and 1 in the other.',
          'Conditions 1 and 2 both change the field by 40 μT, yet 3 sharks responded in one and 17 in the other.',
          'Correct. Ordered by rate of change (0, 10, 20, 40, 80 μT/s) the responses are 1, 3, 9, 17 and 19 of 20.',
          'In Condition 2 the field never reverses, yet 17 of 20 sharks responded.',
        ],
      },
      {
        kind: 'passage',
        module: 3,
        sirs: 2,
        skill: "Lenz's law through a field reversal",
        question: 'Suppose the ends of the pickup coil were joined to form a closed circuit. Viewed from above, in which direction would the induced current flow in the coil during the ramp in Condition 5?',
        options: [
          'Clockwise throughout the ramp',
          'Counterclockwise throughout the ramp',
          'Clockwise, then counterclockwise once the field passes through zero',
          'Counterclockwise, then clockwise once the field passes through zero',
        ],
        correctAnswer: 0,
        explanation: 'Throughout the ramp the change in flux is upward: first the downward flux shrinks, then the upward flux grows. The induced current opposes that change, so its own field through the coil points downward the whole time. A downward field, into the page when viewed from above, needs a clockwise current.',
        optionExplanations: [
          'Correct. The change is upward for the whole ramp, so the induced field is downward and the current is clockwise as seen from above.',
          'This is the direction that would reinforce the upward change, or the direction of the electron flow, not of the current.',
          'The induced current opposes the change in flux, not the field itself; the change has the same direction before and after the field passes through zero.',
          'This opposes the field instead of its change in the first half, and then reverses for no reason: the rate of change of flux never changes sign.',
        ],
      },
      {
        kind: 'passage',
        module: 4,
        sirs: 3,
        skill: 'Motional emf: dependence on speed (experimental design)',
        question: 'Which additional experiment would most directly test whether a potential difference between P and Q in a swimming shark arises from motional emf?',
        options: [
          'Recording the voltage between P and Q in sharks at rest while a steady field is set to several strengths',
          'Recording the heart rate of sharks while they swim at several speeds through a steady field',
          'Recording the heart rate of sharks at rest while the field is ramped over several different times',
          'Recording the voltage between P and Q while sharks swim at several speeds through a steady field',
        ],
        correctAnswer: 3,
        explanation: 'Motional emf is $\\varepsilon = BLv$, so it predicts a voltage between the tips that is proportional to swimming speed in a steady field and that vanishes at rest. Measuring that voltage at several speeds tests the prediction directly. Heart rate at several speeds does not measure the voltage, and the experiments on sharks at rest involve no motion through the field.',
        optionExplanations: [
          'With $v = 0$ a motional emf is zero at every field strength, so this cannot show how the voltage depends on motion.',
          'This varies the right quantity but measures a behavioral response; a change in heart rate would not show that a voltage across the head exists or that it is proportional to speed.',
          'This repeats the experiment in the passage, which tests induction by a changing field in animals that are not moving.',
          'Correct. $\\varepsilon = BLv$ predicts a voltage proportional to speed in a steady field, which this measurement would confirm or rule out.',
        ],
      },
    ],
  },
  /* ════════════════ Part 1, slot 2: fields and forces (on a repeat) ═════════ */
  {
    id: 'pp-mcat-mg1-b',
    lessonKey: 'mcat-mg1',
    slot: 2,
    title: 'Collecting secondary electrons in a scanning electron microscope',
    blocks: [
      {
        text: 'A scanning electron microscope forms an image by sweeping a narrow beam of primary electrons across a specimen. Where the beam lands, the specimen emits slow secondary electrons, and the number collected from each point sets the brightness of that point in the image. In one low-voltage design, the primary beam travels straight down an evacuated column, and the secondary electrons travel back up the column to a detector mounted to one side of the beam path (Figure 1).',
      },
      {
        figure: {
          label: 'Figure 1',
          caption: 'The filter, objective lens and specimen of the microscope. The left plate is a fine mesh that electrons can pass through.',
          svg: semFilterSvg,
          alt: 'Side view of a vertical microscope column. The primary beam travels straight down the page, between two vertical parallel plates and then through the gap of the objective lens, to a specimen at the bottom. The left plate is positive and the right plate is negative. Between the plates, the magnetic field of the filter points out of the page. A detector sits to the left of the left plate. Secondary electrons leave the specimen and travel up the page.',
        },
      },
      {
        text: 'The secondary electrons must be steered toward the detector without disturbing the primary beam. This is done by a filter above the objective lens. Two parallel plates, the left one positive and the right one negative, produce a uniform electric field across the beam path. A pair of small coils produces a uniform magnetic field directed out of the page in Figure 1. The current in the coils is adjusted until the primary beam passes through the filter in a straight line.',
      },
      {
        text: 'Below the filter, the objective lens produces a magnetic field of 0.10 T that is directed along the axis of the column and is approximately uniform over the 9.0 mm between the specimen and the top of the lens. Secondary electrons leave the specimen in many directions and spiral around the field lines as they rise.',
      },
      {
        text: 'After the microscope was installed, images were displaced slightly whenever a streetcar passed on a direct-current line outside the building. The column is magnetically shielded, but a small fraction of the horizontal magnetic field produced by the current in the overhead wire of the streetcar line reaches the beam. Such a field would bend the primary beam along an arc of a very large circle, displacing the beam at the specimen by a distance inversely proportional to the radius of the arc. Floor vibration was the other suspected cause; it would move the specimen itself, by a distance that does not depend on the beam. To decide between the two, the displacement of the image as a streetcar passed was recorded at four speeds of the primary beam (Table 1). At each speed, the coil current of the filter was reset so that the beam again passed through the filter undeflected.',
      },
      {
        figure: {
          label: 'Table 1',
          caption: 'Mean displacement of the image as a streetcar passed.',
          table: '| Primary beam speed ($10^7$ m/s) | Displacement (nm) |\n|---|---|\n| 1.0 | 48 |\n| 1.2 | 40 |\n| 1.6 | 30 |\n| 2.4 | 20 |',
        },
      },
    ],
    questions: [
      {
        kind: 'passage',
        module: 4,
        sirs: 2,
        skill: 'Crossed fields: forces on a charge whose velocity is reversed',
        question: 'A secondary electron moves straight up the column through the filter in Figure 1. The electric force and the magnetic force on it are directed toward which plates?',
        options: [
          'Electric force toward the left plate; magnetic force toward the left plate',
          'Electric force toward the left plate; magnetic force toward the right plate',
          'Electric force toward the right plate; magnetic force toward the left plate',
          'Electric force toward the right plate; magnetic force toward the right plate',
        ],
        correctAnswer: 0,
        explanation: 'The electric field points from the positive left plate to the negative right plate, and the force on a negative charge is opposite to the field: toward the left plate. For a positive charge moving up the page with $B$ out of the page, fingers along $v$ curled toward $B$ put the thumb toward the right; flipping for the electron gives a magnetic force toward the left. A primary electron moves the other way, so its magnetic force points right and can cancel the electric force; for a secondary electron the two forces add and push it to the detector.',
        optionExplanations: [
          'Correct. The electric force on an electron is opposite to the field, toward the positive plate, and the right-hand rule flipped for a negative charge moving up gives a magnetic force toward the left plate too.',
          'This keeps the magnetic force that acts on a primary electron; reversing the velocity reverses the magnetic force, so on a secondary electron it points left.',
          'This points the electric force along the field, as for a positive charge; an electron is pushed against the field, toward the positive plate.',
          'This treats the electron as a positive charge for both forces, forgetting to flip either one.',
        ],
      },
      {
        kind: 'passage',
        module: 3,
        sirs: 2,
        skill: 'Helical motion: period independent of speed',
        question: 'A secondary electron leaves the specimen with a velocity component of $7.5 \\times 10^5$ m/s along the field of the objective lens and a component of $1.0 \\times 10^6$ m/s perpendicular to it. Approximately how many turns of its spiral does it complete before it reaches the top of the lens? (Electron: mass $9.1 \\times 10^{-31}$ kg, charge magnitude $1.6 \\times 10^{-19}$ C)',
        options: ['20', '25', '34', '210'],
        correctAnswer: 2,
        explanation: 'The velocity component along the field is not changed by the field, so the electron needs $t = \\dfrac{9.0 \\times 10^{-3}\\ \\text{m}}{7.5 \\times 10^5\\ \\text{m/s}} = 1.2 \\times 10^{-8}$ s to reach the top of the lens. One turn takes $T = \\dfrac{2\\pi m}{qB} = \\dfrac{2\\pi(9.1 \\times 10^{-31})}{(1.6 \\times 10^{-19})(0.10)} \\approx 3.6 \\times 10^{-10}$ s at any speed. The number of turns is $t/T \\approx 34$.',
        optionExplanations: [
          'This finds the travel time from the full speed of $1.25 \\times 10^6$ m/s; only the component along the field carries the electron up the column.',
          'This finds the travel time from the perpendicular component, which carries the electron around its circle and not along the axis.',
          'Correct. The travel time is $1.2 \\times 10^{-8}$ s and each turn takes $2\\pi m/(qB) \\approx 3.6 \\times 10^{-10}$ s, which gives about 34 turns.',
          'This leaves the factor $2\\pi$ out of the period, using $m/(qB)$ as the time for one turn.',
        ],
      },
      {
        kind: 'passage',
        module: 2,
        sirs: 2,
        skill: 'Magnetic force on a moving charge: the angle between velocity and field',
        question: 'What is the magnitude of the magnetic force on a secondary electron that leaves the specimen at $2.5 \\times 10^6$ m/s in a direction 37° from the field of the objective lens? (Electron charge magnitude: $1.6 \\times 10^{-19}$ C; $\\sin 37° = 0.60$; $\\cos 37° = 0.80$)',
        options: [
          '$2.4 \\times 10^{-14}$ N',
          '$3.2 \\times 10^{-14}$ N',
          '$4.0 \\times 10^{-14}$ N',
          '$2.4 \\times 10^{-13}$ N',
        ],
        correctAnswer: 0,
        explanation: 'Only the part of the velocity across the field counts: $F = qvB\\sin\\theta$, with $\\theta$ the angle between the velocity and the field. $F = (1.6 \\times 10^{-19})(2.5 \\times 10^6)(0.10)(0.60) = 2.4 \\times 10^{-14}$ N.',
        optionExplanations: [
          'Correct. $qvB\\sin 37° = (1.6 \\times 10^{-19})(2.5 \\times 10^6)(0.10)(0.60)$, which is $2.4 \\times 10^{-14}$ N.',
          'This uses $\\cos 37°$, the part of the velocity along the field, which feels no magnetic force.',
          'This is $qvB$ with no angle factor, the force the electron would feel if it moved straight across the field.',
          'This uses a field of 1.0 T instead of 0.10 T, which makes the force ten times too large.',
        ],
      },
      {
        kind: 'pseudo-discrete',
        module: 1,
        sirs: 1,
        skill: 'Magnetic field lines',
        question: 'The objective lens of the microscope is an electromagnet. Which statement about the magnetic field lines of the lens is correct?',
        options: [
          'They start and end on poles and are most closely spaced where the field is strongest.',
          'They start and end on poles and are most widely spaced where the field is strongest.',
          'They form closed loops and are most widely spaced where the field is strongest.',
          'They form closed loops and are most closely spaced where the field is strongest.',
        ],
        correctAnswer: 3,
        explanation: 'Magnetic field lines have no ends: outside a magnet they run from the north pole to the south pole, and inside it they continue from south back to north, so every line is a closed loop. The lines crowd together where the field is strong and spread apart where it is weak.',
        optionExplanations: [
          'The spacing is right, but magnetic field lines do not stop at poles; they continue through the magnet and close on themselves. Lines with ends describe an electric field.',
          'Magnetic field lines have no ends, and they are closest together, not farthest apart, where the field is strongest.',
          'The lines are closed loops, but a strong field is shown by lines that are close together, not far apart.',
          'Correct. Every magnetic field line is a closed loop, and the lines are densest where the field is strongest.',
        ],
      },
      {
        kind: 'passage',
        module: 3,
        sirs: 4,
        skill: 'Radius of a circular path proportional to speed (interpreting data)',
        question: 'Do the data in Table 1 support the conclusion that the displacement is caused by the magnetic field of the streetcar line?',
        options: [
          'No; the displacement decreases as speed increases, but the magnetic force, and so the bending, increases with speed.',
          'No; the displacement decreases as speed increases, but the path of an electron in a magnetic field does not depend on speed.',
          'Yes; the displacement is inversely proportional to speed, as expected if the radius of the arc is proportional to speed.',
          'Yes; the displacement is inversely proportional to speed, as expected if the magnetic force is inversely proportional to speed.',
        ],
        correctAnswer: 2,
        explanation: 'In Table 1 the product of speed and displacement is the same in every row ($1.0 \\times 48 = 1.2 \\times 40 = 1.6 \\times 30 = 2.4 \\times 20$), so the displacement is inversely proportional to speed. For a magnetic field, $r = \\dfrac{mv}{qB}$: a faster electron follows an arc of larger radius, and the passage states that the displacement is inversely proportional to that radius. Vibration would give the same displacement at every speed.',
        optionExplanations: [
          'The force $qvB$ does grow with speed, but the centripetal force needed grows as $v^2$, so the radius $mv/(qB)$ grows and a faster beam bends less.',
          'It is the time for one full circle that does not depend on speed; the radius of the path, and so the displacement, does.',
          'Correct. Speed times displacement is constant in Table 1, which is the pattern expected from $r = mv/(qB)$ and a displacement inversely proportional to $r$.',
          'The trend is read correctly, but the magnetic force $qvB$ is proportional to speed; the displacement falls because the radius of the arc grows with speed.',
        ],
      },
      {
        kind: 'passage',
        module: 4,
        sirs: 3,
        skill: 'Velocity selector: only one speed is undeflected (experimental design)',
        question: 'In the displacement measurements, why was it necessary to reset the filter at each speed of the primary beam?',
        options: [
          'With fixed settings, the filter would deflect primary electrons equally at every speed.',
          'With fixed settings, the filter would deflect primary electrons at every speed other than the one it was set for.',
          'With fixed settings, the magnetic field of the filter would slow the faster primary electrons.',
          'With fixed settings, the filter would no longer send secondary electrons to the detector.',
        ],
        correctAnswer: 1,
        explanation: 'The electric and magnetic forces in the filter cancel only when $qE = qvB$, that is, at the single speed $v = E/B$. At any other speed the filter itself would push the primary beam sideways by an amount that depends on speed, and this would be mixed with the displacement under study. Resetting the coil current changes $B$ so that $E/B$ matches each new speed.',
        optionExplanations: [
          'The electric force is the same at every speed but the magnetic force $qvB$ is not, so the net force, and the deflection, would differ from one speed to the next.',
          'Correct. Only electrons with $v = E/B$ pass straight through; at any other speed the filter would add a speed-dependent deflection of its own.',
          'A magnetic force is always perpendicular to the velocity, so it does no work and cannot change the speed of an electron.',
          'On a secondary electron the two forces point the same way at any setting, so it is still pushed toward the detector.',
        ],
      },
    ],
  },

  /* ════════════════ Part 2, slot 2: currents and fields (on a repeat) ═══════ */
  {
    id: 'pp-mcat-mg2-b',
    lessonKey: 'mcat-mg2',
    slot: 2,
    title: 'Mapping the magnetic field of a direct-current transmission line',
    blocks: [
      {
        text: 'High-voltage direct-current lines carry electrical energy over long distances on two parallel conductors. Because the currents are steady, the magnetic field near such a line is steady as well, and close to the line it can be comparable to the field of Earth. To characterize one line before a study of residential exposure, engineers mapped its field with a three-axis magnetometer carried by a drone. The line runs due north and south, and its two conductors hang at the same height, 10 m apart (Figure 1). At the site, the field of Earth has a horizontal component of 18 μT directed toward the north and a vertical component of 45 μT directed downward.',
      },
      {
        figure: {
          label: 'Figure 1',
          caption: 'The two conductors seen end-on, with the current directions of Stage 2.',
          svg: hvdcSvg,
          alt: 'End-on view of two conductors, looking north along the line. The west conductor is on the left and the east conductor is on the right, at the same height above the ground and 10 m apart. The current in the west conductor points into the page, toward the north. The current in the east conductor points out of the page, toward the south. A horizontal survey line at the height of the conductors crosses the line at right angles and extends to the west and to the east. The field of Earth has a component of 45 microtesla pointing down the page and a component of 18 microtesla pointing into the page, toward the north.',
        },
      },
      {
        text: 'The drone took readings at conductor height along a horizontal survey line at right angles to the conductors, between the two conductors and on either side of them. Before each flight, the magnetometer was checked inside an air-core solenoid. At every position on the survey line, a reading taken with the line switched off was subtracted, component by component, from the reading taken with the line carrying current.',
      },
      {
        text: 'In Stage 1, only the west conductor carried current, which returned through the ground far from the survey line. The field of the conductor was recorded at five distances for a current of 1,500 A and again for 750 A (Figure 2). In Stage 2, the west conductor carried 1,500 A toward the north, the east conductor carried 750 A toward the south, and the survey was repeated.',
      },
      {
        figure: {
          label: 'Figure 2',
          caption: 'Magnitude of the magnetic field of the west conductor in Stage 1 as a function of distance from the conductor along the survey line, at two currents.',
          chart: {
            title: 'Field of the west conductor in Stage 1',
            kind: 'line',
            xLabel: 'Distance from the conductor',
            xUnit: 'm',
            yLabel: 'Magnetic field',
            yUnit: 'μT',
            xValues: [10, 20, 30, 40, 50],
            yValues: [30, 15, 10, 7.5, 6],
            seriesLabel: '1,500 A',
            comparisonSeries: [{ label: '750 A', yValues: [15, 7.5, 5, 3.75, 3] }],
          },
        },
      },
      {
        text: 'The engineers also estimated the magnetic forces on one span of the line, the 400 m of conductor between two neighboring towers. Two forces were considered: the force that the field of Earth exerts on a conductor, and the force that the two conductors exert on each other.',
      },
    ],
    questions: [
      {
        kind: 'passage',
        module: 2,
        sirs: 4,
        skill: 'Fields of two long wires: where they cancel (reading a graph)',
        question: 'Based on Figure 2, at which point on the survey line was the net magnetic field of the line zero in Stage 2?',
        options: [
          'A point 10 m west of the west conductor',
          'The point midway between the two conductors',
          'A point 10 m east of the east conductor',
          'A point 20 m east of the east conductor',
        ],
        correctAnswer: 2,
        explanation: 'The currents are opposite, so between the conductors the two fields point the same way and add; they oppose each other only outside the pair, and they can be equal only on the side of the smaller current. At a point 10 m east of the east conductor, Figure 2 gives 15 μT for 750 A at 10 m and 15 μT for 1,500 A at 20 m. The grip rule shows that there the field of the west conductor points down and the field of the east conductor points up, so the net field is zero.',
        optionExplanations: [
          'Here the fields are opposite in direction, but the larger current is also the nearer one: 30 μT from the west conductor against 7.5 μT from the east conductor.',
          'Between two opposite currents the fields point the same way and add, so there is no zero between the conductors.',
          'Correct. The east conductor gives 15 μT at 10 m and the west conductor gives 15 μT at 20 m, in opposite directions.',
          'At this point the west conductor, 30 m away, gives 10 μT and the east conductor, 20 m away, gives 7.5 μT, so the fields do not cancel.',
        ],
      },
      {
        kind: 'pseudo-discrete',
        module: 4,
        sirs: 1,
        skill: 'Solenoid: uniform field inside',
        question: 'The magnetometer was checked inside a long air-core solenoid that carried a steady current. Which statement describes the magnetic field inside such a solenoid, away from its ends?',
        options: [
          'It is uniform, with the same strength on the axis as near the windings.',
          'It is strongest near the windings and becomes weaker toward the axis.',
          'It is strongest on the axis and falls to zero close to the windings.',
          'It circles the axis, in the same direction as the current in the windings.',
        ],
        correctAnswer: 0,
        explanation: 'Inside a long solenoid the fields of the individual turns add to a nearly uniform field that runs straight along the axis. Away from the ends, a field meter reads the same value anywhere across the inside; the field weakens only near the ends.',
        optionExplanations: [
          'Correct. The interior field of a long solenoid is uniform and directed along the axis, which is why it is useful for checking a magnetometer.',
          'The field does not grow near the windings; moving a probe across the inside of a long solenoid does not change the reading.',
          'The field does not fall off away from the axis; it is the same across the whole interior, away from the ends.',
          'The current circles the axis, but the field it produces inside runs along the axis, as the right-hand rule for a loop shows.',
        ],
      },
      {
        kind: 'passage',
        module: 2,
        sirs: 3,
        skill: 'Fields from separate sources add as vectors (experimental design)',
        question: 'Why was the reading taken with the line switched off subtracted component by component, and not as a difference between the magnitudes of the two readings?',
        options: [
          'The field of Earth is much weaker than the field of the line at every survey position.',
          'The field of the line and the field of Earth add as vectors and are generally not parallel.',
          'The field of the line has no vertical component at any position on the survey line.',
          'The field of Earth exerts a force on the conductors that changes the current in the line.',
        ],
        correctAnswer: 1,
        explanation: 'With the line carrying current, the magnetometer reads the vector sum of the field of Earth and the field of the line. Magnitudes add or subtract directly only for parallel fields, and the field of Earth, with its 18 μT horizontal component, is not parallel to the field of the line. Subtracting each component separately removes the field of Earth exactly.',
        optionExplanations: [
          'The field of Earth is about 48 μT, larger than every value in Figure 2, so it cannot be neglected; this is why it has to be subtracted at all.',
          'Correct. The reading is a vector sum, so the contribution of Earth can be removed only by subtracting its components.',
          'The field of a wire circles the wire, so at points level with a conductor it is entirely vertical, the opposite of what this option states.',
          'A steady magnetic field exerts a force on a current-carrying conductor but does not change the current in it, and such a force would not explain the subtraction.',
        ],
      },
      {
        kind: 'passage',
        module: 1,
        sirs: 2,
        skill: 'Force on a current-carrying wire: only the field across the current counts',
        question: 'What is the magnitude of the force that the field of Earth exerts on one span of the west conductor when the conductor carries 1,500 A?',
        options: ['0 N', '11 N', '27 N', '38 N'],
        correctAnswer: 2,
        explanation: 'The conductor runs north and south, so the horizontal component of the field of Earth is parallel to the current and exerts no force. The vertical component is perpendicular to the current: $F = ILB = (1{,}500\\ \\text{A})(400\\ \\text{m})(45 \\times 10^{-6}\\ \\text{T}) = 27$ N.',
        optionExplanations: [
          'This treats the whole field of Earth as parallel to the conductor; only its horizontal component is, and the vertical component still pushes on the current.',
          'This uses the 18 μT horizontal component, which is parallel to the current and exerts no force on it.',
          'Correct. Only the 45 μT vertical component is across the current, and $ILB = (1{,}500)(400)(45 \\times 10^{-6})$ N is 27 N.',
          'This adds the two components to get 63 μT; the horizontal component is along the current and contributes nothing.',
        ],
      },
      {
        kind: 'passage',
        module: 1,
        sirs: 2,
        skill: 'Force on a current-carrying wire (direction)',
        question: 'Suppose that both conductors in Figure 1 carried current toward the north. In which directions would the vertical component of the field of Earth push the two conductors?',
        options: [
          'Both conductors toward the west',
          'Both conductors toward the east',
          'The west conductor toward the east and the east conductor toward the west',
          'The west conductor toward the west and the east conductor toward the east',
        ],
        correctAnswer: 0,
        explanation: 'For each conductor, point the fingers along the current, into the page, and curl them toward the field, down the page: the thumb points to the left, toward the west. The two currents have the same direction in the same field, so both conductors are pushed toward the west. The attraction between the conductors is a separate force, produced by the field of each conductor at the other.',
        optionExplanations: [
          'Correct. Current into the page with the field down the page gives a force toward the west, and both conductors carry current the same way.',
          'This reverses the force, the result of curling from the field toward the current or of using the left hand.',
          'This is the attraction between two parallel currents in the same direction, which comes from the fields of the conductors and not from the field of Earth.',
          'This gives the two conductors opposite forces, which would require their currents to be opposite, as in Stage 2.',
        ],
      },
      {
        kind: 'passage',
        module: 3,
        sirs: 2,
        skill: 'Force between parallel currents (magnitude on a length)',
        question: 'In Stage 2, what is the magnitude of the magnetic force that the west conductor exerts on one span of the east conductor? ($\\mu_0 = 4\\pi \\times 10^{-7}\\ \\text{T·m/A}$)',
        options: ['4.5 N', '9.0 N', '18 N', '57 N'],
        correctAnswer: 1,
        explanation: 'The force per meter between long parallel conductors is $\\dfrac{\\mu_0 I_1 I_2}{2\\pi d} = (2 \\times 10^{-7})\\dfrac{(1{,}500)(750)}{10} = 0.0225$ N/m. On a 400 m span the force is $(0.0225\\ \\text{N/m})(400\\ \\text{m}) = 9.0$ N. Equivalently, the west conductor produces 30 μT at the east conductor, and $ILB = (750)(400)(30 \\times 10^{-6}) = 9.0$ N.',
        optionExplanations: [
          'This uses 750 A for both currents; the force depends on the product of the two different currents.',
          'Correct. $(2 \\times 10^{-7})(1{,}500)(750)/10 = 0.0225$ N/m, and 400 m of conductor feels 9.0 N.',
          'This uses 1,500 A for both currents; the force depends on the product of the two different currents.',
          'This uses $\\mu_0$ in place of $\\mu_0/2\\pi$, which makes the force $2\\pi$ times too large.',
        ],
      },
    ],
  },

  /* ════════════════ Part 3, slot 2: induction (on a repeat) ═════════════════ */
  {
    id: 'pp-mcat-mg3-b',
    lessonKey: 'mcat-mg3',
    slot: 2,
    title: 'An eddy-current brake and speed sensor on a cycle ergometer',
    blocks: [
      {
        text: 'A cycle ergometer is a stationary bicycle used in exercise testing to set the mechanical power that a subject must deliver. In an electromagnetically braked ergometer, the pedals drive a copper disk that turns between the pole faces of an electromagnet (Figure 1). The pole faces cover a small region near the rim, where a uniform magnetic field $B$ passes through the disk at right angles to its flat faces. No part of the brake touches the disk.',
      },
      {
        figure: {
          label: 'Figure 1',
          caption: 'The copper disk of the ergometer seen face-on. The strip PQ lies between the pole faces of the electromagnet.',
          svg: ergometerSvg,
          alt: 'A copper disk seen face-on, turning clockwise about an axle at its center. On the right side of the disk, a small region between the pole faces of an electromagnet has a magnetic field B pointing out of the page. A straight strip of the disk runs along a radius across this region from point P, nearer the axle, to point Q on the rim; it is 4.0 cm long, much shorter than the radius of the disk. The strip moves toward the bottom of the page with velocity v. On the left side, a small magnet is fixed to the rim with its north pole, labeled N, facing outward toward a stationary pickup coil just outside the rim.',
        },
      },
      {
        text: 'In a simple model of the brake, the strip of copper between the pole faces acts as a short rod of length $w$ = 4.0 cm, much smaller than the radius of the disk, that lies along a radius, from point P to point Q on the rim, and moves through the field at the rim speed $v$. The emf across the strip drives currents, called eddy currents, that return through the rest of the disk, which acts as a resistance of $3.0 \\times 10^{-5}$ Ω. The field then exerts a force on the current in the strip. A controller sets the braking force by changing the current in the electromagnet.',
      },
      {
        text: 'The rim speed is measured by a separate sensor. A small magnet fixed to the rim, with its north pole facing outward, toward the coil, passes a stationary 500-turn pickup coil once in each revolution. The coil is part of a closed circuit, and the time between emf pulses gives the rim speed. Figure 2 shows the magnetic flux through each turn of the coil as the magnet passes it at a rim speed of 10 m/s.',
      },
      {
        figure: {
          label: 'Figure 2',
          caption: 'Magnetic flux through each turn of the pickup coil as the magnet passes at a rim speed of 10 m/s.',
          chart: {
            title: 'Flux through the pickup coil',
            kind: 'line',
            xLabel: 'Time',
            xUnit: 'ms',
            yLabel: 'Flux through each turn',
            yUnit: 'μWb',
            xValues: [0, 2, 4, 6, 8],
            yValues: [0, 6, 12, 6, 0],
            seriesLabel: 'Rim speed 10 m/s',
          },
        },
      },
      {
        text: 'In a bench test of the model, the disk was brought to a rim speed of 10 m/s, the pedals were disengaged, and the time for the rim speed to fall by half was recorded. With $B$ = 0.15 T the time was 3.0 s; with the electromagnet switched off it was 60 s.',
      },
    ],
    questions: [
      {
        kind: 'passage',
        module: 4,
        sirs: 2,
        skill: 'Motional emf: direction of the induced current',
        question: 'For the rotation shown in Figure 1, in which direction does the eddy current flow in the strip between the pole faces?',
        options: [
          'Along the strip, from P toward Q',
          'Along the strip, from Q toward P',
          'Across the strip, in the direction of its motion',
          'Across the strip, opposite to its direction of motion',
        ],
        correctAnswer: 1,
        explanation: 'The strip moves toward the bottom of the page through a field out of the page. For a positive charge carried with the strip, fingers along $v$ (down) curled toward $B$ (out of the page) put the thumb toward the left, from Q toward P. That is the direction of the current in the strip. As a check, a current from Q to P in this field feels a force toward the top of the page, against the motion, as a brake requires.',
        optionExplanations: [
          'This is the direction in which the electrons are pushed, or the result of forgetting which way the strip moves; the current, the flow of positive charge, runs from Q to P.',
          'Correct. The right-hand rule for a positive charge moving down the page in a field out of the page gives a push toward the left, from Q toward P.',
          'The magnetic force on the charges is perpendicular to the velocity of the strip, so it drives them along the strip and not along its motion.',
          'This is the direction of the braking force on the strip, not of the current in it; the current runs along the strip.',
        ],
      },
      {
        kind: 'passage',
        module: 4,
        sirs: 2,
        skill: 'Motional emf and the power dissipated',
        question: 'According to the model, at what rate is energy dissipated in the disk at a rim speed of 10 m/s when $B$ = 0.15 T?',
        options: ['0.60 W', '12 W', '120 W', '2,000 W'],
        correctAnswer: 2,
        explanation: 'The emf across the strip is $\\varepsilon = Bwv = (0.15)(0.040)(10) = 0.060$ V. The eddy current is $I = \\varepsilon/R = 0.060/(3.0 \\times 10^{-5}) = 2{,}000$ A, and the power dissipated is $I^2R = (2{,}000)^2(3.0 \\times 10^{-5}) = 120$ W. The same result follows from the braking force, $F = IwB = (2{,}000)(0.040)(0.15) = 12$ N, and $P = Fv = (12)(10) = 120$ W.',
        optionExplanations: [
          'This multiplies the emf, 0.060 V, by the speed; the power delivered against the brake is the braking force times the speed, or $I^2R$.',
          'This is the braking force, $IwB = 12$ N, taken as the power without multiplying by the rim speed.',
          'Correct. $\\varepsilon = Bwv = 0.060$ V drives $I = \\varepsilon/R = 2{,}000$ A, and $I^2R$ is 120 W.',
          'This is the eddy current, $\\varepsilon/R = 2{,}000$ A, taken as the power.',
        ],
      },
      {
        kind: 'pseudo-discrete',
        module: 1,
        sirs: 1,
        skill: 'Magnetic flux through each turn of a coil',
        question: 'A flat coil of many turns, such as the pickup coil, is held face-on to a uniform magnetic field. Which change leaves the magnetic flux through each turn of the coil unchanged?',
        options: [
          'Doubling the number of turns in the coil',
          'Doubling the area of each turn of the coil',
          'Doubling the strength of the magnetic field',
          'Turning the coil 60° about one of its diameters',
        ],
        correctAnswer: 0,
        explanation: 'The flux through one turn is $\\Phi = BA\\cos\\theta$, which depends on the field, the area of the turn and its orientation. The same field lines thread every turn, so adding turns does not change the flux through each one; the number of turns enters only when the emf is found.',
        optionExplanations: [
          'Correct. $\\Phi = BA\\cos\\theta$ for each turn does not contain the number of turns.',
          'The flux through a turn is proportional to its area, so this doubles the flux.',
          'The flux through a turn is proportional to the field, so this doubles the flux.',
          'This puts the normal of the coil at 60° to the field, and $\\cos 60° = 0.5$ halves the flux.',
        ],
      },
      {
        kind: 'passage',
        module: 2,
        sirs: 4,
        skill: "Faraday's law: emf from the slope of a flux graph",
        question: 'Based on Figure 2, what is the magnitude of the emf induced in the pickup coil 2 ms after the flux begins to rise?',
        options: ['3.0 mV', '0.75 V', '1.5 V', '3.0 V'],
        correctAnswer: 2,
        explanation: 'The emf is the number of turns times the rate of change of the flux through each turn, which is the slope of the graph. From 0 to 4 ms the flux rises steadily by 12 μWb, so the slope is $\\dfrac{12 \\times 10^{-6}\\ \\text{Wb}}{4 \\times 10^{-3}\\ \\text{s}} = 3.0 \\times 10^{-3}$ V per turn. With 500 turns, $\\varepsilon = (500)(3.0 \\times 10^{-3}) = 1.5$ V.',
        optionExplanations: [
          'This is the emf in a single turn; each of the 500 turns has the same change in flux, and their emfs add.',
          'This divides the flux at 2 ms, 6 μWb, by the full 4 ms of the rise, which gives half the true slope.',
          'Correct. The slope is 12 μWb in 4 ms, or $3.0 \\times 10^{-3}$ V per turn, and 500 turns give 1.5 V.',
          'This divides the peak flux, 12 μWb, by 2 ms; the flux takes 4 ms to reach its peak.',
        ],
      },
      {
        kind: 'passage',
        module: 3,
        sirs: 2,
        skill: "Lenz's law: the pole a coil presents to a passing magnet",
        question: 'During the interval shown in Figure 2, the induced current makes the face of the pickup coil nearest the magnet act as:',
        options: [
          'a north pole while the flux rises and a south pole while it falls.',
          'a south pole while the flux rises and a north pole while it falls.',
          'a north pole both while the flux rises and while it falls.',
          'a south pole both while the flux rises and while it falls.',
        ],
        correctAnswer: 0,
        explanation: 'The north pole of the magnet faces the coil, so its field enters the near face of the coil. While the flux rises, the induced current opposes the increase: its field points back out of the near face, which makes that face a north pole. While the flux falls, the induced field points the same way as the field of the magnet, into the coil, so the near face becomes a south pole.',
        optionExplanations: [
          'Correct. The induced field opposes the rising flux, giving a north face toward the north pole of the magnet, and supports the falling flux, giving a south face.',
          'This has the induced current helping each change in flux; a coil that attracted an approaching magnet would speed it up and create energy from nothing.',
          'This has the induced field oppose the field of the magnet at all times; it opposes the change in flux, and the change reverses when the flux starts to fall.',
          'This has the induced field support the field of the magnet at all times; while the flux is rising, the induced field must point the opposite way.',
        ],
      },
      {
        kind: 'passage',
        module: 3,
        sirs: 3,
        skill: 'Eddy-current braking (interpreting a control run)',
        question: 'Taken together, the two results of the bench test show that, when the field was on:',
        options: [
          'none of the slowing of the disk could be caused by friction and air drag.',
          'only a small part of the slowing of the disk was caused by friction and air drag.',
          'about half of the slowing of the disk was caused by friction and air drag.',
          'nearly all of the slowing of the disk was caused by friction and air drag.',
        ],
        correctAnswer: 1,
        explanation: 'With the electromagnet off there is no emf, no eddy current and no magnetic braking, so the 60 s run shows the slowing caused by the bearings and the air alone. With the field on, the same loss of speed took 3.0 s, twenty times less. Friction and air drag were still acting, but they slow the disk far too gradually to account for more than a small part of the slowing in the 3.0 s run; the rest is the eddy-current brake.',
        optionExplanations: [
          'The disk did slow down with the electromagnet off, so friction and air drag act on it, and they still act when the field is on.',
          'Correct. Friction and air drag alone need 60 s to halve the speed, so in a run that takes 3.0 s they contribute only a small part.',
          'Friction and air drag would contribute half only if the two times differed by a factor of about two; here they differ by a factor of twenty.',
          'If friction and air drag caused nearly all of the slowing, switching the field off would hardly change the time; it rose from 3.0 s to 60 s.',
        ],
      },
    ],
  },
]
