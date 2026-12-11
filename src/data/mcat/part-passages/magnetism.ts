import type { PartPassage } from './types'
import { ARR, ARROW, CIRC, G, LINE, PATH, SVG_OPEN, T } from '../../deck-figures/mcat-cp-electrostatics'

/**
 * End-of-part practice passages for the Magnetism series (slot 1).
 *
 *  - mcat-mg1: an electromagnetic blood-flow probe (clinical device).
 *  - mcat-mg2: a current balance in a solenoid (laboratory instrument).
 *  - mcat-mg3: induction and the magnetic sense of sharks (biological system).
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
]
