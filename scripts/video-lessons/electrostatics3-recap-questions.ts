/**
 * Electrostatics Part 3 (Electric Potential & Energy): the extra questions
 * for each CONCEPT video (videos 1, 3, 5, 7) and the one extra look-alike on
 * video 8's "Remember" section (its third shot-list checkpoint is about the
 * MCAT-only membrane section, so it sits on that section instead). Together
 * with the shot list's checkpoints they give every concept video at least
 * three questions spread over its sections and three on its "Remember"
 * section; electrostatics3-lesson.ts says which goes where. Each one uses a
 * new situation, so none repeats a shot-list checkpoint, a worked example, a
 * lesson practice question or an exit-quiz item. "Remember" questions test
 * shared ideas only (no membranes), so an AP Physics 2 lesson can keep them.
 * See circuits1-recap-questions.ts for the rules.
 */
import type { CheckpointQuestion } from '../../src/lib/video-lesson-core'

export const RECAP: Record<number, CheckpointQuestion[]> = {
  // 1 · Electric Potential Energy
  1: [
    {
      // on 03-pair-energy
      question: 'A proton and an electron are held 1.0 nm apart. Which statement about the electric potential energy U of the two is correct?',
      options: [
        'U is positive, since it uses the size of each charge',
        'U is negative, and it belongs to the pair together',
        'U is negative, and it belongs to the electron alone',
        'U points from the proton toward the electron',
      ],
      correctAnswer: 1,
      explanation: 'In U = kq₁q₂/r the signs go in: (+e)(−e) is negative, so U < 0, the mark of a bound pair. U is shared by the two charges together, not owned by either one, and it is a scalar in joules, so it points nowhere. "Positive" uses the sizes of the charges, as Coulomb’s law does for the force; "the electron alone" gives the energy to one charge.',
    },
    {
      // on 07-three-charges
      question: 'Four charges sit at the corners of a square. To find the total electric potential energy of the arrangement, how many pair energies must be added?',
      options: [
        '4, one for each side of the square',
        '6, one for each pair of charges',
        '12, two for each pair of charges',
        '3, one for each charge after the first',
      ],
      correctAnswer: 1,
      explanation: 'Every pair counts once: four charges make 4 × 3 ÷ 2 = 6 pairs, the four sides and the two diagonals. "4" leaves out the two diagonal pairs; "12" counts each pair twice, once from each end; and "3" counts only the pairs that include the first charge.',
    },
    {
      // Remember
      question: 'A proton and an electron are pulled slowly apart, from 1.0 nm to 2.0 nm. Which statement is correct?',
      options: [
        'U rises toward 0, and you do positive work',
        'U falls below 0, and the field does positive work',
        'U rises toward 0, and you do negative work',
        'U stays the same, since neither charge changes',
      ],
      correctAnswer: 0,
      explanation: 'For unlike charges U = kq₁q₂/r is negative; doubling r halves its size, so U rises toward 0 and ΔU > 0. Moving the charges slowly, you do W = +ΔU, which is positive: you pull against their attraction, and the field does the matching negative work. "Falls below 0" has U moving the wrong way, and U depends on r, so it changes although the charges do not.',
    },
    {
      // Remember
      question: 'Two like charges start at rest with an electric potential energy of 0.50 J, are released, and fly far apart. How much work does the electric field do on them in all?',
      options: ['−0.50 J', '0 J', '+0.50 J', '+1.0 J'],
      correctAnswer: 2,
      explanation: 'Far apart U = 0, so ΔU = 0 − 0.50 = −0.50 J, and the field does W = −ΔU = +0.50 J: the push is the way the charges move. −0.50 J is ΔU itself, not the field’s work; 0 J assumes no work is done because no one pushes; and +1.0 J counts the 0.50 J once for each charge, but U belongs to the pair and is counted once.',
    },
    {
      // Remember
      question: 'Three charges are brought in from far apart and fixed at the corners of a triangle. Their total electric potential energy comes out to −4.0 μJ. What does the sign of the total tell you?',
      options: [
        'Pulling them apart again takes 4.0 μJ of work',
        'Assembling them took 4.0 μJ of work from you',
        'Every pair of charges in the group is unlike',
        'The sign carries no meaning: U is a scalar',
      ],
      correctAnswer: 0,
      explanation: 'The total is the work needed to assemble the charges from far apart. A negative total means the attractions outweigh the repulsions: assembling them released 4.0 μJ, so separating them again takes +4.0 μJ. "Took 4.0 μJ from you" would need a positive total; three charges can never make three unlike pairs, since two of them must share a sign; and a scalar can still carry a sign, which here says the group is bound.',
    },
  ],
  // 3 · Electric Potential
  3: [
    {
      // on 05-add-potentials
      question: 'Point P is 0.30 m from a +5.0 nC charge, 0.60 m from a −8.0 nC charge and 0.10 m from a +2.0 nC charge. What is the electric potential at P? (k = 9.0 × 10⁹ N·m²/C²)',
      options: ['450 V', '330 V', '210 V', '30 V'],
      correctAnswer: 2,
      explanation: 'Each charge adds its own signed number kq/r: (9.0 × 10⁹)(5.0 × 10⁻⁹)/0.30 = 150 V, (9.0 × 10⁹)(−8.0 × 10⁻⁹)/0.60 = −120 V and (9.0 × 10⁹)(2.0 × 10⁻⁹)/0.10 = 180 V, so V = 150 − 120 + 180 = 210 V. 450 V drops the minus sign; 330 V leaves out the negative charge; and 30 V leaves out the +2.0 nC charge.',
    },
    {
      // on 07-which-way
      question: 'In a region the electric potential rises steadily toward the east. A positive ion and a negative ion are released from rest at the same point. What happens?',
      options: [
        'The + ion goes west and the − ion east; both lose U',
        'The + ion goes east and the − ion west; both lose U',
        'The + ion goes west and the − ion east; the − ion gains U',
        'Both ions go west, toward lower V, and both lose U',
      ],
      correctAnswer: 0,
      explanation: 'Every released charge moves toward lower U, and U = qV. For the positive ion that means lower V, to the west; for the negative ion, whose q is negative, higher V means lower U, so it goes east. Both lose potential energy as they speed up. Sending the + ion east reverses both directions, and the − ion cannot gain U on its own, since that energy would have to come from somewhere.',
    },
    {
      // Remember
      question: 'At point P the electric potential is +25 V. An ion with charge +2e is placed there. Which pair of statements is correct?',
      options: [
        'V at P is 50 V, and the ion’s U is +50 eV',
        'V at P is 25 V, and the ion’s U is +25 eV',
        'V at P is 25 J, and the ion’s U is +50 V',
        'V at P is 25 V, and the ion’s U is +50 eV',
      ],
      correctAnswer: 3,
      explanation: 'V belongs to the point and is set by the source charges, so it stays 25 V whatever sits there. The ion’s energy is U = qV = (+2e)(25 V) = +50 eV. "V is 50 V" lets the ion change the potential of the point; "+25 eV" forgets that the charge is 2e; and the third pair swaps the units, since potential is in volts and energy in joules or eV.',
    },
    {
      // Remember
      question: 'At point P, a small test charge feels no electric force at all. What can you conclude about the electric potential at P?',
      options: [
        'It must be zero, because the field is zero',
        'It is not fixed: V at P can take any value',
        'It must be positive, as the fields cancel',
        'It must be zero, because no work is done',
      ],
      correctAnswer: 1,
      explanation: 'No force means E = 0 at P, and E = 0 and V = 0 are independent facts about a point. Midway between two equal positive charges the fields cancel but V = 2kq/r; midway between two equal negative charges E = 0 and V is negative. So the zero field fixes nothing about V, which rules out each "must" answer: zero, positive, or zero because no work is done.',
    },
    {
      // Remember
      question: 'Point X is 0.10 m from an isolated −4.0 nC charge and point Y is 0.20 m from it. Taking V = 0 far away, which statement is correct? (k = 9.0 × 10⁹ N·m²/C²)',
      options: [
        'V_X = +360 V and V_Y = +180 V, so X is at the higher potential',
        'V_X = −360 V and V_Y = −90 V, so Y is at the higher potential',
        'V_X = −360 V and V_Y = −180 V, so Y is at the higher potential',
        'V_X = −360 V and V_Y = −180 V, so X is at the higher potential',
      ],
      correctAnswer: 2,
      explanation: 'V = kq/r keeps the sign: V_X = (9.0 × 10⁹)(−4.0 × 10⁻⁹)/0.10 = −360 V, and twice as far away V halves to −180 V. −180 is higher than −360, so Y, farther from the negative charge, is at the higher potential. The positive values drop the sign of q; −90 V uses 1/r², the field’s law; and calling X higher compares the sizes, not the signed values.',
    },
  ],
  // 5 · Equipotentials and E = ΔV/d
  5: [
    {
      // on 04-spacing
      question: 'On one equipotential map, the 520 V and 500 V lines are 4.0 cm apart, while the 20 V and 0 V lines are 0.50 cm apart. Where is the electric field stronger, and by what factor?',
      options: [
        'Near the 500 V and 520 V lines, 8 times stronger',
        'Near the 0 V and 20 V lines, 8 times stronger',
        'Near the 0 V and 20 V lines, 80 times stronger',
        'The same in both places, as each step is 20 V',
      ],
      correctAnswer: 1,
      explanation: 'The field is how fast V changes: |E| = |ΔV|/Δr. Near the high lines it is 20/0.040 = 500 V/m; near the low lines, 20/0.0050 = 4000 V/m, 8 times stronger. A large V does not mean a large E, so the 500 V region is not the strong one; 80 times slips a power of ten converting 0.50 cm; and equal 20 V steps give equal fields only when the lines are equally spaced.',
    },
    {
      // on 06-conductor
      question: 'A probe reads +2.0 kV on the front bumper of a charged metal car body at rest. What does it read on the roof, and how do the field lines just outside the roof meet the metal?',
      options: [
        '+2.0 kV, with the field running along the roof',
        '0 V, with the field at right angles to the roof',
        '+2.0 kV, with the field at right angles to the roof',
        'Less than +2.0 kV, as the roof is higher up',
      ],
      correctAnswer: 2,
      explanation: 'A conductor in equilibrium has E = 0 inside, so the whole body is one equipotential: the roof reads the same +2.0 kV. Its surface is an equipotential too, so the field outside crosses it at right angles; a part along the surface would push the charges along until it was gone. "0 V" confuses a zero field inside with a zero potential, and height above the road does not change the potential of a single conductor.',
    },
    {
      // Remember
      question: 'An electric field is quoted as 3.0 × 10⁴ V/m. What force does it exert on a 2.0 nC charge?',
      options: ['6.0 × 10⁻⁵ J', '6.0 × 10⁴ N', '1.5 × 10¹³ N', '6.0 × 10⁻⁵ N'],
      correctAnswer: 3,
      explanation: 'One volt per meter is one newton per coulomb, so the field is 3.0 × 10⁴ N/C and F = qE = (2.0 × 10⁻⁹ C)(3.0 × 10⁴ N/C) = 6.0 × 10⁻⁵ N. The answer in joules gives a force the unit of energy; 6.0 × 10⁴ N leaves out the nano prefix; and 1.5 × 10¹³ N divides the field by the charge instead of multiplying.',
    },
    {
      // Remember
      question: 'Two large parallel plates 4.0 mm apart are held at +20 V and −20 V. What are the potential and the field strength at the point midway between them?',
      options: [
        '0 V, and the field is 0 V/m as well',
        '0 V, and the field is 1.0 × 10⁴ V/m',
        '20 V, and the field is 5.0 × 10³ V/m',
        '0 V, and the field is 10 V/m',
      ],
      correctAnswer: 1,
      explanation: 'Between plates V changes steadily, so halfway across it is halfway between +20 V and −20 V: 0 V. The field is uniform, E = ΔV/d = 40 V/0.0040 m = 1.0 × 10⁴ V/m, the same at every point of the gap. A zero potential does not mean a zero field; 20 V with half the field uses only one plate’s value; and 10 V/m leaves d in millimeters.',
    },
    {
      // Remember
      question: 'In a region, the equipotentials are vertical lines: 60 V on the west side, falling steadily to 15 V on the east side. Which way do the electric field and the force on a proton point?',
      options: [
        'Both point west, toward the 60 V line',
        'The field points east; the proton is pushed west',
        'Both point east, toward the 15 V line',
        'Both point north, along the equipotential lines',
      ],
      correctAnswer: 2,
      explanation: 'The field crosses the equipotentials at right angles and points from high V to low V, so it points east, toward 15 V. A proton is pushed along the field, so its force points east too. "West" reverses the field; pushing the proton west is how a negative charge would be pushed; and along the lines is the one direction in which V does not change, so the field has no part that way.',
    },
  ],
  // 7 · Energy Conservation for Charges
  7: [
    {
      // on 03-from-rest
      question: 'An oxide ion, O²⁻ (charge −2e), starts from rest and crosses a potential difference of 150 V toward higher potential. How much kinetic energy does it gain? (1 eV = 1.6 × 10⁻¹⁹ J)',
      options: ['2.4 × 10⁻¹⁷ J', '4.8 × 10⁻¹⁷ J', '−4.8 × 10⁻¹⁷ J', '3.0 × 10² J'],
      correctAnswer: 1,
      explanation: 'From rest, KE = |q||ΔV| = (2e)(150 V) = 300 eV, and 300 × 1.6 × 10⁻¹⁹ = 4.8 × 10⁻¹⁷ J. A negative ion speeds up toward higher potential, so the gain is real and positive. 2.4 × 10⁻¹⁷ J uses a charge of e, not 2e; the negative value carries the ion’s sign into a kinetic energy, which can never be negative; and 3.0 × 10² J writes the 300 eV as joules.',
    },
    {
      // on 06-pairs
      question: 'A small charge fired from far away at a fixed like charge stops for an instant at its closest approach, r_min. What fraction of its starting kinetic energy does it still have when it is 2r_min from the fixed charge?',
      options: ['3/4 of it', '1/4 of it', 'None of it', '1/2 of it'],
      correctAnswer: 3,
      explanation: 'At r_min all of the starting kinetic energy KE₀ has become U = kq₁q₂/r_min. U goes as 1/r, so at 2r_min it is half of that, KE₀/2, and the other half is still kinetic. 3/4 uses 1/r², as for the force, making U only a quarter; 1/4 swaps the two shares; and "none" puts the stop at 2r_min instead of r_min.',
    },
    {
      // Remember
      question: 'An electron moving east enters a region where the electric potential falls steadily toward the east. What happens to it as it moves through the region?',
      options: [
        'It speeds up, as it heads toward lower V',
        'It keeps its speed, as V does no work on it',
        'It speeds up, as the field also points east',
        'It slows down, as it heads toward lower V',
      ],
      correctAnswer: 3,
      explanation: 'A negative charge speeds up toward higher V and slows down toward lower V: its U = qV rises as V falls, so its kinetic energy drops. The field does point east, toward lower V, but the force on an electron is opposite to the field, so it pushes west, against the motion. "Speeds up toward lower V" is the rule for positive charges, and a changing V does work on any charge that crosses it.',
    },
    {
      // Remember
      question: 'An electron and a proton each start from rest and cross the same 50 V, in opposite directions. Which statement is correct?',
      options: [
        'Equal kinetic energies; the electron is about 43 times faster',
        'Equal kinetic energies; the proton is about 43 times faster',
        'Equal speeds; the electron has the larger kinetic energy',
        'Equal kinetic energies; the electron is about 1836 times faster',
      ],
      correctAnswer: 0,
      explanation: 'Each has a charge of size e and crosses 50 V, so each gains 50 eV. But v = √(2KE/m), and the electron is about 1836 times lighter, so it is about √1836 ≈ 43 times faster. The proton, being heavier, is the slower one; equal energies do not mean equal speeds; and 1836 times faster forgets the square root.',
    },
    {
      // Remember
      question: 'A proton with 100 eV of kinetic energy moves from a point at 50 V to a point at 20 V. What is its kinetic energy at the 20 V point?',
      options: ['70 eV', '130 eV', '30 eV', '100 eV'],
      correctAnswer: 1,
      explanation: 'Energy is conserved: ΔKE = −qΔV = −(+e)(20 − 50 V) = +30 eV, so the proton arrives with 100 + 30 = 130 eV. A positive charge speeds up toward lower V. 70 eV subtracts the gain, as if it climbed; 30 eV gives only the change; and 100 eV assumes the kinetic energy stays fixed once the proton is moving.',
    },
  ],
  // 8 · Energy Conservation: Worked Examples (one look-alike for "Remember")
  8: [
    {
      // Remember
      question: 'An electron (m_e = 9.1 × 10⁻³¹ kg) starts from rest and is accelerated through a potential difference of 450 V. What is its final speed? (e = 1.6 × 10⁻¹⁹ C)',
      options: ['8.9 × 10⁶ m/s', '1.3 × 10⁷ m/s', '2.9 × 10⁵ m/s', '1.6 × 10¹⁴ m/s'],
      correctAnswer: 1,
      explanation: 'KE = eΔV = (1.6 × 10⁻¹⁹)(450) = 7.2 × 10⁻¹⁷ J, and v = √(2KE/m) = √(2(7.2 × 10⁻¹⁷)/(9.1 × 10⁻³¹)) = √(1.58 × 10¹⁴) ≈ 1.3 × 10⁷ m/s. 8.9 × 10⁶ m/s leaves out the 2 from KE = ½mv²; 2.9 × 10⁵ m/s uses the proton’s mass; and 1.6 × 10¹⁴ m/s forgets the square root.',
    },
  ],
}
