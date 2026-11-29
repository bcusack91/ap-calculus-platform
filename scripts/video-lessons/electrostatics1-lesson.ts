/**
 * The website video lesson for Electrostatics Part 1: Charge & Coulomb's Law
 * (MCAT), built from the SECTIONS of the YouTube videos: which section carries
 * which checkpoint question, and the worked examples' numeric answer keys.
 * This is the question → section map; `sync-electrostatics1.ts` writes it to
 * the database.
 *
 * All eight videos are voiced (exports "p1 c01 Electric Charge v1" …
 * "p1 c08 Superposition of Forces Examples v1", cut into
 * public/video-lessons/mcat-es1/ with _manim/tools/web_clips.py). Question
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
 * Section 07-membranes (video 3) is MCAT-only: an AP Physics 2 lesson built
 * from these clips leaves it, and the one question on it (the shot list's
 * myelin checkpoint, clip 3 question 3), out.
 */
import { shotList } from '../../src/data/video-shot-lists/mcat-prep/electrostatics-part1-charge-coulomb'
import type { CheckpointQuestion } from '../../src/lib/video-lesson-core'
import type { LessonSpec } from './lesson-spec'
import { RECAP } from './electrostatics1-recap-questions'
import { FIG } from './electrostatics1-figures'

const plan = (video: number, index: number): CheckpointQuestion => {
  const q = shotList.clips[video - 1]?.checkpoint[index]
  if (!q) throw new Error(`shot list has no question ${index} for clip ${video}`)
  return q
}

