import type { PartPassage } from './types'
import { ARR, ARROW, BOX, CIRC, DIM, G, LINE, PATH, SVG_OPEN, T } from '../../deck-figures/mcat-cp-electrostatics'

/**
 * End-of-part practice passages for the Fluids series (slot 1, one per part).
 *
 *  - mcat-fl1  a balloon inflation device (clinical device)
 *  - mcat-fl2  a plate balance for surface tension (instrument)
 *  - mcat-fl3  calibrating a Venturi meter from a constant-level tank (lab measurement)
 *  - mcat-fl4  the renal microcirculation (physiological system)
 *
 * Every figure is drawn here from the set-up the passage describes; no
 * published figure or question was copied. Numbers in the figures and tables
 * follow the stated laws exactly:
 *  - fl1: rod force = gauge pressure x 2.0e-4 m^2 (0, 80, 160, 240 N at 0, 4, 8, 12 atm).
 *  - fl2: reading at contact = gamma x 0.050 m (72, 60, 48, 36, 25, 25 mN/m);
 *         buoyancy 1000 x 10 x 5.0e-6 m^2 = 0.050 mN per mm of immersion.
 *  - fl3: jet speed sqrt(2gh) = 2, 5, 6 m/s through 0.40 cm^2 gives 0.80, 2.0, 2.4 L in 10 s;
 *         at h = 1.25 m the speeds are 1.0 and 2.0 m/s, so the columns stand at 1.20 and 1.05 m.
 *  - fl4: resistances 40, 40, 16 mmHg min/L (control) and 40, 72, 16 (drug X).
 */

const liquid = (inner: string) => G('accent', inner)

/* ------------------------------------------------------------------ */
/* Fluids Part 1: inflation device                                     */
/* ------------------------------------------------------------------ */

const FL1_THREADS = Array.from({ length: 9 }, (_, i) => LINE(52 + i * 8, 124, 56 + i * 8, 136, 1.5)).join('')

const FL1_DEVICE_SVG = `${SVG_OPEN} viewBox="0 0 640 290">
${BOX(28, 92, 16, 76, 6, 2.5, 0.15)}
${LINE(44, 130, 150, 130, 5)}${FL1_THREADS}
<rect x="120" y="96" width="12" height="68" rx="2" fill="currentColor" fill-opacity="0.3" stroke="currentColor" stroke-width="2"/>
${liquid(`<rect x="190" y="102" width="188" height="56" fill="currentColor" fill-opacity="0.2"/><polygon points="378,112 400,125 400,135 378,148" fill="currentColor" fill-opacity="0.2"/><rect x="500" y="221" width="110" height="28" rx="14" fill="currentColor" fill-opacity="0.2"/>`)}
${BOX(132, 100, 246, 60, 3, 2.5)}
${PATH('M378 112 L400 125 M378 148 L400 135', 2.5)}
<rect x="150" y="116" width="26" height="28" rx="2" fill="currentColor" fill-opacity="0.3" stroke="currentColor" stroke-width="2"/>
<rect x="176" y="102" width="14" height="56" fill="currentColor" fill-opacity="0.65" stroke="currentColor" stroke-width="2"/>
${LINE(300, 100, 300, 84, 4)}
${CIRC(300, 56, 28, 2.5)}
${PATH('M282 56 L286 56 M300 38 L300 42 M318 56 L314 56 M287.3 43.3 L290.1 46.1 M312.7 43.3 L309.9 46.1', 1.5)}
${LINE(300, 56, 314, 44, 2.5)}<circle cx="300" cy="56" r="3" fill="currentColor"/>
${PATH('M400 130 C470 130 440 235 500 235', 3)}
${G('muted', `${LINE(446, 130, 634, 130, 1.5, true)}${LINE(612, 235, 634, 235, 1.5, true)}<path d="M620 130 L632 130 M626 130 L626 235 M620 235 L632 235" fill="none" stroke="currentColor" stroke-width="2"/>`)}
<rect x="500" y="221" width="110" height="28" rx="14" fill="none" stroke="currentColor" stroke-width="2.5"/>
${G('muted', `${LINE(163, 114, 163, 86, 1.5)}${LINE(183, 160, 183, 188, 1.5)}${LINE(84, 120, 84, 62, 1.5)}`)}
${T(36, 190, 14, 'handle', 'middle')}
${T(84, 54, 14, 'threaded rod', 'middle')}
${T(163, 80, 14, 'load cell', 'middle')}
${T(183, 204, 14, 'plunger', 'middle')}
${T(284, 135, 14, 'inflation liquid', 'middle')}
${T(338, 50, 14, 'pressure')}${T(338, 67, 14, 'gauge')}
${T(436, 204, 14, 'catheter,', 'end')}${T(436, 221, 14, '1.4 m long', 'end')}
${T(618, 188, 14, '0.50 m', 'end', '700')}
${T(555, 272, 14, 'balloon', 'middle')}
${T(255, 186, 14, 'barrel', 'middle')}
</svg>`

/* ------------------------------------------------------------------ */
/* Fluids Part 2: plate balance                                        */
/* ------------------------------------------------------------------ */

const FL2_BALANCE_SVG = `${SVG_OPEN} viewBox="0 0 640 345">
${BOX(250, 16, 140, 40, 8, 2.5, 0.08)}${T(320, 41, 15, 'force sensor', 'middle')}
${LINE(320, 56, 320, 130, 1.5)}${T(330, 98, 14, 'fine wire')}
${liquid(`<path d="M122 220 L238 220 Q251 220 255 204 L255 220 L385 220 L385 204 Q389 220 402 220 L518 220 L518 298 L122 298 Z" fill="currentColor" fill-opacity="0.18"/>${PATH('M122 220 L238 220 Q251 220 255 204 M385 204 Q389 220 402 220 L518 220', 2.5)}`)}
<rect x="255" y="130" width="130" height="90" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-width="2.5"/>
${liquid(`<rect x="256" y="205" width="128" height="14" fill="currentColor" fill-opacity="0.25"/>${LINE(255, 205, 385, 205, 2.5)}`)}
${T(320, 151, 14, 'platinum plate', 'middle')}
${G('muted', `${DIM(262, 378, 167)}${LINE(399, 196, 387, 204, 1.5)}`)}${T(320, 189, 14, '25 mm', 'middle')}
${T(403, 194, 14, 'contact line, on')}${T(403, 210, 14, 'both faces')}
${PATH('M120 196 L120 300 L520 300 L520 196', 3)}
${G('accent-2', `<defs>${ARROW('arr-fl2-pull')}</defs>${[264, 292, 320, 348, 376].map((x) => ARR(x, 224, x, 250, 'arr-fl2-pull', 2.5)).join('')}${T(320, 271, 14, 'pull of the surface along the', 'middle', '700')}${T(320, 289, 14, 'whole contact line, F = γp', 'middle', '700')}`)}
${T(170, 250, 14, 'liquid', 'middle')}${T(170, 267, 14, 'sample', 'middle')}
${T(470, 258, 14, 'dish', 'middle')}
${BOX(96, 302, 448, 14, 3, 2, 0.15)}
${T(320, 336, 14, 'platform, raised until the liquid touches the plate', 'middle')}
</svg>`

/* ------------------------------------------------------------------ */
/* Fluids Part 3: Venturi calibration rig                              */
/* ------------------------------------------------------------------ */

