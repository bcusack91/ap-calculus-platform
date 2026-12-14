import type { PartPassage } from './types'
import { ARR, ARROW, CIRC, G, LINE, PANEL_AT, PATH, SVG_OPEN, T, TAG, fieldPath, nearAny, pointField, traceLine } from '../../deck-figures/mcat-cp-electrostatics'

/**
 * End-of-part practice passages for the Electrostatics series (slot 1 here; the slot 2 set is described above its figures, further down).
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

/* ═══════════════ Slot 2 figures (shown when a student repeats the part) ═══════════════
 *
 *   mcat-es1  ion repulsion in a potassium channel   (molecular model + blocker experiment)
 *   mcat-es2  the dipole field of a weakly electric fish   (field map + field measurements)
 *   mcat-es3  Coulomb explosion imaging of chlorine   (equipotential map + energy data)
 *
 *   es1  ke²/(2d)² = 2.3 × 10⁻²⁸ / (0.60 × 10⁻⁹)² = 6.4 × 10⁻¹⁰ N; block time × [K⁺] ≈ 400 mM·s in every row (390, 410, 380, 400: slight scatter);
 *        zero force between K⁺ (S1) and Ba²⁺ (S4) at 3d/(1 + √2) = 1.24d from S1.
 *   es2  E ∝ 1/r³ on the bisector: 432, 54, 16, 2.0 mV/m at 10, 20, 30, 60 cm.
 *   es3  ke²/r = 1.44 eV·nm / 0.20 nm = 7.2 eV, times the product of the charge numbers (1, 2, 4);
 *        equipotentials 500 V per 4.0 cm, so E = 1.25 × 10⁴ V/m.
 */

/* ── es1 (slot 2): the selectivity filter of a potassium channel ────────── */

const SITE_Y = [100, 140, 180, 220] // S1 … S4
const K_ION = (y: number) => G('accent-2', `${CIRC(320, y, 15, 2.5, 0.22)}${T(320, y + 5, 13, 'K⁺', 'middle', '700')}`)
const WALL = (d: string) => `<path d="${d}" fill="currentColor" fill-opacity="0.14" stroke="currentColor" stroke-width="2"/>`

const channelSvg = `${SVG_OPEN} viewBox="0 0 640 420">
${G('muted', `${RECT(30, 70, 160, 260, 4, 0.07, 1.5)}${RECT(450, 70, 160, 260, 4, 0.07, 1.5)}${LINE(352, 275, 452, 275, 1.5, true)}`)}
${WALL('M190 70 L298 70 L298 240 Q262 275 298 312 L298 330 L190 330 Z')}
${WALL('M450 70 L342 70 L342 240 Q378 275 342 312 L342 330 L450 330 Z')}
${[1, 3].map((i) => CIRC(320, SITE_Y[i], 15, 1.5, 0, true)).join('')}
${K_ION(SITE_Y[0])}${K_ION(SITE_Y[2])}
${SITE_Y.map((y, i) => T(354, y + 5, 15, `S${i + 1}`, 'start', '700')).join('')}
${VDIM(272, SITE_Y[2], SITE_Y[3])}
${T(260, 205, 17, 'd', 'end', '700')}
${PATH('M428 84 L436 84 L436 236 L428 236', 2)}
${T(462, 156, 14, 'selectivity')}
${T(462, 174, 14, 'filter')}
${T(460, 280, 14, 'cavity')}
${T(238, 116, 14, 'channel', 'middle')}
${T(238, 134, 14, 'protein', 'middle')}
${T(110, 205, 14, 'lipid bilayer', 'middle')}
${T(320, 40, 15, 'extracellular solution', 'middle', '700')}
${T(320, 372, 15, 'cytoplasm', 'middle', '700')}
</svg>`

/* ── es2 (slot 2): dipole field of the electric organ of a fish ─────────── */

const POLES = [
  { x: 330, y: 200, q: 1 },
  { x: 410, y: 200, q: -1 },
] as const
const fishField = pointField(POLES)
const FISH_BOX = [14, 14, 626, 386] as const
const nearPole = nearAny(POLES, 13)
const fishLines = [15, 45, 75, 105, 135, 165, 195, 225, 255, 285, 315, 345]
  .map((deg) => {
    const a = (deg * Math.PI) / 180
    // Lines leaving the positive pole, traced along the field.
    const out = traceLine(fishField, 330 + 14 * Math.cos(a), 200 + 14 * Math.sin(a), 1, FISH_BOX, nearPole)
    const [lx, ly] = out[out.length - 1]
    const closed = Math.hypot(lx - 410, ly - 200) < 20
    // A line that leaves the frame has a mirror image that enters the negative pole: trace it backward.
    const back = closed ? [] : traceLine(fishField, 410 - 14 * Math.cos(a), 200 + 14 * Math.sin(a), -1, FISH_BOX, nearPole).reverse()
    return `${fieldPath(out, 'arr-pp-es2b', closed ? (out.length > 60 ? 0.66 : 0.5) : 0.45, 1.6)}${back.length ? fieldPath(back, 'arr-pp-es2b', 0.55, 1.6) : ''}`
  })
  .join('')