export const LESSON: LessonSpec = {
  key: 'mcat-es1',
  topicSlug: 'mcat-physics-electricity-electrostatics-mcat',
  courseSlug: 'mcat-prep',
  title: 'Electrostatics Part 1: Charge & Coulomb’s Law',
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
        { id: '02-two-kinds', title: 'Two kinds of charge: +e, −e and 0', role: 'teach' },
        { id: '03-like-unlike', title: 'Like charges repel, unlike charges attract', role: 'teach', questions: [plan(1, 0)] },
        { id: '04-gaining-losing', title: 'Gaining and losing electrons', role: 'teach', questions: [RECAP[1][0]] },
        { id: '05-quantization', title: 'Charge is quantized: q = ne', role: 'teach', questions: [plan(1, 1)] },
        { id: '06-conservation', title: 'Charge is conserved', role: 'teach', questions: [plan(1, 2)] },
        { id: '07-mass', title: 'Charging barely changes the mass', role: 'teach' },
        { id: '08-recap', title: 'Remember', role: 'teach', questions: [RECAP[1][1], RECAP[1][2], RECAP[1][3]] },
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
              question: 'Example 1. A plastic comb, initially neutral, is pulled through dry hair and picks up 2.5 × 10¹² electrons. Use e = 1.6 × 10⁻¹⁹ C and an electron mass of 9.1 × 10⁻³¹ kg. Give each charge with its sign.',
              parts: [
                { label: 'a', prompt: 'The comb’s charge, in coulombs', answer: -4.0e-7, unit: 'C', expected: '−4.0 × 10⁻⁷ C' },
                { label: 'a', prompt: 'The comb’s charge, in microcoulombs', answer: -0.4, unit: 'μC', expected: '−0.40 μC' },
                { label: 'b', prompt: 'The charge on the hair, in microcoulombs', answer: 0.4, unit: 'μC', expected: '+0.40 μC' },
                { label: 'c', prompt: 'How much the comb’s mass increases, in kilograms', answer: 2.275e-18, unit: 'kg', expected: '2.3 × 10⁻¹⁸ kg' },
              ],
              explanation:
                '(a) The comb gained electrons, so its charge is negative: q = −ne = −(2.5 × 10¹²)(1.6 × 10⁻¹⁹ C) = −4.0 × 10⁻⁷ C, and since 1 μC = 10⁻⁶ C, that is −0.40 μC. Dividing the count by e instead gives about 1.6 × 10³¹ C, an absurd charge. (b) Charge is conserved and both started neutral, so every electron the comb gained, the hair lost: +0.40 μC. Giving the hair the comb’s sign is a common trap. (c) Δm = n·m_e = (2.5 × 10¹²)(9.1 × 10⁻³¹ kg) ≈ 2.3 × 10⁻¹⁸ kg more, far too little to weigh.',
            },
          ],
        },
        { id: '03-ex1-solution-a', title: 'Example 1: the solution, part (a)', role: 'solution' },
        { id: '03-ex1-solution-b', title: 'Example 1: the solution, part (b)', role: 'solution' },
        { id: '03-ex1-solution-c', title: 'Example 1: the solution, part (c)', role: 'solution' },
        {
          id: '04-ex2-problem',
          title: 'Example 2: the problem',
          role: 'problem',
          questions: [
            {
              kind: 'numeric',
              question: 'Example 2. A small metal sphere carries a charge of −5.6 nC. It then loses 4.5 × 10¹⁰ electrons. Use e = 1.6 × 10⁻¹⁹ C.',
              parts: [
                { label: 'a', prompt: 'How many electrons the sphere has in excess of (or short of) a neutral sphere, at the start (a count, without a sign)', answer: 3.5e10, unit: 'electrons', expected: '3.5 × 10¹⁰ electrons, an excess' },
                { label: 'b', prompt: 'The sphere’s new charge, in nanocoulombs, with its sign', answer: 1.6, unit: 'nC', expected: '+1.6 nC' },
              ],
              explanation:
                '(a) The charge is negative, so the sphere has an EXCESS of electrons: n = |q|/e = (5.6 × 10⁻⁹ C)/(1.6 × 10⁻¹⁹ C) = 3.5 × 10¹⁰. That answer is a count, not a charge. (b) Start from the excess: removing 4.5 × 10¹⁰ electrons cancels the 3.5 × 10¹⁰ excess and leaves a shortage of 1.0 × 10¹⁰, so q = +(1.0 × 10¹⁰)(1.6 × 10⁻¹⁹ C) = +1.6 × 10⁻⁹ C = +1.6 nC. Using only the electrons removed gives +7.2 nC, a common trap.',
            },
            {
              question: 'Example 2, part (c). Later, a careless reading gives a bead’s charge as 5.6 × 10⁻¹⁹ C. Could that reading be right? (e = 1.6 × 10⁻¹⁹ C)',
              options: [
                'Yes: it works out to 3.5e, which is allowed',
                'Yes: any charge larger than e is possible',
                'No: it works out to 3.5e, not a whole number',
                'No: a net charge must be a multiple of 1 C',
              ],
              correctAnswer: 2,
              explanation:
                'Divide by e: (5.6 × 10⁻¹⁹)/(1.6 × 10⁻¹⁹) = 3.5. Charge is quantized, so every net charge is a WHOLE number of e, and 3.5 falls between 3e and 4e: no object can carry it. Being larger than e is not enough, and the step is e, not a whole coulomb.',
            },
          ],
        },
        { id: '05-ex2-solution-a', title: 'Example 2: the solution, part (a)', role: 'solution' },
        { id: '05-ex2-solution-b', title: 'Example 2: the solution, part (b)', role: 'solution' },
        { id: '05-ex2-solution-c', title: 'Example 2: the solution, part (c)', role: 'solution' },
        { id: '06-recap', title: 'Remember: the method', role: 'teach', questions: [plan(2, 0), plan(2, 1), plan(2, 2)] },
      ],
    },
    {
      video: 3,
      sections: [
        { id: '02-conductors-insulators', title: 'Conductors and insulators', role: 'teach', questions: [RECAP[3][0]] },
        { id: '03-friction', title: 'Charging by friction', role: 'teach' },
        { id: '04-contact', title: 'Charging by contact: identical spheres share', role: 'teach' },
        { id: '05-induction', title: 'Charging by induction, in four steps', role: 'teach', questions: [plan(3, 0)] },
        { id: '06-polarization', title: 'Polarization: why charged objects attract neutral ones', role: 'teach', questions: [plan(3, 1)] },
        { id: '07-membranes', title: 'Body fluids conduct, membranes insulate', role: 'teach', questions: [plan(3, 2)] },
        { id: '08-recap', title: 'Remember', role: 'teach', questions: [RECAP[3][1], RECAP[3][2], RECAP[3][3]] },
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
              question: 'Example 1. Two identical metal spheres on insulating stands carry +14 μC (sphere A) and −6.0 μC (sphere B). They touch and are separated. Then A touches a third identical sphere C, which is neutral. Use e = 1.6 × 10⁻¹⁹ C. Give each charge with its sign.',
              parts: [
                { label: 'a', prompt: 'The total charge of A and B, in microcoulombs', answer: 8, unit: 'μC', expected: '+8.0 μC' },
                { label: 'b', prompt: 'The charge on each of A and B after they touch, in microcoulombs', answer: 4, unit: 'μC', expected: '+4.0 μC each' },
                { label: 'c', prompt: 'How many electrons moved during the contact between A and B', answer: 6.25e13, unit: 'electrons', expected: '6.3 × 10¹³ electrons' },
                { label: 'd', prompt: 'A’s final charge after it touches C, in microcoulombs', answer: 2, unit: 'μC', expected: '+2.0 μC' },
              ],
              explanation:
                '(a) Add with signs: +14 + (−6.0) = +8.0 μC. Adding the sizes, 20 μC, is a common trap. (b) Identical spheres split the total equally: +8.0/2 = +4.0 μC each. (c) Count from the change in ONE sphere: B went from −6.0 μC to +4.0 μC, a change of 10 μC, so n = (1.0 × 10⁻⁵ C)/(1.6 × 10⁻¹⁹ C) ≈ 6.3 × 10¹³ electrons. Counting from a final charge is a common trap. (d) One contact at a time: A’s +4.0 μC is shared with the neutral C, so A ends with +2.0 μC.',
            },
            {
              question: 'Example 1, part (c). During the contact between A and B, which way did the electrons move?',
              options: [
                'From A to B, as B’s charge rose',
                'From B to A, as A’s charge rose',
                'From B to A, as B’s charge rose',
                'Protons moved from A over to B',
              ],
              correctAnswer: 2,
              explanation:
                'B went from −6.0 μC to +4.0 μC, so its charge rose: it LOST electrons, and they went to A, whose charge fell from +14 μC to +4.0 μC as it gained them. Electrons always flow toward the sphere whose charge becomes more negative. A’s charge did not rise, and protons are locked in the nuclei, so they never move between the spheres.',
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
              question: 'Example 2, parts (a) and (b). A positively charged rod is held near a neutral metal sphere on an insulating stand, without touching it. With the rod held in place, the sphere is connected to the ground by a wire, and 5.0 × 10¹⁰ electrons flow through the wire. How do the sphere’s electrons first rearrange, and which way do the 5.0 × 10¹⁰ electrons flow?',
              options: [
                'They gather on the far side; up from the ground',
                'They gather on the near side; up from the ground',
                'They gather on the near side; down into the ground',
                'They gather on the far side; down into the ground',
              ],
              correctAnswer: 1,
              explanation:
                '(a) The positive rod attracts the sphere’s electrons, so they gather on the side nearest the rod and leave the far side positive; the sphere is still neutral overall. (b) The ground is a huge supply of electrons, and the positive rod pulls some of them UP the wire onto the sphere. Electrons flowing down into the ground is what a negative rod causes, and the far side is where the positive charge is left, not the electrons.',
            },
            {
              kind: 'numeric',
              question: 'Example 2, part (c). The wire is removed, then the rod. Use e = 1.6 × 10⁻¹⁹ C.',
              parts: [{ label: 'c', prompt: 'The sphere’s final charge, in nanocoulombs, with its sign', answer: -8, unit: 'nC', expected: '−8.0 nC' }],
              explanation:
                '(c) The 5.0 × 10¹⁰ electrons that came up the wire are trapped once the wire is removed, so q = −ne = −(5.0 × 10¹⁰)(1.6 × 10⁻¹⁹ C) = −8.0 × 10⁻⁹ C = −8.0 nC, opposite to the rod. Removing the rod first is a common trap: the electrons would flow back down, and the sphere would end neutral.',
            },
            {
              question: 'Example 2, parts (c) and (d). Where does the final charge sit once the rod is gone, and what sign would the sphere have ended with if the rod had touched it instead?',
              options: [
                'On the side the rod was on; positive',
                'Spread over the whole surface; negative',
                'On the side the rod was on; negative',
                'Spread over the whole surface; positive',
              ],
              correctAnswer: 3,
              explanation:
                '(c) With the rod gone, nothing holds the extra electrons to one side, so they push each other apart and spread evenly over the outer surface. (d) Contact shares the rod’s charge: electrons leave the sphere for the rod, so the sphere ends POSITIVE, the same sign as the rod. Induction gives the opposite sign, which is why the sphere here is negative.',
            },
          ],
        },
        { id: '05-ex2-solution-a', title: 'Example 2: the solution, part (a)', role: 'solution' },
        { id: '05-ex2-solution-b', title: 'Example 2: the solution, part (b)', role: 'solution' },
        { id: '05-ex2-solution-c', title: 'Example 2: the solution, part (c)', role: 'solution' },
        { id: '05-ex2-solution-d', title: 'Example 2: the solution, part (d)', role: 'solution' },
        { id: '06-recap', title: 'Remember: the method', role: 'teach', questions: [plan(4, 0), plan(4, 1), plan(4, 2)] },
      ],
    },
    {
      video: 5,
      sections: [
        { id: '02-coulombs-law', title: 'Coulomb’s law: |F| = k|q₁q₂|/r²', role: 'teach' },
        { id: '03-direction', title: 'The direction comes from the signs', role: 'teach' },
        { id: '04-third-law', title: 'Equal and opposite forces on the two charges', role: 'teach', questions: [RECAP[5][0]] },
        { id: '05-ratios', title: 'Ratio reasoning: multiply the factors', role: 'teach', questions: [plan(5, 0)] },
        { id: '06-gravity', title: 'Like gravity, but far stronger', role: 'teach', questions: [plan(5, 2)] },
        { id: '07-size-check', title: 'A size check on the answer', role: 'teach', questions: [RECAP[5][1]] },
        { id: '08-recap', title: 'Remember', role: 'teach', questions: [plan(5, 1), RECAP[5][2], RECAP[5][3]] },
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
              question: 'Example 1. A +5.0 μC charge and a −2.0 μC charge are held 15 cm apart. Use k = 9.0 × 10⁹ N·m²/C².',
              parts: [
                { label: 'a', prompt: 'The +5.0 μC charge, in coulombs', answer: 5.0e-6, unit: 'C', expected: '5.0 × 10⁻⁶ C' },
                { label: 'a', prompt: 'The distance between them, in meters', answer: 0.15, unit: 'm', expected: '0.15 m' },
                { label: 'b', prompt: 'The magnitude of the force between them', answer: 4, unit: 'N', expected: '4.0 N' },
              ],
              explanation:
                '(a) Convert first: μC × 10⁻⁶ gives coulombs and cm × 10⁻² gives meters, so the charges are 5.0 × 10⁻⁶ C and 2.0 × 10⁻⁶ C in magnitude, and r = 0.15 m. Leaving r in centimeters makes the force 10,000 times too small. (b) Use magnitudes: |F| = (9.0 × 10⁹)(5.0 × 10⁻⁶)(2.0 × 10⁻⁶)/(0.15)² = 0.090/0.0225 = 4.0 N.',
            },
            {
              question: 'Example 1, part (c). What is the direction of the force on each charge, and how do the two forces compare?',
              options: [
                'Away from each other, both 4.0 N',
                'Toward each other, more on +5.0 μC',
                'Toward each other, more on −2.0 μC',
                'Toward each other, both 4.0 N',
              ],
              correctAnswer: 3,
              explanation:
                'One charge is positive and one negative, and unlike charges attract, so each is pulled toward the other along the line joining them. By Newton’s third law both feel 4.0 N, even though the +5.0 μC charge is 2.5 times the other: the forces come from the same product q₁q₂ and the same distance. Giving the bigger charge the bigger force, or the smaller charge, is a common trap, and a push apart would need like charges.',
            },
            {
              kind: 'numeric',
              question: 'Example 1, part (d). The charges are moved until they are 45 cm apart.',
              parts: [{ label: 'd', prompt: 'The new force between them', answer: 4 / 9, unit: 'N', expected: '0.44 N, still attractive' }],
              explanation:
                '(d) From 15 cm to 45 cm the distance triples. The force goes as 1/r², so it falls by 3² = 9: 4.0 N ÷ 9 ≈ 0.44 N, still attractive. Dividing by 3 instead of 9 is a common trap.',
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
              question: 'Example 2. Two identical small spheres carry equal positive charges q. With their centers 10 cm apart, they repel each other with a force of 3.6 N. Use k = 9.0 × 10⁹ N·m²/C².',
              parts: [
                { label: 'a', prompt: 'The charge q on each sphere, in microcoulombs', answer: 2, unit: 'μC', expected: '2.0 μC (2.0 × 10⁻⁶ C)' },
                { label: 'b', prompt: 'The new force when one sphere’s charge is doubled and the spheres are moved to 20 cm apart', answer: 1.8, unit: 'N', expected: '1.8 N, repulsive' },
                { label: 'c', prompt: 'With the original charges, the separation at which the force is 0.40 N, in centimeters', answer: 30, unit: 'cm', expected: '30 cm' },
              ],
              explanation:
                '(a) The charges are equal, so q₁q₂ = q²: q² = Fr²/k = (3.6)(0.10)²/(9.0 × 10⁹) = 4.0 × 10⁻¹² C², and q = 2.0 × 10⁻⁶ C = 2.0 μC. Stopping at q² is a common trap. (b) Use factors: doubling one charge multiplies the force by 2, and doubling the distance divides it by 2² = 4, so F = 3.6 × 2/4 = 1.8 N, still repulsive. (c) The force must fall by 3.6/0.40 = 9, so the distance grows by √9 = 3: 10 cm × 3 = 30 cm. Check: (9.0 × 10⁹)(2.0 × 10⁻⁶)²/(0.30)² = 0.036/0.090 = 0.40 N. Multiplying the distance by 9 is a common trap.',
            },
          ],
        },
        { id: '05-ex2-solution-a', title: 'Example 2: the solution, part (a)', role: 'solution' },
        { id: '05-ex2-solution-b', title: 'Example 2: the solution, part (b)', role: 'solution' },
        { id: '05-ex2-solution-c', title: 'Example 2: the solution, part (c)', role: 'solution' },
        { id: '06-recap', title: 'Remember: the method', role: 'teach', questions: [plan(6, 0), plan(6, 1), plan(6, 2)] },
      ],
    },
    {
      video: 7,
      sections: [
        { id: '02-superposition', title: 'Superposition: forces add as vectors', role: 'teach' },
        { id: '03-method', title: 'The method, one pair at a time', role: 'teach', questions: [RECAP[7][0]] },
        { id: '04-one-dimension', title: 'Along a line: signs from directions', role: 'teach', questions: [RECAP[7][1]] },
        { id: '05-two-dimensions', title: 'In two dimensions: add the components', role: 'teach', questions: [plan(7, 2)] },
        { id: '06-symmetry', title: 'Use symmetry first', role: 'teach', questions: [plan(7, 0)] },
        { id: '07-zero-force', title: 'Where the net force is zero', role: 'teach', questions: [plan(7, 1)] },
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
              figure: FIG.v8_ex1,
              question: 'Example 1. Three charges sit on the x-axis: A (+4.0 μC) at x = 0, B (−2.0 μC) at x = 0.20 m and C (+1.0 μC) at x = 0.30 m. Use k = 9.0 × 10⁹ N·m²/C². Take +x as positive and give each force with its sign.',
              parts: [
                { label: 'a', prompt: 'The force A exerts on C', answer: 0.4, unit: 'N', expected: '+0.40 N (A repels C, along +x)' },
                { label: 'b', prompt: 'The force B exerts on C', answer: -1.8, unit: 'N', expected: '−1.8 N (B attracts C, along −x)' },
                { label: 'c', prompt: 'The net force on C', answer: -1.4, unit: 'N', expected: '−1.4 N (1.4 N along −x, toward B)' },
                { label: 'd', prompt: 'The net force on B', answer: 0, unit: 'N', expected: '0 N' },
              ],
              explanation:
                '(a) A and C are 0.30 m apart: (9.0 × 10⁹)(4.0 × 10⁻⁶)(1.0 × 10⁻⁶)/(0.30)² = 0.036/0.090 = 0.40 N; both are positive, so A repels C along +x. (b) B and C are only 0.10 m apart: (9.0 × 10⁹)(2.0 × 10⁻⁶)(1.0 × 10⁻⁶)/(0.10)² = 0.018/0.010 = 1.8 N; unlike charges, so B pulls C toward itself, along −x. Using C’s coordinate, 0.30 m, as its distance from B is a common trap. (c) +0.40 + (−1.8) = −1.4 N: 1.4 N toward B. Adding the sizes to 2.2 N is a trap. (d) A pulls B toward −x with (9.0 × 10⁹)(4.0 × 10⁻⁶)(2.0 × 10⁻⁶)/(0.20)² = 1.8 N, and C pulls B toward +x with (9.0 × 10⁹)(1.0 × 10⁻⁶)(2.0 × 10⁻⁶)/(0.10)² = 1.8 N, so the net force on B is zero.',
            },
            {
              question: 'Example 1, part (d). Why would ANY charge placed at x = 0.20 m, whatever its size or sign, feel zero net force?',
              options: [
                'A and C are unlike charges with matching |q|/r² there',
                'B’s own charge cancels the forces from A and C',
                'A and C are like charges with matching |q|/r² there',
                'The point is midway between A and C on the axis',
              ],
              correctAnswer: 2,
              explanation:
                'A and C are both positive, and at x = 0.20 m each one’s charge over its distance squared matches: 4.0/0.20² = 100 and 1.0/0.10² = 100. Both forces scale with the third charge, so they stay equal and, from like charges on either side, opposite, whatever its size or sign. A and C are not unlike; a charge exerts no force on itself; and the midpoint of A and C is x = 0.15 m, not 0.20 m.',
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
              question: 'Example 2. A +2.0 μC charge sits at the origin. A +3.0 μC charge is at (0.30 m, 0), and a −4.0 μC charge is at (0, 0.40 m). Use k = 9.0 × 10⁹ N·m²/C².',
              parts: [
                { label: 'a', prompt: 'The size of the force the +3.0 μC charge exerts on the charge at the origin', answer: 0.6, unit: 'N', expected: '0.60 N' },
                { label: 'b', prompt: 'The size of the force the −4.0 μC charge exerts on it', answer: 0.45, unit: 'N', expected: '0.45 N' },
                { label: 'c', prompt: 'The size of the net force', answer: 0.75, unit: 'N', expected: '0.75 N' },
              ],
              explanation:
                '(a) (9.0 × 10⁹)(3.0 × 10⁻⁶)(2.0 × 10⁻⁶)/(0.30)² = 0.054/0.090 = 0.60 N. (b) (9.0 × 10⁹)(4.0 × 10⁻⁶)(2.0 × 10⁻⁶)/(0.40)² = 0.072/0.16 = 0.45 N. (c) The two forces are at right angles, so they are the components of the net force: F = √(0.60² + 0.45²) = √0.5625 = 0.75 N, a 3-4-5 triangle. Adding them straight to 1.05 N is a common trap: sizes add directly only when forces point the same way.',
            },
            {
              question: 'Example 2, parts (a) and (b). Which way does each of the two forces on the charge at the origin point?',
              options: [
                'From the +3.0 μC charge along +x; from the −4.0 μC charge along +y',
                'From the +3.0 μC charge along −x; from the −4.0 μC charge along −y',
                'From the +3.0 μC charge along +x; from the −4.0 μC charge along −y',
                'From the +3.0 μC charge along −x; from the −4.0 μC charge along +y',
              ],
              correctAnswer: 3,
              explanation:
                'The +3.0 μC charge and the +2.0 μC charge are alike, so the charge at the origin is pushed away from it, along −x. The −4.0 μC charge is unlike, so it pulls the charge at the origin toward itself, up along +y. Each direction comes from like or unlike, along the line joining the pair: pointing toward a like charge, or away from an unlike one, swaps repulsion and attraction.',
            },
            {
              question: 'Example 2, part (d). What is the direction of the net force on the charge at the origin?',
              options: [
                '37° above the +x axis, up and to the right',
                '53° above the −x axis, up and to the left',
                '37° above the −x axis, up and to the left',
                '37° below the −x axis, down and to the left',
              ],
              correctAnswer: 2,
              explanation:
                'The net force has a 0.60 N part along −x and a 0.45 N part along +y, so it points up and to the left. Measured from the −x axis, tan θ = 0.45/0.60 = 0.75, so θ ≈ 37° above the −x axis. 53° comes from turning the ratio upside down (0.60/0.45); up and to the right needs a +x part; and down needs a −y part. Always name the axis an angle is measured from.',
            },
          ],
        },
        { id: '05-ex2-solution-a', title: 'Example 2: the solution, part (a)', role: 'solution' },
        { id: '05-ex2-solution-b', title: 'Example 2: the solution, part (b)', role: 'solution' },
        { id: '05-ex2-solution-c', title: 'Example 2: the solution, part (c)', role: 'solution' },
        { id: '05-ex2-solution-d', title: 'Example 2: the solution, part (d)', role: 'solution' },
        { id: '06-recap', title: 'Remember: the method', role: 'teach', questions: [plan(8, 0), plan(8, 1), plan(8, 2)] },
      ],
    },
  ],
}
