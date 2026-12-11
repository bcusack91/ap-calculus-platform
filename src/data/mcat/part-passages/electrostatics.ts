import type { PartPassage } from './types'
import { ARR, ARROW, CIRC, G, LINE, PANEL_AT, PATH, SVG_OPEN, T } from '../../deck-figures/mcat-cp-electrostatics'

/**
 * End-of-part practice passages for the Electrostatics series (slot 1).
 *
 *   mcat-es1  Charge & Coulomb's law     a force balance with charged spheres (experiment)
 *   mcat-es2  Electric fields            droplet deflection in a cell sorter (instrument)
 *   mcat-es3  Electric potential         a mammography X-ray tube (clinical system)
 *
 * Every figure is ours, drawn from the set-up the passage describes. Numbers
 * are chosen to work without a calculator and are consistent with each other:
 *   es1  k(12 nC)² = 1.296 × 10⁻⁶ N·m², so F = 90.0, 40.0, 22.5, 14.4, 10.0 μN at 12 to 36 cm
 *        (sphere potential kq/R = 5.4 kV); each contact with a neutral twin halves q_B and F.
 *   es2  E = 6.0 kV / 2.0 cm = 3.0 × 10⁵ V/m; a = qE/m = 300 m/s²; t = L/v = 4.0 ms;
 *        x = ½at² = 2.4 mm at 6.0 kV (0.40 mm per kV). A 4.0 × 10⁻¹⁰ kg droplet is the
 *        water in 0.20 mm of a 50 μm jet, so the spacing and the mass agree.
 *   es3  E = 30 kV / 1.2 cm = 2.5 × 10⁶ V/m; V(P) = −20 kV; spectra follow
 *        intensity ∝ (E_max − E) with E_max = 16 keV and 32 keV (½mv² is good to
 *        about 10% at 32 keV).
 */

/** A vertical dimension line with end ticks. */
const VDIM = (x: number, y1: number, y2: number) =>
  `<path d="M${x - 6} ${y1} L${x + 6} ${y1} M${x} ${y1} L${x} ${y2} M${x - 6} ${y2} L${x + 6} ${y2}" fill="none" stroke="currentColor" stroke-width="2"/>`

/** A horizontal dimension line with end ticks. */
const HDIM = (x1: number, x2: number, y: number) =>
  `<path d="M${x1} ${y - 6} L${x1} ${y + 6} M${x1} ${y} L${x2} ${y} M${x2} ${y - 6} L${x2} ${y + 6}" fill="none" stroke="currentColor" stroke-width="2"/>`

