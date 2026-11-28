/**
 * Electrostatics Part 1 (Charge & Coulomb's Law): the extra conceptual
 * questions for each CONCEPT video (videos 1, 3, 5, 7). Together with the shot
 * list's three checkpoints they give every concept video at least three
 * questions spread over its sections and three on its "Remember" section;
 * electrostatics1-lesson.ts says which goes where. Each one uses a new
 * situation, so none repeats a shot-list checkpoint, a worked example, a
 * lesson practice question or an exit-quiz item. See circuits1-recap-questions.ts
 * for the rules.
 */
import type { CheckpointQuestion } from '../../src/lib/video-lesson-core'

export const RECAP: Record<number, CheckpointQuestion[]> = {
  // 1 · Electric Charge
  1: [
    {
      // on 04-gaining-losing
      question: 'A neutral magnesium atom becomes the ion Mg²⁺. Compared with the neutral atom, the ion has:',
      options: [
        'Two more protons, same electrons',
        'Two more electrons, same protons',
        'Two fewer protons, same electrons',
        'Two fewer electrons, same protons',
      ],
      correctAnswer: 3,
      explanation: 'An ion forms when an atom gains or loses electrons; the protons stay locked in the nucleus. A charge of +2e means two more protons than electrons, so the atom lost two electrons. Gaining two electrons would give a 2− ion, and a change in the number of protons would make a different element.',
    },
    {
      // Remember
      question: 'Which of these charges is the largest? (e = 1.6 × 10⁻¹⁹ C)',
      options: ['2.0 μC', '1.0 × 10¹³ e', '900 nC', '5.0 × 10⁻⁷ C'],
      correctAnswer: 0,
      explanation: 'Put them all in coulombs: 2.0 μC is 2.0 × 10⁻⁶ C; 1.0 × 10¹³ e is (1.0 × 10¹³)(1.6 × 10⁻¹⁹ C) = 1.6 × 10⁻⁶ C; 900 nC is 9.0 × 10⁻⁷ C; and 5.0 × 10⁻⁷ C is 0.50 μC. The 900 looks biggest, but a nanocoulomb is only 10⁻⁹ C, and 10¹³ electrons’ worth is still less than 2.0 μC.',
    },
    {
      // Remember
      question: 'A comb picks up 10¹² extra electrons, each with a mass of 9.1 × 10⁻³¹ kg. Why can no ordinary balance detect the change in its mass?',
      options: [
        'The electrons cancel the mass of its protons',
        'Electrons carry charge but have no mass',
        'The electrons add only about 10⁻¹⁸ kg',
        'The comb loses an equal mass of protons',
      ],
      correctAnswer: 2,
      explanation: 'The extra mass is (10¹²)(9.1 × 10⁻³¹ kg) ≈ 10⁻¹⁸ kg, far too little to weigh. Electrons do have mass, just very little; charge has no effect on mass; and protons stay locked in nuclei, so none leave the comb.',
    },
    {
      // Remember
      question: 'Two small charged spheres hanging on threads push each other apart. What must be true of their charges?',
      options: ['They have opposite signs', 'They have the same sign', 'One of them is neutral', 'They are exactly equal'],
      correctAnswer: 1,
      explanation: 'Like charges repel and unlike charges attract, so a push apart means the two charges have the same sign. They need not be equal in size: any two charges of the same sign repel. Opposite signs would pull the spheres together, and a neutral sphere is never pushed away.',
    },
  ],
  // 3 · Conductors, Insulators & Charging
  3: [
    {
      // on 02-conductors-insulators
      question: 'A metal sphere on an insulating stand is given a batch of extra electrons. Why do they end up spread over its outer surface?',
      options: [
        'The metal’s nuclei push them outward',
        'They repel and get as far apart as possible',
        'Air molecules pull them to the surface',
        'The stand drains away the ones inside',
      ],
      correctAnswer: 1,
      explanation: 'The extra electrons all carry the same sign, so they repel one another, and in a conductor they are free to move: they spread out to the outer surface, as far apart as they can get. The positive nuclei attract electrons rather than pushing them, the air plays no part, and an insulating stand lets no charge drain away.',
    },
    {
      // Remember
      question: 'Two identical metal spheres carry +2.0 nC and +6.0 nC. They touch and are then separated. What does each one carry?',
      options: [
        '+8.0 nC, as the two charges add',
        '+2.0 nC and +6.0 nC, unchanged',
        '+6.0 nC, as the larger charge wins',
        '+4.0 nC, half of the +8.0 nC total',
      ],
      correctAnswer: 3,
      explanation: 'Identical conductors in contact share their total charge equally: (2.0 + 6.0)/2 = +4.0 nC each, and the total of +8.0 nC is conserved. Giving each +8.0 nC would double the total; charge does flow between charged conductors that touch, so they do not keep their own charges; and there is no rule that the larger charge wins.',
    },
    {
      // Remember
      question: 'A charged comb picks up small bits of neutral paper, an insulator. What happens inside the paper?',
      options: [
        'Each atom’s electron cloud shifts a little',
        'Electrons travel across to the far side',
        'Charge jumps from the comb to the paper',
        'Its protons move nearer to the comb',
      ],
      correctAnswer: 0,
      explanation: 'In an insulator the electrons cannot travel, but each atom’s electron cloud shifts slightly, so the nearer side of every atom carries charge opposite to the comb’s. The nearer charges are attracted more strongly than the farther ones are repelled, so the paper is pulled in while staying neutral. Electrons flowing to the far side is what happens in a conductor, the paper stays neutral, and protons never move.',
    },
    {
      // Remember
      question: 'Why does salt water conduct electricity while a plastic ruler does not?',
      options: [
        'Salt water holds more protons',
        'Plastic has no electrons at all',
        'Its dissolved ions are free to move',
        'Water molecules carry a net charge',
      ],
      correctAnswer: 2,
      explanation: 'A conductor is a material whose charges can move freely. Salt water contains dissolved ions that drift through it, while the charges in plastic stay where they are. Plastic has plenty of electrons, but they are bound in place; water molecules are neutral; and protons never carry the current.',
    },
  ],
  // 5 · Coulomb's Law
  5: [
    {
      // on 04-third-law
      question: 'A dust grain carrying 1.0 nC sits near a small sphere carrying 1.0 μC. How does the electric force on the grain compare with the force on the sphere?',
      options: [
        'It is 1000 times larger, in the opposite direction',
        'It is 1000 times smaller, in the opposite direction',
        'It is the same size, in the opposite direction',
        'It is the same size, in the same direction',
      ],
      correctAnswer: 2,
      explanation: 'By Newton’s third law the two forces are equal in size and opposite in direction. Both come from the same product q₁q₂ and the same distance, so the much larger charge does not feel a larger force, nor a smaller one. Forces that point the same way could never be a pair acting on each other.',
    },
    {
      // on 07-size-check
      question: 'A student finds the force between a 3.0 μC charge and a 4.0 μC charge 20 cm apart and gets 2.7 × 10⁶ N. Which slip most likely caused it? (k = 9.0 × 10⁹ N·m²/C²)',
      options: [
        'A microcoulomb value was never turned into 10⁻⁶ C',
        'The 20 cm distance was left in centimeters',
        'The 20 cm distance was never squared',
        'Coulomb’s constant was entered as 9.0 × 10⁻⁹',
      ],
      correctAnswer: 0,
      explanation: 'Done right, |F| = (9.0 × 10⁹)(3.0 × 10⁻⁶)(4.0 × 10⁻⁶)/(0.20)² = 0.108/0.040 = 2.7 N, so the answer is 10⁶ times too big: one μC was never converted. Leaving the distance in centimeters makes the force 10,000 times too SMALL (2.7 × 10⁻⁴ N); not squaring the distance gives 0.54 N; and a k of 9.0 × 10⁻⁹ gives a far smaller force.',
    },
    {
      // Remember
      question: 'Two charges are moved until the force between them is 1/25 of what it was. How did the distance between them change?',
      options: [
        'It grew to 25 times the original',
        'It grew to 5 times the original',
        'It shrank to 1/5 of the original',
        'It shrank to 1/25 of the original',
      ],
      correctAnswer: 1,
      explanation: 'The force goes as 1/r², so a force 1/25 as large needs r² to be 25 times as large, which means r is 5 times as large. Growing to 25 times forgets the square root (that would give 1/625 of the force), and moving the charges closer would make the force larger, not smaller.',
    },
    {
      // Remember
      question: 'A positive charge sits at the origin and a negative charge at (3.0 m, 4.0 m). Which way does the electric force on the positive charge point?',
      options: [
        'Toward the negative charge, along the line joining them',
        'Away from the negative charge, along the line joining them',
        'Along +x, toward the negative charge’s x-coordinate',
        'Along +y, toward the negative charge’s y-coordinate',
      ],
      correctAnswer: 0,
      explanation: 'Unlike charges attract, and the force always acts along the line joining the two charges, even when that line is tilted, so it points straight toward the negative charge. Pointing away would be a repulsion, which needs like charges, and a force along only one axis ignores that the line between them is tilted.',
    },
  ],
  // 7 · Superposition of Forces
  7: [
    {
      // on 03-method
      question: 'Charge A sits at x = 0.10 m, B at x = 0.40 m and C at x = 0.60 m. To find the net force on C, which distances go into the two Coulomb’s-law calculations?',
      options: [
        '0.10 m for A and 0.40 m for B',
        '0.60 m for A and 0.60 m for B',
        '0.30 m for A and 0.20 m for B',
        '0.50 m for A and 0.20 m for B',
      ],
      correctAnswer: 3,
      explanation: 'Each pair force uses that pair’s own separation: A is 0.60 − 0.10 = 0.50 m from C, and B is 0.60 − 0.40 = 0.20 m from C. 0.10 m and 0.40 m are coordinates, not distances; 0.60 m is C’s own coordinate; and 0.30 m is the gap between A and B, which has nothing to do with the force on C.',
    },
    {
      // on 04-one-dimension
      question: 'A positive charge q sits on the x-axis. A −2.0 μC charge to its right attracts it, and a +3.0 μC charge to its left repels it. Taking +x to the right, which signs do the two forces on q get?',
      options: [
        'The −2.0 μC force minus, the +3.0 μC force plus',
        'The −2.0 μC force plus, the +3.0 μC force minus',
        'Both forces plus, as both point to the right',
        'Both forces minus, as both point to the left',
      ],
      correctAnswer: 2,
      explanation: 'A force’s sign comes from the way it points, not from the sign of the charge that exerts it. The −2.0 μC charge on the right pulls q to the right, and the +3.0 μC charge on the left pushes q to the right, so both forces are plus and they add. Copying each charge’s sign onto its force is the common trap, and neither force points left.',
    },
    {
      // Remember
      question: 'Charges of +2.0 μC and −8.0 μC are fixed on a line. Where on that line could a third charge feel zero net force?',
      options: [
        'Between them, nearer the +2.0 μC charge',
        'Outside the pair, beyond the −8.0 μC charge',
        'Outside the pair, beyond the +2.0 μC charge',
        'Nowhere, as the two charges are unlike',
      ],
      correctAnswer: 2,
      explanation: 'Between unlike charges both forces on a third charge point the same way, so they can never cancel there. Outside the pair the forces point opposite ways, and they can balance only nearer the SMALLER charge, beyond the +2.0 μC charge. Beyond the −8.0 μC charge the larger charge is also the nearer one, so it always wins; "nowhere" is true only for unlike charges of equal size.',
    },
    {
      // Remember
      question: 'Three equal positive charges sit at the corners of an equilateral triangle. Which way does the net electric force on each one point?',
      options: [
        'Straight toward the center of the triangle',
        'Along a side, toward one of the other charges',
        'Nowhere: the two forces on it cancel',
        'Straight away from the center of the triangle',
      ],
      correctAnswer: 3,
      explanation: 'Each charge is pushed away from the other two with equal forces. By symmetry their sideways parts cancel and their outward parts add, so the net push points straight away from the center. Toward the center would need attractions, a force along one side ignores the other neighbor, and the two pushes are 60° apart, so they cannot cancel.',
    },
    {
      // Remember
      question: 'A charge feels three electric forces: 2.0 N east, 2.0 N west and 3.0 N north. What is the net force on it?',
      options: ['7.0 N, due north', '3.0 N, due north', '3.6 N, north of east', '1.0 N, due north'],
      correctAnswer: 1,
      explanation: 'Forces add as vectors: the east and west forces are equal and opposite, so they cancel, leaving only the 3.0 N north. 7.0 N adds the three sizes as if they all pointed the same way; 3.6 N combines one 2.0 N force with the 3.0 N force and forgets the other; and 1.0 N subtracts 2.0 N from 3.0 N although those two forces are at right angles.',
    },
  ],
}
