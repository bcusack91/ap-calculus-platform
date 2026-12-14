import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the Electrostatics Part 3 video deck (`mcat-es3`):
 * one per review card, keyed by the card's exact front text. Each asks the
 * student to use the card's idea in a new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  // Video 1
  [r`What symbol stands for electric potential energy, and what is its SI unit?`]: {
    question: r`A lab notebook lists four quantities recorded for a pair of fixed charged spheres. Which entry could be the pair's electric potential energy?`,
    options: [
      r`U = 4.5 × 10⁻³ J, with no direction`,
      r`U = 4.5 × 10⁻³ J, directed to the left`,
      r`U = 4.5 × 10⁻³ V, with no direction`,
      r`U = 4.5 × 10⁻³ N, with no direction`,
    ],
    correctAnswer: 0,
    explanation: r`Electric potential energy U is an energy, measured in joules, and it is a scalar: it has a size and a sign but no direction. The entry with a direction treats U like a force or a field. Volts are the unit of electric potential, an energy per charge, and newtons are the unit of force.`,
  },
  [r`Why can a potential energy be defined for the electric force?`]: {
    question: r`An electron is carried from point A to point B near a fixed charge, and the electric field does −3.0 × 10⁻¹⁹ J of work on it. It is then brought back to A along a different, longer route. How much work does the field do over the whole round trip?`,
    options: [
      r`−6.0 × 10⁻¹⁹ J, twice the work of the outward leg`,
      r`+3.0 × 10⁻¹⁹ J, the work of the return leg only`,
      r`Zero, because the trip ends where it started`,
      r`Unknown, because the return route is not given`,
    ],
    correctAnswer: 2,
    explanation: r`The electric force is conservative, so its work depends only on the start and end points. The return leg does +3.0 × 10⁻¹⁹ J whatever route it takes, which cancels the outward −3.0 × 10⁻¹⁹ J for a total of zero. Doubling the outward work ignores that the return runs the other way, "+3.0 × 10⁻¹⁹ J" leaves out the outward leg, and the route cannot matter for a conservative force.`,
  },
  [r`Write the electric potential energy of two point charges.`]: {
    question: r`Two metal spheres on insulating stands carry +4.0 μC and +6.0 μC, and their centers are 0.30 m apart. What is the electric potential energy of the pair? (k = 9.0 × 10⁹ N·m²/C²)`,
    options: [r`2.4 J`, r`0.72 J`, r`−0.72 J`, r`0.065 J`],
    correctAnswer: 1,
    explanation: r`U = kq₁q₂/r = (9.0 × 10⁹)(4.0 × 10⁻⁶)(6.0 × 10⁻⁶)/0.30 = 0.216/0.30 = 0.72 J, positive because both charges are positive. 2.4 J divides by r² as in Coulomb's law. −0.72 J gives a like pair a negative energy, and 0.065 J multiplies by r instead of dividing.`,
  },
  [r`How does $U = kq_1q_2/r$ differ from Coulomb's law in its use of signs?`]: {
    question: r`Charges of +2.0 μC and −3.0 μC are 0.30 m apart. A student reports |F| = 0.60 N for the force between them and U = +0.18 J for their potential energy. Which assessment is correct? (k = 9.0 × 10⁹ N·m²/C²)`,
    options: [
      r`Both are correct, since both use the magnitudes`,
      r`The force is wrong; it should be F = −0.60 N`,
      r`Both are wrong; each needs the signs put in`,
      r`The force is correct; U should be −0.18 J`,
    ],
    correctAnswer: 3,
    explanation: r`Coulomb's law uses magnitudes, so |F| = (9.0 × 10⁹)(6.0 × 10⁻¹²)/(0.30)² = 0.054/0.09 = 0.60 N is right. In U the signs go in: U = (9.0 × 10⁹)(2.0 × 10⁻⁶)(−3.0 × 10⁻⁶)/0.30 = −0.18 J, negative for an unlike pair. Calling both correct drops the sign in U, and the other two answers put a sign into the force magnitude, which Coulomb's law does not use.`,
  },
  [r`Does the electric potential energy of two charges belong to one charge or to the pair?`]: {
    question: r`In an electrostatics demo, a small foam ball with +2.0 μC hangs 0.60 m from a second ball with +3.0 μC. How much electric potential energy is stored in this arrangement in total? (k = 9.0 × 10⁹ N·m²/C²)`,
    options: [
      r`0.18 J, counted once for each of the charges`,
      r`0.045 J, with half assigned to each charge`,
      r`0.090 J, counted once for the pair together`,
      r`0.15 J, from dividing by the separation squared`,
    ],
    correctAnswer: 2,
    explanation: r`U = kq₁q₂/r = (9.0 × 10⁹)(6.0 × 10⁻¹²)/0.60 = 0.090 J, and this energy belongs to the pair, so it is counted once. Counting it once for each charge doubles it to 0.18 J, and 0.045 J reports only half of the pair's energy. 0.15 J divides by r² instead of r.`,
  },
  [r`What does the sign of $U$ tell you about a pair of charges?`]: {
    question: r`Four pairs of ions are each held 0.50 nm apart in a vacuum. For which pair is the electric potential energy negative, so that energy must be added to pull the two ions apart?`,
    options: [r`Mg²⁺ and Cl⁻`, r`Na⁺ and K⁺`, r`Cl⁻ and F⁻`, r`Ca²⁺ and Mg²⁺`],
    correctAnswer: 0,
    explanation: r`Unlike charges give U = kq₁q₂/r < 0, so the Mg²⁺ and Cl⁻ pair is bound and must be given energy to separate. The other three pairs have like signs (two cations or two anions), so their U is positive and, released, they would fly apart. Two negative ions still give a positive U, because the product of two negative charges is positive.`,
  },
  [r`Which way does a pair of charges move when it is released?`]: {
    question: r`A Na⁺ ion and a Cl⁻ ion are released from rest 1.0 nm apart in a vacuum, with no other forces acting. What happens to their separation and to the pair's electric potential energy?`,
    options: [
      r`Separation grows, and U rises toward 0`,
      r`Separation grows, and U falls below 0`,
      r`Separation shrinks, and U rises toward 0`,
      r`Separation shrinks, and U grows more negative`,
    ],
    correctAnswer: 3,
    explanation: r`A released pair moves toward lower U. For an unlike pair U is negative, so lower means more negative, which happens as the ions move together. Moving apart, with U rising toward 0, is what like charges do on release. The answer where the ions close in while U rises toward 0 forgets that a negative U gets lower by growing more negative.`,
  },
  [r`How is the work done by the electric field related to the change in potential energy?`]: {
    question: r`A charged oil droplet moves between two points near a charged plate, and the electric potential energy rises from 2.0 × 10⁻⁶ J to 5.0 × 10⁻⁶ J. How much work does the electric field do on the droplet?`,
    options: [r`+3.0 × 10⁻⁶ J`, r`−3.0 × 10⁻⁶ J`, r`+5.0 × 10⁻⁶ J`, r`−7.0 × 10⁻⁶ J`],
    correctAnswer: 1,
    explanation: r`ΔU = 5.0 × 10⁻⁶ − 2.0 × 10⁻⁶ = +3.0 × 10⁻⁶ J, and $W_{\text{field}}$ = −ΔU = −3.0 × 10⁻⁶ J: when U rises, the field does negative work. +3.0 × 10⁻⁶ J is ΔU itself, the work an outside agent would do, not the field's. +5.0 × 10⁻⁶ J is the final U, and −7.0 × 10⁻⁶ J adds the two energies instead of subtracting.`,
  },
  [r`How much work do you do moving a charge slowly, with no change in its kinetic energy?`]: {
    question: r`A technician slowly pulls a +4.0 μC charge away from a fixed −2.0 μC charge, from 0.20 m apart to 0.60 m apart, so its kinetic energy does not change. How much work does she do? (k = 9.0 × 10⁹ N·m²/C²)`,
    options: [r`+0.24 J`, r`−0.24 J`, r`−0.12 J`, r`+0.48 J`],
    correctAnswer: 0,
    explanation: r`$U_i$ = (9.0 × 10⁹)(4.0 × 10⁻⁶)(−2.0 × 10⁻⁶)/0.20 = −0.36 J and $U_f$ = −0.072/0.60 = −0.12 J, so ΔU = +0.24 J and $W_{\text{you}}$ = +ΔU = +0.24 J. −0.24 J is the field's work, not hers. −0.12 J is the final U, and +0.48 J adds the sizes of the two energies instead of subtracting.`,
  },
  [r`How do the potential energy and the force between two charges change when their separation is halved?`]: {
    question: r`Two ions attract each other with a force of 8.0 × 10⁻¹⁰ N, and the pair's electric potential energy is −6.0 × 10⁻¹⁹ J. The separation between them is doubled. What are the new potential energy and force?`,
    options: [
      r`U = −1.5 × 10⁻¹⁹ J, F = 4.0 × 10⁻¹⁰ N`,
      r`U = −3.0 × 10⁻¹⁹ J, F = 4.0 × 10⁻¹⁰ N`,
      r`U = −3.0 × 10⁻¹⁹ J, F = 2.0 × 10⁻¹⁰ N`,
      r`U = −1.5 × 10⁻¹⁹ J, F = 2.0 × 10⁻¹⁰ N`,
    ],
    correctAnswer: 2,
    explanation: r`U ∝ 1/r, so doubling r halves U to −3.0 × 10⁻¹⁹ J; F ∝ 1/r², so the force drops to a quarter, 2.0 × 10⁻¹⁰ N. Halving the force treats it like U, and quartering U treats it like the force. The answer that quarters U and halves F swaps the two rules.`,
  },
  [r`How do you find the electric potential energy of three or more charges?`]: {
    question: r`On a straight line, a +2.0 μC charge sits at x = 0, a −1.0 μC charge at x = 0.30 m, and another +2.0 μC charge at x = 0.60 m. What is the total electric potential energy of the three charges? (k = 9.0 × 10⁹ N·m²/C²)`,
    options: [r`−0.12 J`, r`+0.18 J`, r`0 J`, r`−0.060 J`],
    correctAnswer: 3,
    explanation: r`There are three pairs. Each +2.0 μC charge with the −1.0 μC charge 0.30 m away gives (9.0 × 10⁹)(−2.0 × 10⁻¹²)/0.30 = −0.060 J, and the two +2.0 μC charges 0.60 m apart give (9.0 × 10⁹)(4.0 × 10⁻¹²)/0.60 = +0.060 J, so the total is −0.060 J. −0.12 J leaves out the pair of end charges, +0.18 J drops the signs, and 0 J uses 0.30 m for the end pair too.`,
  },
  // Video 2
  [r`What units must charges and distances be in before they go into $U = kq_1q_2/r$?`]: {
    question: r`Two tiny electrodes on a microfluidic sensor chip carry +2.0 nC and +3.0 nC, and their centers are 2.0 mm apart. Treating them as point charges, what electric potential energy do they store together? (k = 9.0 × 10⁹ N·m²/C²)`,
    options: [r`2.7 × 10⁻⁸ J`, r`2.7 × 10⁻⁵ J`, r`27 J`, r`2.7 × 10⁻⁶ J`],
    correctAnswer: 1,
    explanation: r`In SI units the charges are 2.0 × 10⁻⁹ C and 3.0 × 10⁻⁹ C and the distance is 2.0 × 10⁻³ m, so U = (9.0 × 10⁹)(6.0 × 10⁻¹⁸)/(2.0 × 10⁻³) = 2.7 × 10⁻⁵ J. 2.7 × 10⁻⁸ J leaves the distance in millimeters, 2.7 × 10⁻⁶ J treats 2.0 mm as 0.020 m, and 27 J treats nanocoulombs as microcoulombs.`,
  },
  [r`How do you find the change in a pair's potential energy when the charges move?`]: {
    question: r`In a particle trap, a +6.0 μC bead and a −2.0 μC bead are drawn from 0.40 m apart to 0.10 m apart. By how much does the electric potential energy of the two beads change? (k = 9.0 × 10⁹ N·m²/C²)`,
    options: [r`+0.81 J`, r`−1.08 J`, r`−0.81 J`, r`−1.35 J`],
    correctAnswer: 2,
    explanation: r`With kq₁q₂ = (9.0 × 10⁹)(6.0 × 10⁻⁶)(−2.0 × 10⁻⁶) = −0.108 J·m, $U_i$ = −0.108/0.40 = −0.27 J and $U_f$ = −0.108/0.10 = −1.08 J, so ΔU = $U_f$ − $U_i$ = −1.08 − (−0.27) = −0.81 J. −1.08 J reports the final U instead of the change, +0.81 J subtracts in the wrong order, and −1.35 J adds the two energies.`,
  },
  [r`Two like charges are released from rest. How much kinetic energy do they have once they are far apart?`]: {
    question: r`Two charged dust grains carrying +3.0 μC and +2.0 μC are held 0.12 m apart in a vacuum chamber and then let go. What is their total kinetic energy once they are very far apart? (k = 9.0 × 10⁹ N·m²/C²)`,
    options: [r`0.45 J`, r`0.23 J`, r`0.90 J`, r`3.8 J`],
    correctAnswer: 0,
    explanation: r`Far apart U = 0, so all of the starting energy becomes kinetic energy: $\text{KE}_{\text{total}}$ = kq₁q₂/r = (9.0 × 10⁹)(6.0 × 10⁻¹²)/0.12 = 0.45 J. 0.23 J is only half of that, 0.90 J counts the pair's energy once for each grain, and 3.8 J divides by r².`,
  },
  [r`What is the method for the total potential energy of several charges?`]: {
    question: r`A simulation of a small ion cluster tracks 5 point charges. How many separate pairwise terms must the program sum to get the cluster's total electric potential energy?`,
    options: [r`5 pairwise terms`, r`10 pairwise terms`, r`20 pairwise terms`, r`25 pairwise terms`],
    correctAnswer: 1,
    explanation: r`Each pair is counted once, and N charges make N(N − 1)/2 pairs: 5 × 4/2 = 10. Five counts the charges instead of the pairs, 20 counts every pair twice (5 × 4), and 25 pairs each charge with itself as well (5²).`,
  },
  [r`How do you add pair energies that are written with different powers of ten?`]: {
    question: r`A worksheet for a cluster of three ions lists its three pairwise terms as 4.5 × 10⁻⁶ J, −6.0 × 10⁻⁷ J and −9.0 × 10⁻⁷ J. What sum belongs on the last line?`,
    options: [r`−1.05 × 10⁻⁶ J`, r`3.0 × 10⁻⁷ J`, r`6.0 × 10⁻⁶ J`, r`3.0 × 10⁻⁶ J`],
    correctAnswer: 3,
    explanation: r`Rewrite with one power first: (45 − 6.0 − 9.0) × 10⁻⁷ = 30 × 10⁻⁷ = 3.0 × 10⁻⁶ J. −1.05 × 10⁻⁶ J subtracts the front numbers as if all three shared the power 10⁻⁷, 6.0 × 10⁻⁶ J adds the sizes and drops the minus signs, and 3.0 × 10⁻⁷ J slips a power of ten at the end.`,
  },
  [r`What does a positive total potential energy for a group of charges mean?`]: {
    question: r`Four groups of charges are each assembled slowly from far apart. Their total electric potential energies are +6.0 μJ, +2.0 μJ, −1.0 μJ and −8.0 μJ. Which group took the most positive total work from outside to assemble?`,
    options: [r`The group with +6.0 μJ`, r`The group with +2.0 μJ`, r`The group with −1.0 μJ`, r`The group with −8.0 μJ`],
    correctAnswer: 0,
    explanation: r`A group's total potential energy equals the work needed to assemble it from far apart, so the +6.0 μJ group took the most positive work: its repulsions outweigh its attractions the most. The −8.0 μJ group has the largest size but is strongly bound, so assembling it took negative work. The +2.0 μJ and −1.0 μJ groups took less.`,
  },
  [r`What are the common traps in electric potential energy problems?`]: {
    question: r`A student pushes two like charges slowly closer together. She finds $U_{\text{initial}}$ = 0.20 J and $U_{\text{final}}$ = 0.60 J, then reports that the electric field did +0.40 J of work. Which common trap did she fall into?`,
    options: [
      r`Reporting the final U instead of the change`,
      r`Dropping the sign of a negative charge`,
      r`Giving the field's work the same sign as hers`,
      r`Dividing by r² instead of by r`,
    ],
    correctAnswer: 2,
    explanation: r`ΔU = 0.60 − 0.20 = +0.40 J, so her own work is +0.40 J but the field's is $W_{\text{field}}$ = −ΔU = −0.40 J: she gave the field her sign. She subtracted the two energies correctly, so she did not report the final U, and like charges with no negative sign leave none to drop. No distance enters this last step, so dividing by r² plays no part.`,
  },
  // Video 3
  [r`What symbol stands for electric potential, and what is its SI unit?`]: {
    question: r`A charge of +2.0 μC placed at point A has an electric potential energy of 6.0 μJ. Which line correctly records the electric potential at A?`,
    options: [
      r`V = 3.0 V, since 1 V = 1 J/C`,
      r`V = 12 V, since 1 V = 1 J·C`,
      r`V = 3.0 J, since V is an energy`,
      r`V = 0.33 V, since 1 V = 1 C/J`,
    ],
    correctAnswer: 0,
    explanation: r`Potential V is energy per charge, measured in volts with 1 V = 1 J/C, so V = 6.0 μJ ÷ 2.0 μC = 3.0 V. The 12 V line multiplies energy by charge, and the 0.33 V line divides charge by energy. Writing the answer in joules confuses the potential with the potential energy.`,
  },
  [r`What is an electron-volt, and how many joules is it?`]: {
    question: r`An electron that crosses a potential difference of 1 V gains or loses exactly 1 eV of energy. Which of these also gains or loses exactly 1 eV?`,
    options: [
      r`An alpha particle (+2e) crossing a difference of 1 V`,
      r`A proton crossing a potential difference of 1 V`,
      r`A 1 C charge crossing a potential difference of 1 V`,
      r`An electron crossing a difference of 1.6 × 10⁻¹⁹ V`,
    ],
    correctAnswer: 1,
    explanation: r`One electron-volt is the energy a charge of size e gains or loses across 1 V, and a proton carries charge e, so it also gains or loses 1 eV (1.6 × 10⁻¹⁹ J). The alpha particle has charge 2e, so it gets 2 eV. A 1 C charge across 1 V gets 1 J, which is about 6 × 10¹⁸ eV. An electron across only 1.6 × 10⁻¹⁹ V gets a tiny fraction of an eV, because the conversion factor belongs to the energy, not the voltage.`,
  },
  [r`Define electric potential.`]: {
    question: r`At point P near some fixed charges, a +4.0 nC test charge has an electric potential energy of +12 nJ. The test charge is then taken away. What is the electric potential at P now?`,
    options: [
      r`0 V, because no test charge now sits at P`,
      r`0.33 V, because the source charges still set it`,
      r`48 V, because the source charges still set it`,
      r`3.0 V, because the source charges still set it`,
    ],
    correctAnswer: 3,
    explanation: r`V = U/q = 12 nJ ÷ 4.0 nC = 3.0 V, and that value belongs to the point: the fixed source charges set it whether or not a test charge is there. Saying 0 V treats the potential as a property of the test charge. 0.33 V divides charge by energy, and 48 V multiplies them.`,
  },
  [r`How do you find a charge's potential energy from the potential where it sits?`]: {
    question: r`A water droplet carrying −5.0 μC drifts to a spot where the electric potential is +400 V. What is the droplet's electric potential energy there?`,
    options: [r`+2.0 × 10⁻³ J`, r`−2.0 × 10³ J`, r`−2.0 × 10⁻³ J`, r`−8.0 × 10⁷ J`],
    correctAnswer: 2,
    explanation: r`U = qV = (−5.0 × 10⁻⁶)(+400) = −2.0 × 10⁻³ J: a negative charge at a positive potential has negative potential energy. +2.0 × 10⁻³ J drops the sign of the charge. −2.0 × 10³ J forgets that the charge is in microcoulombs, and −8.0 × 10⁷ J divides the potential by the charge.`,
  },
  [r`A proton and an electron are placed at the same point. How do the potential there and their potential energies compare?`]: {
    question: r`At a point near a thundercloud the electric potential is −120 V (taking V = 0 far away). A proton is placed there, then replaced by an electron. Which statement is correct?`,
    options: [
      r`Both see −120 V; U is −120 eV for the proton, +120 eV for the electron`,
      r`Both see −120 V; U is +120 eV for the proton, −120 eV for the electron`,
      r`Proton sees −120 V, electron sees +120 V; each has U = −120 eV`,
      r`Both see −120 V; U is −120 eV for each of the two particles`,
    ],
    correctAnswer: 0,
    explanation: r`The potential belongs to the point, so both particles sit at −120 V. Then U = qV gives (+e)(−120 V) = −120 eV for the proton and (−e)(−120 V) = +120 eV for the electron. Swapping the two energies flips the signs, giving each particle its own potential treats V as a property of the charge, and equal energies ignore the sign of the charge.`,
  },
  [r`Write the electric potential of a point charge.`]: {
    question: r`A dust speck carrying −6.0 nC floats alone in a sealed chamber. With zero at infinity, what is V at a spot 0.20 m from the speck? (k = 9.0 × 10⁹ N·m²/C²)`,
    options: [r`+270 V`, r`−1350 V`, r`−270 V`, r`−10.8 V`],
    correctAnswer: 2,
    explanation: r`V = kq/r = (9.0 × 10⁹)(−6.0 × 10⁻⁹)/0.20 = −54/0.20 = −270 V, negative because the source charge is negative. +270 V drops the sign. −1350 V divides by r² as for a field, and −10.8 V multiplies by r instead of dividing.`,
  },
  [r`How does the potential of a point charge fall off with distance, compared with its field?`]: {
    question: r`At 0.20 m from a small charged bead the potential is 1200 V and the field strength is 6000 N/C (V = 0 far away). What are the potential and the field strength 0.40 m from the bead?`,
    options: [
      r`300 V and 1500 N/C`,
      r`600 V and 1500 N/C`,
      r`600 V and 3000 N/C`,
      r`300 V and 3000 N/C`,
    ],
    correctAnswer: 1,
    explanation: r`Doubling the distance halves V, because V ∝ 1/r, and quarters E, because E ∝ 1/r²: 1200/2 = 600 V and 6000/4 = 1500 N/C. 300 V wrongly quarters the potential as if it fell like the field. 3000 N/C only halves the field, as if it fell like the potential.`,
  },
  [r`How do you find the electric potential at a point due to several charges?`]: {
    question: r`A sensor probe sits 0.10 m from a bead holding +3.0 nC and 0.30 m from a second bead holding −6.0 nC. With zero at infinity, what total V does the probe read? (k = 9.0 × 10⁹ N·m²/C²)`,
    options: [r`+450 V`, r`−450 V`, r`−90 V`, r`+90 V`],
    correctAnswer: 3,
    explanation: r`Add the signed potentials: (9.0 × 10⁹)(3.0 × 10⁻⁹)/0.10 = +270 V and (9.0 × 10⁹)(−6.0 × 10⁻⁹)/0.30 = −180 V, so V = +90 V. +450 V drops the minus sign of the negative charge. −450 V swaps the two distances, and −90 V puts the minus sign on the wrong charge.`,
  },
  [r`Midway between two equal positive charges, what are the electric field and the potential?`]: {
    question: r`Two small spheres, each holding +5.0 nC, are mounted 0.60 m apart on an insulating rod. At the rod's center, what are the field strength and V, with zero at infinity? (k = 9.0 × 10⁹ N·m²/C²)`,
    options: [
      r`E = 0 N/C and V = 0 V`,
      r`E = 0 N/C and V = +300 V`,
      r`E = 1000 N/C and V = +300 V`,
      r`E = 0 N/C and V = +150 V`,
    ],
    correctAnswer: 1,
    explanation: r`Each charge is 0.30 m away. Their fields are equal and opposite, so E = 0, but potentials are scalars that add: 2 × (9.0 × 10⁹)(5.0 × 10⁻⁹)/0.30 = 2 × 150 = +300 V. V = 0 wrongly assumes a zero field means zero potential. 1000 N/C adds the two fields as if they pointed the same way, and +150 V counts only one charge.`,
  },
  [r`Midway between charges $+q$ and $-q$, what are the electric field and the potential?`]: {
    question: r`On an insulating track, a bead with +4.0 nC is glued at x = 0 and a bead with −4.0 nC at x = 0.40 m. With zero at infinity, what are V and E at x = 0.20 m, the track's center? (k = 9.0 × 10⁹ N·m²/C²)`,
    options: [
      r`V = 0 and E = 1800 N/C, pointing toward the −4.0 nC charge`,
      r`V = 0 and E = 1800 N/C, pointing toward the +4.0 nC charge`,
      r`V = 0 and E = 0, as the two charges cancel at the midpoint`,
      r`V = 360 V and E = 0, as the two fields cancel at the midpoint`,
    ],
    correctAnswer: 0,
    explanation: r`The potentials are +180 V and −180 V, so V = 0. The fields do not cancel: each is (9.0 × 10⁹)(4.0 × 10⁻⁹)/0.20² = 900 N/C, and both point away from the positive charge toward the negative one, so E = 1800 N/C toward the −4.0 nC charge. Pointing toward the positive charge reverses the field, E = 0 assumes zero potential means zero field, and 360 V drops the minus sign.`,
  },
  [r`Why does an electron move toward HIGHER potential when it is released?`]: {
    question: r`An electron released from rest between two plates moves away from the 0 V plate and toward the +500 V plate. Which explanation is correct?`,
    options: [
      r`Its U = qV rises as V rises, and charges seek higher energy`,
      r`All charges move toward higher V, which lowers their U = qV`,
      r`Its U = qV falls as V rises, because its charge q is negative`,
      r`Its U = qV stays fixed, since only the field direction matters`,
    ],
    correctAnswer: 2,
    explanation: r`Every released charge moves toward lower potential energy, and for an electron U = qV with q negative, so U falls as V rises: it heads for the +500 V plate. Charges do not seek higher energy. A positive charge would move toward lower V, so not all charges move toward higher V. U is not fixed: it changes by q times the change in V.`,
  },
  [r`What happens to the potential difference between two points when the zero of potential is moved?`]: {
    question: r`Measured from a lab's ground, point A of a circuit is at +9.0 V and point B is at +3.0 V. A technician then redefines point A as 0 V. What is the potential of B now, and what is $V_A$ − $V_B$?`,
    options: [
      r`B is at +3.0 V, and $V_A$ − $V_B$ becomes −3.0 V`,
      r`B is at +6.0 V, and $V_A$ − $V_B$ becomes −6.0 V`,
      r`B is at −3.0 V, and $V_A$ − $V_B$ becomes 3.0 V`,
      r`B is at −6.0 V, and $V_A$ − $V_B$ stays 6.0 V`,
    ],
    correctAnswer: 3,
    explanation: r`Moving the zero shifts every potential by the same 9.0 V, so B goes from +3.0 V to −6.0 V and $V_A$ − $V_B$ = 0 − (−6.0) = 6.0 V, unchanged. Keeping B at +3.0 V shifts only A. +6.0 V shifts B the wrong way, and −3.0 V gives a difference that changed, which never happens when only the reference moves.`,
  },
  // Video 4
  [r`Finding the potential at a point P due to several charges, what distance goes into $V = kq/r$ for each charge?`]: {
    question: r`A −3.0 nC bead is glued at one corner of a table and a +6.0 nC bead lies 0.30 m from that corner along one edge. A sensor sits 0.40 m from the corner along the other, perpendicular edge. What potential does the +6.0 nC bead alone produce at the sensor? (k = 9.0 × 10⁹ N·m²/C²)`,
    options: [r`108 V`, r`180 V`, r`135 V`, r`216 V`],
    correctAnswer: 0,
    explanation: r`The +6.0 nC bead is √(0.30² + 0.40²) = 0.50 m from the sensor, so V = (9.0 × 10⁹)(6.0 × 10⁻⁹)/0.50 = 54/0.50 = 108 V. 180 V uses the 0.30 m separation of the beads, 135 V uses the sensor's 0.40 m distance from the other bead, and 216 V divides by r² = 0.25 m² as for a field.`,
  },
  [r`How much work does it take to bring a charge slowly from very far away to a point at potential $V$?`]: {
    question: r`A technician slowly pushes a +3.0 μC bead in from a great distance to a spot at −400 V, with zero at infinity. How much work does the technician do on the bead?`,
    options: [r`+1.2 × 10⁻³ J`, r`−1.2 × 10³ J`, r`−7.5 × 10⁻⁹ J`, r`−1.2 × 10⁻³ J`],
    correctAnswer: 3,
    explanation: r`With V = 0 far away, W = qV = (+3.0 × 10⁻⁶)(−400) = −1.2 × 10⁻³ J: the bead is pulled in, so the technician holds it back and does negative work. +1.2 × 10⁻³ J drops the sign of the potential. −1.2 × 10³ J forgets the microcoulombs, and −7.5 × 10⁻⁹ J divides the charge by the potential.`,
  },
  [r`How do you convert an energy between electron-volts and joules?`]: {
    question: r`An ion's electric potential energy is −4.8 × 10⁻¹⁷ J. What is that in electron-volts? (1 eV = 1.6 × 10⁻¹⁹ J)`,
    options: [r`−3.0 × 10¹ eV`, r`−3.0 × 10² eV`, r`−3.0 × 10³ eV`, r`−7.7 × 10⁻³⁶ eV`],
    correctAnswer: 1,
    explanation: r`To go from joules to eV, divide by 1.6 × 10⁻¹⁹: (−4.8 × 10⁻¹⁷)/(1.6 × 10⁻¹⁹) = −3.0 × 10² eV, that is −300 eV. −7.7 × 10⁻³⁶ eV multiplies by the factor instead of dividing. The answers with 10¹ and 10³ slip a power of ten in the division.`,
  },
  [r`How do you find where the potential is zero between two opposite charges?`]: {
    question: r`A +10 nC charge sits at x = 0 and a −2.0 nC charge sits at x = 0.60 m. Taking V = 0 far away, where on the segment between them is the potential zero?`,
    options: [r`x = 0.10 m`, r`x = 0.30 m`, r`x = 0.50 m`, r`x = 0.75 m`],
    correctAnswer: 2,
    explanation: r`Set the sizes equal: 10/r₁ = 2.0/r₂, so r₁ = 5r₂, and r₁ + r₂ = 0.60 m gives r₂ = 0.10 m and r₁ = 0.50 m, so x = 0.50 m, nearer the smaller charge. x = 0.10 m puts the zero nearer the larger charge. The midpoint x = 0.30 m would only work for equal charges, and x = 0.75 m is the second zero, which lies outside the segment.`,
  },
  [r`Where else on the line through two unequal, opposite charges is the potential zero?`]: {
    question: r`On a long insulating rod, a bead holding −1.0 nC is glued at x = 0 and a bead holding +4.0 nC at x = 0.60 m. With zero at infinity, V vanishes once between the beads, at x = 0.12 m. At what other spot on the rod is V zero?`,
    options: [
      r`At x = −0.20 m, beyond the −1.0 nC bead`,
      r`At x = 0.80 m, beyond the +4.0 nC bead`,
      r`At x = 0.30 m, midway between the beads`,
      r`At x = −0.60 m, beyond the −1.0 nC bead`,
    ],
    correctAnswer: 0,
    explanation: r`The second zero lies outside the pair, beyond the smaller charge. At x = −d, 1.0/d = 4.0/(d + 0.60), so d + 0.60 = 4.0d and d = 0.20 m, giving x = −0.20 m (1.0/0.20 = 5 and 4.0/0.80 = 5). Beyond the larger +4.0 nC bead its term always wins, so x = 0.80 m is not a zero. At the midpoint the +4.0 nC term is four times the other, and at x = −0.60 m the terms are about 1.7 and 3.3, not equal.`,
  },
  [r`At the point between two opposite charges where $V = 0$, what is the electric field?`]: {
    question: r`A +3.0 nC charge is fixed on the left and a −1.0 nC charge on the right. A small positive test charge is placed at the point between them where V = 0. What electric force does it feel?`,
    options: [
      r`A force to the left, toward the +3.0 nC charge`,
      r`A force to the right, toward the −1.0 nC charge`,
      r`No force, because V = 0 at that point`,
      r`No force, because the two fields cancel`,
    ],
    correctAnswer: 1,
    explanation: r`Between opposite charges both fields point the same way, away from the positive charge and toward the negative one, so they add and the field is not zero even though V = 0. A positive test charge is pushed right, toward the −1.0 nC charge. A zero potential does not mean a zero force, the fields do not cancel between opposite charges, and a push toward the +3.0 nC charge has the direction reversed.`,
  },
  [r`How much work does it take to bring a test charge from very far away to a point where $V = 0$?`]: {
    question: r`A +8.0 nC charge and a −2.0 nC charge are fixed apart. Between them is a point where V = 0 (taking V = 0 far away) and the field strength is 900 N/C. How much work does it take to bring a −2.0 μC charge slowly from very far away to that point?`,
    options: [
      r`Positive work, since the field there is 900 N/C, not zero`,
      r`Negative work, since the charge being moved is negative`,
      r`It depends on the path taken to reach that point`,
      r`None, since the potential there equals that far away`,
    ],
    correctAnswer: 3,
    explanation: r`The work is W = qΔV, and the potential is 0 both far away and at the point, so ΔV = 0 and W = 0 whatever the charge's sign. A nonzero field at the end point does not matter: the work depends only on the potential difference. The sign of the moved charge only matters when ΔV is not zero, and the electric work does not depend on the path.`,
  },
  [r`What are the common traps in finding the potential due to several charges?`]: {
    question: r`Point P is 0.30 m from a +2.0 nC charge and 0.50 m from a −5.0 nC charge; the two charges are 0.40 m apart. With k = 9.0 × 10⁹ N·m²/C², kq is 18 V·m for the first and −45 V·m for the second. Which line of working gives the potential at P?`,
    options: [
      r`V = 18/0.30 + 45/0.50 = +150 V`,
      r`V = 18/0.40 − 45/0.40 = −67.5 V`,
      r`V = 18/0.30 − 45/0.50 = −30 V`,
      r`V = 18/0.30 − 45/0.40 = −52.5 V`,
    ],
    correctAnswer: 2,
    explanation: r`Each charge uses its own distance to P and keeps its sign: 18/0.30 − 45/0.50 = 60 − 90 = −30 V. The +150 V line drops the minus sign of the negative charge. The −67.5 V line uses the 0.40 m separation for both charges, and the −52.5 V line uses it for the second charge.`,
  },
  // Video 5
  [r`What symbols stand for the potential difference and the plate separation in $E = \Delta V/d$, and what are their SI units?`]: {
    question: r`Two large parallel plates 0.020 m apart are held at +90 V and +30 V. Which line names the quantities in E = ΔV/d correctly and gives E in its SI unit?`,
    options: [
      r`ΔV = 90 V, d = 0.020 m, so E = 4500 V/m`,
      r`ΔV = 120 V, d = 0.020 m, so E = 6000 V/m`,
      r`ΔV = 60 V, d = 0.020 m, so E = 3000 V/m`,
      r`ΔV = 60 V, d = 0.020 m, so E = 1.2 V·m`,
    ],
    correctAnswer: 2,
    explanation: r`ΔV is the potential difference between the plates, 90 V − 30 V = 60 V, and d is their separation in meters, so E = 60 V ÷ 0.020 m = 3000 V/m. Using 90 V takes one plate's potential instead of the difference, and 120 V adds the two potentials. 1.2 V·m multiplies instead of dividing, which also gives the wrong unit.`,
  },
  [r`What is an equipotential?`]: {
    question: r`A map of a region near some charged objects shows several kinds of curve. Which one is an equipotential?`,
    options: [
      r`A curve along which a probe reads 120 V at every point`,
      r`A curve along which the field is 120 V/m at every point`,
      r`A curve that follows the direction of the field everywhere`,
      r`A curve along which the potential falls 120 V per meter`,
    ],
    correctAnswer: 0,
    explanation: r`An equipotential joins points that all have the same potential, so a probe reads the same voltage everywhere along it, like a contour line of constant height. Equal field strength is not equal potential, and a curve that follows the field is a field line. A curve along which the potential falls steadily is the opposite of an equipotential.`,
  },
  [r`How much work does it take to move a charge along an equipotential?`]: {
    question: r`Near a charged sphere, a +4.0 μC charge is carried 0.30 m along the 150 V equipotential, where the field strength is 2000 V/m. How much work does the electric field do on it?`,
    options: [
      r`6.0 × 10⁻⁴ J, from q times the 150 V`,
      r`2.4 × 10⁻³ J, from qE times the 0.30 m`,
      r`−6.0 × 10⁻⁴ J, from −q times the 150 V`,
      r`0 J, since ΔV is zero along the line`,
    ],
    correctAnswer: 3,
    explanation: r`Every point on an equipotential has the same potential, so ΔV = 0 and W = −qΔV = 0. The field is at right angles to the path, so its strength does not matter. The other answers multiply the charge by the potential itself, or by the field and the distance as if the force pointed along the path.`,
  },
  [r`At what angle do field lines cross equipotentials, and why?`]: {
    question: r`At a point on a map, an equipotential line runs from southwest to northeast. Along which line does the electric field at that point lie?`,
    options: [
      r`Along the southwest–northeast line`,
      r`Along the northwest–southeast line`,
      r`Along the north–south line`,
      r`Along the east–west line`,
    ],
    correctAnswer: 1,
    explanation: r`Field lines cross equipotentials at right angles, so the field lies along the northwest–southeast line, perpendicular to the southwest–northeast equipotential. Lying along the equipotential is the common trap: the field would then do work on a charge moved along it, where ΔV = 0. North–south and east–west cross the line at 45°, not 90°.`,
  },
  [r`Which way does the electric field point relative to the potential?`]: {
    question: r`In a room the equipotentials are horizontal planes: the floor is at 200 V and a plane 2.0 m above it is at 500 V. Which way does the electric field point?`,
    options: [
      r`Up, toward the 500 V plane`,
      r`Down, toward the 200 V floor`,
      r`Sideways, along the 200 V floor`,
      r`Sideways, along the 500 V plane`,
    ],
    correctAnswer: 1,
    explanation: r`The field points from high potential toward low potential, at right angles to the equipotentials, so it points straight down from the 500 V plane toward the 200 V floor. Pointing up, toward higher V, is the common trap. A field along an equipotential plane is impossible, since it must cross the planes at right angles.`,
  },
  [r`Write the link between the field strength and the change in potential.`]: {
    question: r`A probe moved 0.040 m straight along a field line reads a potential that drops from 250 V to 170 V. What is the electric field strength there?`,
    options: [r`2000 V/m`, r`3.2 V/m`, r`6250 V/m`, r`4250 V/m`],
    correctAnswer: 0,
    explanation: r`|E| = |ΔV/Δr| = (250 V − 170 V) ÷ 0.040 m = 80 V ÷ 0.040 m = 2000 V/m. 3.2 V/m multiplies the 80 V by the distance instead of dividing. 6250 V/m and 4250 V/m divide a single reading by the distance, but the field depends on the change in potential, not its value.`,
  },
  [r`What does the spacing of equipotentials drawn at equal steps tell you?`]: {
    question: r`A map of the potential near a pointed electrode is drawn at equal 5 V steps. The lines crowd together near the tip and spread far apart away from it. Where is the electric force on a proton larger?`,
    options: [
      r`Far away, where the lines spread out`,
      r`The same at both, since each step is 5 V`,
      r`Zero at both, since it sits on an equipotential`,
      r`Near the tip, where the lines crowd together`,
    ],
    correctAnswer: 3,
    explanation: r`Equipotentials drawn at equal steps are close together where the potential changes fastest, which is where the field is strongest, so the force qE is larger near the tip. Spread-out lines mean a weak field, like a gentle slope. Equal steps do not mean equal fields, and a charge on an equipotential still feels a force at right angles to it.`,
  },
  [r`Does a large potential at a point mean a large electric field there?`]: {
    question: r`The potential at point X is 5000 V and at point Y it is 50 V. A student concludes that the field at X must be 100 times stronger than at Y. What can actually be concluded about the fields?`,
    options: [
      r`The field at X is 100 times the field at Y`,
      r`The field at Y is 100 times the field at X`,
      r`Nothing, without how V changes near each point`,
      r`They are equal, since V never affects the field`,
    ],
    correctAnswer: 2,
    explanation: r`The field depends on how fast the potential changes with position, not on the value of the potential, so the two readings alone say nothing about either field. A point at 5000 V can sit where V is nearly constant (E near 0), and a point at 50 V can sit where V changes steeply. Claiming the fields are equal goes wrong the same way: one reading at each point cannot fix either field.`,
  },
  [r`Why is 1 V/m the same as 1 N/C?`]: {
    question: r`A sensor reports an electric field of 450 V/m, and a table needs it in N/C. Which line of working converts it correctly?`,
    options: [
      r`450 V/m = 450 J/(C·m) = 450 (N·m)/(C·m) = 450 N/C`,
      r`450 V/m = 450 J/m = 450 (N·m)/m = 450 N/C`,
      r`450 V/m = 450 (C/J)/m = 450 C/(N·m²) = 450 N/C`,
      r`450 V/m = 450 (J·C)/m = 450 (N·m·C)/m = 450 N/C`,
    ],
    correctAnswer: 0,
    explanation: r`A volt is a joule per coulomb, and a joule is a newton-meter, so V/m = J/(C·m) = (N·m)/(C·m) = N/C, and 450 V/m is 450 N/C. The other lines treat a volt as a joule, as a coulomb per joule, or as a joule times a coulomb; none of those is a volt, so their units do not actually reduce to N/C.`,
  },
  [r`What is the electric field between two large parallel plates?`]: {
    question: r`A pair of large parallel plates has a 0.050 m gap; one plate sits at +300 V and the other at −100 V. Find the uniform field in the gap.`,
    options: [r`4.0 × 10³ V/m`, r`6.0 × 10³ V/m`, r`8.0 × 10³ V/m`, r`1.3 × 10⁻⁴ V/m`],
    correctAnswer: 2,
    explanation: r`The potential difference is 300 V − (−100 V) = 400 V, so E = ΔV/d = 400 V ÷ 0.050 m = 8.0 × 10³ V/m. 4.0 × 10³ V/m uses 300 − 100 = 200 V, dropping the minus sign, and 6.0 × 10³ V/m uses only the 300 V plate. 1.3 × 10⁻⁴ V/m divides the gap by the voltage.`,
  },
  [r`How does the potential change across the gap between two parallel plates?`]: {
    question: r`Plates at 0 V and +100 V are 5.0 cm apart, and equipotentials are drawn every 20 V between them. How are those equipotentials arranged?`,
    options: [
      r`Four planes parallel to the plates, crowded near the plates`,
      r`Four planes at right angles to the plates, 1.0 cm apart`,
      r`Four planes parallel to the plates, crowded at the middle`,
      r`Four planes parallel to the plates, evenly 1.0 cm apart`,
    ],
    correctAnswer: 3,
    explanation: r`The potential changes steadily in a straight line across the gap, so the 20, 40, 60 and 80 V equipotentials are evenly spaced planes parallel to the plates, 5.0 cm ÷ 5 = 1.0 cm apart. Crowding near the plates or at the middle would mean the potential changes faster there, but the field between large plates is uniform. Planes at right angles to the plates would run along the field lines.`,
  },
  [r`How are equipotentials drawn at equal steps spaced around a point charge?`]: {
    question: r`A lone positive point charge makes V proportional to 1/r, with V = 0 far away. Its 900 V surface lies 0.10 m from it. Lines are drawn at 900 V, 600 V and 300 V. What are the gaps between neighboring lines, going outward?`,
    options: [r`0.10 m, then 0.10 m`, r`0.05 m, then 0.15 m`, r`0.15 m, then 0.05 m`, r`0.05 m, then 0.05 m`],
    correctAnswer: 1,
    explanation: r`Since V is proportional to 1/r, the 600 V line is at 0.10 × 900/600 = 0.15 m and the 300 V line at 0.10 × 900/300 = 0.30 m, so the gaps are 0.05 m and then 0.15 m: the lines spread out as the field weakens. Equal gaps belong to parallel plates, not a point charge. Gaps that shrink outward would mean the field grows with distance.`,
  },
  [r`Why is a conductor in electrostatic equilibrium a single equipotential?`]: {
    question: r`A charged steel bracket in electrostatic equilibrium has a flat face and a sharp tip. A probe on the flat face reads +800 V. What does the probe read at the tip, and how much work does the field do on a small charge slid along the surface from the face to the tip?`,
    options: [
      r`+800 V at the tip, and the field does no work`,
      r`More than +800 V, since charge crowds at the tip`,
      r`Less than +800 V, since the tip is far from the face`,
      r`+800 V at the tip, but the field does positive work`,
    ],
    correctAnswer: 0,
    explanation: r`The field inside a conductor in equilibrium is zero, so the whole bracket and its surface sit at one potential: the tip also reads +800 V, and with ΔV = 0 the field does no work along the surface. Charge does crowd at a sharp tip, but that strengthens the field just outside, not the potential. Positive work would need a change in potential, and there is none.`,
  },
  [r`How do you find the electric field across a cell membrane from its resting potential and thickness?`]: {
    question: r`A muscle fiber's membrane is 6.0 nm thick, and its inside sits at −90 mV relative to the outside. Treating the membrane as a pair of charged plates, what is the electric field inside it?`,
    options: [
      r`1.5 × 10⁷ V/m, pointing out of the cell`,
      r`1.5 × 10¹⁰ V/m, pointing into the cell`,
      r`1.5 × 10⁷ V/m, pointing into the cell`,
      r`1.5 × 10⁻² V/m, pointing into the cell`,
    ],
    correctAnswer: 2,
    explanation: r`E = ΔV/d = 0.090 V ÷ (6.0 × 10⁻⁹ m) = 1.5 × 10⁷ V/m. The outside is positive and the inside negative, so the field points inward, from high V to low V. 1.5 × 10¹⁰ V/m leaves the potential in millivolts, 1.5 × 10⁻² V/m leaves the thickness in nanometers, and pointing outward runs from low V to high V.`,
  },
  // Video 6
  [r`What must you do with a plate gap given in centimeters or millimeters before using $E = \Delta V/d$?`]: {
    question: r`The deflection plates in an ink-jet printer are 1.5 mm apart with 300 V across them. What is the field between them?`,
    options: [r`2.0 × 10² V/m`, r`2.0 × 10⁴ V/m`, r`2.0 × 10⁶ V/m`, r`2.0 × 10⁵ V/m`],
    correctAnswer: 3,
    explanation: r`Convert first: 1.5 mm = 0.0015 m, so E = 300 V ÷ 0.0015 m = 2.0 × 10⁵ V/m. 2.0 × 10² V/m leaves the gap in millimeters, which makes the field 1000 times too small. 2.0 × 10⁴ V/m converts 1.5 mm as if it were centimeters (0.015 m), and 2.0 × 10⁶ V/m shifts the decimal one place too far (0.00015 m).`,
  },
  [r`How do you find the potential at a point between two parallel plates?`]: {
    question: r`A uniform field fills the 6.0 cm gap between a +40 V plate and a +340 V plate. What is the potential at a point 2.0 cm from the +340 V plate?`,
    options: [r`140 V`, r`240 V`, r`200 V`, r`440 V`],
    correctAnswer: 1,
    explanation: r`E = 300 V ÷ 0.060 m = 5000 V/m. The point is 6.0 − 2.0 = 4.0 cm from the lower-potential (+40 V) plate, so V = 40 V + (5000 V/m)(0.040 m) = 240 V. 140 V measures x from the wrong plate, 200 V forgets to add the +40 V, and 440 V adds 100 V to the high plate instead of starting from the low one.`,
  },
  [r`How do you find the work the electric field does on a charge that moves between two potentials?`]: {
    question: r`In a spray chamber, a droplet carrying −4.0 nC drifts from the 250 V spot to the 100 V spot. Find the field's work on it.`,
    options: [r`−6.0 × 10⁻⁷ J`, r`+6.0 × 10⁻⁷ J`, r`−1.0 × 10⁻⁶ J`, r`−4.0 × 10⁻⁷ J`],
    correctAnswer: 0,
    explanation: r`ΔV = 100 V − 250 V = −150 V, so W = −qΔV = −(−4.0 × 10⁻⁹)(−150) J = −6.0 × 10⁻⁷ J: the field pushes a negative charge toward higher V, and this one moved toward lower V. +6.0 × 10⁻⁷ J is the change in potential energy, ΔU, not the field's work. The other two use a single potential (250 V or 100 V) instead of the change.`,
  },
  [r`When does the electric field do POSITIVE work on a moving charge?`]: {
    question: r`Which of these trips has the electric field doing POSITIVE work on the moving particle?`,
    options: [
      r`A proton moving from 10 V to 60 V`,
      r`An electron moving from 60 V to 10 V`,
      r`An electron moving from 10 V to 60 V`,
      r`A proton moving along the 60 V line`,
    ],
    correctAnswer: 2,
    explanation: r`The field does positive work when the charge moves the way the field pushes it. A negative charge is pushed toward higher V, so for an electron going from 10 V to 60 V, W = −qΔV = −(−e)(+50 V) > 0. A proton moving to higher V and an electron moving to lower V both move against the push, so their work is negative. Moving along an equipotential takes no work.`,
  },
  [r`A charge moves parallel to two charged plates. How much work does the field do?`]: {
    question: r`Two horizontal plates 2.0 cm apart are at 0 V (bottom) and +500 V (top). A +3.0 μC charge is carried 8.0 cm sideways along the midplane between them. How much work does the field do on it?`,
    options: [
      r`6.0 × 10⁻³ J, from qE times the 8.0 cm`,
      r`7.5 × 10⁻⁴ J, from q times its 250 V`,
      r`−6.0 × 10⁻³ J, since it moves across the field`,
      r`0 J, since it stays at 250 V the whole way`,
    ],
    correctAnswer: 3,
    explanation: r`Moving parallel to the plates keeps the charge on the 250 V equipotential plane, so ΔV = 0 and W = −qΔV = 0; the vertical force is at right angles to the sideways motion. Multiplying qE, 3.0 μC times 25,000 V/m, by 8.0 cm wrongly treats the force as pointing along the path, with either sign. Multiplying q by 250 V uses the potential itself rather than its change.`,
  },
  [r`How do you estimate the field strength from an equipotential map?`]: {
    question: r`On a contour map of potential with a 25 V step between lines, neighboring lines lie 5.0 mm apart along a field line. About how strong is the field there?`,
    options: [r`5.0 V/m`, r`5000 V/m`, r`500 V/m`, r`50,000 V/m`],
    correctAnswer: 1,
    explanation: r`|E| ≈ |ΔV|/Δr = 25 V ÷ 0.0050 m = 5000 V/m. 5.0 V/m leaves the spacing in millimeters, and 500 V/m converts 5.0 mm as if it were 5.0 cm. 50,000 V/m slips the conversion the other way, using 0.00050 m.`,
  },
  [r`Does the work the field does on a charge depend on the route it takes?`]: {
    question: r`On an equipotential map, a +2.0 nC charge travels from the 300 V line to the 100 V line twice. Route 1 is short and crosses crowded lines. Route 2 is three times as long and passes where the lines spread out (a weaker field). How much work does the field do on each route?`,
    options: [
      r`4.0 × 10⁻⁷ J on each, since only the end lines count`,
      r`−4.0 × 10⁻⁷ J on each, since that is the change in U`,
      r`1.2 × 10⁻⁶ J on route 2, since it is 3 times longer`,
      r`Less on route 2, since the field along it is weaker`,
    ],
    correctAnswer: 0,
    explanation: r`The field's work depends only on the start and end potentials: W = −qΔV = −(2.0 × 10⁻⁹)(100 − 300) J = +4.0 × 10⁻⁷ J on either route. A weaker field over a longer path gives the same work, so neither the length nor the field strength changes it. −4.0 × 10⁻⁷ J is ΔU, the opposite of the field's work.`,
  },
  [r`What are the common traps in parallel-plate and equipotential-map problems?`]: {
    question: r`Plates at 0 V and +60 V are 3.0 cm apart. A student writes E = 60 ÷ 3.0 = 20 V/m. Which trap did the student fall into?`,
    options: [
      r`Measuring x from the wrong plate`,
      r`Reading crowded equipotentials as a weak field`,
      r`Leaving the gap in centimeters`,
      r`Giving the field's work the sign of ΔU`,
    ],
    correctAnswer: 2,
    explanation: r`The gap must be in meters: 3.0 cm = 0.030 m, so E = 60 V ÷ 0.030 m = 2000 V/m, and leaving centimeters in made the answer 100 times too small. No distance from a plate, no work and no map are involved here, so the other three traps cannot be the cause.`,
  },
  // Video 7
  [r`What symbol stands for kinetic energy, and what is its SI unit?`]: {
    question: r`A particle detector reports that an ion arrived with a kinetic energy of 50 eV. A lab report must give the same energy in SI units. Which entry is correct? (1 eV = 1.6 × 10⁻¹⁹ J)`,
    options: [r`KE = 8.0 × 10⁻¹⁸ J`, r`KE = 8.0 × 10⁻¹⁸ C`, r`KE = 3.1 × 10²⁰ J`, r`KE = 8.0 × 10⁻¹⁸ V`],
    correctAnswer: 0,
    explanation: r`Kinetic energy is an energy, so its SI unit is the joule: 50 × 1.6 × 10⁻¹⁹ J = 8.0 × 10⁻¹⁸ J. The coulomb is the unit of charge and the volt the unit of potential, so those two entries carry the wrong unit. 3.1 × 10²⁰ J comes from dividing 50 by 1.6 × 10⁻¹⁹ instead of multiplying.`,
  },
  [r`Write energy conservation for a charge when only electric forces do work.`]: {
    question: r`A charged dust grain at point A has 5.0 μJ of kinetic energy and 12 μJ of electric potential energy. Only electric forces act on it. At point B its electric potential energy is 4.0 μJ. What is its kinetic energy at B?`,
    options: [r`3.0 μJ`, r`13 μJ`, r`21 μJ`, r`9.0 μJ`],
    correctAnswer: 1,
    explanation: r`The total KE + U stays the same: 5.0 + 12 = 17 μJ at A, so at B the kinetic energy is 17 − 4.0 = 13 μJ. 21 μJ adds the potential energy at B instead of subtracting it, and 9.0 μJ adds only the two smaller numbers. 3.0 μJ subtracts the starting kinetic energy, as if it had been used up.`,
  },
  [r`How is a charge's change in kinetic energy related to the potential difference it crosses?`]: {
    question: r`A Mg²⁺ ion (charge +2e) moves from a point at +40 V to a point at +10 V, with only the electric force acting on it. What is the change in its kinetic energy?`,
    options: [r`−60 eV`, r`+30 eV`, r`+60 eV`, r`+100 eV`],
    correctAnswer: 2,
    explanation: r`ΔV = 10 − 40 = −30 V, so ΔKE = −qΔV = −(+2e)(−30 V) = +60 eV: a positive ion speeds up toward lower potential. −60 eV drops the minus sign in ΔKE = −qΔV. +30 eV forgets the ion's double charge, and +100 eV multiplies 2e by the sum of the two potentials instead of their difference.`,
  },
  [r`How much kinetic energy does a charge gain crossing a potential difference from rest?`]: {
    question: r`An ion source must give each Fe³⁺ ion (charge +3e) 4500 eV of kinetic energy, starting from rest. What accelerating voltage does the source need?`,
    options: [r`4500 V`, r`13,500 V`, r`500 V`, r`1500 V`],
    correctAnswer: 3,
    explanation: r`From rest, KE = |q||ΔV|, so ΔV = KE/|q| = 4500 eV / 3e = 1500 V. 4500 V would be right only for a singly charged ion, so it forgets the factor of 3. 13,500 V multiplies by the charge instead of dividing, and 500 V divides by 3 twice.`,
  },
  [r`Does a wider gap at the same voltage give a charge more kinetic energy?`]: {
    question: r`In apparatus P, a proton starts from rest and crosses 250 V in a uniform field only 1.0 cm long. In apparatus Q, a proton starts from rest and crosses 250 V in a non-uniform field spread over 5.0 cm. How do their final kinetic energies compare?`,
    options: [
      r`Larger in P, because its field is stronger`,
      r`Equal, because both cross the same 250 V`,
      r`Larger in Q, because it is pushed farther`,
      r`Larger in P, because its field is uniform`,
    ],
    correctAnswer: 1,
    explanation: r`The work done on a charge is qΔV, which depends only on the potential difference, so both protons gain 250 eV. The stronger field in P acts over a shorter distance, and the longer push in Q comes from a weaker field on average, so neither gains more. Whether the field is uniform makes no difference to the work either.`,
  },
  [r`Which way does a positive charge speed up, and which way does a negative charge speed up?`]: {
    question: r`In a region, the electric potential rises steadily toward the east. Four particles move through the region, each with only the electric force acting on it. Which one speeds up?`,
    options: [r`A proton moving east`, r`An electron moving west`, r`An electron moving east`, r`A Cl⁻ ion moving west`],
    correctAnswer: 2,
    explanation: r`Moving east means moving toward higher potential, and a negative charge speeds up toward higher V, so the electron moving east speeds up. The proton moving east climbs toward higher V and slows. The electron and the Cl⁻ ion moving west both head toward lower V, which slows a negative charge.`,
  },
  [r`Write the speed of a charge accelerated from rest through a potential difference.`]: {
    question: r`A singly charged ion (charge 1.6 × 10⁻¹⁹ C, mass 3.2 × 10⁻²⁶ kg) starts from rest and is accelerated through 1.0 kV. What is its final speed?`,
    options: [r`1.0 × 10⁵ m/s`, r`1.0 × 10¹⁰ m/s`, r`7.1 × 10⁴ m/s`, r`3.2 × 10³ m/s`],
    correctAnswer: 0,
    explanation: r`v = √(2|q||ΔV|/m) = √(2 × 1.6 × 10⁻¹⁹ × 1000 / 3.2 × 10⁻²⁶) = √(1.0 × 10¹⁰) = 1.0 × 10⁵ m/s. 1.0 × 10¹⁰ m/s forgets the square root, and 7.1 × 10⁴ m/s drops the 2. 3.2 × 10³ m/s uses 1 V instead of 1000 V.`,
  },
  [r`A proton and an electron each cross the same potential difference from rest. How do their energies and speeds compare?`]: {
    question: r`A student writes: "A proton and an electron each start from rest and cross 500 V, so they gain the same kinetic energy and reach the same speed." Which correction is right?`,
    options: [
      r`The energies match, but the proton ends up far faster`,
      r`The speeds match, but the proton has far more energy`,
      r`The speeds match, but the electron has far more energy`,
      r`The energies match, but the electron ends up far faster`,
    ],
    correctAnswer: 3,
    explanation: r`Both charges have size e, so both gain 500 eV; but the electron is about 1836 times lighter, so the same energy gives it about √1836 ≈ 43 times the speed. The proton is the slower one, not the faster. The speeds cannot match, and neither particle gains more energy, because the energy depends on charge and voltage, not mass.`,
  },
  [r`How does the final speed of a charge accelerated from rest depend on the voltage?`]: {
    question: r`Ions accelerated from rest through 400 V leave a source at 6.0 × 10⁴ m/s. The voltage is raised to 900 V. At what speed do identical ions now leave?`,
    options: [r`1.35 × 10⁵ m/s`, r`4.0 × 10⁴ m/s`, r`9.0 × 10⁴ m/s`, r`2.7 × 10⁴ m/s`],
    correctAnswer: 2,
    explanation: r`v ∝ √ΔV, so the speed changes by √(900/400) = 3/2: 1.5 × 6.0 × 10⁴ = 9.0 × 10⁴ m/s. 1.35 × 10⁵ m/s scales the speed by the full voltage ratio of 2.25, forgetting the square root. 4.0 × 10⁴ and 2.7 × 10⁴ m/s divide instead of multiply, as if more voltage meant a slower ion.`,
  },
  [r`What happens to the energy of two like charges released from rest?`]: {
    question: r`Two small spheres, each carrying +2.0 μC, are held 0.30 m apart on a frictionless table and released from rest. What is their total kinetic energy once they are very far apart? (k = 9.0 × 10⁹ N·m²/C²)`,
    options: [r`0.40 J`, r`0.12 J`, r`0.060 J`, r`0.036 J`],
    correctAnswer: 1,
    explanation: r`The starting potential energy U = kq₁q₂/r = (9.0 × 10⁹)(2.0 × 10⁻⁶)² / 0.30 = 0.036/0.30 = 0.12 J, and all of it becomes kinetic energy as U falls to 0. 0.40 J divides by r², and 0.036 J forgets to divide by r at all. 0.060 J is the share of one sphere, not the total of both.`,
  },
  [r`How do you find the closest approach of a charge fired straight at a fixed like charge?`]: {
    question: r`A small ball carrying +3.0 μC is fired from far away straight at a fixed +5.0 μC charge with 0.27 J of kinetic energy. How close does it get to the fixed charge? (k = 9.0 × 10⁹ N·m²/C²)`,
    options: [r`0.71 m`, r`2.0 m`, r`0.25 m`, r`0.50 m`],
    correctAnswer: 3,
    explanation: r`At closest approach all 0.27 J has become potential energy, so $r_{\text{min}}$ = kq₁q₂/KE = (9.0 × 10⁹)(3.0 × 10⁻⁶)(5.0 × 10⁻⁶)/0.27 = 0.135/0.27 = 0.50 m. 0.71 m treats the energy as kq₁q₂/r², and 2.0 m divides the energy by kq₁q₂. 0.25 m uses twice the kinetic energy.`,
  },
  [r`When should you use energy conservation instead of forces and kinematics for a moving charge?`]: {
    question: r`An electron leaves a plate at −200 V with 50 eV of kinetic energy and reaches a plate at +100 V. The gap between the plates is not given. Which method can give its arrival speed?`,
    options: [
      r`Energy conservation, using the 300 V and the starting KE`,
      r`Newton's second law, with E found from the gap first`,
      r`Kinematics with v² = 2ad, using the gap as the distance`,
      r`Coulomb's law, using the electron's distance to each plate`,
    ],
    correctAnswer: 0,
    explanation: r`The problem gives voltages and asks for a speed, so energy conservation does it in one line: the electron gains 300 eV and arrives with 350 eV, which then gives v. Newton's second law and the kinematics route both need the gap, which is not given. Coulomb's law gives the force between point charges, not the force from two charged plates.`,
  },
  // Video 8
  [r`How do you turn a kinetic energy in electron-volts into a speed?`]: {
    question: r`An ion of mass 1.6 × 10⁻²⁶ kg moves with 2000 eV of kinetic energy. What is its speed? (1 eV = 1.6 × 10⁻¹⁹ J)`,
    options: [r`5.0 × 10¹⁴ m/s`, r`4.0 × 10¹⁰ m/s`, r`2.0 × 10⁵ m/s`, r`1.4 × 10⁵ m/s`],
    correctAnswer: 2,
    explanation: r`First convert: 2000 × 1.6 × 10⁻¹⁹ = 3.2 × 10⁻¹⁶ J. Then v = √(2KE/m) = √(6.4 × 10⁻¹⁶ / 1.6 × 10⁻²⁶) = √(4.0 × 10¹⁰) = 2.0 × 10⁵ m/s. 5.0 × 10¹⁴ m/s puts 2000 eV straight into the formula, 4.0 × 10¹⁰ m/s forgets the square root, and 1.4 × 10⁵ m/s drops the 2.`,
  },
  [r`Two particles gain the same kinetic energy. How many times faster is the lighter one?`]: {
    question: r`Two charged dust grains each have 4.0 μJ of kinetic energy. One grain is 9 times as massive as the other. How does the lighter grain's speed compare with the heavier grain's?`,
    options: [r`9 times as fast`, r`3 times as fast`, r`81 times as fast`, r`1/3 as fast`],
    correctAnswer: 1,
    explanation: r`With the same kinetic energy, v = √(2KE/m) gives $v_{\text{light}}$/$v_{\text{heavy}}$ = √($m_{\text{heavy}}$/$m_{\text{light}}$) = √9 = 3. "9 times as fast" forgets the square root, and "81 times as fast" squares the mass ratio instead of rooting it. "1/3 as fast" turns the ratio upside down, as if the lighter grain were slower.`,
  },
  [r`The gap between two plates is doubled with the same voltage across them. How do the field, a released proton's kinetic energy and its final speed change?`]: {
    question: r`Two parallel plates have 600 V across them. The gap is cut from 3.0 cm to 1.0 cm with the voltage unchanged. A proton is released from rest at the positive plate. Compared with before, which statement is correct?`,
    options: [
      r`The field triples, and the arrival speed triples`,
      r`The field triples, and the arrival speed rises by √3`,
      r`The field is unchanged, and the arrival speed is unchanged`,
      r`The field triples, and the arrival speed is unchanged`,
    ],
    correctAnswer: 3,
    explanation: r`E = ΔV/d, so a third of the gap gives three times the field; but the stronger field acts over a third of the distance, so the work eΔV = 600 eV and the arrival speed are unchanged. A speed that triples or rises by √3 treats the field, not the voltage, as what sets the energy. The field does change, because the same voltage now falls over a shorter distance.`,
  },
  [r`How do you find the speed of a charge at any distance from a fixed like charge it was fired at?`]: {
    question: r`A 4.0 g puck carrying +2.0 μC glides on a frictionless air table straight toward a fixed +3.0 μC charge, moving at 10 m/s when far away. How fast is it moving when it is 0.36 m from the fixed charge? (k = 9.0 × 10⁹ N·m²/C²)`,
    options: [r`5.0 m/s`, r`2.5 m/s`, r`13 m/s`, r`8.7 m/s`],
    correctAnswer: 0,
    explanation: r`Far away KE = ½(0.0040)(10)² = 0.20 J. At 0.36 m, U = (9.0 × 10⁹)(2.0 × 10⁻⁶)(3.0 × 10⁻⁶)/0.36 = 0.15 J, so KE = 0.05 J and v = √(2 × 0.05/0.0040) = √25 = 5.0 m/s. 2.5 m/s scales the speed by the KE fraction of 1/4 without the square root. 8.7 m/s treats the 0.15 J of potential energy as the kinetic energy, and 13 m/s adds U instead of subtracting it.`,
  },
  [r`A charge fired at a fixed like charge is pushed back out to where it started, far away. How fast is it moving?`]: {
    question: r`A proton is fired from far away at 3.0 × 10⁵ m/s straight at a fixed nucleus. It slows, stops for an instant and is pushed back. With no other forces acting, what is its speed when it is far away again?`,
    options: [
      r`6.0 × 10⁵ m/s, heading away from the nucleus`,
      r`1.5 × 10⁵ m/s, heading away from the nucleus`,
      r`3.0 × 10⁵ m/s, heading away from the nucleus`,
      r`0 m/s, as it stopped at its closest approach`,
    ],
    correctAnswer: 2,
    explanation: r`Far away the potential energy is 0 again, so with no losses all of the energy is kinetic again and the proton has its starting speed of 3.0 × 10⁵ m/s, now moving away. Doubling the speed would create energy, and halving it would lose energy that nothing removed. The instant stop at closest approach is only a turning point, after which the push speeds it back up.`,
  },
  [r`How do you find the change in potential energy of an ion crossing a cell membrane?`]: {
    question: r`At the peak of an action potential the inside of a neuron is at +30 mV. A Na⁺ ion enters at that moment, moving from the outside at 0 V to the inside. What is the change in its electric potential energy? (e = 1.6 × 10⁻¹⁹ C)`,
    options: [r`−4.8 × 10⁻²¹ J`, r`+4.8 × 10⁻²¹ J`, r`+4.8 × 10⁻¹⁸ J`, r`−4.8 × 10⁻¹⁸ J`],
    correctAnswer: 1,
    explanation: r`ΔV = $V_{\text{final}}$ − $V_{\text{initial}}$ = +0.030 − 0 = +0.030 V, so ΔU = qΔV = (+e)(+0.030 V) = +0.030 eV = +4.8 × 10⁻²¹ J: at this moment the positive ion climbs to higher potential. −4.8 × 10⁻²¹ J assumes Na⁺ entry always lowers U, as it does at rest. The two answers near 10⁻¹⁸ J use 30 V instead of 0.030 V.`,
  },
  [r`Entering a resting neuron, which ions does the membrane field help, and which must get energy from elsewhere?`]: {
    question: r`In a resting neuron the inside is at −70 mV and the outside at 0 V. For which ion entering the cell does the membrane's electric field oppose the entry, so the energy must come from the ion's concentration gradient?`,
    options: [r`Na⁺ moving in`, r`Ca²⁺ moving in`, r`K⁺ moving in`, r`Cl⁻ moving in`],
    correctAnswer: 3,
    explanation: r`The negative inside makes the field point inward, which pushes negative ions outward, so Cl⁻ moving in gains potential energy (ΔU = (−e)(−0.070 V) = +0.070 eV) and needs another energy source. Na⁺, Ca²⁺ and K⁺ are all positive, so the inward field helps each of them in and their potential energy falls.`,
  },
  [r`What are the common traps in energy-conservation problems with charges?`]: {
    question: r`A student finds the speed of an electron with 100 eV of kinetic energy by working out √(2 × 100 / 9.1 × 10⁻³¹) and reading the answer in m/s. What is wrong with the working?`,
    options: [
      r`The 100 eV must be changed to joules first`,
      r`The 2 belongs under the mass, not on top`,
      r`The mass must be written in grams first`,
      r`The square root should not be taken here`,
    ],
    correctAnswer: 0,
    explanation: r`v = √(2KE/m) needs KE in joules: 100 eV is 1.6 × 10⁻¹⁷ J, and using 100 instead makes the speed far too large. The 2 does belong on top, from ½mv² = KE. The mass must be in kilograms, not grams, and the square root is needed because KE depends on v².`,
  },
}
