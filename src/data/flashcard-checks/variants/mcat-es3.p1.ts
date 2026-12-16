import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part 1 of the mcat-es3 video deck, keyed by the card's exact front text (the card's first
 * question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  // Video 1
  [r`What symbol stands for electric potential energy, and what is its SI unit?`]: {
    kind: 'concept',
    more: [
      {
        question: r`In a model of a small molecule, one pair of charges contributes +5.0 μJ of electric potential energy and a second pair contributes +3.0 μJ. The first pair lies along the x-axis and the second along the y-axis. What do the two pairs contribute together?`,
        options: [
          r`8.0 μJ, added as plain numbers`,
          r`5.8 μJ, added as perpendicular vectors`,
          r`2.0 μJ, since the two pairs partly cancel`,
          r`0 μJ, since perpendicular pairs cancel out`,
        ],
        correctAnswer: 0,
        explanation: r`Potential energy is a scalar, so pair energies add as signed numbers whatever directions the pairs lie in: 5.0 + 3.0 = 8.0 μJ. 5.8 μJ adds them like perpendicular vectors, √(25 + 9), and the answers of 2.0 μJ and 0 μJ treat directions as if they could cancel an energy.`,
      },
      {
        question: r`A student checks the units in her answer for the electric potential energy of a charge pair. Which unit combination is equivalent to the SI unit of U?`,
        options: [
          r`N/C, a force per unit charge`,
          r`J/C, an energy per unit charge`,
          r`N·m, a force times a distance`,
          r`V/m, a potential per distance`,
        ],
        correctAnswer: 2,
        explanation: r`U is an energy, measured in joules, and 1 J = 1 N·m, a force times a distance. N/C and V/m are units of electric field. J/C is the volt, the unit of electric potential, which is an energy per charge rather than an energy.`,
      },
    ],
  },
  [r`Why can a potential energy be defined for the electric force?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Kinetic friction does more work on a crate pushed along a long path than along a short one between the same two points, but the electric field does the same work on an ion moved between two points by any path. Why can a potential energy be defined for the electric force but not for kinetic friction?`,
        options: [
          r`Its work grows steadily with the length of the path`,
          r`Its work depends only on the start and end points`,
          r`It always does positive work on any moving charge`,
          r`It acts on a charge only along straight-line paths`,
        ],
        correctAnswer: 1,
        explanation: r`A potential energy can be defined only for a conservative force, one whose work depends on the end points alone: the electric force is one and friction is not. Work that grows with path length describes friction. The electric force can do negative work, and it acts along curved paths as well as straight ones.`,
      },
      {
        question: r`A student measures the work the electric field does on an ion moved from point P to point Q near a fixed charge. Along one route she finds −2.0 μJ, and along a longer route −5.0 μJ, with nothing else changed. What should she conclude?`,
        options: [
          r`The longer route truly takes more negative field work`,
          r`The ion's potential energy at Q depends on the route`,
          r`The true field work is the average of the two, −3.5 μJ`,
          r`One result is in error, since every route must agree`,
        ],
        correctAnswer: 3,
        explanation: r`The electric force is conservative, so the work it does from P to Q is the same on every route, and two different values mean one measurement is wrong. Saying the longer route really takes more work treats the field like friction, and a route-dependent potential energy at Q could not be defined at all. Averaging two values does not fix an error the physics forbids.`,
      },
    ],
  },
  [r`Write the electric potential energy of two point charges.`]: {
    kind: 'calc',
    more: [
      {
        question: r`Two charged dust grains in a clean room carry +2.0 nC and −3.0 nC, and their centers are 0.060 m apart. What is the grains' electric potential energy? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`+9.0 × 10⁻⁷ J`, r`−1.5 × 10⁻⁵ J`, r`−9.0 × 10⁻⁷ J`, r`−3.2 × 10⁻⁹ J`],
        correctAnswer: 2,
        explanation: r`U = kq₁q₂/r = (9.0 × 10⁹)(2.0 × 10⁻⁹)(−3.0 × 10⁻⁹)/0.060 = (−5.4 × 10⁻⁸)/0.060 = −9.0 × 10⁻⁷ J, negative for an unlike pair. +9.0 × 10⁻⁷ J drops the minus sign, −1.5 × 10⁻⁵ J divides by r², and −3.2 × 10⁻⁹ J multiplies by r instead of dividing.`,
      },
      {
        question: r`Two +5.0 μC charges sit on the terminals of a toy electrostatic generator, and their electric potential energy is 0.45 J. How far apart are they? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`2.0 m`, r`0.71 m`, r`0.10 m`, r`0.50 m`],
        correctAnswer: 3,
        explanation: r`Rearranging U = kq₁q₂/r gives r = kq₁q₂/U = (9.0 × 10⁹)(5.0 × 10⁻⁶)²/0.45 = 0.225/0.45 = 0.50 m. 2.0 m turns the ratio upside down, 0.71 m solves r² = 0.50 as if U went as 1/r², and 0.10 m multiplies by U instead of dividing.`,
      },
      {
        question: r`A +3.0 μC charge is fixed at the center of a sample holder. A second small charge placed 0.20 m away gives the pair an electric potential energy of −0.27 J. What is the second charge? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`−2.0 μC`, r`+2.0 μC`, r`−0.40 μC`, r`−50 μC`],
        correctAnswer: 0,
        explanation: r`q₂ = Ur/(kq₁) = (−0.27)(0.20)/((9.0 × 10⁹)(3.0 × 10⁻⁶)) = −0.054/(2.7 × 10⁴) = −2.0 × 10⁻⁶ C, and the negative U says it is opposite in sign to the +3.0 μC charge. +2.0 μC drops that sign, −0.40 μC uses r² as in Coulomb's law, and −50 μC divides by r instead of multiplying.`,
      },
      {
        question: r`Two charged pith balls are each given twice their original charge, and the distance between them is tripled. By what factor does their electric potential energy change?`,
        options: [r`It becomes 4/9 as large`, r`It becomes 4/3 as large`, r`It becomes 12 times as large`, r`It becomes 3/4 as large`],
        correctAnswer: 1,
        explanation: r`U = kq₁q₂/r, so doubling both charges multiplies U by 2 × 2 = 4, and tripling r divides it by 3: the factor is 4/3. 4/9 divides by the square of the distance factor as for a force, 12 multiplies by the distance factor instead of dividing, and 3/4 turns the factor upside down.`,
      },
      {
        question: r`In an atomic nucleus, two protons are about 2.0 × 10⁻¹⁵ m apart. What is the electric potential energy of this proton pair? (k = 9.0 × 10⁹ N·m²/C², e = 1.6 × 10⁻¹⁹ C)`,
        options: [r`−1.2 × 10⁻¹³ J`, r`5.8 × 10¹ J`, r`7.2 × 10⁵ J`, r`1.2 × 10⁻¹³ J`],
        correctAnswer: 3,
        explanation: r`U = ke²/r = (9.0 × 10⁹)(1.6 × 10⁻¹⁹)²/(2.0 × 10⁻¹⁵) = (2.3 × 10⁻²⁸)/(2.0 × 10⁻¹⁵) ≈ 1.2 × 10⁻¹³ J, positive for two like charges. The negative value gives repelling protons the sign of a bound pair, 5.8 × 10¹ J divides by r², and 7.2 × 10⁵ J uses the charge e only once instead of squaring it.`,
      },
      {
        question: r`Two rubbed balloons each carry +0.50 μC and hang with their centers 0.050 m apart. What is the electric potential energy of the balloons? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`0.90 J`, r`0.045 J`, r`1.1 × 10⁻⁴ J`, r`−0.045 J`],
        correctAnswer: 1,
        explanation: r`U = (9.0 × 10⁹)(0.50 × 10⁻⁶)²/0.050 = (2.25 × 10⁻³)/0.050 = 0.045 J, positive for a like pair. 0.90 J divides by r², 1.1 × 10⁻⁴ J multiplies by r, and −0.045 J gives two positive balloons the sign of an unlike pair.`,
      },
    ],
  },
  [r`How does $U = kq_1q_2/r$ differ from Coulomb's law in its use of signs?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Charges of +5.0 nC and −2.0 nC sit 0.10 m apart on an insulating rod. Which line of working gives their electric potential energy correctly? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [
          r`U = k(5.0 nC)(−2.0 nC)/r = −9.0 × 10⁻⁷ J`,
          r`U = k(5.0 nC)(2.0 nC)/r = +9.0 × 10⁻⁷ J`,
          r`U = k|(5.0 nC)(−2.0 nC)|/r² = 9.0 × 10⁻⁶ J`,
          r`U = k(5.0 nC)(−2.0 nC)/r² = −9.0 × 10⁻⁶ J`,
        ],
        correctAnswer: 0,
        explanation: r`Potential energy keeps the signs and divides by r once: U = (9.0 × 10⁹)(5.0 × 10⁻⁹)(−2.0 × 10⁻⁹)/0.10 = −9.0 × 10⁻⁷ J. The +9.0 × 10⁻⁷ J line drops the sign as Coulomb's law does. The two lines with r² borrow the force law's 1/r², and one of them also takes the magnitude.`,
      },
      {
        question: r`Pair X is a +3.0 μC charge with another +3.0 μC charge, and pair Y is a +3.0 μC charge with a −3.0 μC charge. Both pairs are 0.20 m apart. How do the two pairs compare?`,
        options: [
          r`Equal force magnitudes, and equal U values`,
          r`Unequal force magnitudes, and equal U values`,
          r`Equal force magnitudes, and U values of opposite sign`,
          r`Unequal force magnitudes, and U values of opposite sign`,
        ],
        correctAnswer: 2,
        explanation: r`Coulomb's law uses magnitudes, so both pairs feel a force of the same size, kq²/r² with q = 3.0 μC. In U the signs go in, so pair X has U = +kq²/r and pair Y has U = −kq²/r: equal sizes, opposite signs. Equal U values would drop the signs, and unequal forces would put signs into a magnitude.`,
      },
    ],
  },
  [r`Does the electric potential energy of two charges belong to one charge or to the pair?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A +4.0 μC charge is bolted in place, and a +1.0 μC charge 0.12 m away is released from rest. Once the free charge is very far away, how much kinetic energy has it gained? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [
          r`0.15 J, its own half of the energy`,
          r`0.60 J, both charges' energies added`,
          r`0 J, since its partner stays in place`,
          r`0.30 J, all of the pair's energy`,
        ],
        correctAnswer: 3,
        explanation: r`U = (9.0 × 10⁹)(4.0 × 10⁻⁶)(1.0 × 10⁻⁶)/0.12 = 0.30 J belongs to the pair, and the fixed charge cannot move, so all 0.30 J becomes the free charge's kinetic energy. 0.15 J splits the pair's energy as if each charge owned half, 0.60 J counts it once per charge, and a fixed partner does not stop the pair's energy from being released.`,
      },
      {
        question: r`A physics tutor offers four ways to describe the stored energy of two identical +q charges a distance r apart. Which description is right?`,
        options: [
          r`Each charge stores kq²/r, so 2kq²/r in all`,
          r`The pair stores kq²/r, shared by both charges`,
          r`Only the charge moved in last stores kq²/r`,
          r`Each charge stores kq/r, its own potential`,
        ],
        correctAnswer: 1,
        explanation: r`The energy kq²/r belongs to the pair as a whole and is counted once. Giving each charge its own kq²/r double counts it, and the energy does not depend on which charge was brought in last. kq/r is the potential one charge creates, measured in volts, not an energy.`,
      },
    ],
  },
  [r`What does the sign of $U$ tell you about a pair of charges?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A sensor reports that the electric potential energy of two small charged beads is +2.0 μJ. What can you conclude about the beads?`,
        options: [
          r`They have unlike signs, and released they move together`,
          r`They have unlike signs, and pulling them apart takes work`,
          r`They have like signs, and released they fly apart`,
          r`They have like signs, and pulling them apart takes work`,
        ],
        correctAnswer: 2,
        explanation: r`A positive U = kq₁q₂/r needs a positive product of charges, so the beads have like signs: work was done to push them together, and released they fly apart. Both unlike-sign answers belong to a negative U. Saying a like pair takes work to separate mixes it up with a bound, unlike pair.`,
      },
      {
        question: r`Two ions held a fixed distance apart have an electric potential energy of +3.0 × 10⁻¹⁹ J. One ion is swapped for an ion with the same charge magnitude but the opposite sign, at the same distance. What is the new potential energy, and what does it mean?`,
        options: [
          r`−3.0 × 10⁻¹⁹ J, and the pair is now bound`,
          r`+3.0 × 10⁻¹⁹ J, and the pair still repels`,
          r`−3.0 × 10⁻¹⁹ J, and the pair now repels`,
          r`0 J, and the pair now has no stored energy`,
        ],
        correctAnswer: 0,
        explanation: r`Flipping one sign flips the product q₁q₂, so U = kq₁q₂/r becomes −3.0 × 10⁻¹⁹ J, and a negative U means a bound pair that needs energy added to pull it apart. Keeping +3.0 × 10⁻¹⁹ J ignores the sign change, a negative U never describes a repelling pair, and opposite charges do not cancel the pair's energy to zero.`,
      },
    ],
  },
  [r`Which way does a pair of charges move when it is released?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Two small charged beads on a frictionless air track are released from rest, and a data logger shows their electric potential energy falling from +4.0 μJ toward 0. What is happening?`,
        options: [
          r`They have unlike signs and are moving together`,
          r`They have like signs and are moving together`,
          r`They have unlike signs and are moving apart`,
          r`They have like signs and are moving apart`,
        ],
        correctAnswer: 3,
        explanation: r`A positive U means like signs, and a released pair moves toward lower U, which for a positive U means falling toward 0 as the beads move apart. An unlike pair would have a negative U. Like charges moving together would make U rise, which a released pair never does on its own.`,
      },
      {
        question: r`A positive ion is fixed in place, and a second ion is released from rest nearby. The second ion moves toward the fixed one. What is the second ion's sign, and what is happening to the pair's potential energy?`,
        options: [
          r`Positive, and U is falling toward 0`,
          r`Negative, and U is growing more negative`,
          r`Negative, and U is rising toward 0`,
          r`Positive, and U is rising above its start`,
        ],
        correctAnswer: 1,
        explanation: r`A released pair moves toward lower U. Moving together lowers U only for an unlike pair, where U is negative and grows more negative as r shrinks, so the free ion is negative. A positive ion would be pushed away, with U falling toward 0, and a negative U rising toward 0 would need the ions to separate.`,
      },
    ],
  },
  [r`How is the work done by the electric field related to the change in potential energy?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Two like-charged beads slide apart on a smooth track, and the pair's electric potential energy falls from 8.0 μJ to 3.0 μJ. How much work does the electric field do on the beads?`,
        options: [r`−5.0 μJ`, r`+11 μJ`, r`+5.0 μJ`, r`+3.0 μJ`],
        correctAnswer: 2,
        explanation: r`ΔU = 3.0 − 8.0 = −5.0 μJ, so $W_{\text{field}}$ = −ΔU = +5.0 μJ: when U falls, the field does positive work. −5.0 μJ is ΔU itself, +11 μJ adds the two energies, and +3.0 μJ is just the final U.`,
      },
      {
        question: r`While two charged parts of a sensor are forced closer together, the electric field does −0.12 J of work on them. What is the change in their electric potential energy?`,
        options: [r`+0.12 J`, r`−0.12 J`, r`+0.24 J`, r`0 J`],
        correctAnswer: 0,
        explanation: r`$W_{\text{field}}$ = −ΔU, so ΔU = −$W_{\text{field}}$ = −(−0.12 J) = +0.12 J: negative field work means U rises. −0.12 J gives ΔU the field's sign, +0.24 J counts the change twice, and 0 J ignores that the field's work is exactly what changes U.`,
      },
      {
        question: r`A K⁺ ion and a Cl⁻ ion start with an electric potential energy of −4.0 × 10⁻¹⁹ J. As they drift closer, the electric field does +2.0 × 10⁻¹⁹ J of work on them. What is their potential energy afterward?`,
        options: [r`−2.0 × 10⁻¹⁹ J`, r`+6.0 × 10⁻¹⁹ J`, r`−8.0 × 10⁻¹⁹ J`, r`−6.0 × 10⁻¹⁹ J`],
        correctAnswer: 3,
        explanation: r`ΔU = −$W_{\text{field}}$ = −2.0 × 10⁻¹⁹ J, so $U_{\text{final}}$ = −4.0 × 10⁻¹⁹ − 2.0 × 10⁻¹⁹ = −6.0 × 10⁻¹⁹ J, more negative as the unlike pair closes in. −2.0 × 10⁻¹⁹ J adds the field's work to U instead of subtracting it, +6.0 × 10⁻¹⁹ J loses the sign, and −8.0 × 10⁻¹⁹ J doubles the starting energy.`,
      },
      {
        question: r`Two like-charged droplets in a spray drift apart, and the electric field does +0.30 J of work on them. Afterward their electric potential energy is 0.10 J. What was it at the start?`,
        options: [r`−0.20 J`, r`0.40 J`, r`0.30 J`, r`0.20 J`],
        correctAnswer: 1,
        explanation: r`ΔU = −$W_{\text{field}}$ = −0.30 J, so $U_{\text{initial}}$ = $U_{\text{final}}$ − ΔU = 0.10 − (−0.30) = 0.40 J: U fell by 0.30 J while the field did positive work. −0.20 J subtracts the work from the final U, 0.30 J reports the work itself, and 0.20 J subtracts the final U from the work.`,
      },
      {
        question: r`As a charged probe moves near a fixed charge, the electric potential energy of the system drops from 2.4 × 10⁻⁷ J to 6.0 × 10⁻⁸ J. How much work does the electric field do?`,
        options: [r`−1.8 × 10⁻⁷ J`, r`−3.6 × 10⁻⁷ J`, r`+3.0 × 10⁻⁷ J`, r`+1.8 × 10⁻⁷ J`],
        correctAnswer: 3,
        explanation: r`Rewrite 6.0 × 10⁻⁸ J as 0.60 × 10⁻⁷ J: ΔU = (0.60 − 2.4) × 10⁻⁷ = −1.8 × 10⁻⁷ J, so $W_{\text{field}}$ = −ΔU = +1.8 × 10⁻⁷ J. −1.8 × 10⁻⁷ J is ΔU itself, −3.6 × 10⁻⁷ J subtracts the front numbers without matching the powers, and +3.0 × 10⁻⁷ J adds the two energies.`,
      },
      {
        question: r`Two gliders on an air track each carry +3.0 μC and are pushed apart by their repulsion from 0.10 m to 0.30 m apart. How much work does the electric field do on them? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`+0.54 J`, r`−0.54 J`, r`+0.27 J`, r`+1.08 J`],
        correctAnswer: 0,
        explanation: r`$U_i$ = (9.0 × 10⁹)(3.0 × 10⁻⁶)²/0.10 = 0.81 J and $U_f$ = 0.081/0.30 = 0.27 J, so ΔU = −0.54 J and $W_{\text{field}}$ = −ΔU = +0.54 J. −0.54 J is ΔU itself, +0.27 J is the final U, and +1.08 J adds the two energies.`,
      },
    ],
  },
  [r`How much work do you do moving a charge slowly, with no change in its kinetic energy?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A lab apparatus slowly pushes two protons closer together, raising their electric potential energy by 3.0 × 10⁻¹⁴ J. How much work do the apparatus and the field each do?`,
        options: [
          r`Apparatus −3.0 × 10⁻¹⁴ J; field +3.0 × 10⁻¹⁴ J`,
          r`Apparatus +3.0 × 10⁻¹⁴ J; field −3.0 × 10⁻¹⁴ J`,
          r`Apparatus +3.0 × 10⁻¹⁴ J; field +3.0 × 10⁻¹⁴ J`,
          r`Apparatus +6.0 × 10⁻¹⁴ J; field −3.0 × 10⁻¹⁴ J`,
        ],
        correctAnswer: 1,
        explanation: r`Moving slowly, the outside agent does W = +ΔU = +3.0 × 10⁻¹⁴ J and the field does $W_{\text{field}}$ = −ΔU = −3.0 × 10⁻¹⁴ J, equal and opposite. Swapping the signs gives the field the agent's work, giving both the same sign forgets that they are opposite, and doubling the agent's work counts the change twice.`,
      },
      {
        question: r`A micromanipulator eases a charged bead toward a like-charged bead without speeding it up, and the electric field does −0.050 J of work during the move. How much work does the micromanipulator do?`,
        options: [r`−0.050 J`, r`0 J`, r`+0.050 J`, r`+0.10 J`],
        correctAnswer: 2,
        explanation: r`With no change in kinetic energy, $W_{\text{you}}$ = +ΔU and $W_{\text{field}}$ = −ΔU, so the two works are equal and opposite: the micromanipulator does +0.050 J. −0.050 J gives it the field's sign, 0 J confuses no change in kinetic energy with no work, and +0.10 J counts the energy twice.`,
      },
      {
        question: r`Two oppositely charged beads have an electric potential energy of −0.30 J. A student slowly pulls them partway apart, doing +0.10 J of work. What is their potential energy now?`,
        options: [r`−0.40 J`, r`+0.10 J`, r`+0.20 J`, r`−0.20 J`],
        correctAnswer: 3,
        explanation: r`$W_{\text{you}}$ = +ΔU, so ΔU = +0.10 J and $U_{\text{final}}$ = −0.30 + 0.10 = −0.20 J, still negative but closer to zero. −0.40 J subtracts the work as if it were the field's, +0.10 J reports the work as the final U, and +0.20 J drops the sign of the starting U.`,
      },
      {
        question: r`A lab assistant slowly brings a +6.0 nC charge from 30 cm to 10 cm away from a fixed +5.0 nC charge. How much work does she do? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`+1.8 × 10⁻⁶ J`, r`−1.8 × 10⁻⁶ J`, r`+1.8 × 10⁻⁸ J`, r`+2.7 × 10⁻⁶ J`],
        correctAnswer: 0,
        explanation: r`In meters, $U_i$ = (9.0 × 10⁹)(6.0 × 10⁻⁹)(5.0 × 10⁻⁹)/0.30 = 9.0 × 10⁻⁷ J and $U_f$ = (2.7 × 10⁻⁷)/0.10 = 2.7 × 10⁻⁶ J, so $W_{\text{you}}$ = ΔU = +1.8 × 10⁻⁶ J. −1.8 × 10⁻⁶ J is the field's work, +1.8 × 10⁻⁸ J leaves the distances in centimeters, and +2.7 × 10⁻⁶ J is the final U.`,
      },
      {
        question: r`In an ion-beam lab, an operator slowly guides a +2.0 μC pellet in from very far away until it rests 0.15 m from a fixed +3.0 μC pellet. How much work does the operator do? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`+2.4 J`, r`+0.36 J`, r`−0.36 J`, r`+0.054 J`],
        correctAnswer: 1,
        explanation: r`Far away U = 0, so $W_{\text{you}}$ = ΔU = $U_{\text{final}}$ = (9.0 × 10⁹)(2.0 × 10⁻⁶)(3.0 × 10⁻⁶)/0.15 = 0.054/0.15 = +0.36 J. +2.4 J divides by r², −0.36 J is the field's work, and +0.054 J forgets to divide by the distance.`,
      },
      {
        question: r`Slowly pushing two like-charged beads from a separation r to r/2 takes work W. How much work does it take to push them on from r/2 to r/4?`,
        options: [r`W`, r`4W`, r`W/2`, r`2W`],
        correctAnswer: 3,
        explanation: r`$W_{\text{you}}$ = ΔU with U = kq²/r. From r to r/2, U goes from kq²/r to 2kq²/r, so W = kq²/r. From r/2 to r/4, U goes from 2kq²/r to 4kq²/r, a rise of 2kq²/r = 2W. W assumes each halving costs the same, 4W squares the factor as for a force, and W/2 has the trend backward.`,
      },
    ],
  },
  [r`How do the potential energy and the force between two charges change when their separation is halved?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Two charged spheres on a balance have an electric potential energy of 0.90 J and repel each other with a force of 2.7 N. Their separation is tripled. What are the new potential energy and force?`,
        options: [r`0.30 J and 0.90 N`, r`0.10 J and 0.30 N`, r`0.30 J and 0.30 N`, r`0.10 J and 0.90 N`],
        correctAnswer: 2,
        explanation: r`U ∝ 1/r, so tripling r gives 0.90/3 = 0.30 J; F ∝ 1/r², so the force drops to 2.7/9 = 0.30 N. 0.90 N divides the force by only 3, as for U, 0.10 J divides U by 9, as for the force, and 0.10 J with 0.90 N swaps the two rules.`,
      },
      {
        question: r`Two like charges are pushed closer until their electric potential energy has gone from 2.0 μJ to 8.0 μJ. By what factor has the force between them changed?`,
        options: [r`4 times as large`, r`16 times as large`, r`2 times as large`, r`8 times as large`],
        correctAnswer: 1,
        explanation: r`U ∝ 1/r, so a fourfold rise in U means r is now a quarter of what it was. F ∝ 1/r², so the force grows by 4² = 16. 4 times treats the force like U, 2 times takes a square root instead of squaring, and 8 times multiplies by 2 × 4 instead of squaring.`,
      },
      {
        question: r`The attractive force between two ions in a solution model drops to one-ninth of its value as the ions move apart. By what factor does the pair's electric potential energy change?`,
        options: [r`one-third as large`, r`one-ninth as large`, r`1/81 as large`, r`three times as large`],
        correctAnswer: 0,
        explanation: r`F ∝ 1/r², so a force one-ninth as large means r has tripled. U ∝ 1/r, so U is one-third as large, still negative but closer to zero. One-ninth treats U like the force, 1/81 squares the force factor again, and three times as large has the trend backward.`,
      },
      {
        question: r`In a computer model of a salt crystal, a cation and an anion 0.50 nm apart have an electric potential energy of −4.0 × 10⁻¹⁹ J. The model then squeezes them to 0.20 nm apart. What is their potential energy now?`,
        options: [r`−1.6 × 10⁻¹⁹ J`, r`−2.5 × 10⁻¹⁸ J`, r`+1.0 × 10⁻¹⁸ J`, r`−1.0 × 10⁻¹⁸ J`],
        correctAnswer: 3,
        explanation: r`U ∝ 1/r, and 0.50/0.20 = 2.5, so U becomes 2.5 × (−4.0 × 10⁻¹⁹ J) = −1.0 × 10⁻¹⁸ J, more negative as the unlike pair closes in. −1.6 × 10⁻¹⁹ J multiplies by 0.4, turning the ratio upside down, −2.5 × 10⁻¹⁸ J uses the square of the ratio as for a force, and the positive value loses the sign.`,
      },
      {
        question: r`Two like-charged beads start 0.10 m apart and are released. By the time their electric potential energy has dropped from 6.0 μJ to 1.5 μJ, how far apart are they?`,
        options: [r`0.20 m`, r`0.025 m`, r`0.40 m`, r`1.6 m`],
        correctAnswer: 2,
        explanation: r`U ∝ 1/r, so U falling to a quarter means r has grown four times: 4 × 0.10 m = 0.40 m. 0.20 m treats U as going as 1/r², 0.025 m divides the distance by 4 instead of multiplying, and 1.6 m multiplies by 16.`,
      },
      {
        question: r`In a torsion balance, two charged spheres 0.60 m apart have an electric potential energy of 0.24 J and a force of 0.40 N between them. They are moved to 0.20 m apart. What are the new potential energy and force?`,
        options: [r`0.72 J and 3.6 N`, r`0.72 J and 1.2 N`, r`2.2 J and 3.6 N`, r`0.080 J and 0.044 N`],
        correctAnswer: 0,
        explanation: r`The separation becomes one-third as large, so U ∝ 1/r triples to 0.72 J and F ∝ 1/r² grows nine times to 3.6 N. 1.2 N triples the force as if it were U, 2.2 J multiplies U by 9 as if it were the force, and 0.080 J with 0.044 N divides by 3 and 9 instead of multiplying.`,
      },
    ],
  },
  [r`How do you find the electric potential energy of three or more charges?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A sculpture of three small charged balls, each +1.0 nC, forms a triangle in which every ball is 0.10 m from both others. How much work did it take in total to bring the balls in from far apart? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`9.0 × 10⁻⁸ J`, r`1.8 × 10⁻⁷ J`, r`2.7 × 10⁻⁷ J`, r`5.4 × 10⁻⁷ J`],
        correctAnswer: 2,
        explanation: r`Three charges make three pairs, each with U = (9.0 × 10⁹)(1.0 × 10⁻⁹)²/0.10 = 9.0 × 10⁻⁸ J, so the total, which equals the work to assemble them, is 3 × 9.0 × 10⁻⁸ = 2.7 × 10⁻⁷ J. 9.0 × 10⁻⁸ J counts one pair, 1.8 × 10⁻⁷ J leaves out a pair, and 5.4 × 10⁻⁷ J counts every pair twice.`,
      },
      {
        question: r`Three charged beads are glued to a sheet: +4.0 nC at the corner of a right angle, +3.0 nC 0.30 m along one leg, and −2.0 nC 0.40 m along the other leg, so the last two are 0.50 m apart. What is the energy of the whole arrangement? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`6.5 × 10⁻⁷ J`, r`1.8 × 10⁻⁷ J`, r`2.5 × 10⁻⁷ J`, r`7.2 × 10⁻⁸ J`],
        correctAnswer: 3,
        explanation: r`The three pairs give (9.0 × 10⁹)(4.0 × 10⁻⁹)(3.0 × 10⁻⁹)/0.30 = 3.6 × 10⁻⁷ J, (−7.2 × 10⁻⁸)/0.40 = −1.8 × 10⁻⁷ J and (−5.4 × 10⁻⁸)/0.50 = −1.08 × 10⁻⁷ J, which add to 7.2 × 10⁻⁸ J. 6.5 × 10⁻⁷ J drops the minus signs, and 1.8 × 10⁻⁷ J and 2.5 × 10⁻⁷ J each leave out one pair.`,
      },
      {
        question: r`On a test bench, two +2.0 μC charges are fixed 0.20 m apart. What charge placed at the midpoint between them makes the total electric potential energy of all three zero? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`−0.50 μC`, r`−1.0 μC`, r`+0.50 μC`, r`−2.0 μC`],
        correctAnswer: 0,
        explanation: r`The end pair gives (9.0 × 10⁹)(2.0 × 10⁻⁶)²/0.20 = 0.18 J. The middle charge q makes two pairs at 0.10 m, worth 2(9.0 × 10⁹)(2.0 × 10⁻⁶)q/0.10 = (3.6 × 10⁵)q, so q = −0.18/(3.6 × 10⁵) = −5.0 × 10⁻⁷ C = −0.50 μC. −1.0 μC counts only one of the middle charge's two pairs, +0.50 μC has the wrong sign, and −2.0 μC assumes equal and opposite charges cancel the energy.`,
      },
      {
        question: r`Three small charged pellets, +1.0 μC, +1.0 μC and −1.0 μC, are placed so that each is 0.30 m from the other two. How much work must an outside agent do in total to assemble them slowly from far apart? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`+0.090 J`, r`−0.030 J`, r`+0.030 J`, r`−0.060 J`],
        correctAnswer: 1,
        explanation: r`Each pair has size (9.0 × 10⁹)(1.0 × 10⁻⁶)²/0.30 = 0.030 J. The like pair is +0.030 J and the two unlike pairs are −0.030 J each, so $U_{\text{total}}$ = −0.030 J, and the assembly work equals $U_{\text{total}}$. +0.090 J drops the signs, +0.030 J has the sign backward, and −0.060 J leaves out the like pair.`,
      },
      {
        question: r`Every charge in a three-charge arrangement is doubled, and all the positions stay the same. By what factor does the total electric potential energy change?`,
        options: [r`2 times as large`, r`8 times as large`, r`4 times as large`, r`6 times as large`],
        correctAnswer: 2,
        explanation: r`Each pair energy kq₁q₂/r contains two charges, so doubling every charge multiplies each pair by 2 × 2 = 4, and the sum by 4 as well. 2 times doubles only one charge per pair, 8 times multiplies by 2 once for each of the three charges, and 6 times adds the three pairs' factors of 2.`,
      },
      {
        question: r`A sensor strip holds three charged dots in a row: +4.0 nC, then +4.0 nC 3.0 cm farther along, then −1.0 nC another 3.0 cm along. What is the total electric potential energy of the three dots? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`3.0 × 10⁻⁸ J`, r`3.6 × 10⁻⁶ J`, r`6.6 × 10⁻⁶ J`, r`3.0 × 10⁻⁶ J`],
        correctAnswer: 3,
        explanation: r`In meters the pairs give (1.44 × 10⁻⁷)/0.030 = 4.8 × 10⁻⁶ J for the two +4.0 nC dots, (−3.6 × 10⁻⁸)/0.030 = −1.2 × 10⁻⁶ J for the neighbors +4.0 nC and −1.0 nC, and (−3.6 × 10⁻⁸)/0.060 = −6.0 × 10⁻⁷ J for the end dots, a total of 3.0 × 10⁻⁶ J. 3.0 × 10⁻⁸ J leaves the distances in centimeters, 3.6 × 10⁻⁶ J leaves out the end pair, and 6.6 × 10⁻⁶ J drops the signs.`,
      },
    ],
  },
  // Video 2
  [r`What units must charges and distances be in before they go into $U = kq_1q_2/r$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Two charged metal spheres on a lab bench carry +3.0 μC and +4.0 μC, and their centers are 6.0 cm apart. What is their electric potential energy? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`0.018 J`, r`0.18 J`, r`1.8 J`, r`1.8 × 10⁻⁶ J`],
        correctAnswer: 2,
        explanation: r`With the charges in coulombs and r = 0.060 m, U = (9.0 × 10⁹)(3.0 × 10⁻⁶)(4.0 × 10⁻⁶)/0.060 = 0.108/0.060 = 1.8 J. 0.018 J leaves the distance as 6.0 (centimeters), 0.18 J converts 6.0 cm to 0.60 m, and 1.8 × 10⁻⁶ J treats microcoulombs as nanocoulombs.`,
      },
      {
        question: r`A +2.0 μC charge and a +5.0 μC charge on a model ion trap have an electric potential energy of 0.30 J. How far apart are they, in centimeters? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`3.0 cm`, r`30 cm`, r`0.30 cm`, r`300 cm`],
        correctAnswer: 1,
        explanation: r`r = kq₁q₂/U = (9.0 × 10⁹)(2.0 × 10⁻⁶)(5.0 × 10⁻⁶)/0.30 = 0.090/0.30 = 0.30 m, which is 30 cm. 0.30 cm keeps the number but forgets that the result is in meters, and 3.0 cm and 300 cm slip a power of ten in converting meters to centimeters.`,
      },
      {
        question: r`Two identical charged pith balls hang 0.10 m apart, and their electric potential energy is 9.0 × 10⁻⁶ J. What is the charge on each ball? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`10 nC`, r`100 nC`, r`1.0 nC`, r`10 μC`],
        correctAnswer: 0,
        explanation: r`q² = Ur/k = (9.0 × 10⁻⁶)(0.10)/(9.0 × 10⁹) = 1.0 × 10⁻¹⁶ C², so q = 1.0 × 10⁻⁸ C = 10 nC, since 1 nC = 10⁻⁹ C. 100 nC and 1.0 nC slip a power of ten in the conversion, and 10 μC uses the wrong prefix, since 10 μC is 10⁻⁵ C.`,
      },
      {
        question: r`On a microchip, a −4.0 nC charge and an unknown charge are 2.0 mm apart, and their electric potential energy is +3.6 × 10⁻⁵ J. What is the unknown charge? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`+2.0 nC`, r`−2.0 μC`, r`−20 nC`, r`−2.0 nC`],
        correctAnswer: 3,
        explanation: r`With r = 2.0 × 10⁻³ m, q₂ = Ur/(kq₁) = (3.6 × 10⁻⁵)(2.0 × 10⁻³)/((9.0 × 10⁹)(−4.0 × 10⁻⁹)) = (7.2 × 10⁻⁸)/(−36) = −2.0 × 10⁻⁹ C = −2.0 nC; a positive U with a negative partner means a negative charge. +2.0 nC loses the sign, −2.0 μC leaves the distance in millimeters, and −20 nC converts 2.0 mm to 0.020 m.`,
      },
      {
        question: r`Two charged ink droplets in a printer head carry +5.0 nC and +2.0 nC and are 0.30 m apart. What is their electric potential energy in microjoules? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`3.0 × 10⁵ μJ`, r`0.30 μJ`, r`3.0 μJ`, r`0.030 μJ`],
        correctAnswer: 1,
        explanation: r`U = (9.0 × 10⁹)(5.0 × 10⁻⁹)(2.0 × 10⁻⁹)/0.30 = (9.0 × 10⁻⁸)/0.30 = 3.0 × 10⁻⁷ J, and since 1 μJ = 10⁻⁶ J that is 0.30 μJ. 3.0 × 10⁵ μJ treats nanocoulombs as microcoulombs, and 3.0 μJ and 0.030 μJ slip a power of ten in converting to microjoules.`,
      },
      {
        question: r`A charged sphere carrying +2.0 μC and a dust speck carrying +3.0 nC are 1.5 cm apart. What is their electric potential energy? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`3.6 × 10⁻³ J`, r`3.6 J`, r`3.6 × 10⁻⁵ J`, r`3.6 × 10⁻⁶ J`],
        correctAnswer: 0,
        explanation: r`In SI units, U = (9.0 × 10⁹)(2.0 × 10⁻⁶)(3.0 × 10⁻⁹)/0.015 = (5.4 × 10⁻⁵)/0.015 = 3.6 × 10⁻³ J. 3.6 J treats both charges as microcoulombs, 3.6 × 10⁻⁵ J leaves the distance in centimeters, and 3.6 × 10⁻⁶ J treats both charges as nanocoulombs.`,
      },
    ],
  },
  [r`How do you find the change in a pair's potential energy when the charges move?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Two charged pucks on an air table carry +4.0 μC and +5.0 μC and drift from 0.20 m apart to 0.50 m apart. What is the change in their electric potential energy? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`+0.36 J`, r`−0.54 J`, r`+0.54 J`, r`+1.26 J`],
        correctAnswer: 1,
        explanation: r`kq₁q₂ = (9.0 × 10⁹)(4.0 × 10⁻⁶)(5.0 × 10⁻⁶) = 0.18 J·m, so $U_i$ = 0.18/0.20 = 0.90 J and $U_f$ = 0.18/0.50 = 0.36 J, giving ΔU = 0.36 − 0.90 = −0.54 J. +0.36 J reports the final U, +0.54 J subtracts in the wrong order, and +1.26 J adds the two energies.`,
      },
      {
        question: r`Two +3.0 μC charges sit on insulating carts 0.90 m apart. The carts are pushed together until the pair's electric potential energy has risen by 0.18 J. How far apart are the carts now? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`0.45 m`, r`0.52 m`, r`0.30 m`, r`2.7 m`],
        correctAnswer: 2,
        explanation: r`$U_i$ = (9.0 × 10⁹)(3.0 × 10⁻⁶)²/0.90 = 0.081/0.90 = 0.090 J, so $U_f$ = $U_i$ + ΔU = 0.27 J and r = 0.081/0.27 = 0.30 m. 0.45 m treats the change of 0.18 J as the final U, 0.52 m treats U as going as 1/r², and 2.7 m has U growing with distance.`,
      },
      {
        question: r`Two charged toner grains in a copier carry +3.0 nC and +2.0 nC and are pushed from 6.0 cm apart to 3.0 cm apart. What is the change in their electric potential energy? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`+1.8 × 10⁻⁶ J`, r`−9.0 × 10⁻⁷ J`, r`+9.0 × 10⁻⁹ J`, r`+9.0 × 10⁻⁷ J`],
        correctAnswer: 3,
        explanation: r`kq₁q₂ = (9.0 × 10⁹)(3.0 × 10⁻⁹)(2.0 × 10⁻⁹) = 5.4 × 10⁻⁸ J·m, so $U_i$ = (5.4 × 10⁻⁸)/0.060 = 9.0 × 10⁻⁷ J, $U_f$ = (5.4 × 10⁻⁸)/0.030 = 1.8 × 10⁻⁶ J, and ΔU = +9.0 × 10⁻⁷ J. +1.8 × 10⁻⁶ J reports the final U, −9.0 × 10⁻⁷ J subtracts in the wrong order, and +9.0 × 10⁻⁹ J leaves the distances in centimeters.`,
      },
      {
        question: r`A −3.0 μC bead is pulled from 0.27 m away from a +6.0 μC bead out to a very large distance. What is the change in the pair's electric potential energy? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`+0.60 J`, r`0 J`, r`−0.60 J`, r`+2.2 J`],
        correctAnswer: 0,
        explanation: r`$U_i$ = (9.0 × 10⁹)(−3.0 × 10⁻⁶)(6.0 × 10⁻⁶)/0.27 = −0.162/0.27 = −0.60 J and $U_f$ = 0 far away, so ΔU = 0 − (−0.60) = +0.60 J. 0 J reports the final U instead of the change, −0.60 J subtracts in the wrong order, and +2.2 J divides by r².`,
      },
      {
        question: r`A pair of charges with electric potential energy U₀ moves from separation r to separation 3r. What is the change in the pair's potential energy, in terms of U₀?`,
        options: [r`−2U₀/3`, r`U₀/3`, r`+2U₀/3`, r`−8U₀/9`],
        correctAnswer: 0,
        explanation: r`U ∝ 1/r, so at 3r the energy is U₀/3, and ΔU = U₀/3 − U₀ = −2U₀/3. U₀/3 is the final energy rather than the change, +2U₀/3 subtracts in the wrong order, and −8U₀/9 uses 1/r² as for a force.`,
      },
      {
        question: r`In a model of a stretched ionic bond, a +1.0 μC charge and a −4.0 μC charge are pulled from 0.12 m apart to 0.36 m apart. What is the change in their electric potential energy? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`−0.10 J`, r`−0.20 J`, r`+0.20 J`, r`−0.40 J`],
        correctAnswer: 2,
        explanation: r`kq₁q₂ = (9.0 × 10⁹)(1.0 × 10⁻⁶)(−4.0 × 10⁻⁶) = −0.036 J·m, so $U_i$ = −0.036/0.12 = −0.30 J and $U_f$ = −0.036/0.36 = −0.10 J, and ΔU = −0.10 − (−0.30) = +0.20 J. −0.10 J reports the final U, −0.20 J subtracts in the wrong order, and −0.40 J adds the two energies.`,
      },
    ],
  },
  [r`Two like charges are released from rest. How much kinetic energy do they have once they are far apart?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Two identical metal pellets, each carrying +2.0 μC, are released from rest 0.10 m apart in a vacuum. Once they are very far apart, how much kinetic energy does each pellet have? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`0.36 J`, r`0.18 J`, r`0.72 J`, r`3.6 J`],
        correctAnswer: 1,
        explanation: r`The pair's starting energy, (9.0 × 10⁹)(2.0 × 10⁻⁶)²/0.10 = 0.36 J, all becomes kinetic energy, and identical pellets share it equally: 0.18 J each. 0.36 J is the total for both pellets, 0.72 J counts the energy once per pellet, and 3.6 J divides by r².`,
      },
      {
        question: r`An 8.0 g bead carrying +3.0 μC is released from rest 0.27 m from a fixed +4.0 μC charge on a frictionless track. How fast is the bead moving once it is very far away? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`7.1 m/s`, r`100 m/s`, r`50 m/s`, r`10 m/s`],
        correctAnswer: 3,
        explanation: r`The fixed charge cannot move, so the bead gets all of U = (9.0 × 10⁹)(3.0 × 10⁻⁶)(4.0 × 10⁻⁶)/0.27 = 0.108/0.27 = 0.40 J. Then ½(0.0080 kg)v² = 0.40 J gives v² = 100 m²/s² and v = 10 m/s. 7.1 m/s drops the factor of 2, and 100 m/s and 50 m/s forget the square root.`,
      },
      {
        question: r`In a high-vacuum chamber, two specks carrying +1.0 μC and +3.0 μC are released from rest. Far apart, their total kinetic energy is 0.27 J. How far apart did they start? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`0.050 m`, r`0.32 m`, r`0.10 m`, r`10 m`],
        correctAnswer: 2,
        explanation: r`Far apart all of the starting U has become kinetic energy, so kq₁q₂/r = 0.27 J and r = (9.0 × 10⁹)(1.0 × 10⁻⁶)(3.0 × 10⁻⁶)/0.27 = 0.027/0.27 = 0.10 m. 0.050 m assumes each speck ends with 0.27 J, 0.32 m solves as if U went as 1/r², and 10 m turns the ratio upside down.`,
      },
      {
        question: r`Two charged aerosol particles carrying +4.0 nC and +5.0 nC are released from rest 3.0 cm apart. What is their total kinetic energy once they are very far apart? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`6.0 × 10⁻⁶ J`, r`6.0 × 10⁻⁸ J`, r`3.0 × 10⁻⁶ J`, r`2.0 × 10⁻⁴ J`],
        correctAnswer: 0,
        explanation: r`Far apart all of the starting U is kinetic energy: (9.0 × 10⁹)(4.0 × 10⁻⁹)(5.0 × 10⁻⁹)/0.030 = (1.8 × 10⁻⁷)/0.030 = 6.0 × 10⁻⁶ J in total. 6.0 × 10⁻⁸ J leaves the distance in centimeters, 3.0 × 10⁻⁶ J is only half the total, and 2.0 × 10⁻⁴ J divides by r².`,
      },
      {
        question: r`Two like-charged beads released from rest a distance r apart end up far apart with total kinetic energy K. If the same beads are instead released from rest r/2 apart, what total kinetic energy do they end up with?`,
        options: [r`Four times as much`, r`Twice as much`, r`Half as much`, r`The same amount`],
        correctAnswer: 1,
        explanation: r`The final kinetic energy equals the starting U = kq₁q₂/r, and halving r doubles U, so the beads end with twice as much kinetic energy, 2K. Four times as much uses 1/r² as for a force, half as much has the trend backward, and the same amount forgets that the starting separation sets the energy.`,
      },
      {
        question: r`Two identical charged microspheres are released from rest 0.090 m apart, and far apart their total kinetic energy is 0.90 J. What is the charge on each microsphere? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`9.0 μC`, r`2.1 μC`, r`4.2 μC`, r`3.0 μC`],
        correctAnswer: 3,
        explanation: r`All of the starting U becomes kinetic energy, so kq²/r = 0.90 J and q² = (0.90)(0.090)/(9.0 × 10⁹) = 9.0 × 10⁻¹² C², giving q = 3.0 × 10⁻⁶ C = 3.0 μC. 9.0 μC forgets the square root, 4.2 μC treats 0.90 J as each sphere's share, and 2.1 μC uses only half of the 0.90 J.`,
      },
    ],
  },
  [r`What is the method for the total potential energy of several charges?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A student's spreadsheet for a cluster of point charges has one row per pair, and the complete list has 21 rows. How many charges are in the cluster?`,
        options: [r`6 charges`, r`7 charges`, r`42 charges`, r`21 charges`],
        correctAnswer: 1,
        explanation: r`N charges make N(N − 1)/2 pairs, and 7 × 6/2 = 21, so the cluster has 7 charges. 6 charges would make only 15 pairs, 42 doubles the row count instead of solving N(N − 1)/2 = 21, and 21 counts one charge per row.`,
      },
      {
        question: r`Four charged beads, each +1.0 nC, are fixed at the corners of a regular tetrahedron, so every bead is 0.10 m from each of the other three. What is the total electric potential energy? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`3.6 × 10⁻⁷ J`, r`2.7 × 10⁻⁷ J`, r`5.4 × 10⁻⁷ J`, r`1.1 × 10⁻⁶ J`],
        correctAnswer: 2,
        explanation: r`Four charges make 4 × 3/2 = 6 pairs, each worth (9.0 × 10⁹)(1.0 × 10⁻⁹)²/0.10 = 9.0 × 10⁻⁸ J, so the total is 6 × 9.0 × 10⁻⁸ = 5.4 × 10⁻⁷ J. 3.6 × 10⁻⁷ J counts only 4 pairs, 2.7 × 10⁻⁷ J only 3, and 1.1 × 10⁻⁶ J counts 12 pairs, each one twice.`,
      },
      {
        question: r`At the corners of a regular tetrahedron with 0.30 m edges sit two +2.0 nC charges and two −2.0 nC charges. What is the total electric potential energy of the four? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`−2.4 × 10⁻⁷ J`, r`+7.2 × 10⁻⁷ J`, r`0 J in total`, r`−4.8 × 10⁻⁷ J`],
        correctAnswer: 0,
        explanation: r`The 6 pairs each have size (9.0 × 10⁹)(2.0 × 10⁻⁹)²/0.30 = 1.2 × 10⁻⁷ J. The two like pairs (the two positives, and the two negatives) are positive and the four unlike pairs negative, so U = (2 − 4)(1.2 × 10⁻⁷) = −2.4 × 10⁻⁷ J. +7.2 × 10⁻⁷ J drops the signs, 0 J assumes equal numbers of positive and negative charges cancel, and −4.8 × 10⁻⁷ J leaves out the two like pairs.`,
      },
      {
        question: r`Three +1.0 μC charges are fixed at the corners of an equilateral triangle with 0.30 m sides. How much work does it take to bring a fourth +1.0 μC charge slowly from very far away to a point 0.30 m from each of the three? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`0.030 J`, r`0.18 J`, r`0.090 J`, r`0.12 J`],
        correctAnswer: 2,
        explanation: r`Each pair 0.30 m apart has U = (9.0 × 10⁹)(1.0 × 10⁻⁶)²/0.30 = 0.030 J. The fourth charge creates 3 new pairs, so the work is the rise in U, 3 × 0.030 = 0.090 J. 0.030 J counts one new pair, 0.18 J is the total of all 6 pairs including the 3 already there, and 0.12 J counts 4 new pairs.`,
      },
      {
        question: r`A molecular-dynamics program models 10 ions and computes one electric potential energy term for every pair. How many pair terms does it compute?`,
        options: [r`45 terms`, r`90 terms`, r`100 terms`, r`55 terms`],
        correctAnswer: 0,
        explanation: r`N(N − 1)/2 = 10 × 9/2 = 45 pairs, each counted once. 90 counts every pair twice, 100 pairs each ion with every ion including itself, and 55 uses N(N + 1)/2, which adds 10 terms pairing an ion with itself.`,
      },
      {
        question: r`Three +2.0 nC charges and one −1.0 nC charge are fixed so that every charge is 0.18 m from each of the other three. What is the total electric potential energy? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`9.0 × 10⁻⁷ J`, r`6.0 × 10⁻⁷ J`, r`1.0 × 10⁻⁷ J`, r`3.0 × 10⁻⁷ J`],
        correctAnswer: 3,
        explanation: r`The 3 pairs of +2.0 nC charges each give (9.0 × 10⁹)(4.0 × 10⁻¹⁸)/0.18 = 2.0 × 10⁻⁷ J, and the 3 pairs with the −1.0 nC charge each give (−1.8 × 10⁻⁸)/0.18 = −1.0 × 10⁻⁷ J, so the total is 6.0 × 10⁻⁷ − 3.0 × 10⁻⁷ = 3.0 × 10⁻⁷ J. 9.0 × 10⁻⁷ J drops the signs, 6.0 × 10⁻⁷ J leaves out the pairs with the negative charge, and 1.0 × 10⁻⁷ J counts only one pair of each kind.`,
      },
    ],
  },
  [r`How do you add pair energies that are written with different powers of ten?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A lab report lists the pair energies of three charged pellets as 1.2 × 10⁻⁵ J, −3.0 × 10⁻⁶ J and −3.0 × 10⁻⁶ J. What do they add up to?`,
        options: [r`1.8 × 10⁻⁵ J`, r`−4.8 × 10⁻⁶ J`, r`6.0 × 10⁻⁵ J`, r`6.0 × 10⁻⁶ J`],
        correctAnswer: 3,
        explanation: r`Rewrite 1.2 × 10⁻⁵ J as 12 × 10⁻⁶ J: (12 − 3.0 − 3.0) × 10⁻⁶ = 6.0 × 10⁻⁶ J. 1.8 × 10⁻⁵ J adds the sizes and drops the signs, −4.8 × 10⁻⁶ J subtracts the front numbers without matching the powers, and 6.0 × 10⁻⁵ J puts the result on the wrong power.`,
      },
      {
        question: r`For three ions in a model, the pair energies are 9.0 × 10⁻⁸ J, −2.4 × 10⁻⁷ J and −1.5 × 10⁻⁷ J. What is the total, which is also the work needed to assemble them?`,
        options: [r`−3.0 × 10⁻⁷ J`, r`+4.8 × 10⁻⁷ J`, r`+5.1 × 10⁻⁸ J`, r`−3.0 × 10⁻⁸ J`],
        correctAnswer: 0,
        explanation: r`Rewrite 9.0 × 10⁻⁸ J as 0.90 × 10⁻⁷ J: (0.90 − 2.4 − 1.5) × 10⁻⁷ = −3.0 × 10⁻⁷ J. +4.8 × 10⁻⁷ J adds the sizes and drops the signs, +5.1 × 10⁻⁸ J subtracts the front numbers without matching the powers, and −3.0 × 10⁻⁸ J slips a power of ten at the end.`,
      },
      {
        question: r`The six pair energies of a four-charge cluster are +5.0 × 10⁻⁴ J, three of −2.0 × 10⁻⁵ J each, and two of −1.0 × 10⁻⁵ J each. What is the cluster's total?`,
        options: [r`5.8 × 10⁻⁴ J`, r`4.2 × 10⁻⁴ J`, r`−3.0 × 10⁻⁵ J`, r`4.2 × 10⁻⁵ J`],
        correctAnswer: 1,
        explanation: r`In units of 10⁻⁵ J the terms are +50, −2.0 three times and −1.0 twice, so the total is (50 − 6.0 − 2.0) × 10⁻⁵ = 42 × 10⁻⁵ = 4.2 × 10⁻⁴ J. 5.8 × 10⁻⁴ J adds the sizes and drops the signs, −3.0 × 10⁻⁵ J uses 5.0 instead of 50 for the first term, and 4.2 × 10⁻⁵ J slips a power of ten at the end.`,
      },
      {
        question: r`A student adds two pair energies, 3.0 × 10⁻⁷ J and −4.0 × 10⁻⁸ J, by first writing both with the power 10⁻⁸. Which line of working is correct?`,
        options: [
          r`0.30 × 10⁻⁸ − 4.0 × 10⁻⁸ = −3.7 × 10⁻⁸ J`,
          r`3.0 × 10⁻⁸ − 4.0 × 10⁻⁸ = −1.0 × 10⁻⁸ J`,
          r`30 × 10⁻⁸ − 4.0 × 10⁻⁸ = 26 × 10⁻⁸ J`,
          r`300 × 10⁻⁸ − 4.0 × 10⁻⁸ = 296 × 10⁻⁸ J`,
        ],
        correctAnswer: 2,
        explanation: r`3.0 × 10⁻⁷ is 30 × 10⁻⁸, since lowering the power by one multiplies the front number by 10, so the sum is (30 − 4.0) × 10⁻⁸ = 26 × 10⁻⁸ = 2.6 × 10⁻⁷ J. The line with 0.30 moves the decimal the wrong way, the line with 3.0 ignores the different powers, and the line with 300 moves the decimal two places.`,
      },
      {
        question: r`As two charges are pushed together, their electric potential energy goes from 6.0 × 10⁻⁷ J to 1.5 × 10⁻⁶ J. What is the change ΔU?`,
        options: [r`−4.5 × 10⁻⁶ J`, r`+2.1 × 10⁻⁶ J`, r`+9.0 × 10⁻⁶ J`, r`+9.0 × 10⁻⁷ J`],
        correctAnswer: 3,
        explanation: r`Rewrite 1.5 × 10⁻⁶ J as 15 × 10⁻⁷ J: ΔU = (15 − 6.0) × 10⁻⁷ = 9.0 × 10⁻⁷ J. −4.5 × 10⁻⁶ J subtracts 1.5 − 6.0 without matching the powers, +2.1 × 10⁻⁶ J adds the two energies, and +9.0 × 10⁻⁶ J puts the result on the wrong power.`,
      },
      {
        question: r`A report lists one pair energy as 2.4 μJ and another as −600 nJ. What is the total of the two, in microjoules?`,
        options: [r`1.8 μJ`, r`−3.6 μJ`, r`2.34 μJ`, r`3.0 μJ`],
        correctAnswer: 0,
        explanation: r`600 nJ = 6.0 × 10⁻⁷ J = 0.60 μJ, so the total is 2.4 − 0.60 = 1.8 μJ. −3.6 μJ reads 600 nJ as 6.0 μJ, 2.34 μJ reads it as 0.060 μJ, and 3.0 μJ adds the sizes and drops the minus sign.`,
      },
    ],
  },
  [r`What does a positive total potential energy for a group of charges mean?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Three charges fixed in place have a total electric potential energy of +2.0 μJ. If an outside agent slowly pulls all three far apart from one another, how much work does the agent do in total?`,
        options: [
          r`+2.0 μJ, since the group is bound`,
          r`−2.0 μJ, since the group is not bound`,
          r`+2.0 μJ, since separating always takes work`,
          r`0 J, since the charges' signs cancel out`,
        ],
        correctAnswer: 1,
        explanation: r`Slowly separating the group takes W = ΔU = 0 − (+2.0 μJ) = −2.0 μJ: a positive total means the repulsions win, so the group is not bound and the field pushes it apart. A bound group has a negative total, and separating a group takes positive work only when its total is negative. Nothing here makes the charges' signs cancel, and the total is not zero.`,
      },
      {
        question: r`Each arrangement below uses charges of size q or 2q, with neighboring charges a distance d apart. Which arrangement has a positive total electric potential energy?`,
        options: [
          r`+q, +q and −q on a triangle with all sides d`,
          r`+q, −q and −q on a triangle with all sides d`,
          r`+2q, +2q and −q in a row, each d from the next`,
          r`+q, −q and +q in a row, each d from the next`,
        ],
        correctAnswer: 2,
        explanation: r`Work out each sum in units of kq²/d. The row +2q, +2q, −q gives +4 − 2 − 1 = +1, so its repulsions outweigh its attractions and the total is positive. The row +q, −q, +q gives −1 − 1 + 0.5 = −1.5, and each triangle has one like pair and two unlike pairs, giving +1 − 1 − 1 = −1.`,
      },
    ],
  },
  [r`What are the common traps in electric potential energy problems?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A student finds the potential energy of a +4.0 μC charge and a −1.0 μC charge 0.20 m apart by writing U = k(4.0 μC)(−1.0 μC)/(0.20 m)² = −0.90 J. Which trap did she fall into? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [
          r`Reporting the final U instead of the change`,
          r`Dropping the sign of a negative charge`,
          r`Dividing by r squared instead of by r`,
          r`Giving the field's work the same sign as hers`,
        ],
        correctAnswer: 2,
        explanation: r`U = kq₁q₂/r divides by r once, so the right value is (9.0 × 10⁹)(4.0 × 10⁻⁶)(−1.0 × 10⁻⁶)/0.20 = −0.18 J; squaring the 0.20 m borrows Coulomb's law and gives −0.90 J. She kept the minus sign of the negative charge, and she was finding a single U, not a change or a work, so the other traps do not apply.`,
      },
      {
        question: r`Asked for ΔU when a +3.0 μC charge and a −3.0 μC charge move from 0.30 m apart to 0.10 m apart, a student reports −0.81 J. Which trap did the student fall into? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [
          r`Dropping the sign of a negative charge`,
          r`Reporting the final U instead of the change`,
          r`Dividing by r squared instead of by r`,
          r`Leaving out one of the pairs in the sum`,
        ],
        correctAnswer: 1,
        explanation: r`$U_f$ = (9.0 × 10⁹)(3.0 × 10⁻⁶)(−3.0 × 10⁻⁶)/0.10 = −0.81 J is the final energy; with $U_i$ = −0.081/0.30 = −0.27 J, the change is −0.81 − (−0.27) = −0.54 J. The reported value keeps the minus sign, dividing by r² would give −8.1 J, and a two-charge problem has only one pair to include.`,
      },
    ],
  },
}
