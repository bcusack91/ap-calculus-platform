/**
 * The website video lesson for Electrostatics Part 2: Electric Fields, built
 * from the SECTIONS of the YouTube videos: which section carries which
 * checkpoint question, and the worked examples' numeric answer keys. This is
 * the question → section map; `sync-electrostatics2.ts` writes it to the
 * database.
 *
 * All eight videos are voiced (exports "p2 c01 The Electric Field v1" …
 * "p2 c08 Charges in a Uniform Field Examples v1", cut into
 * public/video-lessons/mcat-es2/ with _manim/tools/web_clips.py). Question
 * rules (owner, 2026-11-16): at most one question on a regular section,
 * exactly three on a "Remember" section, at least three spread through each
 * concept video, and each one on the section that teaches it; numeric answer
 * keys on every problem section. Sizes are typed as numbers; directions and
 * signs are asked in a choice question in the same problem step.
 *
 * Worked-example solutions are one section per lettered part
 * (`03-ex1-solution-a`, `-b`, …; owner, 2026-11-21). Every part is a
 * `solution` step, in order. The player's "Skip the solution" skips only the
 * step right after the problem (part a); per-part skipping is not built yet.
 *
 * MCAT-only sections (left out when these videos build the AP Physics 2
 * lesson): video 5 `07-dipole-torque` (and the shot list's question 3 on it),
 * and video 8 Example 2, gel electrophoresis (`04-ex2-problem`,
 * `05-ex2-solution-a` … `-d`, and the shot list's question 3 in the recap).
 */
import { shotList } from '../../src/data/video-shot-lists/mcat-prep/electrostatics-part2-electric-fields'
import type { CheckpointQuestion } from '../../src/lib/video-lesson-core'
import type { LessonSpec, SectionSpec } from './lesson-spec'
import { RECAP } from './electrostatics2-recap-questions'
import { FIG } from './electrostatics2-figures'

const plan = (video: number, index: number): CheckpointQuestion => {
  const q = shotList.clips[video - 1]?.checkpoint[index]
  if (!q) throw new Error(`shot list has no question ${index} for clip ${video}`)
  return q
}

/** One solution section per lettered part: `03-ex1-solution-a` … for Example 1, `05-ex2-solution-a` … for Example 2. */
const solutionParts = (example: 1 | 2, letters: string): SectionSpec[] =>
  [...letters].map((p) => ({ id: `${example === 1 ? '03-ex1' : '05-ex2'}-solution-${p}`, title: `Example ${example}: the solution, part (${p})`, role: 'solution' }))

const K = 'Use k = 9.0 × 10⁹ N·m²/C².'

