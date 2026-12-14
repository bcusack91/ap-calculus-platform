import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `mcat-es1`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`What symbol stands for charge, and what is its SI unit?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A student writes the charge on a bead as "3.2 × 10⁻¹⁹ e". Taking e = 1.6 × 10⁻¹⁹ C, what has the student done wrong?`,
        options: [r`Used e as a unit; it should read 3.2 × 10⁻¹⁹ C, or 2e`, r`Nothing; e is the SI unit of charge, so it stands`, r`Used e as a unit; it should read 3.2 × 10⁻¹⁹ A, or 2e`, r`Used e as a unit; it should read 3.2 × 10⁻¹⁹ C, or 0.5e`],
        correctAnswer: 0,
        explanation: r`The SI unit of charge is the coulomb, C, while e is itself a charge, 1.6 × 10⁻¹⁹ C, so a number in coulombs must carry the unit C. Here 3.2 × 10⁻¹⁹ C ÷ 1.6 × 10⁻¹⁹ C = 2, so the bead's charge is 2e. The ampere is the unit of current, and 0.5e divides the wrong way.`,
      },
      {
        question: r`How many elementary charges add up to a total charge of exactly 1 C? (e = 1.6 × 10⁻¹⁹ C)`,
        options: [r`1.6 × 10¹⁹`, r`1.6 × 10⁻¹⁹`, r`1.0 × 10¹⁹`, r`6.25 × 10¹⁸`],
        correctAnswer: 3,
        explanation: r`The number is 1 C ÷ 1.6 × 10⁻¹⁹ C = 0.625 × 10¹⁹ = 6.25 × 10¹⁸. Writing 1.6 × 10¹⁹ flips only the power of ten, 1.6 × 10⁻¹⁹ is the value of e itself, and 1.0 × 10¹⁹ ignores the 1.6.`,
      },
    ],
  },
  [r`What charge does each of the three particles in an atom carry?`]: {
    kind: 'calc',
    more: [
      {
        question: r`An ion contains 8 protons, 8 neutrons and 10 electrons. What is its net charge? (e = 1.6 × 10⁻¹⁹ C)`,
        options: [r`+3.2 × 10⁻¹⁹ C`, r`−1.6 × 10⁻¹⁸ C`, r`−3.2 × 10⁻¹⁹ C`, r`+9.6 × 10⁻¹⁹ C`],
        correctAnswer: 2,
        explanation: r`Protons give 8(+e), electrons 10(−e) and neutrons nothing, so the net charge is −2e = −2 × 1.6 × 10⁻¹⁹ C = −3.2 × 10⁻¹⁹ C. The positive value swaps the signs, −1.6 × 10⁻¹⁸ C counts only the 10 electrons, and +9.6 × 10⁻¹⁹ C treats the neutrons as positive (8 + 8 − 10 = 6).`,
      },
      {
        question: r`A nucleus containing 10 neutrons has a charge of +1.44 × 10⁻¹⁸ C. How many protons does it contain? (e = 1.6 × 10⁻¹⁹ C)`,
        options: [r`19 protons`, r`9 protons`, r`10 protons`, r`1 proton`],
        correctAnswer: 1,
        explanation: r`Only the protons carry charge in a nucleus, so the number of protons is 1.44 × 10⁻¹⁸ C ÷ 1.6 × 10⁻¹⁹ C = 9. Adding the 10 neutrons gives 19, matching the neutron count gives 10, and subtracting the two counts gives 1; the neutrons add nothing to the charge.`,
      },
      {
        question: r`A lithium-7 nucleus has 3 protons and 4 neutrons, and a deuterium nucleus has 1 proton and 1 neutron. How many times the deuterium nucleus's charge is the lithium nucleus's charge?`,
        options: [r`3.5 times`, r`7 times`, r`4 times`, r`3 times`],
        correctAnswer: 3,
        explanation: r`Charge comes only from protons: lithium-7 carries +3e and deuterium +e, a ratio of 3. Comparing all the particles (7 to 2) gives 3.5, comparing lithium's 7 particles with deuterium's 1 proton gives 7, and comparing neutrons (4 to 1) gives 4.`,
      },
      {
        question: r`A gold nucleus contains 79 protons and 118 neutrons. Its charge is closest to: (e = 1.6 × 10⁻¹⁹ C)`,
        options: [r`+1.3 × 10⁻¹⁷ C`, r`+3.2 × 10⁻¹⁷ C`, r`+1.9 × 10⁻¹⁷ C`, r`+1.3 × 10⁻¹⁸ C`],
        correctAnswer: 0,
        explanation: r`Only the 79 protons count: 79 × 1.6 × 10⁻¹⁹ C ≈ 126 × 10⁻¹⁹ C ≈ +1.3 × 10⁻¹⁷ C. Counting all 197 particles gives +3.2 × 10⁻¹⁷ C, counting the 118 neutrons gives +1.9 × 10⁻¹⁷ C, and +1.3 × 10⁻¹⁸ C slips a power of ten when tidying 126 × 10⁻¹⁹.`,
      },
      {
        question: r`An iron ion contains 26 protons, 30 neutrons and 23 electrons. What is its net charge? (e = 1.6 × 10⁻¹⁹ C)`,
        options: [r`−4.8 × 10⁻¹⁹ C`, r`+4.2 × 10⁻¹⁸ C`, r`+4.8 × 10⁻¹⁹ C`, r`+5.3 × 10⁻¹⁸ C`],
        correctAnswer: 2,
        explanation: r`The net charge is (26 − 23)e = +3e = +3 × 1.6 × 10⁻¹⁹ C = +4.8 × 10⁻¹⁹ C, and neutrons add nothing. The negative value swaps the signs, +4.2 × 10⁻¹⁸ C counts the protons and ignores the electrons, and +5.3 × 10⁻¹⁸ C treats the neutrons as positive (26 + 30 − 23 = 33).`,
      },
      {
        question: r`A detector collects 5.0 × 10¹² alpha particles, each made of 2 protons and 2 neutrons. How much charge does it collect? (e = 1.6 × 10⁻¹⁹ C)`,
        options: [r`3.2 μC`, r`1.6 μC`, r`0.80 μC`, r`1.6 nC`],
        correctAnswer: 1,
        explanation: r`Each alpha particle carries +2e, so the total is 5.0 × 10¹² × 2 × 1.6 × 10⁻¹⁹ C = 1.6 × 10⁻⁶ C = 1.6 μC. Counting all four particles gives 3.2 μC, giving each particle only one e gives 0.80 μC, and 1.6 nC slips a factor of 1000 in the unit.`,
      },
    ],
  },
  [r`What are a microcoulomb and a nanocoulomb in coulombs, and why are everyday charges measured in them?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A static shock from a doorknob transfers about 50 nC. What is this charge in coulombs?`,
        options: [r`5.0 × 10⁻⁵ C`, r`5.0 × 10⁻⁸ C`, r`5.0 × 10¹⁰ C`, r`5.0 × 10⁻¹⁰ C`],
        correctAnswer: 1,
        explanation: r`1 nC = 10⁻⁹ C, so 50 nC = 50 × 10⁻⁹ C = 5.0 × 10⁻⁸ C. 5.0 × 10⁻⁵ C treats nC as μC, 5.0 × 10¹⁰ C multiplies by 10⁹ instead of 10⁻⁹, and 5.0 × 10⁻¹⁰ C moves the power of ten the wrong way when tidying 50 × 10⁻⁹.`,
      },
      {
        question: r`A charged dome carries 3.0 × 10⁻⁶ C. What is this charge in nanocoulombs?`,
        options: [r`3000 nC`, r`3.0 nC`, r`0.0030 nC`, r`3.0 × 10⁻¹⁵ nC`],
        correctAnswer: 0,
        explanation: r`1 nC = 10⁻⁹ C, so the number of nanocoulombs is 3.0 × 10⁻⁶ ÷ 10⁻⁹ = 3.0 × 10³ = 3000 nC. 3.0 nC reads 10⁻⁶ as nano when it is micro, 0.0030 nC divides by 1000 instead of multiplying, and 3.0 × 10⁻¹⁵ nC multiplies by 10⁻⁹.`,
      },
      {
        question: r`One coulomb is how many times the 20 nC charge on a rubbed comb?`,
        options: [r`5.0 × 10⁴ times`, r`2.0 × 10⁻⁸ times`, r`5.0 × 10⁸ times`, r`5.0 × 10⁷ times`],
        correctAnswer: 3,
        explanation: r`20 nC = 2.0 × 10⁻⁸ C, and 1 C ÷ 2.0 × 10⁻⁸ C = 5.0 × 10⁷: a coulomb is enormous next to everyday static charge. 5.0 × 10⁴ treats nC as μC, 2.0 × 10⁻⁸ inverts the ratio, and 5.0 × 10⁸ drops the 20 to 2 without adjusting the power of ten.`,
      },
      {
        question: r`A sphere carrying +2.0 μC is given an extra +500 nC of charge. What is its total charge?`,
        options: [r`+502 μC`, r`+7.0 μC`, r`+2.5 μC`, r`+2.05 μC`],
        correctAnswer: 2,
        explanation: r`Convert first: 500 nC = 500 × 10⁻⁹ C = 0.50 × 10⁻⁶ C = 0.50 μC, so the total is +2.5 μC. +502 μC adds the numbers without converting, +7.0 μC adds 2 and 5, and +2.05 μC converts 500 nC to 0.05 μC, a factor of ten too small.`,
      },
      {
        question: r`A Van de Graaff sphere holds 6.0 μC, and a nearby bead holds 30 nC. How many times the bead's charge is the sphere's charge?`,
        options: [r`200 times`, r`0.20 times`, r`2.0 × 10⁵ times`, r`0.0050 times`],
        correctAnswer: 0,
        explanation: r`Put both in the same unit: 6.0 μC = 6000 nC, and 6000 nC ÷ 30 nC = 200. 0.20 divides 6 by 30 without converting, 2.0 × 10⁵ uses a factor of 10⁶ between μC and nC, and 0.0050 inverts the ratio.`,
      },
      {
        question: r`A camera-flash capacitor stores about 0.040 C on its plates. What is this in microcoulombs?`,
        options: [r`4000 μC`, r`40 000 μC`, r`40 μC`, r`4.0 × 10⁻⁸ μC`],
        correctAnswer: 1,
        explanation: r`1 μC = 10⁻⁶ C, so 0.040 C = 0.040 × 10⁶ μC = 4.0 × 10⁴ μC = 40 000 μC. 4000 μC slips one power of ten, 40 μC converts with 1000 as if to millicoulombs, and 4.0 × 10⁻⁸ μC multiplies by 10⁻⁶ instead of dividing.`,
      },
    ],
  },
  [r`What one rule governs how two charges interact?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Which pair of particles, held near each other, would push each other apart?`,
        options: [r`A Na⁺ ion and an electron`, r`A neutron and a proton`, r`A Cl⁻ ion and an electron`, r`A Cl⁻ ion and a Na⁺ ion`],
        correctAnswer: 2,
        explanation: r`Like charges repel, and a Cl⁻ ion and an electron are both negative. A Na⁺ ion with an electron, or with a Cl⁻ ion, is an unlike pair that attracts, and a neutron carries no charge, so it feels no electric force from the proton.`,
      },
      {
        question: r`A positively charged rod repels a small hanging charged ball with a force of 0.030 N. What force does the ball exert on the rod?`,
        options: [r`0.030 N, pulling the rod toward the ball`, r`Less than 0.030 N, since the ball is smaller`, r`Zero, since only the rod exerts the force`, r`0.030 N, pushing the rod away from the ball`],
        correctAnswer: 3,
        explanation: r`The two electric forces in a pair are equal in size and opposite in direction, so the ball pushes the rod away with 0.030 N. A pull would mean attraction, a smaller ball does not exert a smaller force, and the ball cannot feel a force without exerting one back.`,
      },
    ],
  },
  [r`What makes an object neutral, negative or positive?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A dust grain that started out neutral is now negative. Which change could have caused this?`,
        options: [r`It gained electrons while its protons stayed the same`, r`It gained protons while its electrons stayed the same`, r`It lost electrons while its protons stayed the same`, r`It gained equal numbers of protons and electrons`],
        correctAnswer: 0,
        explanation: r`An object is negative when it has more electrons than protons, so a neutral grain turns negative by gaining electrons. Gaining protons or losing electrons would make it positive, and gaining equal numbers of each keeps the two counts balanced, so it stays neutral.`,
      },
      {
        question: r`A large metal sphere and a tiny plastic bead each hold exactly as many electrons as protons. Which statement about them is true?`,
        options: [r`The sphere is charged, since it holds more particles`, r`Both are positive, since each one contains protons`, r`The bead is negative, since it is made of plastic`, r`Both are neutral, whatever their sizes or materials`],
        correctAnswer: 3,
        explanation: r`Neutral means equal numbers of protons and electrons, and a net charge needs an imbalance, so both objects are neutral. Holding more particles, containing protons, or being made of plastic does not create a net charge while the two counts are equal.`,
      },
    ],
  },
  [r`When a solid is charged, which particles move, and why?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A plastic ruler is rubbed with a cloth and becomes positive. A student explains that "protons were rubbed onto the ruler." Which explanation is correct?`,
        options: [r`The student's: protons moved from the cloth to the ruler`, r`Electrons moved from the ruler onto the cloth`, r`Electrons moved from the cloth onto the ruler`, r`Protons moved from the ruler onto the cloth`],
        correctAnswer: 1,
        explanation: r`Protons are locked in the nuclei of a solid, so only electrons move; the ruler turns positive by losing electrons to the cloth. Protons moving either way is the common trap, and electrons moving onto the ruler would make it negative.`,
      },
      {
        question: r`A charged metal sphere is connected to the ground and changes from −3 nC to neutral. Compared with before, the number of protons in the sphere is:`,
        options: [r`Larger, since protons flowed in from the ground`, r`Smaller, since protons left along with the charge`, r`The same, since only its electrons have moved`, r`Larger, since each lost electron became a proton`],
        correctAnswer: 2,
        explanation: r`Only electrons move in a solid: the sphere's extra electrons flowed into the ground, and its protons stayed locked in the nuclei. Protons flowing in or out is the common trap, and electrons do not turn into protons when a sphere is grounded.`,
      },
    ],
  },
  [r`How does a sodium atom become Na⁺, and a chlorine atom Cl⁻?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A potassium atom, with 19 protons and 19 electrons, forms the ion K⁺. What happened, and what is the ion's charge? (e = 1.6 × 10⁻¹⁹ C)`,
        options: [r`It gained one proton; its charge is +1.6 × 10⁻¹⁹ C`, r`It lost one electron; its charge is −1.6 × 10⁻¹⁹ C`, r`It gained one electron; its charge is +1.6 × 10⁻¹⁹ C`, r`It lost one electron; its charge is +1.6 × 10⁻¹⁹ C`],
        correctAnswer: 3,
        explanation: r`Like sodium forming Na⁺, potassium loses one electron, leaving 19 protons and 18 electrons, a charge of +e = +1.6 × 10⁻¹⁹ C. Gaining a proton would change the element, losing an electron cannot give a negative charge, and gaining an electron would make the ion negative.`,
      },
      {
        question: r`An ion has 11 protons and 10 electrons. Which ion is it, and how did it form from a neutral atom?`,
        options: [r`Na⁺, from a sodium atom that lost an electron`, r`Na⁻, from a sodium atom that gained an electron`, r`Ne⁺, from a neon atom that gained a proton`, r`Na⁺, from a sodium atom that gained a proton`],
        correctAnswer: 0,
        explanation: r`The 11 protons make it sodium, and one fewer electron than protons gives +e, so it is Na⁺, formed when a neutral sodium atom (11 electrons) lost one electron. An ion with fewer electrons than protons cannot be negative, and ions form by moving electrons, not by gaining protons.`,
      },
    ],
  },
  [r`What does it mean that charge is quantized?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Which list contains ONLY net charges that an object could actually carry?`,
        options: [r`+e, −1.5e and +4e`, r`−3e, +0.5e and 0`, r`0, −2e and +7e`, r`+2e, −e and +2.5e`],
        correctAnswer: 2,
        explanation: r`Every net charge is a whole-number multiple of e (q = ne), and 0, −2e and +7e all have whole-number n. Each of the other lists includes a half-multiple, −1.5e, +0.5e or +2.5e, which cannot exist.`,
      },
      {
        question: r`Why can no object ever carry a net charge of +2.5e?`,
        options: [r`Charges above 2e are always rounded to whole numbers`, r`Net charge comes from whole particles, each ±e`, r`Only negative charges are quantized, not positive`, r`An object must stay neutral once it has gained 2e`],
        correctAnswer: 1,
        explanation: r`A net charge is an imbalance of whole protons and electrons, each carrying exactly +e or −e, so the total is always a whole multiple of e. Nothing is rounded, positive charges are quantized just like negative ones, and an object can carry any whole multiple of e.`,
      },
    ],
  },
  [r`How do you find the number of extra or missing electrons from an object's charge?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A cloud droplet's charge is measured at −4.8 × 10⁻¹⁸ C. Which describes its electrons? (e = 1.6 × 10⁻¹⁹ C)`,
        options: [r`30 missing electrons`, r`3 extra electrons`, r`300 extra electrons`, r`30 extra electrons`],
        correctAnswer: 3,
        explanation: r`n = |q|/e = 4.8 × 10⁻¹⁸ C ÷ 1.6 × 10⁻¹⁹ C = 3.0 × 10¹ = 30, and a negative charge means extra electrons. "Missing" reverses the sign, while 3 and 300 each slip a power of ten in the division.`,
      },
      {
        question: r`A rubbed balloon carries −0.80 μC. How many extra electrons does it carry? (e = 1.6 × 10⁻¹⁹ C)`,
        options: [r`5.0 × 10¹² extra electrons`, r`5.0 × 10⁹ extra electrons`, r`1.3 × 10⁻²⁵ extra electrons`, r`2.0 × 10¹² extra electrons`],
        correctAnswer: 0,
        explanation: r`n = |q|/e = 0.80 × 10⁻⁶ C ÷ 1.6 × 10⁻¹⁹ C = 0.50 × 10¹³ = 5.0 × 10¹². 5.0 × 10⁹ treats μC as nC, 1.3 × 10⁻²⁵ multiplies by e instead of dividing, and 2.0 × 10¹² divides 1.6 by 0.80 instead of 0.80 by 1.6.`,
      },
      {
        question: r`Sphere A carries +6.4 nC and sphere B carries −1.6 nC. How does the number of electrons A is missing compare with the number of extra electrons on B?`,
        options: [r`One fourth as many`, r`5 times as many`, r`4 times as many`, r`4.0 × 10¹⁰ times as many`],
        correctAnswer: 2,
        explanation: r`n = |q|/e, so A is missing 6.4 × 10⁻⁹ ÷ 1.6 × 10⁻¹⁹ = 4.0 × 10¹⁰ electrons and B has 1.0 × 10¹⁰ extra: 4 times as many. One fourth inverts the ratio, 5 times adds the two charges before dividing by B's, and 4.0 × 10¹⁰ is A's electron count, not the ratio.`,
      },
      {
        question: r`A pollen grain picks up a charge of +1.6 × 10⁻¹⁵ C. Which describes its electrons? (e = 1.6 × 10⁻¹⁹ C)`,
        options: [r`1.0 × 10⁴ extra electrons`, r`1.0 × 10⁴ missing electrons`, r`1.0 × 10⁻⁴ missing electrons`, r`2.6 × 10⁻³⁴ missing electrons`],
        correctAnswer: 1,
        explanation: r`n = |q|/e = 1.6 × 10⁻¹⁵ C ÷ 1.6 × 10⁻¹⁹ C = 1.0 × 10⁴, and a positive charge means electrons are missing. "Extra" reverses the sign, 1.0 × 10⁻⁴ subtracts the exponents the wrong way, and 2.6 × 10⁻³⁴ multiplies by e instead of dividing.`,
      },
      {
        question: r`The leaves of an electroscope together carry −0.48 nC. How many extra electrons is that? (e = 1.6 × 10⁻¹⁹ C)`,
        options: [r`3.0 × 10⁹`, r`3.0 × 10¹⁸`, r`3.0 × 10¹²`, r`7.7 × 10⁻²⁹`],
        correctAnswer: 0,
        explanation: r`n = |q|/e = 0.48 × 10⁻⁹ C ÷ 1.6 × 10⁻¹⁹ C = 0.30 × 10¹⁰ = 3.0 × 10⁹. 3.0 × 10¹⁸ leaves out the nano, 3.0 × 10¹² treats nC as μC, and 7.7 × 10⁻²⁹ multiplies by e instead of dividing.`,
      },
      {
        question: r`A metal ball carrying −4.0 μC is connected to the ground and becomes neutral. How many electrons flow off it? (e = 1.6 × 10⁻¹⁹ C)`,
        options: [r`2.5 × 10¹⁰`, r`6.4 × 10⁻²⁵`, r`2.5 × 10¹⁹`, r`2.5 × 10¹³`],
        correctAnswer: 3,
        explanation: r`The ball's extra electrons all leave, and their number is n = |q|/e = 4.0 × 10⁻⁶ C ÷ 1.6 × 10⁻¹⁹ C = 2.5 × 10¹³. 2.5 × 10¹⁰ treats μC as nC, 2.5 × 10¹⁹ leaves out the micro, and 6.4 × 10⁻²⁵ multiplies by e instead of dividing.`,
      },
    ],
  },
  [r`What does conservation of charge say about rubbing a balloon on hair?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Before rubbing, a balloon carries −2 nC and a wool cloth carries +5 nC. They are rubbed together with nothing else involved, and the balloon ends at −9 nC. What is the cloth's charge now?`,
        options: [r`+9 nC`, r`+7 nC`, r`+12 nC`, r`−6 nC`],
        correctAnswer: 2,
        explanation: r`The total charge of the isolated pair stays at −2 nC + 5 nC = +3 nC, so the cloth now has +3 nC − (−9 nC) = +12 nC. +9 nC assumes the two charges are always equal and opposite, which holds only for a neutral start, +7 nC is just the change in charge, and −6 nC subtracts the wrong way.`,
      },
      {
        question: r`A student rubs a neutral balloon on neutral hair for twice as long as before, with nothing else involved. Which statement about the balloon and hair together is true?`,
        options: [r`The total charge doubles, since rubbing makes charge`, r`More electrons move, but the total still adds to zero`, r`Both become negative, since each one gains electrons`, r`Protons begin to move too, since the rubbing lasts longer`],
        correctAnswer: 1,
        explanation: r`Rubbing longer can move more electrons from the hair to the balloon, but rubbing only moves charge and never creates it, so the balloon's −Q and the hair's +Q still total zero. Charge is not made by rubbing, both cannot gain electrons, and protons stay locked in the nuclei however long the rubbing lasts.`,
      },
    ],
  },
  [r`How is charge conserved when a neutron in a nucleus turns into a proton?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A carbon-14 nucleus (6 protons, 8 neutrons) decays when one of its neutrons turns into a proton. What is the charge of the new nucleus, and what balances the change?`,
        options: [r`+6e, since a neutron changing cannot alter charge`, r`+7e, balanced by the antineutrino's charge of −e`, r`+5e, since the electron is taken from the nucleus`, r`+7e, balanced by the emitted electron's charge of −e`],
        correctAnswer: 3,
        explanation: r`The new nucleus has 7 protons, so its charge is +7e, one more than before; the electron created and emitted with the proton carries −e, so the total stays +6e. The antineutrino is neutral, the nucleus's charge does change, and no electron is removed from the nucleus to lower its charge.`,
      },
      {
        question: r`In positron emission, a proton inside a nucleus becomes a neutron, and a light particle is emitted along with a neutral neutrino. What charge must that light particle carry?`,
        options: [r`A charge of +e`, r`A charge of −e`, r`A charge of 0`, r`A charge of +2e`],
        correctAnswer: 0,
        explanation: r`Before the change the charge is +e (the proton); afterward the neutron and the neutrino are both neutral, so the emitted particle must carry +e to keep the total at +e. A charge of −e or 0 would leave the total at −e or 0, and +2e would raise it to +2e.`,
      },
    ],
  },
  [r`Why does charging an object barely change its mass?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A student argues that a rod charged to +1 μC should weigh noticeably less, because protons are about 1800 times heavier than electrons. What is wrong with the argument?`,
        options: [r`Protons do leave, but far too few to weigh`, r`No protons leave; only light electrons do`, r`A positive rod gains mass, so it weighs more`, r`Charge has no mass, so the mass is unchanged`],
        correctAnswer: 1,
        explanation: r`A solid is charged only by moving electrons; the rod turns positive by losing electrons, each just 9.1 × 10⁻³¹ kg, so its mass falls by an unmeasurably small amount. No protons leave at all, a positive rod does not gain mass, and the electrons that leave do carry a tiny mass.`,
      },
      {
        question: r`A 1.0 g bead (1.0 × 10⁻³ kg) gains about 10¹² electrons, which adds roughly 10⁻¹⁸ kg. About what fraction of its mass is that?`,
        options: [r`1 part in 10¹⁸`, r`1 part in 10²¹`, r`1 part in 10¹⁵`, r`1 part in 10³`],
        correctAnswer: 2,
        explanation: r`The fraction is 10⁻¹⁸ kg ÷ 10⁻³ kg = 10⁻¹⁵, one part in 10¹⁵, far below what any balance can detect. 1 part in 10¹⁸ ignores the bead's own mass, 1 part in 10²¹ multiplies the two masses, and 1 part in 10³ divides the wrong way round.`,
      },
    ],
  },
  [r`How do you turn a number of electrons gained or lost into a charge?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A neutral wool cap gains 2.0 × 10¹¹ electrons from a plastic slide. What is its charge in nanocoulombs? (e = 1.6 × 10⁻¹⁹ C)`,
        options: [r`+32 nC`, r`−32 nC`, r`−3.2 nC`, r`−320 nC`],
        correctAnswer: 1,
        explanation: r`q = −ne = −2.0 × 10¹¹ × 1.6 × 10⁻¹⁹ C = −3.2 × 10⁻⁸ C = −32 nC, negative because the cap gained electrons. +32 nC uses the sign for missing electrons, and −3.2 nC and −320 nC each slip a power of ten when converting to nanocoulombs.`,
      },
      {
        question: r`A neutral nylon brush gains 5.0 × 10¹³ electrons from a dog's coat. What is the brush's charge? (e = 1.6 × 10⁻¹⁹ C)`,
        options: [r`+8.0 μC`, r`−0.80 μC`, r`−8.0 nC`, r`−8.0 μC`],
        correctAnswer: 3,
        explanation: r`q = −ne = −5.0 × 10¹³ × 1.6 × 10⁻¹⁹ C = −8.0 × 10⁻⁶ C = −8.0 μC. The positive value is the sign for missing electrons, −0.80 μC slips a power of ten, and −8.0 nC reads 10⁻⁶ C as a nanocoulomb.`,
      },
      {
        question: r`Object A, initially neutral, gains 4.0 × 10⁹ electrons. Object B, initially neutral, loses 1.0 × 10⁹ electrons. How does A's charge compare with B's?`,
        options: [r`4 times as large, and opposite in sign`, r`4 times as large, and the same sign`, r`One fourth as large, and opposite in sign`, r`Equal in size, and opposite in sign`],
        correctAnswer: 0,
        explanation: r`q = ±ne, so the size of the charge is proportional to n: A has −4.0 × 10⁹ e and B has +1.0 × 10⁹ e, 4 times as large and opposite in sign. Gaining and losing electrons give opposite signs, one fourth inverts the ratio, and equal sizes ignore the different numbers of electrons.`,
      },
      {
        question: r`A neutral metal ball on an insulating stand loses 1.0 × 10¹² electrons. What is its charge in microcoulombs? (e = 1.6 × 10⁻¹⁹ C)`,
        options: [r`−0.16 μC`, r`+1.6 μC`, r`+0.16 μC`, r`+0.16 nC`],
        correctAnswer: 2,
        explanation: r`q = +ne = 1.0 × 10¹² × 1.6 × 10⁻¹⁹ C = +1.6 × 10⁻⁷ C = +0.16 μC, positive because electrons are missing. The negative value is the sign for extra electrons, +1.6 μC slips a power of ten, and +0.16 nC uses the wrong prefix.`,
      },
      {
        question: r`During a storm, one region of a cloud gains 6.25 × 10¹⁹ extra electrons. What is the charge of that region? (e = 1.6 × 10⁻¹⁹ C)`,
        options: [r`+10 C`, r`−1.0 C`, r`−6.25 × 10¹⁹ C`, r`−10 C`],
        correctAnswer: 3,
        explanation: r`q = −ne = −6.25 × 10¹⁹ × 1.6 × 10⁻¹⁹ C = −10 C, since 6.25 × 1.6 = 10 and the powers of ten cancel. +10 C uses the sign for missing electrons, −1.0 C slips a power of ten, and −6.25 × 10¹⁹ C writes coulombs after a number of electrons.`,
      },
      {
        question: r`A tiny water droplet in a mist picks up 25 extra electrons. What is its charge? (e = 1.6 × 10⁻¹⁹ C)`,
        options: [r`−4.0 × 10⁻¹⁸ C`, r`+4.0 × 10⁻¹⁸ C`, r`−1.6 × 10²⁰ C`, r`−4.0 × 10⁻¹⁹ C`],
        correctAnswer: 0,
        explanation: r`q = −ne = −25 × 1.6 × 10⁻¹⁹ C = −40 × 10⁻¹⁹ C = −4.0 × 10⁻¹⁸ C. The positive value is the sign for missing electrons, −1.6 × 10²⁰ C divides 25 by e instead of multiplying, and −4.0 × 10⁻¹⁹ C loses a power of ten when tidying −40 × 10⁻¹⁹.`,
      },
    ],
  },
  [r`Two neutral objects are rubbed together. How are their charges related afterward?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Two neutral objects are rubbed together with nothing else involved. Which pair of readings could the two objects show afterward?`,
        options: [r`−4 nC and −4 nC`, r`+4 nC and −4 nC`, r`+4 nC and −2 nC`, r`+4 nC and 0 nC`],
        correctAnswer: 1,
        explanation: r`Every electron one object gains, the other loses, so their charges are equal and opposite and still total zero: +4 nC and −4 nC. Two negative readings give both objects the same sign, and +4 nC with −2 nC or with 0 nC leaves a net charge that rubbing cannot create.`,
      },
      {
        question: r`Two neutral objects are rubbed together, and object A ends up with 3.0 × 10¹⁰ more electrons than it started with. What happened to object B?`,
        options: [r`It gained 3.0 × 10¹⁰ electrons`, r`It gained 3.0 × 10¹⁰ protons`, r`It lost 1.5 × 10¹⁰ electrons`, r`It lost 3.0 × 10¹⁰ electrons`],
        correctAnswer: 3,
        explanation: r`The electrons A gained came from B, so B lost exactly 3.0 × 10¹⁰ electrons and is positive by the same amount that A is negative. B gaining electrons would give both the same sign, protons do not move in rubbing, and losing only half as many would not balance A's gain.`,
      },
    ],
  },
  [r`How do you find the change in an object's mass when it gains electrons?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A plastic sphere's mass rises by 9.1 × 10⁻²⁰ kg because of the electrons it gained. How many electrons did it gain? ($m_e$ = 9.1 × 10⁻³¹ kg)`,
        options: [r`1.0 × 10¹²`, r`1.0 × 10¹⁰`, r`1.0 × 10¹¹`, r`8.3 × 10⁻⁵⁰`],
        correctAnswer: 2,
        explanation: r`Rearrange Δm = n $m_e$ to n = Δm/$m_e$ = 9.1 × 10⁻²⁰ kg ÷ 9.1 × 10⁻³¹ kg = 10⁻²⁰⁺³¹ = 1.0 × 10¹¹. 1.0 × 10¹² and 1.0 × 10¹⁰ slip the exponent subtraction by one, and 8.3 × 10⁻⁵⁰ multiplies the two masses instead of dividing.`,
      },
      {
        question: r`A small plastic bead picks up a charge of −0.32 nC by gaining electrons. By how much does its mass increase? (e = 1.6 × 10⁻¹⁹ C; $m_e$ = 9.1 × 10⁻³¹ kg)`,
        options: [r`1.8 × 10⁻²¹ kg`, r`1.8 × 10⁻¹⁸ kg`, r`2.9 × 10⁻⁴⁰ kg`, r`1.8 × 10⁻¹² kg`],
        correctAnswer: 0,
        explanation: r`First n = |q|/e = 3.2 × 10⁻¹⁰ C ÷ 1.6 × 10⁻¹⁹ C = 2.0 × 10⁹, then Δm = n $m_e$ = 2.0 × 10⁹ × 9.1 × 10⁻³¹ kg ≈ 1.8 × 10⁻²¹ kg. 1.8 × 10⁻¹⁸ kg treats nC as μC, 1.8 × 10⁻¹² kg leaves out the nano, and 2.9 × 10⁻⁴⁰ kg multiplies the charge by $m_e$ without finding n.`,
      },
      {
        question: r`About how many extra electrons would an object need to gain for its mass to rise by 1.0 μg? ($m_e$ = 9.1 × 10⁻³¹ kg)`,
        options: [r`About 1.1 × 10²⁴`, r`About 9.1 × 10⁻⁴⁰`, r`About 1.1 × 10¹⁸`, r`About 1.1 × 10²¹`],
        correctAnswer: 3,
        explanation: r`1.0 μg = 10⁻⁶ g = 1.0 × 10⁻⁹ kg, so n = Δm/$m_e$ = 1.0 × 10⁻⁹ kg ÷ 9.1 × 10⁻³¹ kg ≈ 1.1 × 10²¹, a charge of over 100 C, which is why charging never shows on a balance. 1.1 × 10²⁴ treats μg as 10⁻⁶ kg, 1.1 × 10¹⁸ uses 10⁻¹² kg, and 9.1 × 10⁻⁴⁰ multiplies instead of dividing.`,
      },
      {
        question: r`A neutral aluminum can loses 4.0 × 10¹² electrons when it is charged. How does its mass change? ($m_e$ = 9.1 × 10⁻³¹ kg)`,
        options: [r`It increases by 3.6 × 10⁻¹⁸ kg`, r`It decreases by 3.6 × 10⁻¹⁸ kg`, r`It decreases by 3.6 × 10⁻¹⁹ kg`, r`It decreases by 6.7 × 10⁻¹⁵ kg`],
        correctAnswer: 1,
        explanation: r`The can loses the mass of the electrons that leave: Δm = n $m_e$ = 4.0 × 10¹² × 9.1 × 10⁻³¹ kg = 36.4 × 10⁻¹⁹ kg ≈ 3.6 × 10⁻¹⁸ kg, a decrease. An increase gets the direction backward, 3.6 × 10⁻¹⁹ kg slips a power of ten, and 6.7 × 10⁻¹⁵ kg uses the proton's mass, though protons never leave a charged solid.`,
      },
      {
        question: r`Shuffling across a carpet, a person picks up 3.0 × 10¹³ extra electrons. By how much does the person's mass increase? ($m_e$ = 9.1 × 10⁻³¹ kg)`,
        options: [r`2.7 × 10⁻¹⁸ kg`, r`3.0 × 10⁻⁴⁴ kg`, r`2.7 × 10⁻¹⁷ kg`, r`4.8 × 10⁻⁶ kg`],
        correctAnswer: 2,
        explanation: r`Δm = n $m_e$ = 3.0 × 10¹³ × 9.1 × 10⁻³¹ kg = 27.3 × 10⁻¹⁸ kg ≈ 2.7 × 10⁻¹⁷ kg. 2.7 × 10⁻¹⁸ kg slips a power of ten when tidying 27.3 × 10⁻¹⁸, 3.0 × 10⁻⁴⁴ kg divides $m_e$ by n, and 4.8 × 10⁻⁶ kg multiplies by e, which gives the charge in coulombs, not a mass.`,
      },
      {
        question: r`A comb gains 1.0 × 10¹⁴ electrons. What is its mass increase in grams? ($m_e$ = 9.1 × 10⁻³¹ kg)`,
        options: [r`9.1 × 10⁻¹⁴ g`, r`9.1 × 10⁻¹⁷ g`, r`9.1 × 10⁻²⁰ g`, r`1.6 × 10⁻² g`],
        correctAnswer: 0,
        explanation: r`Δm = n $m_e$ = 1.0 × 10¹⁴ × 9.1 × 10⁻³¹ kg = 9.1 × 10⁻¹⁷ kg, and 1 kg = 1000 g, so Δm = 9.1 × 10⁻¹⁴ g. 9.1 × 10⁻¹⁷ g skips the conversion, 9.1 × 10⁻²⁰ g divides by 1000 instead of multiplying, and 1.6 × 10⁻² g uses e in place of the electron's mass.`,
      },
    ],
  },
  [r`An object with an excess of electrons then loses electrons. How do you find its new charge?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A charged pith ball holds −4.8 nC. Touching a grounded pin briefly drains 1.0 × 10¹⁰ of its electrons away. What charge does the ball hold afterward? (e = 1.6 × 10⁻¹⁹ C)`,
        options: [r`+1.6 nC`, r`−3.2 nC`, r`−6.4 nC`, r`+3.2 nC`],
        correctAnswer: 1,
        explanation: r`The electrons drained carry 1.0 × 10¹⁰ × 1.6 × 10⁻¹⁹ C = 1.6 nC of negative charge, so the ball goes from −4.8 nC to −4.8 nC + 1.6 nC = −3.2 nC. +1.6 nC uses only the electrons removed, −6.4 nC makes the charge more negative instead of more positive, and +3.2 nC flips the sign of the remainder.`,
      },
      {
        question: r`A sphere starts at −1.6 nC and ends at +4.8 nC after electrons are pulled off it. How many electrons were removed? (e = 1.6 × 10⁻¹⁹ C)`,
        options: [r`3.0 × 10¹⁰`, r`2.0 × 10¹⁰`, r`1.0 × 10¹⁰`, r`4.0 × 10¹⁰`],
        correctAnswer: 3,
        explanation: r`The charge rose by +4.8 nC − (−1.6 nC) = 6.4 nC, so n = 6.4 × 10⁻⁹ C ÷ 1.6 × 10⁻¹⁹ C = 4.0 × 10¹⁰: the excess was cancelled and a shortage created. 3.0 × 10¹⁰ ignores the starting excess, 2.0 × 10¹⁰ subtracts 1.6 from 4.8, and 1.0 × 10¹⁰ is only the starting excess.`,
      },
      {
        question: r`After 8.0 × 10¹⁰ electrons are removed from a metal plate, it reads +4.8 nC. What did the plate carry before? (e = 1.6 × 10⁻¹⁹ C)`,
        options: [r`−8.0 nC`, r`+18 nC`, r`−13 nC`, r`+8.0 nC`],
        correctAnswer: 0,
        explanation: r`Removing the electrons added 8.0 × 10¹⁰ × 1.6 × 10⁻¹⁹ C ≈ +12.8 nC, so the plate started at +4.8 nC − 12.8 nC = −8.0 nC. +18 nC adds the change instead of subtracting it, −13 nC is just the charge removed with a minus sign, and +8.0 nC gets the starting sign wrong.`,
      },
      {
        question: r`A brass rod on a glass stand holds −3.0 μC. A positively charged probe touches it and draws 2.5 × 10¹³ electrons off it. What charge is left on the rod? (e = 1.6 × 10⁻¹⁹ C)`,
        options: [r`+4.0 μC`, r`−7.0 μC`, r`+1.0 μC`, r`−1.0 μC`],
        correctAnswer: 2,
        explanation: r`The electrons removed carry 2.5 × 10¹³ × 1.6 × 10⁻¹⁹ C = 4.0 μC, more than the 3.0 μC excess, so the rod ends at −3.0 μC + 4.0 μC = +1.0 μC. +4.0 μC uses only the electrons removed, −7.0 μC adds them to the excess, and −1.0 μC misses that the shortage makes the charge positive.`,
      },
      {
        question: r`To flip a pith ball's charge from −2.4 nC to +2.4 nC, how many electrons must be taken off it? (e = 1.6 × 10⁻¹⁹ C)`,
        options: [r`1.5 × 10¹⁰`, r`3.0 × 10¹⁰`, r`3.0 × 10¹³`, r`7.7 × 10⁻²⁸`],
        correctAnswer: 1,
        explanation: r`The charge must rise by 4.8 nC, so n = 4.8 × 10⁻⁹ C ÷ 1.6 × 10⁻¹⁹ C = 3.0 × 10¹⁰: half cancel the excess and half create the shortage. 1.5 × 10¹⁰ only makes the ball neutral, 3.0 × 10¹³ treats nC as μC, and 7.7 × 10⁻²⁸ multiplies by e instead of dividing.`,
      },
      {
        question: r`A dust grain has 40 extra electrons. It then loses 65 electrons. What is its charge now? (e = 1.6 × 10⁻¹⁹ C)`,
        options: [r`+1.0 × 10⁻¹⁷ C`, r`−4.0 × 10⁻¹⁸ C`, r`+4.0 × 10⁻¹⁸ C`, r`+1.7 × 10⁻¹⁷ C`],
        correctAnswer: 2,
        explanation: r`The first 40 electrons lost cancel the excess; the other 25 leave a shortage, so q = +25 × 1.6 × 10⁻¹⁹ C = +4.0 × 10⁻¹⁸ C. +1.0 × 10⁻¹⁷ C uses only the 65 removed, −4.0 × 10⁻¹⁸ C keeps the old sign, and +1.7 × 10⁻¹⁷ C adds the 40 to the 65.`,
      },
    ],
  },
  [r`How do you check whether a measured charge is possible?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A student records a bead's charge as +4.0 × 10⁻¹⁹ C. Is that a possible charge? (e = 1.6 × 10⁻¹⁹ C)`,
        options: [r`Yes, since it equals 4 elementary charges`, r`Yes, since it rounds to 3 elementary charges`, r`No, since it equals 2.5 elementary charges`, r`No, since it equals 0.4 elementary charges`],
        correctAnswer: 2,
        explanation: r`Divide by e: 4.0 × 10⁻¹⁹ C ÷ 1.6 × 10⁻¹⁹ C = 2.5, not a whole number, so the reading must be wrong. The 4.0 is a number of coulombs, not a count of charges, rounding is not allowed because charge is quantized, and 0.4 divides e by the reading instead of the reading by e.`,
      },
      {
        question: r`A lab group lists four measured charges on plastic beads. Which one must be a measurement error? (e = 1.6 × 10⁻¹⁹ C)`,
        options: [r`+1.2 × 10⁻¹⁸ C`, r`+6.4 × 10⁻¹⁹ C`, r`−9.6 × 10⁻¹⁹ C`, r`−3.2 × 10⁻¹⁸ C`],
        correctAnswer: 0,
        explanation: r`Dividing each by e: 1.2 × 10⁻¹⁸ C ÷ 1.6 × 10⁻¹⁹ C = 7.5, not a whole number, so that reading is impossible. The others give 4, 6 and 20, whole numbers, so they are possible whatever their signs.`,
      },
      {
        question: r`A charged foam ball reads 0.40 nC. Could this reading be right? (e = 1.6 × 10⁻¹⁹ C)`,
        options: [r`No, it equals 2.5 × 10⁹ e, not a whole number`, r`No, it equals 2.5e, not a whole number`, r`Yes, it equals 4.0 × 10⁹ e, a whole number`, r`Yes, it equals 2.5 × 10⁹ e, a whole number`],
        correctAnswer: 3,
        explanation: r`Divide by e: 4.0 × 10⁻¹⁰ C ÷ 1.6 × 10⁻¹⁹ C = 2.5 × 10⁹ = 2 500 000 000, a whole number, so the reading is possible. The 2.5 in 2.5 × 10⁹ is not a fraction of e, 2.5e leaves out the nano, and 4.0 × 10⁹ divides e by the reading instead of the reading by e.`,
      },
      {
        question: r`A charged mist droplet's charge is known to lie between 3.0 × 10⁻¹⁹ C and 6.0 × 10⁻¹⁹ C in size. Which charge sizes are possible? (e = 1.6 × 10⁻¹⁹ C)`,
        options: [r`Only the sizes 2e, 3e and 4e`, r`Only the sizes 2e and 3e`, r`Only the size 3e`, r`Every size within the range`],
        correctAnswer: 1,
        explanation: r`Allowed sizes are whole multiples of e: 2e = 3.2 × 10⁻¹⁹ C and 3e = 4.8 × 10⁻¹⁹ C lie in the range, but 4e = 6.4 × 10⁻¹⁹ C is above it and e = 1.6 × 10⁻¹⁹ C below it. Including 4e misses that it exceeds 6.0 × 10⁻¹⁹ C, 3e alone leaves out 2e, and charge cannot take every value.`,
      },
      {
        question: r`A probe reads −8.0 × 10⁻¹⁸ C on a speck of soot. What does dividing by e show? (e = 1.6 × 10⁻¹⁹ C)`,
        options: [r`5.0, a possible charge of 5 extra electrons`, r`50, a possible charge of 50 missing electrons`, r`1.3 × 10⁻³⁶, so the charge is impossible`, r`50, a possible charge of 50 extra electrons`],
        correctAnswer: 3,
        explanation: r`8.0 × 10⁻¹⁸ C ÷ 1.6 × 10⁻¹⁹ C = 5.0 × 10¹ = 50, a whole number, and the negative sign means 50 extra electrons. 5.0 slips a power of ten, "missing" ignores the negative sign, and 1.3 × 10⁻³⁶ multiplies by e instead of dividing.`,
      },
      {
        question: r`A charged dust grain on a balance reads −4.8 × 10⁻¹⁹ C, and a minute later −1.28 × 10⁻¹⁸ C. Is the change possible, and what happened? (e = 1.6 × 10⁻¹⁹ C)`,
        options: [r`Yes, the grain gained 5 electrons`, r`Yes, the grain lost 5 electrons`, r`Yes, the grain gained 8 electrons`, r`No, the change is not a multiple of e`],
        correctAnswer: 0,
        explanation: r`The charge went from −4.8 × 10⁻¹⁹ C to −12.8 × 10⁻¹⁹ C, a change of −8.0 × 10⁻¹⁹ C, and 8.0 × 10⁻¹⁹ ÷ 1.6 × 10⁻¹⁹ = 5, a whole number. The charge became more negative, so the grain gained 5 electrons; "lost" reverses this, 8 reads the 8.0 as a count, and the change is a whole multiple of e.`,
      },
    ],
  },
  [r`What are the common traps in charge-counting problems?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A neutral rod gains 5.0 × 10⁹ electrons from a neutral cloth. Which result for the CLOTH's charge avoids every common trap? (e = 1.6 × 10⁻¹⁹ C)`,
        options: [r`−8.0 × 10⁻¹⁰ C`, r`+8.0 × 10⁻¹⁰ C`, r`+5.0 × 10⁹ C`, r`+3.1 × 10²⁸ C`],
        correctAnswer: 1,
        explanation: r`The cloth lost the 5.0 × 10⁹ electrons the rod gained, so q = +5.0 × 10⁹ × 1.6 × 10⁻¹⁹ C = +8.0 × 10⁻¹⁰ C. The negative value gives the cloth the rod's sign, +5.0 × 10⁹ C writes coulombs after a number of electrons, and +3.1 × 10²⁸ C divides by e instead of multiplying.`,
      },
      {
        question: r`A sphere carrying +3.2 nC loses 1.0 × 10¹⁰ electrons, and a student answers "+1.6 nC". Which trap did the student fall into, and what is the right answer? (e = 1.6 × 10⁻¹⁹ C)`,
        options: [r`Used the wrong sign; it should be −1.6 nC`, r`Divided by e; it should be +6.3 × 10²⁸ C`, r`Ignored the start; it should be +4.8 nC`, r`No trap; +1.6 nC is already correct`],
        correctAnswer: 2,
        explanation: r`Losing 1.0 × 10¹⁰ electrons adds 1.0 × 10¹⁰ × 1.6 × 10⁻¹⁹ C = +1.6 nC to the starting +3.2 nC, giving +4.8 nC; the student ignored the starting charge. The student multiplied correctly, so neither the sign nor a division is the error, and +1.6 nC is only the change, not the new charge.`,
      },
    ],
  },
}