const fishSvg = `${SVG_OPEN} viewBox="0 0 640 400">
${G('muted', `<path d="M60 200 Q104 146 230 156 Q356 168 442 192 L480 164 L472 200 L480 236 L442 208 Q356 232 230 244 Q104 254 60 200 Z" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-width="2"/><circle cx="100" cy="191" r="4" fill="currentColor"/>`)}
${G('accent', `<defs>${ARROW('arr-pp-es2b')}</defs>${fishLines}`)}
${G('accent-2', `${CIRC(330, 200, 12, 2.5, 0.25)}${T(330, 206, 18, '+', 'middle', '700')}`)}
${G('accent', `${CIRC(410, 200, 12, 2.5, 0.25)}${T(410, 206, 18, '−', 'middle', '700')}`)}
<circle cx="370" cy="96" r="4.5" fill="currentColor"/>
${TAG(388, 90, 16, 'P', 18)}
<circle cx="490" cy="200" r="4.5" fill="currentColor"/>
${TAG(506, 194, 16, 'X', 18)}
${HDIM(330, 410, 262)}
${TAG(370, 284, 16, 's', 16)}
${HDIM(410, 490, 302)}
${TAG(450, 324, 16, 's', 16)}
${TAG(104, 138, 15, 'head', 44)}
${TAG(498, 150, 15, 'tail', 34)}
</svg>`

/* ── es3 (slot 2): equipotentials between the plates of an ion spectrometer ── */

const EQ_X = [216, 320, 424] // 1500 V, 1000 V, 500 V: 104 px per 4.0 cm

