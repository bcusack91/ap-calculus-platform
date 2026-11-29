/**
 * The website video lesson for Electrostatics Part 3: Electric Potential &
 * Energy (MCAT), built from the SECTIONS of the YouTube videos: which section
 * carries which checkpoint question, and the worked examples' numeric answer
 * keys. This is the question → section map; `sync-electrostatics3.ts` writes
 * it to the database.
 *
 * All eight videos are voiced (exports "p3 c01 Electric Potential Energy v1" …
 * "p3 c08 Energy Conservation for Charges Examples v1", cut into
 * public/video-lessons/mcat-es3/ with _manim/tools/web_clips.py). Question
 * rules (owner, 2026-11-16): at most one question on a regular section,
 * exactly three on a "Remember" section, at least three spread through each
 * concept video, and each one on the section that teaches it; numeric answer
 * keys on every problem section.
 *
 * A worked example's solution is one section per lettered part
 * (`03-ex1-solution-a`, `-b`, …; owner, 2026-11-21). Every part section is
 * listed in order with the role `solution`. The player excuses a
 * student from each part's section answered right on the first try (typed
 * parts by label, a multiple-choice part by the "part (c)" in its lead; see
 * src/lib/video-lesson-core.ts `solutionExcused`), and offers "Watch only
 * part (b)" beside "Watch the whole solution".
 *
 * Sections 07-membrane (video 5) and 06-membrane-ions (video 8) are
 * MCAT-only: an AP Physics 2 lesson built from these clips leaves them, and
 * the one question on each (shot-list checkpoints 5.3 and 8.3), out. Every
 * "Remember" question is on shared material.
 *
 * Narration slips (the owner left the audio; the site keeps the screen's and
 * the script's numbers): video 8, 05-ex2-solution-a and -c, say "0.90 joules"
 * where the screen shows 0.090 J; video 6, 05-ex2-solution-a, says "0.005
 * meters" where the screen shows 0.050 m.
 */
import { shotList } from '../../src/data/video-shot-lists/mcat-prep/electrostatics-part3-electric-potential'
import type { CheckpointQuestion } from '../../src/lib/video-lesson-core'
import type { LessonSpec } from './lesson-spec'
import { RECAP } from './electrostatics3-recap-questions'
import { FIG } from './electrostatics3-figures'

const plan = (video: number, index: number): CheckpointQuestion => {
  const q = shotList.clips[video - 1]?.checkpoint[index]
  if (!q) throw new Error(`shot list has no question ${index} for clip ${video}`)
  return q
}