const FL3_RIG_SVG = `${SVG_OPEN} viewBox="0 0 640 432">
${liquid(`<path d="M42 90 L158 90 L158 306 L290 306 L315 313 L395 313 L420 306 L490 306 L515 316 L540 316 L540 324 L515 324 L490 334 L420 334 L395 327 L315 327 L290 334 L158 334 L158 343 L42 343 Z" fill="currentColor" fill-opacity="0.18"/><rect x="229" y="99" width="12" height="207" fill="currentColor" fill-opacity="0.18"/><rect x="359" y="127" width="12" height="186" fill="currentColor" fill-opacity="0.18"/><rect x="574" y="372" width="51" height="19" fill="currentColor" fill-opacity="0.18"/>${LINE(42, 90, 158, 90, 2.5)}${LINE(229, 99, 241, 99, 2.5)}${LINE(359, 127, 371, 127, 2.5)}${PATH('M540 320 Q578 320 596 374', 3)}`)}
${PATH('M40 50 L40 345 L160 345 L160 334 M160 306 L160 50', 3)}
${PATH('M160 306 L228 306 M242 306 L290 306 L315 313 L358 313 M372 313 L395 313 L420 306 L490 306 L515 316 L540 316', 2.5)}
${PATH('M160 334 L290 334 L315 327 L395 327 L420 334 L490 334 L515 324 L540 324', 2.5)}
${PATH('M228 306 L228 60 M242 306 L242 60 M358 313 L358 60 M372 313 L372 60', 2)}
<rect class="fig-bg" x="61" y="91" width="10" height="252" stroke="none"/>
${PATH('M60 90 L60 372 M72 90 L72 372', 2)}
${PATH('M572 352 L572 393 L627 393 L627 352', 2.5)}${PATH('M619 362 L627 362 M619 372 L627 372 M619 382 L627 382', 1.5)}
${G('muted', `<defs>${ARROW('arr-fl3-m')}</defs>${ARR(120, 22, 120, 76, 'arr-fl3-m', 2.5)}${ARR(66, 372, 66, 396, 'arr-fl3-m', 2.5)}<line x1="160" y1="320" x2="548" y2="320" stroke="currentColor" stroke-width="1.5" stroke-dasharray="10 4 2 4"/>${LINE(160, 90, 206, 90, 1.5, true)}${LINE(242, 99, 410, 99, 1.5, true)}${LINE(372, 127, 410, 127, 1.5, true)}<path d="M184 90 L196 90 M190 90 L190 320 M184 320 L196 320" fill="none" stroke="currentColor" stroke-width="2"/><path d="M396 99 L408 99 M402 99 L402 127 M396 127 L408 127" fill="none" stroke="currentColor" stroke-width="2"/>`)}
${T(199, 212, 16, 'h', 'start', '700')}
${T(414, 118, 15, 'Δh', 'start', '700')}
${T(130, 34, 14, 'water supply')}
${T(66, 414, 14, 'overflow', 'middle')}
${T(115, 215, 14, 'tank', 'middle')}
${T(300, 50, 14, 'open glass tubes', 'middle')}
${T(225, 356, 13, 'wide section', 'middle')}${T(225, 372, 13, '2.0 cm²', 'middle')}
${T(355, 356, 13, 'throat', 'middle')}${T(355, 372, 13, '1.0 cm²', 'middle')}
${T(455, 356, 13, '2.0 cm²', 'middle')}
${T(528, 356, 13, 'nozzle', 'middle')}${T(528, 372, 13, '0.40 cm²', 'middle')}
${T(599, 412, 13, 'graduated', 'middle')}${T(599, 427, 13, 'container', 'middle')}
</svg>`

/* ------------------------------------------------------------------ */
/* Fluids Part 4: renal microcirculation                               */
/* ------------------------------------------------------------------ */

const FL4_NEPHRON_SVG = `${SVG_OPEN} viewBox="0 0 640 300">
${G('accent-2', `<defs>${ARROW('arr-fl4-r')}</defs><rect x="15" y="126" width="80" height="28" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-width="2"/><rect x="95" y="134" width="112" height="12" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-width="2"/><rect x="303" y="134" width="102" height="12" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-width="2"/>${PATH('M207 140 C225 95 285 95 303 140 M207 140 C225 118 285 118 303 140 M207 140 C225 162 285 162 303 140 M207 140 C225 185 285 185 303 140', 3)}${ARR(27, 140, 82, 140, 'arr-fl4-r', 2.5)}`)}
${CIRC(255, 140, 50, 2)}
${PATH('M245 189 L245 246 M265 189 L265 246', 2)}
${PATH('M405 140 C435 104 495 104 525 140 M405 140 L525 140 M405 140 C435 176 495 176 525 140', 3)}
${G('accent', `<defs>${ARROW('arr-fl4-b')}</defs><rect x="525" y="126" width="100" height="28" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-width="2"/>${ARR(540, 140, 608, 140, 'arr-fl4-b', 2.5)}`)}
${G('muted', `<defs>${ARROW('arr-fl4-m')}</defs>${ARR(255, 200, 255, 240, 'arr-fl4-m', 2.5)}${LINE(219, 176, 196, 196, 1.5)}`)}
${T(55, 58, 14, 'renal', 'middle')}${T(55, 75, 14, 'artery', 'middle')}
${T(151, 58, 14, 'afferent', 'middle')}${T(151, 75, 14, 'arteriole', 'middle')}
${T(255, 58, 14, 'glomerular', 'middle')}${T(255, 75, 14, 'capillaries', 'middle')}
${T(354, 58, 14, 'efferent', 'middle')}${T(354, 75, 14, 'arteriole', 'middle')}
${T(465, 58, 14, 'peritubular', 'middle')}${T(465, 75, 14, 'capillaries', 'middle')}
${T(575, 58, 14, 'renal', 'middle')}${T(575, 75, 14, 'vein', 'middle')}
${T(192, 212, 14, 'Bowman’s capsule', 'end')}
${T(275, 232, 14, 'filtrate, to the tubule')}
${G('muted', T(320, 284, 14, 'one of about 2 × 10⁶ pathways arranged in parallel', 'middle'))}
</svg>`