export const LESSON: LessonSpec = {
  key: 'mcat-es2',
  topicSlug: 'mcat-physics-electricity-electric-fields-mcat',
  courseSlug: 'mcat-prep',
  title: 'Electrostatics Part 2: Electric Fields',
  instructor: {
    slug: 'brendan-cusack',
    name: 'Brendan Cusack',
    headline: 'Physics & MCAT tutor',
    bio: 'Teaches MCAT physics and AP Physics in live StudyMondo classes and on the StudyMondo YouTube channel.',
    email: 'brendan@cusackprep.com',
    photoUrl: '/instructors/brendan-cusack.png',
    courses: ['mcat-prep'],
  },
  videos: [
    {
      video: 1,
      sections: [
        { id: '02-field-idea', title: 'A charge sets up a field', role: 'teach', questions: [RECAP[1][0]] },
        { id: '03-field-definition', title: 'The field is force per unit charge: E = F/q₀', role: 'teach' },
        { id: '04-force-from-field', title: 'F = qE: along E for +, against E for −', role: 'teach', questions: [plan(1, 1)] },
        { id: '05-point-charge', title: 'The field of a point charge: |E| = k|Q|/r²', role: 'teach', questions: [plan(1, 2)] },
        { id: '06-inverse-square', title: 'Inverse square: twice as far, a quarter of the field', role: 'teach', questions: [plan(1, 0)] },
        { id: '07-recap', title: 'Remember', role: 'teach', questions: RECAP[1].slice(1) },
      ],
    },
    {
      video: 2,
      sections: [
        {
          id: '02-ex1-problem',
          title: 'Example 1: the problem',
          role: 'problem',
          questions: [
            {
              kind: 'numeric',
              question: `Example 1. A small sphere carries a charge of −8.0 nC. Point P is 0.40 m due east of it. ${K} (b) A bead with charge +2.0 nC is placed at P. (c) The bead is replaced by an electron (charge −1.6 × 10⁻¹⁹ C). (d) A second point is 1.2 m due east of the sphere.`,
              parts: [
                { label: 'a', prompt: 'The size of the field at P', answer: 450, unit: 'N/C', expected: '450 N/C' },
                { label: 'b', prompt: 'The size of the force on the bead', answer: 9.0e-7, unit: 'N', expected: '9.0 × 10⁻⁷ N' },
                { label: 'c', prompt: 'The size of the force on the electron', answer: 7.2e-17, unit: 'N', expected: '7.2 × 10⁻¹⁷ N' },
                { label: 'd', prompt: 'The size of the field 1.2 m east of the sphere', answer: 50, unit: 'N/C', expected: '50 N/C' },
              ],
              explanation:
                '(a) Convert first: 8.0 nC = 8.0 × 10⁻⁹ C. |E| = k|Q|/r² = (9.0 × 10⁹)(8.0 × 10⁻⁹)/(0.40)² = 72/0.16 = 450 N/C. Forgetting to square the distance is a common trap. (b) F = qE = (2.0 × 10⁻⁹)(450) = 9.0 × 10⁻⁷ N. (c) Use the size of the electron’s charge: (1.6 × 10⁻¹⁹)(450) = 7.2 × 10⁻¹⁷ N. (d) 1.2 m is 3 times 0.40 m, so the field drops by 3² = 9: 450/9 = 50 N/C.',
            },
            {
              question: 'Example 1, directions. Which way do the field at P, the force on the +2.0 nC bead and the force on the electron point?',
              options: [
                'Field west; bead pushed east; electron pushed east',
                'Field east; bead pushed east; electron pulled west',
                'Field west; bead pulled west; electron pushed west',
                'Field west; bead pulled west; electron pushed east',
              ],
              correctAnswer: 3,
              explanation:
                'The sphere is negative, so its field points toward it: at P, east of the sphere, that is west. The positive bead is pushed along the field, west, toward the sphere; the negative electron is pushed against it, east, away from the sphere. Pointing the field east draws a negative charge’s field outward, and giving the electron or the bead the wrong sign’s rule reverses its force.',
            },
          ],
        },
        ...solutionParts(1, 'abcd'),
        {
          id: '04-ex2-problem',
          title: 'Example 2: the problem',
          role: 'problem',
          questions: [
            {
              kind: 'numeric',
              question: `Example 2. A +3.0 nC test charge at point P feels a force of 6.0 × 10⁻⁵ N directed toward a small charged sphere 0.30 m away. ${K} (c) The test charge is replaced by a −6.0 nC charge.`,
              parts: [
                { label: 'a', prompt: 'The size of the field at P', answer: 2.0e4, unit: 'N/C', expected: '2.0 × 10⁴ N/C' },
                { label: 'b', prompt: 'The size of the sphere’s charge, in microcoulombs', answer: 0.2, unit: 'μC', expected: '0.20 μC (2.0 × 10⁻⁷ C)' },
                { label: 'c', prompt: 'The size of the force on the −6.0 nC charge', answer: 1.2e-4, unit: 'N', expected: '1.2 × 10⁻⁴ N' },
                { label: 'd', prompt: 'How far from the sphere the field is 5.0 × 10³ N/C', answer: 0.6, unit: 'm', expected: '0.60 m' },
              ],
              explanation:
                '(a) E = F/q = (6.0 × 10⁻⁵)/(3.0 × 10⁻⁹) = 2.0 × 10⁴ N/C. (b) Turn the field formula around: |Q| = Er²/k = (2.0 × 10⁴)(0.30)²/(9.0 × 10⁹) = 2.0 × 10⁻⁷ C = 0.20 μC. (c) Same spot, same field: (6.0 × 10⁻⁹)(2.0 × 10⁴) = 1.2 × 10⁻⁴ N; twice the charge, twice the force. (d) 2.0 × 10⁴ over 5.0 × 10³ is 4, so the field must drop to a quarter, and the distance doubles: 0.60 m. Making it 4 times as far is a common trap.',
            },
            {
              question: 'Example 2, directions and sign. Which way does the field at P point, what is the sign of the sphere’s charge, and which way is the −6.0 nC charge pushed?',
              options: [
                'Field toward the sphere; sphere negative; pushed away from it',
                'Field toward the sphere; sphere positive; pushed toward it',
                'Field away from the sphere; sphere positive; pushed away from it',
                'Field toward the sphere; sphere negative; pushed toward it',
              ],
              correctAnswer: 0,
              explanation:
                'The test charge is positive, so the field points the same way as the force on it: toward the sphere. A field pointing toward a charge means that charge is negative. The −6.0 nC charge is pushed against the field, away from the sphere, as two negative charges repel. Taking a negative charge’s force as the field’s direction, or a field toward the sphere as a positive source, are the traps.',
            },
          ],
        },
        ...solutionParts(2, 'abcd'),
        { id: '06-recap', title: 'Remember: the method', role: 'teach', questions: [plan(2, 0), plan(2, 1), plan(2, 2)] },
      ],
    },
    {
      video: 3,
      sections: [
        { id: '02-superposition', title: 'Superposition: fields add as vectors', role: 'teach' },
        { id: '03-on-a-line', title: 'On a line: add with signs', role: 'teach', questions: [plan(3, 0)] },
        { id: '04-null-points', title: 'Null points: where the fields cancel', role: 'teach', questions: [plan(3, 1)] },
        { id: '05-locate', title: 'Locating a null point: the square root of the charge ratio', role: 'teach', questions: [RECAP[3][0]] },
        { id: '06-components', title: 'Off a line: components and symmetry', role: 'teach', questions: [plan(3, 2)] },
        { id: '07-no-force', title: 'Zero field, zero force', role: 'teach' },
        { id: '08-recap', title: 'Remember', role: 'teach', questions: RECAP[3].slice(1) },
      ],
    },
    {
      video: 4,
      sections: [
        {
          id: '02-ex1-problem',
          title: 'Example 1: the problem',
          role: 'problem',
          questions: [
            {
              kind: 'numeric',
              figure: FIG.v4_ex1,
              question: `Example 1. A +9.0 nC charge is fixed at x = 0 and a +4.0 nC charge at x = 0.60 m. ${K}`,
              parts: [
                { label: 'a', prompt: 'The size of the +9.0 nC charge’s field at the midpoint, x = 0.30 m', answer: 900, unit: 'N/C', expected: '900 N/C' },
                { label: 'a', prompt: 'The size of the +4.0 nC charge’s field at the midpoint', answer: 400, unit: 'N/C', expected: '400 N/C' },
                { label: 'b', prompt: 'The size of the net field at the midpoint', answer: 500, unit: 'N/C', expected: '500 N/C' },
                { label: 'c', prompt: 'The position on the x-axis where the field is zero', answer: 0.36, unit: 'm', expected: 'x = 0.36 m' },
              ],
              explanation:
                '(a) Both charges are 0.30 m from the midpoint, so r² = 0.09: (9.0 × 10⁹)(9.0 × 10⁻⁹)/0.09 = 81/0.09 = 900 N/C, and 36/0.09 = 400 N/C. (b) Each field points away from its own charge, so they point opposite ways: 900 − 400 = 500 N/C. Adding them because both are “away” fields is a common trap. (c) Like charges, so the null point is between them, nearer the smaller one: r₁/r₂ = √(9.0/4.0) = 1.5 and r₁ + r₂ = 0.60 m, so r₂ = 0.24 m and r₁ = 0.36 m: x = 0.36 m. Check: 81/0.36² and 36/0.24² are both 625 N/C.',
            },
            {
              kind: 'numeric',
              figure: FIG.v4_ex1,
              question: 'Example 1, part (d). An electron (charge −1.6 × 10⁻¹⁹ C) is placed at the midpoint.',
              parts: [{ label: 'd', prompt: 'The size of the force on the electron', answer: 8.0e-17, unit: 'N', expected: '8.0 × 10⁻¹⁷ N' }],
              explanation: 'Use the net field from (b) and the size of the electron’s charge: F = |q|E = (1.6 × 10⁻¹⁹)(500) = 8.0 × 10⁻¹⁷ N.',
            },
            {
              question: 'Example 1, directions. Which way does the net field at the midpoint point, and which way is the electron pushed there?',
              options: [
                'Net field along −x; electron pushed along +x',
                'Net field along +x; electron pushed along +x',
                'Net field along +x; electron pushed along −x',
                'Net field along −x; electron pushed along −x',
              ],
              correctAnswer: 2,
              explanation:
                'The larger 900 N/C field points away from the +9.0 nC charge, along +x, so the net field points along +x, toward the +4.0 nC charge. The electron is negative, so it is pushed against the field: along −x, toward the +9.0 nC charge. Pushing the electron along the field, or letting the smaller charge’s field win, are the traps.',
            },
          ],
        },
        ...solutionParts(1, 'abcd'),
        {
          id: '04-ex2-problem',
          title: 'Example 2: the problem',
          role: 'problem',
          questions: [
            {
              kind: 'numeric',
              figure: FIG.v4_ex2,
              question: `Example 2. Two +5.0 nC charges are fixed at (−0.30 m, 0) and (+0.30 m, 0). Point P is at (0, 0.40 m). ${K} (c) The charge at (+0.30 m, 0) is replaced by a −5.0 nC charge.`,
              parts: [
                { label: 'a', prompt: 'The distance from P to each charge', answer: 0.5, unit: 'm', expected: '0.50 m' },
                { label: 'a', prompt: 'The size of each charge’s field at P', answer: 180, unit: 'N/C', expected: '180 N/C' },
                { label: 'b', prompt: 'The size of the net field at P', answer: 288, unit: 'N/C', expected: '288 N/C (about 2.9 × 10² N/C)' },
                { label: 'c', prompt: 'The size of the net field at P after the swap', answer: 216, unit: 'N/C', expected: '216 N/C (about 2.2 × 10² N/C)' },
              ],
              explanation:
                '(a) A 3-4-5 triangle: r = √(0.30² + 0.40²) = 0.50 m, and each field is (9.0 × 10⁹)(5.0 × 10⁻⁹)/0.50² = 45/0.25 = 180 N/C. (b) Split each field: the x-part is 180 × (0.30/0.50) = 108 N/C and the y-part 180 × (0.40/0.50) = 144 N/C. The x-parts point opposite ways and cancel; the y-parts add: 288 N/C. Adding the two 180s, or swapping the components, is a common trap. (c) Now the right-hand field points toward its charge, so the y-parts cancel and the x-parts add: 108 + 108 = 216 N/C.',
            },
            {
              kind: 'numeric',
              figure: FIG.v4_ex2c,
              question: 'Example 2, part (d). A +2.0 nC charge is placed at P in case (c).',
              parts: [{ label: 'd', prompt: 'The size of the force on it', answer: 4.32e-7, unit: 'N', expected: 'about 4.3 × 10⁻⁷ N' }],
              explanation: 'F = qE with the net field from (c): (2.0 × 10⁻⁹)(216) ≈ 4.3 × 10⁻⁷ N.',
            },
            {
              question: 'Example 2, directions. Which way does the net field at P point in part (b), with both charges positive, and in part (c), after the swap?',
              options: [
                'Along +x in (b), and along +y in (c)',
                'Along +y in (b), and along −x in (c)',
                'Along −y in (b), and along +x in (c)',
                'Along +y in (b), and along +x in (c)',
              ],
              correctAnswer: 3,
              explanation:
                'In (b) both fields point away from their positive charges, up and outward: the x-parts cancel and the net field points straight up, along +y. In (c) the negative charge’s field points toward it, down and to the right, so the y-parts cancel and both x-parts point right: along +x, from the positive charge’s side toward the negative charge’s side. A force on the +2.0 nC charge in (d) points the same way, along +x.',
            },
          ],
        },
        ...solutionParts(2, 'abcd'),
        { id: '06-recap', title: 'Remember: the method', role: 'teach', questions: [plan(4, 0), plan(4, 1), plan(4, 2)] },
      ],
    },
    {
      video: 5,
      sections: [
        { id: '02-field-lines', title: 'Field lines: a map of the field', role: 'teach', questions: [RECAP[5][0]] },
        { id: '03-density', title: 'Line density shows strength', role: 'teach' },
        { id: '04-two-charges', title: 'Two charges: like and unlike', role: 'teach', questions: [plan(5, 0)] },
        { id: '05-dipole-field', title: 'The field of a dipole', role: 'teach' },
        { id: '06-conductors', title: 'Conductors: no field inside', role: 'teach', questions: [plan(5, 1)] },
        // MCAT-only section (left out of the AP Physics 2 cut), with its MCAT-only question.
        { id: '07-dipole-torque', title: 'A dipole in a uniform field: torque, no net force', role: 'teach', questions: [plan(5, 2)] },
        { id: '08-recap', title: 'Remember', role: 'teach', questions: RECAP[5].slice(1) },
      ],
    },
    {
      video: 6,
      sections: [
        {
          id: '02-ex1-problem',
          title: 'Example 1: the problem',
          role: 'problem',
          questions: [
            {
              kind: 'numeric',
              question: 'Example 1. A field-line diagram shows two small charges, A and B. 18 lines leave A; 6 of them end on B, and the other 12 run off the edge of the page. (b) Charge B is −2.0 nC. (c) Near point X the lines are 3 times as dense as near point Y, where the field is 200 N/C. (d) An electron (charge −1.6 × 10⁻¹⁹ C) is placed at X.',
              parts: [
                { label: 'a', prompt: 'The ratio of the sizes of the charges, |q_A|/|q_B|', answer: 3, expected: '3' },
                { label: 'b', prompt: 'The size of charge A', answer: 6.0, unit: 'nC', expected: '6.0 nC (A is +6.0 nC)' },
                { label: 'c', prompt: 'The field at X', answer: 600, unit: 'N/C', expected: '600 N/C' },
                { label: 'd', prompt: 'The size of the force on the electron at X', answer: 9.6e-17, unit: 'N', expected: '9.6 × 10⁻¹⁷ N' },
              ],
              explanation:
                '(a) Line counts are proportional to charge: 18 leave A and 6 end on B, so the ratio is 18/6 = 3. The 12 lines that run off the page do not count toward B. (b) 3 × 2.0 nC = 6.0 nC. (c) The field is proportional to the line density, one for one: 3 × 200 = 600 N/C. Squaring the ratio, to get 1800 N/C, is a common trap. (d) F = |q|E = (1.6 × 10⁻¹⁹)(600) = 9.6 × 10⁻¹⁷ N.',
            },
            {
              question: 'Example 1, signs and direction. What are the signs of A and B, and which way does the force on the electron at X point?',
              options: [
                'A negative, B positive; against the field lines at X',
                'A positive, B negative; along the field lines at X',
                'A positive, B negative; against the field lines at X',
                'A negative, B positive; along the field lines at X',
              ],
              correctAnswer: 2,
              explanation:
                'Field lines start on positive charges and end on negative ones: lines leave A, so A is positive, and lines end on B, so B is negative. The electron is negative, so the force on it points against the field lines, back toward A. Reversing the signs reads the lines backward, and a force along the lines is the rule for a positive charge.',
            },
          ],
        },
        ...solutionParts(1, 'abcd'),
        {
          id: '04-ex2-problem',
          title: 'Example 2: the problem',
          role: 'problem',
          questions: [
            {
              kind: 'numeric',
              figure: FIG.v6_ex2,
              question: `Example 2. A hollow metal sphere of radius 0.20 m stands on an insulating support and carries a charge of −3.0 nC. ${K}`,
              parts: [
                { label: 'a', prompt: 'The field at the center', answer: 0, unit: 'N/C', expected: '0 (zero)' },
                { label: 'b', prompt: 'The field 0.10 m from the center', answer: 0, unit: 'N/C', expected: '0 (zero)' },
                { label: 'c', prompt: 'The size of the field just outside the surface', answer: 675, unit: 'N/C', expected: '675 N/C (about 6.8 × 10² N/C)' },
                { label: 'd', prompt: 'The size of the field 0.60 m from the center', answer: 75, unit: 'N/C', expected: '75 N/C' },
              ],
              explanation:
                '(a) In equilibrium the field inside a conductor is zero, so the field at the center is 0. (b) 0.10 m is still inside the 0.20 m sphere: also 0. Using kQ/r² inside, to get 2700 N/C, is a common trap. (c) Outside, the sphere acts like a point charge at its center, with r = 0.20 m: (9.0 × 10⁹)(3.0 × 10⁻⁹)/0.20² = 27/0.04 = 675 N/C. (d) 0.60 m is 3 times the radius, so the field is a ninth of 675: 75 N/C. Measuring r from the surface is a common trap.',
            },
            {
              question: 'Example 2, charge and direction. Where does the sphere’s charge sit, and which way does the field just outside its surface point?',
              options: [
                'Spread through the metal; perpendicular, pointing inward',
                'On the outer surface; perpendicular to it, pointing outward',
                'At the center; along the surface, around the sphere',
                'On the outer surface; perpendicular to it, pointing inward',
              ],
              correctAnswer: 3,
              explanation:
                'The excess electrons repel each other and spread out over the outer surface. Just outside, the field is perpendicular to the surface (a part along it would keep the charges moving), and the sphere is negative, so the field points toward it: inward. Outward is the direction for a positive sphere.',
            },
          ],
        },
        ...solutionParts(2, 'abcd'),
        { id: '06-recap', title: 'Remember: the method', role: 'teach', questions: [plan(6, 0), plan(6, 1), plan(6, 2)] },
      ],
    },
    {
      video: 7,
      sections: [
        { id: '02-uniform-field', title: 'Between charged plates: a uniform field', role: 'teach', questions: [plan(7, 0)] },
        { id: '03-voltage-gap', title: 'E = ΔV/d: voltage over gap', role: 'teach', questions: [RECAP[7][0]] },
        { id: '04-same-force', title: 'The same force at every point', role: 'teach' },
        { id: '05-acceleration', title: 'a = qE/m: like a dropped ball', role: 'teach', questions: [plan(7, 1)] },
        { id: '06-parabola', title: 'Fired across the field: a parabola', role: 'teach', questions: [plan(7, 2)] },
        { id: '07-gravity', title: 'Gravity: negligible for electrons, not for drops', role: 'teach' },
        { id: '08-recap', title: 'Remember', role: 'teach', questions: RECAP[7].slice(1) },
      ],
    },
    {
      video: 8,
      sections: [
        {
          id: '02-ex1-problem',
          title: 'Example 1: the problem',
          role: 'problem',
          questions: [
            {
              kind: 'numeric',
              figure: FIG.v8_ex1,
              question: 'Example 1. Two horizontal parallel plates 2.0 cm apart are connected to a battery that holds a potential difference ΔV = 400 V across them, with the top plate positive. An electron (charge −1.6 × 10⁻¹⁹ C, mass 9.1 × 10⁻³¹ kg) is released from rest at the bottom plate. Ignore gravity.',
              parts: [
                { label: 'a', prompt: 'The size of the field between the plates', answer: 2.0e4, unit: 'V/m', expected: '2.0 × 10⁴ V/m' },
                { label: 'b', prompt: 'The size of the force on the electron', answer: 3.2e-15, unit: 'N', expected: '3.2 × 10⁻¹⁵ N' },
                { label: 'c', prompt: 'The size of its acceleration', answer: 3.52e15, unit: 'm/s²', expected: 'about 3.5 × 10¹⁵ m/s²' },
                { label: 'd', prompt: 'The time it takes to reach the top plate', answer: 3.37e-9, unit: 's', expected: 'about 3.4 × 10⁻⁹ s' },
              ],
              explanation:
                '(a) Gap in meters: 2.0 cm = 0.020 m, and E = ΔV/d = 400/0.020 = 2.0 × 10⁴ V/m. Leaving the gap in centimeters is a common trap. (b) F = |q|E = (1.6 × 10⁻¹⁹)(2.0 × 10⁴) = 3.2 × 10⁻¹⁵ N; its weight, about 9 × 10⁻³⁰ N, is negligible. (c) a = F/m = (3.2 × 10⁻¹⁵)/(9.1 × 10⁻³¹) ≈ 3.5 × 10¹⁵ m/s², with the electron’s own mass, not the proton’s. (d) From rest, d = ½at², so t = √(2d/a) = √((2)(0.020)/(3.5 × 10¹⁵)) ≈ 3.4 × 10⁻⁹ s. Dropping the ½ is a common trap.',
            },
            {
              question: 'Example 1, directions. Which way does the field between the plates point, and which way is the electron pushed?',
              options: [
                'Field points up; the electron is pushed up',
                'Field points down; the electron is pushed up',
                'Field points down; the electron is pushed down',
                'Field points up; the electron is pushed down',
              ],
              correctAnswer: 1,
              explanation:
                'The field runs from the + plate to the − plate: down, from the top plate. The electron is negative, so it is pushed against the field, up, toward the positive top plate, which is why it crosses the gap. Pushing it along the field, down, is a common trap, and the field never points from the − plate to the + plate.',
            },
          ],
        },
        ...solutionParts(1, 'abcd'),
        // MCAT-only from here to the recap: Example 2, gel electrophoresis (left out of the AP Physics 2 cut).
        {
          id: '04-ex2-problem',
          title: 'Example 2: the problem',
          role: 'problem',
          questions: [
            {
              kind: 'numeric',
              question: 'Example 2. An agarose gel 15 cm long has a potential difference ΔV = 90 V applied across it, with the sample wells at the negative electrode. A DNA fragment in the gel carries a charge of −1.6 × 10⁻¹⁷ C. (c) A fragment twice as long carries twice the charge.',
              parts: [
                { label: 'a', prompt: 'The size of the field in the gel', answer: 600, unit: 'V/m', expected: '600 V/m' },
                { label: 'b', prompt: 'The size of the force on the fragment', answer: 9.6e-15, unit: 'N', expected: '9.6 × 10⁻¹⁵ N' },
                { label: 'c', prompt: 'The size of the force on the fragment twice as long', answer: 1.92e-14, unit: 'N', expected: 'about 1.9 × 10⁻¹⁴ N' },
              ],
              explanation:
                '(a) Gel length in meters: 15 cm = 0.15 m, and E = ΔV/L = 90/0.15 = 600 V/m. Leaving the length in centimeters is a common trap. (b) F = |q|E = (1.6 × 10⁻¹⁷)(600) = 9.6 × 10⁻¹⁵ N. (c) Twice the charge in the same field: (3.2 × 10⁻¹⁷)(600) ≈ 1.9 × 10⁻¹⁴ N, twice the force. The force per unit charge, the field, is the same for both.',
            },
            {
              question: 'Example 2, the direction in (b), and part (d). Toward which electrode is the fragment pushed, and after the gel has run for an hour, which of the two fragments (the original or the one twice as long) has traveled farther?',
              options: [
                'Toward the − electrode; the shorter one has gone farther',
                'Toward the + electrode; the longer one has gone farther',
                'Toward the + electrode; the shorter one has gone farther',
                'Toward the − electrode; the longer one has gone farther',
              ],
              correctAnswer: 2,
              explanation:
                'DNA is negative all along its phosphate backbone, so it is pushed against the field, which points from the + electrode back toward the wells: the fragment moves toward the + electrode. The longer fragment is pulled twice as hard, but the gel’s mesh holds it back more, so the shorter fragment travels farther. The field pulls; the gel sorts by size.',
            },
          ],
        },
        ...solutionParts(2, 'abcd'),
        { id: '06-recap', title: 'Remember: the method', role: 'teach', questions: [plan(8, 0), plan(8, 1), plan(8, 2)] },
      ],
    },
  ],
}