export const LESSON: LessonSpec = {
  key: 'mcat-es3',
  topicSlug: 'mcat-physics-electricity-electric-potential-mcat',
  courseSlug: 'mcat-prep',
  title: 'Electrostatics Part 3: Electric Potential & Energy',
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
        { id: '02-stored-energy', title: 'Stored energy, and why the path does not matter', role: 'teach', questions: [plan(1, 2)] },
        { id: '03-pair-energy', title: 'The energy of a pair: U = kq₁q₂/r', role: 'teach', questions: [RECAP[1][0]] },
        { id: '04-reading-the-sign', title: 'Reading the sign of U', role: 'teach' },
        { id: '05-work', title: 'Your work and the field’s work', role: 'teach', questions: [plan(1, 0)] },
        { id: '06-distance-scaling', title: 'U goes as 1/r, the force as 1/r²', role: 'teach', questions: [plan(1, 1)] },
        { id: '07-three-charges', title: 'Three or more charges: add every pair', role: 'teach', questions: [RECAP[1][1]] },
        { id: '08-recap', title: 'Remember', role: 'teach', questions: [RECAP[1][2], RECAP[1][3], RECAP[1][4]] },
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
              question: 'Example 1. Charges of +4.0 μC and +1.0 μC are held 0.60 m apart, then pushed slowly until they are 0.20 m apart. Use k = 9.0 × 10⁹ N·m²/C².',
              parts: [
                { label: 'a', prompt: 'The electric potential energy of the pair at 0.60 m', answer: 0.06, unit: 'J', expected: '0.060 J' },
                { label: 'b', prompt: 'The electric potential energy of the pair at 0.20 m', answer: 0.18, unit: 'J', expected: '0.18 J' },
                { label: 'c', prompt: 'The work you do pushing them slowly from 0.60 m to 0.20 m', answer: 0.12, unit: 'J', expected: '+0.12 J' },
                { label: 'c', prompt: 'The work the electric field does during the same push', answer: -0.12, unit: 'J', expected: '−0.12 J' },
              ],
              explanation:
                '(a) Keep the signs and use coulombs: kq₁q₂ = (9.0 × 10⁹)(4.0 × 10⁻⁶)(1.0 × 10⁻⁶) = 0.036 J·m, and U = 0.036/0.60 = 0.060 J, positive for like charges. (b) U = 0.036/0.20 = 0.18 J: a third of the distance gives three times the energy, because U goes as 1/r. (c) ΔU = 0.18 − 0.060 = +0.12 J. Moving the charges slowly, you do +ΔU = +0.12 J and the field does −ΔU = −0.12 J, since its force points against the motion. Common traps: dividing by r², reporting the final 0.18 J as the change, and giving the field’s work your sign.',
            },
            {
              kind: 'numeric',
              question: 'Example 1, part (d). The two charges are then released from rest 0.20 m apart.',
              parts: [
                { label: 'd', prompt: 'Their total kinetic energy once they are very far apart', answer: 0.18, unit: 'J', expected: '0.18 J, shared by the two charges' },
              ],
              explanation:
                'Like charges fly apart, and very far apart U = 0. So all of the 0.18 J of potential energy they had at 0.20 m has become kinetic energy, shared by the two charges. It is the final U from part (b), not the 0.12 J change from part (c).',
            },
          ],
        },
        { id: '03-ex1-solution-a', title: 'Example 1: the solution, part (a)', role: 'solution' },
        { id: '03-ex1-solution-b', title: 'Example 1: the solution, part (b)', role: 'solution' },
        { id: '03-ex1-solution-c', title: 'Example 1: the solution, part (c)', role: 'solution' },
        { id: '03-ex1-solution-d', title: 'Example 1: the solution, part (d)', role: 'solution' },
        {
          id: '04-ex2-problem',
          title: 'Example 2: the problem',
          role: 'problem',
          questions: [
            {
              kind: 'numeric',
              figure: FIG.v2_ex2,
              question: 'Example 2. Charges of +3.0 nC, +3.0 nC and −1.0 nC sit at the corners of an equilateral triangle with sides of 0.30 m. Use k = 9.0 × 10⁹ N·m²/C².',
              parts: [
                { label: 'a', prompt: 'How many pairs of charges there are', answer: 3, expected: '3 pairs' },
                { label: 'b', prompt: 'The potential energy of the like pair (the two +3.0 nC charges)', answer: 2.7e-7, unit: 'J', expected: '+2.7 × 10⁻⁷ J' },
                { label: 'b', prompt: 'The potential energy of each unlike pair', answer: -9.0e-8, unit: 'J', expected: '−9.0 × 10⁻⁸ J' },
                { label: 'c', prompt: 'The total electric potential energy of the arrangement', answer: 9.0e-8, unit: 'J', expected: '+9.0 × 10⁻⁸ J' },
              ],
              explanation:
                '(a) List every pair once: the two +3.0 nC charges, and each +3.0 nC charge with the −1.0 nC charge. Three charges make three pairs. (b) The like pair: (9.0 × 10⁹)(3.0 × 10⁻⁹)(3.0 × 10⁻⁹)/0.30 = +2.7 × 10⁻⁷ J. Each unlike pair keeps the minus sign: (9.0 × 10⁹)(3.0 × 10⁻⁹)(−1.0 × 10⁻⁹)/0.30 = −9.0 × 10⁻⁸ J. (c) Add all three with their signs: (27 − 9.0 − 9.0) × 10⁻⁸ = +9.0 × 10⁻⁸ J. Common traps: dropping the minus sign, and counting only one unlike pair.',
            },
            {
              question: 'Example 2, part (d). The total electric potential energy of the three charges is positive. What does that tell you?',
              options: [
                'Assembling them from far apart took positive work in total',
                'Assembling them from far apart released energy in total',
                'The two attractions outweigh the repulsion of the like pair',
                'The sign carries no meaning, since energy is a scalar',
              ],
              correctAnswer: 0,
              explanation:
                'The total is the work needed to bring the charges together from far apart. It is positive because the like pair’s repulsion outweighs the two attractions, so work must be done to assemble them. Released energy would need a negative total, the attractions do not win here, and a scalar can still carry a sign that means something.',
            },
          ],
        },
        { id: '05-ex2-solution-a', title: 'Example 2: the solution, part (a)', role: 'solution' },
        { id: '05-ex2-solution-b', title: 'Example 2: the solution, part (b)', role: 'solution' },
        { id: '05-ex2-solution-c', title: 'Example 2: the solution, part (c)', role: 'solution' },
        { id: '05-ex2-solution-d', title: 'Example 2: the solution, part (d)', role: 'solution' },
        { id: '06-recap', title: 'Remember: the method', role: 'teach', questions: [plan(2, 0), plan(2, 1), plan(2, 2)] },
      ],
    },
    {
      video: 3,
      sections: [
        { id: '02-potential', title: 'Potential: energy per charge, V = U/q', role: 'teach' },
        { id: '03-energy-and-ev', title: 'U = qV, and the electron-volt', role: 'teach', questions: [plan(3, 0)] },
        { id: '04-point-charge', title: 'A point charge: V = kq/r', role: 'teach', questions: [plan(3, 2)] },
        { id: '05-add-potentials', title: 'Several charges: add signed numbers', role: 'teach', questions: [RECAP[3][0]] },
        { id: '06-v-and-e', title: 'E = 0 and V = 0 are independent', role: 'teach', questions: [plan(3, 1)] },
        { id: '07-which-way', title: 'Which way charges go, and only ΔV matters', role: 'teach', questions: [RECAP[3][1]] },
        { id: '08-recap', title: 'Remember', role: 'teach', questions: [RECAP[3][2], RECAP[3][3], RECAP[3][4]] },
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
              question: 'Example 1. A +8.0 nC charge sits at the origin and a −5.0 nC charge sits on the x-axis at x = 0.40 m. Point P is on the y-axis at y = 0.30 m. Use k = 9.0 × 10⁹ N·m²/C² and e = 1.6 × 10⁻¹⁹ C.',
              parts: [
                { label: 'a', prompt: 'The potential at P due to the +8.0 nC charge', answer: 240, unit: 'V', expected: '+240 V' },
                { label: 'a', prompt: 'The potential at P due to the −5.0 nC charge', answer: -90, unit: 'V', expected: '−90 V' },
                { label: 'b', prompt: 'The total potential at P', answer: 150, unit: 'V', expected: '+150 V' },
                { label: 'c', prompt: 'The work you must do to bring a +2.0 μC charge slowly from very far away to P', answer: 3.0e-4, unit: 'J', expected: '3.0 × 10⁻⁴ J' },
              ],
              explanation:
                '(a) Each charge needs its own distance to P. The +8.0 nC charge is 0.30 m away, and the −5.0 nC charge is √(0.30² + 0.40²) = 0.50 m away (a 3-4-5 triangle). V₁ = (9.0 × 10⁹)(8.0 × 10⁻⁹)/0.30 = 72/0.30 = +240 V and V₂ = (9.0 × 10⁹)(−5.0 × 10⁻⁹)/0.50 = −45/0.50 = −90 V. (b) Potentials are scalars, so add them with their signs: 240 − 90 = +150 V. (c) Far away V = 0, so W = qV = (2.0 × 10⁻⁶)(150) = 3.0 × 10⁻⁴ J. Common traps: using the 0.40 m between the charges as r₂, and dropping the minus sign (330 V).',
            },
            {
              kind: 'numeric',
              question: 'Example 1, part (d). An electron is placed at P, where the total potential is +150 V.',
              parts: [
                { label: 'd', prompt: 'Its electric potential energy, in electron-volts', answer: -150, unit: 'eV', expected: '−150 eV' },
                { label: 'd', prompt: 'The same energy, in joules', answer: -2.4e-17, unit: 'J', expected: '−2.4 × 10⁻¹⁷ J' },
              ],
              explanation:
                'U = qV = (−e)(+150 V) = −150 eV, and 1 eV = 1.6 × 10⁻¹⁹ J, so U = −150 × 1.6 × 10⁻¹⁹ = −2.4 × 10⁻¹⁷ J. The potential at P is positive, yet the electron’s energy there is negative: V belongs to the point, and the sign of the charge flips U.',
            },
          ],
        },
        { id: '03-ex1-solution-a', title: 'Example 1: the solution, part (a)', role: 'solution' },
        { id: '03-ex1-solution-b', title: 'Example 1: the solution, part (b)', role: 'solution' },
        { id: '03-ex1-solution-c', title: 'Example 1: the solution, part (c)', role: 'solution' },
        { id: '03-ex1-solution-d', title: 'Example 1: the solution, part (d)', role: 'solution' },
        {
          id: '04-ex2-problem',
          title: 'Example 2: the problem',
          role: 'problem',
          questions: [
            {
              kind: 'numeric',
              figure: FIG.v4_ex2,
              question: 'Example 2. A +6.0 nC charge is at x = 0 and a −2.0 nC charge is at x = 0.80 m. Use k = 9.0 × 10⁹ N·m²/C².',
              parts: [
                { label: 'a', prompt: 'The x-coordinate of the point between the charges where the electric potential is zero', answer: 0.6, unit: 'm', expected: 'x = 0.60 m (0.20 m from the −2.0 nC charge)' },
                { label: 'b', prompt: 'The strength of the electric field at that point', answer: 600, unit: 'N/C', expected: '600 N/C' },
              ],
              explanation:
                '(a) Between the charges V = 0 where the two potentials are equal in size: k(6.0 nC)/x = k(2.0 nC)/(0.80 − x). So 6.0(0.80 − x) = 2.0x, 4.8 = 8.0x and x = 0.60 m, which is 0.20 m from the smaller charge, where the zero must sit. (b) One field at a time: (9.0 × 10⁹)(6.0 × 10⁻⁹)/0.60² = 54/0.36 = 150 N/C from the +6.0 nC charge, and (9.0 × 10⁹)(2.0 × 10⁻⁹)/0.20² = 18/0.04 = 450 N/C from the −2.0 nC charge. They point the same way, so they add: 600 N/C. V is zero there, but E is not.',
            },
            {
              question: 'Example 2, part (b). Which way does the electric field point at the point where V = 0?',
              options: [
                'In the −x direction, toward the +6.0 nC charge',
                'In the +x direction, toward the −2.0 nC charge',
                'Along the y-axis, at right angles to the line',
                'Nowhere, because the field is zero where V = 0',
              ],
              correctAnswer: 1,
              explanation:
                'The +6.0 nC charge’s field points away from it, in +x, and the −2.0 nC charge’s field points toward it, also in +x. Both point toward the negative charge, so the total does too. Toward the positive charge reverses both; on the line between two charges neither field has a sideways part; and a zero potential does not mean a zero field.',
            },
            {
              kind: 'numeric',
              question: 'Example 2, part (c). A small test charge is brought slowly from very far away to the point where V = 0.',
              parts: [
                { label: 'c', prompt: 'The work it takes', answer: 0, unit: 'J', expected: '0 J (no work)' },
              ],
              explanation:
                'Far away V = 0, and at that point V = 0 as well, so ΔV = 0 and the work, qΔV, is 0 whatever the test charge. The field there is not zero, but the work depends only on the change in potential between the start and the end.',
            },
          ],
        },
        { id: '05-ex2-solution-a', title: 'Example 2: the solution, part (a)', role: 'solution' },
        { id: '05-ex2-solution-b', title: 'Example 2: the solution, part (b)', role: 'solution' },
        { id: '05-ex2-solution-c', title: 'Example 2: the solution, part (c)', role: 'solution' },
        { id: '06-recap', title: 'Remember: the method', role: 'teach', questions: [plan(4, 0), plan(4, 1), plan(4, 2)] },
      ],
    },
    {
      video: 5,
      sections: [
        { id: '02-equipotentials', title: 'Equipotentials: contour lines of V', role: 'teach' },
        { id: '03-right-angles', title: 'Field lines cross equipotentials at right angles', role: 'teach', questions: [plan(5, 1)] },
        { id: '04-spacing', title: 'Spacing and strength: |E| = |ΔV/Δr|', role: 'teach', questions: [RECAP[5][0]] },
        { id: '05-plates', title: 'Between plates: E = ΔV/d', role: 'teach', questions: [plan(5, 0)] },
        { id: '06-conductor', title: 'A conductor is one equipotential', role: 'teach', questions: [RECAP[5][1]] },
        { id: '07-membrane', title: 'A cell membrane as a pair of plates', role: 'teach', questions: [plan(5, 2)] },
        { id: '08-recap', title: 'Remember', role: 'teach', questions: [RECAP[5][2], RECAP[5][3], RECAP[5][4]] },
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
              figure: FIG.v6_ex1,
              question: 'Example 1. Two large parallel plates 3.0 cm apart are held at 0 V and +450 V. Point A is 1.0 cm from the 0 V plate and point B is 2.0 cm from it.',
              parts: [
                { label: 'a', prompt: 'The strength of the electric field between the plates', answer: 1.5e4, unit: 'V/m', expected: '1.5 × 10⁴ V/m, from the +450 V plate toward the 0 V plate' },
                { label: 'b', prompt: 'The potential at A', answer: 150, unit: 'V', expected: '150 V' },
                { label: 'b', prompt: 'The potential at B', answer: 300, unit: 'V', expected: '300 V' },
                { label: 'c', prompt: 'The work the field does on a +2.0 nC charge moved from A to B', answer: -3.0e-7, unit: 'J', expected: '−3.0 × 10⁻⁷ J' },
              ],
              explanation:
                '(a) The field between plates is uniform: E = ΔV/d = 450/0.030 = 1.5 × 10⁴ V/m, pointing from the +450 V plate toward the 0 V plate, from high V to low V. Leaving d as 3.0 gives a field 100 times too small. (b) V climbs steadily from the 0 V plate: V = Ex, so V_A = (1.5 × 10⁴)(0.010) = 150 V and V_B = (1.5 × 10⁴)(0.020) = 300 V. (c) W_field = −qΔV = −(2.0 × 10⁻⁹)(300 − 150) = −3.0 × 10⁻⁷ J. It is negative because the positive charge moved toward higher V, against the field, so whoever moved it did +3.0 × 10⁻⁷ J. Common traps: measuring x from the +450 V plate, and giving the field’s work the sign of ΔU.',
            },
            {
              kind: 'numeric',
              question: 'Example 1, part (d). The +2.0 nC charge is then moved 1.5 cm parallel to the plates.',
              parts: [
                { label: 'd', prompt: 'The work the field does on it now', answer: 0, unit: 'J', expected: '0 J' },
              ],
              explanation:
                'Moving parallel to the plates keeps the charge on the 300 V equipotential the whole way, so ΔV = 0 and the field’s work, −qΔV, is 0. The force is at right angles to the motion.',
            },
          ],
        },
        { id: '03-ex1-solution-a', title: 'Example 1: the solution, part (a)', role: 'solution' },
        { id: '03-ex1-solution-b', title: 'Example 1: the solution, part (b)', role: 'solution' },
        { id: '03-ex1-solution-c', title: 'Example 1: the solution, part (c)', role: 'solution' },
        { id: '03-ex1-solution-d', title: 'Example 1: the solution, part (d)', role: 'solution' },
        {
          id: '04-ex2-problem',
          title: 'Example 2: the problem',
          role: 'problem',
          questions: [
            {
              kind: 'numeric',
              figure: FIG.v6_ex2,
              question: 'Example 2. An equipotential map shows lines at 40 V, 30 V, 20 V and 10 V. Measured along a field line, neighboring lines are 2.0 cm apart in region X and 5.0 cm apart in region Y. An electron moves from the 10 V line to the 40 V line. Use e = 1.6 × 10⁻¹⁹ C.',
              parts: [
                { label: 'a', prompt: 'The field strength in region X', answer: 500, unit: 'V/m', expected: '500 V/m (the stronger field)' },
                { label: 'a', prompt: 'The field strength in region Y', answer: 200, unit: 'V/m', expected: '200 V/m' },
                { label: 'c', prompt: 'The work the field does on the electron, in electron-volts', answer: 30, unit: 'eV', expected: '+30 eV' },
                { label: 'c', prompt: 'The same work, in joules', answer: 4.8e-18, unit: 'J', expected: '+4.8 × 10⁻¹⁸ J' },
              ],
              explanation:
                '(a) Neighboring lines differ by 10 V, so |E| = |ΔV|/Δr: in X, 10/0.020 = 500 V/m; in Y, 10/0.050 = 200 V/m. The field is stronger in X, where the lines are closer. (b) It crosses the lines at right angles, pointing from high V to low V: from the 40 V line toward the 10 V line. (c) W_field = −qΔV = −(−e)(40 − 10 V) = +30 eV = 30 × 1.6 × 10⁻¹⁹ = 4.8 × 10⁻¹⁸ J, positive because an electron moving toward higher V goes the way the field pushes it. Common traps: reading close lines as a weak field, and dropping one of the two minus signs.',
            },
            {
              question: 'Example 2, part (d). Does the work in part (c) depend on whether the electron crosses in region X or in region Y?',
              options: [
                'Yes: it is larger in X, where the field is stronger',
                'Yes: it is larger in Y, where the path is longer',
                'No: it depends only on the start and end potentials',
                'Yes: it is zero in Y, where the field is weaker',
              ],
              correctAnswer: 2,
              explanation:
                'The field’s work is −qΔV, and the electron starts at 10 V and ends at 40 V in either region, so it is +30 eV both ways. In Y the push is weaker but the path is longer, and the two exactly balance. A stronger field or a longer path alone does not change the work, and a weaker field is still a field that does work.',
            },
          ],
        },
        { id: '05-ex2-solution-a', title: 'Example 2: the solution, part (a)', role: 'solution' },
        { id: '05-ex2-solution-b', title: 'Example 2: the solution, part (b)', role: 'solution' },
        { id: '05-ex2-solution-c', title: 'Example 2: the solution, part (c)', role: 'solution' },
        { id: '05-ex2-solution-d', title: 'Example 2: the solution, part (d)', role: 'solution' },
        { id: '06-recap', title: 'Remember: the method', role: 'teach', questions: [plan(6, 0), plan(6, 1), plan(6, 2)] },
      ],
    },
    {
      video: 7,
      sections: [
        { id: '02-conservation', title: 'KE + U is conserved: ΔKE = −qΔV', role: 'teach', questions: [plan(7, 2)] },
        { id: '03-from-rest', title: 'From rest: KE = |q||ΔV|, whatever the gap', role: 'teach', questions: [RECAP[7][0]] },
        { id: '04-direction', title: 'Which way charges speed up', role: 'teach', questions: [plan(7, 1)] },
        { id: '05-speed', title: 'The same energy is not the same speed', role: 'teach', questions: [plan(7, 0)] },
        { id: '06-pairs', title: 'Pairs of charges, and closest approach', role: 'teach', questions: [RECAP[7][1]] },
        { id: '07-energy-first', title: 'Energy beats kinematics', role: 'teach' },
        { id: '08-recap', title: 'Remember', role: 'teach', questions: [RECAP[7][2], RECAP[7][3], RECAP[7][4]] },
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
              question: 'Example 1. Two parallel plates 2.0 cm apart have a potential difference of 1200 V across them. A proton (m_p = 1.67 × 10⁻²⁷ kg) is released from rest at the positive plate. Separately, an electron (m_e = 9.1 × 10⁻³¹ kg) is released from rest at the negative plate. Use e = 1.6 × 10⁻¹⁹ C.',
              parts: [
                { label: 'a', prompt: 'The proton’s kinetic energy at the negative plate, in electron-volts', answer: 1200, unit: 'eV', expected: '1200 eV' },
                { label: 'a', prompt: 'The same kinetic energy, in joules', answer: 1.92e-16, unit: 'J', expected: '1.9 × 10⁻¹⁶ J' },
                { label: 'b', prompt: 'The proton’s speed at the negative plate', answer: 4.8e5, unit: 'm/s', expected: '4.8 × 10⁵ m/s' },
                { label: 'c', prompt: 'The electron’s speed at the positive plate', answer: 2.05e7, unit: 'm/s', expected: '2.1 × 10⁷ m/s (the same 1200 eV)' },
              ],
              explanation:
                '(a) A charge e crossing 1200 V gains 1200 eV, and 1200 × 1.6 × 10⁻¹⁹ = 1.92 × 10⁻¹⁶ ≈ 1.9 × 10⁻¹⁶ J. (b) Use joules and kilograms: v = √(2KE/m) = √(2(1.92 × 10⁻¹⁶)/(1.67 × 10⁻²⁷)) = √(2.30 × 10¹¹) ≈ 4.8 × 10⁵ m/s. (c) The electron moves toward higher potential, so it speeds up too, and with the same size of charge across the same 1200 V it gains the same 1200 eV. Its mass is far smaller: √(2(1.92 × 10⁻¹⁶)/(9.1 × 10⁻³¹)) = √(4.22 × 10¹⁴) ≈ 2.1 × 10⁷ m/s, about 43 times faster. Common traps: putting eV into v = √(2KE/m), and forgetting the 2 or the square root.',
            },
            {
              kind: 'numeric',
              question: 'Example 1, part (d). The plates are pulled apart to 4.0 cm with the same 1200 V across them, and the proton is again released from rest at the positive plate.',
              parts: [
                { label: 'd', prompt: 'The proton’s kinetic energy at the negative plate, in electron-volts', answer: 1200, unit: 'eV', expected: '1200 eV (no change)' },
                { label: 'd', prompt: 'The proton’s speed there', answer: 4.8e5, unit: 'm/s', expected: '4.8 × 10⁵ m/s (no change)' },
              ],
              explanation:
                'The field halves, from 1200/0.020 = 6.0 × 10⁴ V/m to 1200/0.040 = 3.0 × 10⁴ V/m, but the distance doubles, so the work is the same. KE = eΔV depends only on the 1200 V: still 1200 eV and still 4.8 × 10⁵ m/s. A common trap is thinking a wider gap gives a faster particle.',
            },
          ],
        },
        { id: '03-ex1-solution-a', title: 'Example 1: the solution, part (a)', role: 'solution' },
        { id: '03-ex1-solution-b', title: 'Example 1: the solution, part (b)', role: 'solution' },
        { id: '03-ex1-solution-c', title: 'Example 1: the solution, part (c)', role: 'solution' },
        { id: '03-ex1-solution-d', title: 'Example 1: the solution, part (d)', role: 'solution' },
        {
          id: '04-ex2-problem',
          title: 'Example 2: the problem',
          role: 'problem',
          questions: [
            {
              kind: 'numeric',
              figure: FIG.v8_ex2,
              question: 'Example 2. A small bead of mass 5.0 g carrying +2.0 μC slides on a frictionless horizontal track straight toward a fixed +5.0 μC charge. Far away, the bead moves at 6.0 m/s. Use k = 9.0 × 10⁹ N·m²/C².',
              parts: [
                { label: 'a', prompt: 'The bead’s kinetic energy far away', answer: 0.09, unit: 'J', expected: '0.090 J' },
                { label: 'b', prompt: 'How close the bead gets to the fixed charge', answer: 1.0, unit: 'm', expected: '1.0 m' },
                { label: 'c', prompt: 'The bead’s speed when it is 2.0 m from the fixed charge', answer: 4.24, unit: 'm/s', expected: '4.2 m/s' },
                { label: 'd', prompt: 'The bead’s speed once it has been pushed back far away again', answer: 6.0, unit: 'm/s', expected: '6.0 m/s, now moving away' },
              ],
              explanation:
                '(a) Far away U ≈ 0, so all the energy is kinetic: KE = ½mv² = ½(0.0050 kg)(6.0)² = 0.090 J. (b) At its closest point the bead stops, so all 0.090 J has become U: kq₁q₂ = (9.0 × 10⁹)(2.0 × 10⁻⁶)(5.0 × 10⁻⁶) = 0.090 J·m, and 0.090/r_min = 0.090 gives r_min = 1.0 m. (c) At 2.0 m, U = 0.090/2.0 = 0.045 J, so KE = 0.090 − 0.045 = 0.045 J and v = √(2(0.045)/0.0050) = √18 ≈ 4.2 m/s, on the way in or on the way back out. (d) Far away U is 0 again, so all 0.090 J is kinetic: 6.0 m/s, now moving away. Common traps: leaving the mass in grams, forgetting to square v, and dividing by r².',
            },
          ],
        },
        { id: '05-ex2-solution-a', title: 'Example 2: the solution, part (a)', role: 'solution' },
        { id: '05-ex2-solution-b', title: 'Example 2: the solution, part (b)', role: 'solution' },
        { id: '05-ex2-solution-c', title: 'Example 2: the solution, part (c)', role: 'solution' },
        { id: '05-ex2-solution-d', title: 'Example 2: the solution, part (d)', role: 'solution' },
        { id: '06-membrane-ions', title: 'Ions crossing a cell membrane: ΔU = qΔV', role: 'teach', questions: [plan(8, 2)] },
        { id: '07-recap', title: 'Remember: the method', role: 'teach', questions: [plan(8, 0), plan(8, 1), RECAP[8][0]] },
      ],
    },
  ],
}
