import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part 4 of `mcat-es3` (the mcat-es3 video
 * deck), keyed by the card's exact front text (the card's first question is in
 * the set's own check file). calc cards: 6 more; concept cards: 2 more.
 * Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  // Video 7
  [r`What symbol stands for kinetic energy, and what is its SI unit?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A data table for an electron beam lists four quantities, each with the value 2.5 but in different units. Which one is the beam electrons' kinetic energy?`,
        options: [r`2.5 kV`, r`2.5 keV`, r`2.5 N/C`, r`2.5 V/m`],
        correctAnswer: 1,
        explanation: r`Kinetic energy is an energy, written in joules or, for charged particles, in electron-volts, so 2.5 keV is the kinetic energy. 2.5 kV is a potential difference, the beam's accelerating voltage, which is easy to confuse with keV. N/C and V/m are both units of electric field strength, not energy.`,
      },
      {
        question: r`A proton's kinetic energy is measured as 4.8 × 10⁻¹⁷ J. A data sheet lists all energies in electron-volts. Which entry belongs on the sheet? (1 eV = 1.6 × 10⁻¹⁹ J)`,
        options: [r`7.7 × 10⁻³⁶ eV`, r`300 V`, r`3.0 eV`, r`300 eV`],
        correctAnswer: 3,
        explanation: r`To go from joules to electron-volts, divide by 1.6 × 10⁻¹⁹: 4.8 × 10⁻¹⁷ / 1.6 × 10⁻¹⁹ = 300 eV. 7.7 × 10⁻³⁶ eV multiplies instead of dividing. 300 V has the right number but the unit of potential, not energy, and 3.0 eV slips two powers of ten in the division.`,
      },
    ],
  },
  [r`Write energy conservation for a charge when only electric forces do work.`]: {
    kind: 'calc',
    more: [
      {
        question: r`At one point in a vacuum tube, an electron has 40 eV of kinetic energy and −30 eV of electric potential energy. It reaches the screen with 90 eV of kinetic energy, with only electric forces acting. What is its electric potential energy at the screen?`,
        options: [r`+80 eV`, r`−160 eV`, r`−80 eV`, r`+20 eV`],
        correctAnswer: 2,
        explanation: r`KE + U stays constant: 40 + (−30) = +10 eV, so at the screen U = 10 − 90 = −80 eV. +80 eV drops the sign, and −160 eV adds every number with a minus sign. +20 eV comes from 90 − 40 − 30, which mixes up which energies sit on which side of the equation.`,
      },
      {
        question: r`In an accelerator, a proton passes point P, where its electric potential energy is 7.0 × 10⁻¹⁸ J. Later, at point Q, its potential energy is 2.0 × 10⁻¹⁸ J and its kinetic energy is 9.0 × 10⁻¹⁸ J. Only electric forces act. What was its kinetic energy at P?`,
        options: [r`4.0 × 10⁻¹⁸ J`, r`1.4 × 10⁻¹⁷ J`, r`1.8 × 10⁻¹⁷ J`, r`2.0 × 10⁻¹⁸ J`],
        correctAnswer: 0,
        explanation: r`$\text{KE}_P$ + $U_P$ = $\text{KE}_Q$ + $U_Q$, so $\text{KE}_P$ = 9.0 + 2.0 − 7.0 = 4.0 × 10⁻¹⁸ J. 1.4 × 10⁻¹⁷ J swaps the two potential energies, and 1.8 × 10⁻¹⁷ J adds all three numbers. 2.0 × 10⁻¹⁸ J subtracts the potential energy at P but forgets to add the one at Q.`,
      },
      {
        question: r`In a Millikan-style chamber, a charged oil drop starts with 2.0 μJ of kinetic energy. At a later point it has 8.0 μJ of kinetic energy and 1.0 μJ of electric potential energy, with only electric forces doing work. What was its electric potential energy at the start?`,
        options: [r`5.0 μJ`, r`11 μJ`, r`−7.0 μJ`, r`7.0 μJ`],
        correctAnswer: 3,
        explanation: r`$\text{KE}_i$ + $U_i$ = $\text{KE}_f$ + $U_f$, so $U_i$ = 8.0 + 1.0 − 2.0 = 7.0 μJ: the drop gained 6.0 μJ of kinetic energy while its potential energy fell by 6.0 μJ. 5.0 μJ subtracts the final potential energy instead of adding it, and 11 μJ adds all three numbers. −7.0 μJ has the right size but the wrong sign.`,
      },
      {
        question: r`An alpha particle in a detector has 2.0 keV of kinetic energy at point A, where its electric potential energy is 5.0 keV. At point B its electric potential energy is 1500 eV. With only electric forces acting, what is its kinetic energy at B?`,
        options: [r`8.5 keV`, r`5.5 keV`, r`3.5 keV`, r`0.5 keV`],
        correctAnswer: 1,
        explanation: r`Put everything in keV: 1500 eV = 1.5 keV. The total is 2.0 + 5.0 = 7.0 keV, so $\text{KE}_B$ = 7.0 − 1.5 = 5.5 keV. 8.5 keV adds the potential energy at B instead of subtracting it, 3.5 keV forgets the starting kinetic energy, and 0.5 keV forgets the starting potential energy.`,
      },
      {
        question: r`An ion in a vacuum starts with 1.0 μJ of kinetic energy. Between two points its electric potential energy falls by 3.0 μJ, and only electric forces act. By what factor does its kinetic energy grow?`,
        options: [r`4 times as large`, r`3 times as large`, r`2 times as large`, r`1/4 as large`],
        correctAnswer: 0,
        explanation: r`The 3.0 μJ of potential energy lost becomes kinetic energy, so KE goes from 1.0 to 1.0 + 3.0 = 4.0 μJ, which is 4 times as large. "3 times" compares the gain with the start instead of the new total with the start. "2 times" is the factor for the speed, √4, not the energy, and "1/4" turns the ratio upside down.`,
      },
      {
        question: r`In a simulation with only electric forces, a Cl⁻ ion starts with 6.0 × 10⁻²¹ J of kinetic energy and 2.0 × 10⁻²¹ J of electric potential energy. At its final position its potential energy is 5.0 × 10⁻²¹ J. What is its kinetic energy there?`,
        options: [r`9.0 × 10⁻²¹ J`, r`1.3 × 10⁻²⁰ J`, r`3.0 × 10⁻²¹ J`, r`1.0 × 10⁻²¹ J`],
        correctAnswer: 2,
        explanation: r`The total is 6.0 + 2.0 = 8.0 × 10⁻²¹ J, so the final kinetic energy is 8.0 − 5.0 = 3.0 × 10⁻²¹ J: the ion slowed as its potential energy rose. 9.0 × 10⁻²¹ J flips the signs of both potential energies, and 1.3 × 10⁻²⁰ J adds all three. 1.0 × 10⁻²¹ J forgets the starting potential energy.`,
      },
    ],
  },
  [r`How is a charge's change in kinetic energy related to the potential difference it crosses?`]: {
    kind: 'calc',
    more: [
      {
        question: r`In a photomultiplier tube, an electron moves from an electrode at −120 V to the next electrode at +30 V, with only the electric force acting. What is the change in its kinetic energy?`,
        options: [r`−150 eV`, r`+90 eV`, r`+150 eV`, r`−90 eV`],
        correctAnswer: 2,
        explanation: r`ΔV = 30 − (−120) = +150 V, so ΔKE = −qΔV = −(−e)(+150 V) = +150 eV: a negative charge speeds up toward higher potential. −150 eV drops one of the two minus signs. +90 eV and −90 eV subtract 30 from 120 instead of finding the full difference between −120 V and +30 V.`,
      },
      {
        question: r`An alpha particle (charge +2e) loses 90 eV of kinetic energy as it moves from point X to point Y, with only the electric force acting. What is the potential difference $V_Y$ − $V_X$?`,
        options: [r`+90 V`, r`−45 V`, r`+180 V`, r`+45 V`],
        correctAnswer: 3,
        explanation: r`ΔKE = −qΔV, so ΔV = −ΔKE/q = −(−90 eV)/(2e) = +45 V: a positive charge slows when it moves to higher potential. −45 V loses the minus sign in ΔKE = −qΔV. +90 V forgets the double charge, and +180 V multiplies by the charge instead of dividing.`,
      },
      {
        question: r`In an electrostatic paint sprayer, a paint droplet carrying +3.0 μC moves from a point at 500 V to a point at 200 V. With only the electric force acting, what is the change in its kinetic energy?`,
        options: [r`+9.0 × 10⁻⁴ J`, r`−9.0 × 10⁻⁴ J`, r`+2.1 × 10⁻³ J`, r`+9.0 × 10² J`],
        correctAnswer: 0,
        explanation: r`ΔV = 200 − 500 = −300 V, so ΔKE = −qΔV = −(3.0 × 10⁻⁶)(−300) = +9.0 × 10⁻⁴ J. −9.0 × 10⁻⁴ J drops the minus sign in the formula. +2.1 × 10⁻³ J uses the sum of the potentials, 700 V, and +9.0 × 10² J forgets that the charge is in microcoulombs.`,
      },
      {
        question: r`In an air purifier, a charged dust particle moves from a point at +100 V to a point at +400 V, and its kinetic energy rises by 6.0 × 10⁻⁶ J, with only the electric force acting. What is its charge?`,
        options: [r`+2.0 × 10⁻⁸ C`, r`−2.0 × 10⁻⁸ C`, r`−1.8 × 10⁻³ C`, r`−1.5 × 10⁻⁸ C`],
        correctAnswer: 1,
        explanation: r`ΔV = +300 V and ΔKE = −qΔV, so q = −ΔKE/ΔV = −(6.0 × 10⁻⁶ J)/(300 V) = −2.0 × 10⁻⁸ C: only a negative charge speeds up toward higher potential. +2.0 × 10⁻⁸ C misses that sign. −1.8 × 10⁻³ C multiplies by the voltage instead of dividing, and −1.5 × 10⁻⁸ C divides by the final potential instead of the change.`,
      },
      {
        question: r`In a vacuum, ion X (charge +e) and ion Y (charge −3e) each move from a point at 0 V to a point at −20 V, with only electric forces acting. What happens to their kinetic energies?`,
        options: [
          r`X gains 20 eV; Y gains 60 eV`,
          r`X loses 20 eV; Y gains 60 eV`,
          r`X gains 20 eV; Y loses 60 eV`,
          r`X gains 20 eV; Y loses 20 eV`,
        ],
        correctAnswer: 2,
        explanation: r`ΔV = −20 V. For X, ΔKE = −(+e)(−20 V) = +20 eV; for Y, ΔKE = −(−3e)(−20 V) = −60 eV, so the positive ion speeds up toward lower V and the negative one slows. Both ions gaining, or X losing, gets the sign of q or of ΔV wrong. Y losing only 20 eV forgets its triple charge.`,
      },
      {
        question: r`In a section of a linear accelerator, a proton moves from a point at +1.5 kV to a point at +0.30 kV, with only the electric force acting. What is the change in its kinetic energy? (e = 1.6 × 10⁻¹⁹ C)`,
        options: [r`−1.9 × 10⁻¹⁶ J`, r`+2.9 × 10⁻¹⁶ J`, r`+1.9 × 10⁻¹⁹ J`, r`+1.9 × 10⁻¹⁶ J`],
        correctAnswer: 3,
        explanation: r`ΔV = 300 − 1500 = −1200 V, so ΔKE = −eΔV = +1200 eV = 1200 × 1.6 × 10⁻¹⁹ ≈ +1.9 × 10⁻¹⁶ J. −1.9 × 10⁻¹⁶ J drops the minus sign. +2.9 × 10⁻¹⁶ J uses the sum of the potentials, 1800 V, and +1.9 × 10⁻¹⁹ J treats 1.2 kV as 1.2 V.`,
      },
    ],
  },
  [r`How much kinetic energy does a charge gain crossing a potential difference from rest?`]: {
    kind: 'calc',
    more: [
      {
        question: r`In a dental X-ray tube, electrons leave the filament at rest and are accelerated through 35 kV. What kinetic energy does each electron have when it reaches the target?`,
        options: [r`35 eV`, r`35 keV`, r`17.5 keV`, r`3.5 keV`],
        correctAnswer: 1,
        explanation: r`KE = |q||ΔV| = e × 35,000 V = 35,000 eV = 35 keV. 35 eV forgets that the voltage is in kilovolts, and 3.5 keV slips a power of ten. 17.5 keV puts a stray factor of ½ in front, as if KE = ½|q||ΔV|.`,
      },
      {
        question: r`A negative-ion analyzer draws sulfate ions, SO₄²⁻, out of a source at rest toward a grid held 250 V above the source. How many joules of kinetic energy does each ion carry at the grid? (e = 1.6 × 10⁻¹⁹ C)`,
        options: [r`4.0 × 10⁻¹⁷ J`, r`−8.0 × 10⁻¹⁷ J`, r`8.0 × 10⁻¹⁷ J`, r`1.6 × 10⁻¹⁶ J`],
        correctAnswer: 2,
        explanation: r`KE = |q||ΔV| = 2 × 250 = 500 eV, and 500 × 1.6 × 10⁻¹⁹ = 8.0 × 10⁻¹⁷ J. 4.0 × 10⁻¹⁷ J forgets the double charge. A kinetic energy gained from rest cannot be negative, so −8.0 × 10⁻¹⁷ J carries the ion's sign into a size. 1.6 × 10⁻¹⁶ J counts the factor of 2 twice.`,
      },
      {
        question: r`An unknown ion starts from rest, crosses a potential difference of 800 V, and arrives with 2400 eV of kinetic energy. What is the size of its charge?`,
        options: [r`|q| = e/3`, r`|q| = e`, r`|q| = 1600e`, r`|q| = 3e`],
        correctAnswer: 3,
        explanation: r`KE = |q||ΔV|, so |q| = 2400 eV / 800 V = 3e. |q| = e/3 divides the voltage by the energy. |q| = e assumes every ion is singly charged, which would give only 800 eV, and 1600e subtracts the voltage from the energy instead of dividing.`,
      },
      {
        question: r`Ion A (charge +e) is accelerated from rest through 2000 V. Ion B (charge +4e) is accelerated from rest through 500 V. How do their kinetic energies compare?`,
        options: [
          r`Equal: 2000 eV for each ion`,
          r`B has 4 times as much as A`,
          r`A has 4 times as much as B`,
          r`B has 16 times as much as A`,
        ],
        correctAnswer: 0,
        explanation: r`KE = |q||ΔV|: A gains (e)(2000 V) = 2000 eV and B gains (4e)(500 V) = 2000 eV, so they are equal. "B has 4 times as much" looks only at the charges, and "A has 4 times as much" looks only at the voltages. "16 times" squares the charge ratio.`,
      },
      {
        question: r`A Van de Graaff accelerator must give protons 2.5 MeV of kinetic energy, starting from rest. What potential difference must it provide? (1 MeV = 10⁶ eV, e = 1.6 × 10⁻¹⁹ C)`,
        options: [r`2.5 V`, r`4.0 × 10⁻¹³ V`, r`2.5 × 10⁶ V`, r`1.25 × 10⁶ V`],
        correctAnswer: 2,
        explanation: r`For a charge e, each volt gives 1 eV, so 2.5 MeV = 2.5 × 10⁶ eV needs 2.5 × 10⁶ V. 2.5 V drops the mega. 4.0 × 10⁻¹³ V multiplies by e instead of dividing the energy by the charge, and 1.25 × 10⁶ V halves the answer, as if KE = ½|q||ΔV|.`,
      },
      {
        question: r`In a mass spectrometer, a singly charged protein ion starts from rest and is accelerated through 20 kV. What kinetic energy does it gain, in joules? (e = 1.6 × 10⁻¹⁹ C)`,
        options: [r`3.2 × 10⁻¹⁸ J`, r`1.6 × 10⁻¹⁵ J`, r`1.3 × 10²³ J`, r`3.2 × 10⁻¹⁵ J`],
        correctAnswer: 3,
        explanation: r`KE = |q||ΔV| = (1.6 × 10⁻¹⁹)(2.0 × 10⁴) = 3.2 × 10⁻¹⁵ J. 3.2 × 10⁻¹⁸ J treats 20 kV as 20 V. 1.6 × 10⁻¹⁵ J halves the answer with a stray ½, and 1.3 × 10²³ J divides the voltage by the charge.`,
      },
    ],
  },
  [r`Does a wider gap at the same voltage give a charge more kinetic energy?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Two accelerators each give the same kind of ion, starting from rest, the same kinetic energy. Accelerator X has a 2.0 cm gap between its plates, and accelerator Y has a 10 cm gap. What must be true?`,
        options: [
          r`Y has 5 times the voltage of X`,
          r`X has 5 times the voltage of Y`,
          r`Both have the same voltage across them`,
          r`Both have the same field between their plates`,
        ],
        correctAnswer: 2,
        explanation: r`The kinetic energy gained is |q||ΔV|, which depends only on the voltage, so the same energy for the same ion means the same voltage, whatever the gap. The gap would matter only if the field set the energy, which is the reasoning behind both "5 times the voltage" answers. With equal voltages, X's field is 5 times Y's, so the fields are not the same.`,
      },
      {
        question: r`An electron starts from rest at one plate and crosses to the other. Which single change would give it more kinetic energy on arrival?`,
        options: [
          r`Widening the gap at the same voltage`,
          r`Narrowing the gap at the same voltage`,
          r`Using larger plates at the same voltage`,
          r`Raising the voltage across the plates`,
        ],
        correctAnswer: 3,
        explanation: r`The kinetic energy gained is eΔV, so only a larger voltage gives more. Widening the gap weakens the field but lengthens the push, and narrowing it does the reverse, so the work stays eΔV either way. Larger plates at the same voltage change neither the potential difference nor the energy.`,
      },
    ],
  },
  [r`Which way does a positive charge speed up, and which way does a negative charge speed up?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A small charged particle is released from rest at a point where the potential is +20 V. It moves off toward a point where the potential is +80 V, with only the electric force acting. What is the sign of its charge?`,
        options: [
          r`Negative, since it speeds up toward higher V`,
          r`Positive, since it speeds up toward higher V`,
          r`Positive, since V pushes charges uphill`,
          r`Either sign, since only the size of ΔV matters`,
        ],
        correctAnswer: 0,
        explanation: r`A charge released from rest speeds up in the direction that lowers its potential energy qV. Moving toward higher V lowers qV only when q is negative, so the particle is negative. A positive charge would move toward lower V instead, and the sign cannot be "either", because the direction of motion picks it out.`,
      },
      {
        question: r`An electron leaves a plate at 0 V with 20 eV of kinetic energy, heading straight toward a plate at −30 V. The potential falls steadily between the plates, and only the electric force acts. What happens to the electron?`,
        options: [
          r`It reaches the far plate with 10 eV left`,
          r`It stops at the −20 V point and turns back`,
          r`It reaches the far plate with 50 eV`,
          r`It speeds up and hits the far plate`,
        ],
        correctAnswer: 1,
        explanation: r`A negative charge slows when it moves toward lower V, losing 1 eV for every volt. Its 20 eV is used up after a 20 V drop, so it stops at the −20 V point and turns back. Reaching the plate would take 30 eV, so "10 eV left" subtracts the wrong way, and both "50 eV" and "speeds up" treat the electron as if it were positive.`,
      },
    ],
  },
  [r`Write the speed of a charge accelerated from rest through a potential difference.`]: {
    kind: 'calc',
    more: [
      {
        question: r`In an electron-beam welder, electrons start from rest and are accelerated through 2.5 kV. About how fast are they moving? (e = 1.6 × 10⁻¹⁹ C, $m_e$ = 9.1 × 10⁻³¹ kg)`,
        options: [r`8.8 × 10¹⁴ m/s`, r`2.1 × 10⁷ m/s`, r`9.4 × 10⁵ m/s`, r`3.0 × 10⁷ m/s`],
        correctAnswer: 3,
        explanation: r`v = √(2eΔV/m) = √(2 × 1.6 × 10⁻¹⁹ × 2500 / 9.1 × 10⁻³¹) = √(8.8 × 10¹⁴) ≈ 3.0 × 10⁷ m/s. 8.8 × 10¹⁴ m/s forgets the square root, and 2.1 × 10⁷ m/s drops the 2. 9.4 × 10⁵ m/s uses 2.5 V instead of 2500 V.`,
      },
      {
        question: r`An ion thruster accelerates ions of mass 4.0 × 10⁻²⁶ kg and charge +1.6 × 10⁻¹⁹ C from rest. What accelerating voltage gives them an exhaust speed of 2.0 × 10⁵ m/s?`,
        options: [r`10,000 V`, r`5000 V`, r`0.025 V`, r`2500 V`],
        correctAnswer: 1,
        explanation: r`Rearranging ½mv² = |q||ΔV| gives ΔV = mv²/(2|q|) = (4.0 × 10⁻²⁶)(4.0 × 10¹⁰)/(3.2 × 10⁻¹⁹) = 5000 V. 10,000 V drops the 2, and 2500 V divides by 2 twice. 0.025 V forgets to square the speed.`,
      },
      {
        question: r`In a time-of-flight mass spectrometer, a singly charged ion (charge 1.6 × 10⁻¹⁹ C) starts from rest, crosses 500 V and reaches 1.0 × 10⁵ m/s. What is its mass?`,
        options: [r`8.0 × 10⁻²⁷ kg`, r`1.6 × 10⁻²¹ kg`, r`1.6 × 10⁻²⁶ kg`, r`6.3 × 10²⁵ kg`],
        correctAnswer: 2,
        explanation: r`From ½mv² = |q||ΔV|, m = 2|q||ΔV|/v² = (2 × 1.6 × 10⁻¹⁹ × 500)/(1.0 × 10¹⁰) = 1.6 × 10⁻²⁶ kg. 8.0 × 10⁻²⁷ kg drops the 2, and 1.6 × 10⁻²¹ kg divides by v instead of v². 6.3 × 10²⁵ kg turns the whole fraction upside down.`,
      },
      {
        question: r`In an electrospray source, a charged droplet of mass 2.0 × 10⁻¹⁵ kg starts from rest, crosses 400 V and reaches 4.0 m/s. What is the size of its charge?`,
        options: [r`4.0 × 10⁻¹⁷ C`, r`8.0 × 10⁻¹⁷ C`, r`1.0 × 10⁻¹⁷ C`, r`6.4 × 10⁻¹² C`],
        correctAnswer: 0,
        explanation: r`From ½mv² = |q||ΔV|, |q| = mv²/(2ΔV) = (2.0 × 10⁻¹⁵ × 16)/(2 × 400) = 4.0 × 10⁻¹⁷ coulombs. 8.0 × 10⁻¹⁷ drops the 2, and 1.0 × 10⁻¹⁷ forgets to square the speed. 6.4 × 10⁻¹² multiplies by the voltage instead of dividing.`,
      },
      {
        question: r`In a mass spectrometer, ion Y has twice the charge and 8 times the mass of ion X. Both start from rest and cross the same potential difference. How does Y's final speed compare with X's?`,
        options: [r`1/4 as fast`, r`2 times as fast`, r`4 times as fast`, r`1/2 as fast`],
        correctAnswer: 3,
        explanation: r`v = √(2|q||ΔV|/m), so $v_Y$/$v_X$ = √(2/8) = √(1/4) = 1/2. "1/4 as fast" forgets the square root. "2 times" and "4 times as fast" put the mass on top, as if a heavier ion were faster.`,
      },
      {
        question: r`In a lab accelerator, a charged pollen grain of mass 2.0 μg carrying 1.0 × 10⁻¹¹ C starts from rest and crosses 400 V. What is its final speed? (1 μg = 10⁻⁹ kg)`,
        options: [r`0.063 m/s`, r`2.0 m/s`, r`4.0 m/s`, r`1.4 m/s`],
        correctAnswer: 1,
        explanation: r`With m = 2.0 × 10⁻⁹ kg, v = √(2 × 1.0 × 10⁻¹¹ × 400 / 2.0 × 10⁻⁹) = √4 = 2.0 m/s. 0.063 m/s converts micrograms as 10⁻⁶ kg. 4.0 m/s forgets the square root, and 1.4 m/s drops the 2.`,
      },
    ],
  },
  [r`A proton and an electron each cross the same potential difference from rest. How do their energies and speeds compare?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A proton and an electron each start from rest and cross the same potential difference. Which pair of ratios, electron to proton, is closest? ($m_p$/$m_e$ ≈ 1836, √1836 ≈ 43)`,
        options: [
          r`KE ratio 1; speed ratio 43`,
          r`KE ratio 1; speed ratio 1836`,
          r`KE ratio 1836; speed ratio 43`,
          r`KE ratio 1/1836; speed ratio 1/43`,
        ],
        correctAnswer: 0,
        explanation: r`Both charges have size e, so both gain eΔV and the kinetic energy ratio is 1. With equal energies, v = √(2KE/m) gives a speed ratio of √1836 ≈ 43. A speed ratio of 1836 forgets the square root, and the ratios with 1836 or 1/1836 for the energy wrongly let the mass change the energy gained.`,
      },
      {
        question: r`Two particles start from rest and cross the same potential difference. Both end with the same kinetic energy, but one moves about 43 times as fast as the other. Which pair could they be? (√1836 ≈ 43)`,
        options: [
          r`A proton, the faster one, and an electron`,
          r`A proton, the faster one, and an alpha particle`,
          r`An electron, the faster one, and a proton`,
          r`An electron, the faster one, and an alpha particle`,
        ],
        correctAnswer: 2,
        explanation: r`Equal energies from the same voltage need charges of the same size, and a speed ratio of 43 needs a mass ratio of 43² ≈ 1836, which fits an electron and a proton, with the lighter electron faster. A proton cannot be the faster of the two, since it is the heavier. An alpha particle has charge 2e, so it would gain twice the energy of either.`,
      },
    ],
  },
  [r`How does the final speed of a charge accelerated from rest depend on the voltage?`]: {
    kind: 'calc',
    more: [
      {
        question: r`An old television's electron gun sends electrons out at 1.5 × 10⁷ m/s using 600 V. The voltage is raised to 2400 V. How fast do the electrons now leave, starting from rest as before?`,
        options: [r`3.0 × 10⁷ m/s`, r`6.0 × 10⁷ m/s`, r`2.4 × 10⁸ m/s`, r`7.5 × 10⁶ m/s`],
        correctAnswer: 0,
        explanation: r`v ∝ √ΔV, and 2400/600 = 4, so the speed doubles to 3.0 × 10⁷ m/s. 6.0 × 10⁷ m/s scales the speed by the full voltage ratio of 4, and 2.4 × 10⁸ m/s by its square. 7.5 × 10⁶ m/s halves the speed, as if more voltage meant slower electrons.`,
      },
      {
        question: r`An ion implanter for computer chips accelerates ions from rest through 800 V. To make identical ions arrive at half their present speed, what voltage should be used?`,
        options: [r`400 V`, r`566 V`, r`200 V`, r`3200 V`],
        correctAnswer: 2,
        explanation: r`v ∝ √ΔV, so ΔV ∝ v²: half the speed needs (1/2)² = 1/4 of the voltage, 800/4 = 200 V. 400 V treats speed as proportional to voltage, and 566 V divides by √2 instead of by 4. 3200 V multiplies by 4 instead of dividing.`,
      },
      {
        question: r`A proton beam for a radiation-therapy test leaves its accelerator at 2.0 × 10⁵ m/s, starting from rest. The accelerating voltage is then doubled. What is the new speed?`,
        options: [r`4.0 × 10⁵ m/s`, r`2.8 × 10⁵ m/s`, r`8.0 × 10⁵ m/s`, r`1.4 × 10⁵ m/s`],
        correctAnswer: 1,
        explanation: r`v ∝ √ΔV, so doubling the voltage multiplies the speed by √2 ≈ 1.41: 1.41 × 2.0 × 10⁵ ≈ 2.8 × 10⁵ m/s. 4.0 × 10⁵ m/s doubles the speed, which needs 4 times the voltage, and 8.0 × 10⁵ m/s squares the factor. 1.4 × 10⁵ m/s divides by √2 instead of multiplying.`,
      },
      {
        question: r`A mass spectrometer accelerates ions from rest through 4.5 kV, and they leave at 9.0 × 10⁴ m/s. The voltage is turned down to 500 V. How fast do identical ions now leave?`,
        options: [r`1.0 × 10⁴ m/s`, r`2.7 × 10⁵ m/s`, r`1.1 × 10³ m/s`, r`3.0 × 10⁴ m/s`],
        correctAnswer: 3,
        explanation: r`4.5 kV is 4500 V, so the voltage falls by a factor of 9 and the speed by √9 = 3: 9.0 × 10⁴ / 3 = 3.0 × 10⁴ m/s. 1.0 × 10⁴ m/s divides by the full factor of 9, and 1.1 × 10³ m/s by 81. 2.7 × 10⁵ m/s multiplies by 3, as if less voltage meant a faster ion.`,
      },
      {
        question: r`A spacecraft's ion thruster accelerates ions from rest through 160 V, giving them 2.0 × 10⁴ m/s. The voltage is raised to 1.0 kV. What exhaust speed do the ions now have?`,
        options: [r`1.25 × 10⁵ m/s`, r`8.0 × 10³ m/s`, r`5.0 × 10⁴ m/s`, r`3.2 × 10³ m/s`],
        correctAnswer: 2,
        explanation: r`1.0 kV is 1000 V, and 1000/160 = 6.25, so the speed grows by √6.25 = 2.5: 2.5 × 2.0 × 10⁴ = 5.0 × 10⁴ m/s. 1.25 × 10⁵ m/s scales the speed by the full 6.25. 8.0 × 10³ m/s and 3.2 × 10³ m/s divide by 2.5 and by 6.25, as if more voltage meant a slower ion.`,
      },
      {
        question: r`A student accelerates ions from rest and measures their speed. Adding 300 V to the original accelerating voltage exactly doubles the ions' final speed. What was the original voltage?`,
        options: [r`100 V`, r`300 V`, r`150 V`, r`75 V`],
        correctAnswer: 0,
        explanation: r`Doubling the speed needs 4 times the voltage, since v ∝ √ΔV. So V + 300 = 4V, which gives 3V = 300 V and V = 100 V. 300 V assumes doubling the voltage doubles the speed. 150 V and 75 V come from dividing 300 by 2 or by 4 without setting up the equation.`,
      },
    ],
  },
  [r`What happens to the energy of two like charges released from rest?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Two identical 10 g spheres, each carrying +1.0 μC, are held 0.10 m apart on a frictionless table and released from rest. How fast is each one moving once they are far apart? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`4.2 m/s`, r`3.0 m/s`, r`9.0 m/s`, r`9.5 m/s`],
        correctAnswer: 1,
        explanation: r`U = kq₁q₂/r = (9.0 × 10⁹)(1.0 × 10⁻⁶)²/0.10 = 0.090 J, shared equally, so each sphere gets 0.045 J and v = √(2 × 0.045/0.010) = √9 = 3.0 m/s. 4.2 m/s gives the full 0.090 J to each sphere. 9.0 m/s forgets the square root, and 9.5 m/s divides by r² in the energy.`,
      },
      {
        question: r`Two identical small spheres with equal positive charges are held 0.30 m apart and released from rest. Once they are far apart, their total kinetic energy is 0.27 J. What is the charge on each sphere? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`9.0 μC`, r`1.6 μC`, r`2.1 μC`, r`3.0 μC`],
        correctAnswer: 3,
        explanation: r`All 0.27 J came from U = kq²/r, so q² = (0.27)(0.30)/(9.0 × 10⁹) = 9.0 × 10⁻¹² and q = 3.0 × 10⁻⁶, which is 3.0 μC. 9.0 μC forgets the square root. 1.6 μC multiplies by r² instead of r, and 2.1 μC uses only half the kinetic energy.`,
      },
      {
        question: r`On an air table, pucks carrying +4.0 μC and +2.0 μC are held 0.12 m apart and released from rest. What is their total kinetic energy when they are 0.36 m apart? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`0.60 J`, r`0.20 J`, r`0.40 J`, r`0.80 J`],
        correctAnswer: 2,
        explanation: r`kq₁q₂ = (9.0 × 10⁹)(8.0 × 10⁻¹²) = 0.072 J·m, so U falls from 0.072/0.12 = 0.60 J to 0.072/0.36 = 0.20 J, and the 0.40 J lost is now kinetic. 0.60 J is the total only once they are far apart, and 0.20 J is the potential energy still left. 0.80 J adds the two potential energies.`,
      },
      {
        question: r`Two small beads carrying +4.0 nC and +5.0 nC are held 3.0 cm apart and released from rest. What is their total kinetic energy once they are far apart? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`6.0 × 10⁻⁶ J`, r`6.0 × 10⁻⁸ J`, r`2.0 × 10⁻⁴ J`, r`6.0 J`],
        correctAnswer: 0,
        explanation: r`All of U = kq₁q₂/r becomes kinetic energy: (9.0 × 10⁹)(4.0 × 10⁻⁹)(5.0 × 10⁻⁹)/0.030 = 1.8 × 10⁻⁷/0.030 = 6.0 × 10⁻⁶ J. 6.0 × 10⁻⁸ J uses 3.0 m instead of 0.030 m, and 2.0 × 10⁻⁴ J divides by r². 6.0 J treats nanocoulombs as microcoulombs.`,
      },
      {
        question: r`Two like charges released from rest a distance r apart fly far apart with a total kinetic energy K. The same two charges are instead released from rest r/3 apart. What is their total kinetic energy once far apart?`,
        options: [r`3K`, r`9K`, r`K/3`, r`K`],
        correctAnswer: 0,
        explanation: r`The final kinetic energy equals the starting U = kq₁q₂/r, and a third of the distance gives three times the potential energy, so 3K. 9K uses 1/r², which is how the force scales, not the energy. K/3 inverts the relationship, and K assumes the starting distance does not matter.`,
      },
      {
        question: r`Charges of +2.0 μC and +6.0 μC are released from rest and fly far apart, ending with a total kinetic energy of 0.54 J. How far apart were they at the start? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`5.0 m`, r`0.20 m`, r`0.45 m`, r`0.10 m`],
        correctAnswer: 1,
        explanation: r`The 0.54 J was the starting U = kq₁q₂/r, so r = kq₁q₂/U = (9.0 × 10⁹)(1.2 × 10⁻¹¹)/0.54 = 0.108/0.54 = 0.20 m. 5.0 m turns that fraction upside down. 0.45 m takes the square root as if U = kq₁q₂/r², and 0.10 m halves the answer.`,
      },
    ],
  },
  [r`How do you find the closest approach of a charge fired straight at a fixed like charge?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A 1.0 g glider with charge +2.0 μC coasts at 20 m/s along an air track aimed at a +5.0 μC charge fixed at the track's end, starting far from it. What is the smallest separation it reaches? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`0.22 m`, r`0.67 m`, r`0.45 m`, r`2.2 m`],
        correctAnswer: 2,
        explanation: r`KE = ½(0.0010)(20)² = 0.20 J, and at closest approach all of it is potential energy: $r_{\text{min}}$ = kq₁q₂/KE = (9.0 × 10⁹)(1.0 × 10⁻¹¹)/0.20 = 0.090/0.20 = 0.45 m. 0.22 m drops the ½ in the kinetic energy. 0.67 m treats the energy as kq₁q₂/r², and 2.2 m divides the energy by kq₁q₂.`,
      },
      {
        question: r`A small ball carrying +4.0 μC is fired from far away straight at a fixed +2.0 μC charge. How much kinetic energy must it start with to get within 0.20 m of the fixed charge? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`0.36 J`, r`1.8 J`, r`0.014 J`, r`0.18 J`],
        correctAnswer: 0,
        explanation: r`The starting kinetic energy must equal U at 0.20 m: kq₁q₂/r = (9.0 × 10⁹)(8.0 × 10⁻¹²)/0.20 = 0.072/0.20 = 0.36 J. 1.8 J divides by r², and 0.014 J multiplies by r instead of dividing. 0.18 J is half the needed energy.`,
      },
      {
        question: r`An 8.0 g puck carrying +1.0 μC glides across an air table aimed at a +4.0 μC charge fixed at the far edge. What speed must it have far away to get within 0.36 m of the fixed charge? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`3.5 m/s`, r`25 m/s`, r`8.3 m/s`, r`5.0 m/s`],
        correctAnswer: 3,
        explanation: r`At 0.36 m, U = (9.0 × 10⁹)(4.0 × 10⁻¹²)/0.36 = 0.036/0.36 = 0.10 J, so ½mv² = 0.10 J and v = √(2 × 0.10/0.0080) = √25 = 5.0 m/s. 3.5 m/s drops the 2, and 25 m/s forgets the square root. 8.3 m/s divides by r² in the potential energy.`,
      },
      {
        question: r`A charged ball fired from far away straight at a fixed like charge comes as close as $r_{\text{min}}$ before turning back. It is then fired again from far away at twice its first speed. How close does it get now?`,
        options: [r`$r_{\text{min}}$/2`, r`$r_{\text{min}}$/4`, r`$r_{\text{min}}$/√2`, r`2r_min`],
        correctAnswer: 1,
        explanation: r`Twice the speed is 4 times the kinetic energy, and $r_{\text{min}}$ = kq₁q₂/KE, so the ball gets to $r_{\text{min}}$/4. $r_{\text{min}}$/2 treats the closest distance as depending on the speed instead of the kinetic energy. $r_{\text{min}}$/√2 takes an extra square root, and 2r_min turns the relationship upside down.`,
      },
      {
        question: r`An alpha particle (charge 3.2 × 10⁻¹⁹ C) with 1.2 × 10⁻¹² J of kinetic energy is fired straight at a fixed tin nucleus of charge 8.0 × 10⁻¹⁸ C (+50e). How close does it get? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`5.2 × 10¹³ m`, r`1.4 × 10⁻⁷ m`, r`1.9 × 10⁻¹⁴ m`, r`3.8 × 10⁻¹⁴ m`],
        correctAnswer: 2,
        explanation: r`$r_{\text{min}}$ = kq₁q₂/KE = (9.0 × 10⁹)(3.2 × 10⁻¹⁹)(8.0 × 10⁻¹⁸)/(1.2 × 10⁻¹²) = 2.3 × 10⁻²⁶/1.2 × 10⁻¹² ≈ 1.9 × 10⁻¹⁴ m. 5.2 × 10¹³ m turns the fraction upside down, and 1.4 × 10⁻⁷ m takes a square root, as if U = kq₁q₂/r². 3.8 × 10⁻¹⁴ m uses half the kinetic energy.`,
      },
      {
        question: r`A ball carrying +2.0 μC with 0.60 J of kinetic energy is fired from far away straight at a fixed positive charge. It comes within 0.15 m before turning back. What is the fixed charge? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`+0.75 μC`, r`−5.0 μC`, r`+2.5 μC`, r`+5.0 μC`],
        correctAnswer: 3,
        explanation: r`At closest approach KE = kqQ/$r_{\text{min}}$, so Q = (KE)($r_{\text{min}}$)/(kq) = (0.60)(0.15)/[(9.0 × 10⁹)(2.0 × 10⁻⁶)] = 0.090/18,000 = 5.0 × 10⁻⁶, which is +5.0 μC. +0.75 μC uses r² instead of r, and +2.5 μC is half the answer. A negative charge would attract the ball, so it would never turn back.`,
      },
    ],
  },
  [r`When should you use energy conservation instead of forces and kinematics for a moving charge?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Which of these problems is best solved in one line with energy conservation, rather than with forces and kinematics?`,
        options: [
          r`Finding the time an electron takes to cross a 2.0 cm gap`,
          r`Finding the force on an ion in a 300 N/C field`,
          r`Finding an electron's acceleration in a given field`,
          r`Finding a proton's speed after it crosses 600 V from rest`,
        ],
        correctAnswer: 3,
        explanation: r`Energy conservation fits a problem that gives a voltage and asks for a speed: eΔV = ½mv² gives the proton's speed directly. Energy says nothing about time, so the crossing time needs kinematics. The force comes from F = qE and the acceleration from a = F/m, which are force questions, not energy ones.`,
      },
      {
        question: r`A student finds a proton's speed after it crosses 200 V from rest between plates 4.0 cm apart, using F = qE, a = F/m and v² = 2ad. She repeats the work for plates 8.0 cm apart with the same 200 V. What does she find?`,
        options: [
          r`Half the speed, because the field is half as strong`,
          r`The same speed, because d cancels and only ΔV matters`,
          r`√2 times the speed, because the push lasts longer`,
          r`Twice the speed, because the gap is twice as wide`,
        ],
        correctAnswer: 1,
        explanation: r`With E = ΔV/d, v² = 2ad = 2(qΔV/md)d = 2qΔV/m, so the gap cancels and the speed is the same; energy conservation gives this in one line. Half the speed counts the weaker field but not the longer distance. √2 times and twice the speed count the longer distance but not the weaker field.`,
      },
    ],
  },
  // Video 8
  [r`How do you turn a kinetic energy in electron-volts into a speed?`]: {
    kind: 'calc',
    more: [
      {
        question: r`An electron is ejected from a metal surface with 25 eV of kinetic energy. About how fast is it moving? (1 eV = 1.6 × 10⁻¹⁹ J, $m_e$ = 9.1 × 10⁻³¹ kg)`,
        options: [r`7.4 × 10¹⁵ m/s`, r`8.8 × 10¹² m/s`, r`2.1 × 10⁶ m/s`, r`3.0 × 10⁶ m/s`],
        correctAnswer: 3,
        explanation: r`25 eV = 25 × 1.6 × 10⁻¹⁹ = 4.0 × 10⁻¹⁸ J, so v = √(2 × 4.0 × 10⁻¹⁸ / 9.1 × 10⁻³¹) = √(8.8 × 10¹²) ≈ 3.0 × 10⁶ m/s. 7.4 × 10¹⁵ m/s puts 25 straight into the formula without converting to joules. 8.8 × 10¹² m/s forgets the square root, and 2.1 × 10⁶ m/s drops the 2.`,
      },
      {
        question: r`An alpha particle in an ion beam has 5.0 keV of kinetic energy. Taking its mass as 6.4 × 10⁻²⁷ kg, what is its speed? (1 eV = 1.6 × 10⁻¹⁹ J)`,
        options: [r`1.6 × 10⁴ m/s`, r`5.0 × 10⁵ m/s`, r`1.3 × 10¹⁵ m/s`, r`3.5 × 10⁵ m/s`],
        correctAnswer: 1,
        explanation: r`5.0 keV = 5000 × 1.6 × 10⁻¹⁹ = 8.0 × 10⁻¹⁶ J, so v = √(2 × 8.0 × 10⁻¹⁶ / 6.4 × 10⁻²⁷) = √(2.5 × 10¹¹) = 5.0 × 10⁵ m/s. 1.6 × 10⁴ m/s treats 5.0 keV as 5.0 eV, and 1.3 × 10¹⁵ m/s puts 5000 straight in without converting to joules. 3.5 × 10⁵ m/s drops the 2.`,
      },
      {
        question: r`An ion of mass 2.0 × 10⁻²⁶ kg is measured moving at 4.0 × 10⁵ m/s. What is its kinetic energy in electron-volts? (1 eV = 1.6 × 10⁻¹⁹ J)`,
        options: [r`1.0 × 10⁴ eV`, r`2.0 × 10⁴ eV`, r`0.025 eV`, r`1.6 × 10⁻¹⁵ eV`],
        correctAnswer: 0,
        explanation: r`KE = ½mv² = ½(2.0 × 10⁻²⁶)(1.6 × 10¹¹) = 1.6 × 10⁻¹⁵ J, and dividing by 1.6 × 10⁻¹⁹ J per eV gives 1.0 × 10⁴ eV. 2.0 × 10⁴ eV drops the ½, and 0.025 eV forgets to square the speed. 1.6 × 10⁻¹⁵ eV is the energy in joules with the wrong unit attached.`,
      },
      {
        question: r`An ion with 625 eV of kinetic energy moves at 1.0 × 10⁵ m/s. What is its mass? (1 eV = 1.6 × 10⁻¹⁹ J)`,
        options: [r`1.0 × 10⁻²⁶ kg`, r`1.3 × 10⁻⁷ kg`, r`2.0 × 10⁻²¹ kg`, r`2.0 × 10⁻²⁶ kg`],
        correctAnswer: 3,
        explanation: r`625 eV = 625 × 1.6 × 10⁻¹⁹ = 1.0 × 10⁻¹⁶ J, so m = 2KE/v² = 2.0 × 10⁻¹⁶ / 1.0 × 10¹⁰ = 2.0 × 10⁻²⁶ kg. 1.0 × 10⁻²⁶ kg drops the 2. 1.3 × 10⁻⁷ kg uses 625 without converting to joules, and 2.0 × 10⁻²¹ kg divides by v instead of v².`,
      },
      {
        question: r`An ion implanter fires singly charged ions of mass 8.0 × 10⁻²⁶ kg into a silicon chip with 22.5 keV of kinetic energy each. How fast are they moving? (1 eV = 1.6 × 10⁻¹⁹ J)`,
        options: [r`9.5 × 10³ m/s`, r`2.1 × 10⁵ m/s`, r`3.0 × 10⁵ m/s`, r`7.5 × 10¹⁴ m/s`],
        correctAnswer: 2,
        explanation: r`22.5 keV = 22,500 × 1.6 × 10⁻¹⁹ = 3.6 × 10⁻¹⁵ J, so v = √(2 × 3.6 × 10⁻¹⁵ / 8.0 × 10⁻²⁶) = √(9.0 × 10¹⁰) = 3.0 × 10⁵ m/s. 9.5 × 10³ m/s treats keV as eV, and 7.5 × 10¹⁴ m/s skips the conversion to joules. 2.1 × 10⁵ m/s drops the 2.`,
      },
      {
        question: r`In a simulation of an ion channel, a K⁺ ion of mass 6.4 × 10⁻²⁶ kg moves with 0.050 eV of kinetic energy. How fast is it moving? (1 eV = 1.6 × 10⁻¹⁹ J)`,
        options: [r`5.0 × 10² m/s`, r`2.5 × 10⁵ m/s`, r`3.5 × 10² m/s`, r`1.3 × 10¹² m/s`],
        correctAnswer: 0,
        explanation: r`0.050 eV = 0.050 × 1.6 × 10⁻¹⁹ = 8.0 × 10⁻²¹ J, so v = √(2 × 8.0 × 10⁻²¹ / 6.4 × 10⁻²⁶) = √(2.5 × 10⁵) = 5.0 × 10² m/s. 2.5 × 10⁵ m/s forgets the square root, and 3.5 × 10² m/s drops the 2. 1.3 × 10¹² m/s puts 0.050 straight in without converting to joules.`,
      },
    ],
  },
  [r`Two particles gain the same kinetic energy. How many times faster is the lighter one?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A proton with 200 eV of kinetic energy moves at 2.0 × 10⁵ m/s. About how fast does an electron with the same 200 eV move? ($m_p$/$m_e$ ≈ 1836, √1836 ≈ 43)`,
        options: [r`3.7 × 10⁸ m/s`, r`8.6 × 10⁶ m/s`, r`4.7 × 10³ m/s`, r`2.0 × 10⁵ m/s`],
        correctAnswer: 1,
        explanation: r`With the same kinetic energy, $v_e$/$v_p$ = √($m_p$/$m_e$) ≈ 43, so $v_e$ ≈ 43 × 2.0 × 10⁵ = 8.6 × 10⁶ m/s. 3.7 × 10⁸ m/s multiplies by the full mass ratio and would even exceed the speed of light. 4.7 × 10³ m/s divides by 43, as if the lighter particle were slower, and 2.0 × 10⁵ m/s confuses equal energy with equal speed.`,
      },
      {
        question: r`Two ions in a plasma have the same kinetic energy, but one moves 4 times as fast as the other. How does the mass of the slower ion compare with the mass of the faster one?`,
        options: [r`2 times as massive`, r`4 times as massive`, r`16 times as massive`, r`1/16 as massive`],
        correctAnswer: 2,
        explanation: r`$v_{\text{light}}$/$v_{\text{heavy}}$ = √($m_{\text{heavy}}$/$m_{\text{light}}$), so a speed ratio of 4 means a mass ratio of 4² = 16. "4 times as massive" forgets to square the speed ratio, and "2 times" takes a square root instead of squaring. "1/16" turns the ratio upside down, since the slower ion must be the heavier one.`,
      },
      {
        question: r`A helium-4 ion has 4 times the mass of a hydrogen-1 ion. The two ions have the same kinetic energy, and the hydrogen ion moves at 6.0 × 10⁵ m/s. How fast does the helium ion move?`,
        options: [r`1.5 × 10⁵ m/s`, r`1.2 × 10⁶ m/s`, r`2.4 × 10⁶ m/s`, r`3.0 × 10⁵ m/s`],
        correctAnswer: 3,
        explanation: r`$v_H$/$v_{\text{He}}$ = √($m_{\text{He}}$/$m_H$) = √4 = 2, so the helium ion moves at half the speed, 3.0 × 10⁵ m/s. 1.5 × 10⁵ m/s divides by the full mass ratio, forgetting the square root. 1.2 × 10⁶ and 2.4 × 10⁶ m/s multiply instead of divide, as if the heavier ion were faster.`,
      },
      {
        question: r`Ion X has a mass of 1.0 × 10⁻²⁶ kg and ion Y a mass of 2.5 × 10⁻²⁵ kg. They have the same kinetic energy. How does X's speed compare with Y's?`,
        options: [r`5 times as fast`, r`25 times as fast`, r`1/5 as fast`, r`1.6 times as fast`],
        correctAnswer: 0,
        explanation: r`The mass ratio is 2.5 × 10⁻²⁵ / 1.0 × 10⁻²⁶ = 25, so $v_X$/$v_Y$ = √25 = 5. "25 times" forgets the square root, and "1/5" makes the lighter ion the slower one. "1.6 times" drops the power of ten in the mass ratio and takes √2.5.`,
      },
      {
        question: r`Two charged pollen grains in a vacuum chamber have the same kinetic energy. Grain A has 1/49 the mass of grain B, and grain B moves at 0.20 m/s. How fast does grain A move?`,
        options: [r`9.8 m/s`, r`1.4 m/s`, r`0.029 m/s`, r`0.0041 m/s`],
        correctAnswer: 1,
        explanation: r`$v_A$/$v_B$ = √($m_B$/$m_A$) = √49 = 7, so grain A moves at 7 × 0.20 = 1.4 m/s. 9.8 m/s multiplies by 49, forgetting the square root. 0.029 m/s and 0.0041 m/s divide by 7 and by 49, as if the lighter grain were slower.`,
      },
      {
        question: r`A proton and a heavy nucleus with 100 times the proton's mass have the same kinetic energy. How does the proton's speed compare with the nucleus's?`,
        options: [r`100 times as fast`, r`10,000 times as fast`, r`1/10 as fast`, r`10 times as fast`],
        correctAnswer: 3,
        explanation: r`$v_{\text{light}}$/$v_{\text{heavy}}$ = √($m_{\text{heavy}}$/$m_{\text{light}}$) = √100 = 10, so the proton is 10 times as fast. "100 times" forgets the square root, and "10,000 times" squares the mass ratio instead of rooting it. "1/10" turns the ratio upside down.`,
      },
    ],
  },
  [r`The gap between two plates is doubled with the same voltage across them. How do the field, a released proton's kinetic energy and its final speed change?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The gap between two plates is doubled while the voltage across them stays the same. Each time, a proton is released from rest at the positive plate. Which statement is NOT correct?`,
        options: [
          r`The field between the plates halves`,
          r`The proton's acceleration halves`,
          r`The proton's arrival kinetic energy halves`,
          r`The proton's arrival speed is unchanged`,
        ],
        correctAnswer: 2,
        explanation: r`The arrival kinetic energy is eΔV, which does not change with the gap, so the claim that it halves is the wrong one. E = ΔV/d does halve, and so does the acceleration eE/m, but the weaker push acts over twice the distance, so the work and the arrival speed are unchanged.`,
      },
      {
        question: r`A technician doubles the gap between two accelerating plates. She wants a proton released from rest to arrive with twice the kinetic energy it had before. What must she do?`,
        options: [
          r`Double the voltage, which leaves the field unchanged`,
          r`Quadruple the voltage, which doubles the field`,
          r`Keep the voltage, as the wider gap doubles the energy`,
          r`Double the voltage, which doubles the field as well`,
        ],
        correctAnswer: 0,
        explanation: r`The kinetic energy is eΔV, so twice the energy needs twice the voltage, whatever the gap. With E = ΔV/d, twice the voltage over twice the gap leaves the field unchanged. Keeping the voltage leaves the energy the same, quadrupling it gives four times the energy, and the field does not double when the gap doubles too.`,
      },
    ],
  },
  [r`How do you find the speed of a charge at any distance from a fixed like charge it was fired at?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A small ball carrying +2.0 μC is fired from far away straight at a fixed +5.0 μC charge, starting with 0.50 J of kinetic energy. What is its kinetic energy when it is 0.30 m from the fixed charge? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`0.80 J`, r`0.30 J`, r`0.20 J`, r`0.50 J`],
        correctAnswer: 2,
        explanation: r`At 0.30 m, U = (9.0 × 10⁹)(1.0 × 10⁻¹¹)/0.30 = 0.090/0.30 = 0.30 J, so KE = 0.50 − 0.30 = 0.20 J. 0.80 J adds the potential energy instead of subtracting it, and 0.30 J is the potential energy, not what is left as kinetic. 0.50 J assumes the kinetic energy does not change on the way in.`,
      },
      {
        question: r`A charge fired from far away at 8.0 m/s straight at a fixed like charge comes as close as 0.10 m before turning back. How fast is it moving when it is 0.20 m from the fixed charge on the way in?`,
        options: [r`4.0 m/s`, r`5.7 m/s`, r`2.0 m/s`, r`6.9 m/s`],
        correctAnswer: 1,
        explanation: r`U ∝ 1/r, so at twice the closest distance U is half the starting kinetic energy and half the energy is still kinetic. Since KE ∝ v², the speed is 8.0/√2 ≈ 5.7 m/s. 4.0 m/s halves the speed instead of the energy, and 2.0 m/s quarters it. 6.9 m/s keeps three-quarters of the energy, which is right only at 4 times the closest distance.`,
      },
      {
        question: r`A charge fired from far away at 4.0 m/s straight at a fixed like charge comes as close as 0.050 m before turning back. How fast is it moving when it is 0.20 m from the fixed charge? (√3 ≈ 1.73)`,
        options: [r`3.0 m/s`, r`1.0 m/s`, r`2.0 m/s`, r`3.5 m/s`],
        correctAnswer: 3,
        explanation: r`0.20 m is 4 times the closest distance, so U there is a quarter of the starting kinetic energy and three-quarters is still kinetic. The speed is 4.0 × √(3/4) = 4.0 × 0.866 ≈ 3.5 m/s. 3.0 m/s takes three-quarters of the speed without the square root. 1.0 m/s and 2.0 m/s scale the speed by a quarter and by a half.`,
      },
      {
        question: r`A charged bead (2.0 g, +1.0 μC) threads a smooth wire aimed at a fixed +5.0 μC charge. Far away its speed is 10 m/s. At what separation has its speed dropped to 5.0 m/s? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`0.90 m`, r`0.60 m`, r`0.77 m`, r`1.8 m`],
        correctAnswer: 1,
        explanation: r`KE goes from ½(0.0020)(10)² = 0.10 J to ½(0.0020)(5.0)² = 0.025 J, so U = 0.075 J and r = kq₁q₂/U = 0.045/0.075 = 0.60 m. 0.90 m assumes half the speed means half the energy. 0.77 m uses kq₁q₂/r², and 1.8 m sets U equal to the remaining 0.025 J of kinetic energy.`,
      },
      {
        question: r`A 2.0 × 10⁻⁶ kg microsphere carrying +1.0 nC moves at 3.0 m/s from far away straight toward a fixed +5.0 nC charge. How fast is it moving when it is 0.90 cm from the fixed charge? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`3.0 m/s`, r`4.0 m/s`, r`2.0 m/s`, r`3.7 m/s`],
        correctAnswer: 2,
        explanation: r`KE far away = ½(2.0 × 10⁻⁶)(3.0)² = 9.0 × 10⁻⁶ J. At 0.0090 m, U = (9.0 × 10⁹)(5.0 × 10⁻¹⁸)/0.0090 = 5.0 × 10⁻⁶ J, leaving 4.0 × 10⁻⁶ J and v = √(2 × 4.0 × 10⁻⁶ / 2.0 × 10⁻⁶) = 2.0 m/s. 3.0 m/s uses 0.90 m, which makes U tiny. 4.0 m/s forgets the square root, and 3.7 m/s adds U instead of subtracting it.`,
      },
      {
        question: r`A charge is fired from far away straight at a fixed like charge and comes as close as $r_{\text{min}}$ before turning back. At what distance from the fixed charge is its speed half its starting speed?`,
        options: [r`(4/3) $r_{\text{min}}$`, r`2 $r_{\text{min}}$`, r`4 $r_{\text{min}}$`, r`(3/4) $r_{\text{min}}$`],
        correctAnswer: 0,
        explanation: r`Half the speed means a quarter of the kinetic energy, so U = ¾ of the starting kinetic energy. Since U ∝ 1/r and U at $r_{\text{min}}$ is all of it, r = $r_{\text{min}}$/(3/4) = (4/3) $r_{\text{min}}$. 2 $r_{\text{min}}$ is where half the energy, not half the speed, remains. 4 $r_{\text{min}}$ is where U is a quarter, and (3/4) $r_{\text{min}}$ is closer than the charge ever gets.`,
      },
    ],
  },
  [r`A charge fired at a fixed like charge is pushed back out to where it started, far away. How fast is it moving?`]: {
    kind: 'concept',
    more: [
      {
        question: r`An alpha particle with 4.0 MeV of kinetic energy is fired from far away straight at a fixed gold nucleus. It is pushed back without touching the nucleus. With no other forces acting, what is its kinetic energy when it is far away again?`,
        options: [r`2.0 MeV`, r`4.0 MeV`, r`0 MeV`, r`8.0 MeV`],
        correctAnswer: 1,
        explanation: r`Far away the potential energy is 0, both at the start and at the end, so with no losses the kinetic energy returns to the full 4.0 MeV. 2.0 MeV would mean energy was lost at the turn, and 0 MeV mistakes the instant stop at closest approach for the end of the motion. 8.0 MeV would create energy from nothing.`,
      },
      {
        question: r`On a frictionless track, a charged ball fired at a fixed like charge passes a point 2.0 m from that charge on its way in, turns back, and later passes the same point on its way out. Compared with its speed there on the way in, what is its speed there on the way out?`,
        options: [
          r`A lower speed, as energy was lost at the turn`,
          r`A higher speed, as the push adds energy`,
          r`Zero, as the push ends at closest approach`,
          r`The same speed as on the way in, now moving away`,
        ],
        correctAnswer: 3,
        explanation: r`At the same distance the potential energy is the same, and the total energy is conserved, so the kinetic energy and the speed are the same, now pointing away. No energy is lost at the turn, and the repulsion only gives back the energy it stored on the way in, so the speed is neither lower nor higher. The push carries on after closest approach, so the ball is not at rest there.`,
      },
    ],
  },
  [r`How do you find the change in potential energy of an ion crossing a cell membrane?`]: {
    kind: 'calc',
    more: [
      {
        question: r`As a Cl⁻ ion exits through a channel, it goes from the cytoplasm, at −60 mV, to the extracellular fluid, at 0 V. By how much does its electric potential energy change?`,
        options: [r`+0.060 eV`, r`−60 eV`, r`−0.060 eV`, r`+60 eV`],
        correctAnswer: 2,
        explanation: r`ΔV = $V_{\text{final}}$ − $V_{\text{initial}}$ = 0 − (−0.060 V) = +0.060 V, so ΔU = qΔV = (−e)(+0.060 V) = −0.060 eV: the negative ion's energy falls as it moves to higher potential. +0.060 eV drops the ion's negative sign. −60 eV and +60 eV use 60 V instead of 0.060 V.`,
      },
      {
        question: r`A Ca²⁺ ion enters a resting cardiac muscle cell, whose interior sits at −90 mV relative to the 0 V exterior. What is ΔU for the ion as it crosses into the cell? (e = 1.6 × 10⁻¹⁹ C)`,
        options: [r`−1.4 × 10⁻²⁰ J`, r`+2.9 × 10⁻²⁰ J`, r`−2.9 × 10⁻¹⁷ J`, r`−2.9 × 10⁻²⁰ J`],
        correctAnswer: 3,
        explanation: r`ΔV = −0.090 − 0 = −0.090 V and q = +2e = 3.2 × 10⁻¹⁹ coulombs, so ΔU = qΔV = (3.2 × 10⁻¹⁹)(−0.090) ≈ −2.9 × 10⁻²⁰ J. −1.4 × 10⁻²⁰ J forgets the double charge, and +2.9 × 10⁻²⁰ J takes ΔV as initial minus final. −2.9 × 10⁻¹⁷ J uses 90 V instead of 0.090 V.`,
      },
      {
        question: r`Moving one K⁺ ion from the inside of a cell to the outside, which is at 0 V, raises its electric potential energy by 1.6 × 10⁻²⁰ J. What is the potential of the inside? (e = 1.6 × 10⁻¹⁹ C)`,
        options: [r`+100 mV`, r`−100 mV`, r`−10 mV`, r`−1000 mV`],
        correctAnswer: 1,
        explanation: r`ΔU = qΔV, so ΔV = 1.6 × 10⁻²⁰ / 1.6 × 10⁻¹⁹ = +0.10 V = $V_{\text{out}}$ − $V_{\text{in}}$. With $V_{\text{out}}$ = 0, $V_{\text{in}}$ = −0.10 V = −100 mV: the positive ion climbs to higher potential on the way out. +100 mV takes ΔV as initial minus final. −10 mV and −1000 mV slip a power of ten in the division or in the mV conversion.`,
      },
      {
        question: r`An unknown ion passes through a channel into a neuron whose interior is at −80 mV relative to the 0 V exterior, and its electric potential energy drops by 0.16 eV. What charge does it carry?`,
        options: [r`+2e`, r`−2e`, r`+e/2`, r`+e`],
        correctAnswer: 0,
        explanation: r`ΔU = qΔV, so q = ΔU/ΔV = (−0.16 eV)/(−0.080 V) = +2e. −2e drops one of the two minus signs, and a negative ion's energy would rise going in. +e/2 divides the voltage by the energy, and +e assumes a singly charged ion, which would lose only 0.080 eV.`,
      },
      {
        question: r`Entering a resting neuron, a Na⁺ ion has ΔU = −1.1 × 10⁻²⁰ J. A Mg²⁺ ion enters the same neuron through the same membrane. What is its ΔU?`,
        options: [r`+2.2 × 10⁻²⁰ J`, r`−5.5 × 10⁻²¹ J`, r`−2.2 × 10⁻²⁰ J`, r`−1.1 × 10⁻²⁰ J`],
        correctAnswer: 2,
        explanation: r`Both ions cross the same ΔV, and ΔU = qΔV, so twice the charge gives twice the change, with the same sign: −2.2 × 10⁻²⁰ J. +2.2 × 10⁻²⁰ J flips the sign, although both ions are positive. −5.5 × 10⁻²¹ J divides by the charge ratio, and −1.1 × 10⁻²⁰ J ignores the charge.`,
      },
      {
        question: r`Across the inner membrane of a mitochondrion, the matrix sits at −180 mV relative to the intermembrane space, taken as 0 V. An H⁺ ion moves from the intermembrane space into the matrix. What is the change in its electric potential energy?`,
        options: [r`+0.18 eV`, r`−180 eV`, r`+180 eV`, r`−0.18 eV`],
        correctAnswer: 3,
        explanation: r`ΔV = −0.180 − 0 = −0.180 V and q = +e, so ΔU = qΔV = −0.18 eV: the proton's energy falls as it moves to lower potential. +0.18 eV takes ΔV as initial minus final. −180 eV and +180 eV use 180 V instead of 0.180 V.`,
      },
    ],
  },
  [r`Entering a resting neuron, which ions does the membrane field help, and which must get energy from elsewhere?`]: {
    kind: 'concept',
    more: [
      {
        question: r`In a resting neuron (inside −70 mV, outside 0 V), K⁺ ions leak out through open channels. What does the membrane's electric field do to a K⁺ ion on its way out?`,
        options: [
          r`It helps the exit, since the field points outward`,
          r`It opposes the exit, so the gradient supplies the energy`,
          r`It helps the exit, since K⁺ moves to lower potential`,
          r`It has no effect, since the ion's potential energy is fixed`,
        ],
        correctAnswer: 1,
        explanation: r`The negative inside makes the field point inward, which pushes positive ions in. Leaving, K⁺ moves to higher potential, so its U rises by about 0.070 eV and the energy must come from its concentration gradient. The field points inward, not outward, and K⁺ moves to higher potential, not lower. Its U does change, because ΔV across the membrane is not zero.`,
      },
      {
        question: r`At the peak of an action potential the inside of a neuron is briefly at +30 mV, with the outside at 0 V. At that moment, which ion's entry does the membrane's electric field help?`,
        options: [
          r`Cl⁻, whose U falls on the way in`,
          r`Na⁺, whose U falls on the way in`,
          r`Ca²⁺, whose U falls on the way in`,
          r`K⁺, whose U falls on the way in`,
        ],
        correctAnswer: 0,
        explanation: r`With the inside positive the field points outward, which helps negative ions in: for Cl⁻, ΔU = (−e)(+0.030 V) = −0.030 eV. The positive ions Na⁺, Ca²⁺ and K⁺ now move to higher potential on the way in, so their U rises and the field opposes them, the reverse of the resting cell.`,
      },
    ],
  },
  [r`What are the common traps in energy-conservation problems with charges?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A student's working for several charge problems contains four lines. Which line contains one of the common traps?`,
        options: [
          r`KE = 300 eV = 4.8 × 10⁻¹⁷ J, before using v = √(2KE/m)`,
          r`$\text{KE}_{\text{start}}$ = kq₁q₂/$r_{\text{min}}$, fired at a fixed charge`,
          r`Doubling the gap at fixed voltage halves the final KE`,
          r`v = √(2|q||ΔV|/m) for a charge starting from rest`,
        ],
        correctAnswer: 2,
        explanation: r`The kinetic energy gained is |q||ΔV|, so a wider gap at the same voltage leaves it unchanged; claiming it halves is the trap. Converting 300 eV to 4.8 × 10⁻¹⁷ J before using v = √(2KE/m) is right. The closest-approach line correctly uses 1/r, not 1/r², and the speed formula from rest is correct as written.`,
      },
      {
        question: r`A student works out the kinetic energy of a 2.0 g charged bead moving at 3.0 m/s as ½(0.0020)(3.0) = 0.0030 J. What is the correct kinetic energy?`,
        options: [r`0.0030 J`, r`0.018 J`, r`0.0060 J`, r`0.0090 J`],
        correctAnswer: 3,
        explanation: r`KE = ½mv² = ½(0.0020)(3.0)² = ½(0.0020)(9.0) = 0.0090 J; the student forgot to square v. 0.0030 J repeats that mistake. 0.018 J squares v but drops the ½, and 0.0060 J drops the ½ and forgets the square.`,
      },
    ],
  },
}
