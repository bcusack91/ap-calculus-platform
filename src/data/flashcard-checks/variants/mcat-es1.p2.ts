import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `mcat-es1`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  // Video 3
  [r`In the contact rule for two identical spheres, what do $q_1$, $q_2$ and $q_{\text{each}}$ stand for, and what is their SI unit?`]: {
    kind: 'concept',
    more: [
      {
        question: r`After two identical metal spheres touch and separate, a lab notebook records $q_{\text{each}}$ = −2.5 × 10⁻⁹ with its unit missing. What unit belongs there, and what does the number describe?`,
        options: [
          r`Coulombs; the charge on each sphere after contact`,
          r`Coulombs; the total charge on both spheres together`,
          r`Electrons; the number that moved across at contact`,
          r`Newtons; the force between the separated spheres`,
        ],
        correctAnswer: 0,
        explanation: r`$q_{\text{each}}$ is a charge, so its SI unit is the coulomb, and it is the charge on each sphere once they separate. The pair's total would be twice this, a count of electrons has no unit and is never negative, and the contact rule says nothing about force.`,
      },
      {
        question: r`Before two identical spheres touch, one of them has 3.0 × 10¹⁰ more electrons than protons. What value should be entered as q₁ in the contact rule? (e = 1.6 × 10⁻¹⁹ C)`,
        options: [r`+4.8 × 10⁻⁹ C`, r`3.0 × 10¹⁰ C`, r`−3.0 × 10¹⁰ C`, r`−4.8 × 10⁻⁹ C`],
        correctAnswer: 3,
        explanation: r`q₁ is a charge in coulombs, entered with its sign. Extra electrons make it negative: q₁ = −3.0 × 10¹⁰ × 1.6 × 10⁻¹⁹ C = −4.8 × 10⁻⁹ C. The positive value drops the sign, and the other two enter the count of electrons as if it were the charge.`,
      },
    ],
  },
  [r`What is the difference between a conductor and an insulator?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A small dab of charge is placed on one end of a dry plastic ruler, and a student then holds the ruler by its other end. What happens to the charge?`,
        options: [
          r`It drains away through the student's hand`,
          r`It stays near the end where it was placed`,
          r`It spreads evenly over the ruler's surface`,
          r`It moves into the ruler's interior`,
        ],
        correctAnswer: 1,
        explanation: r`Plastic is an insulator, so charge placed on it stays where it was put and never reaches the hand at the far end. Spreading over the surface or draining through the hand would need the charge to move freely, as it does in a conductor, and it does not travel into the plastic's interior either.`,
      },
      {
        question: r`A student wants a handle for holding a charged metal sphere without letting its charge leak away through her body. Which handle works, and why?`,
        options: [
          r`A copper rod, as its charges move freely`,
          r`A steel rod, as metals hold charge well`,
          r`A glass rod, as its charges stay in place`,
          r`A damp wooden rod, as water insulates`,
        ],
        correctAnswer: 2,
        explanation: r`The handle must be an insulator so that charge cannot travel along it from the sphere to her hand, and glass is one. Copper and steel are conductors, which is exactly why charge would flow through them, and water with dissolved salts conducts rather than insulates.`,
      },
    ],
  },
  [r`Where does excess charge end up on a conductor, and why?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Two metal spheres of the same outer radius, one solid and one a thin hollow shell, are each given the same excess charge. How do the two charge arrangements compare?`,
        options: [
          r`The solid one holds it spread through its volume`,
          r`The hollow one holds it on its inner surface`,
          r`The solid one holds it gathered at its center`,
          r`Both hold it on the outer surface, in the same way`,
        ],
        correctAnswer: 3,
        explanation: r`On any conductor the excess charges push each other as far apart as they can, so they settle on the outer surface whether the metal is solid or hollow. The metal inside the solid sphere carries no excess charge, nothing gathers at its center, and the inner surface of the hollow shell carries none either.`,
      },
      {
        question: r`A copper ball on an insulating stand has been given excess positive charge, and the charges have stopped moving. Which statement about the ball is correct?`,
        options: [
          r`The free charges inside feel no net push now`,
          r`The excess charge is gathered at its center`,
          r`The excess charge stays where it was added`,
          r`The free charges inside drift toward the center`,
        ],
        correctAnswer: 0,
        explanation: r`The excess charge settles on the outer surface in the one arrangement where the free charges inside the metal feel no net push, which is why they stop moving. Charge gathered at the center or drifting inward would be crowded together rather than spread apart, and on a conductor charge does not stay where it was added.`,
      },
    ],
  },
  [r`How does charging by friction work, and what charges result?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A neutral plastic pen is rubbed on a neutral wool sleeve and ends with a charge of −3.0 nC. Nothing else gains or loses charge. What is the sleeve's charge?`,
        options: [
          r`−3.0 nC, as it gained electrons too`,
          r`0 nC, as only the pen is charged`,
          r`+3.0 nC, as it lost electrons to the pen`,
          r`+6.0 nC, twice the charge the pen took`,
        ],
        correctAnswer: 2,
        explanation: r`Rubbing only moves electrons from one material to the other, so the two end equal and opposite: the pen gained electrons worth −3.0 nC, and the sleeve lost them and carries +3.0 nC. Both cannot gain electrons, the sleeve cannot stay neutral after losing them, and a doubled charge would break charge conservation.`,
      },
      {
        question: r`In one trial, rubbing a neutral rubber rod with neutral fur leaves the rod at −Q. In a second trial with a fresh neutral rod and fur, twice as many electrons move. What charges do the rod and fur end with?`,
        options: [
          r`−2Q on the rod and +Q on the fur`,
          r`−2Q on the rod and +2Q on the fur`,
          r`−2Q on the rod and 0 on the fur`,
          r`−Q on the rod and +2Q on the fur`,
        ],
        correctAnswer: 1,
        explanation: r`The charge moved is now 2Q, and friction leaves the two objects equal and opposite, so the rod carries −2Q and the fur +2Q. Giving the fur +Q or zero breaks charge conservation, and the rod's charge must grow along with the number of electrons it gains.`,
      },
    ],
  },
  [r`What charge does each of two identical conducting spheres end with after they touch?`]: {
    kind: 'calc',
    more: [
      {
        question: r`In a classroom demo, a small metal ball carrying +12 μC is touched to a matching ball that has no charge, and the two are pulled apart. What does each ball carry?`,
        options: [r`+12 μC on each`, r`+3.0 μC on each`, r`0 μC on each`, r`+6.0 μC on each`],
        correctAnswer: 3,
        explanation: r`$q_{\text{each}}$ = (q₁ + q₂)/2 = (+12 + 0)/2 = +6.0 μC, so the uncharged ball takes half the charge. Giving each the full +12 μC creates charge, +3.0 μC halves twice, and 0 μC wrongly assumes the uncharged ball cancels the charge.`,
      },
      {
        question: r`Which pair of starting charges would leave each of two identical conducting spheres with −2.0 nC once they have touched?`,
        options: [r`+4.0 nC and −8.0 nC`, r`+2.0 nC and −2.0 nC`, r`−4.0 nC and +8.0 nC`, r`−2.0 nC and −4.0 nC`],
        correctAnswer: 0,
        explanation: r`Each sphere ends with half the signed total, so the total must be −4.0 nC, and +4.0 + (−8.0) = −4.0 nC. The pair +2.0 and −2.0 nC gives 0 on each, −4.0 and +8.0 nC gives +2.0 nC on each, and −2.0 and −4.0 nC gives −3.0 nC on each.`,
      },
      {
        question: r`Two matching conducting spheres hold +3.0 × 10⁻⁶ C and −7.0 μC. They are brought into contact and moved apart. What does each hold, in coulombs?`,
        options: [r`−5.0 × 10⁻⁶ C`, r`+2.0 × 10⁻⁶ C`, r`−2.0 × 10⁻⁶ C`, r`−4.0 × 10⁻⁶ C`],
        correctAnswer: 2,
        explanation: r`Put both in one unit: −7.0 μC = −7.0 × 10⁻⁶ C. Then $q_{\text{each}}$ = (3.0 − 7.0) × 10⁻⁶ C/2 = −2.0 × 10⁻⁶ C. The value −5.0 × 10⁻⁶ C adds the sizes, +2.0 × 10⁻⁶ C has the wrong sign, and −4.0 × 10⁻⁶ C is the total left unsplit.`,
      },
      {
        question: r`Two matching brass balls both carry negative charge, −2.0 μC and −10 μC. They are pressed together and pulled apart. What does each ball carry now?`,
        options: [r`−12 μC on each`, r`−6.0 μC on each`, r`−4.0 μC on each`, r`−10 μC on each`],
        correctAnswer: 1,
        explanation: r`$q_{\text{each}}$ = (−2.0 + (−10))/2 = −6.0 μC. The value −12 μC is the total left unsplit, −4.0 μC subtracts the sizes as if the charges had opposite signs, and −10 μC assumes the larger charge simply spreads to both balls.`,
      },
      {
        question: r`Two matching metal-coated beads on silk threads carry +1.6 × 10⁻¹⁸ C and −6.4 × 10⁻¹⁹ C. They are brought into contact and moved apart. What charge does each bead carry afterward?`,
        options: [r`+4.8 × 10⁻¹⁹ C`, r`+1.1 × 10⁻¹⁸ C`, r`+9.6 × 10⁻¹⁹ C`, r`−4.8 × 10⁻¹⁹ C`],
        correctAnswer: 0,
        explanation: r`Write both with the same power: +1.6 × 10⁻¹⁸ C = +16 × 10⁻¹⁹ C, so the total is (16 − 6.4) × 10⁻¹⁹ = +9.6 × 10⁻¹⁹ C and each bead gets +4.8 × 10⁻¹⁹ C. The value +1.1 × 10⁻¹⁸ C adds the sizes before halving, +9.6 × 10⁻¹⁹ C is the total left unsplit, and the negative value has the wrong sign.`,
      },
      {
        question: r`A pair of matching conducting balls on a lab bench hold +0.50 μC and −300 nC. After they are brought into contact and moved apart, what is the charge on each, in microcoulombs?`,
        options: [r`+0.20 μC`, r`+0.40 μC`, r`−0.10 μC`, r`+0.10 μC`],
        correctAnswer: 3,
        explanation: r`Put both in one unit: −300 nC = −0.30 μC. Then $q_{\text{each}}$ = (0.50 − 0.30)/2 = +0.10 μC. The value +0.20 μC is the total left unsplit, +0.40 μC adds the sizes before halving, and −0.10 μC has the wrong sign.`,
      },
    ],
  },
  [r`What are the four steps of charging a metal sphere by induction?`]: {
    kind: 'concept',
    more: [
      {
        question: r`When a metal sphere is charged by induction, what is the job of the ground wire that is attached while the rod is held near?`,
        options: [
          r`It carries the rod's charge over to the sphere`,
          r`It lets electrons flow onto or off the sphere`,
          r`It holds the sphere's electrons fixed in place`,
          r`It lets protons drain off the sphere to ground`,
        ],
        correctAnswer: 1,
        explanation: r`The ground connection is the path that lets electrons flow onto the sphere (for a positive rod) or off it (for a negative rod), which is what leaves the sphere with a net charge. The rod never touches the sphere, so none of its charge is carried over, the wire lets electrons move rather than holding them, and protons stay put in a solid.`,
      },
      {
        question: r`A metal sphere already rests against a grounded metal water pipe. To charge it by induction, which of the four usual steps has, in effect, already been done?`,
        options: [
          r`Connecting it to the ground`,
          r`Bringing the charged rod near`,
          r`Breaking the ground contact`,
          r`Taking the charged rod away`,
        ],
        correctAnswer: 0,
        explanation: r`Touching a grounded pipe connects the sphere to the ground, which is the second step. The student still has to bring the rod near, break the contact with the pipe while the rod stays in place, and only then take the rod away; breaking contact and removing the rod cannot be done yet, since the rod has not even arrived.`,
      },
    ],
  },
  [r`During induction, which way do electrons move through the ground wire for a positive rod, and for a negative rod?`]: {
    kind: 'concept',
    more: [
      {
        question: r`During a charging-by-induction demo, a sensor on the ground wire shows electrons moving UP from the ground onto the sphere. What is the rod's sign, and what sign does the sphere end with?`,
        options: [
          r`Rod negative; sphere ends positive`,
          r`Rod positive; sphere ends positive`,
          r`Rod positive; sphere ends negative`,
          r`Rod negative; sphere ends negative`,
        ],
        correctAnswer: 2,
        explanation: r`Electrons are drawn up from the ground only by a rod that attracts them, a positive one, and the extra electrons leave the sphere negative. A negative rod would push electrons down instead, and the sphere cannot end positive after gaining electrons.`,
      },
      {
        question: r`A student explains induction with a positive rod by saying that positive charge flows down the ground wire from the sphere into the earth. What is wrong with this picture?`,
        options: [
          r`Positive charge flows up the wire, not down`,
          r`Nothing moves until the rod touches the sphere`,
          r`Electrons flow down the wire along with it`,
          r`Electrons move up instead; the protons stay put`,
        ],
        correctAnswer: 3,
        explanation: r`In a metal only electrons move. The positive rod pulls electrons up the wire from the ground, which changes the sphere's charge the same way positive charge leaving would, but no positive charge actually flows in either direction. Electrons do not flow down for a positive rod, and induction needs no contact.`,
      },
    ],
  },
  [r`What sign does each charging method give, compared with the charge used?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A neutral plastic strip is rubbed with neutral wool and ends negative. The strip is then touched to a neutral metal ball. What signs do the wool and the ball end with?`,
        options: [
          r`Wool positive, ball negative`,
          r`Wool negative, ball positive`,
          r`Wool positive, ball positive`,
          r`Wool negative, ball negative`,
        ],
        correctAnswer: 0,
        explanation: r`Friction leaves the wool with the sign opposite to the strip, so it is positive, and contact passes the strip's own sign to the ball, so it is negative. A negative wool would mean both rubbed objects gained electrons, and a positive ball would need induction rather than contact.`,
      },
      {
        question: r`Two neutral metal spheres are charged with the same charged rod, one by contact and the other by induction. The spheres are then hung near each other. What do they do?`,
        options: [
          r`Repel, as both have the rod's sign`,
          r`Repel, as both are opposite to the rod`,
          r`Attract, as their signs are opposite`,
          r`Feel no force, as they cancel out`,
        ],
        correctAnswer: 2,
        explanation: r`Contact gives the rod's own sign and induction gives the opposite sign, so the two spheres carry opposite charges and attract. Both having the rod's sign, or both the opposite sign, would make them repel, and two charged spheres close together always exert a force on each other.`,
      },
    ],
  },
  [r`How does a charged object attract a neutral insulator, and a neutral conductor?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A negatively charged rod is held near a neutral glass bead and, separately, near a neutral copper bead. What happens inside each bead?`,
        options: [
          r`Glass: electrons go to the far side; copper: atom clouds shift`,
          r`Glass: nothing shifts; copper: electrons go to the far side`,
          r`Glass: atom clouds shift; copper: electrons go to the near side`,
          r`Glass: atom clouds shift; copper: electrons go to the far side`,
        ],
        correctAnswer: 3,
        explanation: r`Glass is an insulator, so each atom's electron cloud shifts slightly, and copper is a conductor, so its free electrons move, here to the far side, pushed away by the negative rod. One wrong choice swaps the two kinds of shift, an insulator still polarizes, and a negative rod pushes electrons away rather than drawing them to the near side.`,
      },
      {
        question: r`A thin stream of water from a faucet bends toward a charged comb held beside it. Which explains the bend, whatever the comb's sign?`,
        options: [
          r`The water's near side takes the comb's sign, so repulsion wins`,
          r`The water's near side takes the opposite sign, so attraction wins`,
          r`The water takes a net charge of the comb's sign from the air`,
          r`Gravity on the water grows stronger close to the comb`,
        ],
        correctAnswer: 1,
        explanation: r`The comb polarizes the water, so the side of the stream nearer the comb carries the opposite sign. That nearer charge is attracted more strongly than the farther like charge is repelled, so the stream bends toward the comb. Repulsion winning would push the stream away, no charge of the comb's sign arrives through the air, and gravity does not depend on the comb.`,
      },
    ],
  },
  [r`Why is an attraction not proof that an object is charged?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Two small balls hanging on threads swing toward each other. Which of these situations is ruled out?`,
        options: [
          r`Only one of the two balls is charged`,
          r`The balls carry charges of opposite sign`,
          r`Neither of the two balls is charged`,
          r`One is positive and the other is neutral`,
        ],
        correctAnswer: 2,
        explanation: r`Two neutral balls exert no electric force on each other, so at least one of them must be charged. A single charged ball attracts a neutral one by polarizing it, so "only one charged" and "one positive, one neutral" are both possible, and opposite charges attract as well.`,
      },
      {
        question: r`Why does a careful student test for charge by looking for repulsion rather than attraction?`,
        options: [
          r`Only a charged object can be repelled`,
          r`Repulsion is stronger than attraction`,
          r`Charged objects never attract each other`,
          r`Neutral objects are repelled by both signs`,
        ],
        correctAnswer: 0,
        explanation: r`A charged rod attracts both opposite charges and neutral objects, the latter through polarization, so attraction cannot tell them apart, but only a like charge is repelled. Repulsion is not stronger in general, opposite charges do attract each other, and neutral objects are attracted, not repelled.`,
      },
    ],
  },
  [r`Which parts of a cell conduct and which insulate, and what does this let a membrane do?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A toxin punches many open, water-filled pores through a cell's lipid bilayer, so ions can cross it freely. What happens to the separated charge held across the membrane?`,
        options: [
          r`It grows, as more ions reach the membrane`,
          r`It drains away, as the barrier stops insulating`,
          r`It stays the same, as the fluids still conduct`,
          r`It reverses, as the pores themselves insulate`,
        ],
        correctAnswer: 1,
        explanation: r`The layers of charge on the two faces last only because the bilayer insulates them from each other. Open water-filled pores let ions cross, so the separation runs down. The fluids still conducting is what lets charge cross through the pores, and water-filled pores conduct rather than insulate.`,
      },
      {
        question: r`In a resting cell, where does the excess charge that sets up the membrane's charge separation sit?`,
        options: [
          r`Spread evenly through the cytoplasm`,
          r`Inside the bilayer's fatty-acid core`,
          r`Spread evenly through the outside fluid`,
          r`In thin layers at the bilayer's two faces`,
        ],
        correctAnswer: 3,
        explanation: r`The fluids conduct, so their excess charge gathers where they meet the membrane, and the insulating bilayer keeps the negative layer on the inner face apart from the positive layer on the outer face. The bulk of each fluid stays neutral, and no charge sits inside the insulating core.`,
      },
    ],
  },
  [r`What does myelin do to an axon, in electrical terms?`]: {
    kind: 'concept',
    more: [
      {
        question: r`In multiple sclerosis, the myelin around some axons is damaged. In electrical terms, what does an affected axon lose?`,
        options: [
          r`Insulation around the conducting fluid inside`,
          r`A conductor that carried its signal ions along`,
          r`The salt solution that fills the axon's inside`,
          r`A fixed net positive charge held in the myelin`,
        ],
        correctAnswer: 0,
        explanation: r`Myelin is layers of lipid membrane, an insulator wrapped around the conducting fluid of the axon, so damage strips away insulation. Myelin is not a conductor, losing it leaves the salt solution inside in place, and it carries no fixed net charge.`,
      },
      {
        question: r`Myelin covers an axon except at short gaps where the bare axon membrane meets the outside fluid. Electrically, how do these gaps differ from the covered stretches?`,
        options: [
          r`The myelin at the gaps conducts instead of insulating`,
          r`The fluids at the gaps insulate instead of conducting`,
          r`Only a single membrane insulates there, not many layers`,
          r`Many more membrane layers insulate there than elsewhere`,
        ],
        correctAnswer: 2,
        explanation: r`At the gaps there is no myelin, so only the axon's own single membrane separates the inside fluid from the outside fluid, a far thinner insulator than the many wrapped layers. There is no myelin at the gaps to conduct, the fluids conduct everywhere, and the gaps have fewer layers, not more.`,
      },
    ],
  },
  // Video 4
  [r`How do you find the charge on each of two identical metal spheres after they touch?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Which line of working gives the charge on each of two identical metal spheres that start at −8.0 nC and +2.0 nC and then touch?`,
        options: [
          r`(8.0 + 2.0)/2 = 5.0 nC`,
          r`(−8.0 − 2.0)/2 = −5.0 nC`,
          r`(−8.0 + 2.0)/2 = −3.0 nC`,
          r`(8.0 − 2.0)/2 = +3.0 nC`,
        ],
        correctAnswer: 2,
        explanation: r`The charges are added with their signs, −8.0 + 2.0 = −6.0 nC, and the total is split equally, −3.0 nC each. Adding the sizes gives 5.0 nC, subtracting the +2.0 nC instead of adding it gives −5.0 nC, and dropping the signs flips the answer to +3.0 nC.`,
      },
      {
        question: r`Two matching steel balls hold +20 nC and −20 nC. They are brought into contact and moved apart. What charge does each ball hold afterward?`,
        options: [r`+20 nC on each`, r`+10 nC on each`, r`−10 nC on each`, r`0 nC on each`],
        correctAnswer: 3,
        explanation: r`With signs the total is +20 + (−20) = 0, so each ball ends with 0 nC. Adding the sizes gives 40 nC, split as +20 nC each, and +10 nC or −10 nC halves just one of the two charges.`,
      },
      {
        question: r`In a physics lab, a student must predict the charge on each of two matching metal spheres, at −15 μC and +3.0 μC, after they are pressed together. What is the right prediction?`,
        options: [r`−6.0 μC`, r`−9.0 μC`, r`−12 μC`, r`+6.0 μC`],
        correctAnswer: 0,
        explanation: r`(−15 + 3.0)/2 = −12/2 = −6.0 μC each. The value −9.0 μC adds the sizes (18/2), −12 μC is the signed total left unsplit, and +6.0 μC has the wrong sign.`,
      },
      {
        question: r`Two matching conducting beads carry +4.0 × 10⁻⁹ C and −1.0 × 10⁻⁸ C. After a brief contact, what charge does each bead carry?`,
        options: [r`−7.0 × 10⁻⁹ C`, r`−3.0 × 10⁻⁹ C`, r`+3.0 × 10⁻⁹ C`, r`−6.0 × 10⁻⁹ C`],
        correctAnswer: 1,
        explanation: r`Rewrite −1.0 × 10⁻⁸ C as −10 × 10⁻⁹ C. The signed total is (4.0 − 10) × 10⁻⁹ = −6.0 × 10⁻⁹ C, so each bead gets −3.0 × 10⁻⁹ C. The value −7.0 × 10⁻⁹ C adds the sizes before halving, +3.0 × 10⁻⁹ C has the wrong sign, and −6.0 × 10⁻⁹ C is the total left unsplit.`,
      },
      {
        question: r`For which pair of starting charges would adding the sizes and adding with signs give the same final charge on two identical spheres after contact?`,
        options: [r`+3.0 μC and −5.0 μC`, r`−3.0 μC and +5.0 μC`, r`+8.0 μC and −8.0 μC`, r`+3.0 μC and +5.0 μC`],
        correctAnswer: 3,
        explanation: r`When both charges have the same sign, the signed sum equals the sum of the sizes: +3.0 + 5.0 = +8.0 μC, so +4.0 μC each either way. For the opposite-sign pairs the methods differ: +3.0 and −5.0 μC give −1.0 μC each with signs but 4.0 μC from the sizes, −3.0 and +5.0 μC give +1.0 μC against 4.0 μC, and +8.0 and −8.0 μC give 0 against 8.0 μC.`,
      },
      {
        question: r`A charged metal sphere at −1.2 μC is touched to a matching sphere at +0.40 μC and then pulled away. What is the charge on each sphere afterward?`,
        options: [r`−0.80 μC`, r`−0.40 μC`, r`+0.40 μC`, r`−1.6 μC`],
        correctAnswer: 1,
        explanation: r`With signs the total is −1.2 + 0.40 = −0.80 μC, and halving it gives −0.40 μC each. The value −0.80 μC is the total left unsplit (or the sizes added and then halved), +0.40 μC has the wrong sign, and −1.6 μC adds the sizes without halving.`,
      },
    ],
  },
  [r`How do you count the electrons that moved during a contact, and which way they went?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A small metal ball carrying −4.8 nC touches a matching uncharged ball. How many electrons pass from one ball to the other? (e = 1.6 × 10⁻¹⁹ C)`,
        options: [r`3.0 × 10¹⁰`, r`1.5 × 10¹⁰`, r`7.5 × 10⁹`, r`1.5 × 10¹⁹`],
        correctAnswer: 1,
        explanation: r`Each ball ends with −2.4 nC, so the uncharged ball's charge changed by 2.4 nC and n = 2.4 × 10⁻⁹/1.6 × 10⁻¹⁹ = 1.5 × 10¹⁰. The value 3.0 × 10¹⁰ uses the whole −4.8 nC instead of one ball's change, 7.5 × 10⁹ halves twice, and 1.5 × 10¹⁹ slips the powers of ten.`,
      },
      {
        question: r`During a contact, 2.0 × 10¹⁰ electrons move onto metal sphere A, which started at +5.0 nC. What is A's charge afterward? (e = 1.6 × 10⁻¹⁹ C)`,
        options: [r`+1.8 nC`, r`+8.2 nC`, r`−3.2 nC`, r`+3.4 nC`],
        correctAnswer: 0,
        explanation: r`The electrons carry 2.0 × 10¹⁰ × 1.6 × 10⁻¹⁹ C = 3.2 nC of negative charge, so A's charge falls by 3.2 nC: +5.0 − 3.2 = +1.8 nC. The value +8.2 nC adds the change with the wrong sign, −3.2 nC gives only the change, and +3.4 nC counts only half the electrons.`,
      },
      {
        question: r`A pair of matching brass spheres in a teaching lab, at +4.0 μC and −0.80 μC, are pressed together and pulled apart. How many electrons crossed during the contact? (e = 1.6 × 10⁻¹⁹ C)`,
        options: [r`3.0 × 10¹³`, r`1.0 × 10¹³`, r`2.5 × 10¹³`, r`1.5 × 10¹³`],
        correctAnswer: 3,
        explanation: r`Each sphere ends with (4.0 − 0.80)/2 = +1.6 μC, so the +4.0 μC sphere changed by 2.4 μC and n = 2.4 × 10⁻⁶/1.6 × 10⁻¹⁹ = 1.5 × 10¹³. The value 3.0 × 10¹³ adds both spheres' changes, 1.0 × 10¹³ uses the final +1.6 μC instead of the change, and 2.5 × 10¹³ uses the starting +4.0 μC.`,
      },
      {
        question: r`Matching conducting balls X (−2.0 nC) and Y (+6.0 nC) are brought into contact and pulled apart. How many electrons moved, and in which direction? (e = 1.6 × 10⁻¹⁹ C)`,
        options: [
          r`2.5 × 10¹⁰, from Y to X`,
          r`5.0 × 10¹⁰, from X to Y`,
          r`2.5 × 10¹⁰, from X to Y`,
          r`1.3 × 10¹⁰, from X to Y`,
        ],
        correctAnswer: 2,
        explanation: r`Each ends with (−2.0 + 6.0)/2 = +2.0 nC, so Y's charge fell by 4.0 nC: n = 4.0 × 10⁻⁹/1.6 × 10⁻¹⁹ = 2.5 × 10¹⁰. Y became more negative, so electrons flowed onto it from X. The value 5.0 × 10¹⁰ adds the changes of both balls, and 1.3 × 10¹⁰ uses the final +2.0 nC instead of the change.`,
      },
      {
        question: r`A charged metal sphere touches a matching neutral sphere, and 5.0 × 10⁹ electrons move from the neutral sphere onto the charged one. What was the charged sphere's original charge? (e = 1.6 × 10⁻¹⁹ C)`,
        options: [r`+1.6 nC`, r`+0.80 nC`, r`−1.6 nC`, r`−0.80 nC`],
        correctAnswer: 0,
        explanation: r`The neutral sphere lost 5.0 × 10⁹ electrons, so it ends with +5.0 × 10⁹ × 1.6 × 10⁻¹⁹ C = +0.80 nC, and the other sphere ends with the same. The pair's total, +1.6 nC, was all on the charged sphere at the start. The value +0.80 nC is only the final share, and the negative values reverse the direction of flow.`,
      },
      {
        question: r`Two matching copper balls carry −9.6 nC and +3.2 nC. They are touched together and parted. How many electrons crossed between them? (e = 1.6 × 10⁻¹⁹ C)`,
        options: [r`8.0 × 10¹⁰`, r`2.0 × 10¹⁰`, r`4.0 × 10¹⁰`, r`6.0 × 10¹⁰`],
        correctAnswer: 2,
        explanation: r`Each ball ends with (−9.6 + 3.2)/2 = −3.2 nC, so the +3.2 nC ball changed by 6.4 nC and n = 6.4 × 10⁻⁹/1.6 × 10⁻¹⁹ = 4.0 × 10¹⁰. The value 8.0 × 10¹⁰ adds both balls' changes, 2.0 × 10¹⁰ uses the final charge instead of the change, and 6.0 × 10¹⁰ uses the −9.6 nC starting charge.`,
      },
    ],
  },
  [r`A sphere touches a second sphere and then a third. How do you work it?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Matching metal spheres: A (+10 μC) first touches B (−2.0 μC); then B, with its new charge, touches C (+6.0 μC). What is B's final charge?`,
        options: [r`+4.7 μC`, r`+4.0 μC`, r`+2.0 μC`, r`+5.0 μC`],
        correctAnswer: 3,
        explanation: r`A and B share +10 + (−2.0) = +8.0 μC, so B has +4.0 μC. B and C then share +4.0 + 6.0 = +10 μC, so B ends with +5.0 μC. The value +4.7 μC splits all three charges at once, +4.0 μC stops after the first contact, and +2.0 μC skips the first contact.`,
      },
      {
        question: r`A metal ball carrying +32 nC is touched in turn to three matching neutral balls, B, then C, then D, and pulled away each time. What charge is left on the first ball?`,
        options: [r`+8.0 nC`, r`+4.0 nC`, r`+16 nC`, r`+2.0 nC`],
        correctAnswer: 1,
        explanation: r`Each contact halves the first ball's charge: +32 → +16 → +8.0 → +4.0 nC. The value +8.0 nC shares the charge among all four balls at once, +16 nC stops after one contact, and +2.0 nC halves once too often.`,
      },
      {
        question: r`Matching metal spheres: A carries −8.0 nC, B carries +4.0 nC, and C is neutral. A touches C first and then touches B. What is A's final charge?`,
        options: [r`0 nC`, r`−1.0 nC`, r`−1.3 nC`, r`−4.0 nC`],
        correctAnswer: 0,
        explanation: r`A and C share −8.0 nC, so A has −4.0 nC; A and B then share −4.0 + 4.0 = 0, so A ends neutral. The value −1.0 nC comes from doing the contacts in the other order, −1.3 nC shares all three charges at once, and −4.0 nC stops after the first contact.`,
      },
      {
        question: r`A metal sphere touches a matching neutral sphere and then a second matching neutral sphere, and it ends with +3.0 μC. What did it carry at the start?`,
        options: [r`+9.0 μC`, r`+6.0 μC`, r`+12 μC`, r`+24 μC`],
        correctAnswer: 2,
        explanation: r`Each contact with a neutral sphere halves the charge, so work backward: +3.0 μC × 2 × 2 = +12 μC. The value +9.0 μC treats the three spheres as sharing at once, +6.0 μC undoes only one contact, and +24 μC undoes one contact too many.`,
      },
      {
        question: r`Matching spheres: A (+4.8 × 10⁻⁹ C) touches B (−1.6 × 10⁻⁹ C), and then A touches C, which is neutral. What is A's final charge?`,
        options: [r`+1.1 × 10⁻⁹ C`, r`+8.0 × 10⁻¹⁰ C`, r`+1.6 × 10⁻⁹ C`, r`+2.4 × 10⁻⁹ C`],
        correctAnswer: 1,
        explanation: r`A and B share +4.8 − 1.6 = +3.2 × 10⁻⁹ C, so A has +1.6 × 10⁻⁹ C; sharing that with neutral C leaves +0.80 × 10⁻⁹ = +8.0 × 10⁻¹⁰ C. The value +1.1 × 10⁻⁹ C splits everything three ways at once, +1.6 × 10⁻⁹ C stops after the first contact, and +2.4 × 10⁻⁹ C ignores B's negative charge.`,
      },
      {
        question: r`Matching spheres: A (+6.0 nC) touches B (+2.0 nC). Then B touches C (−8.0 nC). What is C's final charge?`,
        options: [r`−2.0 nC`, r`0 nC`, r`−3.0 nC`, r`+2.0 nC`],
        correctAnswer: 0,
        explanation: r`A and B share +8.0 nC, so B carries +4.0 nC into the second contact; B and C then share +4.0 − 8.0 = −4.0 nC, so C ends with −2.0 nC. The value 0 nC shares all three at once, −3.0 nC uses B's starting +2.0 nC, and +2.0 nC has the wrong sign.`,
      },
    ],
  },
  [r`In charging by induction, why must the ground wire be removed before the rod?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A student charging a sphere by induction asks why the instructions say to remove the ground wire while the rod is still near. Which reason is right?`,
        options: [
          r`It lets the rod's charge pass onto the sphere`,
          r`It makes the sphere's charge spread out evenly`,
          r`It leaves the moved electrons no path back`,
          r`It stops the rod from pulling on the electrons`,
        ],
        correctAnswer: 2,
        explanation: r`While the rod is near, electrons have moved through the wire onto or off the sphere; cutting the wire first traps that change, so it remains after the rod goes. No charge passes from the rod without contact, the charge spreads out only after the rod leaves, and the rod keeps acting on the electrons until it is removed.`,
      },
      {
        question: r`A metal sphere that was supposed to be charged by induction turned out neutral. Which slip in the steps explains it?`,
        options: [
          r`The ground wire was taken away before the rod`,
          r`The rod was held near but never touched it`,
          r`The sphere sat on an insulating stand`,
          r`The rod was taken away before the ground wire`,
        ],
        correctAnswer: 3,
        explanation: r`Removing the rod while the sphere is still grounded lets the electrons that moved flow back through the wire, so the sphere ends neutral. Removing the wire first is the correct order, induction never needs the rod to touch, and an insulating stand is what keeps charge on the sphere.`,
      },
    ],
  },
  [r`How do you find an object's induced charge from the electrons that moved through its ground wire?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A metal sphere charged by induction with a negatively charged rod ends with +6.4 nC. How many electrons passed through the ground wire, and which way? (e = 1.6 × 10⁻¹⁹ C)`,
        options: [
          r`4.0 × 10¹⁰, down into the ground`,
          r`4.0 × 10¹⁰, up from the ground`,
          r`4.0 × 10⁹, down into the ground`,
          r`4.0 × 10¹¹, down into the ground`,
        ],
        correctAnswer: 0,
        explanation: r`n = q/e = 6.4 × 10⁻⁹/1.6 × 10⁻¹⁹ = 4.0 × 10¹⁰. A negative rod pushes electrons off the sphere, so they went down into the ground, which is why the sphere ends positive. Electrons coming up would make it negative, and 4.0 × 10⁹ and 4.0 × 10¹¹ slip a power of ten.`,
      },
      {
        question: r`A large museum sphere is charged by induction with a positive rod, and 2.5 × 10¹³ electrons flow through its ground connection. What is its final charge? (e = 1.6 × 10⁻¹⁹ C)`,
        options: [r`+4.0 μC`, r`−4.0 μC`, r`−4.0 nC`, r`−0.40 μC`],
        correctAnswer: 1,
        explanation: r`A positive rod draws electrons up from the ground, so q = −ne = −2.5 × 10¹³ × 1.6 × 10⁻¹⁹ C = −4.0 × 10⁻⁶ C = −4.0 μC. The value +4.0 μC takes the rod's sign, −4.0 nC reads 10⁻⁶ C as nano, and −0.40 μC slips a power of ten.`,
      },
      {
        question: r`Two neutral metal spheres are charged by induction with negative rods. For the first, 2.0 × 10¹⁰ electrons pass through the ground wire; for the second, 6.0 × 10¹⁰. How do their final charges compare?`,
        options: [
          r`Second 9 times larger; both positive`,
          r`Second 3 times larger; both negative`,
          r`The same size as each other; both positive`,
          r`Second 3 times larger; both positive`,
        ],
        correctAnswer: 3,
        explanation: r`q = ne, so the charge is proportional to the number of electrons: 6.0 × 10¹⁰/2.0 × 10¹⁰ = 3, and the second sphere has three times the charge. Negative rods push electrons down into the ground, so both end positive. Nine times squares the ratio, and the charge does depend on how many electrons moved.`,
      },
      {
        question: r`Which combination leaves a neutral metal sphere, charged by induction, with a final charge of −3.2 nC? (e = 1.6 × 10⁻¹⁹ C)`,
        options: [
          r`Negative rod; 2.0 × 10¹⁰ electrons down to the ground`,
          r`Positive rod; 5.0 × 10⁹ electrons up from the ground`,
          r`Positive rod; 2.0 × 10¹⁰ electrons up from the ground`,
          r`Negative rod; 5.0 × 10⁹ electrons down to the ground`,
        ],
        correctAnswer: 2,
        explanation: r`A negative final charge means electrons came up from the ground, which a positive rod causes, and n = 3.2 × 10⁻⁹/1.6 × 10⁻¹⁹ = 2.0 × 10¹⁰. A negative rod pushes electrons down and leaves the sphere positive, and 5.0 × 10⁹ electrons carry only 0.80 nC.`,
      },
      {
        question: r`A student touches a neutral metal can, so her body grounds it, while a negatively charged balloon is held near. 1.0 × 10¹¹ electrons pass through her. She lets go, and then the balloon is moved away. What is the can's charge? (e = 1.6 × 10⁻¹⁹ C)`,
        options: [r`−16 nC`, r`+1.6 nC`, r`+160 nC`, r`+16 nC`],
        correctAnswer: 3,
        explanation: r`The negative balloon pushes electrons off the can through her body, so the can ends positive: q = +ne = 1.0 × 10¹¹ × 1.6 × 10⁻¹⁹ C = +1.6 × 10⁻⁸ C = +16 nC. The value −16 nC has the balloon's sign, and +1.6 nC and +160 nC slip a power of ten.`,
      },
      {
        question: r`After induction, a metal sphere carries −1.2 × 10⁻⁸ C. How many electrons moved through its ground wire, and what was the rod's sign? (e = 1.6 × 10⁻¹⁹ C)`,
        options: [
          r`7.5 × 10¹⁰; the rod was negative`,
          r`7.5 × 10¹⁰; the rod was positive`,
          r`7.5 × 10⁹; the rod was positive`,
          r`7.5 × 10¹¹; the rod was positive`,
        ],
        correctAnswer: 1,
        explanation: r`n = |q|/e = 1.2 × 10⁻⁸/1.6 × 10⁻¹⁹ = 7.5 × 10¹⁰. The sphere ended negative, so electrons came up onto it, which a positive rod causes, since induction gives the sign opposite to the rod. A negative rod would have left the sphere positive, and 7.5 × 10⁹ and 7.5 × 10¹¹ slip a power of ten.`,
      },
    ],
  },
  [r`Once the rod is removed, where does a conductor's induced charge sit?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A sphere charged by induction has had its rod taken away. A tiny probe then compares the charge per square centimeter at the point that faced the rod and at the point opposite it. What does it find?`,
        options: [
          r`More at the point that faced the rod`,
          r`The same amount at both points`,
          r`More at the point opposite the rod`,
          r`None at either, as it sits inside`,
        ],
        correctAnswer: 1,
        explanation: r`With the rod gone nothing holds the charge to one side, so it spreads evenly over the sphere's outer surface and the two points match. More charge on the side that faced the rod is true only while the rod is still there, nothing pushes charge to the far side, and excess charge never sits inside a conductor.`,
      },
      {
        question: r`Two metal spheres have been charged by induction and their ground wires removed. Sphere 1's rod is still held near; sphere 2's rod has been taken away. On which sphere is the charge bunched on one side?`,
        options: [
          r`Only sphere 1, whose rod is still near`,
          r`Only sphere 2, whose rod is gone`,
          r`Both, as induced charge never moves`,
          r`Neither, as charge always spreads evenly`,
        ],
        correctAnswer: 0,
        explanation: r`The rod is the only thing holding the induced charge to one side, so the charge is bunched only on sphere 1. Once sphere 2's rod is gone, its charge spreads evenly over the outer surface. Induced charge moves freely in a conductor, and it spreads evenly only when nothing charged is nearby.`,
      },
    ],
  },
  [r`If the charged rod had touched the sphere instead, what sign would the sphere end with?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A rod of unknown sign is touched to a neutral metal sphere, which ends negative. If the same rod had instead charged an identical sphere by induction, what sign would that sphere end with, and what is the rod's sign?`,
        options: [
          r`Negative; the rod is negative`,
          r`Negative; the rod is positive`,
          r`Positive; the rod is positive`,
          r`Positive; the rod is negative`,
        ],
        correctAnswer: 3,
        explanation: r`Contact gives the rod's own sign, so a touched sphere ending negative means the rod is negative. Induction gives the opposite sign, so the second sphere would end positive. A positive rod could not leave a touched sphere negative, and induction never matches the rod's sign.`,
      },
      {
        question: r`A student needs a negatively charged metal sphere but has only a positively charged rod. Which method should she use?`,
        options: [
          r`Contact, as it gives the opposite sign`,
          r`Contact, as it gives the rod's own sign`,
          r`Induction, as it gives the opposite sign`,
          r`Neither, as a positive rod cannot do it`,
        ],
        correctAnswer: 2,
        explanation: r`Touching the sphere with a positive rod would leave it positive, the rod's own sign. Induction gives the sign opposite to the rod, so it leaves the sphere negative. Contact never gives the opposite sign, and a positive rod can make a negative sphere through induction.`,
      },
    ],
  },
}