export const FLUIDS_PART_PASSAGES: PartPassage[] = [
  /* ================================================================ */
  {
    id: 'pp-mcat-fl1-a',
    lessonKey: 'mcat-fl1',
    slot: 1,
    title: 'A balloon inflation device',
    blocks: [
      {
        text: 'In coronary angioplasty, a catheter carrying a folded balloon at its tip is advanced through an artery to a narrowed segment, and the balloon is then inflated with liquid from a hand-held inflation device (Figure 1). The device is a syringe whose plunger is driven by a threaded rod, so that turning the handle advances the plunger by a small, controlled distance. A dial gauge mounted on the barrel reports the pressure of the liquid relative to the surrounding air. Before use, all air is flushed from the barrel, the catheter and the balloon, which then form a single closed volume of liquid. The barrel and the catheter are rigid, and the pressure of the liquid inside a balloon of this kind is set by the volume of liquid that the balloon holds.',
      },
      {
        figure: {
          label: 'Figure 1',
          caption: 'Inflation device, catheter and balloon as arranged for the second test; in the first test the balloon was level with the barrel (not to scale)',
          svg: FL1_DEVICE_SVG,
          alt: 'A syringe-like barrel filled with inflation liquid. A handle turns a threaded rod that pushes, through a load cell, on a plunger inside the barrel. A dial pressure gauge is mounted on top of the barrel. A thin catheter, 1.4 m long, curves down from the tip of the barrel to a sausage-shaped balloon that lies 0.50 m below the level of the barrel.',
        },
      },
      {
        text: 'The inflation liquid is a mixture of saline (specific gravity 1.00) and an iodinated contrast agent (specific gravity 1.40) that makes the balloon visible on X-ray images. The two liquids mix with no change in total volume, and the mixture has a specific gravity of 1.20.',
      },
      {
        text: 'In a bench test of one device, a load cell was placed between the threaded rod and the plunger to record the force that the rod exerted on the plunger. With the balloon at the same height as the barrel, the handle was turned in steps, and the gauge reading and the force were recorded each time the liquid had come to rest (Table 1). Friction between the plunger seal and the barrel was negligible. In a second test, the gauge was first brought to 8.0 atm with the balloon level with the barrel. The handle was then locked so that the plunger could not move, and the barrel was lifted until it was 0.50 m higher than the balloon, with the 1.4 m catheter hanging in a curve between them.',
      },
      {
        figure: {
          label: 'Table 1',
          caption: 'Gauge reading and force exerted by the rod on the plunger, with the balloon level with the barrel',
          table: '| Gauge reading (atm) | Force of rod on plunger (N) |\n|---|---|\n| 0 | 0 |\n| 4.0 | 80 |\n| 8.0 | 160 |\n| 12.0 | 240 |',
        },
      },
      {
        text: '(Note: 1 atm = $1.0 \\times 10^{5}$ Pa; $g$ = 10 m/s².)',
      },
    ],
    questions: [
      {
        kind: 'passage',
        module: 1,
        sirs: 2,
        skill: 'Density and specific gravity (mixtures)',
        question: 'What fraction of the volume of the inflation liquid is contrast agent?',
        options: ['0.20', '0.50', '0.71', '0.86'],
        correctAnswer: 1,
        explanation: 'Mass adds and volume adds, so the density of the mixture is the volume-weighted average of the two densities. With a volume fraction $x$ of contrast agent, $1.00(1 - x) + 1.40x = 1.20$, so $0.40x = 0.20$ and $x = 0.50$. Equal volumes give a specific gravity midway between 1.00 and 1.40.',
        optionExplanations: [
          'This is the amount by which the specific gravity of the mixture exceeds that of saline, not a volume fraction.',
          'Correct: equal volumes of liquids with specific gravities 1.00 and 1.40 average to 1.20, because mass and volume both add.',
          'This is the ratio 1.00/1.40 of the two component specific gravities, which is not the share of either liquid.',
          'This is the ratio 1.20/1.40 of the mixture to the contrast agent, which ignores the mass that the saline contributes.',
        ],
      },
      {
        kind: 'passage',
        module: 2,
        sirs: 2,
        skill: 'Pressure and depth (difference between two levels)',
        question: 'At the end of the second test, the pressure of the liquid in the balloon exceeded the pressure of the liquid in the barrel by approximately:',
        options: ['$6.0 \\times 10^{2}$ Pa', '$5.0 \\times 10^{3}$ Pa', '$6.0 \\times 10^{3}$ Pa', '$1.7 \\times 10^{4}$ Pa'],
        correctAnswer: 2,
        explanation: 'The liquid is at rest and connected, so the pressure difference between two levels is $\\rho g \\Delta h$, where $\\Delta h$ is the vertical height difference. A specific gravity of 1.20 means $\\rho = 1.2 \\times 10^{3}$ kg/m³, so $\\Delta P = (1.2 \\times 10^{3})(10)(0.50) = 6.0 \\times 10^{3}$ Pa, higher at the lower point, the balloon. The shape and length of the catheter do not matter.',
        optionExplanations: [
          'This multiplies the density by the height but leaves out $g$.',
          'This uses the density of water, 1000 kg/m³, in place of the density of the inflation liquid.',
          'Correct: $\\rho g \\Delta h = (1200)(10)(0.50) = 6.0 \\times 10^{3}$ Pa, with the larger pressure at the lower point.',
          'This uses the 1.4 m length of the catheter where the 0.50 m vertical height difference belongs.',
        ],
      },
      {
        kind: 'passage',
        module: 3,
        sirs: 4,
        skill: 'Gauge and absolute pressure (force on a piston)',
        question: 'In Table 1 the rod exerts no force on the plunger when the gauge reads zero, although the absolute pressure of the liquid is then 1 atm. Which statement best accounts for this?',
        options: [
          'The air outside pushes on the back of the plunger as hard as the liquid pushes on its front.',
          'The liquid exerts no force on the plunger until the handle has been turned to compress it.',
          'The load cell responds to pressure differences within the liquid, which vanish at rest.',
          'The friction of the seal on the barrel holds the plunger against the push of the liquid.',
        ],
        correctAnswer: 0,
        explanation: 'A gauge reading of zero means the liquid is at atmospheric pressure. The outer face of the plunger is open to the air, which is also at atmospheric pressure, so the two faces are pushed with equal and opposite forces and the rod has nothing to supply. At any other reading the rod supplies only the difference, $(P - P_{\\text{atm}})A$, which is the gauge pressure times the area. That is why the force in Table 1 is proportional to the gauge reading.',
        optionExplanations: [
          'Correct: liquid at 1 atm on one face and air at 1 atm on the other give no net force for the rod to balance.',
          'Liquid at 1 atm absolute pushes on the plunger with a force of 1 atm times its area even before the handle is turned.',
          'The load cell sits between the rod and the plunger and records a force on the plunger, not a pressure difference in the liquid.',
          'The passage states that friction between the seal and the barrel is negligible, so it cannot balance this force.',
        ],
      },
      {
        kind: 'passage',
        module: 4,
        sirs: 4,
        skill: "Pascal's principle (F = PA from data)",
        question: 'Based on Table 1, the cross-sectional area of the plunger is closest to:',
        options: ['$2.0 \\times 10^{-5}$ m²', '$1.6 \\times 10^{-4}$ m²', '$2.0 \\times 10^{-4}$ m²', '$5.0 \\times 10^{3}$ m²'],
        correctAnswer: 2,
        explanation: 'The air pushes on the outer face of the plunger with atmospheric pressure, so the rod supplies only the force due to the gauge pressure: $F = P_{\\text{gauge}}A$. This is why the force is zero when the gauge reads zero. From any row, $A = F/P = 80 \\text{ N} / (4.0 \\times 10^{5} \\text{ Pa}) = 2.0 \\times 10^{-4}$ m².',
        optionExplanations: [
          'This takes 1 atm as $10^{6}$ Pa; the correct conversion is $1.0 \\times 10^{5}$ Pa.',
          'This divides 80 N by the absolute pressure, 5.0 atm, but the rod force is zero at a gauge reading of zero.',
          'Correct: the rod force equals gauge pressure times area, so $A = 80 / (4.0 \\times 10^{5}) = 2.0 \\times 10^{-4}$ m².',
          'This divides the pressure by the force; the area is the force divided by the pressure.',
        ],
      },
      {
        kind: 'pseudo-discrete',
        module: 4,
        sirs: 3,
        skill: "Pascal's principle (enclosed incompressible fluid)",
        question: 'Which statement best explains why all air is flushed from the device before the balloon is inflated?',
        options: [
          'Air is less dense than the liquid, so bubbles would lower the pressure that the gauge reads.',
          'Air cannot transmit a pressure change, so the balloon would stay at atmospheric pressure.',
          'Air is already at 1 atm, so bubbles would add 1 atm to every reading of the gauge.',
          'Air is compressible, so advancing the plunger would shrink bubbles instead of filling the balloon.',
        ],
        correctAnswer: 3,
        explanation: 'The device relies on the liquid being incompressible: the volume that the plunger sweeps out of the barrel must enter the catheter and balloon. A gas is compressible, so its volume falls as the pressure rises. Trapped air would take up part of each plunger advance, and the turns of the handle would no longer deliver a known volume to the balloon.',
        optionExplanations: [
          'The gauge reads the pressure of the fluid at its own position; the low density of a bubble does not lower that pressure.',
          'A gas at rest does transmit pressure; a bubble in the liquid is at the same pressure as the liquid around it.',
          'The gauge already reads relative to the atmosphere, and a bubble takes the pressure of the liquid around it.',
          'Correct: a gas is compressible, so the volume displaced by the plunger would partly go into squeezing the bubbles.',
        ],
      },
      {
        kind: 'passage',
        module: 2,
        sirs: 2,
        skill: 'Pressure and depth (connected liquid at rest)',
        question: 'As the barrel was lifted in the second test, how did the gauge reading and the pressure in the balloon change?',
        options: [
          'The gauge reading fell, and the pressure in the balloon did not change.',
          'The gauge reading fell, and the pressure in the balloon rose.',
          'The gauge reading did not change, and the pressure in the balloon rose.',
          'The gauge reading did not change, and the pressure in the balloon did not change.',
        ],
        correctAnswer: 0,
        explanation: 'With the plunger locked, the barrel and catheter rigid and the liquid incompressible, no liquid can enter or leave the balloon, so its volume and therefore its pressure stay the same. In a connected liquid at rest the pressure at a higher point is lower by $\\rho g \\Delta h$, so the liquid in the lifted barrel is at a lower pressure than the liquid in the balloon. The gauge on the barrel therefore reads less than before, by about 0.06 atm.',
        optionExplanations: [
          'Correct: the balloon holds the same volume, so its pressure is fixed, and the higher barrel is at a pressure lower by $\\rho g \\Delta h$.',
          'The reading does fall, but the balloon gains no liquid while the plunger is locked, so its pressure cannot rise.',
          'This fixes the pressure at the barrel and adds $\\rho g \\Delta h$ below it, but the locked plunger fixes the balloon volume, not the reading.',
          'The barrel and the balloon are now at different heights in one connected liquid, so their pressures cannot both stay the same.',
        ],
      },
    ],
  },

  /* ================================================================ */
  {
    id: 'pp-mcat-fl2-a',
    lessonKey: 'mcat-fl2',
    slot: 1,
    title: 'Surface tension of lung surfactant solutions',
    blocks: [
      {
        text: 'The surface tension of a liquid can be measured with a plate balance (Figure 1). A thin, vertical platinum plate hangs by a fine wire from a force sensor, and a dish of the liquid rests on a platform beneath it. The platform is raised until the liquid surface just touches the lower edge of the plate. A liquid that adheres to platinum climbs a short distance up the plate, and the surface then pulls the plate downward with a force $F = \\gamma p$, where $\\gamma$ is the surface tension of the liquid and $p$ is the length of the line along which the surface meets the plate.',
      },
      {
        figure: {
          label: 'Figure 1',
          caption: 'Plate balance at the moment the liquid first touches the plate (front view, not to scale)',
          svg: FL2_BALANCE_SVG,
          alt: 'A thin rectangular platinum plate, 25 mm wide, hangs from a force sensor by a fine wire. Its lower edge just touches the surface of a liquid sample in a dish on a platform. The liquid climbs a short way up the plate, meeting it along a horizontal contact line that runs across both faces, and arrows spread along the whole lower edge show the surface pulling the plate downward with force F equal to gamma times p.',
        },
      },
      {
        text: 'Researchers used a plate 25 mm wide, 10 mm tall and 0.20 mm thick, for which $p$ = 50 mm and the horizontal cross-sectional area is 5.0 mm². The plate weighed 10.5 mN in air. The sensor was set to zero with the dry plate hanging in air, so that every later reading was the change in the force exerted on the wire, positive when the wire pulled harder. Before each measurement the plate was rinsed and then heated in a flame to burn off any organic residue.',
      },
      {
        text: 'Samples were prepared by dissolving an extract of pulmonary surfactant, the mixture of lipids and proteins secreted into the alveoli, in saline. Surfactant molecules lower the surface tension by collecting at the surface of the liquid, where they sit between water molecules. A glass hydrometer showed that every sample had a density of $1.0 \\times 10^{3}$ kg/m³ to within 0.1%. Table 1 gives the reading for each sample at first contact, when no part of the plate lay below the level of the surrounding surface.',
      },
      {
        figure: {
          label: 'Table 1',
          caption: 'Sensor reading at first contact for saline samples containing surfactant extract',
          table: '| Surfactant concentration (μg/mL) | Reading at first contact (mN) |\n|---|---|\n| 0 | 3.60 |\n| 10 | 3.00 |\n| 20 | 2.40 |\n| 30 | 1.80 |\n| 40 | 1.25 |\n| 50 | 1.25 |',
        },
      },
      {
        text: 'In a further test with the surfactant-free sample, the platform was raised beyond the position of first contact. The reading fell by 0.050 mN for each additional millimeter of the plate that lay below the surface. (Note: $g$ = 10 m/s².)',
      },
    ],
    questions: [
      {
        kind: 'passage',
        module: 4,
        sirs: 4,
        skill: 'Surface tension (force per unit length)',
        question: 'According to Table 1, what is the surface tension of the sample that contains 30 μg/mL of surfactant extract?',
        options: ['$9.0 \\times 10^{-5}$ N/m', '0.036 N/m', '0.072 N/m', '28 N/m'],
        correctAnswer: 1,
        explanation: 'At first contact the reading is the pull of the surface, $F = \\gamma p$, so $\\gamma = F/p$. For this sample $F = 1.80 \\times 10^{-3}$ N and $p = 0.050$ m, so $\\gamma = 0.036$ N/m. Surface tension is a force per unit length of the contact line, and the line runs along both faces of the plate.',
        optionExplanations: [
          'This multiplies the force by the length $p$; surface tension is the force divided by that length.',
          'Correct: $\\gamma = F/p = (1.80 \\times 10^{-3} \\text{ N})/(0.050 \\text{ m}) = 0.036$ N/m.',
          'This divides by the 25 mm width of the plate, but the surface meets the plate along both faces, so $p$ = 50 mm.',
          'This divides the length $p$ by the force, which inverts the definition of surface tension.',
        ],
      },
      {
        kind: 'passage',
        module: 1,
        sirs: 2,
        skill: 'Buoyant force (fluid density and submerged volume)',
        question: 'Suppose the further test were repeated with a sucrose solution of specific gravity 1.20 in the dish. By how much would the reading fall for each additional millimeter of the plate below the surface?',
        options: ['0.042 mN', '0.050 mN', '0.060 mN', '0.60 mN'],
        correctAnswer: 2,
        explanation: 'The reading falls because the buoyant force grows as more of the plate is submerged: each millimeter adds a submerged volume of $(5.0 \\times 10^{-6} \\text{ m}^2)(1.0 \\times 10^{-3} \\text{ m})$. The buoyant force is $\\rho_{\\text{fluid}} V g$, so it is proportional to the density of the liquid. A liquid 1.20 times as dense gives $1.20 \\times 0.050 = 0.060$ mN per millimeter, or $(1200)(5.0 \\times 10^{-9})(10) = 6.0 \\times 10^{-5}$ N.',
        optionExplanations: [
          'This divides by 1.20; the buoyant force is directly proportional to the density of the fluid.',
          'This assumes the buoyant force depends only on the plate, but it is the weight of the displaced liquid.',
          'Correct: the buoyant force per millimeter is $\\rho_{\\text{fluid}} A g \\times 1$ mm, which is 1.20 times its value in water.',
          'This has the right proportionality with a slip of a power of ten in the submerged volume.',
        ],
      },
      {
        kind: 'passage',
        module: 3,
        sirs: 2,
        skill: 'Apparent weight (fully submerged object on a wire)',
        question: 'The platform is raised until the plate is completely below the surface of the surfactant-free sample and hangs at rest without touching the dish. The surface now meets only the fine wire, on which its pull is negligible. The sensor reading is closest to:',
        options: ['−5.0 mN', '−0.50 mN', '+0.50 mN', '+10.0 mN'],
        correctAnswer: 1,
        explanation: 'Fully submerged, the plate displaces its own volume, $(5.0 \\times 10^{-6} \\text{ m}^2)(0.010 \\text{ m}) = 5.0 \\times 10^{-8}$ m³, so the buoyant force is $(1000)(5.0 \\times 10^{-8})(10) = 5.0 \\times 10^{-4}$ N = 0.50 mN. The forces balance as $T + F_b = W$, so the wire now pulls with 0.50 mN less than the weight. The sensor was zeroed with the wire carrying the full weight, so it reads −0.50 mN.',
        optionExplanations: [
          'This has the correct sign with a slip of a power of ten in the volume of the plate.',
          'Correct: the buoyant force is $\\rho V g$ = 0.50 mN, and the wire tension falls below the weight by that amount.',
          'This has the correct size but the wrong sign: the buoyant force acts upward and reduces the pull on the wire.',
          'This is the tension in the wire, 10.5 − 0.50 mN; the sensor was zeroed in air and reports only the change.',
        ],
      },
      {
        kind: 'pseudo-discrete',
        module: 2,
        sirs: 1,
        skill: 'Floating equilibrium (denser fluid)',
        question: 'The hydrometer used to check the samples is a weighted glass float. If it were moved from saline into a liquid of greater density, the hydrometer would float:',
        options: [
          'higher, with the same buoyant force acting on it.',
          'higher, with a greater buoyant force acting on it.',
          'lower, with the same buoyant force acting on it.',
          'lower, with a greater buoyant force acting on it.',
        ],
        correctAnswer: 0,
        explanation: 'A floating object is in equilibrium, so the buoyant force equals its weight in any liquid in which it floats. Because $F_b = \\rho_{\\text{fluid}} V_{\\text{sub}} g$ is unchanged while the density of the fluid is larger, the submerged volume must be smaller. The hydrometer therefore rides higher.',
        optionExplanations: [
          'Correct: the buoyant force still equals the weight of the float, so a denser liquid needs less submerged volume.',
          'It does ride higher, but the buoyant force equals the unchanged weight of the float in both liquids.',
          'The buoyant force is unchanged, but a denser liquid supports the same weight with less submerged volume, not more.',
          'Both parts are wrong: the float rides higher, and the buoyant force still equals its weight.',
        ],
      },
      {
        kind: 'passage',
        module: 4,
        sirs: 3,
        skill: 'Adhesion and cohesion (wetting)',
        question: 'Which statement best explains why organic residue was removed from the plate before each measurement?',
        options: [
          'Residue would add to the weight of the plate, and the reading at first contact would be too large.',
          'Residue would add to the volume of the plate, and the buoyant force at first contact would be too large.',
          'Residue would strengthen cohesion within the liquid, and its surface would pull harder on the plate.',
          'Residue would weaken adhesion of the liquid to the plate, and the surface would not pull with the full force.',
        ],
        correctAnswer: 3,
        explanation: 'The relation $F = \\gamma p$ is stated for a liquid that adheres to platinum and climbs the plate. A greasy film is a surface that water adheres to only weakly, so the liquid would not climb the plate and the surface would pull down with less than $\\gamma p$. The surface tension computed from the reading would then be too low.',
        optionExplanations: [
          'The sensor is zeroed with the dry plate hanging in air, so the weight of the plate does not enter any reading.',
          'At first contact no part of the plate is below the surface, so there is no buoyant force to change.',
          'A film on the plate changes how the liquid meets the plate; it does not strengthen the attractions within the liquid.',
          'Correct: the downward pull $\\gamma p$ requires the liquid to adhere to the plate, and a greasy film weakens adhesion.',
        ],
      },
      {
        kind: 'passage',
        module: 4,
        sirs: 4,
        skill: 'Surfactant and surface tension (interpreting a plateau)',
        question: 'The readings for the 40 μg/mL and 50 μg/mL samples in Table 1 are equal. Which explanation is best supported by the passage?',
        options: [
          'The buoyant force on the plate grows with concentration and offsets any further fall.',
          'The surface tension has reached zero, which is the lowest value that it can take.',
          'The surface holds all the surfactant it can, and added extract stays below the surface.',
          'The extract raises the density of the saline, which strengthens cohesion at the surface.',
        ],
        correctAnswer: 2,
        explanation: 'Surfactant lowers the surface tension only through the molecules that sit at the surface. Up to 30 μg/mL each addition lowers the reading by the same amount, but between 40 and 50 μg/mL the reading does not move, so the surface tension is no longer changing. This is what is expected once the surface is fully occupied: further extract remains in the liquid below, where it has no effect on the surface.',
        optionExplanations: [
          'At first contact no part of the plate is below the surface, so no buoyant force acts in these readings.',
          'A reading of 1.25 mN corresponds to a surface tension of 0.025 N/m, which is well above zero.',
          'Correct: only surfactant at the surface lowers the surface tension, so a full surface gives a constant reading.',
          'The hydrometer showed the same density for every sample, and surfactant weakens cohesion at the surface.',
        ],
      },
    ],
  },

  /* ================================================================ */
  {
    id: 'pp-mcat-fl3-a',
    lessonKey: 'mcat-fl3',
    slot: 1,
    title: 'Calibrating a Venturi flow meter',
    blocks: [
      {
        text: 'A Venturi meter infers the flow rate of a liquid from the pressure difference between a wide section of pipe and a narrow throat. Before one such meter was put into service, technicians checked it with water (density $1.0 \\times 10^{3}$ kg/m³) using the apparatus shown in Figure 1.',
      },
      {
        text: 'A wide, open tank was supplied continuously with water, and an overflow pipe kept the water surface at a fixed height $h$ above the axis of a horizontal pipe that left the tank near its base. The pipe consisted of a wide section (cross-sectional area 2.0 cm²), a throat (1.0 cm²), a second wide section (2.0 cm²) and an outlet nozzle (0.40 cm²), from which the water emerged into the air as a horizontal jet. Open vertical glass tubes were joined to the top of the first wide section and to the top of the throat through small holes drilled flush with the inner wall of the pipe. The height of the water column in each tube was read against a scale. With the nozzle closed by a stopper, the columns in both tubes stood level with the water surface in the tank.',
      },
      {
        figure: {
          label: 'Figure 1',
          caption: 'Constant-level tank, Venturi meter and outlet nozzle (not to scale)',
          svg: FL3_RIG_SVG,
          alt: 'An open tank with an internal overflow pipe holds water at a constant height h above the axis of a horizontal pipe leaving its base. The pipe has a wide section of 2.0 square centimeters, a throat of 1.0 square centimeters, a second wide section of 2.0 square centimeters and a nozzle of 0.40 square centimeters, from which a jet falls into a graduated container. Open glass tubes rise from the first wide section and from the throat; the water stands lower in the tube over the throat by a height difference delta h, and both columns stand below the level in the tank.',
        },
      },
      {
        text: 'For each setting of $h$, the jet was directed into a graduated container for 10 s and the volume collected was recorded (Table 1). When $h$ was 1.25 m, the water column above the wide section stood 15.0 cm higher than the column above the throat.',
      },
      {
        figure: {
          label: 'Table 1',
          caption: 'Volume of water collected from the nozzle in 10 s',
          table: '| Height of tank surface, $h$ (m) | Volume collected in 10 s (L) |\n|---|---|\n| 0.20 | 0.80 |\n| 1.25 | 2.0 |\n| 1.80 | 2.4 |',
        },
      },
      {
        text: 'The technicians compared these results with a model that treats the water as an ideal fluid: incompressible, non-viscous and in steady flow, with the tank surface at rest. Before rounding to the values in Table 1, the measured volumes agreed with the model to within 2%, and every difference was in the same direction. (Note: $g$ = 10 m/s²; 1 L = $10^{-3}$ m³ = 1000 cm³.)',
      },
    ],
    questions: [
      {
        kind: 'passage',
        module: 1,
        sirs: 2,
        skill: 'Flow rate and continuity (Q = Av)',
        question: 'What was the speed of the water in the throat when $h$ was 1.80 m?',
        options: ['0.24 m/s', '1.2 m/s', '2.4 m/s', '6.0 m/s'],
        correctAnswer: 2,
        explanation: 'The flow rate is the volume collected divided by the time: 2.4 L in 10 s is 240 cm³/s. The same flow rate passes every cross-section, so the speed in the throat is $Q/A = (240 \\text{ cm}^3/\\text{s})/(1.0 \\text{ cm}^2) = 240$ cm/s, or 2.4 m/s.',
        optionExplanations: [
          'This divides 0.24 L/s by 1.0 cm² without converting liters to cubic centimeters.',
          'This is the speed in the wide sections, where the area is 2.0 cm², not the speed in the throat.',
          'Correct: $v = Q/A = (240 \\text{ cm}^3/\\text{s})/(1.0 \\text{ cm}^2) = 240$ cm/s = 2.4 m/s.',
          'This is the speed of the jet leaving the nozzle; the water is slower where the pipe is wider.',
        ],
      },
      {
        kind: 'passage',
        module: 2,
        sirs: 2,
        skill: "Bernoulli's equation (pressure in a constriction)",
        question: 'According to the ideal-fluid model, what was the gauge pressure of the water in the throat when $h$ was 1.25 m?',
        options: ['2.0 kPa', '10.5 kPa', '12.0 kPa', '12.5 kPa'],
        correctAnswer: 1,
        explanation: 'Continuity first: the flow rate was 2.0 L in 10 s, or $2.0 \\times 10^{-4}$ m³/s, so the speed in the throat was $(2.0 \\times 10^{-4})/(1.0 \\times 10^{-4}) = 2.0$ m/s. Then apply Bernoulli\'s equation between the tank surface (gauge pressure zero, at rest, height $h$) and the throat (height zero): $\\rho g h = P + \\frac{1}{2}\\rho v^2$. So $P = (1000)(10)(1.25) - \\frac{1}{2}(1000)(2.0)^2 = 12\\,500 - 2000 = 10\\,500$ Pa.',
        optionExplanations: [
          'This is only the kinetic term, $\\frac{1}{2}\\rho v^2$, which is the amount by which the pressure falls below $\\rho g h$.',
          'Correct: $P = \\rho g h - \\frac{1}{2}\\rho v^2 = 12.5 - 2.0 = 10.5$ kPa, with $v$ = 2.0 m/s from continuity.',
          'This uses the speed in the wide section, 1.0 m/s, and so gives the gauge pressure there, not in the throat.',
          'This is the hydrostatic value $\\rho g h$, which would hold only if the water in the pipe were at rest.',
        ],
      },
      {
        kind: 'passage',
        module: 3,
        sirs: 4,
        skill: "Torricelli's theorem (square-root dependence)",
        question: 'Based on Table 1 and the model, what height $h$ would be needed to collect 0.40 L of water in 10 s?',
        options: ['0.05 m', '0.10 m', '0.14 m', '0.40 m'],
        correctAnswer: 0,
        explanation: 'The jet leaves the nozzle at $v = \\sqrt{2gh}$, and the volume collected is the nozzle area times this speed times the time, so the volume is proportional to $\\sqrt{h}$. The table agrees: raising $h$ from 0.20 m to 1.80 m, a factor of 9, triples the volume. Half of the 0.80 L collected at 0.20 m therefore needs one-quarter of the height, 0.05 m.',
        optionExplanations: [
          'Correct: the volume is proportional to $\\sqrt{h}$, so half the volume needs one-quarter of 0.20 m.',
          'This halves the height to halve the volume, which treats the exit speed as proportional to $h$.',
          'This divides 0.20 m by $\\sqrt{2}$, taking the square root when the ratio should be squared.',
          'This doubles the height where a decrease is needed; a lower surface gives a slower jet.',
        ],
      },
      {
        kind: 'passage',
        module: 4,
        sirs: 2,
        skill: 'Venturi meter (height difference and flow rate)',
        question: 'According to the ideal-fluid model, what was the difference between the heights of the two water columns when $h$ was 0.20 m?',
        options: ['2.4 cm', '6.0 cm', '9.5 cm', '15.0 cm'],
        correctAnswer: 0,
        explanation: 'The height difference measures $\\Delta P = \\frac{1}{2}\\rho(v_2^2 - v_1^2)$, and both speeds are proportional to the flow rate, so $\\Delta h$ is proportional to the flow rate squared. The flow rate at 0.20 m is $0.80/2.0 = 0.40$ of its value at 1.25 m, so $\\Delta h = (0.40)^2(15.0 \\text{ cm}) = 2.4$ cm. Directly: the speeds are 0.40 and 0.80 m/s, giving $\\Delta P$ = 240 Pa and $\\Delta h = \\Delta P/\\rho g$ = 0.024 m.',
        optionExplanations: [
          'Correct: $\\Delta h$ goes as the flow rate squared, and $(0.40)^2 \\times 15.0$ cm = 2.4 cm.',
          'This scales the height difference in direct proportion to the flow rate, without squaring the ratio 0.40.',
          'This scales by the square root of 0.40, but the pressure difference goes as the speed squared.',
          'This assumes the height difference is set by the pipe areas alone, but it also depends on the flow rate.',
        ],
      },
      {
        kind: 'pseudo-discrete',
        module: 4,
        sirs: 3,
        skill: 'Static and stagnation pressure (pitot tube)',
        question: 'Suppose the glass tube over the throat had instead ended in an opening inside the pipe that faced directly into the oncoming water. Compared with the reading from the flush hole, the water column in that tube would stand:',
        options: [
          'lower, because the water moves fastest at the center of the throat.',
          'lower, because the passing water would draw liquid down the tube.',
          'at the same height, because pressure acts equally in all directions.',
          'higher, because water brought to rest at the opening gains pressure.',
        ],
        correctAnswer: 3,
        explanation: 'Water that meets an opening facing upstream is brought to rest there, and its kinetic energy per unit volume becomes pressure. The tube would then register the stagnation pressure, $P + \\frac{1}{2}\\rho v^2$, as a pitot tube does. A hole flush with the wall, which the water slides past, registers the static pressure $P$ that the Venturi relation requires.',
        optionExplanations: [
          'An upstream-facing opening stops the water in front of it, which raises the pressure there by $\\frac{1}{2}\\rho v^2$.',
          'Moving fluid does not pull on the column; the column height is set by the pressure at the opening.',
          'That holds at a point in a fluid at rest; here the opening stops moving water and reads the stagnation pressure.',
          'Correct: the opening would read the stagnation pressure, $P + \\frac{1}{2}\\rho v^2$, which exceeds the static pressure.',
        ],
      },
      {
        kind: 'passage',
        module: 2,
        sirs: 3,
        skill: "Bernoulli's equation (limits of the ideal-fluid model)",
        question: 'If the small differences between the measured volumes and the model arose because water is slightly viscous, then compared with the values from the model the measured volumes were:',
        options: [
          'smaller, because viscous water is denser than the ideal fluid of the model.',
          'smaller, because friction in the pipe turned some mechanical energy into heat.',
          'larger, because friction in the pipe raised the pressure that drives the jet.',
          'larger, because viscous water keeps the speed it had in the wide sections.',
        ],
        correctAnswer: 1,
        explanation: 'The model assumes a non-viscous fluid, so all of the potential energy lost between the tank surface and the nozzle appears as kinetic energy of the jet, giving $v = \\sqrt{2gh}$. In real water, friction between layers and at the pipe wall converts part of that energy to heat. The jet then leaves more slowly than $\\sqrt{2gh}$, and the volume collected in 10 s, which is the nozzle area times the speed times the time, is smaller than the model predicts.',
        optionExplanations: [
          'Viscosity is internal friction, not density, and the exit speed in the model does not depend on density in any case.',
          'Correct: energy lost to friction is not available as kinetic energy, so the jet is slower and less volume is collected.',
          'Friction removes mechanical energy from the water, so the pressure falls along the pipe and cannot rise because of it.',
          'Continuity still sets the speed in each section from the flow rate; viscosity does not preserve the wide-section speed.',
        ],
      },
    ],
  },

  /* ================================================================ */
  {
    id: 'pp-mcat-fl4-a',
    lessonKey: 'mcat-fl4',
    slot: 1,
    title: 'Pressure and flow in the renal microcirculation',
    blocks: [
      {
        text: 'Blood reaches each nephron of the kidney through an afferent arteriole, passes through the glomerular capillaries, and leaves through an efferent arteriole that leads to a second capillary bed, the peritubular capillaries, before it drains to the renal vein (Figure 1). The roughly $2 \\times 10^{6}$ nephrons of the two kidneys are supplied in parallel by branches of the renal arteries. In the glomerular capillaries, about 10% of the volume of the entering blood is filtered into the tubule as a fluid that contains no cells; the remainder continues into the efferent arteriole.',
      },
      {
        figure: {
          label: 'Figure 1',
          caption: 'Path of blood through the vessels of one nephron (schematic, not to scale)',
          svg: FL4_NEPHRON_SVG,
          alt: 'Blood flows left to right through vessels in series: the renal artery, a narrow afferent arteriole, a tuft of glomerular capillaries inside the round Bowman’s capsule, a narrow efferent arteriole, a network of peritubular capillaries and the renal vein. An arrow shows filtrate leaving the capsule toward the tubule. A note states that this is one of about two million pathways arranged in parallel.',
        },
      },
      {
        text: 'A simple model treats the renal circulation as three resistances in series: all of the afferent arterioles together, all of the efferent arterioles together, and the vessels downstream of them. The resistance of each segment is defined as the pressure difference across it divided by the blood flow through it, and the small loss of volume by filtration is ignored. A typical afferent arteriole has an inner radius of 10 μm and divides into about 25 glomerular capillaries, each of inner radius 4 μm.',
      },
      {
        text: 'In anesthetized animals, pressures inside these vessels can be measured directly with fine fluid-filled pipettes, and the total renal blood flow with a probe on the renal artery. Table 1 gives mean values, scaled to the two human kidneys, before and during infusion of drug X, a hormone analog that acts on the smooth muscle of arterioles. The arterial hematocrit was 0.45 throughout.',
      },
      {
        figure: {
          label: 'Table 1',
          caption: 'Renal blood flow and mean pressures before (control) and during infusion of drug X',
          table: '| Condition | Renal blood flow (L/min) | Renal artery (mmHg) | Glomerular capillaries (mmHg) | Peritubular capillaries (mmHg) | Renal vein (mmHg) |\n|---|---|---|---|---|---|\n| Control | 1.00 | 100 | 60 | 20 | 4 |\n| Drug X | 0.75 | 100 | 70 | 16 | 4 |',
        },
      },
      {
        text: 'Arterioles are narrow, muscular vessels: contraction of the smooth muscle in the wall narrows the lumen, and relaxation widens it. Because the afferent and efferent arterioles lie on either side of the glomerular capillaries, a change in one set of vessels does not have the same effect on glomerular pressure as a change in the other.',
      },
    ],
    questions: [
      {
        kind: 'passage',
        module: 1,
        sirs: 2,
        skill: 'Viscosity and hematocrit',
        question: 'Compared with the blood in an afferent arteriole, the blood that enters an efferent arteriole has a hematocrit of about:',
        options: [
          '0.41 and a lower viscosity.',
          '0.41 and a higher viscosity.',
          '0.50 and a lower viscosity.',
          '0.50 and a higher viscosity.',
        ],
        correctAnswer: 3,
        explanation: 'Hematocrit is the fraction of the blood volume occupied by red cells. Filtration removes 10% of the volume but no cells, so the same cells occupy 0.90 of the original volume: $0.45/0.90 = 0.50$. The viscosity of blood rises with hematocrit, so the blood leaving the glomerulus is more viscous.',
        optionExplanations: [
          'This multiplies 0.45 by 0.90, but removing fluid that contains no cells concentrates the cells that remain.',
          'Viscosity does rise, but the hematocrit is 0.45 divided by 0.90, not multiplied by it.',
          'The hematocrit is right, but more red cells mean more internal friction, so the viscosity is higher.',
          'Correct: the same cells in 0.90 of the volume give $0.45/0.90 = 0.50$, and viscosity rises with hematocrit.',
        ],
      },
      {
        kind: 'passage',
        module: 3,
        sirs: 4,
        skill: 'Flow, pressure difference and resistance in series',
        question: 'Which conclusion about drug X is best supported by Table 1 and the model?',
        options: [
          'It dilated the afferent arterioles and did not affect the efferent arterioles.',
          'It dilated the afferent arterioles and constricted the efferent arterioles.',
          'It did not affect the afferent arterioles and constricted the efferent arterioles.',
          'It constricted the afferent arterioles and constricted the efferent arterioles.',
        ],
        correctAnswer: 2,
        explanation: 'Resistance is the pressure difference divided by the flow, so each pressure drop must be divided by the flow measured in the same condition. Afferent: $(100 - 60)/1.00 = 40$ before and $(100 - 70)/0.75 = 40$ mmHg·min/L during the infusion, so it is unchanged. Efferent: $(60 - 20)/1.00 = 40$ before and $(70 - 16)/0.75 = 72$ during, so it rose. A rise in resistance means a smaller radius: the efferent arterioles constricted.',
        optionExplanations: [
          'The afferent pressure drop fell from 40 to 30 mmHg only because the flow fell; the ratio of drop to flow is unchanged.',
          'The efferent conclusion is right, but the smaller afferent pressure drop reflects the lower flow, not a lower resistance.',
          'Correct: the afferent resistance stays at 40 mmHg·min/L while the efferent resistance rises from 40 to 72.',
          'A fall in flow does not show that every segment constricted; the afferent ratio of pressure drop to flow is unchanged.',
        ],
      },
      {
        kind: 'passage',
        module: 2,
        sirs: 2,
        skill: "Poiseuille's law in a series pathway",
        question: 'Suppose an agent reduced the inner radius of every afferent arteriole by 10% and changed nothing else, with the renal artery and renal vein pressures of Table 1. According to the model, the renal blood flow and the glomerular capillary pressure would be closest to: (Note: $0.9^4 \\approx 0.66$.)',
        options: [
          '0.67 L/min and 60 mmHg',
          '0.83 L/min and 50 mmHg',
          '0.83 L/min and 67 mmHg',
          '1.00 L/min and 40 mmHg',
        ],
        correctAnswer: 1,
        explanation: 'The control row gives the three resistances: $(100 - 60)/1.00 = 40$, $(60 - 20)/1.00 = 40$ and $(20 - 4)/1.00 = 16$ mmHg·min/L. Resistance goes as $1/r^4$, so the afferent resistance becomes $40/0.66 \\approx 60$, and the series total is about $60 + 40 + 16 = 116$. The flow is $96/116 \\approx 0.83$ L/min, and the glomerular pressure is $100 - (0.83)(60) \\approx 50$ mmHg. A larger resistance upstream of the glomerulus lowers both the flow and the glomerular pressure.',
        optionExplanations: [
          'This divides the whole flow by 1.5, as if the afferent arterioles were the only resistance in the pathway.',
          'Correct: the total resistance rises from 96 to about 116, so the flow is about 0.83 L/min, and $100 - (0.83)(60) \\approx 50$ mmHg.',
          'The flow is right, but this subtracts the afferent drop using the old resistance of 40 in place of the new 60.',
          'This holds the flow at its control value, but the pressures are fixed, so a larger total resistance lowers the flow.',
        ],
      },
      {
        kind: 'passage',
        module: 4,
        sirs: 2,
        skill: 'Continuity in a branching network (total area)',
        question: 'Ignoring the volume lost by filtration, the average speed of blood in one glomerular capillary is about how many times its average speed in the afferent arteriole that supplies it?',
        options: ['1/25', '1/4', '2.5', '6.25'],
        correctAnswer: 1,
        explanation: 'The flow is known to be the same through the arteriole and through its capillaries taken together, so this is a continuity question, and for branches the total area counts. The area of the arteriole is proportional to $10^2 = 100$, and the 25 capillaries together have an area proportional to $25 \\times 4^2 = 400$. Four times the total area means one-quarter of the speed.',
        optionExplanations: [
          'This divides the speed by the number of capillaries without accounting for the area of each one.',
          'Correct: the total capillary area is $25 \\times 16 = 400$ against 100 for the arteriole, so the speed is one-quarter.',
          'This is the ratio of the two radii, which is not how speed scales and ignores the 25 parallel branches.',
          'This compares the arteriole with a single capillary, $(10/4)^2$, as if all of the flow passed through one branch.',
        ],
      },
      {
        kind: 'pseudo-discrete',
        module: 4,
        sirs: 3,
        skill: "Choosing the flow regime (Poiseuille or Bernoulli)",
        question: "The model obtains the pressure drop along the arterioles from a resistance, as in Poiseuille's law, and not from Bernoulli's equation. Which property of arterioles best justifies this choice?",
        options: [
          'They are long compared with their radius, so friction in the viscous blood accounts for the drop.',
          'They carry blood faster than the renal artery does, so the kinetic energy term accounts for the drop.',
          'They carry turbulent flow, so mechanical energy is not conserved along a streamline within them.',
          'They narrow over a very short distance, so the blood passing through them behaves as an ideal fluid.',
        ],
        correctAnswer: 0,
        explanation: "Bernoulli's equation assumes that no mechanical energy is lost, so it predicts no pressure drop along a uniform, level vessel. In a long, narrow vessel, friction between layers of the viscous blood converts mechanical energy to heat, and the pressure falls steadily along the length. That is the regime of Poiseuille's law, in which the pressure difference equals the flow times a resistance.",
        optionExplanations: [
          'Correct: along a long, narrow vessel, viscous friction takes the pressure, which Bernoulli\'s equation ignores.',
          'Blood is slower in the arterioles, because their total area is larger, and a kinetic term would call for Bernoulli\'s equation.',
          'Flow in arterioles is laminar, and in turbulent flow neither Poiseuille\'s law nor Bernoulli\'s equation would apply.',
          'A short narrowing is the case in which Bernoulli\'s equation is used, which is the opposite of the choice made here.',
        ],
      },
      {
        kind: 'passage',
        module: 3,
        sirs: 2,
        skill: 'Resistances in parallel',
        question: 'In the model, the resistance of a single afferent arteriole is approximately how many times the combined resistance of all of the afferent arterioles?',
        options: ['$5 \\times 10^{-7}$', '1', '$1.4 \\times 10^{3}$', '$2 \\times 10^{6}$'],
        correctAnswer: 3,
        explanation: 'The afferent arterioles of the $2 \\times 10^{6}$ nephrons are in parallel, so the reciprocals of their resistances add. For $N$ equal resistances $R$ in parallel, the combined resistance is $R/N$, which is lower than that of any single vessel. One arteriole therefore has $N = 2 \\times 10^{6}$ times the combined resistance.',
        optionExplanations: [
          'This is $1/N$; it gives the combined resistance as a fraction of a single one, which inverts the ratio asked for.',
          'Parallel vessels share the same pressure difference, not the same resistance as their combination.',
          'This is the square root of $N$; identical parallel resistances combine as $R/N$, with no square root.',
          'Correct: $N$ equal resistances in parallel combine to $R/N$, so one vessel has $N$ times the combined value.',
        ],
      },
    ],
  },
]
