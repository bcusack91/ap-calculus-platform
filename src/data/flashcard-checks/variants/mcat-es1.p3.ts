import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `mcat-es1`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  // Video 5
  [r`In Coulomb's law, what do $F$, $q_1$, $q_2$, $r$ and $k$ stand for, and what are their SI units?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A lab report lists the quantities in a Coulomb's-law calculation. Which entry pairs a quantity with the wrong SI unit?`,
        options: [r`Force between the beads: 0.90 N`, r`Charge on each bead: 2.0 × 10⁻⁶ C`, r`Distance between centers: 0.20 m`, r`Coulomb's constant: 9.0 × 10⁹ N·m/C`],
        correctAnswer: 3,
        explanation: r`Coulomb's constant has units of N·m²/C², so that k × C² ÷ m² comes out in newtons; N·m/C drops both squares. Force in newtons, charge in coulombs and the center-to-center distance in meters are all the correct SI units.`,
      },
      {
        question: r`Coulomb's law can be rearranged to q₁q₂ = F r²/k. Working only with SI units, what unit does the expression F r²/k come out in?`,
        options: [r`C²`, r`C`, r`N·m²`, r`C/m²`],
        correctAnswer: 0,
        explanation: r`F r²/k has units N × m² ÷ (N·m²/C²) = C², which is right for a product of two charges in coulombs. C would be the unit of one charge, N·m² forgets to divide by k's units, and C/m² is a charge per area, not a product of charges.`,
      },
    ],
  },
  [r`Write Coulomb's law for the size of the force between two point charges.`]: {
    kind: 'calc',
    more: [
      {
        question: r`In a hydrogen atom, the electron and the proton are about 1.0 × 10⁻¹⁰ m apart. What is the size of the electric force between them? (e = 1.6 × 10⁻¹⁹ C, k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`2.3 × 10⁻¹⁸ N`, r`1.4 × 10¹¹ N`, r`2.3 × 10⁻⁸ N`, r`2.6 × 10⁻¹⁸ N`],
        correctAnswer: 2,
        explanation: r`F = k e²/r² = (9.0 × 10⁹)(2.56 × 10⁻³⁸)/(1.0 × 10⁻²⁰) ≈ 2.3 × 10⁻⁸ N. Not squaring the distance gives 2.3 × 10⁻¹⁸ N, using e once instead of e² gives about 1.4 × 10¹¹ N, and leaving out k gives about 2.6 × 10⁻¹⁸ N.`,
      },
      {
        question: r`A +2.0 μC charge and an unknown charge sit 0.30 m apart and repel each other with 0.60 N. What is the unknown charge? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`−3.0 μC`, r`+3.0 μC`, r`+10 μC`, r`+2.4 μC`],
        correctAnswer: 1,
        explanation: r`Solve for the other charge: q = F r²/(k q₁) = (0.60)(0.090)/[(9.0 × 10⁹)(2.0 × 10⁻⁶)] = 0.054/(1.8 × 10⁴) = 3.0 × 10⁻⁶ C, and repulsion means the same sign, so +3.0 μC. −3.0 μC gets the sign backward, +10 μC uses r instead of r², and +2.4 μC treats the charges as equal and takes √(F r²/k).`,
      },
      {
        question: r`Two charged rubber balls each carry 2.0 μC and push each other with a force of 0.40 N. Treating them as point charges, how far apart are their centers? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`0.090 m`, r`3.3 m`, r`0.60 m`, r`0.30 m`],
        correctAnswer: 3,
        explanation: r`r² = k q₁q₂/F = (9.0 × 10⁹)(4.0 × 10⁻¹²)/0.40 = 0.036/0.40 = 0.090 m², so r = 0.30 m. Stopping at r² gives 0.090 m, flipping the fraction gives about 3.3 m, and adding the charges to 4.0 μC before squaring gives 0.60 m.`,
      },
      {
        question: r`Two charged foam balls attract each other with 0.80 N. The charge on each ball is doubled, and the distance between them is kept the same. What is the force now?`,
        options: [r`3.2 N`, r`1.6 N`, r`0.80 N`, r`0.20 N`],
        correctAnswer: 0,
        explanation: r`F is proportional to q₁q₂, so doubling both charges multiplies the force by 2 × 2 = 4: 0.80 N × 4 = 3.2 N. 1.6 N counts only one of the doubled charges, 0.80 N treats the force as unchanged, and 0.20 N divides by 4 instead of multiplying.`,
      },
      {
        question: r`Two charged regions of a thundercloud, treated as point charges of +10 C and −10 C, are 1.0 km apart. What is the size of the force between them? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`9.0 × 10⁸ N`, r`9.0 × 10¹¹ N`, r`9.0 × 10⁵ N`, r`1.8 × 10⁵ N`],
        correctAnswer: 2,
        explanation: r`Convert 1.0 km to 1.0 × 10³ m. Then F = (9.0 × 10⁹)(10)(10)/(1.0 × 10³)² = (9.0 × 10¹¹)/(1.0 × 10⁶) = 9.0 × 10⁵ N. Not squaring the distance gives 9.0 × 10⁸ N, using 1.0 for the distance in kilometers gives 9.0 × 10¹¹ N, and adding the charge sizes instead of multiplying them gives 1.8 × 10⁵ N.`,
      },
      {
        question: r`A small sphere carrying −5.0 μC sits 0.10 m from the center of a charged dome carrying +2.0 μC. Treating both as point charges, what is the size of the force between them? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`0.90 N`, r`9.0 N`, r`9.0 × 10¹² N`, r`0.090 N`],
        correctAnswer: 1,
        explanation: r`F = (9.0 × 10⁹)(5.0 × 10⁻⁶)(2.0 × 10⁻⁶)/(0.10)² = 0.090/0.010 = 9.0 N. Not squaring 0.10 m gives 0.90 N, leaving the charges in μC gives 9.0 × 10¹² N, and forgetting to divide by r² at all gives 0.090 N.`,
      },
    ],
  },
  [r`What is Coulomb's constant, written with $\varepsilon_0$, and what is its value?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A data table gives only ε₀ = 8.85 × 10⁻¹² C²/(N·m²). Which value should a student use for Coulomb's constant, k = 1/(4πε₀)?`,
        options: [r`9.0 × 10⁹ N·m²/C²`, r`1.1 × 10⁻¹⁰ N·m²/C²`, r`9.0 × 10⁻⁹ N·m²/C²`, r`1.1 × 10¹¹ N·m²/C²`],
        correctAnswer: 0,
        explanation: r`4πε₀ = 4π(8.85 × 10⁻¹²) ≈ 1.1 × 10⁻¹⁰, and its inverse is about 9.0 × 10⁹ N·m²/C². 1.1 × 10⁻¹⁰ is 4πε₀ itself, never inverted; 9.0 × 10⁻⁹ has the wrong sign on the exponent; and 1.1 × 10¹¹ inverts ε₀ but leaves out the 4π.`,
      },
      {
        question: r`Using k = 1/(4πε₀) and the units of k, N·m²/C², what are the SI units of the permittivity of free space, ε₀?`,
        options: [r`N·m²/C²`, r`N·C²/m²`, r`C²/(N·m²)`, r`C/(N·m)`],
        correctAnswer: 2,
        explanation: r`Since ε₀ = 1/(4πk) and 4π has no units, ε₀ carries the inverse of k's units: C²/(N·m²). N·m²/C² is the unit of k itself, N·C²/m² rearranges the symbols without inverting, and C/(N·m) drops the squares.`,
      },
    ],
  },
  [r`What distance goes into Coulomb's law for two uniformly charged spheres?`]: {
    kind: 'calc',
    more: [
      {
        question: r`An insulating ball 6.0 cm across faces a second insulating ball 4.0 cm across, each with its charge spread evenly. The closest points of the two balls are 15 cm from each other. Which separation should be entered into Coulomb's law?`,
        options: [r`15 cm`, r`18 cm`, r`25 cm`, r`20 cm`],
        correctAnswer: 3,
        explanation: r`r is the distance between centers. The radii are half the widths, 3.0 cm and 2.0 cm, so r = 3.0 + 15 + 2.0 = 20 cm. 15 cm is only the gap, 18 cm adds just the larger radius, and 25 cm adds the two widths (diameters) instead of the two radii.`,
      },
      {
        question: r`Two identical uniformly charged spheres of radius 4.0 cm are placed so that the correct r in Coulomb's law is 0.50 m. How wide is the gap between their nearest surfaces?`,
        options: [r`42 cm`, r`50 cm`, r`46 cm`, r`34 cm`],
        correctAnswer: 0,
        explanation: r`The center-to-center distance includes one radius on each side, so the gap is 50 − 4.0 − 4.0 = 42 cm. 50 cm treats r as the gap, 46 cm subtracts only one radius, and 34 cm subtracts both diameters instead of both radii.`,
      },
      {
        question: r`Two uniformly charged spheres, each of radius 5.0 cm, attract with force F when the gap between their surfaces is 10 cm. They are moved apart until the gap is 30 cm. What is the force now?`,
        options: [r`F/9`, r`F/3`, r`F/4`, r`F/2`],
        correctAnswer: 2,
        explanation: r`Use centers: r goes from 5.0 + 10 + 5.0 = 20 cm to 5.0 + 30 + 5.0 = 40 cm, a factor of 2, so the force falls to F/2² = F/4. F/9 squares the factor by which the gap grew (3), F/3 uses that factor unsquared, and F/2 forgets to square the factor of 2.`,
      },
      {
        question: r`Two uniformly charged plastic beads, each of radius 1.0 mm and each carrying 0.20 nC, have a 4.0 mm gap between their surfaces. What is the size of the force between them? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`2.3 × 10⁻⁵ N`, r`1.0 × 10⁻⁵ N`, r`1.4 × 10⁻⁵ N`, r`1.0 × 10⁻¹¹ N`],
        correctAnswer: 1,
        explanation: r`r = 1.0 + 4.0 + 1.0 = 6.0 mm = 6.0 × 10⁻³ m, so F = (9.0 × 10⁹)(2.0 × 10⁻¹⁰)²/(6.0 × 10⁻³)² = (3.6 × 10⁻¹⁰)/(3.6 × 10⁻⁵) = 1.0 × 10⁻⁵ N. Using the 4.0 mm gap gives about 2.3 × 10⁻⁵ N, adding one radius (5.0 mm) gives about 1.4 × 10⁻⁵ N, and leaving 6.0 mm as 6.0 gives 1.0 × 10⁻¹¹ N.`,
      },
      {
        question: r`Two evenly charged insulating balls, each 3.0 cm in radius, are pressed together until they touch at a single point. What separation goes into the force calculation?`,
        options: [r`0 cm`, r`3.0 cm`, r`12 cm`, r`6.0 cm`],
        correctAnswer: 3,
        explanation: r`With the surfaces touching, the gap is zero, so the center-to-center distance is just the two radii: 3.0 + 3.0 = 6.0 cm. 0 cm uses the gap, which would wrongly make the force infinite, 3.0 cm counts only one radius, and 12 cm adds the two diameters.`,
      },
      {
        question: r`Two identical uniformly charged spheres have their centers 0.40 m apart, and the gap between their surfaces is 0.30 m. What is the radius of each sphere?`,
        options: [r`10 cm`, r`5.0 cm`, r`20 cm`, r`2.5 cm`],
        correctAnswer: 1,
        explanation: r`The center distance is the gap plus one radius on each side: 0.40 = 0.30 + 2R, so R = 0.050 m = 5.0 cm. 10 cm is the two radii together, 20 cm is half the center distance, and 2.5 cm divides the 10 cm difference by four.`,
      },
    ],
  },
  [r`Coulomb's law gives a size only. Where does the direction of the force come from?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A small charge Q feels a force from a single nearby charge P, and the force points northeast, straight away from P. P is replaced by a charge of the same size but the opposite sign, at the same spot. Which way does the force on Q point now?`,
        options: [r`Northeast, straight away from P`, r`Southwest, straight toward P`, r`Northwest, across the line to P`, r`Nowhere, as the two signs cancel`],
        correctAnswer: 1,
        explanation: r`At first Q is pushed straight away from P, so the charges are alike. With P's sign reversed they are unlike and attract, so the force on Q points back along the same line, toward P: southwest. The line joining the charges has not changed, so the force cannot turn sideways, and reversing a sign changes the direction of the force, not whether it exists.`,
      },
      {
        question: r`A +4.0 nC charge sits at the origin and a +1.0 nC charge at x = −3.0 cm, y = +4.0 cm. Taking +x to the right and +y up, which parts does the force on the +1.0 nC charge have?`,
        options: [r`A +x part and a −y part`, r`A +y part only, with no x part`, r`A −x part only, with no y part`, r`A −x part and a +y part`],
        correctAnswer: 3,
        explanation: r`Like charges repel, so the force on the +1.0 nC charge points straight away from the origin along the line joining them, which runs up and to the left. It therefore has a −x part and a +y part. "+x and −y" points back toward the origin, as if the charges attracted, and the one-part answers use a single coordinate instead of the tilted line.`,
      },
    ],
  },
  [r`What does a negative answer mean if you put the signs of the charges into Coulomb's law?`]: {
    kind: 'concept',
    more: [
      {
        question: r`With the signs of the charges included, Coulomb's law gives +0.50 N for one pair of charges and −0.50 N for a second pair. Which statement is correct?`,
        options: [
          r`The first pair repels, the second attracts, equally hard`,
          r`The second pair's force is weaker than the first pair's`,
          r`The first pair's force points +x, the second pair's −x`,
          r`The first pair attracts, the second repels, equally hard`,
        ],
        correctAnswer: 0,
        explanation: r`The sign of the product q₁q₂ only tells like from unlike: a positive result means like charges, which repel, and a negative result means unlike charges, which attract. Both forces are 0.50 N in size. Reading the minus sign as "weaker" or as −x treats it as a size or a direction, and swapping attract and repel reverses the rule.`,
      },
      {
        question: r`A −4.0 nC charge sits at x = 0 and a +1.0 nC charge at x = 2.0 cm. Coulomb's law with the signs included gives a negative number. With +x to the right, what sign should the force on the −4.0 nC charge get in a force sum?`,
        options: [
          r`Negative, as the Coulomb result came out negative`,
          r`Negative, as the charge it acts on is negative`,
          r`Positive, as the charge is pulled to the right`,
          r`Negative, as the charge is pulled to the left`,
        ],
        correctAnswer: 2,
        explanation: r`The charges are unlike, so the −4.0 nC charge is pulled toward the +1.0 nC charge, which lies to its right; the force points along +x and gets a plus sign. Neither the sign of the Coulomb product nor the sign of the charge itself gives a direction, and "pulled to the left" would mean pulled away from the other charge.`,
      },
    ],
  },
  [r`A $+2q$ charge and a $-q$ charge pull on each other. Which one feels the larger force?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A +2q charge and a −q charge attract, each feeling a force of size F. The +2q charge is replaced by +4q at the same spot. What size of force does each charge feel now?`,
        options: [r`2F on +4q, F on −q`, r`2F on each charge`, r`F on +4q, 2F on −q`, r`4F on each charge`],
        correctAnswer: 1,
        explanation: r`Both forces come from the same product q₁q₂ and the same distance, so doubling one charge doubles the force on BOTH: 2F on each. Giving 2F to only one of the charges breaks Newton's third law, and 4F squares the change as if both charges had doubled.`,
      },
      {
        question: r`Ion A, charge +3e, and ion B, charge −e, attract each other. A student claims that A feels three times the force that B feels. Which fact shows the claim is wrong?`,
        options: [
          r`B feels more force, as its charge is smaller`,
          r`The two forces cancel, so neither ion moves`,
          r`Ion forces depend only on their distance`,
          r`Both forces use the same q₁q₂ and the same r`,
        ],
        correctAnswer: 3,
        explanation: r`The force on A and the force on B are a Newton's-third-law pair: each uses the same product q₁q₂ = 3e² and the same separation r, so they are equal in size and opposite in direction. They act on different ions, so they do not cancel, the smaller charge does not feel more, and the force does depend on the charges.`,
      },
    ],
  },
  [r`How does the Coulomb force depend on each charge and on the distance?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Two charged dust specks attract each other with 12 nN. One speck gains charge until its charge is three times as large, while the other speck and the distance stay the same. What is the force now?`,
        options: [r`108 nN`, r`4.0 nN`, r`12 nN`, r`36 nN`],
        correctAnswer: 3,
        explanation: r`F ∝ q₁q₂, so tripling one charge triples the force: 12 nN × 3 = 36 nN. 108 nN squares the charge factor as if it were a distance, 4.0 nN divides instead of multiplying, and 12 nN ignores the change.`,
      },
      {
        question: r`Two charged beads 9.0 cm apart repel each other with 0.10 N. They are pushed closer until they are 3.0 cm apart. What is the force now?`,
        options: [r`0.90 N`, r`0.30 N`, r`0.011 N`, r`0.033 N`],
        correctAnswer: 0,
        explanation: r`The distance falls by a factor of 3, and F ∝ 1/r², so the force rises by 3² = 9: 0.10 N × 9 = 0.90 N. 0.30 N forgets the square, while 0.011 N and 0.033 N make the force fall when the beads got closer.`,
      },
      {
        question: r`Two charged spheres a fixed distance apart exert 6.0 N on each other. Some charge leaks away until each sphere holds half its original charge. What is the force now?`,
        options: [r`3.0 N`, r`6.0 N`, r`1.5 N`, r`24 N`],
        correctAnswer: 2,
        explanation: r`F ∝ q₁q₂, so halving both charges multiplies the force by ½ × ½ = ¼: 6.0 N ÷ 4 = 1.5 N. 3.0 N counts only one of the halvings, 6.0 N treats the force as unchanged, and 24 N multiplies by 4 instead of dividing.`,
      },
      {
        question: r`Two charged toner particles in a printer are 1.0 cm apart and attract each other with 2.0 × 10⁻³ N. They drift apart to 10 cm, with their charges unchanged. What is the force now?`,
        options: [r`2.0 × 10⁻⁴ N`, r`2.0 × 10⁻⁵ N`, r`2.0 × 10⁻¹ N`, r`2.0 × 10⁻⁷ N`],
        correctAnswer: 1,
        explanation: r`The distance grows by a factor of 10, so the force falls by 10² = 100: 2.0 × 10⁻³ N ÷ 100 = 2.0 × 10⁻⁵ N. 2.0 × 10⁻⁴ N divides by 10 only, 2.0 × 10⁻¹ N multiplies by 100, and 2.0 × 10⁻⁷ N divides by 10⁴, the factor for a centimeter slip, not for this change.`,
      },
      {
        question: r`Two beads stay the same distance apart while charge leaks off only ONE of them, and the force between them falls to one quarter of its first value. What happened to that bead's charge?`,
        options: [r`It fell to one half`, r`It fell to one sixteenth`, r`It fell to one quarter`, r`It fell by one quarter`],
        correctAnswer: 2,
        explanation: r`With the distance fixed, F ∝ q₁q₂, and only one charge changed, so that charge fell by the same factor as the force: to one quarter. "One half" wrongly takes a square root, as if the charge were a distance, "one sixteenth" squares the factor, and "fell by one quarter" would leave three quarters of the force.`,
      },
      {
        question: r`Two charged side chains in a protein are 0.50 nm apart and attract each other with 3.6 nN. As the protein unfolds, their separation grows to 1.5 nm. With the charges and surroundings unchanged, what is the force now?`,
        options: [r`1.2 nN`, r`0.40 nN`, r`32 nN`, r`0.13 nN`],
        correctAnswer: 1,
        explanation: r`The separation triples, so the force falls by 3² = 9: 3.6 nN ÷ 9 = 0.40 nN. 1.2 nN divides by 3 only, 32 nN multiplies by 9 instead of dividing, and 0.13 nN divides by 3³ = 27.`,
      },
    ],
  },
  [r`How do you rescale a Coulomb force when the charges and the distance change?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A Coulomb force of 16 N acts between a pair of charged pith balls. The charge on one ball then becomes four times as large, and at the same time the balls are pulled four times as far apart. What force acts now?`,
        options: [r`16 N`, r`1.0 N`, r`64 N`, r`4.0 N`],
        correctAnswer: 3,
        explanation: r`Multiply the factors: ×4 for the charge and ÷4² = ÷16 for the distance, a net factor of 4/16 = 1/4, so 16 N becomes 4.0 N. 16 N assumes the two changes cancel, 1.0 N divides by 16 but forgets the charge, and 64 N applies the charge factor while ignoring the distance.`,
      },
      {
        question: r`Two charges exert 5.0 N on each other. One charge is made 10 times larger, and the distance between them is made 100 times larger. What is the new force?`,
        options: [r`5.0 × 10⁻³ N`, r`5.0 × 10⁻¹ N`, r`5.0 × 10⁻⁴ N`, r`5.0 × 10¹ N`],
        correctAnswer: 0,
        explanation: r`The net factor is 10 ÷ 100² = 10/10⁴ = 10⁻³, so 5.0 N becomes 5.0 × 10⁻³ N. 5.0 × 10⁻¹ N divides by 100 without squaring it, 5.0 × 10⁻⁴ N leaves out the factor of 10 for the charge, and 5.0 × 10¹ N applies the charge factor but ignores the distance.`,
      },
      {
        question: r`Charges +q and +q a distance r apart repel with force F. A second pair, +3q and −2q, sits a distance 2r apart. What is the force between the second pair?`,
        options: [r`3F/2, repulsive`, r`3F/2, attractive`, r`3F, attractive`, r`6F, attractive`],
        correctAnswer: 1,
        explanation: r`Rescale from the first pair: the charge product grows from q² to 6q², a factor of 6, and doubling the distance divides by 2² = 4, so the size is 6F/4 = 3F/2. Unlike charges attract. "3F" divides by 2 instead of 4, "6F" ignores the distance, and "repulsive" carries over the first pair's direction.`,
      },
      {
        question: r`Two charges are moved until they are three times as far apart. By what factor must ONE of the charges be multiplied to bring the force back to its original value?`,
        options: [r`Multiply it by 3`, r`Multiply it by 81`, r`Multiply it by 9`, r`Multiply it by √3`],
        correctAnswer: 2,
        explanation: r`Tripling the distance divides the force by 3² = 9, so one charge must be multiplied by 9 to undo it: 9/9 = 1. Multiplying by 3 forgets the square, 81 squares the factor twice, and √3 takes a root the charge does not need, since the force is proportional to each charge itself.`,
      },
      {
        question: r`Two charged beads 4.0 cm apart exert 2.4 N on each other. One bead's charge is halved, and the beads are moved to 8.0 cm apart. What is the new force?`,
        options: [r`0.30 N`, r`0.60 N`, r`0.15 N`, r`4.8 N`],
        correctAnswer: 0,
        explanation: r`The net factor is ½ for the charge times 1/2² = ¼ for the distance, which is 1/8, so 2.4 N becomes 0.30 N. 0.60 N divides by 2 for the distance instead of 4, 0.15 N also squares the charge factor, and 4.8 N multiplies by 2² instead of dividing.`,
      },
      {
        question: r`In a model of an ion channel, a Na⁺ ion 0.40 nm from a fixed charged group feels 2.0 nN. A Ca²⁺ ion, with twice the charge, sits 0.80 nm from the same group instead. What force does it feel?`,
        options: [r`2.0 nN`, r`1.0 nN`, r`0.50 nN`, r`4.0 nN`],
        correctAnswer: 1,
        explanation: r`Multiply the factors: ×2 for the doubled charge and ÷2² = ÷4 for the doubled distance, a net factor of ½, so the force is 1.0 nN. 2.0 nN treats the two changes as cancelling, 0.50 nN leaves out the charge factor, and 4.0 nN doubles for the charge but forgets the distance.`,
      },
    ],
  },
  [r`The electric force between two protons is about $10^{36}$ times their gravity. Why does gravity rule on the scale of planets?`]: {
    kind: 'concept',
    more: [
      {
        question: r`In which of these situations is the electric force, rather than gravity, the force that decides the motion?`,
        options: [
          r`Earth moving in its orbit around the Sun`,
          r`The Moon moving in its orbit around Earth`,
          r`An electron held in its orbit in an atom`,
          r`A neutral rock falling toward the ground`,
        ],
        correctAnswer: 2,
        explanation: r`An electron and a nucleus carry real, unbalanced charges, and at that scale the electric force is vastly stronger than gravity. Earth, the Sun, the Moon and a neutral rock are all almost exactly neutral, so their electric forces cancel while their masses add, and gravity decides the motion.`,
      },
      {
        question: r`A comb carrying only a tiny net charge lifts bits of paper off a desk, against the gravitational pull of the entire Earth. What does this show?`,
        options: [
          r`A small charge imbalance can outpull gravity`,
          r`The comb's gravity is stronger than Earth's`,
          r`Charging the paper removes most of its mass`,
          r`Electric forces fall off slower than gravity`,
        ],
        correctAnswer: 0,
        explanation: r`Most matter is neutral, so electric forces usually cancel, but a comb with only a tiny net charge already pulls on the paper harder than the whole Earth's gravity does. The comb's own gravity is negligible, charging changes mass only by the electrons' tiny mass, and both forces fall off as 1/r².`,
      },
    ],
  },
  [r`How do you sanity-check the size of a Coulomb force?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Two lab spheres carry 1.0 μC and 2.0 μC, with centers 30 cm apart. Which result for the force between them is the right size? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`2.0 × 10⁵ N`, r`2.0 × 10⁻¹ N`, r`2.0 × 10⁻⁵ N`, r`2.0 × 10¹¹ N`],
        correctAnswer: 1,
        explanation: r`Microcoulomb charges tens of centimeters apart should give a force of a newton or less: (9.0 × 10⁹)(2.0 × 10⁻¹²)/(0.30)² = 0.018/0.090 = 2.0 × 10⁻¹ N. 2.0 × 10⁵ N and 2.0 × 10¹¹ N come from leaving one or both μC values unconverted, and 2.0 × 10⁻⁵ N from leaving the distance as 30.`,
      },
      {
        question: r`A student's result for the force between two microcoulomb charges a few centimeters apart is about 10¹² times larger than the correct value. Which mistake best explains it?`,
        options: [
          r`Only one μC value was left unconverted`,
          r`The distance was left in centimeters`,
          r`Both μC values were left unconverted`,
          r`The distance was never squared`,
        ],
        correctAnswer: 2,
        explanation: r`Each microcoulomb value left unconverted makes the product q₁q₂ 10⁶ times too big, so leaving both gives 10⁶ × 10⁶ = 10¹². One unconverted charge gives only 10⁶, while a distance left in centimeters or never squared makes the answer too SMALL, not too large.`,
      },
    ],
  },
  // Video 6
  [r`Which unit conversions come before using Coulomb's law?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A problem gives charges of 25 μC and 40 nC and a separation of 5.0 cm. Which set of values is ready to go into Coulomb's law?`,
        options: [
          r`2.5 × 10⁻⁵ C, 4.0 × 10⁻⁸ C, 5.0 × 10⁻¹ m`,
          r`2.5 × 10⁻⁸ C, 4.0 × 10⁻⁵ C, 5.0 × 10⁻² m`,
          r`2.5 × 10⁻⁶ C, 4.0 × 10⁻⁹ C, 5.0 × 10⁻² m`,
          r`2.5 × 10⁻⁵ C, 4.0 × 10⁻⁸ C, 5.0 × 10⁻² m`,
        ],
        correctAnswer: 3,
        explanation: r`25 μC = 25 × 10⁻⁶ C = 2.5 × 10⁻⁵ C, 40 nC = 40 × 10⁻⁹ C = 4.0 × 10⁻⁸ C, and 5.0 cm = 5.0 × 10⁻² m. One set treats centimeters as tenths of a meter, one swaps the micro and nano factors, and one writes 25 μC as 2.5 × 10⁻⁶ C, forgetting that moving the decimal point changes the power of ten.`,
      },
      {
        question: r`A student computes a Coulomb force with the distance entered in millimeters instead of meters and converts everything else correctly. How does the result compare with the right answer?`,
        options: [r`10⁶ times too small`, r`10³ times too small`, r`10⁶ times too large`, r`10⁹ times too small`],
        correctAnswer: 0,
        explanation: r`A distance in millimeters is a number 10³ times bigger than in meters, and r is squared, so r² is (10³)² = 10⁶ times too big and the force is 10⁶ times too small. 10³ forgets to square the conversion, "too large" gets the direction wrong, and 10⁹ cubes it.`,
      },
      {
        question: r`A small sphere carrying 4.0 μC is 2.0 cm from a bead carrying 1.0 μC. Treating both as point charges, what is the size of the force between them? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`9.0 × 10⁻³ N`, r`9.0 × 10¹³ N`, r`9.0 × 10¹ N`, r`1.8 N`],
        correctAnswer: 2,
        explanation: r`Convert: 4.0 μC = 4.0 × 10⁻⁶ C, 1.0 μC = 1.0 × 10⁻⁶ C and 2.0 cm = 2.0 × 10⁻² m. F = (9.0 × 10⁹)(4.0 × 10⁻¹²)/(4.0 × 10⁻⁴) = 0.036/(4.0 × 10⁻⁴) = 9.0 × 10¹ N. Leaving 2.0 cm as 2.0 gives 9.0 × 10⁻³ N, leaving the charges in μC gives 9.0 × 10¹³ N, and not squaring 0.020 m gives 1.8 N.`,
      },
      {
        question: r`Two tiny charged beads, each carrying 2.0 nC, are 3.0 mm apart. What is the size of the force between them? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`4.0 × 10⁻⁹ N`, r`4.0 × 10⁻³ N`, r`4.0 × 10⁻⁵ N`, r`1.2 × 10⁻⁵ N`],
        correctAnswer: 1,
        explanation: r`Convert: 3.0 mm = 3.0 × 10⁻³ m, so r² = 9.0 × 10⁻⁶ m², and F = (9.0 × 10⁹)(4.0 × 10⁻¹⁸)/(9.0 × 10⁻⁶) = 4.0 × 10⁻³ N. Leaving the distance as 3.0 gives 4.0 × 10⁻⁹ N, treating millimeters as centimeters gives 4.0 × 10⁻⁵ N, and not squaring the distance gives 1.2 × 10⁻⁵ N.`,
      },
      {
        question: r`Two droplets each carry 5.0 nC. At what separation would they repel each other with 2.5 × 10⁻⁴ N? Give the answer in centimeters. (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`0.090 cm`, r`0.30 cm`, r`30 cm`, r`3.0 cm`],
        correctAnswer: 3,
        explanation: r`r² = k q₁q₂/F = (9.0 × 10⁹)(25 × 10⁻¹⁸)/(2.5 × 10⁻⁴) = 9.0 × 10⁻⁴ m², so r = 3.0 × 10⁻² m = 3.0 cm. 0.090 cm converts r² as if it were r, and 0.30 cm and 30 cm multiply 0.030 m by 10 or by 1,000 instead of by 100.`,
      },
      {
        question: r`Two singly charged ions, each carrying 1.6 × 10⁻¹⁹ C, are 0.30 nm apart. What is the size of the force between them? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`2.6 × 10⁻⁹ N`, r`2.6 × 10⁻²⁷ N`, r`7.7 × 10⁻¹⁹ N`, r`1.6 × 10¹⁰ N`],
        correctAnswer: 0,
        explanation: r`Convert: 0.30 nm = 3.0 × 10⁻¹⁰ m, so r² = 9.0 × 10⁻²⁰ m². F = (9.0 × 10⁹)(2.56 × 10⁻³⁸)/(9.0 × 10⁻²⁰) ≈ 2.6 × 10⁻⁹ N. Leaving 0.30 nm as 0.30 gives about 2.6 × 10⁻²⁷ N, not squaring the distance gives about 7.7 × 10⁻¹⁹ N, and using 1.6 × 10⁻¹⁹ once instead of squaring it gives 1.6 × 10¹⁰ N.`,
      },
    ],
  },
  [r`What are the steps for finding the force between two charges?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Two positively charged dust grains, carrying +2.0 nC and +8.0 nC, drift 4.0 cm from each other. Describe the electric force on the grain with the smaller charge. (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [
          r`9.0 × 10⁻⁵ N, toward the other grain`,
          r`3.6 × 10⁻⁶ N, away from the other grain`,
          r`9.0 × 10⁻⁵ N, away from the other grain`,
          r`9.0 × 10⁻⁹ N, away from the other grain`,
        ],
        correctAnswer: 2,
        explanation: r`Convert: 4.0 cm = 0.040 m, so r² = 1.6 × 10⁻³ m². F = (9.0 × 10⁹)(16 × 10⁻¹⁸)/(1.6 × 10⁻³) = 9.0 × 10⁻⁵ N, and like charges repel, so it points away from the +8.0 nC grain. "Toward" treats them as attracting, 3.6 × 10⁻⁶ N forgets to square the distance, and 9.0 × 10⁻⁹ N leaves the distance as 4.0.`,
      },
      {
        question: r`Find the force that a −1.0 μC charge exerts on a +5.0 μC charge 0.30 m away: its size and its direction. (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [
          r`2.5 N, toward the −1.0 μC charge`,
          r`0.10 N, toward the −1.0 μC charge`,
          r`0.50 N, away from the −1.0 μC charge`,
          r`0.50 N, toward the −1.0 μC charge`,
        ],
        correctAnswer: 3,
        explanation: r`F = (9.0 × 10⁹)(5.0 × 10⁻⁶)(1.0 × 10⁻⁶)/(0.30)² = 0.045/0.090 = 0.50 N, and the unlike charges attract, so the force points toward the −1.0 μC charge. Both charges feel this same 0.50 N, so 2.5 N and 0.10 N, which scale the force up or down by the charge ratio of 5, are wrong, and "away" treats the pair as repelling.`,
      },
      {
        question: r`In a model of a salt crystal, a calcium ion of charge +2e sits 0.48 nm from a chloride ion of charge −e. How big is their electric interaction, and does it pull them together or push them apart? (e = 1.6 × 10⁻¹⁹ C, k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`2.0 × 10⁻⁹ N, repulsive`, r`2.0 × 10⁻⁹ N, attractive`, r`1.0 × 10⁻⁹ N, attractive`, r`9.6 × 10⁻¹⁹ N, attractive`],
        correctAnswer: 1,
        explanation: r`Convert: 0.48 nm = 4.8 × 10⁻¹⁰ m, so r² = 2.304 × 10⁻¹⁹ m². The charge sizes are 3.2 × 10⁻¹⁹ C and 1.6 × 10⁻¹⁹ C, so F = (9.0 × 10⁹)(5.12 × 10⁻³⁸)/(2.304 × 10⁻¹⁹) = 2.0 × 10⁻⁹ N, attractive because the charges are unlike. "Repulsive" ignores the signs, 1.0 × 10⁻⁹ N gives Ca²⁺ only one e, and 9.6 × 10⁻¹⁹ N forgets to square the distance.`,
      },
      {
        question: r`Two electrons in a beam are 1.6 nm apart. What is the force between them? (e = 1.6 × 10⁻¹⁹ C, k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`9.0 × 10⁻¹¹ N, repulsive`, r`9.0 × 10⁻¹¹ N, attractive`, r`1.4 × 10⁻¹⁹ N, repulsive`, r`5.6 × 10⁸ N, repulsive`],
        correctAnswer: 0,
        explanation: r`r = 1.6 × 10⁻⁹ m, so r² = 2.56 × 10⁻¹⁸ m², and F = (9.0 × 10⁹)(2.56 × 10⁻³⁸)/(2.56 × 10⁻¹⁸) = 9.0 × 10⁻¹¹ N. Two negative charges are alike, so they repel. "Attractive" assumes negatives attract each other, 1.4 × 10⁻¹⁹ N forgets to square the distance, and 5.6 × 10⁸ N uses e once instead of e².`,
      },
      {
        question: r`A +4.0 μC charge is 0.20 m from a second charge, and the force on the +4.0 μC charge is 1.8 N, pointing toward the second charge. What is the second charge? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`+2.0 μC`, r`−10 μC`, r`−2.0 μC`, r`−2.8 μC`],
        correctAnswer: 2,
        explanation: r`q₂ = F r²/(k q₁) = (1.8)(0.040)/[(9.0 × 10⁹)(4.0 × 10⁻⁶)] = 0.072/(3.6 × 10⁴) = 2.0 × 10⁻⁶ C, and a pull toward it means the charges are unlike, so it is −2.0 μC. +2.0 μC gets the sign backward, −10 μC uses r instead of r², and −2.8 μC treats the charges as equal and takes √(F r²/k).`,
      },
      {
        question: r`The tip of a comb, treated as a point charge of −0.50 μC, is 3.0 cm from a bit of foil carrying +1.0 nC. What are the size and direction of the force on the foil? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`5.0 × 10⁻⁷ N, toward the comb`, r`5.0 × 10⁻³ N, toward the comb`, r`5.0 × 10⁻³ N, away from the comb`, r`1.5 × 10⁻⁴ N, toward the comb`],
        correctAnswer: 1,
        explanation: r`Convert: 0.50 μC = 5.0 × 10⁻⁷ C, 1.0 nC = 1.0 × 10⁻⁹ C and 3.0 cm = 0.030 m. F = (9.0 × 10⁹)(5.0 × 10⁻¹⁶)/(9.0 × 10⁻⁴) = 5.0 × 10⁻³ N, toward the comb because the charges are unlike. "Away" treats them as repelling, 1.5 × 10⁻⁴ N forgets to square the distance, and 5.0 × 10⁻⁷ N leaves the distance as 3.0.`,
      },
    ],
  },
  [r`The distance between two charges changes by a factor of $n$. How does the force change?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Two charged beads repel with 0.20 N. They are pushed together until the distance between them is one fifth of what it was. What is the force now?`,
        options: [r`1.0 N`, r`5.0 N`, r`0.040 N`, r`0.0080 N`],
        correctAnswer: 1,
        explanation: r`Dividing the distance by 5 multiplies the force by 5² = 25: 0.20 N × 25 = 5.0 N. 1.0 N multiplies by 5 only, and 0.040 N and 0.0080 N divide by 5 or 25, as if moving closer weakened the force.`,
      },
      {
        question: r`Two charged spheres 20 cm apart exert 9.0 N on each other. They are moved to 30 cm apart. What is the force now?`,
        options: [r`6.0 N`, r`20 N`, r`2.7 N`, r`4.0 N`],
        correctAnswer: 3,
        explanation: r`The distance grows by 30/20 = 1.5, so the force is divided by 1.5² = 2.25: 9.0 N ÷ 2.25 = 4.0 N. 6.0 N divides by 1.5 only, 20 N multiplies by 2.25, and 2.7 N divides by 1.5³ ≈ 3.4.`,
      },
      {
        question: r`A technician slides two charged beads from 2.0 cm apart out to 6.0 cm, and then further out to 12 cm. At 2.0 cm the beads attracted with 72 N. How strong is the attraction at the final spacing?`,
        options: [r`2.0 N`, r`12 N`, r`8.0 N`, r`18 N`],
        correctAnswer: 0,
        explanation: r`Overall the distance grows by 12/2.0 = 6, so the force falls by 6² = 36: 72 N ÷ 36 = 2.0 N. 12 N divides by 6 without squaring, 8.0 N stops after the first move (÷9), and 18 N applies only the second move (÷4).`,
      },
      {
        question: r`An electron is attracted to a proton with 8.0 × 10⁻⁸ N. In a larger orbit it is four times as far from the proton. What is the attraction there?`,
        options: [r`2.0 × 10⁻⁸ N`, r`1.3 × 10⁻⁶ N`, r`5.0 × 10⁻⁹ N`, r`1.3 × 10⁻⁹ N`],
        correctAnswer: 2,
        explanation: r`Four times the distance divides the force by 4² = 16: 8.0 × 10⁻⁸ N ÷ 16 = 5.0 × 10⁻⁹ N. 2.0 × 10⁻⁸ N divides by 4 only, 1.3 × 10⁻⁶ N multiplies by 16, and 1.3 × 10⁻⁹ N divides by 4³ = 64.`,
      },
      {
        question: r`In a vacuum chamber, a repulsion of 3.0 N acts between two small charged particles held 1.0 mm from each other. One particle is carried to a spot 1.0 m from the other. How large is the repulsion now?`,
        options: [r`3.0 × 10⁻³ N`, r`3.0 × 10⁻⁶ N`, r`3.0 × 10⁻⁹ N`, r`3.0 × 10⁶ N`],
        correctAnswer: 1,
        explanation: r`1.0 m is 1,000 times 1.0 mm, so the force falls by 1,000² = 10⁶: 3.0 N ÷ 10⁶ = 3.0 × 10⁻⁶ N. 3.0 × 10⁻³ N divides by 1,000 only, 3.0 × 10⁻⁹ N divides by 1,000³, and 3.0 × 10⁶ N multiplies when the force should fall.`,
      },
      {
        question: r`Two charged beads 15 cm apart attract with 0.40 N. They are moved closer, to 10 cm apart. What is the force now?`,
        options: [r`0.60 N`, r`0.18 N`, r`0.27 N`, r`0.90 N`],
        correctAnswer: 3,
        explanation: r`The distance is multiplied by 10/15 = 2/3, so the force is divided by (2/3)², which means multiplied by 9/4: 0.40 N × 2.25 = 0.90 N. 0.60 N uses 3/2 without squaring, 0.18 N multiplies by 4/9 instead of 9/4, and 0.27 N multiplies by 2/3.`,
      },
    ],
  },
  [r`Two equal charges $q$ a distance $r$ apart exert a force $F$ on each other. How do you find $q$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A pair of matching metal balls, charged identically, push apart with 8.1 N while their centers sit 0.10 m from each other. Find the charge on one ball. (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`3.0 × 10⁻⁶ C`, r`9.0 × 10⁻¹² C`, r`9.5 × 10⁻⁶ C`, r`1.5 × 10⁻⁶ C`],
        correctAnswer: 0,
        explanation: r`q² = F r²/k = (8.1)(0.010)/(9.0 × 10⁹) = 9.0 × 10⁻¹², so q = 3.0 × 10⁻⁶ C. 9.0 × 10⁻¹² C stops at q², 9.5 × 10⁻⁶ C uses r instead of r², and 1.5 × 10⁻⁶ C halves the answer as if the charge were split between the two balls.`,
      },
      {
        question: r`Two charged aerosol droplets with equal charges repel with 3.6 × 10⁻⁴ N when they are 3.0 cm apart. What is the charge on each droplet? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`6.0 × 10⁻⁷ C`, r`3.6 × 10⁻¹⁷ C`, r`6.0 × 10⁻⁹ C`, r`3.0 × 10⁻⁹ C`],
        correctAnswer: 2,
        explanation: r`Convert 3.0 cm to 0.030 m. q² = (3.6 × 10⁻⁴)(9.0 × 10⁻⁴)/(9.0 × 10⁹) = 3.6 × 10⁻¹⁷, so q = 6.0 × 10⁻⁹ C. 6.0 × 10⁻⁷ C leaves the distance as 3.0, 3.6 × 10⁻¹⁷ C stops at q², and 3.0 × 10⁻⁹ C halves the root.`,
      },
      {
        question: r`Two metal-coated ping-pong balls are given equal charges. Hung so that their centers are 0.30 m apart, they repel with 1.6 N. How much charge does each carry, in microcoulombs? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`16 μC`, r`7.3 μC`, r`2.0 μC`, r`4.0 μC`],
        correctAnswer: 3,
        explanation: r`q² = F r²/k = (1.6)(0.090)/(9.0 × 10⁹) = 1.6 × 10⁻¹¹ = 16 × 10⁻¹² C², so q = 4.0 × 10⁻⁶ C = 4.0 μC. 16 μC reads q² as if it were q, 7.3 μC uses r instead of r², and 2.0 μC halves the root.`,
      },
      {
        question: r`Two equal charges a fixed distance apart are replaced by a new pair of equal charges, and the force between them becomes 9 times larger. How does each new charge compare with each old one?`,
        options: [r`It is 9 times as large`, r`It is 3 times as large`, r`It is 81 times as large`, r`It is 4.5 times as large`],
        correctAnswer: 1,
        explanation: r`With equal charges, F ∝ q², so q ∝ √F: a force 9 times larger needs charges √9 = 3 times larger. "9 times" forgets the square root, "81 times" squares instead of taking the root, and "4.5 times" splits the factor of 9 between the two charges by halving instead of taking a root.`,
      },
      {
        question: r`On a demonstration bench, a pair of identically charged globes pushes apart with 2.5 N when 0.60 m separates their centers. How much charge is on each globe? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`1.0 × 10⁻⁵ C`, r`1.0 × 10⁻¹⁰ C`, r`1.3 × 10⁻⁵ C`, r`5.0 × 10⁻⁶ C`],
        correctAnswer: 0,
        explanation: r`q² = F r²/k = (2.5)(0.36)/(9.0 × 10⁹) = 0.90/(9.0 × 10⁹) = 1.0 × 10⁻¹⁰, so q = 1.0 × 10⁻⁵ C. 1.0 × 10⁻¹⁰ C stops at q², 1.3 × 10⁻⁵ C uses r instead of r², and 5.0 × 10⁻⁶ C halves the root.`,
      },
      {
        question: r`Two tiny beads carry equal charges and repel with 9.0 × 10⁻³ N when they are 4.0 mm apart. What is the charge on each bead? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`4.0 × 10⁻⁸ C`, r`4.0 × 10⁻⁶ C`, r`4.0 × 10⁻⁹ C`, r`1.6 × 10⁻¹⁷ C`],
        correctAnswer: 2,
        explanation: r`Convert: 4.0 mm = 4.0 × 10⁻³ m, so r² = 1.6 × 10⁻⁵ m². q² = (9.0 × 10⁻³)(1.6 × 10⁻⁵)/(9.0 × 10⁹) = 1.6 × 10⁻¹⁷, so q = 4.0 × 10⁻⁹ C. 4.0 × 10⁻⁸ C treats millimeters as centimeters, 4.0 × 10⁻⁶ C leaves the distance as 4.0, and 1.6 × 10⁻¹⁷ C stops at q².`,
      },
    ],
  },
  [r`How do you find the separation at which two charges exert a given force?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A pair of charged beads 5.0 cm apart feel a force of 4.0 N. How far apart must they be moved for the force to drop to 0.25 N?`,
        options: [r`20 cm`, r`80 cm`, r`1.3 cm`, r`10 cm`],
        correctAnswer: 0,
        explanation: r`The force must fall by 4.0/0.25 = 16, and r grows by the square root of that factor: √16 = 4, so r = 4 × 5.0 cm = 20 cm. 80 cm multiplies by 16 without the root, 1.3 cm divides by 4 instead of multiplying, and 10 cm doubles the distance, which only quarters the force.`,
      },
      {
        question: r`Two charged spheres on a lab bench carry 5.0 μC each. How far apart must their centers be for the force between them to be 0.90 N? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`0.25 m`, r`2.0 m`, r`0.50 m`, r`1.0 m`],
        correctAnswer: 2,
        explanation: r`r² = k q₁q₂/F = (9.0 × 10⁹)(25 × 10⁻¹²)/0.90 = 0.225/0.90 = 0.25 m², so r = 0.50 m. 0.25 m stops at r², 2.0 m flips the fraction, and 1.0 m adds the charges to 10 μC and squares that instead of multiplying them.`,
      },
      {
        question: r`A +1.0 μC charge and a −4.0 μC charge attract each other with 3.6 N. How far apart are they, in centimeters? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`1.0 cm`, r`10 cm`, r`0.10 cm`, r`1.0 × 10³ cm`],
        correctAnswer: 1,
        explanation: r`r² = k|q₁q₂|/F = (9.0 × 10⁹)(4.0 × 10⁻¹²)/3.6 = 0.036/3.6 = 0.010 m², so r = 0.10 m = 10 cm. 1.0 cm treats r² = 0.010 as if it were r in meters, 0.10 cm keeps the number 0.10 but changes the unit, and 1.0 × 10³ cm flips the fraction to get 10 m.`,
      },
      {
        question: r`Two charged beads are 10 cm apart. To what separation must they be moved so that the force between them is cut to half its value? (√2 ≈ 1.4)`,
        options: [r`20 cm`, r`7.1 cm`, r`5.0 cm`, r`14 cm`],
        correctAnswer: 3,
        explanation: r`Halving the force means r² must double, so r grows by √2: 10 cm × 1.4 ≈ 14 cm. 20 cm doubles r, which would cut the force to a quarter, 7.1 cm divides by √2 and would double the force, and 5.0 cm halves the distance and would make the force four times larger.`,
      },
      {
        question: r`Two charged droplets carry 1.0 nC and 4.0 nC and repel with 3.6 × 10⁻⁴ N. How far apart are they? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`1.0 × 10⁻² cm`, r`10 cm`, r`1.0 cm`, r`0.10 cm`],
        correctAnswer: 2,
        explanation: r`r² = k q₁q₂/F = (9.0 × 10⁹)(4.0 × 10⁻¹⁸)/(3.6 × 10⁻⁴) = 1.0 × 10⁻⁴ m², so r = 1.0 × 10⁻² m = 1.0 cm. 1.0 × 10⁻² cm converts r² as if it were r, and 10 cm and 0.10 cm turn 0.010 m into centimeters with a factor of 1,000 or 10 instead of 100.`,
      },
      {
        question: r`Two ions are 1.0 nm apart. As they move closer, the attraction between them rises from 0.40 nN to 10 nN. How far apart are they now?`,
        options: [r`0.040 nm`, r`0.20 nm`, r`5.0 nm`, r`25 nm`],
        correctAnswer: 1,
        explanation: r`The force rose by 10/0.40 = 25, so the distance fell by √25 = 5: 1.0 nm ÷ 5 = 0.20 nm. 0.040 nm divides by 25 without the root, and 5.0 nm and 25 nm make the distance grow, when a stronger force means the ions came closer.`,
      },
    ],
  },
  [r`What are the common traps in Coulomb's-law calculations?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Asked for the force on a +4.0 μC charge 0.20 m from a −1.0 μC charge, a student writes "0.90 N" and stops. Which trap has the student fallen into? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [
          r`Leaving the microcoulombs unconverted`,
          r`Stating a size with no direction given`,
          r`Forgetting to square the 0.20 m distance`,
          r`Scaling by r instead of by r squared`,
        ],
        correctAnswer: 1,
        explanation: r`The size is right: (9.0 × 10⁹)(4.0 × 10⁻¹²)/(0.20)² = 0.90 N. What is missing is the direction: the charges are unlike, so the force on the +4.0 μC charge points toward the −1.0 μC charge. Unconverted microcoulombs or an unsquared distance would have given a different number.`,
      },
      {
        question: r`A student says that tripling the distance between two charges turns a 9.0 N force into 3.0 N. What is the correct new force, and why?`,
        options: [
          r`3.0 N, as the force falls by a factor of 3`,
          r`27 N, as the force grows with distance`,
          r`0.33 N, as the force falls by 3³ = 27`,
          r`1.0 N, as the force falls by 3² = 9`,
        ],
        correctAnswer: 3,
        explanation: r`Coulomb's law has r² in the denominator, so tripling r divides the force by 3² = 9: 9.0 N ÷ 9 = 1.0 N. The student's 3.0 N scales by the distance factor instead of its square, 0.33 N uses a cube, and 27 N treats the force as growing with distance.`,
      },
    ],
  },
}