const RECT = (x: number, y: number, w: number, h: number, rx = 2, fillOpacity = 0.18, sw = 2) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="currentColor" fill-opacity="${fillOpacity}" stroke="currentColor" stroke-width="${sw}"/>`

/* ── es1: two charged spheres, the lower one on a balance ───────────────── */

// Sphere radius 16 px and centers 130 px apart: r is about 8 radii, as in the experiment (r ≥ 6R).
const balanceSvg = `${SVG_OPEN} viewBox="0 0 640 404">
${G('muted', `${LINE(110, 376, 570, 376, 2)}${RECT(471, 26, 16, 338, 3, 0.2)}${RECT(445, 364, 68, 12, 2, 0.2)}${RECT(266, 221, 8, 85, 1, 0.35, 1.5)}${RECT(284, 71, 180, 8, 2, 0.35, 1.5)}${LINE(254, 75, 207, 75, 1.5, true)}${LINE(254, 205, 207, 205, 1.5, true)}`)}
<rect class="fig-bg" x="461" y="61" width="36" height="28" rx="4" stroke="currentColor" stroke-width="2"/>
${RECT(205, 306, 130, 6, 2, 0.25)}
${RECT(264, 312, 12, 18, 0, 0.25, 1.5)}
${RECT(170, 330, 200, 46, 8, 0.08, 2.5)}
<rect class="fig-bg" x="232" y="342" width="76" height="22" rx="3" stroke="currentColor" stroke-width="1.5"/>
${G('accent-2', `${CIRC(270, 75, 16, 2.5, 0.22)}${T(270, 82, 20, '+', 'middle', '700')}${CIRC(270, 205, 16, 2.5, 0.22)}${T(270, 212, 20, '+', 'middle', '700')}`)}
${VDIM(213, 75, 205)}
${T(201, 146, 19, 'r', 'end', '700')}
${T(270, 46, 16, 'sphere B', 'middle', '700')}
${T(298, 210, 16, 'sphere A', 'start', '700')}
${T(286, 272, 14, 'insulating post')}
${T(376, 62, 14, 'insulating rod', 'middle')}
${T(502, 200, 14, 'translation')}
${T(502, 218, 14, 'stage')}
${T(270, 396, 14, 'electronic balance', 'middle')}
</svg>`

/* ── es2: droplet deflection between the plates of a cell sorter ────────── */

const JET_X = 250
/** Sideways offset of a deflected droplet at height y (a parabola between the plates, a straight line below them). */
const offsetAt = (y: number) => (y <= 300 ? 30 * ((y - 160) / 140) ** 2 : 30 + (60 / 140) * (y - 300))
const DROP = (x: number, y: number) => `<circle cx="${x.toFixed(1)}" cy="${y}" r="5" fill="currentColor" fill-opacity="0.35" stroke="currentColor" stroke-width="1.5"/>`
const DROP_ROWS = Array.from({ length: 15 }, (_, i) => 74 + 22 * i) // 74 … 382
const RIGHT_ROWS = new Set([206, 272, 360])
const LEFT_ROWS = new Set([250, 294])
const drops = DROP_ROWS.map((y) => DROP(JET_X + (RIGHT_ROWS.has(y) ? offsetAt(y) : LEFT_ROWS.has(y) ? -offsetAt(y) : 0), y)).join('')
const TUBE = (cx: number) => PATH(`M${cx - 20} 398 L${cx - 20} 442 Q${cx - 20} 452 ${cx - 10} 452 L${cx + 10} 452 Q${cx + 20} 452 ${cx + 20} 442 L${cx + 20} 398`, 2.5)
const END_OFF = +offsetAt(395).toFixed(1)

const sorterSvg = `${SVG_OPEN} viewBox="0 0 700 484">
<defs>${ARROW('arr-pp-es2')}</defs>
<polygon points="228,18 272,18 258,58 242,58" fill="currentColor" fill-opacity="0.15" stroke="currentColor" stroke-width="2.5"/>
${LINE(JET_X, 58, JET_X, 67, 3)}
${G('muted', `${PATH(`M${JET_X} 160 L${JET_X} 395`, 1.5, true)}${PATH(`M${JET_X} 160 Q${JET_X} 230 ${JET_X + 30} 300 L${JET_X + END_OFF} 395`, 1.5, true)}${PATH(`M${JET_X} 160 Q${JET_X} 230 ${JET_X - 30} 300 L${JET_X - END_OFF} 395`, 1.5, true)}`)}
${drops}
${G('accent-2', `${RECT(168, 160, 12, 140, 2, 0.3)}${[185, 230, 275].map((y) => T(154, y + 7, 20, '+', 'middle', '700')).join('')}`)}
${G('accent', `${RECT(320, 160, 12, 140, 2, 0.3)}${[185, 230, 275].map((y) => T(346, y + 7, 20, '−', 'middle', '700')).join('')}`)}
${HDIM(180, 320, 151)}
${T(290, 143, 14, 'd = 2.0 cm')}
${VDIM(376, 160, 300)}
${T(386, 235, 14, 'L = 4.0 cm')}
${HDIM(JET_X, JET_X + 30, 300)}
${T(JET_X + 15, 321, 15, 'x', 'middle', '700')}
${ARR(222, 80, 222, 124, 'arr-pp-es2', 2)}
${T(214, 108, 15, 'v', 'end', '700')}
${T(284, 42, 14, 'vibrating nozzle')}
${T(136, 226, 14, 'deflection', 'end')}
${T(136, 244, 14, 'plates', 'end')}
${TUBE(JET_X - Math.round(END_OFF))}${TUBE(JET_X)}${TUBE(JET_X + Math.round(END_OFF))}
${T(JET_X, 474, 14, 'collection tubes', 'middle')}
${PANEL_AT(476, 40, 216, 250)}
${T(584, 66, 14, 'Inset: successive droplets', 'middle', '700')}
${G('muted', LINE(548, 126, 548, 234, 1.5, true))}
${G('accent-2', `${CIRC(548, 115, 12, 2, 0.22)}${T(548, 121, 17, '+', 'middle', '700')}`)}
${G('accent', `${CIRC(548, 245, 12, 2, 0.22)}${T(548, 251, 17, '−', 'middle', '700')}`)}
<circle cx="548" cy="180" r="4" fill="currentColor"/>
${T(537, 185, 15, 'P', 'end', '700')}
${T(529, 120, 14, 'A (+q)', 'end')}
${T(529, 250, 14, 'B (−q)', 'end')}
${VDIM(578, 115, 245)}
${T(588, 185, 14, 's = 0.20 mm')}
</svg>`

/* ── es3: cathode, anode and beam path in an X-ray tube ─────────────────── */

const tubeSvg = `${SVG_OPEN} viewBox="0 0 640 316">
<defs>${ARROW('arr-pp-es3')}</defs>
${G('muted', `<rect x="90" y="50" width="460" height="230" rx="70" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="2.5"/>${LINE(190, 212, 190, 244, 1.5, true)}${LINE(430, 222, 430, 244, 1.5, true)}${LINE(270, 166, 270, 194, 1.5, true)}`)}
${LINE(40, 160, 170, 160, 2.5)}
${LINE(460, 160, 600, 160, 2.5)}
${LINE(600, 160, 600, 178, 2.5)}${LINE(584, 178, 616, 178, 2.5)}${LINE(590, 185, 610, 185, 2.5)}${LINE(596, 192, 604, 192, 2.5)}
${RECT(170, 110, 20, 100, 3, 0.25, 2.5)}
${RECT(430, 100, 30, 120, 3, 0.25, 2.5)}
${G('accent', `<defs>${ARROW('arr-pp-es3-b')}</defs>${ARR(196, 160, 424, 160, 'arr-pp-es3-b', 2.5, true)}${T(345, 150, 14, 'electron beam', 'middle')}`)}
<circle cx="270" cy="160" r="4.5" fill="currentColor"/>
${T(270, 146, 15, 'P', 'middle', '700')}
${ARR(427, 150, 362, 34, 'arr-pp-es3', 2)}${ARR(427, 150, 390, 28, 'arr-pp-es3', 2)}${ARR(427, 150, 416, 28, 'arr-pp-es3', 2)}
${T(352, 26, 15, 'X-rays', 'end', '700')}
${HDIM(190, 270, 190)}
${T(230, 209, 13, '0.40 cm', 'middle')}
${HDIM(190, 430, 238)}
${T(310, 257, 14, '1.2 cm', 'middle')}
${T(180, 100, 15, 'cathode', 'middle', '700')}
${T(470, 124, 15, 'tungsten', 'start', '700')}
${T(470, 142, 15, 'anode', 'start', '700')}
${T(50, 150, 15, '−30 kV', 'middle', '700')}
${T(590, 150, 15, '0 V', 'middle', '700')}
${T(320, 304, 14, 'evacuated glass envelope', 'middle')}
</svg>`

export const ELECTROSTATICS_PART_PASSAGES: PartPassage[] = [
  /* ═══════════════════════ Part 1: charge and Coulomb's law ═══════════════════════ */
  {
    id: 'pp-mcat-es1-a',
    lessonKey: 'mcat-es1',
    slot: 1,
    title: 'Measuring the Force Between Charged Spheres with an Electronic Balance',
    blocks: [
      {
        text: String.raw`The force between two charged objects can be measured directly with a laboratory balance. In the apparatus shown in Figure 1, a conducting sphere A of radius 2.0 cm rests on an insulating post that stands on the pan of an electronic balance. An identical sphere B is held directly above A on an insulating rod attached to a vertical translation stage, so that the center-to-center separation $r$ can be set to within 0.1 mm. The balance is zeroed with both spheres uncharged. Any electric force on A then appears as a change in the reading, which the researchers converted to a force $F$.`,
      },
      {
        figure: {
          label: 'Figure 1',
          caption: 'Apparatus used to measure the electric force on sphere A as a function of the center-to-center separation $r$',
          svg: balanceSvg,
          alt: 'A positively charged sphere A sits on an insulating post on the pan of an electronic balance. An identical positively charged sphere B is held directly above it by a horizontal insulating rod clamped to a vertical translation stage. The distance between the two sphere centers, about eight sphere radii, is labeled r.',
        },
      },
      {
        text: String.raw`Each sphere was charged by induction: a negatively charged polyvinyl chloride rod was held near the sphere, the sphere was connected momentarily to ground, and the rod was then withdrawn. Sphere A was next touched to sphere B, after which each carried the same charge, $q = +12\ \text{nC}$, and B was returned to the stage. The relative humidity of the room was kept below 40% to limit leakage of charge through the air.`,
      },
      {
        text: String.raw`In Experiment 1, $F$ was recorded at five separations (Table 1). Because $r$ was never less than six sphere radii, each sphere was treated as a point charge located at its center.`,
      },
      {
        figure: {
          label: 'Table 1',
          caption: 'Magnitude of the electric force on sphere A in Experiment 1',
          table: ['| $r$ (cm) | $F$ (μN) |', '|:---:|:---:|', '| 12.0 | 90.0 |', '| 18.0 | 40.0 |', '| 24.0 | 22.5 |', '| 30.0 | 14.4 |', '| 36.0 | 10.0 |'].join('\n'),
        },
      },
      {
        text: String.raw`In Experiment 2, $r$ was fixed at 12.0 cm. Sphere B was removed from the stage, touched to a third identical sphere C that was initially uncharged, and returned to its position, and $F$ was recorded again. This cycle was carried out three times, and before each contact sphere C was touched to a grounded metal plate (Table 2). The researchers used the results to test how the force depends on the charge of one sphere when the charge of the other is held constant.`,
      },
      {
        figure: {
          label: 'Table 2',
          caption: 'Magnitude of the electric force on sphere A in Experiment 2 ($r = 12.0$ cm)',
          table: ['| Contacts between B and C | $F$ (μN) |', '|:---:|:---:|', '| 0 | 90.0 |', '| 1 | 45.0 |', '| 2 | 22.5 |', '| 3 | 11.3 |'].join('\n'),
        },
      },
    ],
    questions: [
      {
        kind: 'pseudo-discrete',
        module: 2,
        sirs: 1,
        skill: 'Charging by induction (what moves)',
        question: 'A negatively charged rod is held near a neutral metal sphere while the sphere is connected to ground. Which transfer of charge takes place while the connection is in place?',
        options: [
          'Electrons move from the sphere to ground.',
          'Electrons move from ground to the sphere.',
          'Electrons move from the rod to the sphere.',
          'Protons move from ground to the sphere.',
        ],
        correctAnswer: 0,
        explanation:
          'The negative rod repels the free electrons of the metal sphere. With a path to ground available, some of those electrons leave the sphere, so the sphere is left with a shortage of electrons. When the ground connection and then the rod are removed, the sphere keeps a positive charge, opposite in sign to the rod.',
        optionExplanations: [
          'Correct. The negative rod repels the sphere’s free electrons, and the ground connection gives them a way to leave, which is why the sphere ends up positive.',
          'This is what a positively charged rod would do. A negative rod pushes electrons away, so they flow out of the sphere, and electrons arriving from ground would leave it negative.',
          'This describes charging by contact. In induction the rod never touches the sphere, so no charge passes between rod and sphere.',
          'Protons are bound in the nuclei of a solid and do not flow. The sphere becomes positive by losing electrons, not by gaining protons.',
        ],
      },
      {
        kind: 'passage',
        module: 3,
        sirs: 2,
        skill: "Coulomb's law (scaling from data)",
        question: String.raw`Suppose Experiment 1 were repeated with each sphere carrying a charge of $2q$. Based on Table 1, what force would be expected at $r = 48.0$ cm?`,
        options: ['5.6 μN', '11.3 μN', '22.5 μN', '45.0 μN'],
        correctAnswer: 2,
        explanation: String.raw`Start from the 24.0 cm row, 22.5 μN. Doubling both charges multiplies the product of the charges, and so the force, by 4. Doubling the separation from 24.0 cm to 48.0 cm multiplies the force by $1/2^2 = 1/4$. The two factors cancel, so the force is again 22.5 μN. The 12.0 cm row gives the same result: $90.0 \times 4 \div 16 = 22.5$ μN.`,
        optionExplanations: [
          'This applies only the distance factor (22.5 μN divided by 4) and leaves out the fourfold increase that comes from doubling both charges.',
          'This doubles the force once, as if only one sphere’s charge had doubled, and then divides by 4 for the distance. Both charges double, so the charge factor is 4.',
          'Correct. The charge factor is 2 × 2 = 4 and the distance factor is 1/4 relative to the 24.0 cm row, so the force equals that row’s 22.5 μN.',
          'This uses the correct charge factor of 4 but divides by 2 for the doubled distance, treating the force as proportional to 1/r instead of 1/r².',
        ],
      },
      {
        kind: 'passage',
        module: 1,
        sirs: 2,
        skill: 'Counting transferred electrons (q = ne)',
        question: String.raw`During the first contact between spheres B and C in Experiment 2, approximately how many electrons were transferred, and in which direction? ($e = 1.6 \times 10^{-19}$ C)`,
        options: [
          String.raw`$3.8 \times 10^{10}$ electrons, from B to C`,
          String.raw`$3.8 \times 10^{10}$ electrons, from C to B`,
          String.raw`$7.5 \times 10^{10}$ electrons, from B to C`,
          String.raw`$7.5 \times 10^{10}$ electrons, from C to B`,
        ],
        correctAnswer: 1,
        explanation: String.raw`Identical conducting spheres share their total charge equally, so B and C each end with $(12 + 0)/2 = +6.0$ nC. The charge of B changes by 6.0 nC, which corresponds to $(6.0 \times 10^{-9}\ \text{C})/(1.6 \times 10^{-19}\ \text{C}) \approx 3.8 \times 10^{10}$ electrons. Only electrons move in a metal, and B becomes less positive, so B gains electrons that come from C.`,
        optionExplanations: [
          'The count is right, but the direction is reversed. B becomes less positive, so it must gain electrons, and C, which ends positive, must lose them.',
          'Correct. The change in the charge of B is 6.0 nC, or about 3.8 × 10¹⁰ elementary charges, and the positive sphere B draws those electrons from C.',
          'This divides the full 12 nC by e, counting from the starting charge instead of the 6.0 nC change, and it also sends the electrons the wrong way.',
          'The direction is right, but the count uses the full 12 nC. Only half of the charge of B is neutralized, so the change is 6.0 nC.',
        ],
      },
      {
        kind: 'passage',
        module: 2,
        sirs: 3,
        skill: 'Charge sharing by contact (experimental control)',
        question: 'Suppose sphere C had been left ungrounded between the first and second contacts of Experiment 2. Compared with the force recorded after the first contact, the force recorded after the second contact would have been:',
        options: ['zero.', 'one-half as large.', 'the same.', 'twice as large.'],
        correctAnswer: 2,
        explanation:
          'After the first contact, B and C each carry half of the original charge of B. If C is not discharged, the two spheres already hold equal charges when they touch again, so the equal split of their total leaves each unchanged. The charge of B, and with it the force on A, is the same as after the first contact. Grounding C restores it to neutral so that every contact halves the charge of B.',
        optionExplanations: [
          'A zero force would require B to lose all of its charge. Touching an identical sphere that carries an equal charge of the same sign removes none of it.',
          'This is the result in Table 2, where C is grounded first so that B shares its charge with a neutral sphere. An ungrounded C already carries as much charge as B.',
          'Correct. B and C hold equal charges after the first contact, so a second contact splits the same total equally again and nothing changes.',
          'This assumes the charge that C took in the first contact returns to B. With equal charges on identical spheres there is no net transfer in either direction.',
        ],
      },
      {
        kind: 'passage',
        module: 4,
        sirs: 2,
        skill: 'Superposition of forces on a line',
        question: String.raw`In a further run, sphere C is given a charge of $-12$ nC and held on the same vertical line with its center 24.0 cm above the center of A, while B ($+12$ nC) remains 12.0 cm above A ($+12$ nC). Based on Table 1, what is the magnitude of the net electric force on A?`,
        options: ['45.0 μN', '67.5 μN', '90.0 μN', '112.5 μN'],
        correctAnswer: 1,
        explanation:
          'Each force on A is found as if the other sphere were absent. B has the charge and the separation of the 12.0 cm row, so it repels A downward with 90.0 μN. C has the same size of charge at 24.0 cm, so it exerts 22.5 μN, and because its charge is opposite to that of A, it attracts A upward. The forces are opposite, so the net force is 90.0 − 22.5 = 67.5 μN, downward.',
        optionExplanations: [
          'This subtracts 45.0 μN for sphere C, halving the 12.0 cm force for twice the distance. The force falls as 1/r², so C exerts 22.5 μN.',
          'Correct. B pushes A down with 90.0 μN and C pulls A up with 22.5 μN, so the net force is their difference.',
          'This is the force from B alone. A sphere placed between two others does not screen them from each other, so the pull of C still acts on A.',
          'This adds the two magnitudes. B repels A downward and C attracts A upward, so the forces point in opposite directions and partly cancel.',
        ],
      },
      {
        kind: 'passage',
        module: 3,
        sirs: 4,
        skill: "Coulomb's law (dependence on one charge, from data)",
        question: 'Which conclusion about the force $F$ on sphere A and the charge $q_B$ of sphere B is supported by Table 2?',
        options: [
          String.raw`$F$ is proportional to $q_B^2$, because $F$ is quartered each time $q_B$ is halved.`,
          String.raw`$F$ is proportional to $q_B^2$, because $F$ is halved each time $q_B$ is quartered.`,
          String.raw`$F$ is proportional to $q_B$, because $F$ falls by the same amount at each contact.`,
          String.raw`$F$ is proportional to $q_B$, because $F$ is halved each time $q_B$ is halved.`,
        ],
        correctAnswer: 3,
        explanation: String.raw`Each contact with the neutral, identical sphere C leaves B with half of its charge, while the charge of A and the separation stay fixed. Table 2 shows $F$ falling from 90.0 to 45.0 to 22.5 to 11.3 μN, a factor of one-half at every contact. A quantity that halves whenever $q_B$ halves is directly proportional to $q_B$, as Coulomb's law predicts when only one of the two charges changes.`,
        optionExplanations: [
          'F is quartered only after two contacts (90.0 to 22.5 μN), by which point the charge of B has itself been quartered. One halving of the charge halves the force.',
          'A contact with an identical neutral sphere halves the charge of B; it does not quarter it. The force and the charge fall by the same factor.',
          'The conclusion is right, but the description of the data is not. F falls by 45.0, then 22.5, then 11.2 μN: the same fraction each time, not the same amount.',
          'Correct. Each contact halves the charge of B and Table 2 shows F halving each time, so F is directly proportional to the charge of B.',
        ],
      },
    ],
  },

  /* ═══════════════════════════ Part 2: electric fields ═══════════════════════════ */
  {
    id: 'pp-mcat-es2-a',
    lessonKey: 'mcat-es2',
    slot: 1,
    title: 'Electrostatic Droplet Deflection in a Cell Sorter',
    blocks: [
      {
        text: String.raw`Fluorescence-activated cell sorters separate cells one at a time by steering electrically charged droplets. A saline suspension of cells leaves a vibrating nozzle as a jet 50 μm in diameter that travels downward at speed $v = 10\ \text{m/s}$ and breaks into uniform droplets of mass $m = 4.0 \times 10^{-10}\ \text{kg}$ whose centers are $s = 0.20\ \text{mm}$ apart (Figure 1). Most droplets contain no cell. The instrument is adjusted so that a droplet that does contain a cell holds a single cell near its center.`,
      },
      {
        text: String.raw`The saline is a good conductor. When an optical detector upstream identifies a cell of interest, a brief voltage pulse is applied to the jet at the instant the droplet holding that cell breaks away, which leaves the droplet with a net charge of magnitude $q = 4.0 \times 10^{-13}\ \text{C}$. The polarity of the pulse sets the sign of the charge, and no pulse is applied when other droplets form.`,
      },
      {
        figure: {
          label: 'Figure 1',
          caption: 'Path of the droplets through the deflection plates (not to scale). Inset: two successive droplets, A and B, of opposite charge, with point P midway between their centers',
          svg: sorterSvg,
          alt: 'Droplets fall in a vertical line at speed v from a vibrating nozzle and pass between two vertical parallel plates, a positively charged plate on the left and a negatively charged plate on the right, of length L equal to 4.0 centimeters and separated by d equal to 2.0 centimeters. Between the plates some droplets curve to the left and some to the right, then travel in straight lines toward separate collection tubes, while the rest fall toward a center tube. The sideways displacement at the lower edge of the plates is labeled x. An inset shows droplet A with charge plus q directly above droplet B with charge minus q, their centers s equal to 0.20 millimeters apart, with point P midway between them.',
        },
      },
      {
        text: String.raw`The droplets then fall between two vertical parallel plates of length $L = 4.0\ \text{cm}$ that are separated by $d = 2.0\ \text{cm}$. A potential difference $\Delta V$ maintained across the plates produces a horizontal electric field that is uniform between the plates and negligible elsewhere. The design is intended to steer each droplet that holds a selected cell into one of two side collection tubes, according to the polarity of its charging pulse, and to pass all other droplets to a central tube. During the few milliseconds that a droplet spends between the plates, gravity changes its downward speed by less than 1%, so this speed is treated as constant.`,
      },
      {
        text: String.raw`To calibrate the instrument, the researchers photographed the droplets under stroboscopic illumination and measured the horizontal displacement $x$ of the charged droplets at the lower edge of the plates for four values of $\Delta V$ (Table 1). The plates and collection tubes were enclosed in a grounded metal housing.`,
      },
      {
        figure: {
          label: 'Table 1',
          caption: 'Horizontal displacement of charged droplets at the lower edge of the plates',
          table: ['| $\\Delta V$ (kV) | $x$ (mm) |', '|:---:|:---:|', '| 2.0 | 0.80 |', '| 4.0 | 1.6 |', '| 6.0 | 2.4 |', '| 8.0 | 3.2 |'].join('\n'),
        },
      },
    ],
    questions: [
      {
        kind: 'passage',
        module: 4,
        sirs: 2,
        skill: 'Uniform field: E = ΔV/d and a = qE/m',
        question: String.raw`When $\Delta V = 6.0$ kV, what is the magnitude of the horizontal acceleration of a charged droplet between the plates?`,
        options: [String.raw`$3.0\ \text{m/s}^2$`, String.raw`$30\ \text{m/s}^2$`, String.raw`$300\ \text{m/s}^2$`, String.raw`$3000\ \text{m/s}^2$`],
        correctAnswer: 2,
        explanation: String.raw`The field is $E = \Delta V/d = (6.0 \times 10^3\ \text{V})/(0.020\ \text{m}) = 3.0 \times 10^5\ \text{V/m}$. The force on the droplet is $F = qE = (4.0 \times 10^{-13})(3.0 \times 10^5) = 1.2 \times 10^{-7}$ N, and the acceleration is $a = F/m = (1.2 \times 10^{-7})/(4.0 \times 10^{-10}) = 300\ \text{m/s}^2$.`,
        optionExplanations: [
          'This leaves the plate separation as 2.0 in centimeters, which gives a field of 3.0 × 10³ V/m, 100 times too small.',
          'This converts 2.0 cm to 0.20 m instead of 0.020 m, which makes the field and the acceleration 10 times too small.',
          'Correct. E = 6000 V / 0.020 m = 3.0 × 10⁵ V/m, and qE/m = (4.0 × 10⁻¹³ × 3.0 × 10⁵) / (4.0 × 10⁻¹⁰) = 300 m/s².',
          'This converts 2.0 cm to 0.0020 m, the value for 2.0 mm, which makes the field and the acceleration 10 times too large.',
        ],
      },
      {
        kind: 'passage',
        module: 4,
        sirs: 4,
        skill: 'Motion in a uniform field (interpreting data)',
        question: 'Which statement best describes the results in Table 1?',
        options: [
          String.raw`$x$ is proportional to $\Delta V$, because the acceleration rises with the field while the transit time stays fixed.`,
          String.raw`$x$ is proportional to $\Delta V$, because the transit time rises with the field while the acceleration stays fixed.`,
          String.raw`$x$ is proportional to $\Delta V^2$, because the acceleration and the transit time both rise with the field.`,
          String.raw`$x$ is proportional to $\sqrt{\Delta V}$, because the sideways speed at the exit rises as the square root of the field.`,
        ],
        correctAnswer: 0,
        explanation: String.raw`In Table 1, $x$ rises by 0.80 mm for every 2.0 kV and $x/\Delta V$ is constant at 0.40 mm/kV, so $x$ is directly proportional to $\Delta V$. This is what constant sideways acceleration predicts: $x = \frac{1}{2}at^2$ with $a = q\Delta V/(md)$. The time between the plates, $t = L/v$, depends only on the plate length and the downward speed, which the horizontal field does not change.`,
        optionExplanations: [
          'Correct. Doubling ΔV doubles x in every row, and a = qΔV/(md) doubles while t = L/v is set by the unchanged downward motion.',
          'The proportionality is right, but the reason is reversed. The field is horizontal, so it cannot change the time taken to fall the length of the plates; it changes the acceleration.',
          'From 2.0 kV to 4.0 kV the displacement doubles; it does not quadruple. The transit time is fixed by the downward speed, so only the acceleration grows.',
          'Quadrupling ΔV from 2.0 kV to 8.0 kV multiplies x by 4, not by 2. The sideways exit speed is at, which rises in direct proportion to the field.',
        ],
      },
      {
        kind: 'passage',
        module: 2,
        sirs: 2,
        skill: 'Field superposition between opposite charges',
        question: String.raw`What is the magnitude of the net electric field that droplets A and B in the inset of Figure 1 produce at point P? ($k = 9.0 \times 10^9\ \text{N·m}^2/\text{C}^2$)`,
        options: ['0 N/C', String.raw`$1.8 \times 10^5$ N/C`, String.raw`$3.6 \times 10^5$ N/C`, String.raw`$7.2 \times 10^5$ N/C`],
        correctAnswer: 3,
        explanation: String.raw`Point P is $0.10\ \text{mm} = 1.0 \times 10^{-4}$ m from each droplet. Each droplet alone produces a field of $kq/r^2 = (9.0 \times 10^9)(4.0 \times 10^{-13})/(1.0 \times 10^{-4})^2 = (3.6 \times 10^{-3})/(1.0 \times 10^{-8}) = 3.6 \times 10^5$ N/C. The field of the positive droplet A points away from A, toward B, and the field of the negative droplet B points toward B. Both point the same way, so they add to $7.2 \times 10^5$ N/C.`,
        optionExplanations: [
          'The fields would cancel at the midpoint of two equal charges of the same sign. Between opposite charges both fields point toward the negative charge, so they add.',
          'This uses the full 0.20 mm separation as the distance from each droplet to P, giving 9.0 × 10⁴ N/C from each. P is 0.10 mm from each droplet.',
          'This is the field of one droplet alone at 0.10 mm. The second droplet contributes an equal field in the same direction.',
          'Correct. Each droplet produces 3.6 × 10⁵ N/C at P, and between opposite charges the two fields point the same way and add.',
        ],
      },
      {
        kind: 'passage',
        module: 3,
        sirs: 1,
        skill: 'Field inside a conductor (shielding)',
        question: String.raw`A cell rides at the center of a charged droplet that is passing between the plates with $\Delta V = 6.0$ kV. What is the electric field at the position of the cell?`,
        options: [
          'Zero, because the fields of the two plates cancel on the midline between them.',
          'Zero, because the saline droplet is a conductor in electrostatic equilibrium.',
          String.raw`$3.0 \times 10^5$ N/C, because the field between the plates is the same at every point.`,
          String.raw`$3.0 \times 10^5$ N/C, because the excess charge of the droplet lies only on its surface.`,
        ],
        correctAnswer: 1,
        explanation:
          'The passage states that the saline is a good conductor. The mobile ions of a conductor rearrange until the field inside it is zero, and any excess charge sits on its outer surface. The interior of the droplet is therefore shielded both from the field of the plates and from the field of the droplet’s own charge, and the cell at its center experiences no electric field.',
        optionExplanations: [
          'The field is zero, but not for this reason. Between oppositely charged plates the two plates’ fields point the same way and add; they cancel only outside the plates.',
          'Correct. Charge in the conducting saline shifts until the field inside the droplet vanishes, so the interior is shielded from the field of the plates.',
          'The field is uniform in the open space between the plates, but it does not extend into a conductor placed there. Inside the droplet the field is zero.',
          'The excess charge does lie on the surface, but that is part of why the interior field is zero. Surface charge on a conductor produces no field inside it.',
        ],
      },
      {
        kind: 'passage',
        module: 1,
        sirs: 3,
        skill: 'Force on a charge in a field (F = qE), control experiment',
        question: String.raw`The researchers wished to confirm that the displacement $x$ was caused by the electric force on the net charge of each droplet and not by air currents between the plates. Which additional experiment would best test this?`,
        options: [
          String.raw`Repeating the measurements with the polarity of both the charging pulse and $\Delta V$ reversed`,
          String.raw`Repeating the measurements with the jet speed increased and $\Delta V$ unchanged`,
          String.raw`Repeating the measurements with the charging pulse switched off and $\Delta V$ unchanged`,
          String.raw`Repeating the measurements with longer deflection plates and $\Delta V$ unchanged`,
        ],
        correctAnswer: 2,
        explanation: String.raw`The electric force is $F = qE$, so a droplet with no net charge feels no electric force even though the field is still present. With the charging pulse off and the plates still energized, the electric explanation predicts $x = 0$, whereas air currents would deflect the uncharged droplets as before. This is the only listed change for which the two explanations predict different results.`,
        optionExplanations: [
          'Reversing the sign of the charge and the direction of the field leaves the force qE unchanged, so the droplets would be displaced the same way under either explanation.',
          'A faster jet spends less time between the plates, which would reduce the displacement whether it is caused by the field or by moving air.',
          'Correct. Uncharged droplets feel no force from the field, so they should fall straight if the displacement is electric and should still drift if it is caused by air currents.',
          'Longer plates give the droplets more time to be pushed sideways, which would increase the displacement under either explanation.',
        ],
      },
      {
        kind: 'pseudo-discrete',
        module: 3,
        sirs: 1,
        skill: 'Shielding by a hollow conductor',
        question: 'Which statement best explains why the deflection plates and collection tubes of a cell sorter are enclosed in a grounded metal housing?',
        options: [
          'A closed metal shell keeps electric fields from outside sources out of the space it encloses.',
          'A closed metal shell keeps the field between the plates uniform all the way to the plate edges.',
          'A grounded metal shell removes the net charge from each droplet that passes through it.',
          'A grounded metal shell prevents charged droplets inside it from exerting forces on one another.',
        ],
        correctAnswer: 0,
        explanation:
          'A hollow conductor shields its interior. Charges on the metal rearrange, with the lines of any outside field ending on the outer surface, so no outside field reaches the enclosed space. Stray fields from nearby equipment or charged surfaces therefore cannot add to the field of the plates and disturb the droplet paths.',
        optionExplanations: [
          'Correct. Field lines from outside sources end on charges on the outer surface of the metal, so the enclosed region is shielded from them.',
          'The housing does not reshape the field of the plates. The field still weakens and spreads at the plate edges whether or not the plates are enclosed.',
          'A droplet is discharged only if it touches a grounded conductor. Droplets falling through the housing never touch it, so they keep their charge.',
          'Shielding blocks fields from outside the shell. Charges that are both inside the shell still exert Coulomb forces on each other.',
        ],
      },
    ],
  },

  /* ═══════════════════════════ Part 3: electric potential ═══════════════════════════ */
  {
    id: 'pp-mcat-es3-a',
    lessonKey: 'mcat-es3',
    slot: 1,
    title: 'Electron Acceleration in a Mammography X-ray Tube',
    blocks: [
      {
        text: String.raw`X-rays for mammography are produced by stopping fast electrons in a metal target. In the tube shown in Figure 1, a heated filament, the cathode, releases electrons with negligible kinetic energy into an evacuated glass envelope. The cathode is held at an electric potential of $-30$ kV, and a tungsten anode 1.2 cm away is grounded (0 V). The potential difference between the anode and the cathode is called the tube voltage. The electric field between the two electrodes is approximately uniform. Point P lies on the path of the beam, 0.40 cm from the cathode.`,
      },
      {
        figure: {
          label: 'Figure 1',
          caption: 'Schematic of the X-ray tube. Electrons released at the cathode travel through point P to the anode',
          svg: tubeSvg,
          alt: 'Inside an evacuated glass envelope, a cathode on the left is connected to minus 30 kilovolts and a tungsten anode on the right is connected to ground at 0 volts. The facing surfaces of the two electrodes are 1.2 centimeters apart. A dashed arrow shows the electron beam running from the cathode to the anode through point P, which is 0.40 centimeters from the cathode. X-rays leave the face of the anode.',
        },
      },
      {
        text: String.raw`Electrons that reach the anode are slowed and deflected by tungsten nuclei, each of charge $+74e$, and part of the kinetic energy they lose is emitted as X-ray photons. A single electron can give up any fraction of its kinetic energy to one photon. The photons therefore have a continuous range of energies up to a maximum, $E_{\max}$, that is equal to the kinetic energy with which the electrons arrive at the anode. Less than 1% of the energy of the beam is converted to X-rays, and the remainder heats the anode.`,
      },
      {
        text: String.raw`To characterize the tube, a technician recorded the continuous X-ray spectrum at two tube voltages other than the one shown in Figure 1, Setting 1 and Setting 2, using the same beam current and the same electrode separation at both settings (Figure 2). The detector viewed the anode through a thin beryllium window that transmits photons with energies above about 5 keV. The narrow emission lines characteristic of tungsten are omitted from Figure 2.`,
      },
      {
        figure: {
          label: 'Figure 2',
          caption: 'Continuous X-ray spectra recorded at two tube voltages',
          chart: {
            title: 'Figure 2',
            kind: 'line',
            xLabel: 'Photon energy',
            xUnit: 'keV',
            yLabel: 'Relative intensity',
            xValues: [8, 12, 16, 20, 24, 28, 32, 36],
            yValues: [8, 4, 0, 0, 0, 0, 0, 0],
            seriesLabel: 'Setting 1',
            comparisonSeries: [{ label: 'Setting 2', yValues: [24, 20, 16, 12, 8, 4, 0, 0] }],
            hidePointLabels: true,
          },
        },
      },
      {
        text: String.raw`At the tube voltages used, the electrons reach less than 40% of the speed of light, and their kinetic energy is given by $\frac{1}{2}mv^2$ to within about 10%.`,
      },
    ],
    questions: [
      {
        kind: 'passage',
        module: 3,
        sirs: 2,
        skill: 'E = ΔV/d and field direction',
        question: 'What are the magnitude and the direction of the electric field between the electrodes in Figure 1?',
        options: [
          String.raw`$2.5 \times 10^4$ V/m, directed from the anode toward the cathode`,
          String.raw`$2.5 \times 10^4$ V/m, directed from the cathode toward the anode`,
          String.raw`$2.5 \times 10^6$ V/m, directed from the anode toward the cathode`,
          String.raw`$2.5 \times 10^6$ V/m, directed from the cathode toward the anode`,
        ],
        correctAnswer: 2,
        explanation: String.raw`For a uniform field, $E = \Delta V/d = (3.0 \times 10^4\ \text{V})/(0.012\ \text{m}) = 2.5 \times 10^6$ V/m. The field points from high potential to low potential, that is, from the anode at 0 V toward the cathode at $-30$ kV.`,
        optionExplanations: [
          'The direction is right, but dividing 30,000 V by 1.2 leaves the separation in centimeters. In meters the separation is 0.012 m, which gives a field 100 times larger.',
          'This leaves the separation in centimeters and also points the field along the motion of the electrons. The field points toward lower potential, opposite to the force on a negative charge.',
          'Correct. E = 30,000 V / 0.012 m = 2.5 × 10⁶ V/m, directed from the higher potential (anode, 0 V) toward the lower potential (cathode, −30 kV).',
          'The magnitude is right, but this is the direction of the force on the electrons. The field points from high to low potential, from the anode toward the cathode.',
        ],
      },
      {
        kind: 'pseudo-discrete',
        module: 2,
        sirs: 1,
        skill: 'Potential and potential energy: which way a charge moves',
        question: 'An electron released from rest in an electric field moves toward a region of:',
        options: [
          'higher electric potential, and its electric potential energy decreases.',
          'higher electric potential, and its electric potential energy increases.',
          'lower electric potential, and its electric potential energy decreases.',
          'lower electric potential, and its electric potential energy increases.',
        ],
        correctAnswer: 0,
        explanation: String.raw`Any charge released from rest moves so that its potential energy $U = qV$ decreases, since the energy lost becomes kinetic energy. For an electron $q$ is negative, so $U$ decreases when $V$ increases. The electron therefore moves toward higher potential, as the electrons in an X-ray tube do when they travel from the cathode to the anode.`,
        optionExplanations: [
          'Correct. With a negative charge, U = qV falls as V rises, so a free electron moves toward higher potential and loses potential energy as it speeds up.',
          'The direction is right, but a charge released from rest cannot gain potential energy. Its potential energy falls as its kinetic energy grows.',
          'This is the behavior of a positive charge. A negative charge at lower potential has higher potential energy, so an electron does not move that way on its own.',
          'Moving toward lower potential would raise an electron’s potential energy, which a charge starting from rest cannot do without an outside agent.',
        ],
      },
      {
        kind: 'passage',
        module: 3,
        sirs: 2,
        skill: 'Potential across a uniform field and work',
        question: 'What is the kinetic energy of an electron as it passes point P in Figure 1?',
        options: ['3.3 keV', '10 keV', '20 keV', '30 keV'],
        correctAnswer: 1,
        explanation: String.raw`In a uniform field the potential changes steadily with distance. P is $0.40/1.2 = 1/3$ of the way from the cathode to the anode, so the potential there is one-third of 30 kV above that of the cathode: $-30 + 10 = -20$ kV. The electron starts from rest and has crossed a potential difference of 10 kV, so its kinetic energy is $e(10\ \text{kV}) = 10$ keV.`,
        optionExplanations: [
          'This multiplies 30 keV by (1/3)², as if the energy gained grew with the square of the distance. In a uniform field the force is constant, so the energy gained is proportional to the distance.',
          'Correct. P is one-third of the way across the gap, so the electron has crossed one-third of the 30 kV and has gained 10 keV.',
          'This uses the size of the potential at P, 20 kV, or the potential difference still ahead of the electron. The energy gained comes from the 10 kV already crossed.',
          'This is the kinetic energy at the anode, after the electron has crossed the full 30 kV. At P it has crossed only one-third of the gap.',
        ],
      },
      {
        kind: 'passage',
        module: 4,
        sirs: 4,
        skill: 'Energy conservation: speed and accelerating voltage',
        question: 'Based on Figure 2, the speed of the electrons arriving at the anode at Setting 2 is approximately what multiple of their speed at Setting 1?',
        options: ['0.50', '0.71', '1.4', '2.0'],
        correctAnswer: 2,
        explanation: String.raw`The spectra fall to zero at 16 keV for Setting 1 and 32 keV for Setting 2. Since $E_{\max}$ equals the kinetic energy of the arriving electrons, the kinetic energy doubles from Setting 1 to Setting 2. Kinetic energy is $\frac{1}{2}mv^2$, so the speed is proportional to the square root of the kinetic energy and rises by a factor of $\sqrt{2} \approx 1.4$.`,
        optionExplanations: [
          'This takes the speed to be proportional to the kinetic energy and also inverts the comparison. Setting 2 has the higher cutoff, so its electrons are faster.',
          'This uses the correct square root but inverts the comparison. Setting 2 has the higher cutoff energy, 32 keV against 16 keV, so its electrons arrive faster.',
          'Correct. The cutoff energies of 16 keV and 32 keV show that the kinetic energy doubles, and speed varies as the square root of kinetic energy.',
          'This takes the speed to be proportional to the kinetic energy. Doubling the kinetic energy multiplies the speed by √2, because the energy depends on v².',
        ],
      },
      {
        kind: 'passage',
        module: 1,
        sirs: 2,
        skill: 'Potential energy of a pair of charges (sign and 1/r)',
        question: String.raw`A beam electron inside the anode passes $1.0 \times 10^{-11}$ m from the center of a tungsten nucleus. What is the electric potential energy of the electron and nucleus pair at that separation? ($ke^2 = 2.3 \times 10^{-28}\ \text{J·m}$)`,
        options: [String.raw`$-1.7 \times 10^{-4}$ J`, String.raw`$-1.7 \times 10^{-15}$ J`, String.raw`$-2.3 \times 10^{-17}$ J`, String.raw`$+1.7 \times 10^{-15}$ J`],
        correctAnswer: 1,
        explanation: String.raw`The potential energy of two point charges is $U = kq_1q_2/r$, with the signs of the charges included. Here $q_1 = +74e$ and $q_2 = -e$, so $U = -74ke^2/r = -(74)(2.3 \times 10^{-28}\ \text{J·m})/(1.0 \times 10^{-11}\ \text{m}) \approx -1.7 \times 10^{-15}$ J. The energy is negative because the charges are unlike.`,
        optionExplanations: [
          'This divides by r² instead of r, which is the form of the force law. Potential energy varies as 1/r.',
          'Correct. U = −(74)(2.3 × 10⁻²⁸)/(1.0 × 10⁻¹¹) ≈ −1.7 × 10⁻¹⁵ J, negative because the electron and the nucleus have opposite charges.',
          'This leaves out the factor of 74, treating the nucleus as a single charge +e. The passage gives the charge of a tungsten nucleus as +74e.',
          'The size is right, but the sign of the electron’s charge has been dropped. A positive and a negative charge have negative potential energy.',
        ],
      },
      {
        kind: 'passage',
        module: 4,
        sirs: 3,
        skill: 'Kinetic energy depends on ΔV, not on the gap (experimental design)',
        question: String.raw`The technician proposes that $E_{\max}$ is determined by the tube voltage alone and not by the strength of the electric field between the electrodes. Which additional measurement would best test this proposal?`,
        options: [
          'Recording spectra at one electrode separation with several tube voltages',
          'Recording spectra at one tube voltage with several beam currents',
          'Recording spectra at one tube voltage with several anode metals',
          'Recording spectra at one tube voltage with several electrode separations',
        ],
        correctAnswer: 3,
        explanation: String.raw`The field between the electrodes is $\Delta V/d$, so changing the separation at a fixed tube voltage changes the field strength while leaving the voltage constant. If $E_{\max}$ is unchanged, it depends on the voltage alone. Energy conservation predicts exactly this: an electron released from rest gains kinetic energy $e\Delta V$ whatever the distance over which it is accelerated.`,
        optionExplanations: [
          'With the separation fixed, the voltage and the field strength change together, so this cannot show which of the two sets the maximum energy. It also repeats what Figure 2 already shows.',
          'The beam current changes how many electrons arrive each second. It changes neither the voltage nor the field, so it cannot separate their effects.',
          'A different anode metal changes the nuclei that stop the electrons, not the voltage or the field that accelerates them.',
          'Correct. Changing the separation at constant voltage varies the field ΔV/d alone, so an unchanged maximum energy would show that the voltage sets it.',
        ],
      },
    ],
  },
]
