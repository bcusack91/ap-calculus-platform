import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part 2 of the mcat-es3 video deck
 * (`mcat-es3`), keyed by the card's exact front text (the card's first
 * question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`What symbol stands for electric potential, and what is its SI unit?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A student writes four statements about the electric potential V at a spot beside a charged dome. Which statement is wrong?`,
        options: [
          r`It is measured in volts, where 1 V = 1 J/C`,
          r`It is a potential energy per unit of charge`,
          r`It is measured in joules, like any energy`,
          r`It has a value even with no charge placed there`,
        ],
        correctAnswer: 2,
        explanation: r`V is potential energy per unit charge, so its unit is the volt, 1 V = 1 J/C, not the joule. Joules belong to the potential energy U of a charge placed at the spot. The other three statements are true: V is energy per charge, its unit is J/C, and the source charges give the spot a potential whether or not a test charge sits there.`,
      },
      {
        question: r`A lab report on a charged metal dome lists four readings taken at one spot near it. Which reading is the electric potential at that spot?`,
        options: [
          r`250 J/C, a reading at the spot near the dome`,
          r`250 J, stored by a bead resting at that spot`,
          r`250 N/C, a reading at the spot near the dome`,
          r`250 C, the total charge held on the dome`,
        ],
        correctAnswer: 0,
        explanation: r`Electric potential is energy per charge, measured in volts, and 1 V = 1 J/C, so 250 J/C is a potential of 250 V. A reading in joules is the potential energy of a particular bead. N/C is the unit of electric field, and coulombs measure charge.`,
      },
    ],
  },
  [r`What is an electron-volt, and how many joules is it?`]: {
    kind: 'concept',
    more: [
      {
        question: r`An electron moves from a spot at 0 V to a spot at +1 V. How does its electric potential energy change? (e = 1.6 × 10⁻¹⁹ C)`,
        options: [
          r`It rises by 1 eV, which is 1.6 × 10⁻¹⁹ J`,
          r`It drops by 1 eV, which is 6.25 × 10¹⁸ J`,
          r`It drops by 1.6 × 10⁻¹⁹ eV, which is 1 J`,
          r`It drops by 1 eV, which is 1.6 × 10⁻¹⁹ J`,
        ],
        correctAnswer: 3,
        explanation: r`ΔU = qΔV = (−e)(+1 V) = −1 eV, and one electron-volt is 1.6 × 10⁻¹⁹ J, so the energy drops by 1.6 × 10⁻¹⁹ J. A rise ignores the electron's negative charge. 6.25 × 10¹⁸ J inverts the conversion, and 1.6 × 10⁻¹⁹ eV puts the factor on the wrong unit.`,
      },
      {
        question: r`An ion gains 1 eV of energy crossing a membrane, and a falling marble gains 1 J. How do the two amounts of energy compare? (1 eV = 1.6 × 10⁻¹⁹ J)`,
        options: [
          r`The electron-volt is about 6 × 10¹⁸ times larger`,
          r`The joule is about 6 × 10¹⁸ times larger`,
          r`The joule is about 1.6 × 10⁻¹⁹ times as large`,
          r`They are equal, since both measure energy`,
        ],
        correctAnswer: 1,
        explanation: r`One eV is only 1.6 × 10⁻¹⁹ J, so a joule is 1/(1.6 × 10⁻¹⁹) ≈ 6 × 10¹⁸ eV: the joule is the far larger unit. Calling the electron-volt larger flips the comparison, and "1.6 × 10⁻¹⁹ times as large" would make the joule the tiny one. Both are energy units, but of very different sizes.`,
      },
    ],
  },
  [r`Define electric potential.`]: {
    kind: 'concept',
    more: [
      {
        question: r`One test charge finds U = +4.0 nJ at a spot near a charged plate, and its charge is +1.0 nC. A second test charge placed at the same spot has U = −8.0 nJ. What is the second charge?`,
        options: [r`−2.0 nC`, r`+2.0 nC`, r`−0.50 nC`, r`−32 nC`],
        correctAnswer: 0,
        explanation: r`The spot's potential is V = U/q = 4.0 nJ ÷ 1.0 nC = 4.0 V, and it does not change with the test charge. The second charge is q = U/V = −8.0 nJ ÷ 4.0 V = −2.0 nC. +2.0 nC drops the sign, −0.50 nC divides V by U, and −32 nC multiplies U by V.`,
      },
      {
        question: r`At a spot near a charged plate, a +2.0 nC probe charge has U = +10 nJ. The probe is then swapped for a +6.0 nC charge. What are the potential at the spot and the new charge's potential energy?`,
        options: [
          r`V = 15 V and U = 30 nJ`,
          r`V = 1.7 V and U = 10 nJ`,
          r`V = 5.0 V and U = 30 nJ`,
          r`V = 5.0 V and U = 10 nJ`,
        ],
        correctAnswer: 2,
        explanation: r`V = U/q = 10 nJ ÷ 2.0 nC = 5.0 V, a property of the spot that stays 5.0 V when the probe is swapped. The new charge has U = qV = (6.0 nC)(5.0 V) = 30 nJ. Tripling V treats it as depending on the probe, keeping U at 10 nJ treats the energy as fixed by the spot, and 1.7 V divides the old energy by the new charge.`,
      },
    ],
  },
  [r`How do you find a charge's potential energy from the potential where it sits?`]: {
    kind: 'calc',
    more: [
      {
        question: r`An electron in a vacuum tube sits at a spot where the potential is −300 V. What is its electric potential energy there, in joules? (e = 1.6 × 10⁻¹⁹ C)`,
        options: [r`−4.8 × 10⁻¹⁷ J`, r`+4.8 × 10⁻¹⁷ J`, r`+4.8 × 10⁻¹⁹ J`, r`+3.0 × 10² J`],
        correctAnswer: 1,
        explanation: r`U = qV = (−1.6 × 10⁻¹⁹)(−300) = +4.8 × 10⁻¹⁷ J: two negatives give a positive energy. −4.8 × 10⁻¹⁷ J drops the electron's minus sign. +4.8 × 10⁻¹⁹ J slips two powers of ten, and +3.0 × 10² J treats the electron's charge as 1 C.`,
      },
      {
        question: r`A dust mote carrying +4.0 nC drifts into a spot where its electric potential energy is −2.0 × 10⁻⁶ J. What is the potential at that spot?`,
        options: [r`+5.0 × 10² V`, r`−2.0 × 10⁻³ V`, r`−8.0 × 10⁻¹⁵ V`, r`−5.0 × 10² V`],
        correctAnswer: 3,
        explanation: r`Rearranging U = qV gives V = U/q = (−2.0 × 10⁻⁶)/(4.0 × 10⁻⁹) = −5.0 × 10² V, that is −500 V. +5.0 × 10² V drops the sign of the energy. −2.0 × 10⁻³ V divides the charge by the energy, and −8.0 × 10⁻¹⁵ V multiplies them.`,
      },
      {
        question: r`An ink droplet in a printer sits where the potential is +2000 V and has an electric potential energy of −6.0 × 10⁻⁴ J. What is the droplet's charge?`,
        options: [r`−0.30 μC`, r`+0.30 μC`, r`−3.0 μC`, r`−0.030 μC`],
        correctAnswer: 0,
        explanation: r`q = U/V = (−6.0 × 10⁻⁴ J)/(2000 V) = −3.0 × 10⁻⁷ C = −0.30 μC, negative because a negative energy at a positive potential needs a negative charge. +0.30 μC drops the sign. −3.0 μC and −0.030 μC each slip a power of ten when converting 3.0 × 10⁻⁷ C to microcoulombs.`,
      },
      {
        question: r`A sulfate ion, SO₄²⁻, with charge −2e, sits at a point where the potential is +75 V. What is its electric potential energy in electron-volts?`,
        options: [r`+150 eV`, r`−75 eV`, r`−150 eV`, r`−37.5 eV`],
        correctAnswer: 2,
        explanation: r`With q in units of e, U = qV = (−2)(+75 V) = −150 eV. +150 eV drops the ion's negative sign. −75 eV counts only one unit of charge, and −37.5 eV divides by the charge instead of multiplying.`,
      },
      {
        question: r`A charged bead has an electric potential energy of +12 μJ at a spot. A second bead, with three times the charge and the opposite sign, is placed at the same spot. What is its potential energy?`,
        options: [r`+36 μJ`, r`−4.0 μJ`, r`−12 μJ`, r`−36 μJ`],
        correctAnswer: 3,
        explanation: r`The spot's potential V is the same for both beads, so U = qV scales with the charge: −3 times the charge gives −3 × 12 μJ = −36 μJ. +36 μJ ignores the change of sign, −4.0 μJ divides by 3 instead of multiplying, and −12 μJ flips the sign but forgets the factor of 3.`,
      },
      {
        question: r`A K⁺ ion (charge +e) sits in the cytoplasm of a cell, where the potential is −90 mV relative to the outside. What is its electric potential energy relative to the outside, in joules? (e = 1.6 × 10⁻¹⁹ C)`,
        options: [r`+1.44 × 10⁻²⁰ J`, r`−1.44 × 10⁻²⁰ J`, r`−1.44 × 10⁻¹⁷ J`, r`−1.44 × 10⁻²³ J`],
        correctAnswer: 1,
        explanation: r`Convert first: −90 mV = −0.090 V. Then U = qV = (1.6 × 10⁻¹⁹)(−0.090) = −1.44 × 10⁻²⁰ J. −1.44 × 10⁻¹⁷ J uses 90 instead of 0.090, and −1.44 × 10⁻²³ J treats millivolts as microvolts. The positive answer drops the sign of the potential.`,
      },
    ],
  },
  [r`A proton and an electron are placed at the same point. How do the potential there and their potential energies compare?`]: {
    kind: 'concept',
    more: [
      {
        question: r`At a spot inside a particle detector, an electron is found to have an electric potential energy of −45 eV. The electron is removed and a proton is placed at the same spot. What are the potential there and the proton's potential energy?`,
        options: [
          r`V = −45 V, and the proton has U = −45 eV`,
          r`V = +45 V, and the proton has U = −45 eV`,
          r`V = +45 V, and the proton has U = +45 eV`,
          r`V = −45 V, and the proton has U = +45 eV`,
        ],
        correctAnswer: 2,
        explanation: r`From U = qV, the spot's potential is (−45 eV)/(−e) = +45 V, and it stays +45 V when the particle changes. The proton's energy is (+e)(+45 V) = +45 eV, opposite to the electron's. Taking V = −45 V forgets to divide by the electron's negative charge, and giving the proton −45 eV copies the electron's energy instead of flipping its sign.`,
      },
      {
        question: r`At one spot between two charged plates, a proton's electric potential energy is 50 eV greater than an electron's at the same spot. What is the potential at that spot?`,
        options: [r`+25 V`, r`+50 V`, r`−25 V`, r`+100 V`],
        correctAnswer: 0,
        explanation: r`Both particles share one potential V, so U = (+e)V for the proton and (−e)V for the electron. Their difference is 2eV = 50 eV, giving V = +25 V. +50 V forgets that the two energies sit on opposite sides of zero, +100 V doubles instead of halving, and −25 V would make the electron's energy the higher one.`,
      },
    ],
  },
  [r`Write the electric potential of a point charge.`]: {
    kind: 'calc',
    more: [
      {
        question: r`A small charged sphere produces a potential of +450 V at a distance of 0.40 m, with zero at infinity. What is the sphere's charge? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`+20 nC`, r`−20 nC`, r`+8.0 nC`, r`+2.0 nC`],
        correctAnswer: 0,
        explanation: r`Rearranging V = kq/r gives q = Vr/k = (450)(0.40)/(9.0 × 10⁹) = 180/(9.0 × 10⁹) = 2.0 × 10⁻⁸ C = +20 nC. A positive potential needs a positive charge, so −20 nC is wrong. +8.0 nC multiplies by r² as if V fell like the field, and +2.0 nC slips a power of ten.`,
      },
      {
        question: r`A charged bead holds +3.0 nC. How far from the bead is the potential +90 V, with zero at infinity? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`3.3 m`, r`0.55 m`, r`0.30 m`, r`30 m`],
        correctAnswer: 2,
        explanation: r`Rearranging V = kq/r gives r = kq/V = (9.0 × 10⁹)(3.0 × 10⁻⁹)/90 = 27/90 = 0.30 m. 3.3 m inverts the ratio, 0.55 m takes a square root as if V fell off like 1/r², and 30 m slips two powers of ten.`,
      },
      {
        question: r`The charged dome of a Van de Graaff generator acts like a point charge of +2.0 μC at its center. What is the potential 30 cm from the center, with zero at infinity? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`6.0 × 10² V`, r`2.0 × 10⁵ V`, r`6.0 × 10⁷ V`, r`6.0 × 10⁴ V`],
        correctAnswer: 3,
        explanation: r`Convert first: 30 cm = 0.30 m and 2.0 μC = 2.0 × 10⁻⁶ C. Then V = (9.0 × 10⁹)(2.0 × 10⁻⁶)/0.30 = 1.8 × 10⁴/0.30 = 6.0 × 10⁴ V. 6.0 × 10² V uses 30 instead of 0.30 m, 2.0 × 10⁵ V divides by r², and 6.0 × 10⁷ V reads μC as millicoulombs.`,
      },
      {
        question: r`At a distance r from a small negatively charged bead the potential is −80 V, with zero at infinity. What is the potential at a distance r/4 from the bead?`,
        options: [r`−20 V`, r`−320 V`, r`−1280 V`, r`+320 V`],
        correctAnswer: 1,
        explanation: r`V = kq/r is inversely proportional to r, so a quarter of the distance gives four times the potential: 4 × (−80 V) = −320 V. −20 V divides by 4 as if V grew with distance. −1280 V multiplies by 16 as if V went as 1/r², and +320 V loses the bead's negative sign.`,
      },
      {
        question: r`A sensor 0.10 m from a charged bead reads +200 V, with zero at infinity. The bead's charge is then tripled and the sensor is moved to 0.20 m from it. What does the sensor read now?`,
        options: [r`150 V`, r`1200 V`, r`300 V`, r`133 V`],
        correctAnswer: 2,
        explanation: r`V = kq/r, so tripling q multiplies V by 3 and doubling r divides it by 2: 200 × 3/2 = 300 V. 150 V divides by 4 as if V went as 1/r². 1200 V multiplies by the distance instead of dividing, and 133 V turns the factor 3/2 upside down.`,
      },
      {
        question: r`A lone proton carries charge +1.6 × 10⁻¹⁹ C. What is the potential it creates 1.0 nm (1.0 × 10⁻⁹ m) away, with zero at infinity? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`+1.44 V`, r`−1.44 V`, r`+1.44 × 10⁹ V`, r`+1.44 × 10⁻⁹ V`],
        correctAnswer: 0,
        explanation: r`V = kq/r = (9.0 × 10⁹)(1.6 × 10⁻¹⁹)/(1.0 × 10⁻⁹) = (1.44 × 10⁻⁹)/(1.0 × 10⁻⁹) = +1.44 V. The negative value treats the proton as an electron. +1.44 × 10⁹ V divides by r², and +1.44 × 10⁻⁹ V forgets to divide by r at all.`,
      },
    ],
  },
  [r`How does the potential of a point charge fall off with distance, compared with its field?`]: {
    kind: 'calc',
    more: [
      {
        question: r`At 0.10 m from a charged pith ball the potential is 900 V and the field strength is 9000 N/C, with zero potential at infinity. What are the potential and field strength at 0.30 m?`,
        options: [
          r`100 V and 1000 N/C`,
          r`300 V and 1000 N/C`,
          r`300 V and 3000 N/C`,
          r`100 V and 3000 N/C`,
        ],
        correctAnswer: 1,
        explanation: r`Three times the distance divides V by 3, since V ∝ 1/r, and E by 9, since E ∝ 1/r²: 900/3 = 300 V and 9000/9 = 1000 N/C. 100 V divides the potential by 9 as if it fell like the field. 3000 N/C divides the field by only 3, as if it fell like the potential.`,
      },
      {
        question: r`A probe 1.0 m from a small charged sphere reads a potential of 36 V and a field strength of 36 N/C, with zero potential at infinity. The probe is moved in to 0.50 m. What does it read now?`,
        options: [
          r`144 V and 144 N/C`,
          r`72 V and 72 N/C`,
          r`18 V and 9 N/C`,
          r`72 V and 144 N/C`,
        ],
        correctAnswer: 3,
        explanation: r`Halving the distance doubles V (V ∝ 1/r) and quadruples E (E ∝ 1/r²): 2 × 36 = 72 V and 4 × 36 = 144 N/C. Quadrupling the potential treats it like the field, doubling the field treats it like the potential, and 18 V with 9 N/C moves the values the wrong way, as if the probe moved out.`,
      },
      {
        question: r`A sensor is carried from 2.0 cm to 10 cm away from a small charged bead. By what factors do the potential and the field strength at the sensor fall?`,
        options: [
          r`V falls 5-fold and E falls 25-fold`,
          r`V falls 25-fold and E falls 5-fold`,
          r`V and E both fall 5-fold`,
          r`V and E both fall 25-fold`,
        ],
        correctAnswer: 0,
        explanation: r`The distance grows by a factor of 10/2.0 = 5. V ∝ 1/r falls by 5, while E ∝ 1/r² falls by 5² = 25. Swapping the factors mixes up which quantity goes as 1/r², and giving both the same factor forgets that the field falls faster than the potential.`,
      },
      {
        question: r`A probe moves straight away from an isolated point charge until the field strength it reads is 1/16 of its starting value. What has happened to the potential it reads (zero at infinity)?`,
        options: [
          r`V is 1/16 of its start`,
          r`V is 1/2 of its start`,
          r`V is 1/4 of its start`,
          r`V is 1/8 of its start`,
        ],
        correctAnswer: 2,
        explanation: r`E ∝ 1/r², so a field 1/16 as large means the distance grew by √16 = 4. V ∝ 1/r, so the potential is 1/4 of its start. 1/16 treats V like E. 1/2 and 1/8 come from halving the factor or taking the wrong root.`,
      },
      {
        question: r`Near an isolated charged bead, a sensor reads a potential of 600 V and a field strength of 2000 N/C, with zero potential at infinity. Since V = kq/r and E = kq/r², how far is the sensor from the bead?`,
        options: [r`3.3 m`, r`0.55 m`, r`0.090 m`, r`0.30 m`],
        correctAnswer: 3,
        explanation: r`Dividing V = kq/r by E = kq/r² gives V/E = r, so r = 600/2000 = 0.30 m. 3.3 m inverts the ratio to E/V. 0.55 m takes a square root that does not belong, and 0.090 m squares the answer.`,
      },
      {
        question: r`At 5.0 mm from a charged dust grain, the potential is 40 V and the field strength is 8000 V/m, with zero potential at infinity. What are the potential and field strength 2.0 cm from the grain?`,
        options: [
          r`10 V and 2000 V/m`,
          r`10 V and 500 V/m`,
          r`2.5 V and 500 V/m`,
          r`100 V and 50,000 V/m`,
        ],
        correctAnswer: 1,
        explanation: r`2.0 cm = 20 mm, four times 5.0 mm, so V falls by 4 to 10 V and E falls by 4² = 16 to 500 V/m. 2000 V/m divides the field by only 4, and 2.5 V divides the potential by 16. 100 V with 50,000 V/m reads 2.0 cm as 2.0 mm, which would move the grain closer.`,
      },
    ],
  },
  [r`How do you find the electric potential at a point due to several charges?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A sensor sits 0.20 m from a bead holding +4.0 nC and 0.30 m from a bead holding −1.0 nC. With zero at infinity, what total potential does it read? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`+210 V`, r`+75 V`, r`+150 V`, r`−150 V`],
        correctAnswer: 2,
        explanation: r`Add the signed terms: (9.0 × 10⁹)(4.0 × 10⁻⁹)/0.20 = +180 V and (9.0 × 10⁹)(−1.0 × 10⁻⁹)/0.30 = −30 V, so V = +150 V. +210 V drops the minus sign, +75 V swaps the two distances, and −150 V puts the minus sign on the wrong bead.`,
      },
      {
        question: r`A +6.0 nC bead is 0.30 m from point P. What charge, fixed 0.10 m from P, would make the total potential at P zero (zero at infinity)? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`−2.0 nC`, r`+2.0 nC`, r`−6.0 nC`, r`−18 nC`],
        correctAnswer: 0,
        explanation: r`The +6.0 nC bead gives (9.0 × 10⁹)(6.0 × 10⁻⁹)/0.30 = +180 V, so the new charge must give −180 V from 0.10 m: q = (−180)(0.10)/(9.0 × 10⁹) = −2.0 nC. +2.0 nC would add to the potential instead of cancelling it. −6.0 nC ignores that the new charge is three times closer, and −18 nC multiplies by the distance ratio instead of dividing.`,
      },
      {
        question: r`A point is 20 cm from a +2.0 μC charge and 30 cm from a −1.0 μC charge. With zero at infinity, what is the potential at the point? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`1.2 × 10⁵ V`, r`6.0 × 10⁴ V`, r`6.0 × 10² V`, r`−6.0 × 10⁴ V`],
        correctAnswer: 1,
        explanation: r`In SI units: (9.0 × 10⁹)(2.0 × 10⁻⁶)/0.20 = 9.0 × 10⁴ V and (9.0 × 10⁹)(−1.0 × 10⁻⁶)/0.30 = −3.0 × 10⁴ V, so V = 6.0 × 10⁴ V. 1.2 × 10⁵ V drops the minus sign. 6.0 × 10² V uses the distances in centimeters, and −6.0 × 10⁴ V gives each charge the opposite sign.`,
      },
      {
        question: r`Two fixed charges together give +100 V at point P (zero at infinity), and the first charge alone gives +250 V there. The second charge is then doubled, with nothing moved. What is the potential at P now?`,
        options: [r`+200 V`, r`+350 V`, r`−300 V`, r`−50 V`],
        correctAnswer: 3,
        explanation: r`The second charge alone gives 100 − 250 = −150 V. Doubling it gives −300 V, so the total is 250 − 300 = −50 V. +200 V doubles the whole total, +350 V doubles the first charge instead, and −300 V forgets to add the first charge's +250 V.`,
      },
      {
        question: r`A +8.0 nC bead sits at x = 0 and a −2.0 nC bead at x = 0.40 m on an insulating rod. With zero at infinity, what is the potential at x = 0.20 m, midway between them? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`+450 V`, r`+270 V`, r`+1350 V`, r`−270 V`],
        correctAnswer: 1,
        explanation: r`Both beads are 0.20 m away: (9.0 × 10⁹)(8.0 × 10⁻⁹)/0.20 = +360 V and (9.0 × 10⁹)(−2.0 × 10⁻⁹)/0.20 = −90 V, so V = +270 V. +450 V drops the minus sign, +1350 V divides by r² as for a field, and −270 V flips the sign of the total.`,
      },
      {
        question: r`A sensor sits 0.50 m from each of three beads holding +3.0 nC, −1.0 nC and −5.0 nC. With zero at infinity, what potential does it read? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`+162 V`, r`−108 V`, r`−54 V`, r`−18 V`],
        correctAnswer: 2,
        explanation: r`All three share r = 0.50 m, so V = (9.0 × 10⁹)(3.0 − 1.0 − 5.0)(10⁻⁹)/0.50 = −27/0.50 = −54 V. +162 V drops every minus sign, −108 V divides by r² as for a field, and −18 V averages the three charges instead of adding them.`,
      },
    ],
  },
  [r`Midway between two equal positive charges, what are the electric field and the potential?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Two identical +q charges are fixed a short distance apart, with zero potential at infinity. A small positive test charge is placed exactly at the midpoint between them. Which statement is correct?`,
        options: [
          r`It feels no net force, so bringing it in from far away took no work`,
          r`It feels a net force, and bringing it in from far away took no work`,
          r`It feels a net force, and bringing it in from far away took positive work`,
          r`It feels no net force, yet bringing it in from far away took positive work`,
        ],
        correctAnswer: 3,
        explanation: r`At the midpoint the two fields are equal and opposite, so E = 0 and the test charge feels no net force. The potentials add to 2kq/r, which is positive, so bringing a positive charge in from far away took positive work, W = qV. Concluding no work from no force confuses E = 0 with V = 0, and any option with a net force ignores that the two equal fields cancel.`,
      },
      {
        question: r`At one point a probe reads a field strength of zero and a potential of +180 V, with zero potential at infinity. Which arrangement of charges could produce exactly these readings?`,
        options: [
          r`Two equal positive charges, with the point midway between them`,
          r`Two equal negative charges, with the point midway between them`,
          r`Equal and opposite charges, with the point midway between them`,
          r`A single positive charge, with the point just beside it`,
        ],
        correctAnswer: 0,
        explanation: r`Midway between two equal positive charges the fields cancel, giving E = 0, while the positive potentials add to a positive total. Two equal negative charges also give E = 0 but a negative potential. Equal and opposite charges give V = 0 with a nonzero field, and a single charge always has a nonzero field beside it.`,
      },
    ],
  },
  [r`Midway between charges $+q$ and $-q$, what are the electric field and the potential?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Charges +q and −q are fixed a distance 2r apart. The −q charge is then replaced by a +q charge in the same place. What happens to the field and the potential at the midpoint (zero potential at infinity)?`,
        options: [
          r`E doubles and V stays zero`,
          r`E drops to zero and V becomes 2kq/r`,
          r`E stays the same and V becomes 2kq/r`,
          r`E drops to zero and V stays zero`,
        ],
        correctAnswer: 1,
        explanation: r`For +q and −q the midpoint has V = kq/r − kq/r = 0 and two fields that add toward −q. With two +q charges the fields at the midpoint are equal and opposite, so E drops to zero, while the potentials now add to 2kq/r. Keeping V at zero or keeping E unchanged misses that the swap affects both, and doubling E has the effect backward.`,
      },
      {
        question: r`An electron is released from rest exactly midway between a fixed +q charge and a fixed −q charge, where the potential is zero (zero at infinity). What does it do?`,
        options: [
          r`It stays put, since V = 0 at the midpoint`,
          r`It moves toward −q, since the field points that way`,
          r`It stays put, since the two fields cancel there`,
          r`It moves toward +q, since the field there is not zero`,
        ],
        correctAnswer: 3,
        explanation: r`At the midpoint V = 0, but both fields point from +q toward −q, so they add and the field is not zero. An electron feels a force opposite to the field, so it accelerates toward +q. Staying put confuses V = 0 with E = 0 or assumes the fields cancel, and moving toward −q forgets that a negative charge is pushed against the field.`,
      },
    ],
  },
  [r`Why does an electron move toward HIGHER potential when it is released?`]: {
    kind: 'concept',
    more: [
      {
        question: r`An electron released from rest in a vacuum tube moves from a point at +40 V to a point at +100 V. How do its electric potential energy and kinetic energy change on the trip?`,
        options: [
          r`U falls by 60 eV and K rises by 60 eV`,
          r`U rises by 60 eV and K falls by 60 eV`,
          r`U rises by 60 eV and K rises by 60 eV`,
          r`U falls by 60 eV and K falls by 60 eV`,
        ],
        correctAnswer: 0,
        explanation: r`ΔU = qΔV = (−e)(+60 V) = −60 eV, so the electron's potential energy falls as it moves to higher potential, and that 60 eV becomes kinetic energy. A rise in U forgets the electron's negative charge. Energy is conserved, so U and K cannot both rise or both fall.`,
      },
      {
        question: r`A tiny charged oil droplet, released from rest, drifts on its own from a point at −30 V to a point at +20 V. What is the sign of its charge?`,
        options: [
          r`Positive, since charges drift toward higher V`,
          r`Positive, since its U = qV rose as V rose`,
          r`Negative, since its U = qV fell as V rose`,
          r`Unknown without the field strength there`,
        ],
        correctAnswer: 2,
        explanation: r`A released charge always moves toward lower potential energy. U = qV falls while V rises only if q is negative, so the droplet is negative. Positive charges drift toward lower V, and U never rises on its own for a charge released from rest. The direction of drift alone settles the sign, so the field strength is not needed.`,
      },
    ],
  },
  [r`What happens to the potential difference between two points when the zero of potential is moved?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Measured from a building's ground, point A is at +50 V and point B at +20 V. An engineer then re-references the circuit so that B is 0 V. How much potential energy does a proton lose moving from A to B, using the new reference?`,
        options: [
          r`0 eV, since B now sits at 0 V`,
          r`50 eV, since A started at +50 V`,
          r`20 eV, since B started at +20 V`,
          r`30 eV, as with the old reference`,
        ],
        correctAnswer: 3,
        explanation: r`Moving the zero shifts A and B by the same 20 V, to +30 V and 0 V, so ΔV is still 30 V and the proton still loses ΔU = eΔV = 30 eV. The energy change depends only on the difference in potential. 0 eV reads the end point's potential as the change, while 50 eV and 20 eV each use one old potential instead of the difference.`,
      },
      {
        question: r`A physicist changes which point is taken as V = 0 in a problem with fixed charges. Which of these quantities changes as a result?`,
        options: [
          r`The potential difference between two points`,
          r`The potential assigned to a single point`,
          r`The work the field does between two points`,
          r`The electric field strength at a point`,
        ],
        correctAnswer: 1,
        explanation: r`Moving the zero adds the same constant to every potential, so the value assigned to any one point changes. Differences in potential stay the same, so the work the field does between two points, W = −qΔV, is unchanged too. The field depends on how V changes from place to place, so it does not change either.`,
      },
    ],
  },
  [r`Finding the potential at a point P due to several charges, what distance goes into $V = kq/r$ for each charge?`]: {
    kind: 'calc',
    more: [
      {
        question: r`On a tabletop, a +1.0 nC bead is glued at a corner and a −4.0 nC bead lies 0.60 m from it along one edge. A sensor lies 0.80 m from the corner along the perpendicular edge. What does the −4.0 nC bead alone contribute to the sensor's reading? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`−60 V`, r`−45 V`, r`−36 V`, r`+36 V`],
        correctAnswer: 2,
        explanation: r`The −4.0 nC bead is √(0.60² + 0.80²) = 1.0 m from the sensor, so V = (9.0 × 10⁹)(−4.0 × 10⁻⁹)/1.0 = −36 V. −60 V uses the 0.60 m separation of the beads, and −45 V uses the sensor's 0.80 m distance from the other bead. +36 V drops the minus sign.`,
      },
      {
        question: r`Two beads rest on a tiled floor: +2.0 nC at one tile corner and +4.0 nC 0.80 m east of it. A probe hangs 0.60 m north of the +2.0 nC bead. With zero at infinity, what total potential does the probe read? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`66 V`, r`75 V`, r`90 V`, r`86 V`],
        correctAnswer: 0,
        explanation: r`The +2.0 nC bead is 0.60 m from the probe and gives 18/0.60 = 30 V. The +4.0 nC bead is √(0.80² + 0.60²) = 1.0 m away and gives 36/1.0 = 36 V, so V = 66 V. 75 V uses the 0.80 m separation for the second bead, 90 V uses 0.60 m for both, and 86 V divides the first term by r².`,
      },
      {
        question: r`A +9.0 nC charge sits at one corner of a rectangular glass plate 0.30 m by 0.40 m, and a second charge sits at the neighboring corner 0.30 m away. A sensor is at the corner diagonally opposite the +9.0 nC charge. What potential does the +9.0 nC charge alone create at the sensor? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`270 V`, r`324 V`, r`202.5 V`, r`162 V`],
        correctAnswer: 3,
        explanation: r`The diagonal is √(0.30² + 0.40²) = 0.50 m, so V = (9.0 × 10⁹)(9.0 × 10⁻⁹)/0.50 = 81/0.50 = 162 V. 270 V uses the 0.30 m separation of the two charges, 202.5 V uses the 0.40 m side, and 324 V divides by r² = 0.25 m².`,
      },
      {
        question: r`One charge sits at the origin and a second sits on the x-axis at x = 0.50 m. Point P is on the y-axis at y = 1.2 m. The charge at x = 0.50 m alone creates +90 V at P (zero at infinity). What is that charge? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`+5.0 nC`, r`+13 nC`, r`+12 nC`, r`+17 nC`],
        correctAnswer: 1,
        explanation: r`The charge is √(0.50² + 1.2²) = 1.3 m from P, so q = Vr/k = (90)(1.3)/(9.0 × 10⁹) = 1.3 × 10⁻⁸ C = +13 nC. +5.0 nC uses the 0.50 m separation of the charges, +12 nC uses P's 1.2 m distance from the origin, and +17 nC multiplies by r² as for a field.`,
      },
      {
        question: r`A +4.0 nC charge sits on the x-axis at x = 0.80 m, and another charge sits at the origin. At what height y on the y-axis does the +4.0 nC charge alone create a potential of +36 V (zero at infinity)? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`y = 0.60 m`, r`y = 1.0 m`, r`y = 0.20 m`, r`y = 1.8 m`],
        correctAnswer: 0,
        explanation: r`The distance from the charge must be r = kq/V = 36/36 = 1.0 m, and that distance is the hypotenuse: y = √(1.0² − 0.80²) = 0.60 m. y = 1.0 m treats the height as the charge's own distance. 0.20 m and 1.8 m subtract or add the two lengths instead of using the right-triangle distance.`,
      },
      {
        question: r`On a lab bench, a +1.0 μC charge sits at a corner and a −3.0 μC charge sits 9.0 cm from it along one edge. A sensor sits 12 cm from the corner along the other, perpendicular edge. What potential does the −3.0 μC charge alone create at the sensor? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`−3.0 × 10⁵ V`, r`−2.25 × 10⁵ V`, r`−1.8 × 10³ V`, r`−1.8 × 10⁵ V`],
        correctAnswer: 3,
        explanation: r`The −3.0 μC charge is √(9.0² + 12²) = 15 cm = 0.15 m from the sensor, so V = (9.0 × 10⁹)(−3.0 × 10⁻⁶)/0.15 = −1.8 × 10⁵ V. −3.0 × 10⁵ V uses the 9.0 cm separation of the charges, and −2.25 × 10⁵ V uses the sensor's 12 cm distance from the corner. −1.8 × 10³ V leaves the distance in centimeters.`,
      },
    ],
  },
  [r`How much work does it take to bring a charge slowly from very far away to a point at potential $V$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A dust grain carrying −4.0 nC is pushed slowly in from a great distance to a spot at +250 V, with zero at infinity. How much work does the pushing agent do?`,
        options: [r`+1.0 × 10⁻⁶ J`, r`−1.0 × 10⁻⁶ J`, r`−1.6 × 10⁻¹¹ J`, r`−1.0 × 10⁻³ J`],
        correctAnswer: 1,
        explanation: r`W = qV = (−4.0 × 10⁻⁹)(+250) = −1.0 × 10⁻⁶ J: the grain is pulled toward the positive potential, so the agent holds it back. The positive answer drops the sign of the charge. −1.6 × 10⁻¹¹ J divides the charge by the potential, and −1.0 × 10⁻³ J reads nanocoulombs as microcoulombs.`,
      },
      {
        question: r`Pushing a −5.0 nC bead slowly in from a great distance to point Q takes −2.0 × 10⁻⁶ J of work by the hand, because the bead is pulled in. What is the potential at Q, with zero at infinity?`,
        options: [r`−400 V`, r`+2.5 × 10⁻³ V`, r`+1.0 × 10⁻¹⁴ V`, r`+400 V`],
        correctAnswer: 3,
        explanation: r`Rearranging W = qV gives V = W/q = (−2.0 × 10⁻⁶)/(−5.0 × 10⁻⁹) = +400 V: a negative charge is pulled toward positive potential. −400 V loses one of the two minus signs. +2.5 × 10⁻³ V divides the charge by the work, and +1.0 × 10⁻¹⁴ V multiplies them.`,
      },
      {
        question: r`Carrying a small charge slowly in from a great distance to a spot at −600 V takes +1.2 × 10⁻⁴ J of work, with zero at infinity. What is the charge?`,
        options: [r`−0.20 μC`, r`+0.20 μC`, r`−2.0 μC`, r`−0.020 μC`],
        correctAnswer: 0,
        explanation: r`q = W/V = (1.2 × 10⁻⁴)/(−600) = −2.0 × 10⁻⁷ C = −0.20 μC. Positive work toward a negative potential means you push against a repulsion, so the charge is negative too. +0.20 μC drops the sign, and −2.0 μC and −0.020 μC each slip a power of ten.`,
      },
      {
        question: r`How much work does it take to bring an Fe³⁺ ion (charge +3e) slowly from a great distance to a point at +200 V, with zero at infinity? Give the answer in electron-volts.`,
        options: [r`+200 eV`, r`−600 eV`, r`+600 eV`, r`+67 eV`],
        correctAnswer: 2,
        explanation: r`With q in units of e, W = qV = (+3)(+200 V) = +600 eV: a positive ion pushed toward a positive potential takes positive work. +200 eV counts only one unit of charge, −600 eV gets the sign wrong, and +67 eV divides by the charge instead of multiplying.`,
      },
      {
        question: r`Bringing a +1.0 nC charge slowly from a great distance to point X takes +4.0 μJ, with zero at infinity. Point Y is at three times X's potential. How much work does it take to bring a −2.0 nC charge from a great distance to Y?`,
        options: [r`+24 μJ`, r`−24 μJ`, r`−8.0 μJ`, r`−12 μJ`],
        correctAnswer: 1,
        explanation: r`W = qV, so the work scales with both the charge and the potential: (−2)(3)(4.0 μJ) = −24 μJ. In numbers, $V_X$ = 4000 V, $V_Y$ = 12,000 V, and W = (−2.0 × 10⁻⁹)(12,000) = −2.4 × 10⁻⁵ J. +24 μJ ignores the negative charge, −8.0 μJ forgets the factor of 3 in potential, and −12 μJ forgets the factor of 2 in charge.`,
      },
      {
        question: r`A +5.0 μC bead is brought slowly from a great distance to a point at +3.0 kV near a charged dome, with zero at infinity. How much work does that take?`,
        options: [r`+1.5 × 10⁻⁵ J`, r`−1.5 × 10⁻² J`, r`+1.5 × 10⁴ J`, r`+1.5 × 10⁻² J`],
        correctAnswer: 3,
        explanation: r`Convert first: 3.0 kV = 3000 V and 5.0 μC = 5.0 × 10⁻⁶ C. Then W = qV = (5.0 × 10⁻⁶)(3000) = 1.5 × 10⁻² J. +1.5 × 10⁻⁵ J uses 3.0 instead of 3000 V, +1.5 × 10⁴ J ignores the micro prefix, and the negative value gets the sign wrong for a positive charge pushed toward positive potential.`,
      },
    ],
  },
  [r`How do you convert an energy between electron-volts and joules?`]: {
    kind: 'calc',
    more: [
      {
        question: r`An electron in an X-ray tube reaches 20 keV (2.0 × 10⁴ eV) of kinetic energy. What is that in joules? (1 eV = 1.6 × 10⁻¹⁹ J)`,
        options: [r`3.2 × 10⁻¹⁵ J`, r`1.25 × 10²³ J`, r`3.2 × 10⁻¹⁸ J`, r`2.0 × 10⁴ J`],
        correctAnswer: 0,
        explanation: r`Multiply eV by 1.6 × 10⁻¹⁹ to get joules: (2.0 × 10⁴)(1.6 × 10⁻¹⁹) = 3.2 × 10⁻¹⁵ J. 1.25 × 10²³ J divides instead of multiplying. 3.2 × 10⁻¹⁸ J treats 20 keV as 20 eV, and 2.0 × 10⁴ J skips the conversion.`,
      },
      {
        question: r`Breaking one particular chemical bond takes 6.4 × 10⁻¹⁹ J. What is that energy in electron-volts? (1 eV = 1.6 × 10⁻¹⁹ J)`,
        options: [r`0.25 eV`, r`40 eV`, r`4.0 eV`, r`1.0 × 10⁻³⁷ eV`],
        correctAnswer: 2,
        explanation: r`Divide joules by 1.6 × 10⁻¹⁹ to get eV: (6.4 × 10⁻¹⁹)/(1.6 × 10⁻¹⁹) = 4.0 eV. 0.25 eV divides the other way round, 40 eV slips a power of ten, and 1.0 × 10⁻³⁷ eV multiplies by the factor instead of dividing.`,
      },
      {
        question: r`An electron bound in a molecule has an electric potential energy of −2.5 eV. What is that in joules? (1 eV = 1.6 × 10⁻¹⁹ J)`,
        options: [r`+4.0 × 10⁻¹⁹ J`, r`−4.0 × 10⁻¹⁸ J`, r`−6.4 × 10⁻²⁰ J`, r`−4.0 × 10⁻¹⁹ J`],
        correctAnswer: 3,
        explanation: r`Multiply by 1.6 × 10⁻¹⁹ and keep the sign: (−2.5)(1.6 × 10⁻¹⁹) = −4.0 × 10⁻¹⁹ J. The positive value drops the sign, −4.0 × 10⁻¹⁸ J slips a power of ten, and −6.4 × 10⁻²⁰ J divides 1.6 by 2.5 instead of multiplying.`,
      },
      {
        question: r`An alpha decay releases 5.0 MeV (5.0 × 10⁶ eV) of energy. What is that in joules? (1 eV = 1.6 × 10⁻¹⁹ J)`,
        options: [r`8.0 × 10⁻¹⁹ J`, r`8.0 × 10⁻¹³ J`, r`3.1 × 10²⁵ J`, r`8.0 × 10⁻¹⁶ J`],
        correctAnswer: 1,
        explanation: r`(5.0 × 10⁶)(1.6 × 10⁻¹⁹) = 8.0 × 10⁻¹³ J. 8.0 × 10⁻¹⁹ J ignores the mega prefix and 8.0 × 10⁻¹⁶ J treats it as kilo. 3.1 × 10²⁵ J divides by the conversion factor instead of multiplying.`,
      },
      {
        question: r`The typical thermal energy of a molecule in a warm lab is about 4.8 × 10⁻²¹ J. What is that in electron-volts? (1 eV = 1.6 × 10⁻¹⁹ J)`,
        options: [r`0.30 eV`, r`0.0030 eV`, r`0.030 eV`, r`7.7 × 10⁻⁴⁰ eV`],
        correctAnswer: 2,
        explanation: r`(4.8 × 10⁻²¹)/(1.6 × 10⁻¹⁹) = 3.0 × 10⁻² eV = 0.030 eV. 0.30 eV and 0.0030 eV each slip a power of ten in the division, and 7.7 × 10⁻⁴⁰ eV multiplies by the factor instead of dividing.`,
      },
      {
        question: r`Ion A carries 3.2 × 10⁻¹⁸ J of kinetic energy and ion B carries 12 eV. How do their energies compare? (1 eV = 1.6 × 10⁻¹⁹ J)`,
        options: [
          r`A has 8.0 eV more than B`,
          r`B has 8.0 eV more than A`,
          r`B has 10 eV more than A`,
          r`A has 188 eV more than B`,
        ],
        correctAnswer: 0,
        explanation: r`Convert A to eV: (3.2 × 10⁻¹⁸)/(1.6 × 10⁻¹⁹) = 20 eV, which is 8.0 eV more than B's 12 eV. Saying B has more reverses the comparison. B having 10 eV more comes from slipping a power of ten to get 2.0 eV for A, and 188 eV more slips it the other way to get 200 eV.`,
      },
    ],
  },
  [r`How do you find where the potential is zero between two opposite charges?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A +3.0 nC charge sits at x = 0 and a −1.0 nC charge sits at x = 0.80 m. With zero at infinity, where on the segment between them is the potential zero?`,
        options: [r`x = 0.20 m`, r`x = 0.40 m`, r`x = 1.2 m`, r`x = 0.60 m`],
        correctAnswer: 3,
        explanation: r`Set 3.0/r₁ = 1.0/r₂, so r₁ = 3r₂, and r₁ + r₂ = 0.80 m gives r₂ = 0.20 m, so x = 0.60 m, nearer the smaller charge. x = 0.20 m puts the zero nearer the larger charge, and x = 0.40 m is the midpoint, which needs equal charges. x = 1.2 m is the second zero, outside the segment.`,
      },
      {
        question: r`A −8.0 nC charge sits at x = 0 and a +2.0 nC charge sits at x = 1.0 m. With zero at infinity, where on the segment between them is the potential zero?`,
        options: [r`x = 0.20 m`, r`x = 0.80 m`, r`x = 0.50 m`, r`x = 0.67 m`],
        correctAnswer: 1,
        explanation: r`Set 8.0/r₁ = 2.0/r₂, so r₁ = 4r₂, and r₁ + r₂ = 1.0 m gives r₂ = 0.20 m from the +2.0 nC charge, at x = 0.80 m. x = 0.20 m puts the zero nearer the larger charge, x = 0.50 m is the midpoint, and x = 0.67 m uses 1/r² as if it were the field, giving r₁ = 2r₂.`,
      },
      {
        question: r`A +5.0 μC charge and a −1.0 μC charge are fixed 12 cm apart. With zero at infinity, how far from the −1.0 μC charge, on the segment between them, is the potential zero?`,
        options: [r`2.0 cm`, r`10 cm`, r`6.0 cm`, r`3.0 cm`],
        correctAnswer: 0,
        explanation: r`Set 5.0/r₁ = 1.0/r₂, so r₁ = 5r₂, and 6r₂ = 12 cm gives r₂ = 2.0 cm from the smaller charge. 10 cm is the distance from the larger charge instead. 6.0 cm is the midpoint, and 3.0 cm is the distance of the second zero, which lies outside the pair.`,
      },
      {
        question: r`A +6.0 nC charge sits at x = 0 and an unknown negative charge at x = 0.50 m. With zero at infinity, the potential between them is zero at x = 0.30 m. What is the unknown charge?`,
        options: [r`−9.0 nC`, r`+4.0 nC`, r`−4.0 nC`, r`−2.7 nC`],
        correctAnswer: 2,
        explanation: r`The zero is 0.30 m from the +6.0 nC charge and 0.20 m from the unknown, so 6.0/0.30 = |q|/0.20 and |q| = 4.0 nC, making q = −4.0 nC. −9.0 nC swaps the two distances, +4.0 nC drops the sign the problem gives, and −2.7 nC uses the squared distances as if for a field.`,
      },
      {
        question: r`Charges +9q and −q are fixed a distance d apart. With zero at infinity, where on the segment between them is the potential zero?`,
        options: [
          r`0.9d from the +9q charge`,
          r`0.1d from the +9q charge`,
          r`0.75d from the +9q charge`,
          r`0.5d from the +9q charge`,
        ],
        correctAnswer: 0,
        explanation: r`Set 9q/r₁ = q/r₂, so r₁ = 9r₂, and r₁ + r₂ = d gives r₂ = 0.1d from the −q charge, which is 0.9d from the +9q charge. 0.1d from the +9q charge puts the zero nearer the larger charge. 0.75d uses 1/r² as for the field (r₁ = 3r₂), and 0.5d is the midpoint.`,
      },
      {
        question: r`A +2.0 nC charge and a −6.0 nC charge are fixed on a line. With zero at infinity, the potential between them is zero 0.10 m from the +2.0 nC charge. How far apart are the two charges?`,
        options: [r`0.13 m`, r`0.30 m`, r`0.40 m`, r`0.20 m`],
        correctAnswer: 2,
        explanation: r`Set 2.0/0.10 = 6.0/r₂, so r₂ = 0.30 m, and the separation is 0.10 + 0.30 = 0.40 m. 0.13 m inverts the ratio to get 0.033 m for r₂. 0.30 m gives only the distance to the −6.0 nC charge, and 0.20 m assumes the zero is at the midpoint.`,
      },
    ],
  },
  [r`Where else on the line through two unequal, opposite charges is the potential zero?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A +9.0 nC charge sits at x = 0 and a −3.0 nC charge sits at x = 0.60 m. With zero at infinity, where outside the pair, on the line through them, is the potential zero?`,
        options: [r`x = −0.30 m`, r`x = 1.2 m`, r`x = 0.90 m`, r`x = 0.75 m`],
        correctAnswer: 2,
        explanation: r`The outside zero lies beyond the smaller charge, where 9.0/x = 3.0/(x − 0.60): 9.0x − 5.4 = 3.0x, so x = 0.90 m (9.0/0.90 = 10 and 3.0/0.30 = 10). Beyond the larger charge its term always wins, so x = −0.30 m is not a zero. At x = 1.2 m the terms are 7.5 and 5.0, and at x = 0.75 m they are 12 and 20.`,
      },
      {
        question: r`Charges +4q and −q are fixed a distance d apart. With zero at infinity, where outside the pair is the potential zero?`,
        options: [
          r`d/3 beyond the −q charge`,
          r`d/3 beyond the +4q charge`,
          r`d/5 beyond the −q charge`,
          r`d/4 beyond the −q charge`,
        ],
        correctAnswer: 0,
        explanation: r`At a distance s beyond −q, 4q/(d + s) = q/s, so 4s = d + s and s = d/3 (check: 4/(4d/3) = 3/d and 1/(d/3) = 3/d). Beyond the larger charge its term always wins, so there is no zero there. d/5 is the distance of the zero between the charges from −q, and d/4 just divides by the charge ratio.`,
      },
      {
        question: r`A −5.0 nC charge sits at x = 0 and a +1.0 nC charge sits at x = 0.40 m. With zero at infinity, where outside the pair, on the line through them, is the potential zero?`,
        options: [r`x = −0.10 m`, r`x = 0.50 m`, r`x = 0.33 m`, r`x = 0.80 m`],
        correctAnswer: 1,
        explanation: r`The outside zero is beyond the smaller +1.0 nC charge, where 5.0/x = 1.0/(x − 0.40): 5.0x − 2.0 = 1.0x, so x = 0.50 m (5.0/0.50 = 10 and 1.0/0.10 = 10). x = −0.10 m is beyond the larger charge, where it always wins. x = 0.33 m is the zero between the charges, not outside, and at x = 0.80 m the terms are 6.25 and 2.5.`,
      },
      {
        question: r`An unknown positive charge sits at x = 0 and a −2.0 nC charge sits at x = 0.30 m. With zero at infinity, the potential is zero at x = 0.90 m, beyond the −2.0 nC charge. What is the unknown charge?`,
        options: [r`+1.3 nC`, r`+6.0 nC`, r`+4.5 nC`, r`+3.0 nC`],
        correctAnswer: 3,
        explanation: r`At x = 0.90 m the unknown is 0.90 m away and the −2.0 nC charge is 0.60 m away, so q/0.90 = 2.0/0.60 and q = +3.0 nC. +1.3 nC inverts the distance ratio. +6.0 nC uses the 0.30 m separation for the −2.0 nC charge, and +4.5 nC uses squared distances as for a field.`,
      },
      {
        question: r`A +8.0 μC charge and a −2.0 μC charge are fixed 30 cm apart. With zero at infinity, how far beyond the −2.0 μC charge is the potential zero, outside the pair?`,
        options: [r`6.0 cm`, r`40 cm`, r`10 cm`, r`15 cm`],
        correctAnswer: 2,
        explanation: r`At a distance s beyond the −2.0 μC charge, 8.0/(30 + s) = 2.0/s, so 8.0s = 60 + 2.0s and s = 10 cm (8.0/40 = 0.20 and 2.0/10 = 0.20). 6.0 cm is where the zero between the charges sits. 40 cm is the distance from the +8.0 μC charge, not from the −2.0 μC one, and 15 cm is half the separation.`,
      },
      {
        question: r`A +6.0 nC charge at x = 0 and a −2.0 nC charge at x = 0.80 m have their outside zero of potential at x = 1.2 m. The −2.0 nC charge is replaced by −3.0 nC in the same place. Where is the outside zero now?`,
        options: [r`x = 1.2 m`, r`x = 1.6 m`, r`x = 2.4 m`, r`x = −0.80 m`],
        correctAnswer: 1,
        explanation: r`Solve 6.0/x = 3.0/(x − 0.80): 6.0x − 4.8 = 3.0x, so x = 1.6 m (6.0/1.6 = 3.75 and 3.0/0.80 = 3.75). A larger negative charge pushes the zero farther out, so it cannot stay at 1.2 m. At x = 2.4 m the terms are 2.5 and about 1.9, and x = −0.80 m lies beyond the larger charge, where its term always wins.`,
      },
    ],
  },
  [r`At the point between two opposite charges where $V = 0$, what is the electric field?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A +4.0 nC charge sits at x = 0 and a −1.0 nC charge at x = 0.50 m. With zero at infinity, V = 0 at x = 0.40 m. What is the electric field there? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [
          r`0 N/C, since V = 0 at that point`,
          r`1125 N/C, toward the −1.0 nC charge`,
          r`675 N/C, toward the −1.0 nC charge`,
          r`1125 N/C, toward the +4.0 nC charge`,
        ],
        correctAnswer: 1,
        explanation: r`The +4.0 nC charge gives 36/0.40² = 225 N/C pointing away from it, toward +x, and the −1.0 nC charge gives 9.0/0.10² = 900 N/C pointing toward it, also toward +x. Both point toward the negative charge, so E = 1125 N/C. Zero confuses V = 0 with E = 0, 675 N/C subtracts fields that point the same way, and pointing toward the +4.0 nC charge reverses the direction.`,
      },
      {
        question: r`A student writes: "At the point between +q₁ and −q₂ where V = 0, the two charges cancel, so a test charge there feels no force." Which correction is right?`,
        options: [
          r`E is not zero: the fields point opposite ways, and the larger wins`,
          r`The claim is right: V = 0 and E = 0 always happen at one point`,
          r`E is not zero: both fields point toward the positive charge and add`,
          r`E is not zero: both fields point toward the negative charge and add`,
        ],
        correctAnswer: 3,
        explanation: r`Between opposite charges, the field of the positive charge points away from it and the field of the negative charge points toward it, so both point toward the negative charge and add. The potentials cancel there, but the fields do not. Fields in opposite directions would only happen between like charges, E = 0 and V = 0 are independent facts about a point, and pointing toward the positive charge reverses both fields.`,
      },
    ],
  },
  [r`How much work does it take to bring a test charge from very far away to a point where $V = 0$?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Near a set of fixed charges, point M has V = 0 and a field of 500 N/C, and point N has V = +50 V and a field of zero (zero potential at infinity). How much work does it take to bring a +2.0 μC charge slowly from very far away to each point?`,
        options: [
          r`0 J to reach M and +1.0 × 10⁻⁴ J to reach N`,
          r`+1.0 × 10⁻⁴ J to reach M and 0 J to reach N`,
          r`0 J to reach M and 0 J to reach N`,
          r`+1.0 × 10⁻³ J to reach M and +1.0 × 10⁻⁴ J to reach N`,
        ],
        correctAnswer: 0,
        explanation: r`The work from far away is W = qV, which depends on the potential at the end point, not the field there. M is at the same potential as infinity, so W = 0, while N needs (2.0 × 10⁻⁶)(50) = 1.0 × 10⁻⁴ J. Swapping the answers judges the work by the field, 0 J at both ignores N's potential, and 1.0 × 10⁻³ J multiplies M's field by the charge, which gives a force, not a work.`,
      },
      {
        question: r`A proton is fired from very far away with 25 eV of kinetic energy. Its path takes it through the point between a +6.0 nC and a −2.0 nC charge where V = 0 (zero at infinity). Only electric forces act. What is its kinetic energy at that point?`,
        options: [
          r`Less than 25 eV, since the field there is not zero`,
          r`More than 25 eV, since it was pulled toward −2.0 nC`,
          r`0 eV, since the potential at that point is zero`,
          r`25 eV, the same as it had when far away`,
        ],
        correctAnswer: 3,
        explanation: r`Energy is conserved, so K + qV is the same at both places. V is 0 far away and 0 at that point, so the net work by the field is qΔV = 0 and the proton still has 25 eV. The field along the way can speed it up or slow it down, but those changes cancel overall, and V = 0 says nothing about the kinetic energy being zero.`,
      },
    ],
  },
  [r`What are the common traps in finding the potential due to several charges?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A point is 0.30 m from a +6.0 nC charge and 0.20 m from a −2.0 nC charge. A student writes V = 54/0.30 + 18/0.20 = 180 + 90 = 270 V. What went wrong, and what is the right value? (kq = 54 V·m for the first charge)`,
        options: [
          r`It should have used vector components; V is about 200 V`,
          r`It dropped the minus sign of −2.0 nC; V is +90 V`,
          r`It made no error, since potentials simply add; V is +270 V`,
          r`It should have divided each term by r²; V is +150 V`,
        ],
        correctAnswer: 1,
        explanation: r`The −2.0 nC charge gives −18/0.20 = −90 V, so V = 180 − 90 = +90 V: the student dropped the minus sign. Potential is a scalar, so vector components and the result √(180² + 90²) ≈ 200 V do not apply. Potentials do add, but as signed numbers, and dividing by r² is the rule for fields, not potentials.`,
      },
      {
        question: r`Four students make claims about a +8.0 nC charge and a −2.0 nC charge fixed on a line, with zero potential at infinity. Which claim is correct?`,
        options: [
          r`The zero of V between them is nearer the +8.0 nC charge`,
          r`Where V = 0 between them, E is also zero`,
          r`The zero of V between them is nearer the −2.0 nC charge`,
          r`For V at a point, use the distance between the two charges`,
        ],
        correctAnswer: 2,
        explanation: r`Between the charges V = 0 where 8.0/r₁ = 2.0/r₂, so r₂ is a quarter of r₁: the zero sits nearer the smaller, −2.0 nC charge. Putting it nearer the larger charge is a common trap. At that point both fields point toward the negative charge and add, so E is not zero, and V at any point uses each charge's own distance to that point, not the separation.`,
      },
    ],
  },
}
