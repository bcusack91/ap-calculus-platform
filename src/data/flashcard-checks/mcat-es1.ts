import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the Electrostatics Part 1 video deck (`mcat-es1`): one
 * per review card, keyed by the card's exact front text. Each asks the student
 * to use the card's idea in a new situation. Gate: scripts/flashcard-checks/validate.ts.
 * Further questions per card: variants/mcat-es1.p1.ts … p4.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  // Video 1
  [r`What symbol stands for charge, and what is its SI unit?`]: {
    question: r`A lab report describes a dust grain with the line "q = 5e". What do the two symbols in this line stand for?`,
    options: [r`q is the number of electrons; e is the electron's mass`, r`q is the grain's net charge; e is the number of electrons`, r`q is the grain's net charge; e is one proton's charge`, r`q is one proton's charge; e is the grain's net charge`],
    correctAnswer: 2,
    explanation: r`The symbol q is the net charge, and e is the elementary charge: the size of the charge on one proton (or one electron), 1.6 × 10⁻¹⁹ C. So "q = 5e" says the grain's net charge is five elementary charges. Reading e as a count of electrons or as the electron's mass, or swapping the roles of q and e, misreads the symbols.`,
  },
  [r`What charge does each of the three particles in an atom carry?`]: {
    question: r`An alpha particle is a helium nucleus made of 2 protons and 2 neutrons. What is its charge? (e = 1.6 × 10⁻¹⁹ C)`,
    options: [r`+3.2 × 10⁻¹⁹ C`, r`+6.4 × 10⁻¹⁹ C`, r`+1.6 × 10⁻¹⁹ C`, r`−3.2 × 10⁻¹⁹ C`],
    correctAnswer: 0,
    explanation: r`Each proton carries +e and each neutron carries no charge, so the charge is 2 × 1.6 × 10⁻¹⁹ C = +3.2 × 10⁻¹⁹ C. Counting all four particles gives +6.4 × 10⁻¹⁹ C, giving the nucleus only one elementary charge gives +1.6 × 10⁻¹⁹ C, and a negative value treats protons as negative.`,
  },
  [r`What are a microcoulomb and a nanocoulomb in coulombs, and why are everyday charges measured in them?`]: {
    question: r`A rubbed balloon carries a charge of 0.25 μC. A meter that reads in nanocoulombs would show:`,
    options: [r`25 nC`, r`2.5 × 10⁻⁴ nC`, r`2.5 × 10⁵ nC`, r`250 nC`],
    correctAnswer: 3,
    explanation: r`1 μC = 10⁻⁶ C and 1 nC = 10⁻⁹ C, so 1 μC = 1000 nC and 0.25 μC = 250 nC. Dividing by 1000 instead of multiplying gives 2.5 × 10⁻⁴ nC, using a factor of 10⁶ gives 2.5 × 10⁵ nC, and 25 nC uses a factor of 100.`,
  },
  [r`What one rule governs how two charges interact?`]: {
    question: r`A small negatively charged bead hangs 2 cm east of a large, strongly positive metal dome. Which describes the electric force on the DOME?`,
    options: [r`West, equal in size to the force on the bead`, r`East, equal in size to the force on the bead`, r`East, larger than the force on the bead`, r`West, larger than the force on the bead`],
    correctAnswer: 1,
    explanation: r`Unlike charges attract, so the positive dome is pulled toward the negative bead, which lies to its east. The two forces form a pair that is equal in size and opposite in direction, whatever the sizes of the charges. West would be a repulsion, and a larger force on the dome breaks the equal-and-opposite rule.`,
  },
  [r`What makes an object neutral, negative or positive?`]: {
    question: r`A neutral wool sock comes out of a dryer having lost 2.0 × 10⁹ electrons and nothing else. Which describes the sock now?`,
    options: [r`Negative, because it has given up negative particles`, r`Positive, because it has fewer electrons than protons`, r`Positive, because it now holds extra protons`, r`Neutral, because its number of protons is unchanged`],
    correctAnswer: 1,
    explanation: r`A neutral object has equal numbers of protons and electrons; losing electrons leaves fewer electrons than protons, so the sock is positive. Losing negative particles does not make it negative, its protons have not increased, and an unchanged proton count does not keep it neutral once the electrons are gone.`,
  },
  [r`When a solid is charged, which particles move, and why?`]: {
    question: r`A positively charged metal rod touches a neutral copper ball on an insulating stand, and the ball ends up positive. What moved during the contact?`,
    options: [r`Protons moved from the rod onto the ball`, r`Electrons moved from the rod onto the ball`, r`Protons moved onto the ball, electrons off it`, r`Electrons moved from the ball onto the rod`],
    correctAnswer: 3,
    explanation: r`In a solid only electrons move, because the protons are locked in the nuclei. The ball becomes positive by losing electrons, which are drawn onto the positive rod. Any answer with protons moving is the common trap, and electrons moving onto the ball would make it negative.`,
  },
  [r`How does a sodium atom become Na⁺, and a chlorine atom Cl⁻?`]: {
    question: r`A fluorine atom has 9 protons and 9 electrons. When it becomes the ion F⁻, what does the ion contain?`,
    options: [r`9 protons and 10 electrons`, r`8 protons and 9 electrons`, r`9 protons and 8 electrons`, r`10 protons and 9 electrons`],
    correctAnswer: 0,
    explanation: r`Like chlorine forming Cl⁻, fluorine gains one electron, so F⁻ keeps its 9 protons and has 10 electrons, a net charge of −e. Losing a proton or gaining a proton changes the element, and 9 protons with 8 electrons is a positive ion, F⁺.`,
  },
  [r`What does it mean that charge is quantized?`]: {
    question: r`An oil drop carries a charge of −5e. Electrons are then added to it or removed from it, one at a time. Which value can its charge never take?`,
    options: [r`A charge of +3e`, r`A charge of −7e`, r`A charge of −2.5e`, r`A charge of 0`],
    correctAnswer: 2,
    explanation: r`Charge is quantized: every net charge is a whole-number multiple of e, and each electron changes the charge by exactly e. So −2.5e can never occur. Removing 8 electrons gives +3e, adding 2 gives −7e, and removing 5 gives zero, all whole multiples.`,
  },
  [r`How do you find the number of extra or missing electrons from an object's charge?`]: {
    question: r`A glass rod rubbed with silk ends up with a charge of +3.2 nC. Which describes its electrons now? (e = 1.6 × 10⁻¹⁹ C)`,
    options: [r`2.0 × 10¹⁰ more electrons than when neutral`, r`5.1 × 10⁻²⁸ fewer electrons than when neutral`, r`2.0 × 10¹³ fewer electrons than when neutral`, r`2.0 × 10¹⁰ fewer electrons than when neutral`],
    correctAnswer: 3,
    explanation: r`n = |q|/e = 3.2 × 10⁻⁹ C ÷ 1.6 × 10⁻¹⁹ C = 2.0 × 10¹⁰, and a positive charge means electrons are missing. "More electrons" gets the sign backward, 5.1 × 10⁻²⁸ multiplies by e instead of dividing, and 2.0 × 10¹³ treats nC as μC.`,
  },
  [r`What does conservation of charge say about rubbing a balloon on hair?`]: {
    question: r`A neutral balloon is rubbed on a neutral cat's fur with nothing else involved. A student then records the balloon at −15 nC and the fur at +10 nC. What should the student conclude?`,
    options: [r`Rubbing created 5 nC of new negative charge`, r`A reading is wrong, as the total must stay zero`, r`Both readings fit, as any two charges can arise`, r`Electrons moved, but charges need not add to zero`],
    correctAnswer: 1,
    explanation: r`The total charge of an isolated system never changes, so the balloon and fur must still add to zero: the balloon at −15 nC requires the fur at +15 nC. Rubbing only moves electrons; it never creates charge, so "created 5 nC" and "need not add to zero" both break conservation, and two charges that do not cancel cannot both be right.`,
  },
  [r`How is charge conserved when a neutron in a nucleus turns into a proton?`]: {
    question: r`A student writes the decay of a neutron inside a nucleus as "neutron → proton + antineutrino", leaving out the electron. Why can't that be the whole reaction?`,
    options: [r`The charge would go from 0 before to +e after`, r`The charge would go from +e before to 0 after`, r`The charge would go from 0 before to −e after`, r`The charge balances, but no proton can form`],
    correctAnswer: 0,
    explanation: r`The neutron has charge 0, while a proton (+e) plus a neutral antineutrino totals +e, so charge would not be conserved. The emitted electron supplies −e and brings the total back to 0. The neutron does not start at +e, the products do not total −e, and the charge does not balance without the electron.`,
  },
  [r`Why does charging an object barely change its mass?`]: {
    question: r`A metal sphere on an insulating stand is made positive by removing 1.0 × 10¹⁰ electrons from it. How does its mass change?`,
    options: [r`It rises slightly, since it is now positively charged`, r`It stays exactly the same, since charge has no mass`, r`It drops slightly, by far too little to weigh`, r`It drops by the mass of 1.0 × 10¹⁰ protons`],
    correctAnswer: 2,
    explanation: r`Removing electrons removes their mass, but each is only 9.1 × 10⁻³¹ kg, so 10¹⁰ of them weigh about 10⁻²⁰ kg: a real but unmeasurable drop. A positive charge does not add mass, the electrons that leave do carry mass, and no protons leave a charged solid.`,
  },
  // Video 2
  [r`How do you turn a number of electrons gained or lost into a charge?`]: {
    question: r`A neutral dust grain in a dry room loses 3.0 × 10⁸ electrons. What is its charge now? (e = 1.6 × 10⁻¹⁹ C)`,
    options: [r`−4.8 × 10⁻¹¹ C`, r`+1.9 × 10²⁷ C`, r`+4.8 × 10⁻¹¹ C`, r`+3.0 × 10⁸ C`],
    correctAnswer: 2,
    explanation: r`q = +ne = 3.0 × 10⁸ × 1.6 × 10⁻¹⁹ C = +4.8 × 10⁻¹¹ C, positive because electrons are missing. The negative value is the sign for extra electrons, +1.9 × 10²⁷ C divides by e instead of multiplying, and +3.0 × 10⁸ C writes coulombs after a number of electrons.`,
  },
  [r`Two neutral objects are rubbed together. How are their charges related afterward?`]: {
    question: r`A neutral plastic straw is rubbed with a neutral paper towel, with nothing else involved. The straw then repels a negatively charged balloon. What is the towel's charge?`,
    options: [r`Positive, equal in size to the straw's charge`, r`Negative, equal in size to the straw's charge`, r`Positive, larger in size than the straw's charge`, r`Zero, because only the straw became charged`],
    correctAnswer: 0,
    explanation: r`The straw repels a negative balloon, so the straw is negative. Every electron it gained came from the towel, so the towel is positive by the same amount and the total stays zero. Giving the towel the same sign is the common trap, a larger towel charge would not cancel, and the towel cannot stay neutral.`,
  },
  [r`How do you find the change in an object's mass when it gains electrons?`]: {
    question: r`A neutral rubber glove picks up 2.0 × 10¹² electrons from a cat's fur. By how much does its mass increase? (electron mass $m_e$ = 9.1 × 10⁻³¹ kg)`,
    options: [r`1.8 × 10⁻¹⁹ kg`, r`1.8 × 10⁻¹⁸ kg`, r`4.6 × 10⁻⁴³ kg`, r`2.2 × 10⁴² kg`],
    correctAnswer: 1,
    explanation: r`Δm = n $m_e$ = (2.0 × 10¹²)(9.1 × 10⁻³¹ kg) = 18.2 × 10⁻¹⁹ kg ≈ 1.8 × 10⁻¹⁸ kg. 1.8 × 10⁻¹⁹ kg drops a power of ten when tidying 18.2 × 10⁻¹⁹, 4.6 × 10⁻⁴³ kg divides $m_e$ by n, and 2.2 × 10⁴² kg divides n by $m_e$.`,
  },
  [r`An object with an excess of electrons then loses electrons. How do you find its new charge?`]: {
    question: r`A small brass bead carries 2.0 × 10¹⁰ more electrons than protons. A student strips 7.0 × 10¹⁰ electrons off it. What charge does the bead end with? (e = 1.6 × 10⁻¹⁹ C)`,
    options: [r`+11 nC`, r`−8.0 nC`, r`+14 nC`, r`+8.0 nC`],
    correctAnswer: 3,
    explanation: r`The first 2.0 × 10¹⁰ removed cancel the excess; the other 5.0 × 10¹⁰ leave a shortage, so q = +5.0 × 10¹⁰ × 1.6 × 10⁻¹⁹ C = +8.0 × 10⁻⁹ C = +8.0 nC. +11 nC uses only the electrons removed, +14 nC adds the excess to them, and −8.0 nC misses that a shortage is positive.`,
  },
  [r`How do you check whether a measured charge is possible?`]: {
    question: r`A charge sensor shows that a dust speck carries −2.4 × 10⁻¹⁸ C. Is this a possible charge, and what does it mean? (e = 1.6 × 10⁻¹⁹ C)`,
    options: [r`Yes, it equals 15 extra electrons`, r`No, it equals 1.5 extra electrons`, r`Yes, it equals 15 missing electrons`, r`No, it equals 3.8 × 10⁻³⁷ electrons`],
    correctAnswer: 0,
    explanation: r`Divide by e: 2.4 × 10⁻¹⁸ C ÷ 1.6 × 10⁻¹⁹ C = 15, a whole number, so the reading is possible, and the negative sign means 15 extra electrons. 1.5 comes from dropping a power of ten, "missing" ignores the negative sign, and 3.8 × 10⁻³⁷ multiplies by e instead of dividing.`,
  },
  [r`What are the common traps in charge-counting problems?`]: {
    question: r`A student works this problem: "A ball gains 2.0 × 10¹⁰ electrons, so q = (2.0 × 10¹⁰)/(1.6 × 10⁻¹⁹ C) = 1.25 × 10²⁹ C." What is wrong, and what is the correct charge?`,
    options: [r`Only the sign; the charge is −1.25 × 10²⁹ C`, r`Nothing; the charge is +1.25 × 10²⁹ C`, r`It divides by e; the charge is −3.2 × 10⁻⁹ C`, r`It divides by e; the charge is +3.2 × 10⁻⁹ C`],
    correctAnswer: 2,
    explanation: r`A number of electrons is turned into a charge by multiplying by e, and extra electrons make the charge negative: q = −2.0 × 10¹⁰ × 1.6 × 10⁻¹⁹ C = −3.2 × 10⁻⁹ C. Fixing only the sign keeps the division trap, the student's answer is not right, and +3.2 × 10⁻⁹ C fixes the division but gives a ball with extra electrons a positive sign.`,
  },
  // Video 3
  [r`In the contact rule for two identical spheres, what do $q_1$, $q_2$ and $q_{\text{each}}$ stand for, and what is their SI unit?`]: {
    question: r`Two identical metal spheres carry −4.0 nC and +10 nC before they touch. A student writes q₁ = 4.0 nC and q₂ = 10 nC, and gets 7.0 nC for the charge on each sphere afterward. What went wrong?`,
    options: [
      r`The rule needs q₁ − q₂, not q₁ + q₂`,
      r`The answer is the pair's total, not one sphere's`,
      r`q₁ was entered without its negative sign`,
      r`The charges had to be entered in coulombs`,
    ],
    correctAnswer: 2,
    explanation: r`q₁ and q₂ are the charges before contact WITH their signs, so q₁ = −4.0 nC and each sphere ends with (−4.0 + 10)/2 = +3.0 nC. The rule adds the charges rather than subtracting them, its result is the charge on each sphere rather than the total, and any unit works as long as all the charges use it.`,
  },
  [r`What is the difference between a conductor and an insulator?`]: {
    question: r`A charged probe touches one end of a long, thin strip, and a detector at the far end picks up the charge almost at once. Which strip could it be?`,
    options: [
      r`A strip of aluminum foil`,
      r`A strip of dry rubber`,
      r`A strip of dry glass`,
      r`A plastic drinking straw`,
    ],
    correctAnswer: 0,
    explanation: r`Charge reaches the far end only if it can move freely through the material, which makes the strip a conductor, and aluminum is a metal. Rubber, glass and plastic are insulators: charge put on them stays where it was placed, so the detector at the far end would pick up nothing.`,
  },
  [r`Where does excess charge end up on a conductor, and why?`]: {
    question: r`A hollow metal sphere sits on an insulating stand. A charged probe is pushed through a small hole and touched to the INSIDE of its wall. Once the charges settle, where is the excess charge?`,
    options: [
      r`On the inner surface, where the probe touched`,
      r`Spread evenly through the thickness of the wall`,
      r`In the hollow space at the center of the sphere`,
      r`On the outer surface, spread over the sphere`,
    ],
    correctAnswer: 3,
    explanation: r`The extra charges repel one another and move as far apart as they can, which puts them all on the outer surface, wherever they were added. They do not stay on the inner surface where the probe touched, they do not sit inside the metal, where free charges would still feel a push, and the empty hollow holds no charge.`,
  },
  [r`How does charging by friction work, and what charges result?`]: {
    question: r`A neutral glass rod is rubbed with a neutral silk cloth, and the rod ends up positively charged. What happened during the rubbing, and what is the charge on the silk?`,
    options: [
      r`Protons moved onto the rod; the silk is negative`,
      r`Electrons moved onto the silk; it is now negative`,
      r`Electrons moved onto the rod; the silk is positive`,
      r`Electrons moved onto the silk; it stays neutral`,
    ],
    correctAnswer: 1,
    explanation: r`Rubbing moves electrons, never protons. The rod became positive, so it lost electrons, and they went onto the silk, which is left with an equal negative charge. Electrons moving onto the rod would make it negative, and the silk cannot stay neutral after gaining electrons.`,
  },
  [r`What charge does each of two identical conducting spheres end with after they touch?`]: {
    question: r`Two matching aluminum balls on plastic posts carry −9.0 nC and +3.0 nC. They are pressed together for a moment and then pulled apart. What charge does each ball carry now?`,
    options: [r`−6.0 nC on each`, r`−3.0 nC on each`, r`+3.0 nC on each`, r`0 nC on each`],
    correctAnswer: 1,
    explanation: r`Each sphere ends with (q₁ + q₂)/2 = (−9.0 + 3.0)/2 = −3.0 nC. The value −6.0 nC is the total left unsplit, +3.0 nC has the wrong sign, and 0 nC assumes the charges cancel, which happens only when they are equal and opposite.`,
  },
  [r`What are the four steps of charging a metal sphere by induction?`]: {
    question: r`A student brings a charged rod close to a neutral metal sphere on an insulating stand and then takes the rod away, without ever connecting a ground wire. What is the sphere's charge now?`,
    options: [
      r`Opposite to the rod, held on the near side`,
      r`The same as the rod, spread over the surface`,
      r`Opposite to the rod, spread over the surface`,
      r`Zero, since no charge entered or left it`,
    ],
    correctAnswer: 3,
    explanation: r`Without the ground step no electrons can enter or leave the sphere; they only shift while the rod is near and shift back when it goes, so the sphere ends neutral. A charge opposite to the rod needs the ground wire to be connected and then removed with the rod still in place, and the rod's own sign arrives only by contact.`,
  },
  [r`During induction, which way do electrons move through the ground wire for a positive rod, and for a negative rod?`]: {
    question: r`A negatively charged balloon is held near a neutral metal can, and the can is joined to a metal water pipe by a wire. What moves through the wire while the balloon stays near?`,
    options: [
      r`Electrons, from the can down to the pipe`,
      r`Electrons, up from the pipe onto the can`,
      r`Positive charge, up from the pipe to the can`,
      r`Positive charge, from the can down to the pipe`,
    ],
    correctAnswer: 0,
    explanation: r`The negative balloon repels the can's electrons, and the wire gives them a path, so electrons are pushed down into the pipe and the ground. Electrons come up from the ground only for a positive rod, and positive charge does not flow through a metal wire: only electrons move in solids.`,
  },
  [r`What sign does each charging method give, compared with the charge used?`]: {
    question: r`A neutral metal sphere ends up with a positive charge. Which of these could have given it that charge?`,
    options: [
      r`Induction using a positively charged rod`,
      r`Contact with a negatively charged rod`,
      r`Induction using a negatively charged rod`,
      r`Grounding it with no charged rod nearby`,
    ],
    correctAnswer: 2,
    explanation: r`Induction gives the sign opposite to the rod, so a negative rod used by induction leaves the sphere positive. Induction with a positive rod would leave it negative, contact with a negative rod would leave it negative, and grounding a neutral sphere with nothing nearby leaves it neutral.`,
  },
  [r`How does a charged object attract a neutral insulator, and a neutral conductor?`]: {
    question: r`A positively charged rod is held near a neutral metal ball hanging from a silk thread, and the ball swings toward the rod. Why is the pull on the ball stronger than the push?`,
    options: [
      r`Protons shift to its far side, away from the rod`,
      r`Electrons jump from the rod onto the ball's near side`,
      r`The ball takes a net negative charge from the air`,
      r`Electrons gather on its near side, closer to the rod`,
    ],
    correctAnswer: 3,
    explanation: r`The rod pulls the ball's free electrons to its near side and leaves positive charge on the far side. The negative charge is closer, so its attraction beats the repulsion of the farther positive charge. Protons do not move, no charge jumps from the rod without contact, and the ball stays neutral overall.`,
  },
  [r`Why is an attraction not proof that an object is charged?`]: {
    question: r`A charged plastic comb is held near a tiny dust grain, and the grain is pulled toward the comb. What can be concluded about the grain?`,
    options: [
      r`It must carry a charge opposite to the comb's`,
      r`It may be neutral or opposite to the comb's sign`,
      r`It must be neutral, as a charged grain is repelled`,
      r`It must be a metal, as insulators are not pulled`,
    ],
    correctAnswer: 1,
    explanation: r`A charged comb attracts an opposite charge, but it also attracts a neutral grain by polarizing it, so the grain may be neutral or oppositely charged. Insisting on an opposite charge is the trap the attraction sets, an opposite charge is attracted rather than repelled, and insulators are pulled too, through their shifted electron clouds.`,
  },
  [r`Which parts of a cell conduct and which insulate, and what does this let a membrane do?`]: {
    question: r`At rest, a neuron holds excess negative charge along the inner face of its membrane and excess positive charge along the outer face. Which property of the cell's parts makes this possible?`,
    options: [
      r`The bilayer insulates, and the fluids on each side conduct`,
      r`The bilayer conducts, and the fluids on each side insulate`,
      r`The bilayer and both fluids all let charge move freely`,
      r`The bilayer and both fluids all keep charge in place`,
    ],
    correctAnswer: 0,
    explanation: r`The salt solutions inside and outside conduct, so charge can gather at the two faces, and the lipid bilayer between them insulates, so the two layers of charge cannot cross and cancel. A conducting bilayer would let them cancel, insulating fluids could not bring the ions to the faces, and if everything conducted no separation would last.`,
  },
  [r`What does myelin do to an axon, in electrical terms?`]: {
    question: r`Myelin is built from many stacked layers of lipid membrane rather than just one. In electrical terms, what does stacking the extra layers achieve?`,
    options: [
      r`Let ions conduct across the axon wall more easily`,
      r`Replace the conducting fluid inside the axon`,
      r`Make the insulation around the axon thicker`,
      r`Give the axon wall a fixed net negative charge`,
    ],
    correctAnswer: 2,
    explanation: r`Each lipid membrane insulates, so many layers wrapped together make a thicker insulating coat around the conducting fluid inside the axon. Membranes do not help ions conduct across, the fluid inside stays where it is and still conducts, and myelin adds insulation rather than charge.`,
  },
  // Video 4
  [r`How do you find the charge on each of two identical metal spheres after they touch?`]: {
    question: r`Identical metal spheres carry +11 μC and −5.0 μC. A student adds 11 + 5 = 16 and says each ends with 8.0 μC after they touch. What charge does each sphere really end with?`,
    options: [r`+8.0 μC`, r`+3.0 μC`, r`+6.0 μC`, r`−3.0 μC`],
    correctAnswer: 1,
    explanation: r`Add the charges with their signs, +11 + (−5.0) = +6.0 μC, then split the total equally: +3.0 μC each. The student's +8.0 μC comes from adding the sizes, +6.0 μC is the total left unsplit, and −3.0 μC has the wrong sign.`,
  },
  [r`How do you count the electrons that moved during a contact, and which way they went?`]: {
    question: r`In a lab, two matching steel ball bearings on plastic posts carry +6.4 nC and −3.2 nC. They are brought into contact and pulled apart. How many electrons crossed between them, and in which direction? (e = 1.6 × 10⁻¹⁹ C)`,
    options: [
      r`6.0 × 10¹⁰, from the −3.2 nC ball to the other`,
      r`1.0 × 10¹⁰, from the −3.2 nC ball to the other`,
      r`3.0 × 10¹⁰, from the +6.4 nC ball to the other`,
      r`3.0 × 10¹⁰, from the −3.2 nC ball to the other`,
    ],
    correctAnswer: 3,
    explanation: r`Each ends with (6.4 − 3.2)/2 = +1.6 nC, so the +6.4 nC ball changed by 4.8 nC and n = 4.8 × 10⁻⁹/1.6 × 10⁻¹⁹ = 3.0 × 10¹⁰. That ball became more negative, so electrons flowed onto it from the −3.2 nC ball. 6.0 × 10¹⁰ adds the changes of both balls, and 1.0 × 10¹⁰ uses the final charge instead of the change.`,
  },
  [r`A sphere touches a second sphere and then a third. How do you work it?`]: {
    question: r`Three matching metal balls A, B and C hang from silk threads. A carries −24 nC, and B and C are uncharged. A is brought into contact with B and pulled away, then into contact with C and pulled away. What charges do B and C end up with?`,
    options: [
      r`B: −12 nC; C: −6.0 nC`,
      r`B: −8.0 nC; C: −8.0 nC`,
      r`B: −12 nC; C: −12 nC`,
      r`B: −6.0 nC; C: −6.0 nC`,
    ],
    correctAnswer: 0,
    explanation: r`First contact: A and B share −24 nC, so each has −12 nC, and B keeps that. Second contact: A's −12 nC is shared with C, so C ends with −6.0 nC. Splitting −24 nC three ways at once gives −8.0 nC each, and giving C −12 nC forgets that A had already halved its charge.`,
  },
  [r`In charging by induction, why must the ground wire be removed before the rod?`]: {
    question: r`A negatively charged rod is held near a grounded metal sphere. A meter on the ground wire is watched as the rod is taken away while the wire is STILL attached. What does the meter show?`,
    options: [
      r`Electrons flowing further down into the ground`,
      r`Positive charge flowing up from the ground`,
      r`Electrons flowing back up onto the sphere`,
      r`No flow, as the sphere keeps its charge`,
    ],
    correctAnswer: 2,
    explanation: r`The negative rod had pushed electrons down into the ground. Once it is gone nothing holds them away, so with the wire still attached they flow back up and the sphere ends neutral. With the rod gone nothing pushes more electrons down, positive charge does not flow in a wire, and the sphere keeps no charge.`,
  },
  [r`How do you find an object's induced charge from the electrons that moved through its ground wire?`]: {
    question: r`An electroscope's metal knob is charged by induction with a positively charged glass rod, and 1.5 × 10¹⁰ electrons pass through the ground connection. What is the electroscope's final charge? (e = 1.6 × 10⁻¹⁹ C)`,
    options: [r`+2.4 nC`, r`−0.24 nC`, r`+0.24 nC`, r`−2.4 nC`],
    correctAnswer: 3,
    explanation: r`A positive rod pulls electrons up from the ground, so the charge is negative: q = −ne = −1.5 × 10¹⁰ × 1.6 × 10⁻¹⁹ C = −2.4 × 10⁻⁹ C = −2.4 nC. +2.4 nC has the rod's sign instead of the opposite one, and the 0.24 nC values slip a power of ten.`,
  },
  [r`Once the rod is removed, where does a conductor's induced charge sit?`]: {
    question: r`A metal sphere is charged by induction with a negative rod. After the ground wire is removed, the positive charge is bunched on the side facing the rod. What happens to it when the rod is taken away?`,
    options: [
      r`It stays bunched on the side the rod was on`,
      r`It spreads evenly over the outer surface`,
      r`It moves into the middle of the sphere`,
      r`It drains away, leaving the sphere neutral`,
    ],
    correctAnswer: 1,
    explanation: r`Only the rod held the charge to one side. With the rod gone the like charges push each other apart and spread evenly over the outer surface. They do not stay bunched, excess charge on a conductor never sits inside it, and with the ground wire already removed the charge has no path out.`,
  },
  [r`If the charged rod had touched the sphere instead, what sign would the sphere end with?`]: {
    question: r`An electroscope is charged by induction with a negatively charged rod, and its leaves end positive. If the student had touched the knob with the same rod instead, what would the leaves carry?`,
    options: [
      r`Positive charge, as with induction`,
      r`No charge, as contact cancels it`,
      r`Twice the positive charge as before`,
      r`Negative charge, like the rod's`,
    ],
    correctAnswer: 3,
    explanation: r`Contact shares the rod's own charge, so electrons pass from the negative rod onto the knob and the leaves end negative. Only induction gives the opposite sign, contact passes charge on rather than cancelling it, and touching does not double the induced positive charge.`,
  },
  // Video 5
  [r`In Coulomb's law, what do $F$, $q_1$, $q_2$, $r$ and $k$ stand for, and what are their SI units?`]: {
    question: r`A student checks the units in a Coulomb's-law calculation that has the charges in coulombs and the distance in meters. Which unit must k carry for the force to come out in newtons?`,
    options: [r`N·C²/m²`, r`N·m/C`, r`N·m²/C²`, r`C²/(N·m²)`],
    correctAnswer: 2,
    explanation: r`k q₁q₂/r² must be in newtons, so k × C² ÷ m² = N, which needs k in N·m²/C²: the C² and the m² both cancel. N·C²/m² swaps where the coulombs and meters go, N·m/C forgets the squares, and C²/(N·m²) is the inverse unit, the one ε₀ carries.`,
  },
  [r`Write Coulomb's law for the size of the force between two point charges.`]: {
    question: r`A +3.0 μC bead hangs near a +4.0 μC bead, with 0.60 m between their centers. How strong is the electric push on each bead? (k = 9.0 × 10⁹ N·m²/C²)`,
    options: [r`0.30 N`, r`0.18 N`, r`0.11 N`, r`3.0 × 10¹¹ N`],
    correctAnswer: 0,
    explanation: r`|F| = k|q₁q₂|/r² = (9.0 × 10⁹)(3.0 × 10⁻⁶)(4.0 × 10⁻⁶)/(0.60)² = 0.108/0.36 = 0.30 N. Not squaring the distance gives 0.18 N, forgetting to divide by r² at all gives about 0.11 N, and leaving the charges in microcoulombs gives 3.0 × 10¹¹ N.`,
  },
  [r`What is Coulomb's constant, written with $\varepsilon_0$, and what is its value?`]: {
    question: r`Suppose the permittivity of free space, ε₀, were twice its real value. Two charges keep the same sizes and the same separation. Compared with now, the Coulomb force between them would be:`,
    options: [r`Twice as large`, r`Four times as large`, r`One quarter as large`, r`Half as large`],
    correctAnswer: 3,
    explanation: r`Coulomb's constant is k = 1/(4πε₀), so doubling ε₀ halves k, and the force k|q₁q₂|/r² halves with it. "Twice as large" treats k as proportional to ε₀, and the fourfold and one-quarter answers wrongly square the change, as if ε₀ sat with r².`,
  },
  [r`What distance goes into Coulomb's law for two uniformly charged spheres?`]: {
    question: r`Two uniformly charged plastic spheres, each of radius 10 cm, carry +2.0 μC apiece. The gap between their nearest surfaces is 10 cm. What is the size of the force between them? (k = 9.0 × 10⁹ N·m²/C²)`,
    options: [r`3.6 N`, r`0.40 N`, r`0.90 N`, r`0.12 N`],
    correctAnswer: 1,
    explanation: r`Coulomb's law needs the center-to-center distance: 10 + 10 + 10 = 30 cm = 0.30 m, so F = (9.0 × 10⁹)(2.0 × 10⁻⁶)²/(0.30)² = 0.036/0.090 = 0.40 N. Using the 0.10 m gap gives 3.6 N, adding only one radius (0.20 m) gives 0.90 N, and 0.12 N comes from not squaring 0.30 m.`,
  },
  [r`Coulomb's law gives a size only. Where does the direction of the force come from?`]: {
    question: r`An alpha particle (positive) moves to the right along a straight path that passes above a gold nucleus (positive). At one moment the alpha particle is above and to the left of the nucleus. Which way does the electric force on the alpha particle point at that moment?`,
    options: [
      r`Straight away from the nucleus, along the line joining them`,
      r`Straight toward the nucleus, along the line joining them`,
      r`Straight up, at right angles to the alpha particle's path`,
      r`Forward, along the direction the alpha particle moves`,
    ],
    correctAnswer: 0,
    explanation: r`Two positive charges repel, and the force acts along the line joining their centers, so it points directly away from the nucleus: up and to the left at that moment. "Toward the nucleus" treats like charges as attracting, while "straight up" and "forward" take the direction from the path rather than from the line between the charges.`,
  },
  [r`What does a negative answer mean if you put the signs of the charges into Coulomb's law?`]: {
    question: r`A +3.0 μC charge rests on a table, and a −2.0 μC charge is held 0.50 m directly above it. A student puts both signs into Coulomb's law, gets a negative number, and concludes that the electric force on the +3.0 μC charge points down. Which way does that force actually point?`,
    options: [
      r`Down, since the result came out negative`,
      r`Down, away from the −2.0 μC charge`,
      r`Up, toward the −2.0 μC charge`,
      r`Nowhere, as a force cannot be negative`,
    ],
    correctAnswer: 2,
    explanation: r`A negative result means only that the charges are unlike, so they attract. The +3.0 μC charge is pulled toward the −2.0 μC charge, which is above it, so the force points up. Reading the minus sign as "down", or as "away", confuses the sign of the product with a direction, and the size of the force is not negative at all.`,
  },
  [r`A $+2q$ charge and a $-q$ charge pull on each other. Which one feels the larger force?`]: {
    question: r`A tiny bead carrying −1.0 nC hangs near a large charged dome carrying +50 μC. The dome pulls on the bead with a force of 0.020 N. What force does the bead exert on the dome?`,
    options: [r`4.0 × 10⁻⁷ N, toward the bead`, r`0.020 N, away from the bead`, r`1.0 × 10³ N, toward the bead`, r`0.020 N, toward the bead`],
    correctAnswer: 3,
    explanation: r`By Newton's third law the two forces are equal in size and opposite in direction: the dome pulls the bead toward itself with 0.020 N, so the bead pulls the dome toward the bead with 0.020 N. Both forces come from the same product of the charges and the same distance. Scaling by the charge ratio gives 4.0 × 10⁻⁷ N or 1.0 × 10³ N, and "away from the bead" turns the attraction into a repulsion.`,
  },
  [r`How does the Coulomb force depend on each charge and on the distance?`]: {
    question: r`Two charged pollen grains a fixed distance apart attract each other with a force of 8.0 μN. Air currents carry them apart until the distance between them is twice as large, with their charges unchanged. What is the force now?`,
    options: [r`4.0 μN`, r`2.0 μN`, r`32 μN`, r`16 μN`],
    correctAnswer: 1,
    explanation: r`F ∝ 1/r², so doubling the distance divides the force by 2² = 4: 8.0 μN ÷ 4 = 2.0 μN. 4.0 μN divides by 2 instead of by 2², while 16 μN and 32 μN multiply when the force should fall.`,
  },
  [r`How do you rescale a Coulomb force when the charges and the distance change?`]: {
    question: r`In a demonstration, two charged foam balls repel each other with 0.90 N. One ball's charge is then doubled, the other's is tripled, and the distance between their centers is tripled. What is the new force?`,
    options: [r`1.8 N`, r`5.4 N`, r`0.60 N`, r`0.10 N`],
    correctAnswer: 2,
    explanation: r`Multiply the factors: the charges give 2 × 3 = 6, and tripling the distance divides by 3² = 9, so F = 0.90 N × 6/9 = 0.60 N. 1.8 N divides by 3 instead of 9, 5.4 N ignores the distance change, and 0.10 N applies the distance factor but forgets the charges.`,
  },
  [r`The electric force between two protons is about $10^{36}$ times their gravity. Why does gravity rule on the scale of planets?`]: {
    question: r`A moon orbits a planet, held there by gravity. Which change would make the electric force between the two bodies matter as much as gravity, or more?`,
    options: [
      r`Giving both bodies a large net charge`,
      r`Moving the moon much closer to the planet`,
      r`Moving the moon much farther from the planet`,
      r`Making both bodies much more massive`,
    ],
    correctAnswer: 0,
    explanation: r`Planets and moons are almost exactly neutral, so their electric forces cancel; only a real net charge on both bodies would give an electric force to rival gravity. Both forces fall off as 1/r², so moving the moon closer or farther changes them by the same factor, and more mass only strengthens gravity.`,
  },
  [r`How do you sanity-check the size of a Coulomb force?`]: {
    question: r`Two 2.0 nC charges are 3.0 cm apart. A classmate's worked answer for the force between them is 4.0 × 10⁻⁹ N. What went wrong in the classmate's working? (k = 9.0 × 10⁹ N·m²/C²)`,
    options: [
      r`The nanocoulombs were never turned into coulombs`,
      r`The 3.0 cm distance was used without squaring it`,
      r`The value of k was entered as 9.0 × 10⁻⁹`,
      r`The 3.0 cm distance was used as 3.0 rather than 0.030`,
    ],
    correctAnswer: 3,
    explanation: r`The right answer is (9.0 × 10⁹)(2.0 × 10⁻⁹)²/(0.030)² = 3.6 × 10⁻⁸/9.0 × 10⁻⁴ = 4.0 × 10⁻⁵ N. Using 3.0 instead of 0.030 divides by 9 instead of 9.0 × 10⁻⁴, which makes the answer 10⁴ times too small: 4.0 × 10⁻⁹ N. Unconverted nanocoulombs give a huge force, an unsquared distance gives 1.2 × 10⁻⁶ N, and k as 9.0 × 10⁻⁹ gives about 10⁻²³ N.`,
  },
  // Video 6
  [r`Which unit conversions come before using Coulomb's law?`]: {
    question: r`Two charged droplets each carry 3.0 nC, and their centers are 1.0 cm apart. What is the size of the force between them? (k = 9.0 × 10⁹ N·m²/C²)`,
    options: [r`8.1 × 10⁻⁸ N`, r`8.1 × 10⁻⁴ N`, r`8.1 × 10¹⁴ N`, r`8.1 × 10⁻⁶ N`],
    correctAnswer: 1,
    explanation: r`Convert first: 3.0 nC = 3.0 × 10⁻⁹ C and 1.0 cm = 1.0 × 10⁻² m. Then F = (9.0 × 10⁹)(9.0 × 10⁻¹⁸)/(1.0 × 10⁻⁴) = 8.1 × 10⁻⁴ N. Leaving the distance as 1.0 gives 8.1 × 10⁻⁸ N, leaving the charges in nC gives 8.1 × 10¹⁴ N, and converting but not squaring the distance gives 8.1 × 10⁻⁶ N.`,
  },
  [r`What are the steps for finding the force between two charges?`]: {
    question: r`A −6.0 μC charge and a +3.0 μC charge are 30 cm apart on a lab bench. Find the size and the direction of the force on the +3.0 μC charge. (k = 9.0 × 10⁹ N·m²/C²)`,
    options: [
      r`1.8 N, toward the −6.0 μC charge`,
      r`1.8 N, away from the −6.0 μC charge`,
      r`0.54 N, toward the −6.0 μC charge`,
      r`1.8 × 10⁻⁴ N, toward the −6.0 μC charge`,
    ],
    correctAnswer: 0,
    explanation: r`Convert: 30 cm = 0.30 m. With magnitudes, F = (9.0 × 10⁹)(6.0 × 10⁻⁶)(3.0 × 10⁻⁶)/(0.30)² = 0.162/0.090 = 1.8 N, and unlike charges attract, so the force points toward the −6.0 μC charge. "Away" treats them as repelling, 0.54 N forgets to square the distance, and 1.8 × 10⁻⁴ N leaves the distance as 30.`,
  },
  [r`The distance between two charges changes by a factor of $n$. How does the force change?`]: {
    question: r`Two small charged spheres 10 cm apart push on each other with 0.80 N. They are moved until their centers are 40 cm apart. What is the force between them now?`,
    options: [r`0.20 N`, r`13 N`, r`0.050 N`, r`0.013 N`],
    correctAnswer: 2,
    explanation: r`The distance grows by a factor of 4, so the force is divided by 4² = 16: 0.80 N ÷ 16 = 0.050 N. Dividing by 4 alone gives 0.20 N, multiplying by 16 gives about 13 N, and dividing by 4³ = 64 gives about 0.013 N.`,
  },
  [r`Two equal charges $q$ a distance $r$ apart exert a force $F$ on each other. How do you find $q$?`]: {
    question: r`Two foam spheres are charged in exactly the same way. With their centers 0.20 m apart, they push apart with 0.90 N. How much charge does each sphere carry? (k = 9.0 × 10⁹ N·m²/C²)`,
    options: [r`4.0 × 10⁻¹² C`, r`4.5 × 10⁻⁶ C`, r`1.0 × 10⁻⁶ C`, r`2.0 × 10⁻⁶ C`],
    correctAnswer: 3,
    explanation: r`q² = F r²/k = (0.90)(0.20)²/(9.0 × 10⁹) = 0.036/(9.0 × 10⁹) = 4.0 × 10⁻¹², so q = 2.0 × 10⁻⁶ C. Stopping at q² gives 4.0 × 10⁻¹² C, using r instead of r² gives about 4.5 × 10⁻⁶ C, and halving the answer for "two charges" gives 1.0 × 10⁻⁶ C.`,
  },
  [r`How do you find the separation at which two charges exert a given force?`]: {
    question: r`A +2.0 μC charge and a +8.0 μC charge are to be placed so that they repel each other with 1.6 N. How far apart must their centers be? (k = 9.0 × 10⁹ N·m²/C²)`,
    options: [r`0.090 m`, r`0.30 m`, r`3.3 m`, r`0.48 m`],
    correctAnswer: 1,
    explanation: r`r² = k|q₁q₂|/F = (9.0 × 10⁹)(1.6 × 10⁻¹¹)/1.6 = 0.144/1.6 = 0.090 m², so r = 0.30 m. Stopping at r² gives 0.090 m, flipping the fraction gives about 3.3 m, and multiplying by F instead of dividing gives about 0.48 m.`,
  },
  [r`What are the common traps in Coulomb's-law calculations?`]: {
    question: r`For two 2.0 μC charges that should repel with 0.40 N, a student writes r = k q₁q₂/F = 0.090 m. What is wrong with this answer? (k = 9.0 × 10⁹ N·m²/C²)`,
    options: [
      r`It is correct as it stands, r = 0.090 m`,
      r`It is the value of r but in centimeters`,
      r`It is the value of r², so r = 0.30 m`,
      r`It needs squaring, so r = 0.0081 m`,
    ],
    correctAnswer: 2,
    explanation: r`Rearranging F = k q₁q₂/r² gives r² = k q₁q₂/F, so 0.090 is r² in m², and r = √0.090 = 0.30 m. The value is already in SI units, so it is not centimeters, and squaring it again or keeping it as it stands both skip the square root the method needs.`,
  },
  // Video 7
  [r`In adding electric forces, what do $F_x$, $F_y$, $F_{\text{net}}$ and $\theta$ stand for, and what are their SI units?`]: {
    question: r`A student's solution for the net electric force on a bead ends with four results written without units: $F_x = -0.30$, $F_y = 0.40$, $F_{\text{net}} = 0.50$ and $\theta = 53$. Which units belong with them?`,
    options: [r`C for $F_x$ and $F_y$; N for $F_{\text{net}}$; degrees for $\theta$`, r`N/C for $F_x$, $F_y$ and $F_{\text{net}}$; degrees for $\theta$`, r`N for $F_x$ and $F_y$; N² for $F_{\text{net}}$; degrees for $\theta$`, r`N for $F_x$, $F_y$ and $F_{\text{net}}$; degrees for $\theta$`],
    correctAnswer: 3,
    explanation: r`$F_x$ and $F_y$ are the components of a force and $F_{\text{net}}$ is its size, so all three are in newtons; $\theta$ is an angle, here 53° from a named axis. N/C is the unit of electric field, not force. N² comes from forgetting the square root, and coulombs measure charge, not force.`,
  },
  [r`What is the superposition principle for electric forces?`]: {
    question: r`A charge P sits near three other charges. A student finds the force each one exerts on P using only that charge and its own distance to P, as if the other two were absent, and then adds the three forces as vectors. Is this method right?`,
    options: [r`No: only the force from the nearest charge needs to be found`, r`No: the three sizes should be added, not the three vectors`, r`Yes: each pair force is found as if the others were absent`, r`No: each force must allow for shielding by the other charges`],
    correctAnswer: 2,
    explanation: r`This is the superposition principle: the net force is the vector sum of the separate Coulomb forces, each found as if the other charges were not there. Other charges do not shield or change a pair force. Adding sizes ignores direction, and every charge contributes, not just the nearest one.`,
  },
  [r`A third charge is brought near two charges. Does it change the force between them?`]: {
    question: r`A student says that a third charge placed directly between charges A and B "blocks" part of the force that A exerts on B. Which statement is correct?`,
    options: [r`A's force on B is weaker, as the third charge shields B`, r`A's force on B is zero while the third charge sits between`, r`A's force on B is unchanged; the third charge adds its own`, r`A's force on B is stronger, since the third charge adds to it`],
    correctAnswer: 2,
    explanation: r`The force between A and B depends only on their two charges and their separation, so a charge placed between them does not block or change it. The third charge simply exerts its own force on B, which adds by superposition to change the net force on B. Shielding, strengthening and blocking all wrongly treat a pair force as depending on other charges.`,
  },
  [r`What are the four steps for finding the net electric force on a charge?`]: {
    question: r`Three small charged beads are fixed on the x-axis: +1.0 μC at x = 0, +2.0 μC at x = 0.30 m and −4.0 μC at x = 0.60 m. What is the net electric force on the +2.0 μC bead? (k = 9.0 × 10⁹ N·m²/C²)`,
    options: [r`0.40 N in the +x direction`, r`1.0 N in the +x direction`, r`0.60 N in the −x direction`, r`0.60 N in the +x direction`],
    correctAnswer: 1,
    explanation: r`Each pair uses its own 0.30 m separation: the +1.0 μC bead repels with (9.0 × 10⁹)(1.0 × 10⁻⁶)(2.0 × 10⁻⁶)/0.30² = 0.20 N toward +x, and the −4.0 μC bead attracts with 0.80 N, also toward +x, so the net is 1.0 N toward +x. Signing each force by the charge that exerts it gives 0.60 N toward −x, and treating the attraction as a push gives 0.60 N toward +x. Using the coordinate 0.60 m as a distance shrinks the second force to 0.20 N and gives 0.40 N.`,
  },
  [r`Charges sit at $x = 0.10$ m and $x = 0.40$ m. What distance goes into Coulomb's law for that pair?`]: {
    question: r`Two charged beads are glued to a meter stick laid along the x-axis: a −3.0 μC bead at x = −0.10 m and a +1.0 μC bead at x = 0.20 m. How strong is the electric attraction between the beads? (k = 9.0 × 10⁹ N·m²/C²)`,
    options: [r`0.090 N`, r`0.68 N`, r`2.7 N`, r`0.30 N`],
    correctAnswer: 3,
    explanation: r`The distance is the separation, 0.20 − (−0.10) = 0.30 m, so F = (9.0 × 10⁹)(3.0 × 10⁻⁶)(1.0 × 10⁻⁶)/0.30² = 0.30 N. 2.7 N comes from taking 0.20 − 0.10 = 0.10 m, 0.68 N from using the coordinate 0.20 m as the distance, and 0.090 N from forgetting to square the 0.30 m.`,
  },
  [r`How do you add electric forces that all act along one line?`]: {
    question: r`A positive bead on a horizontal wire feels three electric forces: 0.50 N toward +x from a positive charge, 0.30 N toward −x from a negative charge, and 0.40 N toward +x from another negative charge. What is the net force on the bead?`,
    options: [r`1.2 N toward +x`, r`0.20 N toward +x`, r`0.60 N toward +x`, r`0.20 N toward −x`],
    correctAnswer: 2,
    explanation: r`Signs come from directions: +0.50 − 0.30 + 0.40 = +0.60 N, so the net is 0.60 N toward +x. Making both forces from negative charges negative gives 0.50 − 0.30 − 0.40 = −0.20 N, adding all three sizes gives 1.2 N, and 0.20 N toward +x leaves out the third force.`,
  },
  [r`How do you add electric forces in two dimensions?`]: {
    question: r`Three electric forces act on a charged bead in a flat tray: 0.50 N along +x, 0.20 N along −x and 0.40 N along +y. What is the net force on the bead?`,
    options: [r`0.50 N, 53° above the +x axis`, r`0.64 N, 39° above the +x axis`, r`0.50 N, 37° above the +x axis`, r`1.1 N, 53° above the +x axis`],
    correctAnswer: 0,
    explanation: r`Sum the components first: $F_x$ = 0.50 − 0.20 = 0.30 N and $F_y$ = 0.40 N. Then F = √(0.30² + 0.40²) = 0.50 N and θ = tan⁻¹(0.40/0.30) = 53° above the +x axis. 1.1 N adds all three sizes, 37° inverts the tangent ratio, and 0.64 N at 39° leaves out the −x force.`,
  },
  [r`Two forces of 12 N and 5.0 N act on one charge. What range of net force can they give?`]: {
    question: r`Two nearby charged spheres push or pull a small charged ball with forces of 9.0 N and 4.0 N, and the resultant of the two is 5.0 N. How must the two forces be directed relative to each other?`,
    options: [r`At right angles to each other`, r`At any angle; sizes can't tell`, r`In exactly the same direction`, r`Exactly opposite to each other`],
    correctAnswer: 3,
    explanation: r`The smallest net two forces can give is the difference of their sizes, 9.0 − 4.0 = 5.0 N, and that happens only when they point in opposite directions. The same direction would give 13 N and right angles √(81 + 16) ≈ 9.8 N, so the 5.0 N result fixes the arrangement.`,
  },
  [r`How does symmetry help in a net-force problem?`]: {
    question: r`In a demonstration, a charge +Q is glued at (a, 0) and a charge −Q at (−a, 0). A light positive test bead is held at (0, a) on the y-axis. Which way does the resultant electric force on the bead point?`,
    options: [r`Along −x, parallel to the line of the two charges`, r`Along +y, straight away from the origin`, r`Along +x, toward the side that holds +Q`, r`Nowhere: equal and opposite charges cancel`],
    correctAnswer: 0,
    explanation: r`Both charges are the same distance away, so the two forces have equal sizes. The push from +Q points up and to the left and the pull toward −Q points down and to the left, so the vertical parts cancel and the net points along −x. "Straight up" would need two like charges, "+x" reverses both forces, and the forces do not cancel because their sideways parts add.`,
  },
  [r`Where on the line through two LIKE charges does a third charge feel zero net force?`]: {
    question: r`Two positively charged beads are glued to a taut nylon string: +9.0 nC at x = 0 and +1.0 nC at x = 0.60 m. At what spot between them could a test bead rest in balance, with the two electric forces on it canceling?`,
    options: [r`x = 0.30 m`, r`x = 0.45 m`, r`x = 0.15 m`, r`x = 0.54 m`],
    correctAnswer: 1,
    explanation: r`The point lies closer to the smaller charge, at distances in the ratio √(9.0/1.0) = 3, so it is 3 times as far from the +9.0 nC charge as from the +1.0 nC charge: 0.45 m and 0.15 m, which puts it at x = 0.45 m. x = 0.15 m puts it nearer the larger charge, x = 0.54 m uses the charge ratio 9 without the square root, and x = 0.30 m is the midpoint.`,
  },
  [r`Where on the line through two UNLIKE charges of different sizes does a third charge feel zero net force?`]: {
    question: r`Two charged beads are mounted on a long insulating rod along the x-axis: −1.0 nC at x = 0 and +4.0 nC at x = 0.20 m. Along which stretch of the rod could a test bead be in balance, with the two electric forces canceling?`,
    options: [r`Nowhere, as the charges are unlike`, r`x < 0, beyond the −1.0 nC charge`, r`x > 0.20 m, beyond the +4.0 nC charge`, r`0 < x < 0.20 m, between the charges`],
    correctAnswer: 1,
    explanation: r`For unlike charges the two forces point the same way between them, so the zero point must lie outside the pair, and it lies beyond the smaller charge, where the weaker charge is nearer and can balance the stronger one. Beyond the +4.0 nC charge the larger charge is also the nearer one and always wins, and "nowhere" holds only when unlike charges are equal in size.`,
  },
  [r`Why can a third charge feel zero net force nowhere near $+Q$ and $-Q$?`]: {
    question: r`A student models +Q at x = 0 and −Q at x = d on a line and checks the spot x = 2d for a test charge whose two electric forces might cancel. What does her check show?`,
    options: [r`The farther +Q wins, so the net force is not zero`, r`Both forces point the same way there and add`, r`The nearer −Q wins, so the net force is not zero`, r`The two forces cancel exactly at that point`],
    correctAnswer: 2,
    explanation: r`At x = 2d the third charge is d from −Q but 2d from +Q, so the force from −Q is 4 times as large; the two forces point opposite ways there but cannot cancel. With equal charges the nearer one always wins outside the pair, and between them the forces point the same way, so there is no zero-force point at all.`,
  },
  [r`What condition locates a zero-force point, and why does the third charge not matter?`]: {
    question: r`A +2.0 μC bead and a −8.0 μC bead are glued to a long rod at x = 0 and x = 0.30 m. At which coordinate on the rod do the two electric forces on a test bead cancel?`,
    options: [r`x = −0.30 m`, r`x = −0.10 m`, r`x = 0.60 m`, r`x = 0.10 m`],
    correctAnswer: 0,
    explanation: r`Unlike charges put the point outside the pair beyond the smaller charge, at a distance r from +2.0 μC and r + 0.30 m from −8.0 μC. Setting 2.0/r² = 8.0/(r + 0.30)² gives r + 0.30 = 2r, so r = 0.30 m and the point is at x = −0.30 m. x = 0.10 m is between the charges, where both forces point the same way, x = −0.10 m skips the square root, and x = 0.60 m is beyond the larger charge.`,
  },
  // Video 8
  [r`In a line of three charges, how do you find the force from each neighbor on the one you want?`]: {
    question: r`Three charged beads A, B and C lie in a row on the x-axis: A = +3.0 μC at x = 0, B = +1.0 μC at x = 0.30 m and C = −2.0 μC at x = 0.90 m. Treating one pair at a time, what force does C exert on B? (k = 9.0 × 10⁹ N·m²/C²)`,
    options: [r`0.022 N toward +x`, r`0.050 N toward +x`, r`0.20 N toward +x`, r`0.050 N toward −x`],
    correctAnswer: 1,
    explanation: r`The B–C pair has its own separation, 0.90 − 0.30 = 0.60 m, so the force is (9.0 × 10⁹)(1.0 × 10⁻⁶)(2.0 × 10⁻⁶)/0.60² = 0.050 N, and unlike charges attract, pulling B toward C along +x. 0.022 N uses C's coordinate 0.90 m as the distance, 0.20 N uses B's coordinate 0.30 m, and −x treats the pull as a push. A does not change this pair force at all.`,
  },
  [r`How do you combine the forces on a charge in a line of charges?`]: {
    question: r`A positive charge B sits on the x-axis between two negative charges. The one on its left, A, pulls it toward −x with 0.30 N, and the one on its right, C, pulls it toward +x with 1.2 N. What is the net force on B?`,
    options: [r`1.5 N toward −x`, r`1.5 N toward +x`, r`0.90 N toward −x`, r`0.90 N toward +x`],
    correctAnswer: 3,
    explanation: r`Sign each force by the way it points: −0.30 N + 1.2 N = +0.90 N, so the net is 0.90 N toward +x. Making both forces negative because both charges are negative gives 1.5 N toward −x, adding the sizes gives 1.5 N toward +x, and 0.90 N toward −x has the signs reversed.`,
  },
  [r`How do you find the size of the net force from two perpendicular forces?`]: {
    question: r`A +1.0 μC charge at one corner of a rectangle feels an electric force of 0.12 N along one side and 0.16 N along the other, from charges at the two neighboring corners. What is the size of the net force on it?`,
    options: [r`0.28 N`, r`0.20 N`, r`0.040 N`, r`0.16 N`],
    correctAnswer: 1,
    explanation: r`The two forces lie along perpendicular sides, so they are already the x- and y-components: F = √(0.12² + 0.16²) = √0.040 = 0.20 N. 0.28 N adds the sizes, 0.040 N stops before the square root, and 0.16 N keeps only the larger force.`,
  },
  [r`How do you give the direction of a net force made of two perpendicular forces?`]: {
    question: r`A charge on a flat table feels an electric force of 0.50 N along +x and another of 0.50 N along −y. In what direction does the net force point?`,
    options: [r`45° below the +x axis`, r`45° above the −x axis`, r`45° below the −x axis`, r`45° above the +x axis`],
    correctAnswer: 0,
    explanation: r`tan θ = 0.50/0.50 = 1 gives θ = 45°, and the direction must be named from an axis: a +x component and a −y component put the force down and to the right, 45° below the +x axis. The other answers have the right angle but place it in the wrong quadrant by ignoring the sign of a component.`,
  },
  [r`How do you show that a charge between two others feels zero net force?`]: {
    question: r`Two positive charges are mounted on a track: +1.0 μC at x = 0 and +4.0 μC at x = 0.30 m. A −1.0 μC bead rests at x = 0.10 m. Checking each pair separately, what are the two forces on the bead, and what is the resultant? (k = 9.0 × 10⁹ N·m²/C²)`,
    options: [r`0.90 N each, opposite ways: net zero`, r`0.90 N and 3.6 N, opposite: net 2.7 N`, r`0.90 N each, the same way: net 1.8 N`, r`0.90 N and 0.40 N, opposite: net 0.50 N`],
    correctAnswer: 0,
    explanation: r`The +1.0 μC charge, 0.10 m away, pulls with (9.0 × 10⁹)(1.0 × 10⁻⁶)²/0.10² = 0.90 N toward −x, and the +4.0 μC charge, 0.20 m away, pulls with (9.0 × 10⁹)(4.0 × 10⁻⁶)(1.0 × 10⁻⁶)/0.20² = 0.90 N toward +x, so they cancel. 0.40 N uses the coordinate 0.30 m as a distance, 3.6 N uses 0.10 m for both pairs, and "the same way" forgets that the pulls are toward neighbors on opposite sides.`,
  },
  [r`What are the common traps in net-force problems?`]: {
    question: r`A student finds that a charge feels 0.30 N along +x and 0.40 N along +y, and writes: "Net force = 0.70 N at 53°." Which two common traps does this answer contain?`,
    options: [r`Coordinate used as distance; sign taken from the charge`, r`Perpendicular sizes added; sign taken from the charge`, r`Perpendicular sizes added; angle with no axis named`, r`Coordinate used as distance; angle with no axis named`],
    correctAnswer: 2,
    explanation: r`Perpendicular forces combine as √(0.30² + 0.40²) = 0.50 N, so 0.70 N adds the sizes, and "53°" does not say which axis it is measured from (here it is 53° above the +x axis). No distances or charge signs appear in the working, so the answers about coordinates and charge signs name traps that are not there.`,
  },
}