const spectrometerSvg = `${SVG_OPEN} viewBox="0 0 640 330">
${G('muted', EQ_X.map((x) => LINE(x, 64, x, 256, 2, true)).join(''))}
${G('accent-2', RECT(100, 60, 12, 200, 2, 0.3))}
${G('accent', RECT(528, 60, 12, 200, 2, 0.3))}
${T(106, 44, 15, '+2000 V', 'middle', '700')}
${T(216, 44, 15, '1500 V', 'middle', '700')}
${T(320, 44, 15, '1000 V', 'middle', '700')}
${T(424, 44, 15, '500 V', 'middle', '700')}
${T(534, 44, 15, '0 V', 'middle', '700')}
<circle cx="320" cy="160" r="5" fill="currentColor"/>
${T(332, 154, 14, 'laser')}
${T(332, 171, 14, 'focus')}
${HDIM(216, 320, 286)}
${T(268, 310, 14, '4.0 cm', 'middle')}
${T(552, 156, 14, 'ion')}
${T(552, 173, 14, 'detector')}
${T(88, 165, 14, 'plate', 'end')}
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

  /* ═════════════ Part 1, slot 2: charge and Coulomb's law (on a repeat) ═════════════ */
  {
    id: 'pp-mcat-es1-b',
    lessonKey: 'mcat-es1',
    slot: 2,
    title: 'Ion Repulsion in the Selectivity Filter of a Potassium Channel',
    blocks: [
      {
        text: String.raw`Potassium channels let K⁺ ions cross a cell membrane at rates of about $1.0 \times 10^8$ ions per second through each open channel. The narrowest part of the channel, the selectivity filter, admits the ions only in single file. Crystal structures show four binding sites in the filter, S1 to S4, evenly spaced a distance $d = 0.30$ nm apart along the axis of the channel. S1 lies nearest the extracellular solution, and S4 lies nearest a water-filled cavity that opens to the cytoplasm (Figure 1).`,
      },
      {
        figure: {
          label: 'Figure 1',
          caption: 'Cross-section of a potassium channel, with K⁺ ions at sites S1 and S3 of the selectivity filter (not to scale)',
          svg: channelSvg,
          alt: 'A channel protein spans a lipid bilayer between the extracellular solution at the top and the cytoplasm at the bottom. A narrow selectivity filter runs down the upper part of the protein and holds four binding sites in a vertical line, labeled S1 at the top to S4 at the bottom, with neighboring sites a distance d apart. Potassium ions occupy S1 and S3, and S2 and S4 are empty. Below S4 the pore widens into a cavity that opens to the cytoplasm.',
        },
      },
      {
        text: String.raw`A conducting channel usually holds two K⁺ ions in its filter, at S1 and S3 or at S2 and S4, with a water molecule between them. According to the knock-on model, conduction is driven by the electric repulsion between ions: a K⁺ ion that enters the filter from the cavity pushes the ions ahead of it toward the extracellular solution. To estimate the forces involved, researchers treated each ion as a point charge and neglected the effect of the surrounding protein and water. For two charges of magnitude $e$, $ke^2 = 2.3 \times 10^{-28}\ \text{N·m}^2$.`,
      },
      {
        text: String.raw`The model was tested with barium. A Ba²⁺ ion is close to a K⁺ ion in size but carries a charge of $+2e$, and it binds so strongly at S4 that it stops conduction for seconds at a time. The researchers added Ba²⁺ at a low concentration to the solution on the cytoplasmic side of a membrane that contained a single channel, so that blocks were infrequent and each was caused by one Ba²⁺ ion. A block ended when the Ba²⁺ ion left the filter. The mean duration of the blocks was recorded at four K⁺ concentrations in the cytoplasmic solution, with the extracellular solution unchanged throughout (Table 1).`,
      },
      {
        figure: {
          label: 'Table 1',
          caption: 'Mean duration of Ba²⁺ blocks at four K⁺ concentrations in the cytoplasmic solution',
          table: ['| Cytoplasmic K⁺ concentration (mM) | Mean block duration (s) |', '|:---:|:---:|', '| 50 | 7.8 |', '| 100 | 4.1 |', '| 200 | 1.9 |', '| 400 | 1.0 |'].join('\n'),
        },
      },
    ],
    questions: [
      {
        kind: 'passage',
        module: 1,
        sirs: 2,
        skill: 'Charge of a number of ions (q = ne)',
        question: String.raw`At the conduction rate given in the passage, approximately how much charge passes through one open channel in 1.0 ms? ($e = 1.6 \times 10^{-19}$ C)`,
        options: [String.raw`$1.6 \times 10^{-17}$ C`, String.raw`$1.6 \times 10^{-14}$ C`, String.raw`$3.2 \times 10^{-14}$ C`, String.raw`$1.6 \times 10^{-11}$ C`],
        correctAnswer: 1,
        explanation: String.raw`In 1.0 ms, $(1.0 \times 10^8\ \text{ions/s})(1.0 \times 10^{-3}\ \text{s}) = 1.0 \times 10^5$ ions pass through the channel. Each K⁺ ion carries a charge of $+e$, so the charge is $q = ne = (1.0 \times 10^5)(1.6 \times 10^{-19}\ \text{C}) = 1.6 \times 10^{-14}$ C.`,
        optionExplanations: [
          'This takes 1.0 ms as 10⁻⁶ s, the value for a microsecond, which gives only 100 ions. A millisecond is 10⁻³ s, so 10⁵ ions pass.',
          'Correct. 10⁸ ions per second for 10⁻³ s is 10⁵ ions, and 10⁵ × 1.6 × 10⁻¹⁹ C = 1.6 × 10⁻¹⁴ C.',
          'This gives each ion a charge of 2e, which is the charge of Ba²⁺. A K⁺ ion is a potassium atom that has lost one electron, so it carries +e.',
          'This is the charge that passes in a full second, 10⁸ × 1.6 × 10⁻¹⁹ C. The time interval of 1.0 ms has been left out.',
        ],
      },
      {
        kind: 'pseudo-discrete',
        module: 2,
        sirs: 1,
        skill: 'Attraction of a neutral object (polarization)',
        question: 'A K⁺ ion in solution attracts a nearby water molecule, which has no net charge. Which statement best explains the attraction?',
        options: [
          'Electrons pass from the molecule to the ion, which leaves the two with opposite net charges.',
          'Charge is conserved only if a neutral neighbor of an ion takes on an equal and opposite charge.',
          'Positive charge in the molecule lies nearer the ion than negative charge, so repulsion is weaker.',
          'Negative charge in the molecule lies nearer the ion than positive charge, so attraction is stronger.',
        ],
        correctAnswer: 3,
        explanation:
          'A neutral object contains equal amounts of positive and negative charge, but the two need not be at the same distance from a nearby ion. Next to a positive ion, the negative charge of a water molecule sits closer to the ion and the positive charge sits farther away. The electric force weakens with distance, so the attraction on the nearer negative charge is larger than the repulsion on the farther positive charge, and the net force is an attraction.',
        optionExplanations: [
          'No charge is transferred. The molecule stays neutral, and an ion that gained electrons would become less positive, not oppositely charged to its neighbor.',
          'Conservation of charge fixes the total charge of an isolated system. It does not require a neutral object near an ion to acquire a net charge.',
          'Positive charge nearer a positive ion would be repelled more strongly than the farther negative charge is attracted, which would give a net repulsion.',
          'Correct. The nearer negative charge is attracted more strongly than the farther positive charge is repelled, so the neutral molecule feels a net attraction.',
        ],
      },
      {
        kind: 'passage',
        module: 3,
        sirs: 2,
        skill: "Coulomb's law (magnitude, unit conversion)",
        question: 'In the researchers’ model, what is the magnitude of the electric force that K⁺ ions at S1 and S3 exert on each other?',
        options: [String.raw`$6.4 \times 10^{-10}$ N`, String.raw`$1.3 \times 10^{-9}$ N`, String.raw`$2.6 \times 10^{-9}$ N`, String.raw`$5.1 \times 10^{-9}$ N`],
        correctAnswer: 0,
        explanation: String.raw`S1 and S3 are two site spacings apart, so $r = 2d = 0.60\ \text{nm} = 6.0 \times 10^{-10}$ m. Coulomb's law gives $F = ke^2/r^2 = (2.3 \times 10^{-28})/(6.0 \times 10^{-10})^2 = (2.3 \times 10^{-28})/(3.6 \times 10^{-19}) \approx 6.4 \times 10^{-10}$ N.`,
        optionExplanations: [
          'Correct. The ions are 2d = 6.0 × 10⁻¹⁰ m apart, and (2.3 × 10⁻²⁸)/(3.6 × 10⁻¹⁹) ≈ 6.4 × 10⁻¹⁰ N.',
          'This finds the force at one site spacing and halves it for twice the distance. The force varies as 1/r², so doubling the distance divides it by 4.',
          'This is the force between ions at neighboring sites, a distance d apart. S1 and S3 are separated by 2d.',
          'This doubles the force at one site spacing instead of reducing it. A larger separation gives a smaller force.',
        ],
      },
      {
        kind: 'passage',
        module: 4,
        sirs: 2,
        skill: 'Superposition: zero net force between like charges',
        question: 'During a block, a Ba²⁺ ion occupies S4 and a K⁺ ion occupies S1. In the researchers’ model, where on the axis of the filter would a second K⁺ ion experience no net electric force from these two ions?',
        options: ['Between S1 and S2', 'At S2', 'Between S2 and S3, closer to S2', 'Between S2 and S3, closer to S3'],
        correctAnswer: 2,
        explanation: String.raw`Both ions repel the second K⁺ ion, so the forces can cancel only between them, where the K⁺ at S1 pushes it toward S4 and the Ba²⁺ at S4 pushes it toward S1. The forces balance where $e/x^2 = 2e/(3d - x)^2$, with $x$ measured from S1, so $(3d - x)/x = \sqrt{2} \approx 1.4$ and $x \approx 1.2d$. That point is just beyond S2, which is at $x = d$, and short of the midpoint between S2 and S3 at $x = 1.5d$. A check without the square root gives the same result: at S2 the force from S1 is larger ($1/1^2$ against $2/2^2$), and at $1.5d$ the force from S4 is larger.`,
        optionExplanations: [
          'This squares the charge ratio instead of taking its square root, making the distance from S4 four times the distance from S1, which puts the point 0.6d from S1.',
          'This sets the ratio of the distances equal to the ratio of the charges, 2 to 1. Because the force varies as 1/r², the distance ratio is √2, and at S2 the push from S1 is still the larger one.',
          'Correct. The point lies between like charges, nearer the smaller one: about 1.2d from the K⁺ at S1 and 1.8d from the Ba²⁺ at S4.',
          'This places the balance point nearer the larger charge. Close to Ba²⁺ its force is larger on both counts, charge and distance, so the forces cannot balance there.',
        ],
      },
      {
        kind: 'passage',
        module: 3,
        sirs: 4,
        skill: 'Direction of the Coulomb force (interpreting data)',
        question: 'Which statement about the mean block duration is supported by Table 1 and the knock-on model?',
        options: [
          'It is roughly halved each time the K⁺ concentration doubles, as expected if Ba²⁺ leaves toward the extracellular solution.',
          'It is roughly halved each time the K⁺ concentration doubles, as expected if Ba²⁺ leaves toward the cavity.',
          'It is roughly quartered each time the K⁺ concentration doubles, as expected if Ba²⁺ leaves toward the extracellular solution.',
          'It is roughly quartered each time the K⁺ concentration doubles, as expected if Ba²⁺ leaves toward the cavity.',
        ],
        correctAnswer: 0,
        explanation:
          'In Table 1 the duration falls from 7.8 s to 4.1 s to 1.9 s to 1.0 s as the concentration rises from 50 to 100 to 200 to 400 mM. Each doubling divides the duration by about 2 (1.9, 2.2 and 1.9), and the product of the two columns stays near 400 mM·s. K⁺ ions from the cytoplasmic solution approach the Ba²⁺ ion at S4 through the cavity, on the side of the Ba²⁺ ion that faces away from the extracellular solution. Like charges repel along the line that joins them, so these ions push Ba²⁺ away from the cavity. More frequent arrivals would end a block sooner only if Ba²⁺ leaves toward the extracellular solution.',
        optionExplanations: [
          'Correct. Each doubling of the concentration divides the duration by about 2, and K⁺ ions arriving in the cavity repel Ba²⁺ away from the cavity, toward the extracellular solution.',
          'The trend is read correctly, but K⁺ ions that arrive in the cavity repel Ba²⁺ away from the cavity. If Ba²⁺ left by that route, more K⁺ there would lengthen the blocks.',
          'The direction is right, but each doubling of the concentration takes the duration from 7.8 to 4.1 to 1.9 to 1.0 s, about one-half each time. One-fourth would be an inverse-square dependence.',
          'Each doubling of the concentration roughly halves the duration; it does not quarter it. In addition, K⁺ ions arriving in the cavity push Ba²⁺ away from the cavity, not toward it.',
        ],
      },
      {
        kind: 'passage',
        module: 3,
        sirs: 3,
        skill: 'Electric repulsion at short range (control experiment)',
        question: 'The researchers attributed the shorter blocks at higher K⁺ concentrations to repulsion by K⁺ ions that enter the cavity behind the Ba²⁺ ion. Which additional experiment would best distinguish this explanation from the alternative that any increase in the ion content of the cytoplasmic solution shortens the blocks?',
        options: [
          'Repeating the measurements with a higher concentration of Ba²⁺ in the cytoplasmic solution',
          'Repeating the measurements with K⁺ added in equal amounts to the extracellular solution',
          'Repeating the measurements with the added K⁺ replaced by a cation too large to enter the cavity',
          'Repeating the measurements with a channel whose filter has two binding sites instead of four',
        ],
        correctAnswer: 2,
        explanation:
          'The two explanations differ only in whether the added cations must come close to the Ba²⁺ ion. A cation of the same charge that is too large to enter the cavity raises the ion content of the cytoplasmic solution by the same amount but cannot come within a few tenths of a nanometer of the Ba²⁺ ion at S4, where the repulsion is strong. If the blocks stay long, the shortening requires ions in the cavity, as the knock-on model holds. If they shorten as in Table 1, the ion content of the solution is responsible.',
        optionExplanations: [
          'More Ba²⁺ would make blocks more frequent, but each block is still caused by one Ba²⁺ ion. It does not separate the two explanations of what ends a block.',
          'This changes a second variable, the extracellular solution, at the same time as the first, so any change in the blocks could not be assigned to either cause.',
          'Correct. Such a cation raises the ion content of the solution without placing a charge in the cavity behind Ba²⁺, so the two explanations predict different results.',
          'A different filter changes the distances and the binding of every ion at once. It does not test whether the added ions must enter the cavity.',
        ],
      },
    ],
  },

  /* ═══════════════════ Part 2, slot 2: electric fields (on a repeat) ═══════════════════ */
  {
    id: 'pp-mcat-es2-b',
    lessonKey: 'mcat-es2',
    slot: 2,
    title: 'The Electric Field of a Weakly Electric Fish',
    blocks: [
      {
        text: String.raw`Weakly electric fish find prey and obstacles in dark or muddy water by producing an electric field and sensing how nearby objects alter it. In the elephantnose fish, a short electric organ near the tail emits brief discharges many times each second. At the peak of a discharge the organ can be modeled as an electric dipole: a positive charge at its front end and a negative charge of equal magnitude at its rear end, a short distance $s$ apart (Figure 1). Receptor cells spread over the skin respond to the strength of the electric field at the surface of the body.`,
      },
      {
        figure: {
          label: 'Figure 1',
          caption: 'Electric field lines at the peak of a discharge in the dipole model of the electric organ (not to scale). Point P lies on the line through the midpoint of the organ perpendicular to the body axis, and point X lies on the body axis a distance $s$ behind the negative pole',
          svg: fishSvg,
          alt: 'A fish is drawn in outline with its head at the left and its tail at the right. Near the tail, a positive pole and a negative pole lie on the body axis a distance s apart, with the positive pole nearer the head. Curved field lines leave the positive pole and end on the negative pole. Point P is above the midpoint between the poles, where the field line through it runs parallel to the body axis and points toward the tail. Point X is on the body axis behind the tail, a distance s beyond the negative pole.',
        },
      },
      {
        text: String.raw`An object near the fish changes the field at the skin beside it. Objects that conduct better than the water, such as a metal sphere or another animal, and objects that conduct worse, such as a stone, change it in opposite ways, which allows the fish to tell them apart.`,
      },
      {
        text: String.raw`To map the field, researchers recorded the discharges of a fish resting in a large tank with a small probe that reported the field at its tip. The probe was moved outward along the line through point P, and the peak magnitude $E$ of the field was measured at four distances $r$ from the midpoint of the organ, each much greater than $s$ (Table 1).`,
      },
      {
        figure: {
          label: 'Table 1',
          caption: 'Peak magnitude of the electric field at distance $r$ from the midpoint of the electric organ, along the line through point P',
          table: ['| $r$ (cm) | $E$ (mV/m) |', '|:---:|:---:|', '| 10 | 432 |', '| 20 | 54 |', '| 30 | 16 |', '| 60 | 2.0 |'].join('\n'),
        },
      },
      {
        text: String.raw`In a second experiment the researchers determined the weakest field to which the receptors respond. A fish was held at rest midway between two parallel metal plates, each much larger than the fish, that stood at opposite ends of the tank, facing each other. Between discharges of the fish, a potential difference was applied across the plates and increased in small steps until a change in the activity of the nerve fibers leading from the receptors was first recorded. The plates were 1.2 m apart, and the first response was recorded at a potential difference of 3.0 mV.`,
      },
    ],
    questions: [
      {
        kind: 'passage',
        module: 3,
        sirs: 3,
        skill: 'Conductors and insulators in a field (control experiment)',
        question: 'To test the account of object detection given in the passage, the researchers held a metal sphere beside a fish and recorded a change in the activity of the nearby receptors. Which additional measurement would best show that the response depends on how well the object conducts and not on its size or position?',
        options: [
          'Repeating the recording with a larger metal sphere held at the same position',
          'Repeating the recording with a plastic sphere of the same size held at the same position',
          'Repeating the recording with the same metal sphere held twice as far from the skin',
          'Repeating the recording with a larger plastic cube held twice as far from the skin',
        ],
        correctAnswer: 1,
        explanation:
          'The passage states that objects that conduct better than the water and objects that conduct worse change the field at the skin in opposite ways. Charge is free to rearrange in a metal and is not free in an insulator such as plastic. A plastic sphere of the same size at the same position differs from the metal sphere in that one property only, so a change of receptor activity in the opposite sense would show that conductivity is what the fish detects.',
        optionExplanations: [
          'A larger metal sphere changes the size and leaves the conductivity as it was, so it cannot show that conductivity matters.',
          'Correct. Only the conductivity differs between the two spheres, and the passage predicts opposite changes in the field at the skin for a conductor and an insulator.',
          'Moving the same sphere changes its position and leaves its conductivity as it was. Any change in the response would reflect distance alone.',
          'This changes the material, the size, the shape and the position together, so a different response could not be assigned to any one of them.',
        ],
      },
      {
        kind: 'passage',
        module: 2,
        sirs: 2,
        skill: 'Field superposition on a line (outside a pair of opposite charges)',
        question: 'In the dipole model, the magnitude of the net electric field at point X in Figure 1 is what fraction of the magnitude of the field that the negative pole alone produces at X?',
        options: [String.raw`$\frac{1}{4}$`, String.raw`$\frac{1}{2}$`, String.raw`$\frac{3}{4}$`, String.raw`$\frac{5}{4}$`],
        correctAnswer: 2,
        explanation: String.raw`X is a distance $s$ from the negative pole and $2s$ from the positive pole. The field of the negative pole at X has magnitude $E_- = kq/s^2$ and points toward that pole, toward the head. The field of the positive pole has magnitude $kq/(2s)^2 = \frac{1}{4}E_-$ and points away from that pole, away from the head. The two are opposite in direction, so the net field is $E_- - \frac{1}{4}E_- = \frac{3}{4}E_-$.`,
        optionExplanations: [
          'This is the contribution of the positive pole alone, which is one-fourth as large as that of the negative pole. The net field is the difference between the two.',
          'This takes the field of the positive pole to be half as large at twice the distance. The field varies as 1/r², so it is one-fourth as large, and the difference is three-fourths.',
          'Correct. The positive pole is twice as far away, so its field is one-fourth as large and opposite in direction: 1 − 1/4 = 3/4.',
          'This adds the two magnitudes. Outside a pair of opposite charges on their axis, the two fields point in opposite directions and partly cancel.',
        ],
      },
      {
        kind: 'passage',
        module: 1,
        sirs: 2,
        skill: 'Force on a charge in a field (F = qE)',
        question: String.raw`Based on Table 1, what is the approximate magnitude of the electric force on a chloride ion, Cl⁻, in the water on the line through P, 30 cm from the midpoint of the organ, at the peak of a discharge? ($e = 1.6 \times 10^{-19}$ C)`,
        options: [String.raw`$2.6 \times 10^{-21}$ N`, String.raw`$8.6 \times 10^{-21}$ N`, String.raw`$2.6 \times 10^{-18}$ N`, String.raw`$1.0 \times 10^{-17}$ N`],
        correctAnswer: 0,
        explanation: String.raw`At 30 cm the field is $16\ \text{mV/m} = 1.6 \times 10^{-2}$ V/m, which is the same as $1.6 \times 10^{-2}$ N/C. The ion carries a charge of magnitude $e$, so $F = qE = (1.6 \times 10^{-19}\ \text{C})(1.6 \times 10^{-2}\ \text{N/C}) \approx 2.6 \times 10^{-21}$ N.`,
        optionExplanations: [
          'Correct. F = qE = (1.6 × 10⁻¹⁹ C)(1.6 × 10⁻² N/C) ≈ 2.6 × 10⁻²¹ N.',
          'This uses the field in the 20 cm row, 54 mV/m. The ion is 30 cm from the midpoint of the organ, where the field is 16 mV/m.',
          'This uses 16 V/m, leaving out the conversion from millivolts to volts, so it is 1000 times too large.',
          'This divides the charge by the field instead of multiplying: (1.6 × 10⁻¹⁹)/(1.6 × 10⁻²) = 1.0 × 10⁻¹⁷. The force is the product qE.',
        ],
      },
      {
        kind: 'pseudo-discrete',
        module: 3,
        sirs: 1,
        skill: 'Dipole in a uniform field (net force and torque)',
        question: 'A water molecule is an electric dipole. When a water molecule lies in a uniform electric field with its dipole moment perpendicular to the field, the field exerts on the molecule:',
        options: [
          'a net force of zero and a torque that is not zero.',
          'a net force of zero and a torque of zero.',
          'a net force that is not zero and a torque that is not zero.',
          'a net force that is not zero and a torque of zero.',
        ],
        correctAnswer: 0,
        explanation: String.raw`The positive end of the dipole is pushed along the field and the negative end against it. In a uniform field the two forces have the same magnitude, so they add to zero and the molecule does not drift. They act along different lines, however, so they exert a torque, $\tau = pE\sin\theta$, which is largest when the dipole moment is perpendicular to the field and turns the dipole moment into line with the field.`,
        optionExplanations: [
          'Correct. Equal and opposite forces on the two ends give no net force, but they act along different lines and so turn the molecule toward alignment with the field.',
          'The net force is zero, but the torque is not. It vanishes only when the dipole moment is parallel to the field, and here the two are perpendicular.',
          'A net force on a dipole requires a field that differs at its two ends. In a uniform field the forces on the two ends cancel exactly.',
          'This has both parts reversed. A uniform field exerts no net force on a neutral dipole, and it does exert a torque unless the dipole is already aligned with it.',
        ],
      },
      {
        kind: 'passage',
        module: 3,
        sirs: 4,
        skill: 'Field of a dipole (interpreting data)',
        question: 'Which statement best describes the results in Table 1?',
        options: [
          String.raw`$E$ is proportional to $1/r^2$, because the field of each pole of the organ follows an inverse-square law.`,
          String.raw`$E$ is proportional to $1/r^2$, because the fields of the two poles point the same way along this line.`,
          String.raw`$E$ is proportional to $1/r^3$, because the fields of the two poles cancel more completely as $r$ increases.`,
          String.raw`$E$ is proportional to $1/r^3$, because the field of each pole of the organ follows an inverse-cube law.`,
        ],
        correctAnswer: 2,
        explanation: String.raw`From 10 cm to 20 cm the field falls from 432 to 54 mV/m, a factor of $8 = 2^3$. From 10 cm to 30 cm it falls by a factor of $27 = 3^3$, and from 10 cm to 60 cm by $216 = 6^3$. So $E$ is proportional to $1/r^3$. Each pole alone still produces an inverse-square field, but the two poles have opposite charges, and at a point far from both their fields are nearly equal in magnitude and nearly opposite in direction. The farther the point, the more completely they cancel, so the net field falls off faster than that of a single charge.`,
        optionExplanations: [
          'Each pole does follow an inverse-square law, but the net field in Table 1 does not. Doubling r from 10 to 20 cm cuts E by a factor of 8, not 4.',
          'Doubling r cuts E by a factor of 8, not 4. Along this line the parts of the two fields directed away from and toward the body axis are opposite, and only the parts parallel to the axis add.',
          'Correct. The field falls by 2³, 3³ and 6³ when r is multiplied by 2, 3 and 6, because the nearly opposite fields of the two poles cancel more completely with distance.',
          'The trend is right, but the reason is not. The field of each pole alone is that of a point charge, which varies as 1/r². The extra factor of 1/r comes from the partial cancellation.',
        ],
      },
      {
        kind: 'passage',
        module: 4,
        sirs: 2,
        skill: 'Uniform field between parallel plates (E = ΔV/d)',
        question: 'Based on the second experiment, what is the weakest electric field to which the receptors responded?',
        options: ['0.40 mV/m', '2.5 mV/m', '3.6 mV/m', '5.0 mV/m'],
        correctAnswer: 1,
        explanation: String.raw`Away from their edges, two large parallel plates produce a uniform field of magnitude $E = \Delta V/d$ at every point between them, so the position of the fish between the plates does not matter. At the first response, $E = (3.0\ \text{mV})/(1.2\ \text{m}) = 2.5$ mV/m.`,
        optionExplanations: [
          'This inverts the ratio, dividing the plate separation by the potential difference (1.2/3.0). The field is the potential difference divided by the separation.',
          'Correct. E = ΔV/d = (3.0 mV)/(1.2 m) = 2.5 mV/m, the same at every point between the plates.',
          'This multiplies the potential difference by the plate separation (3.0 × 1.2). The field is their quotient, in volts per meter.',
          'This divides by 0.60 m, the distance from the fish to one plate. The field between the plates is uniform and is set by the full separation.',
        ],
      },
    ],
  },

  /* ═══════════════════ Part 3, slot 2: electric potential (on a repeat) ═══════════════════ */
  {
    id: 'pp-mcat-es3-b',
    lessonKey: 'mcat-es3',
    slot: 2,
    title: 'Coulomb Explosion Imaging of Chlorine Molecules',
    blocks: [
      {
        text: String.raw`The distance between the two nuclei of a diatomic molecule can be measured by converting the molecule into a pair of positive ions and recording how energetically they fly apart. In Coulomb explosion imaging, a laser pulse that lasts about 5 fs removes one or more electrons from each atom of a molecule in a gas. The two ions are created essentially at rest and then repel each other. The total kinetic energy of the two fragments once they are far apart is called the kinetic energy release (KER). In the simplest analysis each ion is treated as a point charge, so that the electric potential energy of a pair at separation $r$ is $U = kq_1q_2/r$, with $ke^2 = 1.44\ \text{eV·nm}$.`,
      },
      {
        text: String.raw`Researchers applied the method to chlorine, Cl₂. A thin beam of the gas crossed the focus of the laser between two parallel metal plates held at $+2000$ V and 0 V (Figure 1). The uniform electric field between the plates carried every positive ion to a position-sensitive detector set into the 0 V plate, whatever the direction in which the ion first moved. From the arrival time and the position of each ion, the researchers reconstructed its charge and its velocity immediately after the explosion, and from the velocities of the two fragments of one molecule they obtained the KER. Only molecules whose two atoms were the same isotope were analyzed, so the two fragments of each molecule had equal masses and left in opposite directions with equal speeds.`,
      },
      {
        figure: {
          label: 'Figure 1',
          caption: 'Equipotential lines (dashed) between the plates of the spectrometer. The laser focus lies on the 1000 V line',
          svg: spectrometerSvg,
          alt: 'Two vertical parallel plates face each other. The left plate is at plus 2000 volts and the right plate, which holds the ion detector, is at 0 volts. Three dashed vertical equipotential lines between the plates are labeled 1500 volts, 1000 volts and 500 volts from left to right, and neighboring lines are 4.0 centimeters apart. The laser focus is a point on the 1000 volt line.',
        },
      },
      {
        text: String.raw`The explosions were sorted according to the charges of the two fragments, and the mean KER was found for each pair of fragments (Table 1).`,
      },
      {
        figure: {
          label: 'Table 1',
          caption: 'Mean kinetic energy release for three pairs of fragments',
          table: ['| Fragment pair | KER (eV) |', '|:---:|:---:|', '| Cl⁺ + Cl⁺ | 7.2 |', '| Cl²⁺ + Cl⁺ | 14.4 |', '| Cl²⁺ + Cl²⁺ | 28.8 |'].join('\n'),
        },
      },
    ],
    questions: [
      {
        kind: 'passage',
        module: 1,
        sirs: 2,
        skill: 'Potential energy of a pair of charges (solving for r)',
        question: 'Based on Table 1, what was the separation of the two chlorine nuclei at the moment the ions were created?',
        options: ['0.10 nm', '0.20 nm', '0.45 nm', '5.0 nm'],
        correctAnswer: 1,
        explanation: String.raw`The ions start at rest and end far apart, where $U = 0$, so the KER equals the potential energy of the pair at the moment it was created. For Cl⁺ + Cl⁺, $q_1q_2 = e^2$, so $ke^2/r = 7.2$ eV and $r = (1.44\ \text{eV·nm})/(7.2\ \text{eV}) = 0.20$ nm. The other rows agree: $2(1.44)/14.4$ and $4(1.44)/28.8$ are both 0.20 nm.`,
        optionExplanations: [
          'This pairs the 14.4 eV of the Cl²⁺ + Cl⁺ row with the charge product e² of the Cl⁺ + Cl⁺ row. With the correct product, 2e², that row also gives 0.20 nm.',
          'Correct. The KER equals the initial potential energy, so r = (1.44 eV·nm)/(7.2 eV) = 0.20 nm.',
          'This takes the energy to vary as 1/r², as the force does, and uses the square root of 1.44/7.2. Potential energy varies as 1/r.',
          'This inverts the ratio, dividing 7.2 by 1.44. The separation is ke² divided by the energy, 1.44/7.2.',
        ],
      },
      {
        kind: 'passage',
        module: 1,
        sirs: 4,
        skill: 'Potential energy of a pair (dependence on the charges, from data)',
        question: 'Table 1 best supports the conclusion that the KER is proportional to:',
        options: [
          'the larger of the two fragment charges.',
          'the sum of the two fragment charges.',
          'the square of the sum of the two fragment charges.',
          'the product of the two fragment charges.',
        ],
        correctAnswer: 3,
        explanation: String.raw`In units of $e$, the fragment charges in the three rows are (1, 1), (2, 1) and (2, 2), and the KER values are in the ratio $7.2 : 14.4 : 28.8 = 1 : 2 : 4$. The products of the charges are 1, 2 and 4, which match. This is what $U = kq_1q_2/r$ predicts when every pair starts from the same separation and all of the potential energy becomes kinetic energy.`,
        optionExplanations: [
          'The larger charge is 1, 2 and 2 in the three rows, which would give the last two rows the same KER. The measured values differ by a factor of 2.',
          'The sums are 2, 3 and 4, in the ratio 1 : 1.5 : 2. The measured values are in the ratio 1 : 2 : 4.',
          'The squares of the sums are 4, 9 and 16, in the ratio 1 : 2.25 : 4. The middle row does not fit, since 14.4 eV is exactly twice 7.2 eV.',
          'Correct. The products of the charges are 1, 2 and 4 (in units of e²), the same ratio as the KER values of 7.2, 14.4 and 28.8 eV.',
        ],
      },
      {
        kind: 'passage',
        module: 4,
        sirs: 2,
        skill: 'Energy conservation for a pair of charges',
        question: 'In an explosion that produces Cl²⁺ + Cl⁺, the two ions have a total kinetic energy of 10.8 eV at the instant when their separation is what multiple of its initial value?',
        options: [String.raw`$\frac{4}{3}$`, '$2$', '$4$', '$16$'],
        correctAnswer: 2,
        explanation: String.raw`The ions start at rest with a potential energy equal to the KER of this pair, 14.4 eV, and the total energy stays at 14.4 eV. When the kinetic energy is 10.8 eV, the potential energy is $14.4 - 10.8 = 3.6$ eV, one-fourth of its initial value. Potential energy varies as $1/r$, so the separation is 4 times its initial value.`,
        optionExplanations: [
          'This takes the separation to grow in proportion to the kinetic energy gained, 3/4 of the total, inverted. The potential energy that remains, 1/4 of the total, is what fixes the separation.',
          'This lets the potential energy vary as 1/r², as the force does, so that one-fourth of the energy remains at twice the separation. Potential energy varies as 1/r.',
          'Correct. A kinetic energy of 10.8 eV leaves 3.6 eV of potential energy, one-fourth of 14.4 eV, and U is proportional to 1/r.',
          'This squares the factor of 4 instead of using it directly. Because U varies as 1/r, one-fourth of the potential energy means 4 times the separation.',
        ],
      },
      {
        kind: 'passage',
        module: 3,
        sirs: 2,
        skill: 'Field from equipotential spacing; potential difference over a distance',
        question: 'After an explosion that produces Cl²⁺ + Cl²⁺, one of the two fragments moves directly toward the +2000 V plate. Based on Figure 1 and Table 1, approximately how far does this fragment travel after the explosion before the field of the plates brings it momentarily to rest?',
        options: ['0.14 mm', '0.29 mm', '0.58 mm', '1.2 mm'],
        correctAnswer: 2,
        explanation: String.raw`The two fragments have equal masses and equal speeds, so each carries half of the 28.8 eV released, 14.4 eV. A fragment of charge $2e$ loses all of its 14.4 eV of kinetic energy when it has climbed through a potential difference of $14.4\ \text{eV}/2e = 7.2$ V. Neighboring equipotential lines differ by 500 V and are 4.0 cm apart, so the field is $E = (500\ \text{V})/(0.040\ \text{m}) = 1.25 \times 10^4$ V/m. The distance is $\Delta V/E = (7.2\ \text{V})/(1.25 \times 10^4\ \text{V/m}) \approx 5.8 \times 10^{-4}\ \text{m} = 0.58$ mm.`,
        optionExplanations: [
          'This divides the full 2000 V by one 4.0 cm spacing, giving a field of 5.0 × 10⁴ V/m. The plates are four spacings apart, and one spacing corresponds to 500 V.',
          'This uses the 1000 V label of the line through the focus over one 4.0 cm spacing. The field comes from the 500 V difference between neighboring lines.',
          'Correct. The fragment stops after rising 7.2 V, and in a field of 1.25 × 10⁴ V/m that takes 7.2/(1.25 × 10⁴) m ≈ 0.58 mm.',
          'This gives one fragment the whole 28.8 eV, or treats a fragment with 14.4 eV as singly charged. Each fragment has half of the energy and a charge of 2e, so it stops after rising 7.2 V.',
        ],
      },
      {
        kind: 'passage',
        module: 4,
        sirs: 3,
        skill: 'Energy conservation: kinetic energy release and starting separation',
        question: 'In a further run the 5 fs pulses were replaced by pulses lasting 50 fs, and the KER measured for every fragment pair was smaller than in Table 1. Which explanation is most consistent with this result?',
        options: [
          'The fragments from the longer pulses carried smaller charges than the pairs under which they were sorted.',
          'The molecules contracted during the longer pulses, so the final charges were created closer together.',
          'The field of the plates did less work on the fragments that were produced by the longer pulses.',
          'The molecules began to separate during the longer pulses, so the final charges were created farther apart.',
        ],
        correctAnswer: 3,
        explanation: String.raw`The KER equals the potential energy of the pair, $kq_1q_2/r$, at the moment the final charges are present. For a given pair of charges, a smaller KER means a larger starting separation. During a longer pulse the first electrons are removed early, the partly ionized atoms begin to move apart, and the last electrons are removed only after the separation has grown. A pulse of 5 fs is short enough that the nuclei barely move while the charges are created.`,
        optionExplanations: [
          'The explosions are sorted by the charges measured at the detector, so a pair with smaller charges would be counted under a different fragment pair, not under the same one with a lower KER.',
          'A smaller separation would raise the potential energy of the pair and with it the KER. The measured values fell.',
          'The KER is found from the velocities immediately after the explosion, so the energy that the plates add afterward is not part of it.',
          'Correct. Potential energy varies as 1/r, so charges that are completed at a larger separation release less kinetic energy.',
        ],
      },
      {
        kind: 'pseudo-discrete',
        module: 2,
        sirs: 1,
        skill: 'Potential adds as a scalar, field as a vector',
        question: 'Two identical positive ions are a fixed distance apart, far from all other charges. Compared with what one of the ions alone would produce at the point midway between them, the two ions together produce:',
        options: [
          'twice the electric potential and zero electric field.',
          'twice the electric potential and twice the electric field.',
          'zero electric potential and zero electric field.',
          'zero electric potential and twice the electric field.',
        ],
        correctAnswer: 0,
        explanation: String.raw`Potential is a scalar. Each ion contributes $+kq/r$ at the midpoint, and the two equal contributions add to $2kq/r$. The field is a vector. At the midpoint the two fields have equal magnitudes and point in opposite directions, each away from its own ion, so they cancel.`,
        optionExplanations: [
          'Correct. The two positive potentials add as plain numbers, while the two fields are equal and opposite and cancel.',
          'The potentials do add, but the fields cannot be added as magnitudes. At the midpoint they point in opposite directions and cancel.',
          'The fields cancel, but potential has no direction, so two positive contributions cannot cancel. They add.',
          'This is the result for two equal and opposite charges, where the potentials cancel and the fields point the same way and add.',
        ],
      },
    ],
  },
]
