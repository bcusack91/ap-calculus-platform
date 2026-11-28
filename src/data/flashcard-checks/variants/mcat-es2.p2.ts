import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `mcat-es2`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`What symbol stands for the net electric field at a point, and what is its SI unit?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Several charged beads sit near point P. Which of these quantities is the one written $\vec{E}_{\text{net}}$ at P and measured in N/C?`,
        options: [r`The vector sum of every bead's field at P`, r`The sum of the sizes of every bead's field at P`, r`The total force on a charge placed at P`, r`The total charge of all the beads near P`],
        correctAnswer: 0,
        explanation: r`$\vec{E}_{\text{net}}$ is the vector sum of the separate fields at P, and like any field it is in N/C. Adding only the sizes ignores direction, the total force is measured in newtons, and the total charge is measured in coulombs.`,
      },
      {
        question: r`A lab report makes four statements about $\vec{E}_{\text{net}}$, the net electric field at point P near three charged spheres. Which statement is incorrect?`,
        options: [r`Its unit is N/C, the same as each single field's`, r`It is found by adding the single fields as vectors`, r`Its unit is N, since it adds up several forces`, r`It can be zero even when several charges are near`],
        correctAnswer: 2,
        explanation: r`A net field is still a field, a force per unit charge, so its unit is N/C, not N; that statement is the wrong one. The net field is the vector sum of the single fields, it shares their unit, and it can be zero where the fields cancel.`,
      },
    ],
  },
  [r`What is the superposition principle for electric fields?`]: {
    kind: 'calc',
    more: [
      {
        question: r`At a sensor in a physics lab, charge A alone gives a field of 300 N/C pointing east and charge B alone gives 500 N/C pointing west. With both charges in place, what does the sensor read?`,
        options: [r`800 N/C, pointing west`, r`200 N/C, pointing east`, r`200 N/C, pointing west`, r`800 N/C, pointing east`],
        correctAnswer: 2,
        explanation: r`Taking east as positive, the net field is +300 − 500 = −200 N/C, so 200 N/C pointing west, the way the larger field points. The 800 N/C answers add the sizes as if the fields pointed the same way, and 200 N/C east takes the smaller field's direction.`,
      },
      {
        question: r`Inside a model ion channel, the net field at the channel's center is 900 N/C pointing north. Ion A alone gives 600 N/C there, pointing south. What field does ion B alone give at the center?`,
        options: [r`300 N/C, pointing north`, r`1500 N/C, pointing south`, r`300 N/C, pointing south`, r`1500 N/C, pointing north`],
        correctAnswer: 3,
        explanation: r`The net field is the vector sum, so B's field is the net minus A's. Taking north as positive, +900 − (−600) = +1500 N/C, pointing north. The 300 N/C answers subtract the sizes and ignore that A points the opposite way, and 1500 N/C south has the direction reversed.`,
      },
      {
        question: r`A +3.0 nC bead sits 0.30 m due west of point P and a −4.0 nC bead sits 0.30 m due north of P. What is the size of the net field at P? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`700 N/C`, r`100 N/C`, r`500 N/C`, r`150 N/C`],
        correctAnswer: 2,
        explanation: r`The +3.0 nC bead gives (9.0 × 10⁹)(3.0 × 10⁻⁹)/0.090 = 300 N/C pointing east, and the −4.0 nC bead gives 400 N/C pointing north, toward itself. At right angles they combine to √(300² + 400²) = 500 N/C. Adding the sizes gives 700, subtracting gives 100, and dividing by 0.30 m instead of its square gives 90 and 120, so 150.`,
      },
      {
        question: r`At point P, charge A alone gives 200 N/C pointing east and charge B alone gives 200 N/C pointing west, so the net field there is zero. B's charge is then tripled, with nothing moved. What is the net field at P now?`,
        options: [r`400 N/C, pointing west`, r`800 N/C, pointing west`, r`400 N/C, pointing east`, r`600 N/C, pointing west`],
        correctAnswer: 0,
        explanation: r`B's field triples to 600 N/C west while A's own field stays 200 N/C east, so the net is 600 − 200 = 400 N/C pointing west. The 800 N/C answer adds the two sizes, 400 N/C east has the direction reversed, and 600 N/C west forgets that A's field is still there.`,
      },
      {
        question: r`A +1.0 μC charge sits 30 cm due north of point P and a +4.0 μC charge sits 30 cm due south of P. What is the net field at P? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`5.0 × 10⁵ N/C, north`, r`3.0 × 10⁵ N/C, north`, r`3.0 × 10⁵ N/C, south`, r`30 N/C, north`],
        correctAnswer: 1,
        explanation: r`With 30 cm = 0.30 m, the +1.0 μC charge gives (9.0 × 10⁹)(1.0 × 10⁻⁶)/0.090 = 1.0 × 10⁵ N/C pointing south, away from it, and the +4.0 μC charge gives 4.0 × 10⁵ N/C pointing north. The net is 3.0 × 10⁵ N/C north. Adding the sizes gives 5.0 × 10⁵, south follows the weaker field, and 30 N/C comes from leaving the distance in centimeters.`,
      },
      {
        question: r`Two charges each give a field of 800 N/C at point P, both pointing east. Charge A is then moved straight away from P to twice its distance, and its field at P still points east. What is the net field at P now?`,
        options: [r`1600 N/C, east`, r`1200 N/C, east`, r`600 N/C, east`, r`1000 N/C, east`],
        correctAnswer: 3,
        explanation: r`Twice the distance gives a quarter of the field, so A now gives 200 N/C east, and B still gives 800 N/C east: the net is 1000 N/C east. The 1600 N/C answer leaves A unchanged, 1200 N/C halves A's field instead of quartering it, and 600 N/C subtracts fields that point the same way.`,
      },
    ],
  },
  [r`How do you add the fields of charges that sit on one line?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Three charged beads sit on one straight line through point P. At P their fields are 900 N/C to the right, 300 N/C to the left and 200 N/C to the left. Taking right as positive, what is the net field at P?`,
        options: [r`+1400 N/C, to the right`, r`+400 N/C, to the right`, r`−400 N/C, to the left`, r`+800 N/C, to the right`],
        correctAnswer: 1,
        explanation: r`The signed values are +900, −300 and −200, which add to +400 N/C, so 400 N/C to the right. The +1400 answer adds all three sizes, +800 gives one leftward field a plus sign, and −400 flips the sign of the result.`,
      },
      {
        question: r`Three point charges lie in a row: +1.0 nC at the 0 m mark, −1.0 nC at the 0.20 m mark and +4.0 nC at the 0.40 m mark. Calling increasing marks positive, what is their combined field at the 0.10 m mark? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`+2200 N/C`, r`+1400 N/C`, r`−400 N/C`, r`+1800 N/C`],
        correctAnswer: 1,
        explanation: r`The +1.0 nC charge, 0.10 m away, gives 9.0/0.010 = +900 N/C (away from it); the −1.0 nC charge, 0.10 m away, gives +900 N/C (toward it); the +4.0 nC charge, 0.30 m away, gives 36/0.090 = 400 N/C away from it, so −400. The sum is +1400 N/C. Adding all sizes gives +2200, giving the negative charge's field a minus sign gives −400, and dropping the third charge gives +1800.`,
      },
      {
        question: r`In a model of two ions in solution, a −2.0 nC charge is fixed at x = 0 and a +8.0 nC charge at x = 0.20 m. Taking +x as positive, what is the net field at x = −0.10 m? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`+1000 N/C`, r`+2600 N/C`, r`−1000 N/C`, r`−2600 N/C`],
        correctAnswer: 0,
        explanation: r`The −2.0 nC charge is 0.10 m away and gives 18/0.010 = 1800 N/C pointing toward itself, along +x. The +8.0 nC charge is 0.30 m away and gives 72/0.090 = 800 N/C pointing away from itself, along −x. The sum is +1800 − 800 = +1000 N/C; the 2600 answers add the sizes, and −1000 has the signs swapped.`,
      },
      {
        question: r`Taking east as positive, the net field at point P from two charges on an east-west line is −300 N/C. One of the charges alone gives +500 N/C at P. What does the other charge alone give at P?`,
        options: [r`−200 N/C, pointing west`, r`+800 N/C, pointing east`, r`−800 N/C, pointing west`, r`+200 N/C, pointing east`],
        correctAnswer: 2,
        explanation: r`The signed fields add to the net, so the other field is −300 − (+500) = −800 N/C, which is 800 N/C pointing west. The ±200 answers combine the sizes 500 and 300 by subtracting, and +800 gets the size right but the sign wrong.`,
      },
      {
        question: r`A +4.0 μC charge is taped at the 0 cm mark of a meter stick and a −1.0 μC charge at the 20 cm mark. Taking increasing marks as positive, what is the net field at the 30 cm mark? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`+5.0 × 10⁵ N/C`, r`−5.0 × 10⁵ N/C`, r`−1.3 × 10⁶ N/C`, r`−50 N/C`],
        correctAnswer: 1,
        explanation: r`In meters, the +4.0 μC charge is 0.30 m away and gives 3.6 × 10⁴/0.090 = +4.0 × 10⁵ N/C, pointing away from it; the −1.0 μC charge is 0.10 m away and gives 9.0 × 10³/0.010 = 9.0 × 10⁵ N/C pointing back toward it, so −9.0 × 10⁵. The sum is −5.0 × 10⁵ N/C. Adding sizes gives −1.3 × 10⁶, +5.0 × 10⁵ has the sign wrong, and −50 comes from using centimeters.`,
      },
      {
        question: r`On a line through point P, charge A alone gives +600 N/C at P and charge B alone gives −200 N/C. B is then moved along the line to half its distance from P, on the same side. What is the net field at P now?`,
        options: [r`+200 N/C`, r`+400 N/C`, r`−200 N/C`, r`−800 N/C`],
        correctAnswer: 2,
        explanation: r`Half the distance gives four times the field, so B now gives −800 N/C, and the net is +600 − 800 = −200 N/C. The +200 answer only doubles B's field, +400 leaves B unchanged, and −800 drops A's field from the sum.`,
      },
    ],
  },
  [r`At a point between two OPPOSITE charges, how do their two fields combine?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A +2.0 nC bead and a −4.0 nC bead are held 0.60 m apart. What net field does a probe at the point midway between them read? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`200 N/C, toward the −4.0 nC bead`, r`600 N/C, toward the +2.0 nC bead`, r`600 N/C, toward the −4.0 nC bead`, r`200 N/C, toward the +2.0 nC bead`],
        correctAnswer: 2,
        explanation: r`Each bead is 0.30 m away: the +2.0 nC gives 18/0.090 = 200 N/C and the −4.0 nC gives 400 N/C. Between opposite charges both fields point toward the negative bead, so they add to 600 N/C toward the −4.0 nC. The 200 N/C answers subtract them as if they opposed, and pointing toward the +2.0 nC bead reverses both fields.`,
      },
      {
        question: r`On a lab bench, a +4.0 nC bead is clamped 0.30 m from a −1.0 nC bead. A field sensor sits on the line between them, 0.10 m from the −1.0 nC bead. What does the sensor read? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`0 N/C, as the two fields cancel`, r`1800 N/C, toward the −1.0 nC bead`, r`1800 N/C, toward the +4.0 nC bead`, r`900 N/C, toward the −1.0 nC bead`],
        correctAnswer: 1,
        explanation: r`The +4.0 nC bead, 0.20 m away, gives 36/0.040 = 900 N/C pointing away from it, toward the negative bead; the −1.0 nC bead, 0.10 m away, gives 9.0/0.010 = 900 N/C pointing toward itself. Between opposite charges they add to 1800 N/C toward the −1.0 nC bead. Zero treats them as opposed, toward the +4.0 nC bead reverses both, and 900 N/C counts only one bead.`,
      },
      {
        question: r`Charges +q and −q are held 0.60 m apart, and the net field at the point midway between them is 1800 N/C. What is q? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`18 nC`, r`36 nC`, r`72 nC`, r`9.0 nC`],
        correctAnswer: 3,
        explanation: r`The two fields add at the midpoint, so each charge gives 900 N/C from 0.30 m away: q = Er²/k = (900)(0.090)/(9.0 × 10⁹) = 9.0 × 10⁻⁹ C = 9.0 nC. Giving one charge the whole 1800 N/C yields 18 nC, and using the full 0.60 m gap as the distance yields 36 nC or 72 nC.`,
      },
      {
        question: r`In a lab demonstration, a +2.0 μC sphere and a −2.0 μC sphere are 20 cm apart. What is the net field at the point midway between them? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`3.6 × 10⁶ N/C, toward the −2.0 μC`, r`1.8 × 10⁶ N/C, toward the −2.0 μC`, r`3.6 × 10⁶ N/C, toward the +2.0 μC`, r`360 N/C, toward the −2.0 μC`],
        correctAnswer: 0,
        explanation: r`Each sphere is 10 cm = 0.10 m from the midpoint and gives (9.0 × 10⁹)(2.0 × 10⁻⁶)/0.010 = 1.8 × 10⁶ N/C, both pointing toward the negative sphere, so the net is 3.6 × 10⁶ N/C toward the −2.0 μC. The 1.8 × 10⁶ answer counts one sphere, toward the +2.0 μC reverses the direction, and 360 N/C leaves the distance in centimeters.`,
      },
      {
        question: r`A +Q charge and a −Q charge are fixed some distance apart, and the field at their midpoint is 500 N/C. Both are moved toward the midpoint until their separation is half what it was. What is the field at the midpoint now?`,
        options: [r`1000 N/C`, r`2000 N/C`, r`250 N/C`, r`125 N/C`],
        correctAnswer: 1,
        explanation: r`Each charge is now half as far from the midpoint, so each field is four times as large, and the two still point the same way and add: 4 × 500 = 2000 N/C. The 1000 N/C answer forgets to square the factor, while 250 and 125 N/C shrink the field as if the charges had moved apart.`,
      },
      {
        question: r`At point P, which lies between a positive bead and a negative bead, the positive bead alone gives 300 N/C. The net field at P is 1200 N/C. What does the negative bead alone give at P?`,
        options: [r`1500 N/C, toward the negative bead`, r`900 N/C, toward the positive bead`, r`900 N/C, toward the negative bead`, r`1500 N/C, toward the positive bead`],
        correctAnswer: 2,
        explanation: r`Between opposite charges both fields point toward the negative bead and add, so the negative bead gives 1200 − 300 = 900 N/C toward itself. The 1500 N/C answers add the two given numbers, and pointing toward the positive bead forgets that a negative charge's field points toward it.`,
      },
    ],
  },
  [r`At a point between two LIKE charges, how do their two fields combine?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Two negative ions are modelled as point charges: −3.0 nC at x = 0 and −4.0 nC at x = 0.30 m. What is the net field at x = 0.10 m? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`3600 N/C, toward the −3.0 nC ion`, r`1800 N/C, toward the −4.0 nC ion`, r`1800 N/C, toward the −3.0 nC ion`, r`3600 N/C, toward the −4.0 nC ion`],
        correctAnswer: 2,
        explanation: r`The −3.0 nC ion, 0.10 m away, gives 27/0.010 = 2700 N/C toward itself, and the −4.0 nC ion, 0.20 m away, gives 36/0.040 = 900 N/C toward itself. These point opposite ways, so the net is 2700 − 900 = 1800 N/C toward the −3.0 nC ion, whose field is larger. The 3600 answers add the fields, and toward the −4.0 nC ion picks the weaker field's direction.`,
      },
      {
        question: r`A +4.0 nC charge sits at x = 0 and a positive charge q at x = 0.30 m. At x = 0.10 m the net field is 1800 N/C, pointing toward the +4.0 nC charge. What is q? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`+8.0 nC`, r`+24 nC`, r`+16 nC`, r`+54 nC`],
        correctAnswer: 1,
        explanation: r`The +4.0 nC charge gives 36/0.010 = 3600 N/C along +x. For the net to be 1800 N/C along −x, q must give 5400 N/C along −x from 0.20 m away: q = (5400)(0.040)/(9.0 × 10⁹) = 24 nC. The +8.0 nC answer gets the net direction backward, +16 nC would make the net zero, and +54 nC uses 0.30 m as q's distance.`,
      },
      {
        question: r`Two small spheres, +1.0 μC and +2.0 μC, are 30 cm apart. What is the net field at a point between them, 10 cm from the +1.0 μC sphere? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`4.5 × 10⁵ N/C, toward the +1.0 μC`, r`1.4 × 10⁶ N/C, toward the +2.0 μC`, r`45 N/C, toward the +2.0 μC`, r`4.5 × 10⁵ N/C, toward the +2.0 μC`],
        correctAnswer: 3,
        explanation: r`In meters, the +1.0 μC sphere is 0.10 m away and gives 9.0 × 10³/0.010 = 9.0 × 10⁵ N/C, pointing away from it toward the +2.0 μC sphere; the +2.0 μC sphere is 0.20 m away and gives 1.8 × 10⁴/0.040 = 4.5 × 10⁵ N/C the other way. The net is 4.5 × 10⁵ N/C toward the +2.0 μC. The 1.4 × 10⁶ answer adds the fields, toward the +1.0 μC follows the weaker field, and 45 N/C uses centimeters.`,
      },
      {
        question: r`At a point between two positive ions in a protein, ion A alone gives 5.0 × 10⁴ N/C and ion B alone gives 2.0 × 10⁴ N/C. What is the net field at that point?`,
        options: [r`3.0 × 10⁴ N/C, toward ion B`, r`7.0 × 10⁴ N/C, toward ion B`, r`3.0 × 10⁴ N/C, toward ion A`, r`7.0 × 10⁴ N/C, toward ion A`],
        correctAnswer: 0,
        explanation: r`A's field points away from A, toward B, and B's field points away from B, toward A, so they partly cancel: 5.0 × 10⁴ − 2.0 × 10⁴ = 3.0 × 10⁴ N/C, in the direction of the larger field, toward ion B. The 7.0 × 10⁴ answers add fields that oppose, and toward ion A follows the weaker field.`,
      },
      {
        question: r`Point P lies between two positive charges, and the net field there is 600 N/C pointing toward the right-hand charge. Both charges are then doubled, with nothing moved. What is the net field at P now?`,
        options: [r`2400 N/C, toward the right-hand charge`, r`1200 N/C, toward the left-hand charge`, r`600 N/C, toward the right-hand charge`, r`1200 N/C, toward the right-hand charge`],
        correctAnswer: 3,
        explanation: r`Doubling both charges doubles both fields, so their difference doubles too: 1200 N/C, still pointing toward the right-hand charge. The 2400 N/C answer squares the factor, 600 N/C assumes the doubling cancels out, and the left-hand direction wrongly flips which field wins.`,
      },
      {
        question: r`Two dust grains, A and B, each carry −1.0 nC and sit 0.50 m apart. What is the net field at a point between them that is 0.20 m from grain A? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`325 N/C, toward grain A`, r`125 N/C, toward grain A`, r`125 N/C, toward grain B`, r`325 N/C, toward grain B`],
        correctAnswer: 1,
        explanation: r`Grain A, 0.20 m away, gives 9.0/0.040 = 225 N/C toward A, and grain B, 0.30 m away, gives 9.0/0.090 = 100 N/C toward B. They oppose, so the net is 125 N/C toward A, the nearer grain. The 325 N/C answers add the fields, and toward grain B follows the weaker one.`,
      },
    ],
  },
  [r`What is a null point, and what force acts on a charge placed there?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Each line gives the fields that two charges set up, one at a time, at a point. At which point is the net field zero, making it a null point?`,
        options: [r`300 N/C east and 300 N/C west`, r`300 N/C east and 300 N/C north`, r`300 N/C east and 200 N/C west`, r`300 N/C east and 300 N/C east`],
        correctAnswer: 0,
        explanation: r`A null point needs fields that are equal in size AND opposite in direction, so 300 N/C east with 300 N/C west adds to zero. Equal fields at right angles still give about 420 N/C, unequal opposite fields leave 100 N/C, and two fields pointing the same way give 600 N/C.`,
      },
      {
        question: r`A bead carrying +2.0 nC is placed at point N, near two charged spheres, and feels no electric force at all. Which statement about point N must be true?`,
        options: [r`Neither sphere sets up any field at N`, r`The spheres carry charges of equal size`, r`The spheres carry charges of opposite sign`, r`The spheres' fields at N are equal and opposite`],
        correctAnswer: 3,
        explanation: r`Since F = qE and the bead is charged, zero force means the net field at N is zero, so the two spheres' fields there are equal in size and opposite in direction. Each sphere's field still exists at N; the charges need not be equal, since an unequal pair has a null point nearer the smaller one; and like charges have a null point too.`,
      },
    ],
  },
  [r`Where is the null point of two LIKE charges?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Two negatively charged beads, −9.0 nC and −1.0 nC, hang near each other from threads. A small test bead would feel no electric force at one spot on the line joining them. Where is that spot?`,
        options: [r`Between them, nearer the −9.0 nC bead`, r`Outside, beyond the −1.0 nC bead`, r`Exactly midway between the two beads`, r`Between them, nearer the −1.0 nC bead`],
        correctAnswer: 3,
        explanation: r`Two negative charges are like charges, so their fields point opposite ways only between them, and the null point sits nearer the smaller charge, where being closer makes up for being smaller. Nearer the −9.0 nC bead the larger charge wins, the midpoint is right only for equal charges, and outside the pair the fields point the same way.`,
      },
      {
        question: r`Two +4.0 nC charges have their null point at the midpoint between them. One of them is raised to +8.0 nC, and neither is moved. Where is the null point now?`,
        options: [r`Between them, shifted toward the +4.0 nC`, r`Between them, shifted toward the +8.0 nC`, r`Still at the midpoint of the pair`, r`Outside the pair, past the +4.0 nC`],
        correctAnswer: 0,
        explanation: r`At the old midpoint the +8.0 nC field is now twice the other, so the balance point must move closer to the smaller +4.0 nC charge, still between them. Moving toward the larger charge makes the imbalance worse, the midpoint works only for equal charges, and outside a pair of like charges the fields add.`,
      },
    ],
  },
  [r`Where is the null point of two OPPOSITE charges?`]: {
    kind: 'concept',
    more: [
      {
        question: r`For a +6.0 nC charge and a −1.0 nC charge, a student rules out the region beyond the +6.0 nC charge before searching for the null point. Which reason is correct?`,
        options: [r`There the two fields point the same way and add`, r`There both fields point away from the two charges`, r`There both fields are too weak to have any effect`, r`There the larger charge is nearer, so its field wins`],
        correctAnswer: 3,
        explanation: r`Beyond the +6.0 nC charge the two fields do point opposite ways, but every point there is closer to the larger charge, so its field is always bigger and they cannot cancel. Fields add only between the pair, the −1.0 nC field points toward that charge rather than away, and weak fields can still cancel exactly.`,
      },
      {
        question: r`A +4.0 nC charge and a −1.0 nC charge have a null point outside the pair, beyond the −1.0 nC. The negative charge is then made more negative, step by step, until it reaches −4.0 nC. What happens to the null point?`,
        options: [r`It moves farther out and is gone at −4.0 nC`, r`It moves inward and ends at the midpoint`, r`It stays put, as the +4.0 nC charge is fixed`, r`It moves across to beyond the +4.0 nC charge`],
        correctAnswer: 0,
        explanation: r`As the two sizes get closer, the null point must be farther out for the small difference in distance to make up for the small difference in charge, and equal opposite charges have no null point at any finite distance. A null point never lies between opposite charges, it depends on both charges, and it stays beyond the smaller one.`,
      },
    ],
  },
  [r`How do you locate the null point of two charges?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Two charged spheres on insulating stands, +36 nC and +1.0 nC, are 2.1 m apart. How far from the +1.0 nC sphere is the point between them where their fields cancel?`,
        options: [r`0.30 m`, r`1.05 m`, r`1.8 m`, r`0.057 m`],
        correctAnswer: 0,
        explanation: r`The distances are in the ratio √(36/1.0) = 6, so the 2.1 m gap splits into 7 parts of 0.30 m, with one part on the +1.0 nC side. The 1.8 m answer is the distance from the +36 nC sphere, 1.05 m assumes the midpoint, and 0.057 m uses the charge ratio without the square root.`,
      },
      {
        question: r`A +9.0 nC sphere is held at the 0 m mark of a long track and a −4.0 nC sphere at the 0.50 m mark. At which mark on the track do their fields cancel?`,
        options: [r`At the 0.30 m mark`, r`At the 1.0 m mark`, r`At the −1.0 m mark`, r`At the 1.5 m mark`],
        correctAnswer: 3,
        explanation: r`For opposite charges the null point is beyond the smaller one, where r₉/r₄ = √(9/4) = 1.5 and r₉ = r₄ + 0.50, giving r₄ = 1.0 m and r₉ = 1.5 m: the 1.5 m mark (check: 9/2.25 = 4/1.0). The 0.30 m mark solves the ratio between the charges, where both fields point the same way; 1.0 m is r₄ read as a mark; and −1.0 m lies beyond the larger charge.`,
      },
      {
        question: r`Two positive charges sit 0.80 m apart, and the point between them where their fields cancel is 0.20 m from the +1.0 nC charge. What is the other charge?`,
        options: [r`+3.0 nC`, r`+0.11 nC`, r`+0.33 nC`, r`+9.0 nC`],
        correctAnswer: 3,
        explanation: r`The other charge is 0.60 m from that point, 3 times as far, and q₂/q₁ = (r₂/r₁)² = 9, so it is +9.0 nC. Leaving out the square gives +3.0 nC, and inverting the ratio gives +0.11 nC, or +0.33 nC without the square as well.`,
      },
      {
        question: r`Two dust grains carrying +4.0 μC and +1.0 μC are 45 cm apart. How far from the +1.0 μC grain, in meters, is the point between them where their fields cancel?`,
        options: [r`0.30 m`, r`0.15 m`, r`0.090 m`, r`0.36 m`],
        correctAnswer: 1,
        explanation: r`The distances are in the ratio √(4.0/1.0) = 2, so the 45 cm gap splits into 3 parts of 15 cm, and the point is 15 cm = 0.15 m from the +1.0 μC grain. The 0.30 m answer is the distance from the larger grain, while 0.090 m and 0.36 m split the gap in the charge ratio 4 : 1 without the square root.`,
      },
      {
        question: r`A −1.0 nC oil droplet and a +16 nC oil droplet are held 0.30 m apart in a chamber. A tiny charged speck would feel no electric force at one spot on their line. Where is that spot?`,
        options: [r`0.10 m from the −1.0 nC, beyond it`, r`0.060 m from the −1.0 nC, between them`, r`0.10 m from the +16 nC, beyond it`, r`0.020 m from the −1.0 nC, beyond it`],
        correctAnswer: 0,
        explanation: r`For opposite charges the point is beyond the smaller one, with r₁₆/r₁ = √16 = 4 and r₁₆ = r₁ + 0.30, so 3r₁ = 0.30 and r₁ = 0.10 m (check: 1.0/0.010 = 16/0.16). The point between them is where both fields point the same way, beyond the +16 nC the larger charge always wins, and 0.020 m comes from using 16 without the square root.`,
      },
      {
        question: r`A +9.0 nC charge and a +1.0 nC charge 0.40 m apart have their null point 0.10 m from the +1.0 nC charge. The charges are moved until they are 0.80 m apart. How far from the +1.0 nC charge is the null point now?`,
        options: [r`0.40 m`, r`0.10 m`, r`0.14 m`, r`0.20 m`],
        correctAnswer: 3,
        explanation: r`The ratio of the distances is still √(9.0/1.0) = 3, so the point stays one quarter of the gap from the smaller charge: 0.80/4 = 0.20 m. The null point scales with the gap, not with its square, so 0.40 m is wrong; 0.10 m leaves it unchanged; and 0.14 m scales it by √2.`,
      },
    ],
  },
  [r`How do you add electric fields that do not lie on one line?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Three charged beads on a tabletop set up fields at point P of 900 N/C along +x, 300 N/C along −x and 800 N/C along −y. What is the size of the net field at P?`,
        options: [r`2000 N/C`, r`1000 N/C`, r`1400 N/C`, r`200 N/C`],
        correctAnswer: 1,
        explanation: r`The x-parts add to 900 − 300 = 600 N/C and the y-part is −800 N/C, so the size is √(600² + 800²) = 1000 N/C. The 2000 N/C answer adds all three sizes, 1400 N/C adds the two components as plain numbers, and 200 N/C subtracts them.`,
      },
      {
        question: r`At point P, charge A's field has components Ex = +160 N/C and Ey = +120 N/C, and charge B's has Ex = −40 N/C and Ey = +40 N/C. What is the size of the net field at P?`,
        options: [r`280 N/C`, r`360 N/C`, r`40 N/C`, r`200 N/C`],
        correctAnswer: 3,
        explanation: r`Adding by component gives Ex = 160 − 40 = 120 N/C and Ey = 120 + 40 = 160 N/C, so the size is √(120² + 160²) = 200 N/C. The 280 N/C answer adds 120 and 160 instead of combining them with Pythagoras, 360 N/C adds all four components as sizes, and 40 N/C subtracts the summed components.`,
      },
      {
        question: r`A +12 nC charge sits 0.60 m due east of point P and a −16 nC charge sits 0.60 m due south of P. What is the net field at P? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`500 N/C, between west and south`, r`700 N/C, between west and south`, r`500 N/C, between east and north`, r`500 N/C, between west and north`],
        correctAnswer: 0,
        explanation: r`The +12 nC charge gives 108/0.36 = 300 N/C pointing west, away from it, and the −16 nC charge gives 144/0.36 = 400 N/C pointing south, toward it. The size is √(300² + 400²) = 500 N/C, between west and south. The 700 N/C answer adds the sizes, east and north reverses both fields, and west and north draws the negative charge's field outward.`,
      },
      {
        question: r`The net field at point P is 800 N/C along +y. Charge A alone gives 600 N/C along +x at P, and charge B is the only other charge. What are the components of B's field at P?`,
        options: [r`Ex = +600 N/C, Ey = +800 N/C`, r`Ex = −600 N/C, Ey = +200 N/C`, r`Ex = 0 N/C, Ey = +200 N/C`, r`Ex = −600 N/C, Ey = +800 N/C`],
        correctAnswer: 3,
        explanation: r`Component by component, B's field is the net minus A's: Ex = 0 − 600 = −600 N/C and Ey = 800 − 0 = +800 N/C. The +600 answer adds A's field instead of subtracting it, and the +200 answers subtract the sizes 800 and 600 as if the fields lay on one line.`,
      },
      {
        question: r`Near a charged cloud droplet, three sources set up fields at point P of 3.0 × 10⁴ N/C along +x, 4.0 × 10⁴ N/C along +y and 6.0 × 10⁴ N/C along −x. What is the size of the net field at P?`,
        options: [r`1.3 × 10⁵ N/C`, r`7.0 × 10⁴ N/C`, r`5.0 × 10⁴ N/C`, r`1.0 × 10⁴ N/C`],
        correctAnswer: 2,
        explanation: r`The x-parts give 3.0 × 10⁴ − 6.0 × 10⁴ = −3.0 × 10⁴ N/C and the y-part is 4.0 × 10⁴ N/C, so the size is √(3.0² + 4.0²) × 10⁴ = 5.0 × 10⁴ N/C. Adding all three sizes gives 1.3 × 10⁵, adding the two components as sizes gives 7.0 × 10⁴, and adding them with their signs gives 1.0 × 10⁴.`,
      },
      {
        question: r`At point P, charge A alone gives 500 N/C along +x and charge B alone gives 300 N/C along +y. B's charge is then made four times as large, with nothing moved. What is the size of the net field at P now?`,
        options: [r`1700 N/C`, r`1300 N/C`, r`700 N/C`, r`1200 N/C`],
        correctAnswer: 1,
        explanation: r`B's field becomes 4 × 300 = 1200 N/C along +y, and with A's 500 N/C along +x the size is √(500² + 1200²) = 1300 N/C. The 1700 N/C answer adds the sizes, 700 N/C subtracts them, and 1200 N/C forgets A's field.`,
      },
    ],
  },
  [r`How can symmetry save work when adding fields?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Six equal positive charges sit at the corners of a regular hexagon, and each alone gives a field of size E at the center. The two charges at one pair of OPPOSITE corners are removed. What is the net field at the center now?`,
        options: [r`Zero, since the rest still cancel in pairs`, r`2E, toward one of the empty corners`, r`E, along the line of the empty corners`, r`4E, since four charges are still left`],
        correctAnswer: 0,
        explanation: r`The four charges left form two pairs at opposite corners, and each pair's fields at the center are equal and opposite, so the net is still zero. A nonzero net would need an unpaired charge, as when a single corner is emptied, and adding 4E ignores direction entirely.`,
      },
      {
        question: r`Each arrangement of equal charges is checked at its own center: the center of the triangle, the midpoint of the rod, or the center of the square. In which one is the field there NOT zero?`,
        options: [r`Three + charges at an equilateral triangle's corners`, r`Two + charges at the two ends of a straight rod`, r`Two + charges at two adjacent corners of a square`, r`Four − charges at all four corners of a square`],
        correctAnswer: 2,
        explanation: r`Charges at adjacent corners of a square are not opposite each other through the center: their components across the shared side cancel, but the components pointing away from that side add, so the field is not zero. The triangle, the rod's two ends and the full square are all symmetric about the center, so every field there is cancelled.`,
      },
    ],
  },
  [r`What is the first step in finding the net field of several charges at a point?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A +1.0 nC charge sits 0.30 m due south of point P and a −4.0 nC charge sits 0.20 m due west of P. Found one at a time, what are the two fields at P? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`100 N/C north and 900 N/C west`, r`100 N/C south and 900 N/C east`, r`100 N/C north and 900 N/C east`, r`100 N/C south and 900 N/C west`],
        correctAnswer: 0,
        explanation: r`The +1.0 nC charge gives 9.0/0.090 = 100 N/C pointing away from it, which from a charge to the south is north. The −4.0 nC charge gives 36/0.040 = 900 N/C pointing toward it, which is west. The other lines point a positive charge's field toward it or a negative charge's field away from it.`,
      },
      {
        question: r`One of several charges near point P is a +2.0 μC sphere 30 cm due east of P. Found on its own, what field does this sphere give at P? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`2.0 × 10⁵ N/C, pointing east`, r`2.0 × 10⁵ N/C, pointing west`, r`20 N/C, pointing west`, r`6.0 × 10⁴ N/C, pointing west`],
        correctAnswer: 1,
        explanation: r`With 2.0 μC = 2.0 × 10⁻⁶ C and 30 cm = 0.30 m, the size is (9.0 × 10⁹)(2.0 × 10⁻⁶)/0.090 = 2.0 × 10⁵ N/C, pointing away from the positive sphere, so west. Pointing east draws it toward the sphere, 20 N/C keeps the distance in centimeters, and 6.0 × 10⁴ N/C divides by 0.30 m without squaring it.`,
      },
      {
        question: r`A +1.0 nC charge is one of several near point P. On its own, its field at P is 400 N/C pointing due east. Where is this charge? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`0.023 m due west of P`, r`0.15 m due east of P`, r`0.15 m due west of P`, r`0.023 m due east of P`],
        correctAnswer: 2,
        explanation: r`From E = kq/r², r² = (9.0 × 10⁹)(1.0 × 10⁻⁹)/400 = 0.0225 m², so r = 0.15 m. A positive charge's field points away from it, so a field pointing east means the charge is to the west. The 0.023 m answers stop at r² without the square root, and due east places the charge on the wrong side.`,
      },
      {
        question: r`One charge near point P sits 0.20 m due north of P. On its own, its field at P is 450 N/C pointing north. What is this charge? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`+2.0 nC`, r`−10 nC`, r`+10 nC`, r`−2.0 nC`],
        correctAnswer: 3,
        explanation: r`The size is |q| = Er²/k = (450)(0.040)/(9.0 × 10⁹) = 2.0 × 10⁻⁹ C. The field at P points north, toward the charge, so the charge is negative: −2.0 nC. A positive sign would make the field point south, away from it, and the 10 nC answers use r = 0.20 m without squaring.`,
      },
      {
        question: r`Charge A, +q, sits a distance r due east of point P and alone gives 800 N/C there. Charge B, +2q, sits a distance 2r due north of P. Found on its own, what field does B give at P?`,
        options: [r`800 N/C, pointing south`, r`1600 N/C, pointing south`, r`400 N/C, pointing south`, r`400 N/C, pointing north`],
        correctAnswer: 2,
        explanation: r`Twice the charge doubles the field and twice the distance quarters it, so B gives 800 × 2/4 = 400 N/C, pointing away from the positive charge B, which from a charge to the north is south. The 800 N/C answer cancels the doubling against the distance without squaring, 1600 N/C ignores the distance, and north points toward B.`,
      },
      {
        question: r`In a model of a molecule, an electron (charge −1.6 × 10⁻¹⁹ C) sits 1.2 × 10⁻¹⁰ m due east of point P, where a nucleus sits. Found on its own, what field does the electron give at P? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`12 N/C, pointing east`, r`1.0 × 10¹¹ N/C, pointing east`, r`1.0 × 10¹¹ N/C, pointing west`, r`12 N/C, pointing west`],
        correctAnswer: 1,
        explanation: r`The size is (9.0 × 10⁹)(1.6 × 10⁻¹⁹)/(1.2 × 10⁻¹⁰)² = (1.44 × 10⁻⁹)/(1.44 × 10⁻²⁰) = 1.0 × 10¹¹ N/C, and a negative charge's field points toward it, so east. Pointing west draws the electron's field outward, and 12 N/C divides by the distance without squaring it.`,
      },
    ],
  },
  [r`Two positive charges each give an "away" field at the point midway between them. Do the two fields add or subtract?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A +1.0 nC bead and a +5.0 nC bead are held 0.20 m apart. What is the net field at the point midway between them? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`5400 N/C, toward the +1.0 nC`, r`3600 N/C, toward the +5.0 nC`, r`5400 N/C, toward the +5.0 nC`, r`3600 N/C, toward the +1.0 nC`],
        correctAnswer: 3,
        explanation: r`Each bead is 0.10 m away: the +1.0 nC gives 9.0/0.010 = 900 N/C and the +5.0 nC gives 45/0.010 = 4500 N/C, pointing opposite ways. They subtract to 3600 N/C, in the direction of the larger field, away from the +5.0 nC and so toward the +1.0 nC. The 5400 N/C answers add the two "away" fields, and toward the +5.0 nC follows the weaker field.`,
      },
      {
        question: r`A +3.0 μC sphere and a +1.0 μC sphere are 60 cm apart. What is the net field at the point midway between them? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`2.0 × 10⁵ N/C, toward the +1.0 μC`, r`4.0 × 10⁵ N/C, toward the +1.0 μC`, r`2.0 × 10⁵ N/C, toward the +3.0 μC`, r`20 N/C, toward the +1.0 μC`],
        correctAnswer: 0,
        explanation: r`Each sphere is 30 cm = 0.30 m away: the +3.0 μC gives 2.7 × 10⁴/0.090 = 3.0 × 10⁵ N/C and the +1.0 μC gives 1.0 × 10⁵ N/C the other way. The net is 2.0 × 10⁵ N/C toward the smaller sphere. The 4.0 × 10⁵ answer adds them, toward the +3.0 μC follows the weaker field, and 20 N/C keeps the distance in centimeters.`,
      },
      {
        question: r`A +4.0 nC charge and a second positive charge are 0.60 m apart. At the point midway between them the net field is 300 N/C, pointing toward the +4.0 nC charge. What is the second charge? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`+1.0 nC`, r`+3.0 nC`, r`+7.0 nC`, r`+28 nC`],
        correctAnswer: 2,
        explanation: r`The +4.0 nC charge gives 36/0.090 = 400 N/C, pointing away from it. A net of 300 N/C toward it means the other field is larger and points the other way: 700 N/C, so q = (700)(0.090)/(9.0 × 10⁹) = 7.0 nC. The +1.0 nC answer has the net pointing the wrong way, +3.0 nC treats the net as the second charge's own field, and +28 nC uses the full 0.60 m gap as its distance.`,
      },
      {
        question: r`Charges +q and +5q are fixed some distance apart, and the net field at their midpoint is 800 N/C, pointing toward the +q charge. The +q charge is then raised to +3q, with nothing moved. What is the net field at the midpoint now?`,
        options: [r`1600 N/C, toward the +3q charge`, r`400 N/C, toward the +3q charge`, r`400 N/C, toward the +5q charge`, r`1600 N/C, toward the +5q charge`],
        correctAnswer: 1,
        explanation: r`At the midpoint each unit of charge gives the same field f, so 5f − f = 800 N/C and f = 200 N/C. Now the fields are 5f = 1000 and 3f = 600 N/C, pointing opposite ways, so the net is 400 N/C toward the smaller +3q charge. The 1600 N/C answers add the fields, and toward the +5q follows the weaker field.`,
      },
      {
        question: r`A +1.0 nC bead and a +3.0 nC bead are moved until the net field at the point midway between them is 800 N/C. How far apart are they? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`0.15 m`, r`0.045 m`, r`0.42 m`, r`0.30 m`],
        correctAnswer: 3,
        explanation: r`With each bead a distance r from the midpoint, the fields subtract: k(3.0 − 1.0 nC)/r² = 18/r² = 800, so r² = 0.0225 m², r = 0.15 m and the gap is 2r = 0.30 m. The 0.15 m answer stops at one half of the gap, 0.045 m doubles r² instead of r, and 0.42 m comes from adding the two fields.`,
      },
      {
        question: r`In a protein pocket, an ion of charge +2e and an ion of charge +e are 2.0 nm apart. What is the net field at the point midway between them? (k = 9.0 × 10⁹ N·m²/C², e = 1.6 × 10⁻¹⁹ C)`,
        options: [r`4.3 × 10⁹ N/C, toward the +e ion`, r`1.4 × 10⁹ N/C, toward the +2e ion`, r`1.4 × 10⁹ N/C, toward the +e ion`, r`4.3 × 10⁹ N/C, toward the +2e ion`],
        correctAnswer: 2,
        explanation: r`Each ion is 1.0 nm = 1.0 × 10⁻⁹ m away, so a charge e gives (9.0 × 10⁹)(1.6 × 10⁻¹⁹)/(1.0 × 10⁻¹⁸) = 1.44 × 10⁹ N/C there, and +2e gives twice that. The fields oppose, leaving about 1.4 × 10⁹ N/C toward the +e ion. The 4.3 × 10⁹ answers add the two fields, and toward the +2e ion follows the weaker field.`,
      },
    ],
  },
  [r`What must you decide before solving for a null point?`]: {
    kind: 'concept',
    more: [
      {
        question: r`For which pair of charges should the search for the null point be made on the stretch BETWEEN the two charges?`,
        options: [r`+3.0 nC and +12 nC`, r`+3.0 nC and −12 nC`, r`−3.0 nC and +12 nC`, r`+3.0 nC and −3.0 nC`],
        correctAnswer: 0,
        explanation: r`Only for like charges do the two fields point opposite ways between the charges, so +3.0 nC with +12 nC is searched there, nearer the +3.0 nC. Each opposite pair has both fields pointing toward the negative charge between them, so its null point is outside, beyond the smaller charge, and the equal opposite pair has none at all.`,
      },
      {
        question: r`A +16 nC charge is fixed at x = 0 and a −4.0 nC charge at x = 0.50 m. Calling the null point's position x, which setup should a student write before solving? (k cancels.)`,
        options: [r`Between them: 16/x² = 4.0/(0.50 − x)²`, r`Beyond the −4.0 nC: 16/x² = 4.0/(x − 0.50)²`, r`Beyond the +16 nC: 16/x² = 4.0/(0.50 − x)²`, r`Beyond the −4.0 nC: 16/(x − 0.50)² = 4.0/x²`],
        correctAnswer: 1,
        explanation: r`For opposite charges the null point is beyond the smaller, −4.0 nC charge, where x is the distance from the +16 nC and x − 0.50 the distance from the −4.0 nC; this gives x = 1.0 m. Between them both fields point toward the negative charge, beyond the +16 nC its field always wins, and the last line pairs each charge with the other's distance.`,
      },
    ],
  },
  [r`How do you finish locating the null point between two like charges a distance $d$ apart?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A +9.0 nC bead and a +1.0 nC bead sit 0.40 m apart on an insulating rod. How far from the +9.0 nC bead is the point where their fields cancel?`,
        options: [r`0.10 m`, r`0.20 m`, r`0.36 m`, r`0.30 m`],
        correctAnswer: 3,
        explanation: r`From r₉/r₁ = √(9.0/1.0) = 3 and r₉ + r₁ = 0.40 m, r₁ = 0.10 m and r₉ = 0.30 m; as a check, 81/0.090 and 9.0/0.010 both give 900 N/C. The 0.10 m answer is the distance from the smaller bead, 0.20 m is the midpoint, and 0.36 m splits the gap 9 : 1 without the square root.`,
      },
      {
        question: r`Two dust grains, +16 nC and +4.0 nC, are 0.60 m apart. At the point between them where their fields cancel, how strong is each grain's own field? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`1800 N/C`, r`900 N/C`, r`400 N/C`, r`0 N/C`],
        correctAnswer: 1,
        explanation: r`The ratio r₁₆/r₄ = √4 = 2 with a 0.60 m gap gives r₄ = 0.20 m and r₁₆ = 0.40 m. Each field is then 36/0.040 = 144/0.16 = 900 N/C. Zero is the net field, not each one; 1800 N/C adds the two cancelling fields; and 400 N/C is the +4.0 nC field at the midpoint.`,
      },
      {
        question: r`A +25 μC sphere and a +1.0 μC sphere are 72 cm apart. How far from the +25 μC sphere, in meters, is the point between them where the fields cancel?`,
        options: [r`0.12 m`, r`0.69 m`, r`0.60 m`, r`0.36 m`],
        correctAnswer: 2,
        explanation: r`The distances are in the ratio √25 = 5, so the 72 cm gap splits into 6 parts of 12 cm and the point is 60 cm = 0.60 m from the +25 μC sphere. The 0.12 m answer is the distance from the smaller sphere, 0.69 m splits the gap 25 : 1 without the square root, and 0.36 m is the midpoint.`,
      },
      {
        question: r`The null point between a +4.0 nC charge and a +9.0 nC charge lies 0.20 m from the +4.0 nC charge. How far apart are the two charges?`,
        options: [r`0.50 m`, r`0.65 m`, r`0.40 m`, r`0.33 m`],
        correctAnswer: 0,
        explanation: r`The ratio r₉/r₄ = √(9.0/4.0) = 1.5, so r₉ = 0.30 m and the gap is 0.20 + 0.30 = 0.50 m. Using 9/4 without the root gives r₉ = 0.45 m and 0.65 m, inverting the ratio gives about 0.33 m, and 0.40 m assumes the point is at the midpoint.`,
      },
      {
        question: r`Two negatively charged beads, −9.0 nC and −4.0 nC, are 1.0 m apart. How far from the −4.0 nC bead is the point between them where their fields cancel?`,
        options: [r`0.60 m`, r`0.31 m`, r`0.40 m`, r`0.50 m`],
        correctAnswer: 2,
        explanation: r`Like charges of either sign work the same way: r₉/r₄ = √(9.0/4.0) = 1.5 and r₉ + r₄ = 1.0 m give r₄ = 1.0/2.5 = 0.40 m; as a check, 36/0.16 and 81/0.36 both give 225 N/C. The 0.60 m answer is the distance from the larger bead, 0.31 m splits the gap 9 : 4 without the root, and 0.50 m is the midpoint.`,
      },
      {
        question: r`Two +1.0 nC charges 0.60 m apart have their null point at the midpoint. One of them is raised to +9.0 nC, and neither is moved. How far does the null point move, and which way?`,
        options: [r`0.15 m, toward the +1.0 nC charge`, r`0.15 m, toward the +9.0 nC charge`, r`0.24 m, toward the +1.0 nC charge`, r`0.24 m, toward the +9.0 nC charge`],
        correctAnswer: 0,
        explanation: r`Now r₉/r₁ = √9 = 3, so the 0.60 m gap splits into 4 parts and the null point is 0.15 m from the +1.0 nC charge, having moved from 0.30 m to 0.15 m: 0.15 m toward the smaller charge. The 0.24 m answers split the gap 9 : 1 without the root, and moving toward the +9.0 nC charge goes the wrong way.`,
      },
    ],
  },
  [r`How do you split a field into components using the right triangle from the charge to the point?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A positive charge sits at the origin. At point P = (0.40 m, 0.30 m) its field has size 1000 N/C. What are the field's x- and y-components at P?`,
        options: [r`Ex = +600 N/C, Ey = +800 N/C`, r`Ex = −800 N/C, Ey = −600 N/C`, r`Ex = +800 N/C, Ey = +600 N/C`, r`Ex = +500 N/C, Ey = +500 N/C`],
        correctAnswer: 2,
        explanation: r`The legs are Δx = 0.40 m and Δy = 0.30 m with r = 0.50 m, so Ex = 1000 × 0.40/0.50 = 800 N/C and Ey = 1000 × 0.30/0.50 = 600 N/C, both positive because the field points away from a positive charge. Swapping the fractions gives 600 and 800, the negative signs would suit a negative charge, and 500 each splits the field evenly.`,
      },
      {
        question: r`A −1.0 nC charge sits at the origin. What are the x- and y-components of its field at point P = (−0.18 m, 0.24 m)? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`Ex = −60 N/C, Ey = +80 N/C`, r`Ex = +60 N/C, Ey = −80 N/C`, r`Ex = +80 N/C, Ey = −60 N/C`, r`Ex = +18 N/C, Ey = −24 N/C`],
        correctAnswer: 1,
        explanation: r`Here r = √(0.18² + 0.24²) = 0.30 m and E = 9.0/0.090 = 100 N/C, pointing from P back toward the negative charge, along (+0.18, −0.24). So Ex = 100 × 0.18/0.30 = +60 N/C and Ey = −100 × 0.24/0.30 = −80 N/C. The opposite signs point the field away from a negative charge, swapping the legs gives 80 and 60, and 18 and 24 come from not squaring r.`,
      },
      {
        question: r`A charge's field at point P has size 250 N/C, and its x-component is 150 N/C. P is 0.50 m from the charge. How far from the charge is P measured along x?`,
        options: [r`0.40 m`, r`0.83 m`, r`0.20 m`, r`0.30 m`],
        correctAnswer: 3,
        explanation: r`Since Ex = E × Δx/r, Δx = r × Ex/E = 0.50 × 150/250 = 0.30 m. The 0.40 m answer is the other leg, Δy, 0.83 m inverts the fraction to 250/150, and 0.20 m subtracts 0.30 m from the hypotenuse.`,
      },
      {
        question: r`A +2.5 μC charge sits at the origin. What are the components of its field at point P = (30 cm, −40 cm)? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`Ex = +5.4 × 10⁴ N/C, Ey = −7.2 × 10⁴ N/C`, r`Ex = +7.2 × 10⁴ N/C, Ey = −5.4 × 10⁴ N/C`, r`Ex = −5.4 × 10⁴ N/C, Ey = +7.2 × 10⁴ N/C`, r`Ex = +5.4 N/C, Ey = −7.2 N/C`],
        correctAnswer: 0,
        explanation: r`In meters r = 0.50 m, so E = (9.0 × 10⁹)(2.5 × 10⁻⁶)/0.25 = 9.0 × 10⁴ N/C, pointing away from the charge, along (+0.30, −0.40). Then Ex = 0.6E = +5.4 × 10⁴ N/C and Ey = −0.8E = −7.2 × 10⁴ N/C. Swapping 0.6 and 0.8 mixes up the legs, the reversed signs point toward a positive charge, and 5.4 and 7.2 N/C keep the distances in centimeters.`,
      },
      {
        question: r`A positive charge sits at the origin, and point P = (0.50 m, 1.2 m) is 1.3 m from it. The charge's field at P has size 260 N/C. What are the field's components at P?`,
        options: [r`Ex = +240 N/C, Ey = +100 N/C`, r`Ex = +100 N/C, Ey = +240 N/C`, r`Ex = +130 N/C, Ey = +130 N/C`, r`Ex = −100 N/C, Ey = −240 N/C`],
        correctAnswer: 1,
        explanation: r`Ex = 260 × 0.50/1.3 = 100 N/C and Ey = 260 × 1.2/1.3 = 240 N/C, both positive since the field points away from the positive charge. Swapping the legs gives 240 and 100, splitting evenly gives 130 each, and the negative signs would suit a negative charge.`,
      },
      {
        question: r`A positive charge sits at the origin. At P = (0.30 m, 0.40 m) its field has Ex = 300 N/C. What is Ex at the point (0.60 m, 0.80 m), on the same line but twice as far out?`,
        options: [r`150 N/C`, r`300 N/C`, r`75 N/C`, r`1200 N/C`],
        correctAnswer: 2,
        explanation: r`Twice as far, the field's size is a quarter as large, and the fraction Δx/r is still 0.60, so Ex = 300/4 = 75 N/C. The 150 N/C answer halves instead of quartering, 300 N/C ignores the weaker field, and 1200 N/C makes the field grow with distance.`,
      },
    ],
  },
  [r`Two equal positive charges sit symmetrically on either side of the y-axis. Which component of their net field survives at a point on the axis, and what if one charge is made negative?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Two equal NEGATIVE charges sit at (−a, 0) and (+a, 0), and point P is on the y-axis above them, at (0, b). Which way does their net field at P point?`,
        options: [r`Along +y, away from the line of the charges`, r`Along −y, toward the line of the charges`, r`Along +x, toward the right-hand charge`, r`Zero, since the two fields fully cancel`],
        correctAnswer: 1,
        explanation: r`Each field points from P toward its own negative charge, down and to one side. The sideways parts are equal and opposite and cancel, while the downward parts add, so the net points along −y, toward the line of the charges. Along +y would suit positive charges, and neither the x-part nor the whole field survives.`,
      },
      {
        question: r`Equal-sized charges sit at (−a, 0) and (+a, 0): the left one negative, the right one positive. Point P is on the y-axis above them, at (0, b). Which way does the net field at P point?`,
        options: [r`Along +x, toward the positive charge`, r`Along +y, away from both charges`, r`Along −y, toward both charges`, r`Along −x, toward the negative charge`],
        correctAnswer: 3,
        explanation: r`The positive charge's field points away from it, up and to the left, and the negative charge's field points toward it, down and to the left. Their vertical parts cancel and their leftward parts add, so the net points along −x, toward the negative charge's side. The vertical answers keep the part that cancels, and +x reverses both fields.`,
      },
    ],
  },
  [r`How do you turn a net field into the force on a charge placed there?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The net field at point P, set up by several charged plates and spheres, is 5.0 × 10⁴ N/C pointing south. A proton (charge +1.6 × 10⁻¹⁹ C) is placed at P. What force acts on it?`,
        options: [r`8.0 × 10⁻¹⁵ N, south`, r`8.0 × 10⁻¹⁵ N, north`, r`8.0 × 10⁻¹⁴ N, south`, r`8.0 × 10⁻²³ N, south`],
        correctAnswer: 0,
        explanation: r`F = qE = (1.6 × 10⁻¹⁹)(5.0 × 10⁴) = 8.0 × 10⁻¹⁵ N, along the net field since the proton is positive: south. North would suit a negative charge, while 10⁻¹⁴ and 10⁻²³ come from slips in the powers of ten.`,
      },
      {
        question: r`The net field at point P has components Ex = +300 N/C and Ey = +400 N/C. A bead carrying −2.0 nC is placed at P. What force acts on the bead?`,
        options: [r`1.4 × 10⁻⁶ N, along the net field`, r`1.0 × 10⁻⁶ N, along the net field`, r`1.4 × 10⁻⁶ N, opposite the net field`, r`1.0 × 10⁻⁶ N, opposite the net field`],
        correctAnswer: 3,
        explanation: r`The net field has size √(300² + 400²) = 500 N/C, so |F| = (2.0 × 10⁻⁹)(500) = 1.0 × 10⁻⁶ N, and a negative bead is pushed against the field. The 1.4 × 10⁻⁶ answers add the components as 700 N/C, and along the net field is the direction for a positive charge.`,
      },
      {
        question: r`At point P the net field is 4000 N/C pointing straight up. A dust grain placed at P feels an electric force of 2.0 × 10⁻⁵ N pointing straight down. What is the grain's charge?`,
        options: [r`+5.0 nC`, r`−5.0 nC`, r`−50 nC`, r`+50 nC`],
        correctAnswer: 1,
        explanation: r`|q| = F/E = (2.0 × 10⁻⁵)/(4000) = 5.0 × 10⁻⁹ C, and the force points against the field, so the charge is negative: −5.0 nC. A positive charge would be pushed up, and the 50 nC answers come from a slip in the power of ten.`,
      },
      {
        question: r`An alpha particle (charge +3.2 × 10⁻¹⁹ C) at point P feels an electric force of 6.4 × 10⁻¹⁵ N pointing east. What is the net field at P?`,
        options: [r`4.0 × 10⁴ N/C, east`, r`2.0 × 10⁴ N/C, west`, r`2.0 × 10⁴ N/C, east`, r`4.0 × 10⁴ N/C, west`],
        correctAnswer: 2,
        explanation: r`E = F/q = (6.4 × 10⁻¹⁵)/(3.2 × 10⁻¹⁹) = 2.0 × 10⁴ N/C, and for a positive charge the field points the same way as the force: east. The 4.0 × 10⁴ answers divide by e = 1.6 × 10⁻¹⁹ C instead of 2e, and west would be right only for a negative charge.`,
      },
      {
        question: r`At point P, one charge alone gives a field of 600 N/C pointing east and another alone gives 200 N/C pointing west. A −3.0 nC bead is placed at P. What force acts on the bead?`,
        options: [r`1.2 × 10⁻⁶ N, west`, r`1.2 × 10⁻⁶ N, east`, r`2.4 × 10⁻⁶ N, west`, r`2.4 × 10⁻⁶ N, east`],
        correctAnswer: 0,
        explanation: r`The net field is 600 − 200 = 400 N/C east, so |F| = (3.0 × 10⁻⁹)(400) = 1.2 × 10⁻⁶ N, pushed west because the bead is negative. The 2.4 × 10⁻⁶ answers add the two fields as 800 N/C, and east is the direction for a positive bead.`,
      },
      {
        question: r`A small charged bead at point P feels an electric force of 6.0 × 10⁻⁶ N from several fixed charges nearby. Every one of those fixed charges is then doubled, signs unchanged, with nothing moved. What force does the bead feel now?`,
        options: [r`2.4 × 10⁻⁵ N`, r`6.0 × 10⁻⁶ N`, r`1.2 × 10⁻⁵ N`, r`3.0 × 10⁻⁶ N`],
        correctAnswer: 2,
        explanation: r`Doubling every source doubles each field and so doubles the net field at P, and F = qE then doubles to 1.2 × 10⁻⁵ N. The 2.4 × 10⁻⁵ N answer quadruples it as if a distance had halved, 6.0 × 10⁻⁶ N assumes the force depends only on the bead, and 3.0 × 10⁻⁶ N halves it.`,
      },
    ],
  },
}
