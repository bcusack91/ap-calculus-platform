import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `mcat-es2`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`What symbol stands for the potential difference across two plates, and what is its SI unit?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A voltmeter is connected across two charged plates. Which symbol and SI unit should label the quantity it reads?`,
        options: [r`E, in joules per coulomb`, r`ΔV, in coulombs per joule`, r`ΔV, in newtons per coulomb`, r`ΔV, in joules per coulomb`],
        correctAnswer: 3,
        explanation: r`A voltmeter reads the potential difference, written ΔV, whose SI unit is the volt, and 1 V = 1 J/C. E is the symbol for the field, newtons per coulomb is the field's unit, and coulombs per joule turns the volt upside down.`,
      },
      {
        question: r`A battery is rated at ΔV = 9 V. Written in terms of the volt's definition, what does this rating mean?`,
        options: [r`Each coulomb moved across it gets 9 J of energy`, r`Each joule of energy moves 9 C across it`, r`Each coulomb moved across it feels 9 N of force`, r`Each second it delivers 9 J of energy`],
        correctAnswer: 0,
        explanation: r`One volt is one joule per coulomb, so 9 V means 9 J of energy for each coulomb moved across the terminals. Reading it as coulombs per joule inverts the unit, newtons per coulomb is the unit of field rather than voltage, and joules per second is the watt.`,
      },
    ],
  },
  [r`What field do two large, parallel plates with equal and opposite charges make?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Two large vertical plates face each other, the left one negative and the right one positive. Which way does the field point in the gap, and what is the field just to the left of the left plate?`,
        options: [r`Rightward in the gap; nearly zero outside`, r`Leftward in the gap; nearly zero outside`, r`Leftward in the gap; just as strong outside`, r`Rightward in the gap; just as strong outside`],
        correctAnswer: 1,
        explanation: r`The field runs from the + plate to the − plate, so here it points from right to left, and outside the pair it is nearly zero. Rightward reverses the direction, and a field just as strong outside forgets that the field is confined to the gap.`,
      },
      {
        question: r`Between two large plates with equal and opposite charges, where does the field stop being the same size and direction as everywhere else?`,
        options: [r`At the midpoint of the gap`, r`Close to the positive plate`, r`Close to the negative plate`, r`Near the edges of the plates`],
        correctAnswer: 3,
        explanation: r`The field is uniform everywhere between the plates except near their edges, where the lines bulge outward and weaken. It is just as strong at the midpoint as close to either plate, so being near the positive plate, the negative plate or the middle changes nothing.`,
      },
    ],
  },
  [r`Why is the field between two oppositely charged plates uniform, and nearly zero outside?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Consider a point just outside a pair of oppositely charged parallel plates, beyond the negative plate. Which reasoning explains why the field there is nearly zero?`,
        options: [r`The negative plate absorbs the other plate's field`, r`The two plates' fields point the same way and add`, r`The two plates' fields point opposite ways and cancel`, r`Each plate makes a field on its inner side only`],
        correctAnswer: 2,
        explanation: r`Beyond the negative plate, the positive plate's field points away from it, outward, while the negative plate's field points back toward itself; the two are equal and opposite and cancel. Plates do not absorb fields, each plate's field exists on both its sides, and the fields add only in the gap.`,
      },
      {
        question: r`Suppose both large parallel plates were given equal POSITIVE charges instead of opposite ones. What would the field be between them and outside them?`,
        options: [r`Strong between them, nearly zero outside`, r`Nearly zero between them, strong outside`, r`Strong both between them and outside`, r`Nearly zero both between them and outside`],
        correctAnswer: 1,
        explanation: r`Each positive plate's field points away from it on both sides, so in the gap the two fields point opposite ways and cancel, while outside they point the same way and add. Strong between and zero outside is the result for opposite charges, and the other two answers ignore how the fields combine.`,
      },
    ],
  },
  [r`What is the field between two plates held at a potential difference?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A cell membrane 5.0 nm thick has a potential difference of 70 mV across it. Treating it as a pair of plates, what is the field inside the membrane?`,
        options: [r`1.4 × 10¹⁰ V/m`, r`1.4 × 10⁷ V/m`, r`1.4 × 10⁻² V/m`, r`7.1 × 10⁻⁸ V/m`],
        correctAnswer: 1,
        explanation: r`E = ΔV/d = (0.070 V)/(5.0 × 10⁻⁹ m) = 1.4 × 10⁷ V/m. Using 70 V instead of 0.070 V gives 1.4 × 10¹⁰, leaving the thickness as 5 instead of 5.0 × 10⁻⁹ m gives 1.4 × 10⁻², and dividing the gap by the voltage gives 7.1 × 10⁻⁸.`,
      },
      {
        question: r`The deflecting plates of an old cathode-ray tube are 2.0 cm apart, and the field between them must be 1.5 × 10⁴ V/m. What voltage must be held across them?`,
        options: [r`3.0 × 10⁴ V`, r`7.5 × 10⁵ V`, r`3.0 × 10² V`, r`1.3 × 10⁻⁶ V`],
        correctAnswer: 2,
        explanation: r`ΔV = Ed = (1.5 × 10⁴ V/m)(0.020 m) = 3.0 × 10² V. Multiplying by 2 instead of 0.020 m gives 3.0 × 10⁴ V, dividing the field by the gap gives 7.5 × 10⁵ V, and dividing the gap by the field gives 1.3 × 10⁻⁶ V.`,
      },
      {
        question: r`Air between two electrodes holds 6.0 kV, and the field in the gap is 3.0 × 10⁶ V/m. How wide is the gap?`,
        options: [r`2.0 × 10⁻³ m`, r`2.0 × 10⁻⁶ m`, r`5.0 × 10² m`, r`1.8 × 10¹⁰ m`],
        correctAnswer: 0,
        explanation: r`d = ΔV/E = (6.0 × 10³ V)/(3.0 × 10⁶ V/m) = 2.0 × 10⁻³ m, or 2.0 mm. Using 6.0 V instead of 6.0 kV gives 2.0 × 10⁻⁶ m, dividing the field by the voltage gives 5.0 × 10² m, and multiplying the two gives 1.8 × 10¹⁰.`,
      },
      {
        question: r`The two collecting plates of an electrostatic air filter are 6.0 mm apart with 3.0 kV across them. What is the field between them, in N/C?`,
        options: [r`5.0 × 10² N/C`, r`1.8 × 10¹ N/C`, r`2.0 × 10⁻⁶ N/C`, r`5.0 × 10⁵ N/C`],
        correctAnswer: 3,
        explanation: r`E = ΔV/d = (3.0 × 10³ V)/(6.0 × 10⁻³ m) = 5.0 × 10⁵ V/m, and since 1 V/m = 1 N/C this is 5.0 × 10⁵ N/C. Leaving the gap as 6 instead of 0.006 m gives 5.0 × 10², multiplying voltage by gap gives 18, and dividing the gap by the voltage gives 2.0 × 10⁻⁶.`,
      },
      {
        question: r`An insulating film 10 μm thick separates two metal layers in a capacitor, which are held at a potential difference of 50 V. What is the field in the film?`,
        options: [r`5.0 × 10³ V/m`, r`5.0 × 10⁶ V/m`, r`5.0 × 10⁰ V/m`, r`2.0 × 10⁻⁷ V/m`],
        correctAnswer: 1,
        explanation: r`10 μm is 1.0 × 10⁻⁵ m, so E = (50 V)/(1.0 × 10⁻⁵ m) = 5.0 × 10⁶ V/m. Reading μm as mm gives 5.0 × 10³, leaving the thickness as 10 gives 5.0 V/m, and dividing the thickness by the voltage gives 2.0 × 10⁻⁷.`,
      },
      {
        question: r`In an oil-drop apparatus the plates are 8.0 mm apart, and the experiment needs a field of 2.5 × 10⁴ N/C between them. What voltage must the supply provide?`,
        options: [r`2.0 × 10² V`, r`2.0 × 10⁵ V`, r`3.1 × 10⁶ V`, r`3.2 × 10⁻⁷ V`],
        correctAnswer: 0,
        explanation: r`ΔV = Ed = 2.5 × 10⁴ N/C × 8.0 × 10⁻³ m = 2.0 × 10² V, since N/C is the same as V/m. Using 8 instead of 0.008 m gives 2.0 × 10⁵ V, dividing the field by the gap gives 3.1 × 10⁶ V, and dividing the gap by the field gives 3.2 × 10⁻⁷ V.`,
      },
    ],
  },
  [r`How do the voltage and the gap change the field between two plates?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The voltage across a pair of parallel plates is doubled, and at the same time the gap between them is doubled. How does the new field compare with the old one?`,
        options: [r`4 times as strong`, r`The same as before`, r`One half as strong`, r`2 times as strong`],
        correctAnswer: 1,
        explanation: r`E = ΔV/d, so doubling ΔV doubles E and doubling d halves it: 2 × ½ = 1, and the field is unchanged. Four times as strong multiplies by the gap instead of dividing, and the other two count only one of the two changes.`,
      },
      {
        question: r`In a lab demonstration the voltage across two plates is halved and the gap between them is tripled. What fraction of the original field remains?`,
        options: [r`1.5 times the original`, r`2/3 of the original`, r`1/18 of the original`, r`1/6 of the original`],
        correctAnswer: 3,
        explanation: r`E = ΔV/d changes by a factor of ½ ÷ 3 = 1/6. Multiplying by 3 instead of dividing gives 1.5 times, inverting the whole ratio gives 2/3, and squaring the gap factor as if it were an inverse-square law gives 1/18.`,
      },
      {
        question: r`A technician needs the field between two plates to be 4 times as strong, but the power supply cannot change its voltage. What must the gap become?`,
        options: [r`1/4 of the original gap`, r`1/2 of the original gap`, r`4 times the original gap`, r`1/16 of the original gap`],
        correctAnswer: 0,
        explanation: r`With ΔV fixed, E = ΔV/d is inversely proportional to the gap, so 4 times the field needs 1/4 of the gap. Half the gap treats the field as inverse-square, 4 times the gap would make the field weaker, and 1/16 squares the factor.`,
      },
      {
        question: r`The gap in a pair of deflecting plates is narrowed from 6.0 mm to 2.0 mm. What must happen to the voltage across them to keep the field exactly the same?`,
        options: [r`Rise to 3 times its value`, r`Fall to 1/9 of its value`, r`Fall to 1/3 of its value`, r`Rise to 9 times its value`],
        correctAnswer: 2,
        explanation: r`The gap is now 1/3 as wide, which alone would triple E = ΔV/d, so the voltage must fall to 1/3 to cancel it. Raising it 3 times would make the field 9 times as strong, and the factors of 9 square the gap ratio.`,
      },
      {
        question: r`Plates 5.0 mm apart at 200 V have a field of 4.0 × 10⁴ V/m between them. The voltage is raised to 300 V and the gap is widened to 1.0 cm. What is the new field?`,
        options: [r`6.0 × 10⁴ V/m`, r`3.0 × 10⁴ V/m`, r`2.0 × 10⁴ V/m`, r`1.2 × 10⁵ V/m`],
        correctAnswer: 1,
        explanation: r`The voltage rises by 1.5 and the gap doubles, so E becomes 4.0 × 10⁴ × 1.5/2 = 3.0 × 10⁴ V/m; directly, 300 V/0.010 m gives the same. Counting only the voltage gives 6.0 × 10⁴, only the gap gives 2.0 × 10⁴, and multiplying by both factors gives 1.2 × 10⁵.`,
      },
      {
        question: r`Device A holds 50 V across a 1.0 mm gap. Device B holds 500 V across a 2.0 cm gap. Which device has the stronger field between its plates, and by what factor?`,
        options: [r`B, by a factor of 10`, r`B, by a factor of 5`, r`A, by a factor of 20`, r`A, by a factor of 2`],
        correctAnswer: 3,
        explanation: r`A's field is 50 V/0.0010 m = 5.0 × 10⁴ V/m and B's is 500 V/0.020 m = 2.5 × 10⁴ V/m, so A's is 2 times B's. B by 10 compares only the voltages, B by 5 forgets that B's gap is in centimeters, and A by 20 compares only the gaps.`,
      },
    ],
  },
  [r`What force acts on a charge anywhere between two charged plates?`]: {
    kind: 'calc',
    more: [
      {
        question: r`An alpha particle (charge +2e) moves through the gap between two plates, where the uniform field is 3.0 × 10⁴ N/C. What force does it feel? (e = 1.6 × 10⁻¹⁹ C)`,
        options: [r`9.6 × 10⁻¹⁵ N`, r`4.8 × 10⁻¹⁵ N`, r`1.1 × 10⁻²³ N`, r`9.4 × 10²² N`],
        correctAnswer: 0,
        explanation: r`F = qE = 3.2 × 10⁻¹⁹ C × 3.0 × 10⁴ N/C = 9.6 × 10⁻¹⁵ N, the same anywhere in the gap. Using e instead of 2e gives 4.8 × 10⁻¹⁵ N, dividing the charge by the field gives 1.1 × 10⁻²³, and dividing the field by the charge gives 9.4 × 10²².`,
      },
      {
        question: r`A Ca²⁺ ion (charge +3.2 × 10⁻¹⁹ C) close to one plate of a charged pair feels a force of 6.4 × 10⁻¹⁵ N. What is the field between the plates?`,
        options: [r`4.0 × 10⁴ N/C`, r`2.0 × 10⁻³³ N/C`, r`2.0 × 10⁴ N/C`, r`5.0 × 10⁻⁵ N/C`],
        correctAnswer: 2,
        explanation: r`E = F/q = 6.4 × 10⁻¹⁵ N ÷ 3.2 × 10⁻¹⁹ C = 2.0 × 10⁴ N/C, and the field is the same everywhere in the gap. Using only one e of charge gives 4.0 × 10⁴, multiplying force by charge gives 2.0 × 10⁻³³, and dividing the charge by the force gives 5.0 × 10⁻⁵.`,
      },
      {
        question: r`A charged dust grain drifting between two plates feels a force of 8.0 × 10⁻¹² N wherever it goes in the gap, where the field is 2.0 × 10⁵ N/C. What is the size of its charge?`,
        options: [r`4.0 × 10⁻⁷ C`, r`1.6 × 10⁻⁶ C`, r`2.5 × 10¹⁶ C`, r`4.0 × 10⁻¹⁷ C`],
        correctAnswer: 3,
        explanation: r`q = F/E = 8.0 × 10⁻¹² N ÷ 2.0 × 10⁵ N/C = 4.0 × 10⁻¹⁷ C. Adding the powers of ten instead of subtracting gives 4.0 × 10⁻⁷, multiplying force by field gives 1.6 × 10⁻⁶, and dividing the field by the force gives 2.5 × 10¹⁶.`,
      },
      {
        question: r`A proton near the middle of a pair of charged plates feels a force F toward the negative plate. It is replaced by an alpha particle (charge +2e, 4 times the proton's mass) close to the positive plate. What force acts on the alpha particle?`,
        options: [r`2F, toward the − plate`, r`F/2, toward the − plate`, r`2F, toward the + plate`, r`8F, toward the − plate`],
        correctAnswer: 0,
        explanation: r`F = qE depends only on the charge and the uniform field, not on position or mass, so twice the charge feels 2F, still toward the − plate because it is positive. F/2 divides by the mass as if finding acceleration, toward the + plate reverses a positive charge's push, and 8F multiplies by the mass too.`,
      },
      {
        question: r`A uniform field of 4.0 × 10³ N/C fills the gap between two plates. A Cl⁻ ion sits 1 mm from one plate, and an Mg²⁺ ion sits in the middle. How do the electric forces on them compare?`,
        options: [r`Mg²⁺'s is twice Cl⁻'s, in the same direction`, r`Mg²⁺'s is twice Cl⁻'s, in the opposite direction`, r`Both are equal in size, in opposite directions`, r`Cl⁻'s is larger, as it sits closer to a plate`],
        correctAnswer: 1,
        explanation: r`F = qE is the same at every point in the gap, so the force depends only on charge: Mg²⁺ carries 2e and Cl⁻ carries e, and opposite signs are pushed opposite ways. Same direction ignores the signs, equal sizes ignores the 2+ charge, and being near a plate does not change a uniform field.`,
      },
      {
        question: r`A pith ball carrying −3.0 μC hangs between two charged plates where the field is 1.5 kV/m. What electric force acts on it?`,
        options: [r`4.5 × 10⁻³ N, toward the − plate`, r`4.5 × 10⁻⁶ N, toward the + plate`, r`4.5 × 10⁻³ N, toward the + plate`, r`4.5 × 10³ N, toward the + plate`],
        correctAnswer: 2,
        explanation: r`|F| = |q|E = 3.0 × 10⁻⁶ C × 1.5 × 10³ V/m = 4.5 × 10⁻³ N, and a negative charge is pushed against the field, toward the + plate. Toward the − plate is the direction for a positive charge, 4.5 × 10⁻⁶ N drops the kilo, and 4.5 × 10³ N drops the micro.`,
      },
    ],
  },
  [r`What acceleration does a uniform field give a charge, and how do an electron's and a proton's compare?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A proton passes between deflecting plates where the uniform field is 5.0 × 10³ N/C. What is its acceleration? (e = 1.6 × 10⁻¹⁹ C, $m_p$ = 1.67 × 10⁻²⁷ kg, $m_e$ = 9.1 × 10⁻³¹ kg)`,
        options: [r`8.8 × 10¹⁴ m/s²`, r`3.0 × 10³⁰ m/s²`, r`4.8 × 10¹¹ m/s²`, r`2.1 × 10⁻¹² m/s²`],
        correctAnswer: 2,
        explanation: r`a = eE/$m_p$ = (1.6 × 10⁻¹⁹)(5.0 × 10³)/(1.67 × 10⁻²⁷) = (8.0 × 10⁻¹⁶)/(1.67 × 10⁻²⁷) = 4.8 × 10¹¹ m/s². Using the electron's mass gives 8.8 × 10¹⁴, leaving out the charge gives 3.0 × 10³⁰, and dividing the mass by the force gives 2.1 × 10⁻¹².`,
      },
      {
        question: r`What uniform field would give a proton an acceleration of 1.0 × 10¹⁰ m/s²? (e = 1.6 × 10⁻¹⁹ C, $m_p$ = 1.67 × 10⁻²⁷ kg, $m_e$ = 9.1 × 10⁻³¹ kg)`,
        options: [r`1.0 × 10² N/C`, r`5.7 × 10⁻² N/C`, r`9.6 × 10¹⁷ N/C`, r`1.7 × 10⁻¹⁷ N/C`],
        correctAnswer: 0,
        explanation: r`E = $m_p$ a/e = (1.67 × 10⁻²⁷)(1.0 × 10¹⁰)/(1.6 × 10⁻¹⁹) = (1.67 × 10⁻¹⁷)/(1.6 × 10⁻¹⁹) ≈ 1.0 × 10² N/C. Using the electron's mass gives 5.7 × 10⁻², multiplying by the charge and dividing by the mass gives 9.6 × 10¹⁷, and stopping at $m_p$ a without dividing by e gives 1.7 × 10⁻¹⁷.`,
      },
      {
        question: r`An unknown ion of charge +e accelerates at 4.0 × 10⁹ m/s² in a uniform field of 2.0 × 10³ N/C. What is the ion's mass? (e = 1.6 × 10⁻¹⁹ C)`,
        options: [r`1.3 × 10²⁵ kg`, r`1.3 × 10⁻⁶ kg`, r`4.0 × 10⁻²⁹ kg`, r`8.0 × 10⁻²⁶ kg`],
        correctAnswer: 3,
        explanation: r`m = qE/a = (1.6 × 10⁻¹⁹)(2.0 × 10³)/(4.0 × 10⁹) = (3.2 × 10⁻¹⁶)/(4.0 × 10⁹) = 8.0 × 10⁻²⁶ kg. Dividing a by qE gives 1.3 × 10²⁵, multiplying all three gives 1.3 × 10⁻⁶, and leaving out the field gives 4.0 × 10⁻²⁹.`,
      },
      {
        question: r`In a certain uniform field a proton accelerates at 6.0 × 10¹⁰ m/s². What is the acceleration of an alpha particle (charge +2e, mass 4 times the proton's) in the same field?`,
        options: [r`1.2 × 10¹¹ m/s²`, r`3.0 × 10¹⁰ m/s²`, r`1.5 × 10¹⁰ m/s²`, r`2.4 × 10¹¹ m/s²`],
        correctAnswer: 1,
        explanation: r`a = qE/m, so twice the charge and four times the mass give 2/4 = ½ of the proton's value: 3.0 × 10¹⁰ m/s². Counting only the charge gives 1.2 × 10¹¹, counting only the mass gives 1.5 × 10¹⁰, and multiplying by the mass ratio gives 2.4 × 10¹¹.`,
      },
      {
        question: r`An electron in a uniform field accelerates at 3.6 × 10¹⁵ m/s². What acceleration does a proton have in the same field? (The proton's mass is about 1836 times the electron's.)`,
        options: [r`6.6 × 10¹⁸ m/s², the opposite way`, r`3.6 × 10¹⁵ m/s², the opposite way`, r`2.0 × 10¹² m/s², the same way`, r`2.0 × 10¹² m/s², the opposite way`],
        correctAnswer: 3,
        explanation: r`The forces are equal and opposite, so the proton's acceleration is 1836 times smaller and opposite: (3.6 × 10¹⁵)/1836 ≈ 2.0 × 10¹² m/s². Multiplying by 1836 gives 6.6 × 10¹⁸, keeping the same value forgets the mass difference, and the same way forgets that the charges have opposite signs.`,
      },
      {
        question: r`An electron sits between the plates of a vacuum tube, where the field is 4.0 kV/m. What is its acceleration? (e = 1.6 × 10⁻¹⁹ C, $m_e$ = 9.1 × 10⁻³¹ kg, $m_p$ = 1.67 × 10⁻²⁷ kg)`,
        options: [r`7.0 × 10¹¹ m/s²`, r`7.0 × 10¹⁴ m/s²`, r`3.8 × 10¹¹ m/s²`, r`1.4 × 10⁻¹⁵ m/s²`],
        correctAnswer: 1,
        explanation: r`a = eE/$m_e$ = (1.6 × 10⁻¹⁹)(4.0 × 10³)/(9.1 × 10⁻³¹) = (6.4 × 10⁻¹⁶)/(9.1 × 10⁻³¹) ≈ 7.0 × 10¹⁴ m/s². Using 4.0 instead of 4.0 × 10³ V/m gives 7.0 × 10¹¹, using the proton's mass gives 3.8 × 10¹¹, and dividing the mass by the force gives 1.4 × 10⁻¹⁵.`,
      },
    ],
  },
  [r`How does a charge released from rest in a uniform field move?`]: {
    kind: 'calc',
    more: [
      {
        question: r`An electron is released from rest in an X-ray tube and accelerates at 4.0 × 10¹⁴ m/s². How fast is it moving 5.0 ns later?`,
        options: [r`1.0 × 10⁶ m/s`, r`1.0 × 10⁻² m/s`, r`2.0 × 10⁶ m/s`, r`2.0 × 10⁹ m/s`],
        correctAnswer: 2,
        explanation: r`v = at = (4.0 × 10¹⁴ m/s²)(5.0 × 10⁻⁹ s) = 2.0 × 10⁶ m/s. Including a factor of ½ gives 1.0 × 10⁶, using ½at² (a distance) gives 1.0 × 10⁻², and reading ns as μs gives 2.0 × 10⁹.`,
      },
      {
        question: r`A source releases protons from rest into a uniform field, where each accelerates at 2.0 × 10¹² m/s². What distance does a proton cover in its first 1.0 × 10⁻⁷ s?`,
        options: [r`2.0 × 10⁻² m`, r`1.0 × 10⁵ m`, r`2.0 × 10⁵ m`, r`1.0 × 10⁻² m`],
        correctAnswer: 3,
        explanation: r`d = ½at² = ½(2.0 × 10¹²)(1.0 × 10⁻¹⁴) = 1.0 × 10⁻² m, or 1.0 cm. Dropping the ½ gives 2.0 × 10⁻², forgetting to square the time gives 1.0 × 10⁵, and doing both gives 2.0 × 10⁵.`,
      },
      {
        question: r`A positive ion released from rest between two plates has speed v after 2.0 ns. Still between the plates, how fast is it moving after 6.0 ns?`,
        options: [r`3 times as fast`, r`9 times as fast`, r`1.7 times as fast`, r`6 times as fast`],
        correctAnswer: 0,
        explanation: r`With constant acceleration v = at, so the speed grows in proportion to the time: 3 times the time gives 3 times the speed. 9 times uses the square that belongs to distance, 1.7 times takes a square root, and 6 times reads the 6.0 ns as the factor.`,
      },
      {
        question: r`A proton released from rest between two plates moves 4.0 mm in 2.0 × 10⁻⁷ s. What is its acceleration?`,
        options: [r`1.0 × 10¹¹ m/s²`, r`2.0 × 10¹¹ m/s²`, r`4.0 × 10⁴ m/s²`, r`5.0 × 10¹⁰ m/s²`],
        correctAnswer: 1,
        explanation: r`From d = ½at², a = 2d/t² = (8.0 × 10⁻³ m)/(4.0 × 10⁻¹⁴ s²) = 2.0 × 10¹¹ m/s². Dropping the ½ gives 1.0 × 10¹¹, forgetting to square the time gives 4.0 × 10⁴, and putting the 2 on the bottom gives 5.0 × 10¹⁰.`,
      },
      {
        question: r`An electron in a cathode-ray tube reaches 3.0 × 10⁶ m/s just 1.5 ns after being released from rest. What is its acceleration?`,
        options: [r`4.0 × 10¹⁵ m/s²`, r`2.0 × 10¹² m/s²`, r`4.5 × 10⁻³ m/s²`, r`2.0 × 10¹⁵ m/s²`],
        correctAnswer: 3,
        explanation: r`From v = at, a = v/t = (3.0 × 10⁶ m/s)/(1.5 × 10⁻⁹ s) = 2.0 × 10¹⁵ m/s². Doubling, as if from d = ½at², gives 4.0 × 10¹⁵, reading ns as μs gives 2.0 × 10¹², and multiplying speed by time gives 4.5 × 10⁻³.`,
      },
      {
        question: r`A charge released from rest in a uniform field moves a distance d during its first nanosecond. How far does it move during the second nanosecond?`,
        options: [r`4d, so 5d in total`, r`2d, so 3d in total`, r`3d, so 4d in total`, r`d, so 2d in total`],
        correctAnswer: 2,
        explanation: r`Distance from rest grows as t², so by 2 ns the charge has moved 4d in total; the second nanosecond adds 4d − d = 3d. The answer with 2d treats distance as growing in proportion to time, d assumes constant speed, and 4d in that one nanosecond confuses the total with the extra.`,
      },
    ],
  },
  [r`What path does a charge fired across a uniform electric field follow?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A proton is fired across the uniform field between two plates and does not hit either plate. Which statement about its motion between the plates is INCORRECT?`,
        options: [r`Its velocity across the field stays constant`, r`It accelerates steadily along the field`, r`Its path between the plates is a parabola`, r`Its path bends into part of a circle`],
        correctAnswer: 3,
        explanation: r`A uniform electric field gives a constant force along the field only, so the path is a parabola, like a ball thrown horizontally, and the velocity across the field never changes. A circular path belongs to a charge moving in a magnetic field, so that is the incorrect statement.`,
      },
      {
        question: r`Two electrons enter the same pair of deflecting plates moving straight across the field, one at twice the speed of the other. Neither hits a plate. Which is deflected farther by the time it leaves the plates?`,
        options: [r`The faster one, as it meets the field harder`, r`The slower one, as it spends longer in the field`, r`Both equally, since the field is uniform`, r`Neither is bent, as the field only changes speed`],
        correctAnswer: 1,
        explanation: r`Their speed across the field is constant, so the slower electron takes longer to cross the plates, and with the same sideways acceleration it is deflected farther, since sideways distance is ½at². Speed does not make the force larger, equal sideways acceleration does not mean equal time in the field, and a field across the motion does bend the path.`,
      },
    ],
  },
  [r`Why can gravity be ignored for an electron or a proton in an electric field?`]: {
    kind: 'calc',
    more: [
      {
        question: r`To see whether gravity matters in a beam experiment, a student first finds the weight of one electron. What is it? ($m_e$ = 9.1 × 10⁻³¹ kg, $m_p$ = 1.67 × 10⁻²⁷ kg, g = 9.8 N/kg)`,
        options: [r`9.3 × 10⁻³² N`, r`8.9 × 10⁻³⁰ N`, r`1.6 × 10⁻²⁶ N`, r`1.6 × 10⁻¹⁹ N`],
        correctAnswer: 1,
        explanation: r`Weight is mg = (9.1 × 10⁻³¹ kg)(9.8 N/kg) ≈ 8.9 × 10⁻³⁰ N, tiny next to any ordinary electric force. Dividing by g gives 9.3 × 10⁻³², using the proton's mass gives 1.6 × 10⁻²⁶, and 1.6 × 10⁻¹⁹ is the electron's charge in coulombs, not a force.`,
      },
      {
        question: r`How strong would a field have to be for the electric force on a proton to equal its weight? (e = 1.6 × 10⁻¹⁹ C, $m_p$ = 1.67 × 10⁻²⁷ kg, $m_e$ = 9.1 × 10⁻³¹ kg, g = 9.8 N/kg)`,
        options: [r`9.8 × 10⁶ N/C`, r`1.0 × 10⁻⁸ N/C`, r`5.6 × 10⁻¹¹ N/C`, r`1.0 × 10⁻⁷ N/C`],
        correctAnswer: 3,
        explanation: r`Set eE = $m_p$ g: E = (1.67 × 10⁻²⁷)(9.8)/(1.6 × 10⁻¹⁹) = (1.6 × 10⁻²⁶)/(1.6 × 10⁻¹⁹) ≈ 1.0 × 10⁻⁷ N/C, far weaker than any lab field, which is why weight is ignored. Inverting the ratio gives 9.8 × 10⁶, leaving out g gives 1.0 × 10⁻⁸, and the electron's mass gives 5.6 × 10⁻¹¹.`,
      },
      {
        question: r`An electron sits in a field of 1.0 × 10⁴ N/C. Roughly how many times its weight is the electric force on it? (e = 1.6 × 10⁻¹⁹ C, $m_e$ = 9.1 × 10⁻³¹ kg, $m_p$ = 1.67 × 10⁻²⁷ kg, g = 9.8 N/kg)`,
        options: [r`About 2 × 10¹⁴ times`, r`About 1 × 10¹¹ times`, r`About 2 × 10¹⁵ times`, r`About 6 × 10⁻¹⁵ times`],
        correctAnswer: 0,
        explanation: r`eE = 1.6 × 10⁻¹⁵ N and the weight is about 8.9 × 10⁻³⁰ N, so the ratio is about 1.8 × 10¹⁴, roughly 2 × 10¹⁴. The proton's mass gives about 1 × 10¹¹, leaving out g gives about 2 × 10¹⁵, and dividing the weight by the electric force gives about 6 × 10⁻¹⁵.`,
      },
      {
        question: r`In a field E, the electric force on a proton is about 10¹⁰ times its weight. The field is reduced to E/100. About how many times its weight is the electric force now?`,
        options: [r`About 10¹² times`, r`About 10⁵ times`, r`About 10⁸ times`, r`About 10¹⁰ times`],
        correctAnswer: 2,
        explanation: r`The electric force eE is proportional to the field while the weight does not change, so dividing the field by 100 divides the ratio by 100: 10¹⁰/10² = 10⁸, still enormous. 10¹² multiplies instead, 10⁵ takes a square root, and 10¹⁰ forgets that the electric force depends on the field.`,
      },
      {
        question: r`In one uniform field the ratio of electric force to weight is R for a proton. What is the ratio for an electron in the same field? (The proton's mass is about 1836 times the electron's.)`,
        options: [r`About 1836 times smaller than R`, r`Exactly the same as R`, r`About 1836² times as large as R`, r`About 1836 times as large as R`],
        correctAnswer: 3,
        explanation: r`The electric force eE is the same size on both, but the electron's weight is 1836 times smaller, so its ratio is about 1836R. 1836 times smaller swaps the masses, the same as R ignores the masses, and squaring 1836 has no basis in either force.`,
      },
      {
        question: r`A dust grain of mass 1.0 × 10⁻¹⁵ kg carries a charge of 1.6 × 10⁻¹⁹ C in a field of 1.0 × 10⁴ N/C. What is the ratio of electric force to weight, and can gravity be ignored? (g = 9.8 N/kg)`,
        options: [r`About 6, so gravity cannot be ignored`, r`About 0.16, so gravity cannot be ignored`, r`About 10¹⁴, so gravity can be ignored`, r`About 1.6, so gravity can be ignored`],
        correctAnswer: 1,
        explanation: r`qE = 1.6 × 10⁻¹⁵ N and mg = 9.8 × 10⁻¹⁵ N, so the ratio is about 0.16 and the weight is larger: for a grain, unlike an electron or a proton, gravity matters. About 6 inverts the ratio, 10¹⁴ is the electron's result, and 1.6 leaves g out.`,
      },
    ],
  },
  [r`When does a charged oil drop hover between two plates?`]: {
    kind: 'calc',
    more: [
      {
        question: r`An oil drop of mass 4.9 × 10⁻¹⁵ kg carries a charge of +4.8 × 10⁻¹⁹ C. What field makes it hover between two horizontal plates? (g = 9.8 N/kg)`,
        options: [r`1.0 × 10⁵ N/C, pointing down`, r`1.0 × 10⁴ N/C, pointing up`, r`1.0 × 10⁵ N/C, pointing up`, r`1.0 × 10⁻⁵ N/C, pointing up`],
        correctAnswer: 2,
        explanation: r`qE = mg gives E = (4.9 × 10⁻¹⁵)(9.8)/(4.8 × 10⁻¹⁹) = (4.8 × 10⁻¹⁴)/(4.8 × 10⁻¹⁹) = 1.0 × 10⁵ N/C, and for a positive drop the force, and so the field, must point up. Pointing down is right only for a negative drop, 1.0 × 10⁴ leaves out g, and 1.0 × 10⁻⁵ inverts the ratio.`,
      },
      {
        question: r`A dust grain of mass 3.2 × 10⁻¹⁴ kg hovers between two horizontal plates where the field is 4.9 × 10⁵ N/C, pointing up. What is the grain's charge? (g = 9.8 N/kg)`,
        options: [r`−6.4 × 10⁻¹⁹ C`, r`+6.5 × 10⁻²⁰ C`, r`+1.6 × 10¹⁸ C`, r`+6.4 × 10⁻¹⁹ C`],
        correctAnswer: 3,
        explanation: r`q = mg/E = (3.2 × 10⁻¹⁴)(9.8)/(4.9 × 10⁵) = (3.1 × 10⁻¹³)/(4.9 × 10⁵) = 6.4 × 10⁻¹⁹ C, and with the field pointing up the upward force means the charge is positive. The negative value has the sign backward, +6.5 × 10⁻²⁰ leaves out g, and +1.6 × 10¹⁸ inverts the ratio.`,
      },
      {
        question: r`A charged drop hovers in a field E. It then picks up more charge, so the size of its charge triples while its mass barely changes. What field makes it hover now?`,
        options: [r`One third of E`, r`Three times E`, r`One ninth of E`, r`The same field E`],
        correctAnswer: 0,
        explanation: r`Hovering needs qE = mg; with mg fixed, E = mg/q, so three times the charge needs one third of the field. Three times E would push it up with 9 times its weight, one ninth squares the factor, and the same field would now make it rise.`,
      },
      {
        question: r`An oil drop of mass 4.8 × 10⁻¹⁵ kg hovers between two horizontal plates where the field is 9.8 × 10⁴ N/C, pointing down. What does the drop carry? (e = 1.6 × 10⁻¹⁹ C, g = 9.8 N/kg)`,
        options: [r`3 missing electrons`, r`30 extra electrons`, r`3 extra electrons`, r`30 missing electrons`],
        correctAnswer: 2,
        explanation: r`q = mg/E = (4.8 × 10⁻¹⁵)(9.8)/(9.8 × 10⁴) = 4.8 × 10⁻¹⁹ C, which is 3e. The field points down but the force must point up, so the charge is negative: 3 extra electrons. Missing electrons would make the drop positive and push it down, and 30 comes from a power-of-ten slip.`,
      },
      {
        question: r`A charged pollen grain carrying 2.0 × 10⁻¹⁵ C hovers in a field of 4.9 × 10³ N/C between two horizontal plates. What is the grain's mass? (g = 9.8 N/kg)`,
        options: [r`9.8 × 10⁻¹² kg`, r`1.0 × 10⁻¹² kg`, r`9.6 × 10⁻¹¹ kg`, r`4.1 × 10⁻¹⁹ kg`],
        correctAnswer: 1,
        explanation: r`m = qE/g = (2.0 × 10⁻¹⁵)(4.9 × 10³)/9.8 = (9.8 × 10⁻¹²)/9.8 = 1.0 × 10⁻¹² kg. Stopping at qE gives 9.8 × 10⁻¹², which is a force, multiplying by g instead of dividing gives 9.6 × 10⁻¹¹, and dividing the charge by the field gives 4.1 × 10⁻¹⁹.`,
      },
      {
        question: r`Two horizontal plates are 0.50 cm apart. A drop of mass 9.6 × 10⁻¹⁶ kg carrying 4.8 × 10⁻¹⁹ C must hover between them. What voltage must be across the plates? (g = 9.8 N/kg)`,
        options: [r`9.8 × 10³ V`, r`1.0 × 10¹ V`, r`3.9 × 10⁶ V`, r`9.8 × 10¹ V`],
        correctAnswer: 3,
        explanation: r`The field needed is E = mg/q = (9.4 × 10⁻¹⁵)/(4.8 × 10⁻¹⁹) = 1.96 × 10⁴ N/C, so ΔV = Ed = (1.96 × 10⁴)(0.0050 m) = 98 V. Using 0.50 instead of 0.0050 m gives 9.8 × 10³ V, leaving out g gives 10 V, and dividing by the gap gives 3.9 × 10⁶ V.`,
      },
    ],
  },
  [r`A charge is released between two plates held at a known voltage. In what order do you work out its motion?`]: {
    kind: 'calc',
    more: [
      {
        question: r`An electron starts from rest between two plates 2.0 mm apart with 9.1 V across them. Working field, then force, then acceleration, what is its acceleration? (e = 1.6 × 10⁻¹⁹ C, $m_e$ = 9.1 × 10⁻³¹ kg, $m_p$ = 1.67 × 10⁻²⁷ kg)`,
        options: [r`8.0 × 10¹¹ m/s²`, r`4.4 × 10¹¹ m/s²`, r`8.0 × 10¹⁴ m/s²`, r`3.2 × 10⁹ m/s²`],
        correctAnswer: 2,
        explanation: r`E = 9.1 V/0.0020 m = 4.55 × 10³ N/C, F = eE = 7.28 × 10⁻¹⁶ N and a = F/$m_e$ = 8.0 × 10¹⁴ m/s². Leaving the gap as 2 instead of 0.002 m gives 8.0 × 10¹¹, the proton's mass gives 4.4 × 10¹¹, and multiplying the voltage by the gap gives 3.2 × 10⁹.`,
      },
      {
        question: r`Two plates 5.0 mm apart have 200 V across them. An electron is placed between them. What electric force acts on it? (e = 1.6 × 10⁻¹⁹ C)`,
        options: [r`6.4 × 10⁻¹⁵ N, toward the − plate`, r`6.4 × 10⁻¹⁵ N, toward the + plate`, r`6.4 × 10⁻¹⁸ N, toward the + plate`, r`1.6 × 10⁻¹⁹ N, toward the + plate`],
        correctAnswer: 1,
        explanation: r`E = 200 V/0.0050 m = 4.0 × 10⁴ N/C, so |F| = eE = 6.4 × 10⁻¹⁵ N, and the negative electron is pushed toward the + plate. Toward the − plate is the push on a positive charge, 6.4 × 10⁻¹⁸ leaves the gap as 5 instead of 0.005 m, and 1.6 × 10⁻¹⁹ multiplies the voltage by the gap to get the field.`,
      },
      {
        question: r`A proton starts from rest at the positive plate of a pair 5.0 cm apart with 835 V across them. How long does it take to reach the negative plate? (e = 1.6 × 10⁻¹⁹ C, $m_p$ = 1.67 × 10⁻²⁷ kg, $m_e$ = 9.1 × 10⁻³¹ kg)`,
        options: [r`1.8 × 10⁻⁷ s`, r`2.5 × 10⁻⁷ s`, r`2.5 × 10⁻⁶ s`, r`5.8 × 10⁻⁹ s`],
        correctAnswer: 1,
        explanation: r`E = 835 V/0.050 m = 1.67 × 10⁴ N/C, so a = eE/$m_p$ = 1.6 × 10¹² m/s², and t = √(2d/a) = √(0.10/1.6 × 10¹²) = √(6.25 × 10⁻¹⁴) = 2.5 × 10⁻⁷ s. Dropping the 2 gives 1.8 × 10⁻⁷, leaving the gap as 5 cm in the field step gives 2.5 × 10⁻⁶, and the electron's mass gives 5.8 × 10⁻⁹.`,
      },
      {
        question: r`A proton starts from rest between two plates 2.0 cm apart with 334 V across them. How fast is it moving 50 ns after release? (e = 1.6 × 10⁻¹⁹ C, $m_p$ = 1.67 × 10⁻²⁷ kg, $m_e$ = 9.1 × 10⁻³¹ kg)`,
        options: [r`8.0 × 10² m/s`, r`1.5 × 10⁸ m/s`, r`4.0 × 10⁴ m/s`, r`8.0 × 10⁴ m/s`],
        correctAnswer: 3,
        explanation: r`E = 334 V/0.020 m = 1.67 × 10⁴ N/C, a = eE/$m_p$ = 1.6 × 10¹² m/s², and v = at = (1.6 × 10¹²)(5.0 × 10⁻⁸ s) = 8.0 × 10⁴ m/s. Leaving the gap as 2 instead of 0.02 m gives 8.0 × 10², the electron's mass gives 1.5 × 10⁸, and a stray factor of ½ gives 4.0 × 10⁴.`,
      },
      {
        question: r`A designer needs an electron between two plates 5.0 mm apart to accelerate at 3.2 × 10¹⁵ m/s². What voltage must be across the plates? (e = 1.6 × 10⁻¹⁹ C, $m_e$ = 9.1 × 10⁻³¹ kg)`,
        options: [r`1.8 × 10⁴ V`, r`9.1 × 10¹ V`, r`3.6 × 10⁶ V`, r`9.1 × 10⁴ V`],
        correctAnswer: 1,
        explanation: r`Working back, the field must be E = $m_e$ a/e = (2.9 × 10⁻¹⁵)/(1.6 × 10⁻¹⁹) = 1.82 × 10⁴ N/C, so ΔV = Ed = (1.82 × 10⁴)(0.0050 m) = 91 V. Stopping at the field gives 1.8 × 10⁴, dividing by the gap gives 3.6 × 10⁶, and multiplying by 5 instead of 0.005 m gives 9.1 × 10⁴.`,
      },
      {
        question: r`A proton between two plates with 50 V across them must accelerate at 9.6 × 10¹¹ m/s². How far apart must the plates be? (e = 1.6 × 10⁻¹⁹ C, $m_p$ = 1.67 × 10⁻²⁷ kg, $m_e$ = 9.1 × 10⁻³¹ kg)`,
        options: [r`5.0 × 10⁻³ m`, r`2.0 × 10² m`, r`9.2 × 10⁰ m`, r`5.0 × 10⁵ m`],
        correctAnswer: 0,
        explanation: r`The field must be E = $m_p$ a/e = (1.6 × 10⁻¹⁵)/(1.6 × 10⁻¹⁹) = 1.0 × 10⁴ N/C, so d = ΔV/E = 50 V ÷ 1.0 × 10⁴ N/C = 5.0 × 10⁻³ m. Dividing the field by the voltage gives 2.0 × 10², the electron's mass gives 9.2 m, and multiplying voltage by field gives 5.0 × 10⁵.`,
      },
    ],
  },
  [r`What are the masses of the electron and the proton, and what is the common trap?`]: {
    kind: 'calc',
    more: [
      {
        question: r`An electron sits in a uniform field of 4.55 × 10² N/C. What is its acceleration? (e = 1.6 × 10⁻¹⁹ C, $m_e$ = 9.1 × 10⁻³¹ kg, $m_p$ = 1.67 × 10⁻²⁷ kg)`,
        options: [r`4.4 × 10¹⁰ m/s²`, r`8.0 × 10¹³ m/s²`, r`1.3 × 10⁻¹⁴ m/s²`, r`8.0 × 10⁹ m/s²`],
        correctAnswer: 1,
        explanation: r`F = eE = 7.28 × 10⁻¹⁷ N and a = F/$m_e$ = (7.28 × 10⁻¹⁷)/(9.1 × 10⁻³¹) = 8.0 × 10¹³ m/s². The proton's mass gives 4.4 × 10¹⁰, dividing the mass by the force gives 1.3 × 10⁻¹⁴, and writing the electron's mass as 9.1 × 10⁻²⁷ kg gives 8.0 × 10⁹.`,
      },
      {
        question: r`A student works out a proton's acceleration in a field as 2.0 × 10¹⁶ m/s², but used the electron's mass by mistake. What is the correct value? (The proton's mass is about 1836 times the electron's.)`,
        options: [r`3.7 × 10¹⁹ m/s²`, r`2.0 × 10¹³ m/s²`, r`1.1 × 10¹³ m/s²`, r`5.9 × 10⁹ m/s²`],
        correctAnswer: 2,
        explanation: r`The proton is 1836 times heavier, so its acceleration is 1836 times smaller: (2.0 × 10¹⁶)/1836 ≈ 1.1 × 10¹³ m/s². Multiplying by 1836 gives 3.7 × 10¹⁹, dividing by 1000 gives 2.0 × 10¹³, and dividing by 1836 twice gives 5.9 × 10⁹.`,
      },
      {
        question: r`A uniform field of 1.0 × 10⁵ N/C gives a proton a certain acceleration. What field would give an electron the same acceleration? (The proton's mass is about 1836 times the electron's, and √1836 ≈ 43.)`,
        options: [r`1.8 × 10⁸ N/C`, r`1.0 × 10⁵ N/C`, r`2.3 × 10³ N/C`, r`5.4 × 10¹ N/C`],
        correctAnswer: 3,
        explanation: r`a = eE/m, so with the same charge size the field needed scales with the mass: the electron needs 1836 times less, (1.0 × 10⁵)/1836 ≈ 54 N/C. Multiplying by 1836 gives 1.8 × 10⁸, the same field ignores the mass difference, and dividing by 43 takes a square root that the formula does not contain.`,
      },
      {
        question: r`What field gives an electron an acceleration of 1.6 × 10¹⁴ m/s²? (e = 1.6 × 10⁻¹⁹ C, $m_e$ = 9.1 × 10⁻³¹ kg, $m_p$ = 1.67 × 10⁻²⁷ kg)`,
        options: [r`9.1 × 10² N/C`, r`1.7 × 10⁶ N/C`, r`1.1 × 10⁻³ N/C`, r`1.5 × 10⁻¹⁶ N/C`],
        correctAnswer: 0,
        explanation: r`E = $m_e$ a/e = (9.1 × 10⁻³¹)(1.6 × 10¹⁴)/(1.6 × 10⁻¹⁹) = 9.1 × 10² N/C. The proton's mass gives 1.7 × 10⁶, dividing the charge by $m_e$ a gives 1.1 × 10⁻³, and stopping at $m_e$ a without dividing by e gives 1.5 × 10⁻¹⁶.`,
      },
      {
        question: r`A proton is held in a uniform field of 3.34 × 10² N/C and then released. What is its acceleration? (e = 1.6 × 10⁻¹⁹ C, $m_p$ = 1.67 × 10⁻²⁷ kg, $m_e$ = 9.1 × 10⁻³¹ kg)`,
        options: [r`5.9 × 10¹³ m/s²`, r`3.1 × 10⁻¹¹ m/s²`, r`3.2 × 10¹⁰ m/s²`, r`1.7 × 10⁷ m/s²`],
        correctAnswer: 2,
        explanation: r`a = eE/$m_p$ = (1.6 × 10⁻¹⁹)(3.34 × 10²)/(1.67 × 10⁻²⁷) = (5.3 × 10⁻¹⁷)/(1.67 × 10⁻²⁷) = 3.2 × 10¹⁰ m/s². The electron's mass gives 5.9 × 10¹³, dividing the mass by the force gives 3.1 × 10⁻¹¹, and dividing the right answer by 1836 again gives 1.7 × 10⁷.`,
      },
      {
        question: r`An electron and a proton are released from rest in the same uniform field, and each travels the same distance. The electron takes 1.0 ns. How long does the proton take? (The proton's mass is about 1836 times the electron's, and √1836 ≈ 43.)`,
        options: [r`About 1800 ns`, r`About 43 ns`, r`About 0.023 ns`, r`Also 1.0 ns`],
        correctAnswer: 1,
        explanation: r`The proton's acceleration is 1836 times smaller, and t = √(2d/a) grows as the square root of 1/a, so its time is √1836 ≈ 43 times longer: about 43 ns. 1800 ns forgets the square root, 0.023 ns divides instead of multiplying, and the same time ignores the mass difference.`,
      },
    ],
  },
  [r`How long does a charge released from rest take to move a distance $d$ in a uniform field?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A proton is released from rest and accelerates at 5.0 × 10¹¹ m/s² toward a plate 1.0 cm away. How long does it take to reach the plate?`,
        options: [r`1.4 × 10⁻⁷ s`, r`2.0 × 10⁻⁶ s`, r`4.0 × 10⁻¹⁴ s`, r`2.0 × 10⁻⁷ s`],
        correctAnswer: 3,
        explanation: r`t = √(2d/a) = √(0.020 m/5.0 × 10¹¹ m/s²) = √(4.0 × 10⁻¹⁴ s²) = 2.0 × 10⁻⁷ s. Dropping the 2 gives 1.4 × 10⁻⁷, using 1.0 instead of 0.010 m gives 2.0 × 10⁻⁶, and forgetting the square root gives 4.0 × 10⁻¹⁴.`,
      },
      {
        question: r`A charge released from rest takes a time t to cross the gap between two plates. The gap is made 4 times as wide while the acceleration stays the same. How long does the crossing take now?`,
        options: [r`4 times as long`, r`2 times as long`, r`16 times as long`, r`Half as long`],
        correctAnswer: 1,
        explanation: r`t = √(2d/a), so the time grows as the square root of the distance: √4 = 2 times as long. 4 times as long forgets the square root, 16 times squares instead, and half as long inverts the relationship.`,
      },
      {
        question: r`The voltage across a pair of plates is made 9 times as large, with the gap unchanged, so the acceleration of a charge released from rest is 9 times as large. How does the time to cross the gap change?`,
        options: [r`1/9 as long`, r`3 times as long`, r`1/81 as long`, r`1/3 as long`],
        correctAnswer: 3,
        explanation: r`t = √(2d/a), so 9 times the acceleration gives 1/√9 = 1/3 of the time. 1/9 forgets the square root, 3 times as long gets the direction backward, and 1/81 squares the factor instead of taking its root.`,
      },
      {
        question: r`An electron released from rest accelerates at 1.0 × 10¹⁵ m/s² and reaches the far plate after 3.0 ns. How far apart are the plates?`,
        options: [r`4.5 × 10⁻³ m`, r`9.0 × 10⁻³ m`, r`1.5 × 10⁶ m`, r`4.5 × 10³ m`],
        correctAnswer: 0,
        explanation: r`Rearranging t = √(2d/a) gives d = ½at² = ½(1.0 × 10¹⁵)(9.0 × 10⁻¹⁸) = 4.5 × 10⁻³ m. Dropping the ½ gives 9.0 × 10⁻³, using ½at without squaring the time gives 1.5 × 10⁶, and reading ns as μs gives 4.5 × 10³.`,
      },
      {
        question: r`An electron released from rest crosses a 6.0 mm gap in 2.0 ns. Assuming the acceleration is constant, what is it?`,
        options: [r`1.5 × 10¹⁵ m/s²`, r`3.0 × 10¹⁵ m/s²`, r`6.0 × 10⁶ m/s²`, r`3.0 × 10¹⁸ m/s²`],
        correctAnswer: 1,
        explanation: r`Squaring t = √(2d/a) gives a = 2d/t² = (0.012 m)/(4.0 × 10⁻¹⁸ s²) = 3.0 × 10¹⁵ m/s². Dropping the 2 gives 1.5 × 10¹⁵, forgetting to square the time gives 6.0 × 10⁶, and using 6.0 instead of 0.0060 m gives 3.0 × 10¹⁸.`,
      },
      {
        question: r`In an ion source, an ion released from rest accelerates at 2.0 × 10¹³ m/s² across a 1.0 mm gap. How long does the crossing take?`,
        options: [r`7.1 × 10⁻⁹ s`, r`3.2 × 10⁻⁷ s`, r`1.0 × 10⁻⁸ s`, r`1.0 × 10⁻¹⁶ s`],
        correctAnswer: 2,
        explanation: r`t = √(2d/a) = √(2.0 × 10⁻³ m/2.0 × 10¹³ m/s²) = √(1.0 × 10⁻¹⁶ s²) = 1.0 × 10⁻⁸ s. Dropping the 2 gives 7.1 × 10⁻⁹, using 1.0 instead of 0.0010 m gives 3.2 × 10⁻⁷, and forgetting the square root gives 1.0 × 10⁻¹⁶.`,
      },
    ],
  },
  [r`How fast is a charge moving after accelerating from rest in a uniform field for a time $t$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A proton released from rest between two plates accelerates at 3.0 × 10¹¹ m/s². How fast is it moving 2.0 × 10⁻⁷ s later?`,
        options: [r`3.0 × 10⁴ m/s`, r`1.2 × 10⁻² m/s`, r`1.5 × 10¹⁸ m/s`, r`6.0 × 10⁴ m/s`],
        correctAnswer: 3,
        explanation: r`v = at = (3.0 × 10¹¹ m/s²)(2.0 × 10⁻⁷ s) = 6.0 × 10⁴ m/s. A stray ½ gives 3.0 × 10⁴, multiplying by t² gives 1.2 × 10⁻², and dividing a by t gives 1.5 × 10¹⁸.`,
      },
      {
        question: r`An electron released from rest accelerates at 4.0 × 10¹⁵ m/s². How long does it take to reach a speed of 2.0 × 10⁶ m/s?`,
        options: [r`5.0 × 10⁻¹⁰ s`, r`1.0 × 10⁻⁹ s`, r`2.0 × 10⁹ s`, r`8.0 × 10²¹ s`],
        correctAnswer: 0,
        explanation: r`From v = at, t = v/a = (2.0 × 10⁶)/(4.0 × 10¹⁵) = 5.0 × 10⁻¹⁰ s. Doubling, as if from the distance formula, gives 1.0 × 10⁻⁹, dividing a by v gives 2.0 × 10⁹, and multiplying them gives 8.0 × 10²¹.`,
      },
      {
        question: r`An electron starts from rest and accelerates at 1.0 × 10¹⁵ m/s² across a gap of 4.5 mm. How fast is it moving when it reaches the far side?`,
        options: [r`3.0 × 10⁶ m/s`, r`2.1 × 10⁶ m/s`, r`9.0 × 10¹² m/s`, r`9.5 × 10⁷ m/s`],
        correctAnswer: 0,
        explanation: r`Knowing the distance rather than the time, v = √(2ad) = √(2 × 1.0 × 10¹⁵ × 4.5 × 10⁻³) = √(9.0 × 10¹²) = 3.0 × 10⁶ m/s. Dropping the 2 gives 2.1 × 10⁶, forgetting the square root gives 9.0 × 10¹², and using 4.5 instead of 0.0045 m gives 9.5 × 10⁷.`,
      },
      {
        question: r`Between two widely spaced plates, an ion that started at rest is clocked at speed v once it is 1.0 cm from its starting point. What speed does it have once it is 9.0 cm from the start?`,
        options: [r`9 times v`, r`81 times v`, r`3 times v`, r`4.5 times v`],
        correctAnswer: 2,
        explanation: r`v = √(2ad), so the speed grows as the square root of the distance: 9 times the distance gives √9 = 3 times the speed. 9 times treats speed as proportional to distance, 81 times squares instead, and 4.5 times halves the factor.`,
      },
      {
        question: r`An ion released from rest in a uniform field is moving at 2.0 × 10⁵ m/s after 40 ns. Still in the field, what is its speed after 100 ns?`,
        options: [r`3.2 × 10⁵ m/s`, r`5.0 × 10⁵ m/s`, r`1.3 × 10⁶ m/s`, r`8.0 × 10⁴ m/s`],
        correctAnswer: 1,
        explanation: r`v = at grows in proportion to time, so 100/40 = 2.5 times the time gives 2.5 × 2.0 × 10⁵ = 5.0 × 10⁵ m/s. A square root of 2.5 gives 3.2 × 10⁵, squaring it gives 1.3 × 10⁶, and dividing by 2.5 gives 8.0 × 10⁴.`,
      },
      {
        question: r`A proton in a beam line reaches 1.2 × 10⁵ m/s just 3.0 μs after it is released from rest in a uniform field. What is its acceleration?`,
        options: [r`4.0 × 10⁷ m/s²`, r`3.6 × 10⁻¹ m/s²`, r`8.0 × 10¹⁰ m/s²`, r`4.0 × 10¹⁰ m/s²`],
        correctAnswer: 3,
        explanation: r`From v = at, a = v/t = (1.2 × 10⁵ m/s)/(3.0 × 10⁻⁶ s) = 4.0 × 10¹⁰ m/s². Reading μs as ms gives 4.0 × 10⁷, multiplying speed by time gives 0.36, and doubling, as if from d = ½at², gives 8.0 × 10¹⁰.`,
      },
    ],
  },
  [r`What is the field in an electrophoresis gel, and which way does it point?`]: {
    kind: 'calc',
    more: [
      {
        question: r`An agarose gel 12 cm long has 90 V across it from end to end. What is the field in the gel?`,
        options: [r`7.5 V/m`, r`11 V/m`, r`750 V/m`, r`1.3 × 10⁻³ V/m`],
        correctAnswer: 2,
        explanation: r`E = ΔV/L = 90 V/0.12 m = 750 V/m. Leaving the length as 12 instead of 0.12 m gives 7.5 V/m, multiplying voltage by length gives about 11, and dividing the length by the voltage gives 1.3 × 10⁻³.`,
      },
      {
        question: r`A protocol calls for a field of 500 V/m along a gel 20 cm long. What voltage should the power supply be set to?`,
        options: [r`1.0 × 10⁴ V`, r`2.5 × 10³ V`, r`1.0 × 10² V`, r`4.0 × 10⁻⁴ V`],
        correctAnswer: 2,
        explanation: r`ΔV = EL = (500 V/m)(0.20 m) = 1.0 × 10² V. Using 20 instead of 0.20 m gives 1.0 × 10⁴, dividing the field by the length gives 2.5 × 10³, and dividing the length by the field gives 4.0 × 10⁻⁴.`,
      },
      {
        question: r`A mini-gel runs at 60 V, and its field is 1000 V/m. How long is the gel?`,
        options: [r`6.0 cm`, r`60 cm`, r`0.60 cm`, r`1.7 × 10³ cm`],
        correctAnswer: 0,
        explanation: r`L = ΔV/E = 60 V/(1000 V/m) = 0.060 m, which is 6.0 cm. The 60 cm and 0.60 cm answers slip a power of ten in the meter-to-centimeter step, and 1.7 × 10³ cm divides the field by the voltage.`,
      },
      {
        question: r`A lab switches from a 10 cm gel run at 100 V to a 25 cm gel run at 150 V. How does the field in the new gel compare with the old?`,
        options: [r`1.5 times the old field`, r`0.6 times the old field`, r`0.4 times the old field`, r`3.75 times the old field`],
        correctAnswer: 1,
        explanation: r`The old field is 100 V/0.10 m = 1000 V/m and the new one is 150 V/0.25 m = 600 V/m, so 0.6 times as strong. 1.5 times counts only the voltage, 0.4 times counts only the length, and 3.75 times multiplies by the length ratio instead of dividing.`,
      },
      {
        question: r`In capillary electrophoresis a fused-silica capillary 50 cm long has 25 kV across it. What is the field along the capillary?`,
        options: [r`5.0 × 10¹ V/m`, r`5.0 × 10² V/m`, r`1.3 × 10⁴ V/m`, r`5.0 × 10⁴ V/m`],
        correctAnswer: 3,
        explanation: r`E = ΔV/L = (2.5 × 10⁴ V)/(0.50 m) = 5.0 × 10⁴ V/m. Using 25 V instead of 25 kV gives 50, using 50 instead of 0.50 m gives 500, and multiplying the voltage by the length gives about 1.3 × 10⁴.`,
      },
      {
        question: r`A gel 20 cm long has 100 V across it. What is the field at a point halfway along the gel, 10 cm from the wells?`,
        options: [r`500 V/m`, r`1000 V/m`, r`250 V/m`, r`5.0 V/m`],
        correctAnswer: 0,
        explanation: r`The field is uniform along the gel, so it is E = ΔV/L = 100 V/0.20 m = 500 V/m everywhere, including halfway. 1000 V/m divides the full voltage by the 10 cm to the midpoint, 250 V/m halves the field as if it fell off along the gel, and 5.0 V/m leaves the length in centimeters.`,
      },
    ],
  },
  [r`In a gel, one DNA fragment is twice as long as another. How do the electric forces on them compare, and which travels farther?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A 300-base-pair and a 1200-base-pair DNA fragment run in the same gel. How does the electric force per unit charge compare on the two fragments?`,
        options: [r`4 times as large on the 1200-bp fragment`, r`4 times as large on the 300-bp fragment`, r`The same on both of the two fragments`, r`2 times as large on the 1200-bp fragment`],
        correctAnswer: 2,
        explanation: r`Force per unit charge is just the field, which is the same everywhere in the gel, so it is equal for both fragments. The longer fragment does feel 4 times the total force, because it carries 4 times the charge, but per coulomb the push is the same; the other answers confuse total force with force per charge.`,
      },
      {
        question: r`After a gel run, band X sits nearer the wells than band Y. Which fragment is longer, and which felt the larger electric force during the run?`,
        options: [r`Y is longer and felt the larger force`, r`X is longer but felt the smaller force`, r`Y is longer but felt the smaller force`, r`X is longer and felt the larger force`],
        correctAnswer: 3,
        explanation: r`Shorter fragments travel farther, so X, the band that moved less, is the longer one, and a longer fragment carries more charge and so feels the larger force. The gel's mesh holds it back more than the extra force pulls it forward, which is why the larger force does not mean the larger distance.`,
      },
    ],
  },
}
