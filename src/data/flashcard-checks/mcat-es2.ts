import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the Electrostatics Part 2 video deck (`mcat-es2`,
 * Electric Fields): one per review card, keyed by the card's exact front text.
 * Each asks the student to use the card's idea in a new situation. Gate:
 * scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  // Video 1
  [r`What symbol stands for the electric field, and what is its SI unit?`]: {
    question: r`A field meter near a charged plate reads 300 V/m at one point. A +2.0 nC bead is placed at that point. What is the size of the electric force on the bead?`,
    options: [
      r`6.0 × 10⁻⁷ J`,
      r`6.0 × 10⁻⁷ N`,
      r`6.7 × 10⁻¹² N`,
      r`6.0 × 10⁻⁴ N`,
    ],
    correctAnswer: 1,
    explanation: r`A volt per meter is the same unit as a newton per coulomb, so the field is 300 N/C and F = qE = 2.0 × 10⁻⁹ C × 300 N/C = 6.0 × 10⁻⁷ N. Reading V/m as an energy unit gives joules, which is not a force. Dividing the charge by the field gives 6.7 × 10⁻¹², and 6.0 × 10⁻⁴ N treats nano as micro.`,
  },
  [r`What symbol stands for the Coulomb constant, and what is its SI unit?`]: {
    question: r`Using k = 9.0 × 10⁹ N·m²/C², a student evaluates kQ/r² for Q = 4.0 × 10⁻⁹ C and r = 0.20 m, carrying the units through as well as the numbers. What is the result?`,
    options: [
      r`900 N`,
      r`180 N/C`,
      r`900 N/C`,
      r`900 N·m/C`,
    ],
    correctAnswer: 2,
    explanation: r`9.0 × 10⁹ N·m²/C² × 4.0 × 10⁻⁹ C = 36 N·m²/C, and dividing by 0.040 m² gives 900 N/C: the m² cancels and one coulomb is left below, so the result is a field. A bare newton would need a second charge to cancel that coulomb. N·m/C keeps a meter that the squared distance removes, and 180 N/C comes from forgetting to square 0.20 m.`,
  },
  [r`What sets up an electric field, and does the field need a second charge to exist?`]: {
    question: r`A charged balloon hangs alone in an empty room. A student says there is no electric field at a spot 1 m away because nothing is there to be pushed. A small charged bead is then carried to that spot and feels a force. Which statement is correct?`,
    options: [
      r`The field was there all along; the bead only reveals it`,
      r`The field appeared only when the bead reached the spot`,
      r`The field at the spot is set up by the bead's own charge`,
      r`A field exists only on the line from balloon to bead`,
    ],
    correctAnswer: 0,
    explanation: r`Any charge sets up a field in the space around it whether or not another charge is present, so the balloon's field filled the spot before the bead arrived; the bead just feels a force from it. Saying the field appeared with the bead treats the field as needing a second charge. A charge does not push itself with its own field, and the balloon's field fills all the space around it, not one line.`,
  },
  [r`How is the electric field at a point defined?`]: {
    question: r`A +2.0 nC test charge placed at point P is pushed with a force of 6.0 × 10⁻⁶ N toward the south. What is the electric field at P?`,
    options: [
      r`3000 N/C, pointing north`,
      r`1.2 × 10⁻¹⁴ N/C, south`,
      r`3.0 N/C, pointing south`,
      r`3000 N/C, pointing south`,
    ],
    correctAnswer: 3,
    explanation: r`The field is the force per unit charge: E = F/q₀ = 6.0 × 10⁻⁶ N ÷ 2.0 × 10⁻⁹ C = 3000 N/C, and with a positive test charge it points the same way as the force, south. North would be right only for a negative test charge. Multiplying instead of dividing gives 1.2 × 10⁻¹⁴, and 3.0 N/C reads nC as μC.`,
  },
  [r`How is the electric field like the gravitational field near Earth?`]: {
    question: r`At one spot in a lab, a 0.50 kg block feels a gravitational force of 4.9 N, and a +2.0 μC bead feels an electric force of 0.010 N. What are the gravitational field and the electric field at that spot?`,
    options: [
      r`9.8 N/kg and 5000 N/C`,
      r`2.5 N/kg and 5000 N/C`,
      r`9.8 N/kg and 2.0 × 10⁻⁸ N/C`,
      r`2.5 N/kg and 2.0 × 10⁻⁸ N/C`,
    ],
    correctAnswer: 0,
    explanation: r`Each field is a force per unit of what feels it: g = F/m = 4.9 N ÷ 0.50 kg = 9.8 N/kg, and E = F/q = 0.010 N ÷ 2.0 × 10⁻⁶ C = 5000 N/C. The value 2.5 comes from multiplying 4.9 by 0.50, and 2.0 × 10⁻⁸ from multiplying 0.010 by the charge. Both fields come from dividing, never multiplying.`,
  },
  [r`What force does an electric field put on a charge placed in it?`]: {
    question: r`A dust grain carrying −3.0 nC sits where the electric field is 4000 N/C pointing straight down. What electric force acts on the grain?`,
    options: [
      r`1.2 × 10⁻⁵ N, downward`,
      r`7.5 × 10⁻¹³ N, upward`,
      r`1.2 × 10⁻⁵ N, upward`,
      r`1.2 × 10⁻² N, upward`,
    ],
    correctAnswer: 2,
    explanation: r`The size is |q|E = 3.0 × 10⁻⁹ C × 4000 N/C = 1.2 × 10⁻⁵ N, and a negative charge is pushed against the field, so the force points up. Pointing it downward treats the grain as positive. 7.5 × 10⁻¹³ comes from dividing the charge by the field, and 1.2 × 10⁻² N reads nC as μC.`,
  },
  [r`A test charge is doubled, or swapped for a negative one. What happens to the field at that point?`]: {
    question: r`At one fixed point near a charged sphere, a student measures the force on test charges of +1, +2, +3 and +4 nC in turn and plots force against test charge. What does the graph look like, and what does it say about the field at that point?`,
    options: [
      r`A line through the origin; its slope is one fixed field`,
      r`A flat line; the force is the same for every test charge`,
      r`A line through the origin; the field grows as q grows`,
      r`A curve that levels off; the field falls as q grows`,
    ],
    correctAnswer: 0,
    explanation: r`The field belongs to the sphere and the location, so it is the same for every test charge; F = qE then grows in step with q, giving a straight line through the origin whose slope is E. A flat line would mean the force ignores the test charge. A rising line does not mean a rising field: the force grows while the ratio F/q stays fixed, and nothing makes the line level off.`,
  },
  [r`How big is the electric field of a point charge?`]: {
    question: r`A small bead carries −6.0 nC. What is the size of the electric field it sets up at a point 0.30 m away? (k = 9.0 × 10⁹ N·m²/C²)`,
    options: [
      r`−600 N/C`,
      r`600 N/C`,
      r`180 N/C`,
      r`60 N/C`,
    ],
    correctAnswer: 1,
    explanation: r`|E| = k|Q|/r² = (9.0 × 10⁹)(6.0 × 10⁻⁹)/(0.30)² = 54/0.090 = 600 N/C, using the magnitude of the charge. A size cannot be negative: the minus sign only tells the direction, toward the bead. 180 N/C forgets to square the distance, and 60 N/C squares 0.30 as 0.90.`,
  },
  [r`Which way does the field of a point charge point?`]: {
    question: r`A −2.0 nC charge is fixed at the origin. Point A is at x = +0.50 m and point B is at x = −0.50 m. Which way does the charge's field point at A and at B?`,
    options: [
      r`Toward +x at A, and toward −x at B`,
      r`Toward −x at A and also at B`,
      r`Toward +x at A and also at B`,
      r`Toward −x at A, and toward +x at B`,
    ],
    correctAnswer: 3,
    explanation: r`A negative charge's field points toward it, so at A (to its right) the field points in the −x direction and at B (to its left) it points in the +x direction. The reverse pair is the outward field of a positive charge, the common trap. A point charge's field runs along the line through the charge, so it cannot point the same way on opposite sides of it.`,
  },
  [r`How does a point charge's field change when the distance doubles or triples, or the charge doubles?`]: {
    question: r`A field meter held 1.0 m from a charged pith ball reads 360 N/C. What does it read when carried out to 3.0 m, and what would it read at 3.0 m if the ball's charge were then doubled?`,
    options: [
      r`120 N/C, then 240 N/C`,
      r`40 N/C, then 160 N/C`,
      r`40 N/C, then 80 N/C`,
      r`40 N/C, then 20 N/C`,
    ],
    correctAnswer: 2,
    explanation: r`Three times as far gives a ninth of the field, 360 ÷ 9 = 40 N/C, and doubling the source charge doubles the field at every distance, giving 80 N/C. 120 N/C treats the law as inverse rather than inverse-square. 160 N/C squares the charge factor too, and 20 N/C halves the field when the charge doubles.`,
  },
  [r`How many charges appear in a point charge's field, compared with the force between two charges?`]: {
    question: r`A +3.0 nC charge is fixed 0.30 m from point P, and a +5.0 nC bead is then placed at P. What are the field at P due to the fixed charge and the force on the bead? (k = 9.0 × 10⁹ N·m²/C²)`,
    options: [
      r`300 N/C and 1.5 × 10⁻⁶ N`,
      r`500 N/C and 1.5 × 10⁻⁶ N`,
      r`1.5 × 10⁻⁶ N/C and 1.5 × 10⁻⁶ N`,
      r`300 N/C and 9.0 × 10⁻⁷ N`,
    ],
    correctAnswer: 0,
    explanation: r`The field contains only the source charge: E = (9.0 × 10⁹)(3.0 × 10⁻⁹)/(0.30)² = 27/0.090 = 300 N/C. The force brings in the bead's charge: F = 5.0 × 10⁻⁹ C × 300 N/C = 1.5 × 10⁻⁶ N. 500 N/C uses the bead as the source, putting both charges into the field gives the force's number with a field's unit, and 9.0 × 10⁻⁷ N multiplies the field by the source charge instead of the bead's.`,
  },

  // Video 2
  [r`Before using $|E| = k|Q|/r^2$, what units must the charge and the distance be in?`]: {
    question: r`A +2.0 μC charge sits on an insulating stand. What is the size of its electric field at a point 3.0 cm away? (k = 9.0 × 10⁹ N·m²/C²)`,
    options: [
      r`2.0 × 10³ N/C`,
      r`2.0 × 10⁴ N/C`,
      r`2.0 × 10⁵ N/C`,
      r`2.0 × 10⁷ N/C`,
    ],
    correctAnswer: 3,
    explanation: r`Convert first: 2.0 μC = 2.0 × 10⁻⁶ C and 3.0 cm = 0.030 m, so E = (9.0 × 10⁹)(2.0 × 10⁻⁶)/(9.0 × 10⁻⁴) = 2.0 × 10⁷ N/C. Leaving the distance as 3.0 gives 2.0 × 10³. Reading μC as nC gives 2.0 × 10⁴, and using 0.30 m for 3.0 cm gives 2.0 × 10⁵.`,
  },
  [r`What is the two-step method for the field of a point charge at a point?`]: {
    question: r`Point P is 0.20 m due east of a −4.0 nC charge. Using the two-step method, what are the size and direction of the charge's field at P? (k = 9.0 × 10⁹ N·m²/C²)`,
    options: [
      r`900 N/C, pointing east`,
      r`900 N/C, pointing west`,
      r`180 N/C, pointing west`,
      r`180 N/C, pointing east`,
    ],
    correctAnswer: 1,
    explanation: r`Size first, with the magnitude of the charge: (9.0 × 10⁹)(4.0 × 10⁻⁹)/(0.20)² = 36/0.040 = 900 N/C. Then direction from the sign: the field points toward a negative charge, and the charge lies west of P, so the field points west. East is the outward direction of a positive source, and 180 N/C forgets to square 0.20 m.`,
  },
  [r`How do you find the force on a charge placed in a known field?`]: {
    question: r`A sulfate ion (charge −2e, with e = 1.6 × 10⁻¹⁹ C) sits in a field of 5.0 × 10³ N/C that points west. What electric force acts on the ion?`,
    options: [
      r`1.6 × 10⁻¹⁵ N, toward the east`,
      r`1.6 × 10⁻¹⁵ N, toward the west`,
      r`8.0 × 10⁻¹⁶ N, toward the east`,
      r`3.2 × 10⁻¹⁵ N, toward the east`,
    ],
    correctAnswer: 0,
    explanation: r`|F| = |q|E = 3.2 × 10⁻¹⁹ C × 5.0 × 10³ N/C = 1.6 × 10⁻¹⁵ N, and a negative ion is pushed against the field, so toward the east. West is the direction for a positive ion. 8.0 × 10⁻¹⁶ N uses a single e instead of 2e, and 3.2 × 10⁻¹⁵ N doubles the charge a second time.`,
  },
  [r`How do you find the field at a point from the measured force on a test charge?`]: {
    question: r`In an old cathode-ray tube, an electron (charge −1.6 × 10⁻¹⁹ C) at one point feels an electric force of 3.2 × 10⁻¹⁵ N directed toward the screen. What is the electric field at that point?`,
    options: [
      r`2.0 × 10⁴ N/C, toward the screen`,
      r`5.0 × 10⁻⁵ N/C, away from the screen`,
      r`2.0 × 10⁴ N/C, away from the screen`,
      r`3.2 × 10⁻¹⁵ N/C, away from the screen`,
    ],
    correctAnswer: 2,
    explanation: r`E = F/|q| = 3.2 × 10⁻¹⁵ N ÷ 1.6 × 10⁻¹⁹ C = 2.0 × 10⁴ N/C, and because the test charge is negative the field points opposite to the force, away from the screen. Pointing the field toward the screen copies the force's direction. 5.0 × 10⁻⁵ comes from dividing the charge by the force, and 3.2 × 10⁻¹⁵ reports the force itself as the field.`,
  },
  [r`How do you find a source charge from the field it makes at a known distance?`]: {
    question: r`A tiny charged probe dangles beneath a weather balloon. A sensor 0.60 m from the probe reads a field of 250 N/C directed straight away from it. What charge does the probe carry? (k = 9.0 × 10⁹ N·m²/C²)`,
    options: [
      r`+10 nC`,
      r`−10 nC`,
      r`+17 nC`,
      r`−17 nC`,
    ],
    correctAnswer: 0,
    explanation: r`|Q| = Er²/k = (250)(0.36)/(9.0 × 10⁹) = 90/(9.0 × 10⁹) = 1.0 × 10⁻⁸ C, which is 10 nC, and a field pointing away from its source means the source is positive. The negative answers read an outward field as a sign of negative charge. 17 nC comes from using r instead of r²: 250 × 0.60 = 150, and 150/(9.0 × 10⁹) is about 1.7 × 10⁻⁸ C.`,
  },
  [r`The distance from a point charge is multiplied by $n$. What happens to the field, and how do you go the other way?`]: {
    question: r`A sensor 4.0 cm from a small charged bead reads a field E. It is slid straight away from the bead until it reads E/25. How far is the sensor from the bead now?`,
    options: [
      r`100 cm`,
      r`20 cm`,
      r`16 cm`,
      r`0.80 cm`,
    ],
    correctAnswer: 1,
    explanation: r`A field 25 times weaker needs a distance √25 = 5 times larger, so the sensor is 5 × 4.0 = 20 cm from the bead. 100 cm multiplies the distance by 25 instead of by its square root. 16 cm is how far the sensor moved, not its distance from the bead, and 0.80 cm moves it closer, which would make the field stronger.`,
  },
  [r`When working backward from a force on a NEGATIVE test charge, what is the common trap?`]: {
    question: r`A student maps the field around a charged sphere with a NEGATIVELY charged probe. At every spot she tests, the force on the probe points toward the sphere. What should she conclude?`,
    options: [
      r`The field points toward the sphere, so the sphere is negative`,
      r`The field points toward the sphere, so the sphere is positive`,
      r`The field points away from the sphere, so the sphere is negative`,
      r`The field points away from the sphere, so the sphere is positive`,
    ],
    correctAnswer: 3,
    explanation: r`On a negative probe the force points against the field, so the field points away from the sphere, and a field pointing away from a charge means that charge is positive. Taking the force's direction as the field's gives a field toward the sphere, the common trap. Pairing an outward field with a negative sphere mixes up the rule for a source's field direction.`,
  },

  // Video 3
  [r`What symbol stands for the net electric field at a point, and what is its SI unit?`]: {
    question: r`Three charges near point P each set up a field there: 6.0 N/C pointing north, 6.0 N/C pointing south and 8.0 N/C pointing east. What is $\vec{E}_{\text{net}}$ at P?`,
    options: [
      r`20 N/C, pointing east`,
      r`8.0 N/C, pointing east`,
      r`10 N/C, pointing northeast`,
      r`14 N/C, pointing east`,
    ],
    correctAnswer: 1,
    explanation: r`$\vec{E}_{\text{net}}$ is the vector sum, so the north and south fields cancel and only the 8.0 N/C east field is left. 20 N/C adds the three sizes as plain numbers, and 14 N/C adds one 6.0 to the 8.0 even though that pair has already cancelled. 10 N/C combines one 6.0 with the 8.0 at right angles and forgets the field pointing the other way.`,
  },
  [r`What is the superposition principle for electric fields?`]: {
    question: r`Charge A alone sets up 400 N/C at point P. Charge B is then fixed nearby, and the net field at P becomes zero. What is B's own field at P, and what is A's own field at P now?`,
    options: [
      r`400 N/C along A's field; A's own is now zero`,
      r`800 N/C against A's field; A's own is still 400 N/C`,
      r`400 N/C against A's field; A's own is now zero`,
      r`400 N/C against A's field; A's own is still 400 N/C`,
    ],
    correctAnswer: 3,
    explanation: r`Each charge's field is found as if the others were not there, so A still gives 400 N/C at P, and a zero net field means B gives 400 N/C pointing the opposite way. Saying A's field dropped to zero treats cancelling as destroying a field rather than adding two vectors. A field along A's would double the net, and 800 N/C against A's would leave 400 N/C pointing B's way.`,
  },
  [r`How do you add the fields of charges that sit on one line?`]: {
    question: r`Two small beads are glued to a long insulating ruler: a +6.0 nC bead at the 0 cm mark and a −1.0 nC bead at the 30 cm mark. Calling the direction of increasing ruler marks positive, what is the net field at the 60 cm mark? (k = 9.0 × 10⁹ N·m²/C²)`,
    options: [
      r`50 N/C, in the negative direction`,
      r`250 N/C, in the positive direction`,
      r`50 N/C, in the positive direction`,
      r`250 N/C, in the negative direction`,
    ],
    correctAnswer: 2,
    explanation: r`The +6.0 nC bead is 0.60 m away and gives (9.0 × 10⁹)(6.0 × 10⁻⁹)/(0.60)² = 150 N/C pointing away from it, so +150; the −1.0 nC bead is 0.30 m away and gives 9.0/0.090 = 100 N/C pointing back toward it, so −100. The signed sum is +50 N/C. 250 N/C adds the sizes without signs, and the negative direction flips which field is larger.`,
  },
  [r`At a point between two OPPOSITE charges, how do their two fields combine?`]: {
    question: r`In a tabletop model of a salt bridge, a +5.0 nC bead and a −5.0 nC bead are held 0.60 m apart. What does a field sensor placed midway between the beads read? (k = 9.0 × 10⁹ N·m²/C²)`,
    options: [
      r`1000 N/C, toward the +5.0 nC`,
      r`1000 N/C, toward the −5.0 nC`,
      r`500 N/C, toward the −5.0 nC`,
      r`0 N/C, as the fields cancel`,
    ],
    correctAnswer: 1,
    explanation: r`Each charge is 0.30 m away and gives (9.0 × 10⁹)(5.0 × 10⁻⁹)/(0.30)² = 500 N/C. The positive charge's field points away from it, toward the negative charge, and the negative charge's field points toward itself, so both point toward the −5.0 nC and add to 1000 N/C. Cancelling them treats opposite charges like like charges, and 500 N/C counts only one of the two fields.`,
  },
  [r`At a point between two LIKE charges, how do their two fields combine?`]: {
    question: r`Two beads sit on a straight insulating track: a +1.0 nC bead at the 0 cm mark and a +8.0 nC bead at the 30 cm mark. What does a small field probe at the 10 cm mark read? (k = 9.0 × 10⁹ N·m²/C²)`,
    options: [
      r`900 N/C, toward the +8.0 nC bead`,
      r`2700 N/C, toward the +1.0 nC bead`,
      r`2700 N/C, toward the +8.0 nC bead`,
      r`900 N/C, toward the +1.0 nC bead`,
    ],
    correctAnswer: 3,
    explanation: r`The +1.0 nC bead is 0.10 m away and gives 9.0/0.010 = 900 N/C pointing away from it, toward the other bead; the +8.0 nC bead is 0.20 m away and gives 72/0.040 = 1800 N/C pointing away from it, toward the +1.0 nC bead. Between like charges the fields oppose, so the net is 900 N/C toward the +1.0 nC bead: the larger field wins even though the probe is nearer the smaller charge. 2700 N/C adds the two, and pointing toward the +8.0 nC bead assumes the nearer charge must win.`,
  },
  [r`What is a null point, and what force acts on a charge placed there?`]: {
    question: r`At point N, one charge alone gives a field of 2000 N/C pointing east and a second charge alone gives 2000 N/C pointing west. A −3.0 nC bead is placed at N. What electric force acts on the bead?`,
    options: [
      r`6.0 × 10⁻⁶ N, pointing to the west`,
      r`1.2 × 10⁻⁵ N, pointing to the east`,
      r`Zero, as the net field there is zero`,
      r`1.2 × 10⁻⁵ N, pointing to the west`,
    ],
    correctAnswer: 2,
    explanation: r`The two fields are equal and opposite, so N is a null point and F = qE_net = 0 for a charge of either sign. 6.0 × 10⁻⁶ N is the push from one field alone, and 1.2 × 10⁻⁵ N adds the two pushes as if they pointed the same way. A negative bead reverses each push but does not stop them cancelling.`,
  },
  [r`Where is the null point of two LIKE charges?`]: {
    question: r`A +2.0 nC bead and a +5.0 nC bead hang 1.0 m apart from silk threads. Along the line through them, where could a tiny test bead sit and feel no electric force at all?`,
    options: [
      r`Between them, closer to the +2.0 nC charge`,
      r`Between them, closer to the +5.0 nC charge`,
      r`Left of the +2.0 nC charge, outside the pair`,
      r`Right of the +5.0 nC charge, outside the pair`,
    ],
    correctAnswer: 0,
    explanation: r`Between two like charges the fields point opposite ways, so that is where they can cancel, and the point must sit nearer the smaller charge so that being closer makes up for being smaller. Nearer the +5.0 nC the larger charge's field wins. Outside the pair both fields point the same way, away from both charges, so they add.`,
  },
  [r`Where is the null point of two OPPOSITE charges?`]: {
    question: r`A long meter stick is laid along a line. A +3.0 nC bead is taped at its 0 m mark and a −12 nC bead at its 1.0 m mark; marks to the left of 0 count as negative. At which mark along that line do the two beads' fields cancel?`,
    options: [
      r`At the +0.33 m mark`,
      r`At the −1.0 m mark`,
      r`At the +2.0 m mark`,
      r`At the −0.33 m mark`,
    ],
    correctAnswer: 1,
    explanation: r`For opposite charges the null point lies outside the pair, beyond the smaller charge, so to the left of 0: r₁/r₂ = √(3/12) = 1/2 with r₂ = r₁ + 1.0 m gives r₁ = 1.0 m, the −1.0 m mark (check: 3/1² = 12/2²). The +0.33 m mark uses the right ratio but between the beads, where both fields point toward the −12 nC and add. The +2.0 m mark is beyond the larger charge, whose field always wins there, and the −0.33 m mark skips the square root.`,
  },
  [r`How do you locate the null point of two charges?`]: {
    question: r`Two dust grains carrying +25 nC and +4.0 nC float 1.4 m apart. How far from the +4.0 nC grain is the spot between them where their fields cancel?`,
    options: [
      r`0.70 m`,
      r`0.19 m`,
      r`0.40 m`,
      r`1.0 m`,
    ],
    correctAnswer: 2,
    explanation: r`Setting the sizes equal gives r₂₅/r₄ = √(25/4) = 2.5, and with r₂₅ + r₄ = 1.4 m that makes 3.5r₄ = 1.4 m, so r₄ = 0.40 m (check: 4.0/0.40² = 25/1.0² = 25). 0.19 m uses the charge ratio 6.25 without the square root. 1.0 m is the distance from the larger charge, and 0.70 m, the midpoint, works only for equal charges.`,
  },
  [r`How do you add electric fields that do not lie on one line?`]: {
    question: r`At point P, charge A alone gives a field of 300 N/C along +x. Charge B alone gives a field of 500 N/C whose components are 300 N/C along −x and 400 N/C along +y. What is the net field at P?`,
    options: [
      r`400 N/C, pointing along +y`,
      r`800 N/C, pointing along +y`,
      r`200 N/C, pointing along +x`,
      r`600 N/C, pointing along +x`,
    ],
    correctAnswer: 0,
    explanation: r`Add the components separately: x gives 300 − 300 = 0 and y gives 0 + 400 = 400, so E = √(0² + 400²) = 400 N/C along +y. 800 N/C adds the two sizes as if the fields were parallel, and 200 N/C subtracts the sizes. 600 N/C drops the minus sign on B's x-component.`,
  },
  [r`How can symmetry save work when adding fields?`]: {
    question: r`Three equal positive charges sit at the corners of an equilateral triangle, and each alone gives a field of size E at the center. One charge is removed. What is the net field at the center now?`,
    options: [
      r`Zero, as the other two still cancel`,
      r`E, pointing away from the empty corner`,
      r`2E, pointing toward the empty corner`,
      r`E, pointing toward the empty corner`,
    ],
    correctAnswer: 3,
    explanation: r`With all three present the fields cancel, so the two that remain must add to exactly the opposite of the removed charge's field. That charge's field at the center pointed away from its corner, so the two left over give E pointing toward the empty corner. Two equal fields 120° apart do not cancel each other, and their sum has size E, not 2E.`,
  },

  // Video 4
  [r`What is the first step in finding the net field of several charges at a point?`]: {
    question: r`A +4.0 nC charge sits 0.20 m due east of point P, and a −1.0 nC charge sits 0.10 m due north of P. Found one at a time, what are the two fields at P? (k = 9.0 × 10⁹ N·m²/C²)`,
    options: [
      r`900 N/C east and 900 N/C south`,
      r`900 N/C west and 900 N/C south`,
      r`900 N/C west and 900 N/C north`,
      r`900 N/C east and 900 N/C north`,
    ],
    correctAnswer: 2,
    explanation: r`Each field is found alone: the +4.0 nC gives 36/0.040 = 900 N/C pointing away from it, and since it lies east of P that is west; the −1.0 nC gives 9.0/0.010 = 900 N/C pointing toward it, which is north. Pointing the first field east treats a positive charge's field as pointing inward. Pointing the second south draws a negative charge's field outward.`,
  },
  [r`Two positive charges each give an "away" field at the point midway between them. Do the two fields add or subtract?`]: {
    question: r`Two small beads, +2.0 nC and +6.0 nC, hang 0.60 m apart. A field sensor is placed exactly halfway between them. What net field does it read, and which way does it point? (k = 9.0 × 10⁹ N·m²/C²)`,
    options: [
      r`800 N/C, toward the +2.0 nC`,
      r`400 N/C, toward the +2.0 nC`,
      r`400 N/C, toward the +6.0 nC`,
      r`800 N/C, toward the +6.0 nC`,
    ],
    correctAnswer: 1,
    explanation: r`At 0.30 m the +2.0 nC gives 18/0.090 = 200 N/C and the +6.0 nC gives 54/0.090 = 600 N/C, each pointing away from its own bead, so at the midpoint they point opposite ways and subtract to 400 N/C. The larger field belongs to the +6.0 nC and points away from it, so the net points toward the +2.0 nC. 800 N/C adds two "away" fields as if they pointed the same way.`,
  },
  [r`What must you decide before solving for a null point?`]: {
    question: r`A +1.0 nC charge is fixed at x = 0 and a −4.0 nC charge at x = 0.30 m. A student sets k(1.0 nC)/r₁² = k(4.0 nC)/r₂² for a point between them and gets x = 0.10 m. Where is the null point actually?`,
    options: [
      r`At x = 0.10 m, as she found`,
      r`Outside, at x = −0.30 m`,
      r`Outside, at x = +0.60 m`,
      r`Between, at x = 0.20 m`,
    ],
    correctAnswer: 1,
    explanation: r`Decide the region first: between opposite charges both fields point toward the negative charge and add, so no null point can lie there. It lies outside, beyond the smaller charge: r₁/r₂ = 1/2 with r₂ = r₁ + 0.30 m gives r₁ = 0.30 m, at x = −0.30 m. x = +0.60 m is beyond the larger charge, whose field always wins, and x = 0.20 m is still between the charges.`,
  },
  [r`How do you finish locating the null point between two like charges a distance $d$ apart?`]: {
    question: r`A +1.0 nC bead and a +4.0 nC bead sit 0.90 m apart on an insulating rail. How far from the +1.0 nC bead is the spot where their fields cancel, and how big is each bead's field at that spot? (k = 9.0 × 10⁹ N·m²/C²)`,
    options: [
      r`0.30 m, where each field is 100 N/C`,
      r`0.60 m, where each field is 25 N/C`,
      r`0.18 m, where each field is 280 N/C`,
      r`0.45 m, where each field is 44 N/C`,
    ],
    correctAnswer: 0,
    explanation: r`r₁/r₂ = √(1.0/4.0) = 1/2 and r₁ + r₂ = 0.90 m give r₁ = 0.30 m; check: 9.0/0.30² = 100 N/C and 36/0.60² = 100 N/C, equal as they must be. 0.60 m puts the spot nearer the larger charge, 0.18 m uses the ratio 1/4 without the square root, and 0.45 m, the midpoint, works only for equal charges. At each of those the two fields do not match.`,
  },
  [r`How do you split a field into components using the right triangle from the charge to the point?`]: {
    question: r`A negative charge sits at the origin. At point P = (0.30 m, 0.40 m) its field has size 500 N/C. What are the field's x- and y-components at P?`,
    options: [
      r`Ex = +300 N/C, Ey = +400 N/C`,
      r`Ex = −400 N/C, Ey = −300 N/C`,
      r`Ex = −250 N/C, Ey = −250 N/C`,
      r`Ex = −300 N/C, Ey = −400 N/C`,
    ],
    correctAnswer: 3,
    explanation: r`The triangle from the charge to P has legs 0.30 m and 0.40 m and hypotenuse 0.50 m, so the components have sizes 500 × 0.6 = 300 and 500 × 0.8 = 400. The field points toward a negative charge, back toward the origin, so both are negative. Positive components draw the field outward, swapping 300 and 400 matches each fraction to the wrong leg, and splitting 500 evenly ignores the triangle.`,
  },
  [r`Two equal positive charges sit symmetrically on either side of the y-axis. Which component of their net field survives at a point on the axis, and what if one charge is made negative?`]: {
    question: r`Equal charges sit at (−a, 0) and (+a, 0), and point P is on the y-axis below them, at (0, −b). Which way does the net field at P point when both charges are positive, and when only the right-hand charge is made negative?`,
    options: [
      r`Both +: along −y; right one −: along −x`,
      r`Both +: along +y; right one −: along +x`,
      r`Both +: along −y; right one −: along +x`,
      r`Both +: along −y; right one −: along −y`,
    ],
    correctAnswer: 2,
    explanation: r`With both positive, each field points away from its charge, down and outward, so the x-parts cancel and the y-parts add, along −y. Make the right charge negative and its field points toward it, up and to the right; now the y-parts cancel and the x-parts add, along +x, from the positive charge's side toward the negative one's. Along +y draws the fields inward, along −x points toward the positive side, and along −y keeps the component that now cancels.`,
  },
  [r`How do you turn a net field into the force on a charge placed there?`]: {
    question: r`The net field at point P, from several fixed charges, is 2.5 × 10³ N/C pointing 30° north of east. An electron (charge −1.6 × 10⁻¹⁹ C) is placed at P. What force acts on it?`,
    options: [
      r`4.0 × 10⁻¹⁶ N, 30° south of west`,
      r`4.0 × 10⁻¹⁶ N, 30° north of east`,
      r`4.0 × 10⁻¹⁶ N, 30° north of west`,
      r`6.4 × 10⁻²³ N, 30° south of west`,
    ],
    correctAnswer: 0,
    explanation: r`$\vec{F} = q\vec{E}_{\text{net}}$: the size is 1.6 × 10⁻¹⁹ C × 2.5 × 10³ N/C = 4.0 × 10⁻¹⁶ N, and a negative charge is pushed exactly opposite the net field, which is 30° south of west. 30° north of east is the direction for a positive charge. 30° north of west reverses only the east-west part, and 6.4 × 10⁻²³ N divides the charge by the field.`,
  },

  // Video 5
  [r`What symbol stands for the electric dipole moment, and what is its SI unit?`]: {
    question: r`A bond has a dipole moment of 4.8 × 10⁻³⁰ C·m and a length of 1.0 × 10⁻¹⁰ m. Modelled as two equal and opposite charges, how big is the charge on each end? (e = 1.6 × 10⁻¹⁹ C)`,
    options: [
      r`2.4 × 10⁻²⁰ C, about 0.15e`,
      r`4.8 × 10⁻⁴⁰ C, far below e`,
      r`4.8 × 10⁻²⁰ C, about 3.3e`,
      r`4.8 × 10⁻²⁰ C, about 0.30e`,
    ],
    correctAnswer: 3,
    explanation: r`p = qd, so q = p/d = (4.8 × 10⁻³⁰ C·m)/(1.0 × 10⁻¹⁰ m) = 4.8 × 10⁻²⁰ C, which is 0.30e: C·m divided by m leaves coulombs. 4.8 × 10⁻⁴⁰ C multiplies by the length instead of dividing. 2.4 × 10⁻²⁰ C splits p between the two ends, and 3.3e divides e by the charge instead of the charge by e.`,
  },
  [r`What are the rules for drawing electric field lines?`]: {
    question: r`A student is sketching the field lines of a single isolated −Q charge, with no other charges anywhere nearby. Which sketch follows the rules for field lines?`,
    options: [
      r`Lines leave the charge and run straight out to infinity`,
      r`Lines come in from infinity and end on the charge`,
      r`Lines form closed circles centered on the charge`,
      r`Lines leave the charge, loop out and end back on it`,
    ],
    correctAnswer: 1,
    explanation: r`Field lines start on positive charges and end on negative ones, so with no positive charge present they come in from infinity and end on the −Q, pointing radially inward. Lines running outward belong to a positive charge. Closed circles and loops that return to the same charge break the rule that lines begin on + and end on −.`,
  },
  [r`Why can two electric field lines never cross?`]: {
    question: r`A student's sketch of the field near two charges shows two field lines crossing each other at point X. If such a crossing were real, what would it mean for a proton placed at X?`,
    options: [
      r`It would feel no force, as the two lines cancel at X`,
      r`It would feel twice the force, as two lines meet at X`,
      r`It would be pushed two ways at once, which cannot happen`,
      r`It would follow whichever of the two lines is steeper`,
    ],
    correctAnswer: 2,
    explanation: r`The field has a single direction at every point, and the force on the proton points along it, so a crossing would demand two directions of force at once; that is why lines never cross. Lines are not separate forces that cancel or double where they meet. Steepness carries no meaning either: spacing shows strength and the tangent shows direction.`,
  },
  [r`What does the spacing of field lines tell you?`]: {
    question: r`In a field-line sketch of a dipole, the lines are packed tightly in the region between the two charges and spread far apart off to the sides. Where would a small test charge feel the strongest electric force?`,
    options: [
      r`Between the charges, where the lines are crowded`,
      r`Far off to the side, where lines spread out widely`,
      r`In a gap between drawn lines, where none passes`,
      r`At any point on one line, as a line has one strength`,
    ],
    correctAnswer: 0,
    explanation: r`Line spacing shows field strength: where the lines crowd together the field is strong, so the force qE is largest between the charges. Where the lines spread out the field is weak. Gaps between drawn lines still have a field, since only a sample of lines is drawn, and the strength changes along a line as the spacing changes.`,
  },
  [r`What field-line pattern shows a uniform field, and where is one found?`]: {
    question: r`Which arrangement produces a field whose lines are straight, parallel and evenly spaced over a wide region?`,
    options: [
      r`Two equal positive point charges set close together`,
      r`A small charged sphere, viewed from a long way off`,
      r`Two equal and opposite point charges set close together`,
      r`Two large parallel plates with equal and opposite charge`,
    ],
    correctAnswer: 3,
    explanation: r`Two large plates with equal and opposite charges make a uniform field between them, with straight, parallel, evenly spaced lines running from the + plate to the − plate. Two equal positive charges push their lines apart around a null point. A sphere's lines spread out radially, and a dipole's lines curve from + around to −.`,
  },
  [r`What do the field lines of two equal positive charges look like?`]: {
    question: r`A student sketches two equal positive charges with several lines running straight from one charge to the other through the midpoint. What is wrong with the sketch?`,
    options: [
      r`Nothing; lines run from one + charge across to the other`,
      r`The lines should be densest at the midpoint, not sparse`,
      r`Lines cannot join two + charges; the midpoint is a null point`,
      r`The lines should stop at the midpoint, where they meet`,
    ],
    correctAnswer: 2,
    explanation: r`Field lines start on positive charges and end on negative ones, so no line can join two positive charges; the lines leave both and bend away from each other. The midpoint is the null point, where the two fields cancel, so it is empty of lines, not crowded. Lines also cannot simply stop in empty space where there is no charge.`,
  },
  [r`In a sketch of $+2Q$ and $-Q$, how do the lines leaving $+2Q$ compare with the lines ending on $-Q$?`]: {
    question: r`In a field-line sketch of a +2Q charge near a −Q charge, 16 lines leave the +2Q. Far from the pair, the pattern looks like the field of a single charge. Which one?`,
    options: [
      r`+2Q, with 16 lines pointing outward`,
      r`+Q, with 8 lines pointing outward`,
      r`−Q, with 8 lines pointing inward`,
      r`+3Q, with 24 lines pointing outward`,
    ],
    correctAnswer: 1,
    explanation: r`Line count is proportional to charge, so 8 of the 16 lines end on the −Q and the other 8 run off to infinity. From far away those 8 outward lines look like a single +Q, the pair's net charge. Keeping all 16 ignores the lines that end on −Q, an inward pattern would need a negative net charge, and +3Q adds the sizes of the two charges.`,
  },
  [r`What is an electric dipole, and what do its field lines look like?`]: {
    question: r`A chemist models four molecules as pairs of point charges held 1.0 × 10⁻¹⁰ m apart. Which pair is an electric dipole?`,
    options: [
      r`+0.3e and −0.3e`,
      r`+0.3e and +0.3e`,
      r`+0.3e and −0.6e`,
      r`+0.3e and a neutral atom`,
    ],
    correctAnswer: 0,
    explanation: r`A dipole is a positive charge and an EQUAL negative charge a small distance apart, so +0.3e and −0.3e is the dipole, with lines leaving the + end and looping round to end on the − end. Two like charges send their lines away from each other. Unequal charges leave a net charge, and a single charge beside a neutral atom is not a pair of opposite charges.`,
  },
  [r`Which way does a dipole's field point between its charges, and on the line halfway between them?`]: {
    question: r`A dipole stands upright, with +q above and −q below. Point C is midway between the charges, and point S is far to the right on the horizontal line through C. Which way does the field point at C and at S?`,
    options: [
      r`Down at C, and up at S`,
      r`Up at C, and up at S`,
      r`Down at C, and right at S`,
      r`Down at C, and down at S`,
    ],
    correctAnswer: 3,
    explanation: r`Between the charges the field runs from + to −, so down at C. On the line halfway between them the sideways parts of the two fields cancel and what is left points parallel to the axis, again from the + side toward the − side: down at S as well. Pointing S up reverses that, and pointing it right treats the dipole as a single outward charge.`,
  },
  [r`What three things are true of a conductor in electrostatic equilibrium?`]: {
    question: r`An isolated aluminum cube has been given excess negative charge and has reached electrostatic equilibrium. Which description is correct?`,
    options: [
      r`E = 0 in the metal; charge spread through it; E outside ⊥ faces`,
      r`E inward in the metal; charge on the outer surface; E outside ⊥ faces`,
      r`E = 0 in the metal; charge on the outer surface; E outside ⊥ faces`,
      r`E = 0 in the metal; charge on the outer surface; E outside ∥ faces`,
    ],
    correctAnswer: 2,
    explanation: r`In equilibrium the field inside the metal is zero, all the excess charge sits on the outer surface, and the field just outside is perpendicular (⊥) to the surface, here at right angles to each face. Charge spread through the metal or a field inside it would keep charges moving. A field along (∥) the faces would push the surface charges sideways, so equilibrium rules it out.`,
  },
  [r`Why is the field just outside a conductor in equilibrium perpendicular to its surface?`]: {
    question: r`A field probe held just outside a charged, isolated copper block reads a field that points 30° away from the perpendicular to the surface. What does this reading tell you?`,
    options: [
      r`The charges are still moving; it is not yet in equilibrium`,
      r`It is in equilibrium, with the surface charge lying tilted`,
      r`The field inside the metal must also point at 30° there`,
      r`The excess charge must sit deep inside the metal instead`,
    ],
    correctAnswer: 0,
    explanation: r`A field at an angle has a part along the surface, which pushes the surface charges sideways, so they cannot yet be at rest: the block has not reached equilibrium. In equilibrium the field just outside is exactly perpendicular, whatever the surface's shape. A field inside the metal or charge deep inside would also mean charges still moving.`,
  },
  [r`What is the field outside a charged conducting sphere?`]: {
    question: r`The dome of a Van de Graaff generator, treated as a metal ball 0.20 m in radius, carries +8.0 nC. A student holds a field meter 0.40 m out from the dome's surface. What does the meter read? (k = 9.0 × 10⁹ N·m²/C²)`,
    options: [
      r`450 N/C`,
      r`200 N/C`,
      r`1800 N/C`,
      r`120 N/C`,
    ],
    correctAnswer: 1,
    explanation: r`Outside a charged sphere the field is as if the charge sat at the center, so r = 0.20 + 0.40 = 0.60 m and E = 72/0.36 = 200 N/C. 450 N/C measures 0.40 m from the surface instead of the center, 1800 N/C is the field at the surface itself, and 120 N/C forgets to square 0.60 m.`,
  },
  [r`Why does a car protect the people inside from lightning?`]: {
    question: r`A sensitive field meter is sealed inside a closed, empty metal can. A strongly charged rod is then brought up close to the outside of the can. What does the meter inside read once the charges settle?`,
    options: [
      r`A weak field, as the metal lets some of the rod's field leak in`,
      r`The rod's full field, as metal walls do not block electric fields`,
      r`A reversed field, from charges that gather on the inner walls`,
      r`No field, as charges on the outer surface end the rod's lines`,
    ],
    correctAnswer: 3,
    explanation: r`The can is a hollow conductor: charges shift on its outer surface until the rod's field lines end on them, and with no charge inside, the hollow has no field at all. The same shielding is why a car protects the people in it from lightning. Metal blocks an outside static field completely, and no excess charge gathers on the inner walls of an empty hollow.`,
  },
  [r`What force and torque does a UNIFORM field put on a dipole?`]: {
    question: r`A polar molecule with dipole moment 2.0 × 10⁻²⁹ C·m sits in a uniform field of 3.0 × 10⁵ N/C, with its dipole moment at 90° to the field. What net force and what torque act on it?`,
    options: [
      r`Force 6.0 × 10⁻²⁴ N; torque zero`,
      r`Force zero; torque zero at this angle`,
      r`Force zero; torque 6.0 × 10⁻²⁴ N·m`,
      r`Force 6.0 × 10⁻²⁴ N; torque 6.0 × 10⁻²⁴ N·m`,
    ],
    correctAnswer: 2,
    explanation: r`In a uniform field the two ends feel equal and opposite forces, so the net force is zero, but they turn the molecule: τ = pE sin θ = (2.0 × 10⁻²⁹)(3.0 × 10⁵)(1) = 6.0 × 10⁻²⁴ N·m. A net force would need a field that changes from one end to the other. Zero torque happens only when p lines up with the field, not at 90°, where the torque is largest.`,
  },

  // Video 6
  [r`How do line counts on a field-line diagram give the signs and the ratio of two charges?`]: {
    question: r`In a field-line diagram, 4 lines leave charge B and all 4 end on charge A. Charge A also has 8 more lines ending on it that come in from infinity. Charge B is +2.0 nC. What is charge A?`,
    options: [
      r`+6.0 nC`,
      r`−6.0 nC`,
      r`−2.0 nC`,
      r`−0.67 nC`,
    ],
    correctAnswer: 1,
    explanation: r`Lines ending on a charge make it negative, and A has 4 + 8 = 12 lines ending on it, three times B's 4, so A = −3 × 2.0 nC = −6.0 nC. Lines coming in from infinity still end on A and count toward its charge; ignoring them gives −2.0 nC. +6.0 nC reads ending lines as leaving lines, and −0.67 nC inverts the line ratio.`,
  },
  [r`How do you compare the field at two points on a field-line diagram?`]: {
    question: r`On a field-line diagram, 15 lines cross a small square drawn at point A, and 5 lines cross a square of the same size and orientation at point B. The field at B is 200 N/C. What is the field at A?`,
    options: [
      r`1800 N/C`,
      r`67 N/C`,
      r`200 N/C`,
      r`600 N/C`,
    ],
    correctAnswer: 3,
    explanation: r`Field strength is proportional to line density one for one: A has 15/5 = 3 times the density of B, so its field is 3 × 200 = 600 N/C. 1800 N/C squares the density ratio, the common trap. 67 N/C inverts the ratio, and 200 N/C ignores the line density altogether.`,
  },
  [r`How do you find the force on an electron at a point on a field-line diagram?`]: {
    question: r`On a field-line diagram drawn to scale, the field at point P is 2.5 × 10⁴ N/C and the line through P points straight up. An electron (e = 1.6 × 10⁻¹⁹ C) is placed at P. What force acts on it?`,
    options: [
      r`4.0 × 10⁻¹⁵ N, downward`,
      r`4.0 × 10⁻¹⁵ N, upward`,
      r`6.4 × 10⁻²⁴ N, downward`,
      r`6.4 × 10⁻²⁴ N, upward`,
    ],
    correctAnswer: 0,
    explanation: r`|F| = eE = 1.6 × 10⁻¹⁹ C × 2.5 × 10⁴ N/C = 4.0 × 10⁻¹⁵ N, and an electron is negative, so it is pushed against the line's arrow: downward. Upward is the push a proton would feel. 6.4 × 10⁻²⁴ N divides e by the field instead of multiplying.`,
  },
  [r`What is the field everywhere inside a charged conducting sphere, solid or hollow?`]: {
    question: r`A hollow metal sphere carries −8.0 nC and has reached equilibrium. An electron is placed at rest inside the hollow, off to one side and close to the wall. What happens when it is released?`,
    options: [
      r`It is pushed away from the near wall, across the hollow`,
      r`It drifts to the center, where the walls' pushes balance`,
      r`It stays at rest, as there is no field in the hollow`,
      r`It is pulled to the near wall, where the field is strongest`,
    ],
    correctAnswer: 2,
    explanation: r`The excess charge sits on the outer surface of a conductor and the whole interior is shielded, so the field everywhere inside is zero and the electron feels no force: it stays where it is. Pushing it away from the near wall applies kQ/r² inside the sphere, the common trap. A drift to the center or to the wall needs a force, and with zero field there is none anywhere inside.`,
  },
  [r`How do you find the field just outside the surface of a charged conducting sphere?`]: {
    question: r`A small steel ball of radius 0.15 m and a large one of radius 0.30 m are each given +2.0 nC and set far apart. What field does a meter read just outside the small ball, and just outside the large one? (k = 9.0 × 10⁹ N·m²/C²)`,
    options: [
      r`800 and 200 N/C, both outward`,
      r`800 and 200 N/C, both inward`,
      r`200 and 800 N/C, both outward`,
      r`120 and 60 N/C, both outward`,
    ],
    correctAnswer: 0,
    explanation: r`Just outside, E = kQ/R² with R the radius: 18/0.0225 = 800 N/C for the small ball and 18/0.090 = 200 N/C for the large one, perpendicular to each surface and outward because the charge is positive. Inward would be right for negative balls. Swapping the values gives the larger ball the stronger field, and 120 and 60 N/C forget to square the radius.`,
  },
  [r`You know the field at a charged sphere's surface. What is it at $n$ times the radius?`]: {
    question: r`A probe touching the outside of a charged copper ball, 5.0 cm in radius, reads 2700 N/C. The probe is then pulled straight out until it is 10 cm clear of the ball. What does it read now?`,
    options: [
      r`675 N/C`,
      r`900 N/C`,
      r`1350 N/C`,
      r`300 N/C`,
    ],
    correctAnswer: 3,
    explanation: r`Distances are measured from the center: the point is 5.0 + 10 = 15 cm from it, 3 times the radius, so the field is 2700/3² = 300 N/C. 675 N/C measures from the surface and takes the point as 2 radii out. 900 N/C divides by 3 instead of 9, and 1350 N/C uses 1/r instead of 1/r² with the distance measured from the surface.`,
  },

  // Video 7
  [r`What symbol stands for the potential difference across two plates, and what is its SI unit?`]: {
    question: r`Two plates are held at a potential difference of 1.5 kV. How much energy does the field give a +2.0 μC charge carried from the positive plate to the negative plate?`,
    options: [
      r`7.5 × 10⁸ J`,
      r`3.0 × 10⁻³ J`,
      r`1.3 × 10⁻⁹ J`,
      r`3.0 J`,
    ],
    correctAnswer: 1,
    explanation: r`A volt is a joule per coulomb, so the energy is qΔV = 2.0 × 10⁻⁶ C × 1500 J/C = 3.0 × 10⁻³ J. 7.5 × 10⁸ J divides the voltage by the charge, and 1.3 × 10⁻⁹ J divides the charge by the voltage. 3.0 J reads μC as mC.`,
  },
  [r`What field do two large, parallel plates with equal and opposite charges make?`]: {
    question: r`Two large parallel plates carry equal and opposite charges. Electron 1 is in the gap between them, and electron 2 is 1 cm outside the pair, beyond the positive plate. What electric force does each electron feel?`,
    options: [
      r`1: toward the − plate; 2: nearly no force`,
      r`1: toward the + plate; 2: the same force as 1`,
      r`1: nearly no force; 2: toward the + plate`,
      r`1: toward the + plate; 2: nearly no force`,
    ],
    correctAnswer: 3,
    explanation: r`Between the plates the field is uniform and points from + to −, so electron 1, being negative, is pushed against it, toward the + plate. Outside the plates the field is nearly zero, so electron 2 feels almost nothing. Toward the − plate is the push on a positive charge, and the strong field lies in the gap, not outside it.`,
  },
  [r`Why is the field between two oppositely charged plates uniform, and nearly zero outside?`]: {
    question: r`Each of two large parallel plates, one positive and one negative, would on its own make a field of 4.0 × 10³ N/C on both of its sides. What is the field between the plates, and outside them?`,
    options: [
      r`4.0 × 10³ N/C between, 4.0 × 10³ N/C outside`,
      r`Zero between, 8.0 × 10³ N/C outside`,
      r`8.0 × 10³ N/C between, nearly zero outside`,
      r`8.0 × 10³ N/C between, 8.0 × 10³ N/C outside`,
    ],
    correctAnswer: 2,
    explanation: r`The + plate's field points away from it on both sides and the − plate's points toward it on both sides. Between the plates both point from + toward −, so they add to 8.0 × 10³ N/C; outside they point opposite ways and cancel. Zero between and strong outside is the pattern for two plates of the same sign, and the other answers count only one plate or forget the cancelling.`,
  },
  [r`What is the field between two plates held at a potential difference?`]: {
    question: r`Two parallel plates in a small ion detector are 2.5 mm apart and held at a potential difference of 50 V. What is the field between them?`,
    options: [
      r`2.0 × 10⁴ V/m`,
      r`2.0 × 10¹ V/m`,
      r`2.0 × 10³ V/m`,
      r`1.3 × 10⁻¹ V/m`,
    ],
    correctAnswer: 0,
    explanation: r`E = ΔV/d with d in meters: 2.5 mm = 2.5 × 10⁻³ m, so E = 50/0.0025 = 2.0 × 10⁴ V/m, the same as N/C. 2.0 × 10¹ leaves the gap in millimeters, and 2.0 × 10³ uses 0.025 m, a slip of one power of ten. 1.3 × 10⁻¹ multiplies the voltage by the gap instead of dividing.`,
  },
  [r`How do the voltage and the gap change the field between two plates?`]: {
    question: r`The field between two parallel plates is E. The voltage across them is tripled and the gap between them is halved. What is the new field?`,
    options: [
      r`1.5 times as strong`,
      r`6 times as strong`,
      r`3 times as strong`,
      r`12 times as strong`,
    ],
    correctAnswer: 1,
    explanation: r`E = ΔV/d, so tripling ΔV triples the field and halving d doubles it: 3 × 2 = 6 times as strong. 1.5 times divides by 2 instead of multiplying, as if a narrower gap weakened the field. 3 times ignores the gap, and 12 times squares the gap factor, which the plate formula does not do.`,
  },
  [r`What force acts on a charge anywhere between two charged plates?`]: {
    question: r`A uniform field of 5000 N/C fills the gap between two plates. A proton sits 1 mm from the negative plate, and an electron sits in the middle of the gap. How do the electric forces on them compare? (e = 1.6 × 10⁻¹⁹ C)`,
    options: [
      r`Both 8.0 × 10⁻¹⁶ N, in the same direction`,
      r`Larger on the proton, the one nearer a plate`,
      r`Larger on the proton, as it has more mass`,
      r`Both 8.0 × 10⁻¹⁶ N, in opposite directions`,
    ],
    correctAnswer: 3,
    explanation: r`The field is the same everywhere between the plates, so F = eE = (1.6 × 10⁻¹⁹)(5000) = 8.0 × 10⁻¹⁶ N on each, whatever its position; the proton is pushed toward the − plate and the electron toward the + plate. Their charges are equal and opposite, so the forces point opposite ways. Nearness to a plate does not change a uniform field, and mass affects acceleration, not the electric force.`,
  },
  [r`What acceleration does a uniform field give a charge, and how do an electron's and a proton's compare?`]: {
    question: r`In a certain uniform field, a proton's acceleration is 3.0 × 10¹⁰ m/s². What is the acceleration of an electron placed in the same field? (The proton's mass is about 1836 times the electron's.)`,
    options: [
      r`3.0 × 10¹⁰ m/s², the opposite way`,
      r`1.6 × 10⁷ m/s², the opposite way`,
      r`5.5 × 10¹³ m/s², the opposite way`,
      r`5.5 × 10¹³ m/s², the same way`,
    ],
    correctAnswer: 2,
    explanation: r`a = qE/m: the forces are equal in size, but the electron's mass is about 1836 times smaller, so its acceleration is about 1836 × 3.0 × 10¹⁰ ≈ 5.5 × 10¹³ m/s², pointing opposite to the proton's because its charge is negative. Keeping 3.0 × 10¹⁰ assumes equal forces mean equal accelerations. 1.6 × 10⁷ divides by 1836 instead of multiplying, and the same direction forgets the sign of the charge.`,
  },
  [r`How does a charge released from rest in a uniform field move?`]: {
    question: r`A proton is released from rest in a uniform electric field and moves 2.0 mm in the first 1.0 ns. How far from its starting point is it after 3.0 ns?`,
    options: [
      r`6.0 mm`,
      r`18 mm`,
      r`10 mm`,
      r`54 mm`,
    ],
    correctAnswer: 1,
    explanation: r`Released from rest with constant acceleration, it moves d = ½at², so the distance grows as the square of the time: 3 times the time gives 9 times the distance, 9 × 2.0 = 18 mm. 6.0 mm assumes a constant speed. 10 mm is only the distance covered during the third nanosecond, and 54 mm grows the distance as the cube of the time.`,
  },
  [r`What path does a charge fired across a uniform electric field follow?`]: {
    question: r`An electron enters the gap between two horizontal plates moving horizontally at 2.0 × 10⁷ m/s, and the plates are 0.10 m long. The field between the plates bends its path, but it does not hit a plate. How long does it spend between the plates?`,
    options: [
      r`5.0 × 10⁻⁹ s, the same as with no field`,
      r`Under 5.0 × 10⁻⁹ s, as the field speeds it up`,
      r`Over 5.0 × 10⁻⁹ s, as it curves round a circle`,
      r`2.0 × 10⁸ s, the same as with no field`,
    ],
    correctAnswer: 0,
    explanation: r`Like a ball thrown horizontally, the electron follows a parabola: the field changes only its velocity along the field, so its horizontal velocity stays 2.0 × 10⁷ m/s and it takes 0.10 ÷ (2.0 × 10⁷) = 5.0 × 10⁻⁹ s to cross. The field does raise its speed, but only through the vertical part. A circular path belongs to a magnetic field, and 2.0 × 10⁸ s divides the speed by the length.`,
  },
  [r`Why can gravity be ignored for an electron or a proton in an electric field?`]: {
    question: r`A proton sits in a uniform electric field of 1000 N/C near Earth's surface. Roughly how does the electric force on it compare with its weight? (e = 1.6 × 10⁻¹⁹ C, $m_p$ = 1.67 × 10⁻²⁷ kg, g = 9.8 N/kg)`,
    options: [
      r`The weight is about 10¹⁰ times the electric force`,
      r`The two forces are within a factor of 10 of each other`,
      r`The electric force is about 1836 times the weight`,
      r`The electric force is about 10¹⁰ times the weight`,
    ],
    correctAnswer: 3,
    explanation: r`The electric force is eE = (1.6 × 10⁻¹⁹)(1000) = 1.6 × 10⁻¹⁶ N, while the weight is mg = (1.67 × 10⁻²⁷)(9.8) ≈ 1.6 × 10⁻²⁶ N, so the electric force is about 10¹⁰ times larger and gravity can be ignored. Reversing the ratio puts the tiny weight on top. 1836 is the proton-to-electron mass ratio, which has nothing to do with this comparison.`,
  },
  [r`When does a charged oil drop hover between two plates?`]: {
    question: r`An oil drop carrying two extra electrons (charge −3.2 × 10⁻¹⁹ C) hovers at rest between two horizontal plates where the field is 4.9 × 10⁴ N/C. What is the drop's mass, and which way does the field point? (g = 9.8 N/kg)`,
    options: [
      r`1.6 × 10⁻¹⁵ kg; the field points up`,
      r`1.5 × 10⁻¹³ kg; the field points down`,
      r`1.6 × 10⁻¹⁵ kg; the field points down`,
      r`1.6 × 10⁻¹⁴ kg; the field points down`,
    ],
    correctAnswer: 2,
    explanation: r`Hovering means qE = mg, so m = qE/g = (3.2 × 10⁻¹⁹)(4.9 × 10⁴)/9.8 = 1.6 × 10⁻¹⁵ kg. The electric force must point up to balance the weight, and on a negative drop the force is opposite the field, so the field points down; an upward field would push this drop down. 1.5 × 10⁻¹³ kg multiplies by g, and 1.6 × 10⁻¹⁴ kg reports the force in newtons as the mass.`,
  },

  // Video 8
  [r`A charge is released between two plates held at a known voltage. In what order do you work out its motion?`]: {
    question: r`An electron starts from rest beside the negative plate of a pair of parallel plates 1.0 cm apart with 91 V across them. Working out the field, then the force, then the acceleration, what acceleration does it have? (e = 1.6 × 10⁻¹⁹ C, $m_e$ = 9.1 × 10⁻³¹ kg)`,
    options: [
      r`1.6 × 10¹³ m/s²`,
      r`8.7 × 10¹¹ m/s²`,
      r`1.5 × 10⁻¹⁵ m/s²`,
      r`1.6 × 10¹⁵ m/s²`,
    ],
    correctAnswer: 3,
    explanation: r`Field first, with d in meters: E = 91/0.010 = 9.1 × 10³ V/m. Then F = eE = 1.456 × 10⁻¹⁵ N and a = F/m = (1.456 × 10⁻¹⁵)/(9.1 × 10⁻³¹) = 1.6 × 10¹⁵ m/s². 1.6 × 10¹³ leaves the gap in centimeters, 8.7 × 10¹¹ divides by the proton's mass, and 1.5 × 10⁻¹⁵ stops at the force without dividing by the mass.`,
  },
  [r`What are the masses of the electron and the proton, and what is the common trap?`]: {
    question: r`A proton sits in a uniform field of 1.67 × 10³ N/C. What is its acceleration? (e = 1.6 × 10⁻¹⁹ C, $m_p$ = 1.67 × 10⁻²⁷ kg, $m_e$ = 9.1 × 10⁻³¹ kg)`,
    options: [
      r`2.9 × 10¹⁴ m/s²`,
      r`1.6 × 10¹¹ m/s²`,
      r`2.7 × 10⁻¹⁶ m/s²`,
      r`8.7 × 10⁷ m/s²`,
    ],
    correctAnswer: 1,
    explanation: r`a = eE/$m_p$ = (1.6 × 10⁻¹⁹)(1.67 × 10³)/(1.67 × 10⁻²⁷) = 1.6 × 10¹¹ m/s². Using the electron's mass by mistake gives 2.9 × 10¹⁴, about 1836 times too large. 2.7 × 10⁻¹⁶ is the force in newtons, not an acceleration, and 8.7 × 10⁷ divides the right answer by the mass ratio a second time.`,
  },
  [r`How long does a charge released from rest take to move a distance $d$ in a uniform field?`]: {
    question: r`An electron is released from rest and accelerates at 2.0 × 10¹⁵ m/s² toward a plate 4.0 mm away. How long does it take to reach the plate?`,
    options: [
      r`1.4 × 10⁻⁹ s`,
      r`4.0 × 10⁻¹⁸ s`,
      r`2.0 × 10⁻⁹ s`,
      r`2.8 × 10⁻⁹ s`,
    ],
    correctAnswer: 2,
    explanation: r`From d = ½at², t = √(2d/a) = √(2 × 0.0040/2.0 × 10¹⁵) = √(4.0 × 10⁻¹⁸) = 2.0 × 10⁻⁹ s. Dropping the ½ gives √(d/a) = 1.4 × 10⁻⁹ s, the common trap. 4.0 × 10⁻¹⁸ s forgets the square root, and 2.8 × 10⁻⁹ s uses the factor of 2 twice.`,
  },
  [r`How fast is a charge moving after accelerating from rest in a uniform field for a time $t$?`]: {
    question: r`A proton starts from rest and accelerates at 5.0 × 10¹¹ m/s² across a gap of 4.0 cm between two plates. How fast is it moving when it reaches the far plate?`,
    options: [
      r`2.0 × 10⁵ m/s`,
      r`1.4 × 10⁵ m/s`,
      r`4.0 × 10¹⁰ m/s`,
      r`2.0 × 10⁶ m/s`,
    ],
    correctAnswer: 0,
    explanation: r`With the distance known, v = √(2ad) = √(2 × 5.0 × 10¹¹ × 0.040) = √(4.0 × 10¹⁰) = 2.0 × 10⁵ m/s; the same answer comes from t = √(2d/a) = 4.0 × 10⁻⁷ s and v = at. 1.4 × 10⁵ m/s drops the 2, 4.0 × 10¹⁰ forgets the square root, and 2.0 × 10⁶ m/s uses 4.0 m for 4.0 cm.`,
  },
  [r`What is the field in an electrophoresis gel, and which way does it point?`]: {
    question: r`An agarose gel 15 cm long has 120 V across it, with the sample wells at the negative-electrode end. What is the field in the gel, and which way does it point?`,
    options: [
      r`800 V/m, pointing away from the wells`,
      r`8.0 V/m, pointing toward the wells`,
      r`18 V/m, pointing toward the wells`,
      r`800 V/m, pointing toward the wells`,
    ],
    correctAnswer: 3,
    explanation: r`E = ΔV/L with L in meters: 120/0.15 = 800 V/m. The field points from the + electrode back toward the − electrode, which is where the wells are, while the negatively charged DNA is pushed the other way, toward +. Pointing the field away from the wells confuses the field with the DNA's direction of travel; 8.0 V/m leaves the length in centimeters, and 18 V/m multiplies instead of dividing.`,
  },
  [r`In a gel, one DNA fragment is twice as long as another. How do the electric forces on them compare, and which travels farther?`]: {
    question: r`In one gel run, a 500-base-pair DNA fragment feels an electric force F. What force acts on a 1000-base-pair fragment in the same gel, and which fragment ends up farther from the wells?`,
    options: [
      r`2F, and the 1000-bp fragment goes farther`,
      r`2F, and the 500-bp fragment goes farther`,
      r`F, and the 500-bp fragment goes farther`,
      r`F/2, and the 500-bp fragment goes farther`,
    ],
    correctAnswer: 1,
    explanation: r`Each base pair carries the same charge, so twice the length means twice the charge and twice the force, 2F, in the same field; the force per unit charge is unchanged. But the gel's mesh holds the longer fragment back more, so the 500-bp fragment travels farther. Letting the larger force win treats the gel as empty, F ignores the extra charge, and F/2 has the scaling backward.`,
  },
}
