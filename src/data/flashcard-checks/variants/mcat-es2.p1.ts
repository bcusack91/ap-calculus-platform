import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `mcat-es2`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`What symbol stands for the electric field, and what is its SI unit?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A lab report gives an electric field as 450 V/m. A classmate says it must be converted before it can be compared with a field of 450 N/C measured elsewhere. Which response is correct?`,
        options: [r`A conversion is needed, since V/m is a unit of potential`, r`A conversion is needed, since 450 V/m is 450 J/C`, r`No conversion: 450 V/m and 450 N/C are the same field`, r`A conversion is needed, since 450 V/m is 0.45 N/C`],
        correctAnswer: 2,
        explanation: r`The volt per meter and the newton per coulomb are the same unit, so 450 V/m is a field of 450 N/C and no conversion is needed. The volt alone is the unit of potential, not V/m. The J/C is the volt, not a field unit, and there is no factor of 1000 between V/m and N/C.`,
      },
      {
        question: r`A student's expression for the electric field at a point comes out in joules per coulomb per meter, J/(C·m). Is that a valid unit for an electric field?`,
        options: [r`Yes: J/C is the volt, so J/(C·m) is V/m, the same as N/C`, r`No: J/C is the volt, so J/(C·m) is a unit of potential`, r`No: J/(C·m) is N·m²/C², the unit of the Coulomb constant`, r`Yes: J/(C·m) is N·m/C, and N·m/C is the same as N/C`],
        correctAnswer: 0,
        explanation: r`A joule per coulomb is a volt, so J/(C·m) is the volt per meter, which equals the newton per coulomb: a valid field unit. A unit of potential would be J/C with no meter in it. N·m²/C² is the unit of k, and N·m/C is not the same as N/C, so the last line's working is wrong even though its verdict is yes.`,
      },
    ],
  },
  [r`What symbol stands for the Coulomb constant, and what is its SI unit?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A student rearranges Coulomb's law, F = kq₁q₂/r², to make k the subject, with F in newtons, each charge in coulombs and r in meters. Which SI unit does the rearrangement give for k?`,
        options: [r`N·C²/m²`, r`N/C²`, r`N·m/C`, r`N·m²/C²`],
        correctAnswer: 3,
        explanation: r`Making k the subject gives k = Fr²/(q₁q₂), so its unit is N·m²/C²: newtons times meters squared over coulombs squared. N·C²/m² puts the squares on the wrong sides, N/C² drops the r², and N·m/C uses only one charge and an unsquared distance.`,
      },
      {
        question: r`Taking k = 9.0 × 10⁹ N·m²/C², what is the size of the electric field that a charge of exactly 1 C would set up at a point exactly 1 m away?`,
        options: [r`9.0 × 10⁹ N`, r`9.0 × 10⁹ N/C`, r`1.1 × 10⁻¹⁰ N/C`, r`9.0 × 10⁹ N·m²/C²`],
        correctAnswer: 1,
        explanation: r`With Q = 1 C and r = 1 m, E = kQ/r² = 9.0 × 10⁹ N/C, so k is numerically the field of 1 C at 1 m, and the units N·m²/C² × C ÷ m² leave N/C. The value in newtons is a force, not a field, 1.1 × 10⁻¹⁰ is 1/k, and keeping N·m²/C² forgets that the C and m² cancel.`,
      },
    ],
  },
  [r`What sets up an electric field, and does the field need a second charge to exist?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A small bead placed at point X in a lab is found to feel an electric force. Which conclusion about the electric field at X follows?`,
        options: [r`The bead itself set up the field that pushes on it at X`, r`A field exists at X only for as long as the bead sits there`, r`A field at X needs at least two beads before it can exist`, r`Other charges set up a field at X that was there before the bead`],
        correctAnswer: 3,
        explanation: r`The force on the bead comes from a field set up by other charges, and that field exists at X whether or not the bead is there. A charge is not pushed by its own field, the field does not switch on and off with the bead, and no second bead is needed for the field to exist.`,
      },
      {
        question: r`A charged sphere is alone in a sealed box. Points P and Q are the same distance from it on opposite sides. A test bead is placed at P, and nothing is placed at Q. How does the field at Q compare with the field at P from the sphere?`,
        options: [r`Q has no field, since nothing is placed there to feel it`, r`Q has a field of the same size, though nothing is placed there`, r`Q has a weaker field, since the bead at P draws the field away`, r`Q has a stronger field, since the bead at P pushes the field there`],
        correctAnswer: 1,
        explanation: r`The sphere sets up its field in all the space around it, so Q, at the same distance as P, has a field of the same size even with nothing there. A field does not need a charge to feel it, and the test bead at P does not move or redistribute the sphere's field to other points.`,
      },
    ],
  },
  [r`How is the electric field at a point defined?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A +4.0 μC pith ball held at point P in a lab feels an electric force of 0.020 N toward the east. What is the electric field at P?`,
        options: [r`5.0 × 10³ N/C, toward the east`, r`5.0 × 10³ N/C, toward the west`, r`2.0 × 10⁻⁴ N/C, toward the east`, r`5.0 N/C, pointing toward the east`],
        correctAnswer: 0,
        explanation: r`E = F/q₀ = 0.020 N ÷ 4.0 × 10⁻⁶ C = 5.0 × 10³ N/C, and for a positive test charge the field points the same way as the force, east. West reverses the direction, 2.0 × 10⁻⁴ divides the charge by the force, and 5.0 N/C reads μC as mC.`,
      },
      {
        question: r`Inside the charging unit of a laser printer, the electric field at one spot is 2.0 × 10⁵ N/C. What is the size of the force on a +3.0 nC test charge placed there?`,
        options: [r`6.7 × 10¹³ N`, r`1.5 × 10⁻¹⁴ N`, r`6.0 × 10⁻⁴ N`, r`6.0 × 10⁻¹ N`],
        correctAnswer: 2,
        explanation: r`From E = F/q₀, the force is F = q₀E = 3.0 × 10⁻⁹ C × 2.0 × 10⁵ N/C = 6.0 × 10⁻⁴ N. Dividing the field by the charge gives 6.7 × 10¹³, dividing the charge by the field gives 1.5 × 10⁻¹⁴, and 6.0 × 10⁻¹ treats nC as μC.`,
      },
      {
        question: r`Near a Van de Graaff generator the electric field at one spot is 4.0 × 10⁴ N/C. A small positive test bead placed there feels a force of 2.0 × 10⁻⁴ N. What is the bead's charge?`,
        options: [r`+5.0 μC`, r`+5.0 nC`, r`+8.0 C`, r`+2.0 × 10⁸ C`],
        correctAnswer: 1,
        explanation: r`Rearranging E = F/q₀ gives q₀ = F/E = 2.0 × 10⁻⁴ N ÷ 4.0 × 10⁴ N/C = 5.0 × 10⁻⁹ C, which is +5.0 nC. The μC answer slips three powers of ten, +8.0 C multiplies force by field, and 2.0 × 10⁸ C divides the field by the force.`,
      },
      {
        question: r`A +0.50 nC test charge held near a charged plastic comb feels an electric force of 15 μN. What is the size of the electric field at that spot?`,
        options: [r`30 N/C`, r`3.3 × 10⁻⁵ N/C`, r`7.5 × 10⁻¹⁵ N/C`, r`3.0 × 10⁴ N/C`],
        correctAnswer: 3,
        explanation: r`Convert first: 15 μN = 1.5 × 10⁻⁵ N and 0.50 nC = 5.0 × 10⁻¹⁰ C, so E = F/q₀ = 1.5 × 10⁻⁵ ÷ 5.0 × 10⁻¹⁰ = 3.0 × 10⁴ N/C. Dividing 15 by 0.50 without converting gives 30, dividing charge by force gives 3.3 × 10⁻⁵, and multiplying them gives 7.5 × 10⁻¹⁵.`,
      },
      {
        question: r`Two spots near a charged dome are tested. At spot 1 a +1.0 nC bead feels 4.0 × 10⁻⁶ N, and at spot 2 a +4.0 nC bead feels 8.0 × 10⁻⁶ N. How do the fields E₁ and E₂ at the two spots compare?`,
        options: [r`E₂ is twice as large as E₁`, r`E₁ is four times as large as E₂`, r`E₁ is twice as large as E₂`, r`E₁ and E₂ are the same size`],
        correctAnswer: 2,
        explanation: r`E = F/q₀ gives E₁ = 4.0 × 10⁻⁶ ÷ 1.0 × 10⁻⁹ = 4000 N/C and E₂ = 8.0 × 10⁻⁶ ÷ 4.0 × 10⁻⁹ = 2000 N/C, so E₁ is twice E₂. Saying E₂ is twice E₁ compares the forces instead of the fields, and neither equal fields nor a factor of four survives dividing each force by its own charge.`,
      },
      {
        question: r`A proton (charge +1.6 × 10⁻¹⁹ C) in a linear accelerator feels an electric force of 4.8 × 10⁻¹⁴ N along the beam direction. What is the electric field at the proton?`,
        options: [r`3.0 × 10⁵ N/C, along the beam`, r`3.3 × 10⁻⁶ N/C, along the beam`, r`7.7 × 10⁻³³ N/C, along the beam`, r`3.0 × 10⁵ N/C, against the beam`],
        correctAnswer: 0,
        explanation: r`E = F/q₀ = 4.8 × 10⁻¹⁴ N ÷ 1.6 × 10⁻¹⁹ C = 3.0 × 10⁵ N/C, and since the proton is positive the field points the same way as the force, along the beam. 3.3 × 10⁻⁶ divides the charge by the force, 7.7 × 10⁻³³ multiplies them, and against the beam reverses the direction.`,
      },
    ],
  },
  [r`How is the electric field like the gravitational field near Earth?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The gravitational field and the electric field are each a force per unit of the property that feels the force. Which pair gives the SI units of the gravitational field and of the electric field, in that order?`,
        options: [r`N/kg and N/C`, r`kg/N and C/N`, r`N·m²/kg² and N/C`, r`N/kg and N·m²/C²`],
        correctAnswer: 0,
        explanation: r`The gravitational field is force per kilogram, N/kg, and the electric field is force per coulomb, N/C. Writing kg/N and C/N turns each ratio upside down, while N·m²/kg² and N·m²/C² are the units of the constants G and k, not of the fields.`,
      },
      {
        question: r`A 2.0 kg mass and a +2.0 μC bead sit at the same spot near a charged plate on Earth. They are swapped for a 4.0 kg mass and a +4.0 μC bead at that same spot. What happens to g and to E there, and to the two forces?`,
        options: [r`Both fields double, and both forces double as well`, r`g stays the same, but E doubles along with the charge`, r`Both fields stay the same, and both forces double`, r`Both fields stay the same, and both forces halve`],
        correctAnswer: 2,
        explanation: r`Each field is a force per unit of what feels it, so doubling the mass doubles the gravitational force and doubling the charge doubles the electric force, leaving g = F/m and E = F/q₀ unchanged. Neither field depends on the object placed there, so neither doubles, and the forces grow rather than shrink.`,
      },
    ],
  },
  [r`What force does an electric field put on a charge placed in it?`]: {
    kind: 'calc',
    more: [
      {
        question: r`In an electrostatic paint sprayer, a droplet carrying +5.0 μC passes a spot where the electric field is 2.0 × 10⁴ N/C, pointing toward the car body. What electric force acts on the droplet?`,
        options: [r`100 N, toward the car body`, r`0.10 N, toward the car body`, r`0.10 N, away from the car body`, r`2.5 × 10⁻¹⁰ N, toward the car body`],
        correctAnswer: 1,
        explanation: r`F = qE = 5.0 × 10⁻⁶ C × 2.0 × 10⁴ N/C = 0.10 N, and a positive charge is pushed along E, toward the car body. 100 N reads μC as mC, away from the car body is the direction for a negative charge, and 2.5 × 10⁻¹⁰ divides the charge by the field.`,
      },
      {
        question: r`A chloride ion (charge −1.6 × 10⁻¹⁹ C) sits inside a cell membrane where the electric field is 1.0 × 10⁷ N/C, pointing into the cell. What electric force acts on the ion?`,
        options: [r`1.6 × 10⁻¹² N, into the cell`, r`1.6 × 10⁻²⁶ N, out of the cell`, r`6.3 × 10²⁵ N, out of the cell`, r`1.6 × 10⁻¹² N, out of the cell`],
        correctAnswer: 3,
        explanation: r`The size is |q|E = 1.6 × 10⁻¹⁹ C × 1.0 × 10⁷ N/C = 1.6 × 10⁻¹² N, and a negative charge is pushed against E, so out of the cell. Into the cell forgets the sign, 1.6 × 10⁻²⁶ divides the charge by the field, and 6.3 × 10²⁵ divides the field by the charge.`,
      },
      {
        question: r`In an electrostatic air cleaner, a dust bead carrying +2.0 nC must feel an electric force of 8.0 × 10⁻⁵ N to be pulled onto the collector plate. How strong must the field be?`,
        options: [r`1.6 × 10⁻¹³ N/C`, r`2.5 × 10⁻⁵ N/C`, r`4.0 × 10⁴ N/C`, r`4.0 × 10⁻² N/C`],
        correctAnswer: 2,
        explanation: r`From F = qE, E = F/q = 8.0 × 10⁻⁵ N ÷ 2.0 × 10⁻⁹ C = 4.0 × 10⁴ N/C. Multiplying force by charge gives 1.6 × 10⁻¹³, dividing the charge by the force gives 2.5 × 10⁻⁵, and 4.0 × 10⁻² comes from reading nC as mC.`,
      },
      {
        question: r`A charged pollen grain sits in a uniform field of 3.0 × 10⁴ N/C that points straight up, and the electric force on it is 9.6 × 10⁻¹⁵ N, straight down. What is the grain's charge?`,
        options: [r`−3.2 × 10⁻¹⁹ C`, r`+3.2 × 10⁻¹⁹ C`, r`−2.9 × 10⁻¹⁰ C`, r`−3.1 × 10¹⁸ C`],
        correctAnswer: 0,
        explanation: r`The size is |q| = F/E = 9.6 × 10⁻¹⁵ ÷ 3.0 × 10⁴ = 3.2 × 10⁻¹⁹ C, and the force points against the field, so the charge is negative. The positive answer ignores the directions, −2.9 × 10⁻¹⁰ multiplies force by field, and −3.1 × 10¹⁸ divides the field by the force.`,
      },
      {
        question: r`A charged ink drop in an inkjet printhead feels an electric force F. The printer then triples the charge on the drop and halves the field it passes through. What is the new electric force on the drop?`,
        options: [r`6F`, r`2F/3`, r`F/6`, r`3F/2`],
        correctAnswer: 3,
        explanation: r`F = qE, so tripling q and halving E multiplies the force by 3 × 1/2 = 3/2, giving 3F/2. 6F doubles the field instead of halving it, 2F/3 inverts the factor, and F/6 divides by both changes.`,
      },
      {
        question: r`An alpha particle (charge +2e, with e = 1.6 × 10⁻¹⁹ C) moves through a region where the electric field is 2.5 kN/C, pointing north. What electric force acts on it?`,
        options: [r`4.0 × 10⁻¹⁶ N, toward the north`, r`8.0 × 10⁻¹⁶ N, toward the north`, r`8.0 × 10⁻¹⁶ N, toward the south`, r`8.0 × 10⁻¹⁹ N, toward the north`],
        correctAnswer: 1,
        explanation: r`The charge is 2 × 1.6 × 10⁻¹⁹ = 3.2 × 10⁻¹⁹ C and 2.5 kN/C is 2.5 × 10³ N/C, so F = qE = 8.0 × 10⁻¹⁶ N, along E to the north. 4.0 × 10⁻¹⁶ forgets the factor of 2, south is the direction for a negative charge, and 8.0 × 10⁻¹⁹ leaves out the kilo.`,
      },
    ],
  },
  [r`A test charge is doubled, or swapped for a negative one. What happens to the field at that point?`]: {
    kind: 'concept',
    more: [
      {
        question: r`At point P near a charged plate, a +2 nC test charge is replaced by a −4 nC test charge. Which statement about the change is INCORRECT?`,
        options: [r`The field at P doubles and reverses its direction`, r`The force on the test charge doubles in size`, r`The force on the test charge reverses direction`, r`The field at P keeps the same size and direction`],
        correctAnswer: 0,
        explanation: r`The field at P belongs to the plate's charges, so it keeps its size and direction whatever test charge is used; the statement that it doubles and reverses is the incorrect one. The force does change: twice the charge size gives twice the force, and the negative sign reverses it.`,
      },
      {
        question: r`Using a +1 nC probe, a student measures the field at point P as 600 N/C. A classmate repeats the measurement at P with a +3 nC probe and records 1800 N/C. What did the classmate do wrong?`,
        options: [r`Divided the new force by 3 nC instead of by 1 nC`, r`Added the probe's own field to the field at point P`, r`Divided the new force by 1 nC instead of by 3 nC`, r`Nothing: a larger probe charge sets up a larger field`],
        correctAnswer: 2,
        explanation: r`The +3 nC probe feels three times the force, 1.8 × 10⁻⁶ N, and dividing that by 3 nC gives the same 600 N/C, so 1800 N/C comes from dividing by 1 nC. Dividing by 3 nC is the correct step, the probe's own field never enters E = F/q₀, and the field does not depend on the probe.`,
      },
    ],
  },
  [r`How big is the electric field of a point charge?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A plastic bead hanging on a silk thread carries +2.0 nC. How strong is its electric field 0.60 m away? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`30 N/C`, r`50 N/C`, r`15 N/C`, r`500 N/C`],
        correctAnswer: 1,
        explanation: r`|E| = k|Q|/r² = 9.0 × 10⁹ × 2.0 × 10⁻⁹ ÷ 0.36 = 18 ÷ 0.36 = 50 N/C. 30 N/C divides by r instead of r², 15 N/C divides by 2r, and 500 N/C slips a power of ten when squaring 0.60.`,
      },
      {
        question: r`How far from a +4.0 nC bead is the size of its electric field 400 N/C? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`0.090 m`, r`0.030 m`, r`3.3 m`, r`0.30 m`],
        correctAnswer: 3,
        explanation: r`Rearranging gives r² = k|Q|/E = 36 ÷ 400 = 0.090 m², so r = 0.30 m. 0.090 m forgets the square root, 0.030 m takes the root of 0.090 wrongly, and 3.3 m comes from turning the ratio upside down.`,
      },
      {
        question: r`A field meter 0.20 m from a small charged sphere reads 1800 N/C. What is the size of the sphere's charge? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`8.0 nC`, r`40 nC`, r`8.0 μC`, r`0.80 nC`],
        correctAnswer: 0,
        explanation: r`Rearranging gives |Q| = Er²/k = 1800 × 0.040 ÷ 9.0 × 10⁹ = 72 ÷ 9.0 × 10⁹ = 8.0 × 10⁻⁹ C, or 8.0 nC. 40 nC uses r instead of r², 8.0 μC slips three powers of ten, and 0.80 nC squares 0.20 as 0.0040.`,
      },
      {
        question: r`A +3.0 μC charge sits on an insulating rod. What is the size of its electric field at a point 30 cm away? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`3.0 × 10² N/C`, r`3.0 × 10¹ N/C`, r`3.0 × 10⁵ N/C`, r`9.0 × 10⁴ N/C`],
        correctAnswer: 2,
        explanation: r`With Q = 3.0 × 10⁻⁶ C and r = 0.30 m, |E| = 9.0 × 10⁹ × 3.0 × 10⁻⁶ ÷ 0.090 = 2.7 × 10⁴ ÷ 0.090 = 3.0 × 10⁵ N/C. 3.0 × 10² reads μC as nC, 3.0 × 10¹ leaves r as 30 instead of 0.30 m, and 9.0 × 10⁴ divides by r instead of r².`,
      },
      {
        question: r`A model storm cloud in a lab is a small sphere carrying −1.0 μC. What is the size of its electric field 3.0 m away? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`3000 N/C`, r`9000 N/C`, r`1000 N/C`, r`−1000 N/C`],
        correctAnswer: 2,
        explanation: r`Using the magnitude of the charge, |E| = 9.0 × 10⁹ × 1.0 × 10⁻⁶ ÷ 9.0 = 1000 N/C. A size cannot be negative, so −1000 N/C keeps the sign that belongs only to the direction; 3000 N/C divides by r instead of r², and 9000 N/C forgets to divide by r² at all.`,
      },
      {
        question: r`A sodium ion (charge +1.6 × 10⁻¹⁹ C) is held in a vacuum chamber. What is the size of its electric field 0.40 nm from it? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`9.0 × 10⁷ N/C`, r`9.0 × 10⁹ N/C`, r`3.6 N/C`, r`1.4 × 10⁻⁹ N/C`],
        correctAnswer: 1,
        explanation: r`With r = 4.0 × 10⁻¹⁰ m, r² = 1.6 × 10⁻¹⁹ m², so |E| = 9.0 × 10⁹ × 1.6 × 10⁻¹⁹ ÷ 1.6 × 10⁻¹⁹ = 9.0 × 10⁹ N/C. 9.0 × 10⁷ takes 0.40 nm as 4.0 × 10⁻⁹ m, 3.6 N/C divides by r instead of r², and 1.4 × 10⁻⁹ never divides by r².`,
      },
    ],
  },
  [r`Which way does the field of a point charge point?`]: {
    kind: 'concept',
    more: [
      {
        question: r`At a point 0.20 m north of a small charged sphere, the sphere's field points south. What is the sign of the sphere's charge, and which way does its field point at a point 0.20 m east of it?`,
        options: [r`Positive, and the field there points east`, r`Negative, and the field there points east`, r`Positive, and the field there points west`, r`Negative, and the field there points west`],
        correctAnswer: 3,
        explanation: r`A field pointing south at a point north of the sphere points toward it, so the charge is negative, and a negative charge's field points toward it everywhere, which is west at the point to its east. Positive would need the field to point away, and east at the eastern point would also be away from the sphere.`,
      },
      {
        question: r`A small positive charge sits at the center of a clock face lying flat on a table. Which way does its field point at the 12 o'clock mark and at the 3 o'clock mark?`,
        options: [r`Toward 12 at the 12 mark, and toward 3 at the 3 mark`, r`Toward the center at the 12 mark and at the 3 mark`, r`Toward 12 at the 12 mark, and toward 9 at the 3 mark`, r`Clockwise around the face at both of the two marks`],
        correctAnswer: 0,
        explanation: r`A positive charge's field points straight away from it along the line through the charge, so it points outward toward 12 at the 12 mark and outward toward 3 at the 3 mark. Pointing toward the center is a negative charge's field, toward 9 at the 3 mark is inward, and the field does not circle around the charge.`,
      },
    ],
  },
  [r`How does a point charge's field change when the distance doubles or triples, or the charge doubles?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A field meter held 2.0 m from a charged metal sphere reads 50 N/C. What does it read after it is carried in to 1.0 m from the sphere?`,
        options: [r`100 N/C`, r`25 N/C`, r`13 N/C`, r`200 N/C`],
        correctAnswer: 3,
        explanation: r`Halving the distance multiplies an inverse-square field by 2² = 4, so the reading rises to 4 × 50 = 200 N/C. 100 N/C treats the field as inverse with r rather than r², and 25 N/C and 13 N/C make the field fall when the meter moves closer.`,
      },
      {
        question: r`A meter 0.50 m from a charged balloon reads 900 N/C. The balloon is rubbed until it holds four times as much charge, and the meter is carried back to 1.5 m from it. What does the meter read now?`,
        options: [r`1200 N/C`, r`400 N/C`, r`3600 N/C`, r`100 N/C`],
        correctAnswer: 1,
        explanation: r`Four times the charge gives four times the field, and three times the distance gives a ninth of it, so the reading is 900 × 4/9 = 400 N/C. 1200 N/C divides by 3 instead of 9, 3600 N/C ignores the move, and 100 N/C forgets the extra charge.`,
      },
      {
        question: r`A sensor is slid straight away from a charged balloon, from 5.0 cm to 15 cm from it. By what factor does the balloon's field at the sensor change?`,
        options: [r`It falls to one ninth of its value`, r`It falls to one third of its value`, r`It falls to one tenth of its value`, r`It falls to one sixth of its value`],
        correctAnswer: 0,
        explanation: r`The distance grows by a factor of 15/5 = 3, and an inverse-square field falls by 3² = 9, to one ninth. One third forgets the square, one tenth comes from the 10 cm difference instead of the ratio, and one sixth doubles the 3 instead of squaring it.`,
      },
      {
        question: r`A sensor reads 160 N/C near a charged pith ball. Half of the ball's charge then leaks away, and the sensor is moved to half its original distance from the ball. What does the sensor read now?`,
        options: [r`160 N/C`, r`80 N/C`, r`320 N/C`, r`640 N/C`],
        correctAnswer: 2,
        explanation: r`Halving the charge halves the field, and halving the distance multiplies it by 4, so the reading is 160 × 4/2 = 320 N/C. 160 N/C treats the distance change as linear, 80 N/C ignores the move, and 640 N/C ignores the lost charge.`,
      },
      {
        question: r`The field 10 cm from a small charged sphere is 3.0 × 10⁴ N/C. What is the field at 1.0 m from the sphere's center, along the same line?`,
        options: [r`3.0 × 10³ N/C`, r`3.0 × 10² N/C`, r`3.0 × 10¹ N/C`, r`3.0 × 10⁶ N/C`],
        correctAnswer: 1,
        explanation: r`10 cm is 0.10 m, so 1.0 m is 10 times as far and the field falls by 10² = 100, to 3.0 × 10² N/C. 3.0 × 10³ forgets the square, 3.0 × 10¹ divides by 10³ as if the field fell with r³, and 3.0 × 10⁶ multiplies instead of dividing.`,
      },
      {
        question: r`Sensor X is 0.10 m from a +2.0 nC bead, and sensor Y is 0.30 m from a separate +6.0 nC bead. How does the field at X compare with the field at Y?`,
        options: [r`E at X equals E at Y`, r`E at X is 9 times E at Y`, r`E at X is 1/3 of E at Y`, r`E at X is 3 times E at Y`],
        correctAnswer: 3,
        explanation: r`Y's bead has 3 times the charge, which triples its field, but it is 3 times as far, which divides the field by 9, so Y's field is 3/9 = 1/3 of X's and X's is 3 times Y's. Equal fields come from dividing by r instead of r², 9 times ignores the larger charge, and 1/3 inverts the ratio.`,
      },
    ],
  },
  [r`How many charges appear in a point charge's field, compared with the force between two charges?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A +2.0 nC charge is fixed 0.30 m from a +4.0 nC bead. With k = 9.0 × 10⁹ N·m²/C², which expression gives the field at the bead's location due to the fixed charge?`,
        options: [r`(9.0 × 10⁹)(4.0 × 10⁻⁹)/(0.30)²`, r`(9.0 × 10⁹)(2.0 × 10⁻⁹)/(0.30)²`, r`(9.0 × 10⁹)(2.0 × 10⁻⁹)(4.0 × 10⁻⁹)/(0.30)²`, r`(9.0 × 10⁹)(6.0 × 10⁻⁹)/(0.30)²`],
        correctAnswer: 1,
        explanation: r`The field at a point contains only the source charge, so it is k times 2.0 × 10⁻⁹ divided by 0.30 squared. Using 4.0 × 10⁻⁹ puts in the bead's charge instead of the source's, multiplying in both charges gives the force on the bead, and 6.0 × 10⁻⁹ adds the two charges.`,
      },
      {
        question: r`A student is asked for the electric field at point P due to a fixed charge, where a test bead also sits. Her answer comes out in newtons. What does that unit show about her working?`,
        options: [r`She used only the fixed charge, so she found the field`, r`She left r unsquared, so she found a field per meter`, r`She used nC, not C, so the N/C unit lost its coulomb`, r`She put in the bead's charge too, so she found a force`],
        correctAnswer: 3,
        explanation: r`k|q₁q₂|/r² with both charges has units of newtons, a force, while the field kQ/r² with one charge has units of N/C. Using only the fixed charge would have given N/C, leaving r unsquared gives N·m/C rather than N, and writing a charge in nC changes the number, not the unit.`,
      },
    ],
  },
  [r`Before using $|E| = k|Q|/r^2$, what units must the charge and the distance be in?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A +5.0 nC charge sits on a glass bead. What is the size of its electric field at a point 5.0 cm away? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`1.8 × 10⁴ N/C`, r`1.8 N/C`, r`1.8 × 10⁷ N/C`, r`9.0 × 10² N/C`],
        correctAnswer: 0,
        explanation: r`With Q = 5.0 × 10⁻⁹ C and r = 0.050 m, |E| = 45 ÷ 0.0025 = 1.8 × 10⁴ N/C. 1.8 N/C leaves r as 5.0 instead of 0.050 m, 1.8 × 10⁷ reads nC as μC, and 9.0 × 10² divides by r instead of r².`,
      },
      {
        question: r`A sharp needle tip carries +1.0 μC. What is the size of its electric field at a point 3.0 mm from the tip, treating the tip as a point charge? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`1.0 × 10³ N/C`, r`1.0 × 10⁷ N/C`, r`1.0 × 10⁹ N/C`, r`3.0 × 10⁶ N/C`],
        correctAnswer: 2,
        explanation: r`With Q = 1.0 × 10⁻⁶ C and r = 3.0 × 10⁻³ m, |E| = 9.0 × 10³ ÷ 9.0 × 10⁻⁶ = 1.0 × 10⁹ N/C. 1.0 × 10³ leaves r as 3.0 instead of converting, 1.0 × 10⁷ converts mm as if they were cm, and 3.0 × 10⁶ divides by r instead of r².`,
      },
      {
        question: r`At what distance from a +2.0 nC bead is the size of its field 2.0 × 10⁴ N/C? Give the answer in centimeters. (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`0.030 cm`, r`3.0 cm`, r`30 cm`, r`0.090 cm`],
        correctAnswer: 1,
        explanation: r`r² = k|Q|/E = 18 ÷ 2.0 × 10⁴ = 9.0 × 10⁻⁴ m², so r = 0.030 m, which is 3.0 cm. 0.030 cm keeps the number in meters but labels it centimeters, 30 cm slips a power of ten, and 0.090 cm forgets the square root.`,
      },
      {
        question: r`A sensor 10 cm from a small charged sphere reads 3.6 × 10⁵ N/C. What is the size of the sphere's charge? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`4.0 μC`, r`4.0 mC`, r`0.040 μC`, r`0.40 μC`],
        correctAnswer: 3,
        explanation: r`With r = 0.10 m, |Q| = Er²/k = 3.6 × 10⁵ × 0.010 ÷ 9.0 × 10⁹ = 4.0 × 10⁻⁷ C, which is 0.40 μC. 4.0 μC uses r instead of r², 4.0 mC leaves r as 10 instead of 0.10 m, and 0.040 μC squares 0.10 as 0.0010.`,
      },
      {
        question: r`A dust speck carries +4.0 pC (1 pC = 10⁻¹² C). What is the size of its electric field 2.0 mm away? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`9.0 × 10⁻³ N/C`, r`1.8 × 10¹ N/C`, r`9.0 × 10³ N/C`, r`9.0 × 10⁶ N/C`],
        correctAnswer: 2,
        explanation: r`kQ = 9.0 × 10⁹ × 4.0 × 10⁻¹² = 0.036, and r² = (2.0 × 10⁻³ m)² = 4.0 × 10⁻⁶ m², so |E| = 0.036 ÷ 4.0 × 10⁻⁶ = 9.0 × 10³ N/C. 9.0 × 10⁻³ leaves r as 2.0, 1.8 × 10¹ divides by r instead of r², and 9.0 × 10⁶ reads pC as nC.`,
      },
      {
        question: r`Bead A carries 1.0 nC, and point P is 2.0 cm from it. Bead B carries 1.0 μC, and point Q is 2.0 m from it. How do the sizes of the fields at P and at Q compare? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`The field at Q is 10 times the field at P`, r`The field at P is 10 times the field at Q`, r`The field at Q is 1000 times the field at P`, r`The fields at P and at Q are the same size`],
        correctAnswer: 1,
        explanation: r`At P, |E| = 9.0 ÷ (0.020)² = 2.25 × 10⁴ N/C; at Q, |E| = 9.0 × 10³ ÷ 2.0² = 2.25 × 10³ N/C, so the field at P is 10 times the field at Q. Equal fields come from ignoring every unit, 1000 times at Q from converting the charges but leaving 2.0 cm as 2.0, and 10 times at Q inverts the ratio.`,
      },
    ],
  },
  [r`What is the two-step method for the field of a point charge at a point?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Point P is 0.30 m due south of a +2.0 nC charge. Using the two-step method, what are the size and direction of the charge's field at P? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`200 N/C, pointing south`, r`200 N/C, pointing north`, r`60 N/C, pointing south`, r`60 N/C, pointing north`],
        correctAnswer: 0,
        explanation: r`Size: |E| = 18 ÷ 0.090 = 200 N/C. Direction: the source is positive, so the field points away from it, which is south at a point south of it. North points toward a positive source, and 60 N/C divides by r instead of r².`,
      },
      {
        question: r`A −8.0 nC charge sits on a light fitting, and point P is 0.40 m directly below it. What are the size and direction of the charge's field at P? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`450 N/C, downward`, r`180 N/C, upward`, r`450 N/C, upward`, r`180 N/C, downward`],
        correctAnswer: 2,
        explanation: r`Size: |E| = 9.0 × 10⁹ × 8.0 × 10⁻⁹ ÷ 0.16 = 72 ÷ 0.16 = 450 N/C. Direction: a negative source's field points toward it, which is upward from a point below it. Downward points away from a negative charge, and 180 N/C divides by r instead of r².`,
      },
      {
        question: r`A −5.0 μC charge is fixed at the origin. What are the size and direction of its field at the point x = −3.0 m on the x-axis? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`5.0 × 10³ N/C, toward −x`, r`1.5 × 10⁴ N/C, toward +x`, r`5.0 N/C, pointing toward +x`, r`5.0 × 10³ N/C, toward +x`],
        correctAnswer: 3,
        explanation: r`Size: |E| = 9.0 × 10⁹ × 5.0 × 10⁻⁶ ÷ 9.0 = 5.0 × 10³ N/C. Direction: toward the negative charge at the origin, which from x = −3.0 m is the +x direction. Toward −x points away from the charge, 1.5 × 10⁴ divides by r instead of r², and 5.0 N/C reads μC as nC.`,
      },
      {
        question: r`Point P is 3.0 cm directly above a +3.0 nC bead resting on a bench. Using the two-step method, what are the size and direction of the bead's field at P? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`3.0 × 10⁴ N/C, pointing down`, r`3.0 × 10⁴ N/C, pointing up`, r`3.0 N/C, pointing up`, r`9.0 × 10² N/C, pointing up`],
        correctAnswer: 1,
        explanation: r`Size: with r = 0.030 m, |E| = 27 ÷ 9.0 × 10⁻⁴ = 3.0 × 10⁴ N/C. Direction: away from the positive bead, which is upward at a point above it. Pointing down is toward a positive source, 3.0 N/C leaves r as 3.0 instead of 0.030 m, and 9.0 × 10² divides by r instead of r².`,
      },
      {
        question: r`A +6.4 nC charge is fixed at the origin. What are the size and direction of its field at the point (0, −0.80 m)? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`72 N/C, toward +y`, r`90 N/C, toward +y`, r`90 N/C, toward −y`, r`72 N/C, toward −y`],
        correctAnswer: 2,
        explanation: r`Size: |E| = 9.0 × 10⁹ × 6.4 × 10⁻⁹ ÷ 0.64 = 57.6 ÷ 0.64 = 90 N/C. Direction: away from the positive charge, and the point is below the origin, so the field points toward −y. Toward +y points back at the charge, and 72 N/C divides by r instead of r².`,
      },
      {
        question: r`Point P is 1.2 × 10⁻¹⁰ m to the left of an electron (charge −1.6 × 10⁻¹⁹ C). What are the size and direction of the electron's field at P? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`1.0 × 10¹¹ N/C, to the right`, r`1.0 × 10¹¹ N/C, to the left`, r`12 N/C, pointing to the right`, r`12 N/C, pointing to the left`],
        correctAnswer: 0,
        explanation: r`Size: k|Q| = 1.44 × 10⁻⁹ and r² = 1.44 × 10⁻²⁰ m², so |E| = 1.0 × 10¹¹ N/C. Direction: toward the negative electron, which is to the right from a point on its left. To the left points away from a negative charge, and 12 N/C divides by r instead of r².`,
      },
    ],
  },
  [r`How do you find the force on a charge placed in a known field?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A proton (charge +1.6 × 10⁻¹⁹ C) sits between two horizontal plates where the field is 2.5 × 10⁴ N/C, pointing straight up. What electric force acts on the proton?`,
        options: [r`4.0 × 10⁻¹⁵ N, downward`, r`6.4 × 10⁻²⁴ N, upward`, r`1.6 × 10²³ N, upward`, r`4.0 × 10⁻¹⁵ N, upward`],
        correctAnswer: 3,
        explanation: r`|F| = |q|E = 1.6 × 10⁻¹⁹ C × 2.5 × 10⁴ N/C = 4.0 × 10⁻¹⁵ N, and a positive charge is pushed along E, upward. Downward is the direction for a negative charge, 6.4 × 10⁻²⁴ divides the charge by the field, and 1.6 × 10²³ divides the field by the charge.`,
      },
      {
        question: r`In a mass spectrometer, an ion with charge +2e (e = 1.6 × 10⁻¹⁹ C) passes through a region where the electric field is 500 kN/C. What electric force acts on the ion?`,
        options: [r`1.6 × 10⁻¹³ N, along the field`, r`1.6 × 10⁻¹³ N, against the field`, r`8.0 × 10⁻¹⁴ N, along the field`, r`1.6 × 10⁻¹⁶ N, along the field`],
        correctAnswer: 0,
        explanation: r`|q| = 2 × 1.6 × 10⁻¹⁹ = 3.2 × 10⁻¹⁹ C and E = 5.0 × 10⁵ N/C, so |F| = 1.6 × 10⁻¹³ N, along the field because the ion is positive. Against the field is the direction for a negative ion, 8.0 × 10⁻¹⁴ forgets the factor of 2, and 1.6 × 10⁻¹⁶ leaves out the kilo.`,
      },
      {
        question: r`At one point in an electric field, a −3.0 nC bead feels a force F. It is replaced at that same point by a +6.0 nC bead. How does the force on the new bead compare with F?`,
        options: [r`Twice as large, in the same direction`, r`The same size, in the opposite direction`, r`Twice as large, in the opposite direction`, r`Half as large, in the opposite direction`],
        correctAnswer: 2,
        explanation: r`The field at the point is unchanged, so |F| = |q|E doubles when the size of the charge goes from 3.0 to 6.0 nC, and the change of sign reverses the push. The same direction ignores the sign, the same size ignores the larger charge, and half as large inverts the ratio.`,
      },
      {
        question: r`In a gel, a protein carrying a net charge of −5e (e = 1.6 × 10⁻¹⁹ C) sits where the electric field is 4.0 × 10⁴ N/C, pointing to the left. What electric force acts on the protein?`,
        options: [r`3.2 × 10⁻¹⁴ N, to the left`, r`3.2 × 10⁻¹⁴ N, to the right`, r`6.4 × 10⁻¹⁵ N, to the right`, r`2.0 × 10⁻²³ N, to the right`],
        correctAnswer: 1,
        explanation: r`|q| = 5 × 1.6 × 10⁻¹⁹ = 8.0 × 10⁻¹⁹ C, so |F| = |q|E = 8.0 × 10⁻¹⁹ × 4.0 × 10⁴ = 3.2 × 10⁻¹⁴ N, and a negative charge is pushed against E, to the right. To the left ignores the sign, 6.4 × 10⁻¹⁵ uses one e instead of five, and 2.0 × 10⁻²³ divides the charge by the field.`,
      },
      {
        question: r`A small bead carrying −2.5 μC hangs where the electric field is 400 N/C, pointing south. What electric force acts on the bead?`,
        options: [r`1.0 × 10⁻³ N, toward the north`, r`1.0 × 10⁻³ N, toward the south`, r`1.0 N, pointing toward the north`, r`6.3 × 10⁻⁹ N, toward the north`],
        correctAnswer: 0,
        explanation: r`|F| = |q|E = 2.5 × 10⁻⁶ C × 400 N/C = 1.0 × 10⁻³ N, and a negative charge is pushed against E, so north. South forgets the sign, 1.0 N reads μC as mC, and 6.3 × 10⁻⁹ divides the charge by the field.`,
      },
      {
        question: r`An electron (charge −1.6 × 10⁻¹⁹ C) is between two plates where the electric field is 3.0 × 10³ V/m, pointing down. What electric force acts on the electron?`,
        options: [r`4.8 × 10⁻¹⁶ N, downward`, r`5.3 × 10⁻²³ N, upward`, r`1.9 × 10²² N, upward`, r`4.8 × 10⁻¹⁶ N, upward`],
        correctAnswer: 3,
        explanation: r`A V/m is the same as a N/C, so |F| = |q|E = 1.6 × 10⁻¹⁹ × 3.0 × 10³ = 4.8 × 10⁻¹⁶ N, and the negative electron is pushed against E, upward. Downward ignores the sign, 5.3 × 10⁻²³ divides the charge by the field, and 1.9 × 10²² divides the field by the charge.`,
      },
    ],
  },
  [r`How do you find the field at a point from the measured force on a test charge?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A −4.0 nC probe at point P feels an electric force of 2.0 × 10⁻⁵ N toward the north. What is the electric field at P?`,
        options: [r`5.0 × 10³ N/C, toward the north`, r`5.0 × 10³ N/C, toward the south`, r`8.0 × 10⁻¹⁴ N/C, toward the south`, r`2.0 × 10⁻⁴ N/C, toward the south`],
        correctAnswer: 1,
        explanation: r`E = F/|q| = 2.0 × 10⁻⁵ N ÷ 4.0 × 10⁻⁹ C = 5.0 × 10³ N/C, and for a negative probe the field points opposite the force, south. North copies the force's direction, 8.0 × 10⁻¹⁴ multiplies force by charge, and 2.0 × 10⁻⁴ divides the charge by the force.`,
      },
      {
        question: r`A +3.0 μC bead hung from a thread feels an electric force of 0.090 N, pointing downward. What is the electric field at the bead?`,
        options: [r`3.0 × 10⁴ N/C, upward`, r`30 N/C, downward`, r`2.7 × 10⁻⁷ N/C, downward`, r`3.0 × 10⁴ N/C, downward`],
        correctAnswer: 3,
        explanation: r`E = F/|q| = 0.090 N ÷ 3.0 × 10⁻⁶ C = 3.0 × 10⁴ N/C, and for a positive charge the field points the same way as the force, downward. Upward reverses it as if the bead were negative, 30 N/C reads μC as mC, and 2.7 × 10⁻⁷ multiplies force by charge.`,
      },
      {
        question: r`A dust grain carrying three extra electrons (e = 1.6 × 10⁻¹⁹ C) feels an electric force of 9.6 × 10⁻¹⁶ N, straight up. What is the electric field at the grain?`,
        options: [r`2.0 × 10³ N/C, downward`, r`2.0 × 10³ N/C, upward`, r`6.0 × 10³ N/C, downward`, r`6.0 × 10³ N/C, upward`],
        correctAnswer: 0,
        explanation: r`The grain's charge is −3e = −4.8 × 10⁻¹⁹ C, so E = F/|q| = 9.6 × 10⁻¹⁶ ÷ 4.8 × 10⁻¹⁹ = 2.0 × 10³ N/C, pointing opposite the force, downward. Upward copies the force's direction, and 6.0 × 10³ N/C divides by one electron's charge instead of three.`,
      },
      {
        question: r`A −0.20 μC bead feels an electric force of 3.0 mN, pointing east. What is the electric field at the bead?`,
        options: [r`1.5 × 10⁴ N/C, toward the east`, r`15 N/C, pointing toward the west`, r`1.5 × 10⁴ N/C, toward the west`, r`1.5 × 10⁷ N/C, toward the west`],
        correctAnswer: 2,
        explanation: r`With F = 3.0 × 10⁻³ N and |q| = 2.0 × 10⁻⁷ C, E = F/|q| = 1.5 × 10⁴ N/C, pointing opposite the force on the negative bead, so west. East copies the force's direction, 15 N/C reads μC as mC, and 1.5 × 10⁷ leaves the force as 3.0 N.`,
      },
      {
        question: r`Probe 1, carrying +2.0 nC, feels a force F toward the east at point P. Probe 2, carrying −6.0 nC, feels a force 3F toward the west at point Q. How does the field at Q compare with the field at P?`,
        options: [r`Q's field is 3 times P's, and points west`, r`The same size, with P's east and Q's west`, r`The same size, and both of them point east`, r`Q's field is 3 times P's, and points east`],
        correctAnswer: 2,
        explanation: r`At P, E = F/(2.0 nC), pointing east with the force on the positive probe. At Q, E = 3F/(6.0 nC) = F/(2.0 nC), pointing opposite the force on the negative probe, which is east, so the fields match. Three times forgets to divide by the larger charge, and west at Q copies the force's direction.`,
      },
      {
        question: r`An alpha particle (charge +2e, with e = 1.6 × 10⁻¹⁹ C) feels an electric force of 6.4 × 10⁻¹⁴ N toward a detector. What is the electric field at the particle?`,
        options: [r`2.0 × 10⁵ N/C, toward the detector`, r`2.0 × 10⁵ N/C, away from the detector`, r`4.0 × 10⁵ N/C, toward the detector`, r`5.0 × 10⁻⁶ N/C, toward the detector`],
        correctAnswer: 0,
        explanation: r`|q| = 3.2 × 10⁻¹⁹ C, so E = F/|q| = 6.4 × 10⁻¹⁴ ÷ 3.2 × 10⁻¹⁹ = 2.0 × 10⁵ N/C, pointing with the force because the particle is positive. Away from the detector treats it as negative, 4.0 × 10⁵ uses e instead of 2e, and 5.0 × 10⁻⁶ divides the charge by the force.`,
      },
    ],
  },
  [r`How do you find a source charge from the field it makes at a known distance?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A sensor 0.20 m from a small charged sphere reads 4500 N/C, pointing toward the sphere. What charge does the sphere carry? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`+20 nC`, r`−100 nC`, r`−20 nC`, r`+100 nC`],
        correctAnswer: 2,
        explanation: r`|Q| = Er²/k = 4500 × 0.040 ÷ 9.0 × 10⁹ = 180 ÷ 9.0 × 10⁹ = 2.0 × 10⁻⁸ C, and a field pointing toward the source means it is negative, so −20 nC. The positive answers get the sign backward, and 100 nC uses r instead of r².`,
      },
      {
        question: r`A field probe 5.0 cm from a small charged ball reads 1.8 × 10⁷ N/C, directed away from the ball. What charge does the ball carry? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`−5.0 μC`, r`+5.0 μC`, r`+100 μC`, r`+0.050 C`],
        correctAnswer: 1,
        explanation: r`With r = 0.050 m, |Q| = Er²/k = 1.8 × 10⁷ × 2.5 × 10⁻³ ÷ 9.0 × 10⁹ = 5.0 × 10⁻⁶ C, and a field pointing away means a positive source, so +5.0 μC. The negative answer reverses the sign rule, 100 μC uses r instead of r², and 0.050 C leaves r as 5.0 instead of 0.050 m.`,
      },
      {
        question: r`Treat the dome of a Van de Graaff generator as a point charge at its center. At 1.0 m from the center the field is 3.6 × 10⁴ N/C, pointing away from the dome. What is the dome's charge? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`−4.0 μC`, r`+4.0 nC`, r`+3.2 × 10¹⁴ C`, r`+4.0 μC`],
        correctAnswer: 3,
        explanation: r`|Q| = Er²/k = 3.6 × 10⁴ × 1.0 ÷ 9.0 × 10⁹ = 4.0 × 10⁻⁶ C, and a field pointing away from the source means it is positive, so +4.0 μC. The negative answer reverses the sign rule, +4.0 nC slips three powers of ten, and 3.2 × 10¹⁴ C multiplies by k instead of dividing.`,
      },
      {
        question: r`At 0.10 m from small sphere A, A's field has size E. At 0.30 m from small sphere B, B's field has the same size E. How does B's charge compare with A's?`,
        options: [r`B's charge is 9 times A's`, r`B's charge is 3 times A's`, r`A's charge is 9 times B's`, r`A's and B's charges are equal`],
        correctAnswer: 0,
        explanation: r`|Q| = Er²/k, so with the same E the charge grows with r²: B is 3 times as far, so its charge is 3² = 9 times A's. 3 times forgets the square, A being 9 times larger inverts the ratio, and equal charges ignore the different distances.`,
      },
      {
        question: r`A charged group on a protein, treated as a point charge in a vacuum, makes a field of 7.2 × 10⁸ N/C pointing toward it at a point 2.0 nm away. What is its charge? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`+3.2 × 10⁻¹⁹ C`, r`−3.2 × 10⁻¹⁹ C`, r`−1.6 × 10⁻¹⁰ C`, r`−3.2 × 10⁻¹³ C`],
        correctAnswer: 1,
        explanation: r`With r = 2.0 × 10⁻⁹ m, r² = 4.0 × 10⁻¹⁸ m², so |Q| = 7.2 × 10⁸ × 4.0 × 10⁻¹⁸ ÷ 9.0 × 10⁹ = 3.2 × 10⁻¹⁹ C, and a field pointing toward the group means it is negative (about −2e). The positive answer reverses the sign rule, 1.6 × 10⁻¹⁰ uses r instead of r², and 3.2 × 10⁻¹³ reads nm as μm.`,
      },
      {
        question: r`A charged balloon hangs 1.5 m directly above a field sensor, which reads 400 N/C pointing straight up. Treating the balloon as a point charge, what charge does it carry? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`+100 nC`, r`−67 nC`, r`+67 nC`, r`−100 nC`],
        correctAnswer: 3,
        explanation: r`|Q| = Er²/k = 400 × 2.25 ÷ 9.0 × 10⁹ = 900 ÷ 9.0 × 10⁹ = 1.0 × 10⁻⁷ C, or 100 nC. The field points up, toward the balloon above, so the balloon is negative: −100 nC. The positive answers get the sign backward, and 67 nC uses r instead of r².`,
      },
    ],
  },
  [r`The distance from a point charge is multiplied by $n$. What happens to the field, and how do you go the other way?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A sensor 5.0 cm from a charged bead reads a field E. How far from the bead, along the same line, must it be moved to read E/36?`,
        options: [r`30 cm`, r`180 cm`, r`11 cm`, r`0.83 cm`],
        correctAnswer: 0,
        explanation: r`A field 36 times weaker needs a distance √36 = 6 times larger, so 6 × 5.0 cm = 30 cm. 180 cm multiplies by 36 instead of its square root, 11 cm adds 6 cm instead of multiplying by 6, and 0.83 cm divides by 6 as if the sensor moved closer.`,
      },
      {
        question: r`A sensor 12 cm from a charged sphere reads a field E. At what distance from the sphere, along the same line, does it read 4E?`,
        options: [r`3.0 cm`, r`24 cm`, r`6.0 cm`, r`48 cm`],
        correctAnswer: 2,
        explanation: r`A field 4 times stronger needs the distance divided by √4 = 2, so 12 cm ÷ 2 = 6.0 cm. 3.0 cm divides by 4 instead of its square root, and 24 cm and 48 cm move the sensor away, which would weaken the field.`,
      },
      {
        question: r`A sensor near a small charged bead reads 2000 N/C. It is then moved, along the same line, to 5 times its original distance from the bead. What does it read now?`,
        options: [r`400 N/C`, r`16 N/C`, r`50,000 N/C`, r`80 N/C`],
        correctAnswer: 3,
        explanation: r`Multiplying the distance by 5 divides the field by 5² = 25, so 2000 ÷ 25 = 80 N/C. 400 N/C divides by 5 instead of 25, 16 N/C divides by 5³ = 125, and 50,000 N/C multiplies by 25 instead of dividing.`,
      },
      {
        question: r`A sensor 3.0 mm from a charged needle tip reads a field E. Treating the tip as a point charge, where along the same line does the sensor read E/100?`,
        options: [r`30 cm from the tip`, r`3.0 cm from the tip`, r`0.30 mm from the tip`, r`300 cm from the tip`],
        correctAnswer: 1,
        explanation: r`A field 100 times weaker needs a distance √100 = 10 times larger: 10 × 3.0 mm = 30 mm, which is 3.0 cm. 30 cm multiplies by 100 instead of 10, 0.30 mm divides by 10 as if moving closer, and 300 cm multiplies by 1000.`,
      },
      {
        question: r`The field 0.20 m from a small charged sphere is 800 N/C. At what distance from the sphere, on the same line, is its field 50 N/C?`,
        options: [r`3.2 m`, r`0.40 m`, r`0.050 m`, r`0.80 m`],
        correctAnswer: 3,
        explanation: r`The field falls by 800/50 = 16, so the distance grows by √16 = 4, to 4 × 0.20 m = 0.80 m. 3.2 m multiplies by 16 instead of 4, 0.40 m multiplies by 2, and 0.050 m divides by 4 as if the sensor moved closer.`,
      },
      {
        question: r`A sensor reads 480 N/C at 0.25 m from a charged bead. It is then carried, along the same line, to 1.0 m from the bead. What does it read there?`,
        options: [r`30 N/C`, r`120 N/C`, r`7.5 N/C`, r`60 N/C`],
        correctAnswer: 0,
        explanation: r`The distance grows by 1.0/0.25 = 4, so the field falls by 4² = 16: 480 ÷ 16 = 30 N/C. 120 N/C divides by 4 instead of 16, 7.5 N/C divides by 4³ = 64, and 60 N/C divides by 8, doubling the 4 instead of squaring it.`,
      },
    ],
  },
  [r`When working backward from a force on a NEGATIVE test charge, what is the common trap?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A −5 nC probe at point P is pushed toward the west. It is swapped for a +5 nC probe at the same point. Which way is the new probe pushed, and which way does the field at P point?`,
        options: [r`Pushed west, and the field points west`, r`Pushed east, and the field points east`, r`Pushed east, and the field points west`, r`Pushed west, and the field points east`],
        correctAnswer: 1,
        explanation: r`A push to the west on a negative probe means the field points east, opposite the force. A positive probe is pushed along the field, so it goes east too. Taking the first push as the field's direction gives west for the field, and the field never points opposite the push on a positive probe.`,
      },
      {
        question: r`A student finds the field at P from the force on a −3.0 nC probe. She divides the force, 6.0 × 10⁻⁶ N pointing up, by 3.0 nC and writes "2000 N/C, upward". What, if anything, is wrong?`,
        options: [r`The size is right, and so is the upward direction`, r`The field should be written as −2000 N/C, upward`, r`The size is right, but the field points downward`, r`The size is wrong: it should be 5.0 × 10⁻⁴ N/C`],
        correctAnswer: 2,
        explanation: r`Dividing 6.0 × 10⁻⁶ N by 3.0 × 10⁻⁹ C correctly gives 2000 N/C, but the force on a negative probe points against the field, so the field points downward. Keeping upward is the common trap, a field's size is never negative, and 5.0 × 10⁻⁴ divides the charge by the force.`,
      },
    ],
  },
}
