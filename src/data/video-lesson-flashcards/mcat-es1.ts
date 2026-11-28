import type { ReviewCard } from '@/lib/video-lesson-core'

/**
 * Review flashcards for the Electrostatics Part 1 video lesson (lesson key
 * `mcat-es1`, Charge & Coulomb's Law): one deck per source video, offered
 * before that video's "Remember" section. See mcat-circ1.ts for the format.
 *
 * MCAT-only cards (their section, video 3's 07-membranes, is left out of an
 * AP Physics 2 lesson built from these clips): video 3 "Which parts of a cell
 * conduct and which insulate …" and "What does myelin do to an axon …".
 */
const r = String.raw

export const decks: Record<number, ReviewCard[]> = {
  // 1 · Electric Charge
  1: [
    { front: r`What symbol stands for charge, and what is its SI unit?`, back: r`$q$. The SI unit is the coulomb, C. The elementary charge, the size of the charge on one proton or electron, is $e = 1.6 \times 10^{-19}$ C.` },
    { front: r`What charge does each of the three particles in an atom carry?`, back: r`A proton carries $+e$, an electron $-e$ and a neutron no charge. Here $e = 1.6 \times 10^{-19}$ C is the elementary charge.` },
    { front: r`What are a microcoulomb and a nanocoulomb in coulombs, and why are everyday charges measured in them?`, back: r`1 μC = $10^{-6}$ C and 1 nC = $10^{-9}$ C. One coulomb is an enormous amount of charge, so static charges are microcoulombs or nanocoulombs.` },
    { front: r`What one rule governs how two charges interact?`, back: r`Like charges repel and unlike charges attract. In every pair the two forces are equal in size and opposite in direction. Every electric force, field and circuit traces back to this rule.` },
    { front: r`What makes an object neutral, negative or positive?`, back: r`Neutral: equal numbers of protons and electrons. Gaining electrons makes it negative; losing electrons makes it positive. A net charge always means an imbalance.` },
    { front: r`When a solid is charged, which particles move, and why?`, back: r`Only electrons. The protons are locked in the nuclei. Saying that protons move is a common trap.` },
    { front: r`How does a sodium atom become Na⁺, and a chlorine atom Cl⁻?`, back: r`Sodium (11 protons, 11 electrons) loses one electron, leaving a charge of $+e$. Chlorine gains one electron, giving $-e$. Here $e$ is the elementary charge.` },
    { front: r`What does it mean that charge is quantized?`, back: r`Every net charge is a whole-number multiple of $e$: $q = ne$. Here $q$ is the net charge, $n$ an integer and $e$ the elementary charge. A charge of 1.5$e$ or 2.5$e$ cannot exist.` },
    { front: r`How do you find the number of extra or missing electrons from an object's charge?`, back: r`$n = |q|/e$. Here $n$ is the number of extra (negative $q$) or missing (positive $q$) electrons, $q$ the net charge and $e = 1.6 \times 10^{-19}$ C. Example: $-8.0 \times 10^{-19}$ C is 5 extra electrons.` },
    { front: r`What does conservation of charge say about rubbing a balloon on hair?`, back: r`The total charge of an isolated system never changes. Electrons move from the hair to the balloon, so the balloon has $-Q$ and the hair $+Q$: total still zero. Rubbing moves charge; it never creates it.` },
    { front: r`How is charge conserved when a neutron in a nucleus turns into a proton?`, back: r`An electron is created with the proton, along with a neutral antineutrino. Before: 0. After: $(+e) + (-e) + 0 = 0$. Here $e$ is the elementary charge.` },
    { front: r`Why does charging an object barely change its mass?`, back: r`An electron's mass is only $9.1 \times 10^{-31}$ kg, so even a trillion ($10^{12}$) extra electrons add about $10^{-18}$ kg, far too little to weigh.` },
  ],
  // 2 · Electric Charge: Worked Examples
  2: [
    { front: r`How do you turn a number of electrons gained or lost into a charge?`, back: r`$q = \pm ne$: minus for extra electrons, plus for missing ones. Here $q$ is the charge, $n$ the number of electrons and $e = 1.6 \times 10^{-19}$ C. Multiply by $e$; dividing is a common trap.` },
    { front: r`Two neutral objects are rubbed together. How are their charges related afterward?`, back: r`Equal and opposite: every electron one gains, the other loses, so the total stays zero. Giving the partner the same sign is a common trap.` },
    { front: r`How do you find the change in an object's mass when it gains electrons?`, back: r`$\Delta m = n m_e$. Here $\Delta m$ is the mass gained, $n$ the number of electrons and $m_e = 9.1 \times 10^{-31}$ kg the electron's mass.` },
    { front: r`An object with an excess of electrons then loses electrons. How do you find its new charge?`, back: r`Start from the existing excess. Removing electrons makes the charge more positive: if more are removed than the excess, the remainder is a shortage and the charge turns positive. Using only the electrons removed is a common trap.` },
    { front: r`How do you check whether a measured charge is possible?`, back: r`Divide it by $e = 1.6 \times 10^{-19}$ C. The result must be a whole number; 3.5 or 1.5 means the reading is wrong.` },
    { front: r`What are the common traps in charge-counting problems?`, back: r`Dividing the number of electrons by $e$ instead of multiplying; giving the partner object the same sign; ignoring the starting excess or shortage; and writing coulombs after a number of electrons. Here $e$ is the elementary charge.` },
  ],
  // 3 · Conductors, Insulators & Charging
  3: [
    { front: r`In the contact rule for two identical spheres, what do $q_1$, $q_2$ and $q_{\text{each}}$ stand for, and what is their SI unit?`, back: r`$q_1$ and $q_2$ are the spheres' charges before they touch, with their signs; $q_{\text{each}}$ is the charge on each one after they separate. All are in coulombs, C.` },
    { front: r`What is the difference between a conductor and an insulator?`, back: r`In a conductor (metals, salt water) charges move freely. In an insulator (rubber, glass, plastic) they stay where they are put, so a dab of charge on plastic stays in one spot.` },
    { front: r`Where does excess charge end up on a conductor, and why?`, back: r`On its outer surface. The extra charges push each other as far apart as they can get, and settle where the free charges inside feel no net push.` },
    { front: r`How does charging by friction work, and what charges result?`, back: r`Rubbing two different materials, usually insulators, moves electrons from one to the other. The two end with equal and opposite charges, such as $-Q$ on a rubber rod and $+Q$ on the fur. Here $Q$ is the charge moved.` },
    { front: r`What charge does each of two identical conducting spheres end with after they touch?`, back: r`$q_{\text{each}} = \dfrac{q_1 + q_2}{2}$, the same sign for both, and the total is conserved. Here $q_1$ and $q_2$ are their charges before contact, with signs. Only electrons move across.` },
    { front: r`What are the four steps of charging a metal sphere by induction?`, back: r`1. Bring a charged rod near (the sphere's electrons shift). 2. Connect the sphere to the ground with a wire. 3. Remove the ground wire, with the rod still in place. 4. Remove the rod; the trapped charge spreads over the surface.` },
    { front: r`During induction, which way do electrons move through the ground wire for a positive rod, and for a negative rod?`, back: r`Positive rod: electrons are pulled UP from the ground onto the object. Negative rod: electrons are pushed DOWN into the ground. Picturing positive charge flowing through the wire is a common trap.` },
    { front: r`What sign does each charging method give, compared with the charge used?`, back: r`Friction: the two objects get opposite charges. Contact: the same sign as the charged object. Induction: the sign opposite to the rod.` },
    { front: r`How does a charged object attract a neutral insulator, and a neutral conductor?`, back: r`Polarization. In an insulator each atom's electron cloud shifts slightly; in a conductor the electrons themselves move. Either way the opposite charge is nearer, its attraction beats the farther repulsion, and the net force is attractive.` },
    { front: r`Why is an attraction not proof that an object is charged?`, back: r`A charged object of either sign attracts a neutral object by polarizing it. Taking an attraction as proof of charge is a common trap.` },
    { front: r`Which parts of a cell conduct and which insulate, and what does this let a membrane do?`, back: r`The fluids inside and outside a cell are salt solutions whose ions move, so they conduct. The lipid bilayer between them insulates, so the membrane can hold excess negative charge on its inner face and positive charge on its outer face.` },
    { front: r`What does myelin do to an axon, in electrical terms?`, back: r`It wraps the axon in many layers of lipid membrane, and those layers insulate it. Body fluids conduct; membranes insulate.` },
  ],
  // 4 · Conductors & Charging: Worked Examples
  4: [
    { front: r`How do you find the charge on each of two identical metal spheres after they touch?`, back: r`Add the two charges WITH their signs, then split the total equally: $+14$ μC and $-6.0$ μC give $+8.0$ μC, so $+4.0$ μC each. Adding the sizes, to 20 μC, is a common trap.` },
    { front: r`How do you count the electrons that moved during a contact, and which way they went?`, back: r`$n = |\Delta q|/e$ for ONE sphere. Here $n$ is the number of electrons, $\Delta q$ the change in that sphere's charge and $e = 1.6 \times 10^{-19}$ C. Electrons flow toward the sphere whose charge became more negative.` },
    { front: r`A sphere touches a second sphere and then a third. How do you work it?`, back: r`One contact at a time: share the charge between the first pair, then share the new charge with the next sphere. Doing two contacts at once is a common trap.` },
    { front: r`In charging by induction, why must the ground wire be removed before the rod?`, back: r`Removing the ground first traps the electrons that moved through the wire. Removing the rod first lets them flow back, and the object ends neutral.` },
    { front: r`How do you find an object's induced charge from the electrons that moved through its ground wire?`, back: r`$q = \pm ne$, with the sign opposite to the rod's: electrons flowed in ($-$) for a positive rod, out ($+$) for a negative rod. Here $n$ is the number of electrons and $e = 1.6 \times 10^{-19}$ C.` },
    { front: r`Once the rod is removed, where does a conductor's induced charge sit?`, back: r`Spread evenly over its outer surface. Only the rod held the charge to one side, and with the rod gone the charges push each other apart.` },
    { front: r`If the charged rod had touched the sphere instead, what sign would the sphere end with?`, back: r`The same sign as the rod: contact shares the rod's charge. Induction gives the opposite sign.` },
  ],
  // 5 · Coulomb's Law
  5: [
    { front: r`In Coulomb's law, what do $F$, $q_1$, $q_2$, $r$ and $k$ stand for, and what are their SI units?`, back: r`$F$ is the force between the charges (N), $q_1$ and $q_2$ the two charges (C), $r$ the distance between their centers (m) and $k$ Coulomb's constant (N·m²/C²).` },
    { front: r`Write Coulomb's law for the size of the force between two point charges.`, back: r`$|F| = \dfrac{k|q_1 q_2|}{r^2}$. Here $F$ is the force, $q_1$ and $q_2$ the charges, $r$ the center-to-center distance and $k = 9.0 \times 10^9$ N·m²/C².` },
    { front: r`What is Coulomb's constant, written with $\varepsilon_0$, and what is its value?`, back: r`$k = \dfrac{1}{4\pi\varepsilon_0} = 9.0 \times 10^9$ N·m²/C². Here $\varepsilon_0$ is the permittivity of free space.` },
    { front: r`What distance goes into Coulomb's law for two uniformly charged spheres?`, back: r`The distance between their centers, $r$, not the gap between their surfaces.` },
    { front: r`Coulomb's law gives a size only. Where does the direction of the force come from?`, back: r`From the signs: like charges repel and unlike charges attract, and the force acts along the line joining the two charges, even when that line is tilted.` },
    { front: r`What does a negative answer mean if you put the signs of the charges into Coulomb's law?`, back: r`Only that the charges are unlike, so they attract. It is not a direction. Use magnitudes in the formula and take the direction from like or unlike.` },
    { front: r`A $+2q$ charge and a $-q$ charge pull on each other. Which one feels the larger force?`, back: r`Neither. By Newton's third law each feels a force of the same size, pointing the opposite way: both come from the same product $q_1 q_2$ and the same distance $r$. Here $q_1$ and $q_2$ are the two charges.` },
    { front: r`How does the Coulomb force depend on each charge and on the distance?`, back: r`$F \propto q_1 q_2$ and $F \propto 1/r^2$. Here $F$ is the force, $q_1$ and $q_2$ the charges and $r$ the distance. Doubling $r$ cuts the force to 1/4, not 1/2.` },
    { front: r`How do you rescale a Coulomb force when the charges and the distance change?`, back: r`Multiply the factors instead of starting over: times each charge factor, divided by the square of the distance factor. Tripling the distance alone gives $1/3^2 = 1/9$ of the force.` },
    { front: r`The electric force between two protons is about $10^{36}$ times their gravity. Why does gravity rule on the scale of planets?`, back: r`Large objects are almost exactly neutral, so their positive and negative charges, and the electric forces, cancel, while every bit of mass adds up. Both forces fall off as $1/r^2$, where $r$ is the distance.` },
    { front: r`How do you sanity-check the size of a Coulomb force?`, back: r`Lab charges (μC, nC) at centimeter distances give forces of a few newtons or less. A huge answer usually means a μC never became $10^{-6}$ C; a tiny one, a distance left in centimeters.` },
  ],
  // 6 · Coulomb's Law: Worked Examples
  6: [
    { front: r`Which unit conversions come before using Coulomb's law?`, back: r`μC × $10^{-6}$ = C, nC × $10^{-9}$ = C and cm × $10^{-2}$ = m. Leaving the distance in centimeters makes the force 10,000 times too small.` },
    { front: r`What are the steps for finding the force between two charges?`, back: r`Convert to SI; put the MAGNITUDES into $|F| = k|q_1 q_2|/r^2$; then state the direction from like or unlike charges. Both charges feel the same size of force. Here $k$ is Coulomb's constant, $q_1$ and $q_2$ the charges and $r$ their separation.` },
    { front: r`The distance between two charges changes by a factor of $n$. How does the force change?`, back: r`It is divided by $n^2$: tripling the distance divides the force by 9, and halving it multiplies the force by 4. Dividing by $n$ alone is a common trap.` },
    { front: r`Two equal charges $q$ a distance $r$ apart exert a force $F$ on each other. How do you find $q$?`, back: r`$q^2 = \dfrac{F r^2}{k}$, then take the square root. Here $F$ is the force, $r$ the separation and $k = 9.0 \times 10^9$ N·m²/C². Stopping at $q^2$ is a common trap.` },
    { front: r`How do you find the separation at which two charges exert a given force?`, back: r`$r = \sqrt{\dfrac{k|q_1 q_2|}{F}}$, or by ratio: $r$ grows by the square root of the factor the force falls by. Here $k$ is Coulomb's constant, $q_1$ and $q_2$ the charges and $F$ the force.` },
    { front: r`What are the common traps in Coulomb's-law calculations?`, back: r`Leaving μC, nC or cm unconverted; forgetting to square the distance, or to take the square root when solving for $q$ or $r$; scaling by the distance factor instead of its square; and stating a size with no direction. Here $q$ is a charge and $r$ a distance.` },
  ],
  // 7 · Superposition of Forces
  7: [
    { front: r`In adding electric forces, what do $F_x$, $F_y$, $F_{\text{net}}$ and $\theta$ stand for, and what are their SI units?`, back: r`$F_x$ and $F_y$ are the x- and y-components of the net force and $F_{\text{net}}$ its size, all in newtons (N). $\theta$ is its angle from a named axis, in degrees or radians.` },
    { front: r`What is the superposition principle for electric forces?`, back: r`The net force on a charge is the VECTOR sum of the separate Coulomb forces from every other charge, each found as if the others were not there.` },
    { front: r`A third charge is brought near two charges. Does it change the force between them?`, back: r`No. Each pair force depends only on that pair's charges and separation. The third charge simply adds its own force on each.` },
    { front: r`What are the four steps for finding the net electric force on a charge?`, back: r`1. Sketch the charges and mark the one you want. 2. Find each force's size with Coulomb's law, one pair at a time with its own distance. 3. Take each direction from like or unlike. 4. Add the forces as vectors.` },
    { front: r`Charges sit at $x = 0.10$ m and $x = 0.40$ m. What distance goes into Coulomb's law for that pair?`, back: r`Their separation, $0.40 - 0.10 = 0.30$ m. Using a charge's coordinate as its distance from another charge is a common trap.` },
    { front: r`How do you add electric forces that all act along one line?`, back: r`Pick a positive direction, give each force a sign from the way it POINTS (not from the sign of the charge exerting it), then add. Forces in opposite directions partly cancel.` },
    { front: r`How do you add electric forces in two dimensions?`, back: r`Break each into components and add them: $F = \sqrt{F_x^2 + F_y^2}$ and $\theta = \tan^{-1}(F_y/F_x)$. Here $F_x$ and $F_y$ are the summed components, $F$ the size of the net force and $\theta$ its angle from the x-axis.` },
    { front: r`Two forces of 12 N and 5.0 N act on one charge. What range of net force can they give?`, back: r`From 7.0 N (opposite directions) to 17 N (the same direction), with 13 N when they are at right angles. Sizes add directly only when the forces point the same way.` },
    { front: r`How does symmetry help in a net-force problem?`, back: r`Matching charges at matching distances give matching forces, and their sideways components cancel. Three equal positive charges at the corners of an equilateral triangle each feel a net push straight away from the center.` },
    { front: r`Where on the line through two LIKE charges does a third charge feel zero net force?`, back: r`Between them, closer to the smaller charge. For $+q$ and $+4q$, the point is twice as far from the larger charge as from the smaller one. Here $q$ is a charge.` },
    { front: r`Where on the line through two UNLIKE charges of different sizes does a third charge feel zero net force?`, back: r`Outside the pair, beyond the smaller charge. Between unlike charges both forces point the same way, so they can never cancel there.` },
    { front: r`Why can a third charge feel zero net force nowhere near $+Q$ and $-Q$?`, back: r`Between them both forces point the same way. Outside the pair the third charge is always nearer one of the two equal charges, and that nearer charge always wins. Here $Q$ is the size of each charge.` },
    { front: r`What condition locates a zero-force point, and why does the third charge not matter?`, back: r`$\dfrac{|q_1|}{r_1^2} = \dfrac{|q_2|}{r_2^2}$. Here $q_1$ and $q_2$ are the two fixed charges and $r_1$ and $r_2$ the point's distances from them. Both forces scale with the third charge, so its size and sign cancel out.` },
  ],
  // 8 · Superposition of Forces: Worked Examples
  8: [
    { front: r`In a line of three charges, how do you find the force from each neighbor on the one you want?`, back: r`One pair at a time: Coulomb's law with that pair's own separation, then that pair's own direction from like or unlike. Never use a coordinate as a distance.` },
    { front: r`How do you combine the forces on a charge in a line of charges?`, back: r`Give each force a sign from the direction it points along the axis, then add: $+0.40$ N and $-1.8$ N give $-1.4$ N, so 1.4 N in the $-x$ direction. Adding the sizes, 2.2 N, is a common trap.` },
    { front: r`How do you find the size of the net force from two perpendicular forces?`, back: r`They are already the x- and y-components: $F = \sqrt{F_x^2 + F_y^2}$. Here $F_x$ and $F_y$ are the two forces and $F$ the net force. 0.60 N and 0.45 N give 0.75 N, not 1.05 N.` },
    { front: r`How do you give the direction of a net force made of two perpendicular forces?`, back: r`$\tan\theta = F_y/F_x$, with $\theta$ measured from a NAMED axis. Here $F_y$ and $F_x$ are the sizes of the two forces. Quoting an angle without its axis is a common trap.` },
    { front: r`How do you show that a charge between two others feels zero net force?`, back: r`Find both forces on it and check that they are equal and opposite. If the two neighbors have the same sign and $|q_1|/r_1^2 = |q_2|/r_2^2$, ANY charge placed there balances. Here $q_1$, $q_2$ are the neighbors and $r_1$, $r_2$ their distances.` },
    { front: r`What are the common traps in net-force problems?`, back: r`Adding the sizes of perpendicular or opposite forces; using a coordinate as a distance; making a force negative because the charge exerting it is negative; and quoting an angle without saying which axis it is measured from.` },
  ],
}
