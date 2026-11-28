import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `mcat-es1`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`In adding electric forces, what do $F_x$, $F_y$, $F_{\text{net}}$ and $\theta$ stand for, and what are their SI units?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A charged bead feels forces in two dimensions, and a student reports the SIZE of the net force as $F_{\text{net}} = \sqrt{F_x^2 + F_y^2} = -0.25$ N. What is wrong with it?`,
        options: [r`$F_{\text{net}}$ can be negative only for a negative bead`, r`$F_{\text{net}}$ is an angle, so it needs degrees`, r`$F_{\text{net}}$ is a size, so it can never be negative`, r`$F_{\text{net}}$ is in N/C, so it can't be in newtons`],
        correctAnswer: 2,
        explanation: r`$F_{\text{net}}$ is the size of the net force, $\sqrt{F_x^2 + F_y^2}$, so it is never negative; the direction is carried by the signs of $F_x$ and $F_y$ or by $\theta$. Force is measured in newtons, not N/C, and the angle is $\theta$, not $F_{\text{net}}$. The sign of the bead's charge cannot make a size negative.`,
      },
      {
        question: r`A solution for the net force on a charge lists four values without labels: 0.93 rad, −0.24 N, 0.32 N and 0.40 N. Which values are $\theta$ and $F_{\text{net}}$?`,
        options: [r`$\theta$ is 0.40 N and $F_{\text{net}}$ is 0.93 rad`, r`$\theta$ is 0.93 rad and $F_{\text{net}}$ is 0.40 N`, r`$\theta$ is 0.93 rad and $F_{\text{net}}$ is −0.24 N`, r`$\theta$ is 0.93 rad and $F_{\text{net}}$ is 0.32 N`],
        correctAnswer: 1,
        explanation: r`An angle is the only value that can be in radians, so $\theta$ is 0.93 rad, and $F_{\text{net}}$ is the size of the summed components: $\sqrt{0.24^2 + 0.32^2} = 0.40$ N. −0.24 N is a component (a size is never negative), 0.32 N is the other component, and a force cannot be measured in radians.`,
      },
    ],
  },
  [r`What is the superposition principle for electric forces?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Two charges together exert a net force of 0.50 N due east on a charge P. A third charge is then fixed nearby, and on its own it would push P with 0.50 N due west. What is the net force on P now?`,
        options: [r`0.50 N due west, from the new charge`, r`Zero: the new force cancels the old net`, r`1.0 N due east, the two sizes added`, r`0.50 N due east, the same as before`],
        correctAnswer: 1,
        explanation: r`By superposition the first two forces on P are unchanged by the third charge, so the net is their old vector sum, 0.50 N east, plus the new 0.50 N west, which is zero. Adding the sizes to get 1.0 N ignores direction. Keeping 0.50 N east leaves out the new force, and 0.50 N west leaves out the first two.`,
      },
      {
        question: r`Which statement about the net electric force on one charge in a group of charges is FALSE?`,
        options: [r`Its size is the sum of the sizes of the separate forces`, r`It is the vector sum of the forces from the other charges`, r`Each force in the sum uses that pair's own separation`, r`Each force is the same as if the other charges were absent`],
        correctAnswer: 0,
        explanation: r`Sizes add directly only when every force points the same way; in general the forces add as vectors, so the statement about summing sizes is false. The other three are the superposition principle itself: a vector sum of pair forces, each found with its own separation and unaffected by the other charges.`,
      },
    ],
  },
  [r`A third charge is brought near two charges. Does it change the force between them?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Ions X and Y, fixed in a gel, attract each other with a force of 4.0 pN. A third ion Z is then fixed near them, and the net force on Y becomes 1.0 pN. What force does X exert on Y now?`,
        options: [r`3.0 pN, the old force minus the new`, r`1.0 pN, the new net force on ion Y`, r`5.0 pN, the old force plus the new`, r`4.0 pN, the same as before Z arrived`],
        correctAnswer: 3,
        explanation: r`X's force on Y depends only on X, Y and their separation, none of which changed, so it is still 4.0 pN. The net force fell to 1.0 pN because Z adds its own force on Y, which partly opposes X's. Taking 1.0 pN, 3.0 pN or 5.0 pN as X's force mixes up one pair force with the net force.`,
      },
      {
        question: r`Charges A and B sit 0.20 m apart, and a third charge C sits nearby. Which one change would alter the force that A exerts on B?`,
        options: [r`Moving A farther away from B`, r`Moving C to a spot between A and B`, r`Doubling the size of charge C`, r`Changing the sign of charge C`],
        correctAnswer: 0,
        explanation: r`The force A exerts on B depends only on the charges of A and B and on their separation, so moving A farther away weakens it. Anything done to C, such as moving it between them, doubling it or changing its sign, changes only C's own forces and so the net forces, not the A-on-B pair force.`,
      },
    ],
  },
  [r`What are the four steps for finding the net electric force on a charge?`]: {
    kind: 'calc',
    more: [
      {
        question: r`In a tabletop electrostatics model, a +3.0 μC charge is glued at the origin of a grid, a +6.0 μC charge at (0.30 m, 0) and a −8.0 μC charge at (0, 0.30 m). How large is the combined electric force on the charge at the origin? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`9.0 N`, r`4.2 N`, r`0.60 N`, r`3.0 N`],
        correctAnswer: 3,
        explanation: r`The +6.0 μC charge repels with (9.0 × 10⁹)(6.0 × 10⁻⁶)(3.0 × 10⁻⁶)/0.30² = 1.8 N along −x, and the −8.0 μC charge attracts with 2.4 N along +y. The forces are perpendicular, so the net is √(1.8² + 2.4²) = 3.0 N. Adding the sizes gives 4.2 N, subtracting them gives 0.60 N, and 9.0 N is 1.8² + 2.4² without the square root.`,
      },
      {
        question: r`Three charged beads are threaded on a straight wire along the x-axis: −2.0 μC at x = 0.10 m, +1.0 μC at x = 0.40 m and +3.0 μC at x = 0.70 m. What is the net electric force on the middle bead? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`0.10 N in the −x direction`, r`0.50 N in the −x direction`, r`0.10 N in the +x direction`, r`0.50 N in the +x direction`],
        correctAnswer: 1,
        explanation: r`Both pairs are 0.30 m apart. The −2.0 μC charge attracts with 0.20 N toward −x, and the +3.0 μC charge on the right repels with 0.30 N, which also points toward −x, so the net is 0.50 N toward −x. Signing the forces by the charges' signs gives 0.10 N toward +x, flipping only the attraction gives 0.10 N toward −x, and 0.50 N toward +x reverses both.`,
      },
      {
        question: r`Three charged specks sit on a line: −1.0 nC at x = 0, +3.0 nC at x = 3.0 cm and +1.0 nC at x = −3.0 cm. What is the net electric force on the −1.0 nC speck? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`4.0 × 10⁻⁵ N toward +x`, r`2.0 × 10⁻⁵ N toward −x`, r`2.0 × 10⁻⁵ N toward +x`, r`2.0 × 10⁻⁹ N toward +x`],
        correctAnswer: 2,
        explanation: r`With r = 0.030 m, the +3.0 nC speck pulls with (9.0 × 10⁹)(3.0 × 10⁻⁹)(1.0 × 10⁻⁹)/(0.030)² = 3.0 × 10⁻⁵ N toward +x and the +1.0 nC speck pulls with 1.0 × 10⁻⁵ N toward −x, so the net is 2.0 × 10⁻⁵ N toward +x. Adding the sizes gives 4.0 × 10⁻⁵ N, leaving the distance as 3.0 m instead of 0.030 m gives 2.0 × 10⁻⁹ N, and the −x answer has both pulls pointing the wrong way.`,
      },
      {
        question: r`A small +1.0 μC test sphere is held at the origin of a lab grid, with a −4.0 μC sphere at (0.20 m, 0) and a +12 μC sphere at (0, 0.30 m). Adding the two pair forces as vectors, what are the size and direction of the resulting force on the test sphere? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`1.5 N, 53° below the +x axis`, r`1.5 N, 37° below the +x axis`, r`2.1 N, 53° below the +x axis`, r`1.5 N, 53° above the +x axis`],
        correctAnswer: 0,
        explanation: r`The −4.0 μC charge attracts with (9.0 × 10⁹)(4.0 × 10⁻⁶)(1.0 × 10⁻⁶)/0.20² = 0.90 N along +x, and the +12 μC charge repels with 1.2 N along −y. The net is √(0.90² + 1.2²) = 1.5 N at tan⁻¹(1.2/0.90) = 53° below the +x axis. 2.1 N adds the sizes, "above" treats the repulsion as a pull, and 37° inverts the tangent ratio.`,
      },
      {
        question: r`A +2.0 μC charge at x = 0.30 m sits between a +5.0 μC charge at x = 0 and an unknown charge Q at x = 0.60 m. The net electric force on the +2.0 μC charge is 0.40 N in the +x direction. What is Q? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`+7.0 μC`, r`+3.0 μC`, r`−3.0 μC`, r`+12 μC`],
        correctAnswer: 1,
        explanation: r`The +5.0 μC charge, 0.30 m away, repels with 1.0 N toward +x, so Q must supply 0.40 − 1.0 = −0.60 N, a push toward −x. A push away from Q means Q repels, so it is positive, and 0.60 = (9.0 × 10⁹)(2.0 × 10⁻⁶)Q/0.30² gives Q = +3.0 μC. −3.0 μC gets the direction backward, +7.0 μC adds 0.40 N and 1.0 N instead of subtracting, and +12 μC uses the coordinate 0.60 m as the distance.`,
      },
      {
        question: r`Three charged spheres are mounted on insulating posts: a +1.0 μC sphere at (0.30 m, 0), a +4.0 μC sphere at the origin and a −3.0 μC sphere at (0.30 m, 0.30 m). How large is the combined force on the +1.0 μC sphere? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`0.43 N`, r`0.70 N`, r`0.50 N`, r`0.10 N`],
        correctAnswer: 2,
        explanation: r`The +4.0 μC charge is 0.30 m away and repels with 0.40 N along +x; the −3.0 μC charge is straight above, also 0.30 m away, and attracts with 0.30 N along +y. The net is √(0.40² + 0.30²) = 0.50 N. 0.70 N and 0.10 N add or subtract the sizes, and 0.43 N uses 0.42 m, the −3.0 μC charge's distance from the origin, instead of its distance from the +1.0 μC charge.`,
      },
    ],
  },
  [r`Charges sit at $x = 0.10$ m and $x = 0.40$ m. What distance goes into Coulomb's law for that pair?`]: {
    kind: 'calc',
    more: [
      {
        question: r`On a lab grid marked in meters, a +2.0 μC charge is glued at the point (0.20 m, 0.10 m) and a +5.0 μC charge at the point (0.50 m, 0.50 m). How strong is the repulsion between them? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`0.56 N`, r`0.18 N`, r`1.0 N`, r`0.36 N`],
        correctAnswer: 3,
        explanation: r`The separation has components 0.30 m and 0.40 m, so r = √(0.30² + 0.40²) = 0.50 m and F = (9.0 × 10⁹)(2.0 × 10⁻⁶)(5.0 × 10⁻⁶)/0.50² = 0.36 N. 1.0 N and 0.56 N use only the x- or the y-difference as the distance, and 0.18 N divides by 0.50 m without squaring it.`,
      },
      {
        question: r`Two small beads, each carrying +2.0 μC, are held at x = −0.25 m and x = 0.35 m. What is the size of the force between them? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`3.6 N`, r`0.10 N`, r`0.29 N`, r`0.58 N`],
        correctAnswer: 1,
        explanation: r`The separation is 0.35 − (−0.25) = 0.60 m, so F = (9.0 × 10⁹)(2.0 × 10⁻⁶)²/0.60² = 0.10 N. 3.6 N treats the gap as 0.35 − 0.25 = 0.10 m, and 0.29 N and 0.58 N use one bead's coordinate, 0.35 m or 0.25 m, as the distance.`,
      },
      {
        question: r`A +3.0 nC speck of toner sits at the 1.0 cm mark of a ruler and a −6.0 nC speck at the 4.0 cm mark. How strong is the electric attraction between the two specks? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`1.8 × 10⁻⁴ N`, r`1.6 × 10⁻³ N`, r`1.8 × 10⁻⁸ N`, r`1.0 × 10⁻⁴ N`],
        correctAnswer: 0,
        explanation: r`The separation is 4.0 − 1.0 = 3.0 cm = 0.030 m, so F = (9.0 × 10⁹)(3.0 × 10⁻⁹)(6.0 × 10⁻⁹)/(0.030)² = 1.8 × 10⁻⁴ N. 1.0 × 10⁻⁴ N and 1.6 × 10⁻³ N use a mark, 4.0 cm or 1.0 cm, as the distance, and 1.8 × 10⁻⁸ N leaves the 3.0 cm unconverted, as if it were 3.0 m.`,
      },
      {
        question: r`A +2.0 μC charge is fixed at x = 0.10 m. A +5.0 μC charge is to be placed farther along the +x axis so that the force between them is 1.0 N. At what coordinate should it go? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`x = 0.19 m`, r`x = 0.20 m`, r`x = 0.40 m`, r`x = 0.30 m`],
        correctAnswer: 2,
        explanation: r`1.0 = (9.0 × 10⁹)(2.0 × 10⁻⁶)(5.0 × 10⁻⁶)/r² gives r² = 0.090 m² and r = 0.30 m, a separation, so the charge goes at 0.10 + 0.30 = 0.40 m. x = 0.30 m treats the separation as a coordinate, x = 0.20 m subtracts 0.10 m instead of adding it, and x = 0.19 m adds r² instead of r.`,
      },
      {
        question: r`Two charges sit on a straight track, one at x = 0.10 m and one at x = 0.30 m. The second charge is then slid to x = 0.50 m. What happens to the force between them?`,
        options: [r`It falls to one quarter of its value`, r`It falls to one half of its value`, r`It falls to 0.60 of its old value`, r`It falls to 0.36 of its old value`],
        correctAnswer: 0,
        explanation: r`The separation goes from 0.30 − 0.10 = 0.20 m to 0.50 − 0.10 = 0.40 m, so it doubles and the force falls to (1/2)² = 1/4 of its value. 0.36 is (0.30/0.50)², a ratio of coordinates instead of separations, one half forgets to square, and 0.60 is the coordinate ratio without the square.`,
      },
      {
        question: r`A +1.0 μC bead is glued at x = −0.20 m on an insulating rod, and an unknown charge Q is glued at x = 0.40 m. The two push each other apart with a force of 0.050 N. What is Q? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`−2.0 μC`, r`+0.22 μC`, r`+2.0 μC`, r`+0.89 μC`],
        correctAnswer: 2,
        explanation: r`The separation is 0.40 − (−0.20) = 0.60 m, so Q = (0.050)(0.60)²/((9.0 × 10⁹)(1.0 × 10⁻⁶)) = 2.0 × 10⁻⁶ C, and repulsion makes it +2.0 μC. −2.0 μC would attract, +0.89 μC uses the coordinate 0.40 m as the distance, and +0.22 μC uses 0.40 − 0.20 = 0.20 m.`,
      },
    ],
  },
  [r`How do you add electric forces that all act along one line?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A −1.0 μC bead sits at y = 0 in a vertical plastic tube. A +2.0 μC bead is held at y = +0.30 m above it and a −5.0 μC bead at y = −0.30 m below it. Taking up as +y, what is the resulting electric force on the −1.0 μC bead? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`0.70 N downward, along −y`, r`0.30 N downward, along −y`, r`0.30 N upward, along +y`, r`0.70 N upward, along +y`],
        correctAnswer: 3,
        explanation: r`The +2.0 μC charge above attracts with (9.0 × 10⁹)(2.0 × 10⁻⁶)(1.0 × 10⁻⁶)/0.30² = 0.20 N upward, and the −5.0 μC charge below repels with 0.50 N, which also points upward, so the net is 0.70 N along +y. Signing by the charges gives +0.20 − 0.50 = −0.30 N, 0.30 N upward reverses only the attraction, and 0.70 N downward reverses both forces.`,
      },
      {
        question: r`A charged bead on a straight wire is pulled toward −x with 0.80 N by one neighboring bead. The combined electric force on it is 0.20 N toward +x. What force does the second neighboring bead exert?`,
        options: [r`0.60 N toward +x`, r`1.0 N toward +x`, r`0.60 N toward −x`, r`1.0 N toward −x`],
        correctAnswer: 1,
        explanation: r`With +x positive, −0.80 N + F = +0.20 N, so F = +1.0 N, which is 1.0 N toward +x. Both 0.60 N answers subtract the sizes as if the signs did not matter, and 1.0 N toward −x has the right size but the wrong direction: it would make the net 1.8 N toward −x.`,
      },
      {
        question: r`A positive dust grain on a line feels three forces: 0.45 N toward +x from a negative charge, 0.15 N toward −x from a positive charge and 0.30 N toward −x from another negative charge. What is the net force on it?`,
        options: [r`0.60 N toward −x`, r`0.30 N toward +x`, r`Zero net force`, r`0.90 N toward +x`],
        correctAnswer: 2,
        explanation: r`Signs follow directions: +0.45 − 0.15 − 0.30 = 0, so the forces cancel. Signing each force by the charge that exerts it gives −0.45 + 0.15 − 0.30 = −0.60 N, adding the sizes gives 0.90 N, and 0.30 N toward +x treats the 0.15 N force as pointing toward +x.`,
      },
      {
        question: r`Three charged beads are strung on a straight wire: +3.0 μC at x = −0.20 m, −2.0 μC at x = 0.10 m and −1.0 μC at x = 0.40 m. With +x as positive, what is the combined electric force on the −2.0 μC bead? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`0.80 N toward +x`, r`0.80 N toward −x`, r`0.40 N toward −x`, r`0.40 N toward +x`],
        correctAnswer: 1,
        explanation: r`Both pairs are 0.30 m apart. The +3.0 μC charge attracts with 0.60 N toward −x, and the −1.0 μC charge on the right repels with 0.20 N, also toward −x, so the net is 0.80 N toward −x. Signing by the charges gives +0.60 − 0.20 = +0.40 N, flipping only the attraction gives 0.40 N toward −x, and 0.80 N toward +x reverses both.`,
      },
      {
        question: r`A charge on the x-axis feels 0.60 N toward +x from neighbor A and 0.20 N toward −x from neighbor B. B is then replaced by a charge of the same size but the opposite sign, at the same spot. What is the net force now?`,
        options: [r`0.80 N toward +x`, r`0.60 N toward +x`, r`0.40 N toward +x`, r`0.40 N toward −x`],
        correctAnswer: 0,
        explanation: r`Flipping B's sign turns its attraction into a repulsion or the reverse, so its 0.20 N now points toward +x and the net is +0.60 + 0.20 = +0.80 N. 0.40 N toward +x is the old net, 0.40 N toward −x flips A's force as well, and 0.60 N toward +x drops B's force altogether.`,
      },
      {
        question: r`Taking east as positive, a charged particle in a solution feels four electric forces: 3.0 pN east from a negative ion, 5.0 pN west from a negative ion, 1.5 pN east from a positive ion and 2.5 pN west from a positive ion. What is the net force?`,
        options: [r`3.0 pN toward the east`, r`12 pN toward the west`, r`3.0 pN toward the west`, r`4.0 pN toward the west`],
        correctAnswer: 2,
        explanation: r`Signs follow directions: +3.0 − 5.0 + 1.5 − 2.5 = −3.0 pN, so the net is 3.0 pN west. Signing each force by its ion instead gives −3.0 − 5.0 + 1.5 + 2.5 = −4.0 pN, adding the sizes gives 12 pN, and 3.0 pN east drops the minus sign of the result.`,
      },
    ],
  },
  [r`How do you add electric forces in two dimensions?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Three electric forces act on a charged pith ball: 1.2 N along +x, 0.40 N along +y and 0.50 N along +y. How large is the resultant force on the ball?`,
        options: [r`2.1 N`, r`1.5 N`, r`1.4 N`, r`0.30 N`],
        correctAnswer: 1,
        explanation: r`Add the components first: $F_x$ = 1.2 N and $F_y$ = 0.40 + 0.50 = 0.90 N, so F = √(1.2² + 0.90²) = 1.5 N. 2.1 N adds all the sizes, 1.4 N squares each of the three forces separately instead of the summed $F_y$, and 0.30 N subtracts the components.`,
      },
      {
        question: r`The net electric force on an ion is 1.3 pN, and its x-component is 0.50 pN. What is the size of its y-component?`,
        options: [r`1.4 pN`, r`0.80 pN`, r`1.8 pN`, r`1.2 pN`],
        correctAnswer: 3,
        explanation: r`From $F^2 = F_x^2 + F_y^2$, $F_y$ = √(1.3² − 0.50²) = √(1.69 − 0.25) = √1.44 = 1.2 pN. 0.80 pN subtracts the sizes, 1.8 pN adds them, and 1.4 pN adds the squares instead of subtracting them.`,
      },
      {
        question: r`A charged grain on a flat plate has summed force components $F_x$ = −0.30 N and $F_y$ = +0.30 N. What is the net force on it?`,
        options: [r`0.60 N, 45° above the −x axis`, r`0.42 N, 45° below the −x axis`, r`0.42 N, 45° above the −x axis`, r`0.42 N, 45° above the +x axis`],
        correctAnswer: 2,
        explanation: r`F = √(0.30² + 0.30²) = √0.18 ≈ 0.42 N, and equal components give tan θ = 1, so θ = 45°. With $F_x$ negative and $F_y$ positive the force points up and to the left, 45° above the −x axis. 0.60 N adds the sizes, and the "+x" and "below" answers ignore the sign of one component.`,
      },
      {
        question: r`Three charged toner specks lie on a grid: a +1.0 nC speck at the origin, a +4.0 nC speck at (3.0 cm, 0) and a −3.0 nC speck at (0, 3.0 cm). How large is the resultant force on the speck at the origin? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`7.0 × 10⁻⁵ N`, r`5.0 × 10⁻⁵ N`, r`1.0 × 10⁻⁵ N`, r`5.0 × 10⁻⁹ N`],
        correctAnswer: 1,
        explanation: r`With r = 0.030 m for both, the +4.0 nC speck repels with 4.0 × 10⁻⁵ N along −x and the −3.0 nC speck attracts with 3.0 × 10⁻⁵ N along +y. The net is √(4.0² + 3.0²) × 10⁻⁵ = 5.0 × 10⁻⁵ N. 7.0 × 10⁻⁵ N and 1.0 × 10⁻⁵ N add or subtract the sizes, and 5.0 × 10⁻⁹ N leaves 3.0 cm unconverted.`,
      },
      {
        question: r`A charged pith ball is pushed 0.60 N along +x by one nearby sphere and 0.40 N along +y by another. The sphere responsible for the y-push then has its charge doubled. How large is the resultant force on the ball now?`,
        options: [r`0.20 N`, r`1.4 N`, r`1.0 N`, r`0.80 N`],
        correctAnswer: 2,
        explanation: r`Doubling that neighbor's charge doubles only its force, so $F_y$ becomes 0.80 N while $F_x$ stays 0.60 N, and F = √(0.60² + 0.80²) = 1.0 N. 1.4 N adds the two sizes (or doubles the whole old net of 0.72 N), 0.20 N subtracts them, and 0.80 N is the y-component alone.`,
      },
      {
        question: r`The summed components of the electric force on a charged droplet are $F_x$ = −0.80 N and $F_y$ = −0.60 N. What is the net force on it?`,
        options: [r`1.0 N, 37° below the −x axis`, r`1.4 N, 37° below the −x axis`, r`1.0 N, 37° above the +x axis`, r`1.0 N, 53° below the −x axis`],
        correctAnswer: 0,
        explanation: r`F = √(0.80² + 0.60²) = 1.0 N, and tan θ = 0.60/0.80 gives θ = 37°. Both components are negative, so the force points down and to the left, 37° below the −x axis. 53° inverts the ratio, 1.4 N adds the sizes, and 37° above the +x axis is the exact opposite direction.`,
      },
    ],
  },
  [r`Two forces of 12 N and 5.0 N act on one charge. What range of net force can they give?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A charge feels electric forces of 0.90 N and 0.40 N from two neighbors. The neighbors may sit in any direction from it, but each stays at its own distance, so the two force sizes do not change. Over all possible directions, what range of sizes can the net force have?`,
        options: [r`From 0 N up to 1.3 N`, r`From 0.40 N up to 0.90 N`, r`From 0.50 N up to 0.98 N`, r`From 0.50 N up to 1.3 N`],
        correctAnswer: 3,
        explanation: r`The net is smallest when the forces are opposite, 0.90 − 0.40 = 0.50 N, and largest when they point the same way, 0.90 + 0.40 = 1.3 N. Zero needs two equal forces, 0.98 N is only the right-angle case, not the maximum, and 0.40 N to 0.90 N just lists the two forces.`,
      },
      {
        question: r`Two electric forces of 15 N and 8.0 N act at right angles on one charged ball. What is the size of the net force?`,
        options: [r`7.0 N`, r`4.8 N`, r`17 N`, r`23 N`],
        correctAnswer: 2,
        explanation: r`At right angles, F = √(15² + 8.0²) = √(225 + 64) = √289 = 17 N, between the 7.0 N of opposite forces and the 23 N of forces in the same direction. 23 N and 7.0 N assume the forces are parallel, and 4.8 N is √(15 + 8.0), which skips squaring the forces.`,
      },
      {
        question: r`A charged ball is acted on by an electric force of 2.0 N from one sphere and 7.0 N from a second sphere, at an angle that is not stated. Which of these could be the size of the resultant?`,
        options: [r`3.0 N`, r`6.0 N`, r`4.0 N`, r`9.5 N`],
        correctAnswer: 1,
        explanation: r`Two forces give a net between their difference and their sum: 7.0 − 2.0 = 5.0 N and 7.0 + 2.0 = 9.0 N. Only 6.0 N lies in that range, at some angle between the forces. 4.0 N and 3.0 N are below the smallest possible net, and 9.5 N is above the largest.`,
      },
      {
        question: r`Two electric forces act on a bead. As the angle between them is varied, the net force ranges from 3.0 N to 13 N. What are the sizes of the two forces?`,
        options: [r`10 N and 3.0 N`, r`6.5 N and 6.5 N`, r`13 N and 3.0 N`, r`8.0 N and 5.0 N`],
        correctAnswer: 3,
        explanation: r`The largest net is the sum and the smallest is the difference, so $F_1 + F_2$ = 13 N and $F_1 − F_2$ = 3.0 N, which give 8.0 N and 5.0 N. 10 N and 3.0 N would range from 7.0 N to 13 N, 13 N and 3.0 N from 10 N to 16 N, and two equal 6.5 N forces from 0 N to 13 N.`,
      },
      {
        question: r`Two neighbors each push a charged sphere with a 3.0 N electric force, and the two forces are at right angles. What is the size of the net force on the sphere?`,
        options: [r`4.2 N`, r`1.7 N`, r`6.0 N`, r`3.0 N`],
        correctAnswer: 0,
        explanation: r`Perpendicular forces combine as F = √(3.0² + 3.0²) = 3.0√2 ≈ 4.2 N. 6.0 N is the sum for forces in the same direction, 3.0 N wrongly assumes two equal forces give a net equal to each one, and 1.7 N is √3.0, which skips squaring.`,
      },
      {
        question: r`A charged pollen grain feels an electric force of 30 mN from one neighbor and 0.050 N from another. What is the smallest net force the two could give?`,
        options: [r`80 mN`, r`58 mN`, r`20 mN`, r`30 mN`],
        correctAnswer: 2,
        explanation: r`First put both in one unit: 0.050 N = 50 mN. The smallest net comes from opposite forces, 50 − 30 = 20 mN. 80 mN is the largest net (same direction), 58 mN is the right-angle value √(30² + 50²), and 30 mN treats 0.050 N as 0.050 mN.`,
      },
    ],
  },
  [r`How does symmetry help in a net-force problem?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Equal positive charges are fixed at five of the six corners of a regular hexagon, and the sixth corner is empty. A positive charge is placed at the center. Which way does the net force on it point?`,
        options: [r`Along a side, toward the nearest charge`, r`Nowhere: by symmetry the net is zero`, r`Straight away from the empty corner`, r`Straight toward the empty corner`],
        correctAnswer: 3,
        explanation: r`With all six charges in place, symmetry makes the net force at the center zero. Removing one charge removes its push, which pointed away from that corner, so what is left points straight toward the empty corner. "Away" reverses this, zero would need the full hexagon, and nothing in the arrangement picks out a direction along a side.`,
      },
      {
        question: r`Two equal positive charges are mounted at (−a, 0) and (a, 0). At which of these spots would a positive test bead feel a resultant push with NO x-component?`,
        options: [r`At (2a, 0), on the x-axis right of both`, r`At (0, 2a), on the y-axis above the origin`, r`At (−a, 2a), above the left-hand charge`, r`At (a, a), directly above the right charge`],
        correctAnswer: 1,
        explanation: r`At (0, 2a) the two charges are equally far away and mirror each other, so their sideways components cancel and the net points straight up. At (a, a) the push from the right charge is straight up but the push from the left charge has an x-part, at (2a, 0) both forces lie along x, and (−a, 2a) has no mirror symmetry.`,
      },
    ],
  },
  [r`Where on the line through two LIKE charges does a third charge feel zero net force?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Two charged beads on a nylon thread, +2.0 μC and +8.0 μC, are held 0.30 m apart. A third bead can slide along the thread between them. How far from the +8.0 μC bead does it feel zero net force?`,
        options: [r`0.15 m`, r`0.10 m`, r`0.24 m`, r`0.20 m`],
        correctAnswer: 3,
        explanation: r`The distances are in the ratio √(8.0/2.0) = 2, with the larger charge farther away, so the 0.30 m splits into 0.10 m from the +2.0 μC bead and 0.20 m from the +8.0 μC bead. 0.10 m is the distance from the smaller bead, 0.24 m uses the ratio 4 without the square root, and 0.15 m is the midpoint.`,
      },
      {
        question: r`Two positively charged beads are glued on an insulating rod at x = 0 and x = 0.50 m. The bead at x = 0 carries +1.0 nC, and a test bead placed at x = 0.10 m is in balance, with the two electric forces on it canceling. What charge does the bead at x = 0.50 m carry?`,
        options: [r`+16 nC`, r`+0.063 nC`, r`+4.0 nC`, r`+25 nC`],
        correctAnswer: 0,
        explanation: r`At the balance point |q₁|/r₁² = |q₂|/r₂², with r₁ = 0.10 m and r₂ = 0.50 − 0.10 = 0.40 m, so q₂ = (1.0 nC)(0.40/0.10)² = 16 nC. +4.0 nC forgets to square the ratio, +0.063 nC inverts it, and +25 nC uses the coordinate 0.50 m as the distance.`,
      },
      {
        question: r`A +3.0 μC bead sits at x = 0 and a +12 μC bead at x = 9.0 cm on a taut thread. At what spot between them do the two electric forces on a test bead cancel?`,
        options: [r`x = 4.5 cm`, r`x = 3.0 cm`, r`x = 6.0 cm`, r`x = 1.8 cm`],
        correctAnswer: 1,
        explanation: r`The point is nearer the smaller charge, and √(12/3.0) = 2 makes it twice as far from the +12 μC charge, so the 9.0 cm splits into 3.0 cm and 6.0 cm and the point is at x = 3.0 cm. x = 6.0 cm is nearer the larger charge, x = 1.8 cm uses the ratio 4 instead of 2, and x = 4.5 cm is the midpoint.`,
      },
      {
        question: r`Two +5.0 nC charges sit 0.90 m apart, so a third charge feels zero net force at the midpoint. One of them is then replaced by a +20 nC charge. How far from the unchanged +5.0 nC charge is the new zero-force point?`,
        options: [r`0.18 m`, r`0.60 m`, r`0.30 m`, r`0.23 m`],
        correctAnswer: 2,
        explanation: r`With +5.0 nC and +20 nC the distances are in the ratio √(20/5.0) = 2, so the point is twice as far from the larger charge: 0.30 m from the +5.0 nC charge and 0.60 m from the +20 nC charge. 0.60 m is measured from the wrong charge, 0.18 m uses the ratio 4, and 0.23 m just halves the old 0.45 m.`,
      },
      {
        question: r`Two oil drops carrying +2e and +18e are held 4.0 μm apart. A third charged drop is placed on the line between them. How far from the +18e drop does it feel zero net force?`,
        options: [r`3.0 μm`, r`2.0 μm`, r`3.6 μm`, r`1.0 μm`],
        correctAnswer: 0,
        explanation: r`√(18/2) = 3, so the point is 3 times as far from the +18e drop as from the +2e drop, which splits the 4.0 μm into 1.0 μm and 3.0 μm. 1.0 μm is the distance to the smaller drop, 3.6 μm uses the charge ratio 9 without the square root, and 2.0 μm is the midpoint.`,
      },
      {
        question: r`Two negatively charged spheres are mounted on a track: −4.0 μC at x = −0.10 m and −1.0 μC at x = 0.80 m. At what spot between them would a small test sphere be in balance, with the two electric forces canceling?`,
        options: [r`x = 0.35 m`, r`x = 0.50 m`, r`x = 0.62 m`, r`x = 0.20 m`],
        correctAnswer: 1,
        explanation: r`The charges are alike, so the point is between them and nearer the smaller one, with distances in the ratio √(4.0/1.0) = 2. The 0.90 m gap splits into 0.60 m from the −4.0 μC charge and 0.30 m from the −1.0 μC charge, giving x = −0.10 + 0.60 = 0.50 m. x = 0.20 m is nearer the larger charge, x = 0.62 m uses the ratio 4, and x = 0.35 m is the midpoint.`,
      },
    ],
  },
  [r`Where on the line through two UNLIKE charges of different sizes does a third charge feel zero net force?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A student marks a zero-force point between a +3.0 μC charge and a −1.0 μC charge on a line, a little closer to the −1.0 μC charge. Why must the mark be wrong?`,
        options: [r`Between them the point must be nearer the +3.0 μC charge`, r`Zero-force points exist only when the charges are equal`, r`Between them both forces on a charge point the same way`, r`Between unlike charges forces cancel only at the midpoint`],
        correctAnswer: 2,
        explanation: r`A charge between +3.0 μC and −1.0 μC is pushed away from one and pulled toward the other, so both forces point the same way and can never cancel there. Moving the mark nearer the larger charge or to the midpoint does not help, and unequal charges do have a zero-force point, outside the pair beyond the −1.0 μC charge.`,
      },
      {
        question: r`A +2.0 nC charge and a −8.0 nC charge are fixed on a line, and a zero-force point lies outside the pair beyond the +2.0 nC charge. The +2.0 nC charge is replaced by a +0.50 nC charge in the same spot. How does the zero-force point move?`,
        options: [r`Beyond the −8.0 nC charge instead`, r`Farther from the smaller charge`, r`Into the gap between the charges`, r`Closer to the smaller charge`],
        correctAnswer: 3,
        explanation: r`The zero-force point is where the smaller charge's force, which grows quickly as you approach it, matches the larger charge's force. A weaker small charge must be even closer to balance, so the point moves toward it, still outside the pair. It cannot move into the gap, where the forces point the same way, or beyond the −8.0 nC charge, where the larger charge is nearer and always wins.`,
      },
    ],
  },
  [r`Why can a third charge feel zero net force nowhere near $+Q$ and $-Q$?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Equal and opposite charges +Q and −Q are mounted on a rod, and no spot along the rod is a balance point for a test charge. Which one change would create a balance point?`,
        options: [r`Swapping the positions of the two charges`, r`Doubling the size of both charges together`, r`Moving the two charges farther apart on the line`, r`Making one charge larger in size than the other`],
        correctAnswer: 3,
        explanation: r`With unequal unlike charges there is a zero-force point outside the pair, beyond the smaller charge, where its nearness makes up for its smaller size. Moving the charges apart, swapping them or doubling both still leaves two equal charges, so outside the pair the nearer one always wins and between them the forces point the same way.`,
      },
      {
        question: r`Charges +Q and −Q are fixed a distance d apart. A small positive charge placed at the midpoint feels a force of size F from +Q alone. What is the net force on it?`,
        options: [r`2F, pointing toward −Q`, r`F, pointing toward −Q`, r`Zero, as the distances are equal`, r`2F, pointing toward +Q`],
        correctAnswer: 0,
        explanation: r`At the midpoint +Q pushes the positive charge toward −Q and −Q pulls it toward −Q, each with size F, so the forces add to 2F toward −Q. Equal distances give equal sizes, not cancellation, because between unlike charges both forces point the same way. 2F toward +Q reverses the direction, and F counts only one of the forces.`,
      },
    ],
  },
  [r`What condition locates a zero-force point, and why does the third charge not matter?`]: {
    kind: 'calc',
    more: [
      {
        question: r`On a long insulating rod, a −1.0 μC bead is glued at x = 0 and a +9.0 μC bead at x = 0.40 m. At which coordinate along the rod do the two electric forces on a test bead cancel?`,
        options: [r`x = 0.10 m`, r`x = −0.20 m`, r`x = 0.60 m`, r`x = −0.05 m`],
        correctAnswer: 1,
        explanation: r`The point is outside the pair beyond the −1.0 μC charge, at r from it and r + 0.40 m from the +9.0 μC charge. 1.0/r² = 9.0/(r + 0.40)² gives r + 0.40 = 3r, so r = 0.20 m and x = −0.20 m. x = 0.10 m lies between unlike charges, x = −0.05 m uses 9 without the square root, and x = 0.60 m is beyond the larger charge.`,
      },
      {
        question: r`A +4.0 nC bead is glued at x = 0 on an insulating rod and an unknown positive charge Q at x = 0.60 m. A light test bead at x = 0.40 m stays in balance. What is Q?`,
        options: [r`+1.0 nC`, r`+16 nC`, r`+2.0 nC`, r`+8.0 nC`],
        correctAnswer: 0,
        explanation: r`$|q_1|/r_1^2 = |Q|/r_2^2$ with r₁ = 0.40 m and r₂ = 0.60 − 0.40 = 0.20 m gives Q = (4.0 nC)(0.20/0.40)² = 1.0 nC; the point is nearer Q, so Q is the smaller charge. +2.0 nC forgets the square, +16 nC inverts the ratio, and +8.0 nC both inverts it and skips the square.`,
      },
      {
        question: r`A +9.0 μC sphere is mounted at x = 0 and a +1.0 μC sphere at x = 0.40 m. A −6.0 nC bead can slide along an insulating wire between them. At which coordinate is the bead in balance?`,
        options: [r`x = 0.10 m`, r`x = 0.20 m`, r`x = 0.30 m`, r`x = 0.36 m`],
        correctAnswer: 2,
        explanation: r`The bead's own charge, size and sign, multiplies both forces, so it cancels from $|q_1|/r_1^2 = |q_2|/r_2^2$. The distances are in the ratio √(9.0/1.0) = 3, which splits 0.40 m into 0.30 m and 0.10 m and puts the point at x = 0.30 m. x = 0.10 m is nearer the larger charge, x = 0.36 m uses the ratio 9, and x = 0.20 m is the midpoint.`,
      },
      {
        question: r`A +2.0 nC speck sits at x = 0 and a +50 nC speck at x = 12 cm on a ruler. At which mark between them do the two electric forces on a test speck cancel?`,
        options: [r`x = 2.0 cm`, r`x = 0.46 cm`, r`x = 10 cm`, r`x = 6.0 cm`],
        correctAnswer: 0,
        explanation: r`√(50/2.0) = 5, so the point is 5 times as far from the +50 nC charge as from the +2.0 nC charge: the 12 cm splits into 2.0 cm and 10 cm, and the point is at x = 2.0 cm. x = 10 cm is nearer the larger charge, x = 0.46 cm uses the ratio 25 without the square root, and x = 6.0 cm is the midpoint.`,
      },
      {
        question: r`A zero-force point between two like charges A and B is 3 times as far from B as from A. How does the size of charge B compare with that of A?`,
        options: [r`B is 3 times the size of A`, r`B is 1/3 the size of A`, r`B is 1/9 the size of A`, r`B is 9 times the size of A`],
        correctAnswer: 3,
        explanation: r`From $|q_A|/r_A^2 = |q_B|/r_B^2$, the ratio $|q_B|/|q_A| = (r_B/r_A)^2 = 3^2 = 9$. "3 times" skips the square, and the two fractions make B the smaller charge, but the point always sits nearer the smaller charge, and here it is nearer A.`,
      },
      {
        question: r`A −2.0 μC bead is glued at x = 0 on a long rod and an unknown positive charge Q at x = 0.50 m. A test bead at x = −0.50 m is in balance. What is Q?`,
        options: [r`+2.0 μC`, r`+8.0 μC`, r`+0.50 μC`, r`+4.0 μC`],
        correctAnswer: 1,
        explanation: r`The point is 0.50 m from the −2.0 μC charge and 1.00 m from Q, so 2.0/0.50² = Q/1.00² gives Q = 8.0 μC, positive as stated. +4.0 μC skips the square, +0.50 μC inverts the ratio, and +2.0 μC assumes equal sizes, but equal unlike charges have no zero-force point.`,
      },
    ],
  },
  [r`In a line of three charges, how do you find the force from each neighbor on the one you want?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Three charged beads lie in a row: A = −4.0 μC at x = 0.10 m, B = +2.0 μC at x = 0.40 m and C = +5.0 μC at x = 0.70 m. Treating one pair at a time, what is the pull or push of A on B? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`0.45 N toward −x`, r`0.80 N toward −x`, r`0.24 N toward −x`, r`0.80 N toward +x`],
        correctAnswer: 1,
        explanation: r`The A–B separation is 0.40 − 0.10 = 0.30 m, so the force is (9.0 × 10⁹)(4.0 × 10⁻⁶)(2.0 × 10⁻⁶)/0.30² = 0.80 N, and unlike charges attract, so B is pulled toward A, along −x. 0.45 N uses B's coordinate 0.40 m as the distance, 0.24 N forgets to square the 0.30 m, and +x treats the pull as a push.`,
      },
      {
        question: r`Three beads lie in a row on a wire: A = −1.0 μC at x = 0, B = +3.0 μC at x = 0.10 m and C = +2.0 μC at x = 0.40 m. Taking each neighbor separately, what force does each of A and C exert on B? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`A: 2.7 N toward −x; C: 0.60 N toward +x`, r`A: 2.7 N toward +x; C: 0.60 N toward −x`, r`A: 2.7 N toward −x; C: 0.34 N toward −x`, r`A: 2.7 N toward −x; C: 0.60 N toward −x`],
        correctAnswer: 3,
        explanation: r`Pair by pair: A is 0.10 m from B and attracts it with (9.0 × 10⁹)(1.0 × 10⁻⁶)(3.0 × 10⁻⁶)/0.10² = 2.7 N toward A, along −x; C is 0.30 m from B and repels it with 0.60 N, away from C, also along −x. The answers with a +x force reverse the push or the pull, and 0.34 N uses C's coordinate 0.40 m as the distance.`,
      },
      {
        question: r`Three specks sit along a ruler: A = +4.0 nC at x = 0, B = −1.0 nC at x = 2.0 cm and C = +6.0 nC at x = 5.0 cm. What force does C exert on B? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`6.0 × 10⁻⁹ N toward +x`, r`2.2 × 10⁻⁵ N toward +x`, r`6.0 × 10⁻⁵ N toward +x`, r`6.0 × 10⁻⁵ N toward −x`],
        correctAnswer: 2,
        explanation: r`The B–C separation is 5.0 − 2.0 = 3.0 cm = 0.030 m, so the force is (9.0 × 10⁹)(1.0 × 10⁻⁹)(6.0 × 10⁻⁹)/(0.030)² = 6.0 × 10⁻⁵ N, and the unlike charges attract, pulling B toward C along +x. 2.2 × 10⁻⁵ N uses C's coordinate 5.0 cm as the distance, 6.0 × 10⁻⁹ N leaves 3.0 cm unconverted, and −x treats the pull as a push.`,
      },
      {
        question: r`Bead B sits on a wire between beads A and C. A is slid along the wire until its distance from B is half what it was, and C stays put. How do the forces that A and C each exert on B change?`,
        options: [r`A's force becomes 4 times as large; C's is unchanged`, r`A's force becomes 4 times as large; C's falls to 1/4`, r`A's force becomes 2 times as large; C's is unchanged`, r`A's force becomes 4 times as large; so does C's`],
        correctAnswer: 0,
        explanation: r`Each pair force uses only that pair's own separation, so halving the A–B distance makes A's force (1/0.5)² = 4 times as large, while C's force on B, with the same B–C distance, is unchanged. A factor of 2 forgets the square, and changing C's force wrongly lets A's move affect a different pair.`,
      },
      {
        question: r`In a line of charges, B = +2.0 μC sits at x = 0.50 m. Charge A = +5.0 μC is to be placed on the −x side of B so that A alone pushes B with 1.0 N. At what coordinate should A go? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`x = 0.30 m`, r`x = 0.80 m`, r`x = 0.20 m`, r`x = 0.41 m`],
        correctAnswer: 2,
        explanation: r`1.0 = (9.0 × 10⁹)(5.0 × 10⁻⁶)(2.0 × 10⁻⁶)/r² gives r² = 0.090 m², so the A–B separation is 0.30 m and A goes at 0.50 − 0.30 = 0.20 m. x = 0.30 m uses the separation as a coordinate, x = 0.80 m puts A on the +x side, and x = 0.41 m subtracts r² instead of r.`,
      },
      {
        question: r`Charges sit on the x-axis: A (unknown) at x = 0, B = +1.0 μC at x = 0.20 m and C = −3.0 μC at x = 0.50 m. The force that A alone exerts on B is 0.90 N toward +x. What is A? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`−4.0 μC`, r`+4.0 μC`, r`+20 μC`, r`+9.0 μC`],
        correctAnswer: 1,
        explanation: r`Only the A–B pair matters: 0.90 = (9.0 × 10⁹)A(1.0 × 10⁻⁶)/0.20² gives A = 4.0 × 10⁻⁶ C, and a push on B away from A means repulsion, so A = +4.0 μC. −4.0 μC would pull B toward −x, +20 μC forgets to square 0.20 m, and +9.0 μC uses the B–C separation, 0.30 m, for the A–B pair.`,
      },
    ],
  },
  [r`How do you combine the forces on a charge in a line of charges?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Three beads are strung in a row on a wire: A = +2.0 μC at x = 0, B = −1.0 μC at x = 0.30 m and C = +3.0 μC at x = 0.60 m. Combining the two pair forces with signs, what is the overall electric force on B? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`0.10 N toward +x`, r`0.10 N toward −x`, r`0.50 N toward +x`, r`0.50 N toward −x`],
        correctAnswer: 0,
        explanation: r`Both separations are 0.30 m: A pulls B toward −x with 0.20 N and C pulls it toward +x with 0.30 N, so the net is −0.20 + 0.30 = +0.10 N, which is 0.10 N toward +x. 0.50 N toward +x adds the sizes of opposite forces, 0.10 N toward −x swaps the two directions, and 0.50 N toward −x treats C's pull as a push.`,
      },
      {
        question: r`Taking +x as positive, a charge in a row of beads feels three forces from its neighbors: +0.60 N, −0.20 N and −0.90 N. What is the resultant force on it?`,
        options: [r`1.3 N in the +x direction`, r`0.50 N in the +x direction`, r`1.7 N in the −x direction`, r`0.50 N in the −x direction`],
        correctAnswer: 3,
        explanation: r`With the signs kept, +0.60 − 0.20 − 0.90 = −0.50 N, so the net is 0.50 N in the −x direction. 1.7 N adds the sizes, 0.50 N toward +x drops the minus sign of the result, and 1.3 N treats the −0.90 N force as positive.`,
      },
      {
        question: r`With +x as positive, the net force on a charge in a line is −0.40 N, and the force from its left neighbor is +0.50 N. What force does its right neighbor exert on it?`,
        options: [r`−0.90 N, toward −x`, r`+0.90 N, toward +x`, r`+0.10 N, toward +x`, r`−0.10 N, toward −x`],
        correctAnswer: 0,
        explanation: r`The forces add with their signs: +0.50 N + F = −0.40 N, so F = −0.90 N, which is 0.90 N toward −x. −0.10 N comes from −0.40 + 0.50, adding the known force instead of subtracting it, and the two + answers reverse the direction of the unknown force.`,
      },
      {
        question: r`Taking up as positive, a charged bead in a vertical glass tube feels an electric force of 0.12 N upward from a charge below it and 0.45 N downward from a charge above it. What is the net electric force on the bead?`,
        options: [r`0.57 N downward`, r`0.33 N downward`, r`0.57 N upward`, r`0.33 N upward`],
        correctAnswer: 1,
        explanation: r`+0.12 N − 0.45 N = −0.33 N, so the net electric force is 0.33 N downward. 0.57 N downward adds the sizes of two opposite forces, 0.33 N upward drops the sign of the result, and 0.57 N upward makes both mistakes.`,
      },
      {
        question: r`With +x as positive, a charged bead on a wire receives +0.040 N from one neighboring bead and −90 mN from the other. What is the resultant force on it?`,
        options: [r`31 mN toward +x`, r`860 mN toward −x`, r`50 mN toward −x`, r`130 mN toward −x`],
        correctAnswer: 2,
        explanation: r`Put both in millinewtons: +40 mN − 90 mN = −50 mN, so the net is 50 mN toward −x. 130 mN adds the sizes, 31 mN treats 90 mN as 0.0090 N, and 860 mN treats 90 mN as 0.90 N.`,
      },
      {
        question: r`A charge B on a line feels +0.60 N from neighbor A and −0.20 N from neighbor C, with +x as positive. C's charge is then doubled and C is moved to half its old distance from B, on the same side. What is the net force on B now?`,
        options: [r`2.2 N toward −x`, r`1.0 N toward −x`, r`0.20 N toward −x`, r`0.20 N toward +x`],
        correctAnswer: 1,
        explanation: r`Doubling C's charge doubles its force and halving the distance multiplies it by 4, so C's force becomes 8 × (−0.20) = −1.6 N; A's is unchanged, and the net is +0.60 − 1.6 = −1.0 N, which is 1.0 N toward −x. 0.20 N toward +x applies only the factor 2, 0.20 N toward −x only the factor 4, and 2.2 N adds the sizes.`,
      },
    ],
  },
  [r`How do you find the size of the net force from two perpendicular forces?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A charged pith ball is pushed 24 mN along +x by one sphere and pulled 7.0 mN along +y by another. How large is the resultant force on the ball?`,
        options: [r`24 mN`, r`31 mN`, r`25 mN`, r`17 mN`],
        correctAnswer: 2,
        explanation: r`The forces are perpendicular, so F = √(24² + 7.0²) = √(576 + 49) = √625 = 25 mN. 31 mN adds the sizes, 17 mN subtracts them, and 24 mN ignores the smaller force, which still adds a little to the net.`,
      },
      {
        question: r`Three charges are mounted on a lab grid: a +1.0 μC charge at the origin, a +3.0 μC charge at (0.30 m, 0) and a −4.0 μC charge at (0, 0.30 m). The two pair forces are at right angles. How large is their resultant? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`0.25 N`, r`0.10 N`, r`0.70 N`, r`0.50 N`],
        correctAnswer: 3,
        explanation: r`Both charges are 0.30 m away: the +3.0 μC charge pushes with 0.30 N along −x and the −4.0 μC charge pulls with 0.40 N along +y. These are perpendicular, so F = √(0.30² + 0.40²) = 0.50 N. 0.70 N and 0.10 N add or subtract the sizes, and 0.25 N stops before the square root.`,
      },
      {
        question: r`Two perpendicular electric forces act on a pollen grain, and their resultant is 0.26 N. One of the two is 0.10 N. What is the other?`,
        options: [r`0.16 N`, r`0.28 N`, r`0.24 N`, r`0.36 N`],
        correctAnswer: 2,
        explanation: r`F² = F₁² + F₂², so F₂ = √(0.26² − 0.10²) = √(0.0676 − 0.0100) = √0.0576 = 0.24 N. 0.16 N subtracts the sizes, 0.36 N adds them, and 0.28 N adds the squares instead of subtracting them.`,
      },
      {
        question: r`On a microscope slide, a +2.0 nC speck sits at the origin, another +2.0 nC speck at (2.0 mm, 0) and a −6.0 nC speck at (0, −3.0 mm). What is the size of the net electric force on the speck at the origin? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`2.1 × 10⁻² N`, r`3.0 × 10⁻³ N`, r`1.5 × 10⁻⁸ N`, r`1.5 × 10⁻² N`],
        correctAnswer: 3,
        explanation: r`In meters the distances are 2.0 × 10⁻³ m and 3.0 × 10⁻³ m, so the +2.0 nC speck pushes with (9.0 × 10⁹)(2.0 × 10⁻⁹)²/(2.0 × 10⁻³)² = 9.0 × 10⁻³ N and the −6.0 nC speck pulls with 1.2 × 10⁻² N, at right angles. The net is √(0.90² + 1.2²) × 10⁻² = 1.5 × 10⁻² N. 2.1 × 10⁻² N and 3.0 × 10⁻³ N add or subtract the sizes, and 1.5 × 10⁻⁸ N leaves the millimeters unconverted.`,
      },
      {
        question: r`A charged pith ball is pushed 0.40 N along +x and 0.30 N along +y by two nearby spheres, a resultant of 0.50 N. The charges on both spheres are then doubled, with nothing moved. How large is the resultant now?`,
        options: [r`0.50 N`, r`1.0 N`, r`2.0 N`, r`1.4 N`],
        correctAnswer: 1,
        explanation: r`Doubling each neighbor's charge doubles each force, to 0.80 N and 0.60 N, so the net is √(0.80² + 0.60²) = 1.0 N, twice the old net. 2.0 N quadruples it as if the forces were squared, 0.50 N leaves it unchanged, and 1.4 N adds the new sizes.`,
      },
      {
        question: r`A charged side chain in a protein feels a 3.0 pN electric force from one ion and a 4.0 pN force from another, and the two forces are at right angles. What is the size of the net force?`,
        options: [r`5.0 pN`, r`7.0 pN`, r`1.0 pN`, r`25 pN`],
        correctAnswer: 0,
        explanation: r`Perpendicular forces combine as F = √(3.0² + 4.0²) = √25 = 5.0 pN. 7.0 pN and 1.0 pN add or subtract the sizes, which is right only for parallel forces, and 25 pN stops before taking the square root.`,
      },
    ],
  },
  [r`How do you give the direction of a net force made of two perpendicular forces?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A charge feels 0.60 N along +x and 0.80 N along +y. Measured from the +y axis, what is the direction of the net force?`,
        options: [r`37° from the +y axis, toward −x`, r`53° from the +x axis, toward −y`, r`37° from the +y axis, toward +x`, r`53° from the +y axis, toward +x`],
        correctAnswer: 2,
        explanation: r`Measured from the +y axis, the angle's tangent is the x-part over the y-part: 0.60/0.80 = 0.75, so it is 37°, leaning toward +x. 53° is the angle from the +x axis, quoted against the wrong axis, and the "−x" and "−y" answers put the force in the wrong quadrant.`,
      },
      {
        question: r`Three charges are mounted on a grid: a +1.0 μC charge at the origin, a +4.0 μC charge at (0.30 m, 0) and a −3.0 μC charge at (0, −0.30 m). Naming the axis it is measured from, in what direction does the resultant force on the origin charge point? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`53° below the −x axis`, r`37° below the −x axis`, r`37° below the +x axis`, r`37° above the −x axis`],
        correctAnswer: 1,
        explanation: r`The +4.0 μC charge pushes with 0.40 N along −x and the −3.0 μC charge pulls with 0.30 N along −y. tan θ = 0.30/0.40 gives 37°, measured from the −x axis toward −y: 37° below the −x axis. 53° inverts the ratio, "above" treats the pull as a push, and "+x" treats the push as a pull.`,
      },
      {
        question: r`The net electric force on a charged grain points 45° above the +x axis, and its x-component is 0.70 N. What is its y-component?`,
        options: [r`0.70 N, along −y`, r`0.49 N, along +y`, r`0.99 N, along +y`, r`0.70 N, along +y`],
        correctAnswer: 3,
        explanation: r`tan 45° = 1, so $F_y/F_x$ = 1 and $F_y$ = 0.70 N, and "above the +x axis" makes it point along +y. 0.99 N is the size of the whole net force, √2 × 0.70, 0.49 N multiplies 0.70 by 0.70, and −y puts the force below the axis.`,
      },
      {
        question: r`A charge feels 0.30 N along −x and 0.40 N along −y. Measured from the −y axis, what is the direction of the net force?`,
        options: [r`37° from the −y axis, toward −x`, r`53° from the −y axis, toward −x`, r`37° from the +y axis, toward −x`, r`37° from the −y axis, toward +x`],
        correctAnswer: 0,
        explanation: r`Measured from the −y axis, the tangent of the angle is the x-part over the y-part, 0.30/0.40 = 0.75, so the angle is 37°, leaning toward −x. 53° is the angle from the −x axis, quoted against the wrong axis, and the "+x" and "+y" answers ignore the sign of a component.`,
      },
      {
        question: r`A charge feels 0.40 N along +x and 0.30 N along +y. The y-force then grows to 0.40 N. How does the angle of the net force above the +x axis change?`,
        options: [r`From 53° to 45°`, r`From 37° to 45°`, r`From 37° to 53°`, r`From 37° to 30°`],
        correctAnswer: 1,
        explanation: r`θ = tan⁻¹($F_y/F_x$): at first tan θ = 0.30/0.40 = 0.75, so θ = 37°, and with equal components tan θ = 1, so θ = 45°. 53° at the start inverts the ratio, 53° at the end goes past the equal-component angle, and 30° has the angle shrinking while $F_y$ grows.`,
      },
      {
        question: r`A charged speck feels an electric force of 6.0 × 10⁻⁵ N along +x and another of 80 μN along +y. In what direction does the net force point?`,
        options: [r`86° above the +x axis`, r`53° below the +x axis`, r`53° above the +x axis`, r`37° above the +x axis`],
        correctAnswer: 2,
        explanation: r`80 μN is 8.0 × 10⁻⁵ N, so tan θ = 8.0/6.0 = 1.33 and θ = 53° above the +x axis. 37° inverts the ratio, 86° comes from treating 80 μN as 8.0 × 10⁻⁴ N, and "below" ignores the +y direction.`,
      },
    ],
  },
  [r`How do you show that a charge between two others feels zero net force?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A −2.0 μC bead is glued at x = 0 on a rod, and a light probe bead rests at x = 0.30 m. What charge glued at x = 0.90 m would leave the probe in balance?`,
        options: [r`−18 μC`, r`−8.0 μC`, r`+8.0 μC`, r`−4.0 μC`],
        correctAnswer: 1,
        explanation: r`For a point between two charges to balance, the neighbors must have the same sign and |q₁|/r₁² = |q₂|/r₂², so |Q| = 2.0 μC × (0.60/0.30)² = 8.0 μC and Q = −8.0 μC. +8.0 μC would make both forces point the same way, −4.0 μC forgets the square, and −18 μC uses the coordinate 0.90 m as the distance.`,
      },
      {
        question: r`A +2.0 μC charge is fixed at x = 0 and a +8.0 μC charge at x = 0.30 m. A +1.0 μC probe sits at the midpoint, x = 0.15 m. What is the net force on the probe? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`2.4 N toward +x`, r`4.0 N toward −x`, r`2.4 N toward −x`, r`Zero, as it is midway`],
        correctAnswer: 2,
        explanation: r`Both pairs are 0.15 m apart: the +2.0 μC charge pushes with (9.0 × 10⁹)(2.0 × 10⁻⁶)(1.0 × 10⁻⁶)/0.15² = 0.80 N toward +x, and the +8.0 μC charge pushes with 3.2 N toward −x. They are not equal, so the net is 3.2 − 0.80 = 2.4 N toward −x. Equal distances do not balance unequal charges, 4.0 N adds the sizes, and +x reverses the direction.`,
      },
      {
        question: r`A +9.0 μC sphere is mounted at x = 0 and a +1.0 μC sphere at x = 0.40 m, and a probe bead at x = 0.30 m is in balance. The probe is swapped for a −6.0 μC bead at the same spot. What is each pair force on the new bead, and the resultant? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`5.4 N each, opposite ways: net zero`, r`5.4 N and 0.60 N, opposite: net 4.8 N`, r`5.4 N each, the same way: net 11 N`, r`5.4 N and 0.34 N, opposite: net 5.1 N`],
        correctAnswer: 0,
        explanation: r`The +9.0 μC charge, 0.30 m away, pulls the −6.0 μC charge toward −x with (9.0 × 10⁹)(9.0 × 10⁻⁶)(6.0 × 10⁻⁶)/0.30² = 5.4 N, and the +1.0 μC charge, 0.10 m away, pulls it toward +x with 5.4 N, so the net is still zero: the new charge scales both forces equally. 0.34 N uses the coordinate 0.40 m as a distance, 0.60 N uses 0.30 m for both pairs, and "the same way" forgets that the pulls are toward neighbors on opposite sides.`,
      },
      {
        question: r`A +4.0 nC speck is glued at x = 0 and a +1.0 nC speck at x = 6.0 cm on a ruler. A +2.0 nC probe speck rests at x = 4.0 cm. What force does each glued speck exert on the probe, and what is the resultant? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`4.5 × 10⁻⁵ N each, same way: net 9.0 × 10⁻⁵ N`, r`4.5 × 10⁻⁵ N and 5.0 × 10⁻⁶ N: net 4.0 × 10⁻⁵ N`, r`4.5 × 10⁻⁹ N each, opposite: net zero`, r`4.5 × 10⁻⁵ N each, opposite: net zero`],
        correctAnswer: 3,
        explanation: r`In meters the probe is 0.040 m from the +4.0 nC charge and 0.020 m from the +1.0 nC charge, so the pushes are (9.0 × 10⁹)(4.0 × 10⁻⁹)(2.0 × 10⁻⁹)/(0.040)² = 4.5 × 10⁻⁵ N toward +x and (9.0 × 10⁹)(1.0 × 10⁻⁹)(2.0 × 10⁻⁹)/(0.020)² = 4.5 × 10⁻⁵ N toward −x, which cancel. 4.5 × 10⁻⁹ N leaves the centimeters unconverted, 5.0 × 10⁻⁶ N uses the coordinate 6.0 cm as a distance, and "same way" forgets that the pushes come from opposite sides.`,
      },
      {
        question: r`A +1.0 μC charge is fixed at x = 0 and a +9.0 μC charge at x = 0.80 m. Where between them must a probe charge sit so that the two forces on it are equal and opposite?`,
        options: [r`x = 0.20 m`, r`x = 0.08 m`, r`x = 0.60 m`, r`x = 0.40 m`],
        correctAnswer: 0,
        explanation: r`Equal forces need |q₁|/r₁² = |q₂|/r₂², so r₂/r₁ = √(9.0/1.0) = 3, which splits 0.80 m into 0.20 m and 0.60 m: x = 0.20 m. x = 0.60 m is nearer the larger charge, x = 0.08 m uses the ratio 9 without the square root, and x = 0.40 m is the midpoint, where the larger charge wins.`,
      },
      {
        question: r`A probe at a point between two fixed positive charges feels equal and opposite forces of 0.30 N. The probe's charge is then doubled. What happens to the forces on it?`,
        options: [r`Each stays 0.30 N; the net stays zero`, r`Each becomes 0.60 N; the net stays zero`, r`Each becomes 1.2 N; the net stays zero`, r`Each becomes 0.60 N; the net is 1.2 N`],
        correctAnswer: 1,
        explanation: r`Each Coulomb force is proportional to the probe's charge, so doubling it doubles both forces to 0.60 N. They stay equal and opposite, so the net is still zero, which is why any charge balances at that point. A 1.2 N force treats the charge as if it were squared, a 1.2 N net forgets the forces point opposite ways, and 0.30 N ignores the probe's charge.`,
      },
    ],
  },
  [r`What are the common traps in net-force problems?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A +1.0 μC charge sits at x = 0.20 m and a −2.0 μC charge at x = 0.50 m. A student finds the force on the +1.0 μC charge using r = 0.50 m and writes it as −0.072 N because the other charge is negative. Which two traps did the student fall into?`,
        options: [r`A coordinate used as a distance; a sign from the charge`, r`A coordinate used as a distance; an angle with no axis`, r`None: the force really is −0.072 N along the x-axis`, r`Opposite forces' sizes added; a sign from the charge`],
        correctAnswer: 0,
        explanation: r`The distance is the separation, 0.50 − 0.20 = 0.30 m, not the coordinate 0.50 m, and the force's sign must come from its direction: the +1.0 μC charge is pulled toward the −2.0 μC charge, along +x, so the force is positive (0.20 N). No forces were added and no angle was given, so those traps do not appear, and −0.072 N is wrong in both size and sign.`,
      },
      {
        question: r`Which of these lines of working is free of the common net-force traps?`,
        options: [r`A −2.0 μC charge exerts a force that is negative`, r`0.50 N east and 0.20 N west add to a 0.70 N net`, r`0.30 N along x and 0.40 N along y add to 0.70 N`, r`+0.50 N and −0.20 N along one line add to +0.30 N`],
        correctAnswer: 3,
        explanation: r`Forces along one line add with signs from their directions, so +0.50 N and −0.20 N give +0.30 N. Adding 0.50 N east and 0.20 N west to 0.70 N ignores that they partly cancel, adding perpendicular 0.30 N and 0.40 N to 0.70 N skips the square root (the net is 0.50 N), and a force's sign comes from its direction, not from the charge that exerts it.`,
      },
    ],
  },
}
