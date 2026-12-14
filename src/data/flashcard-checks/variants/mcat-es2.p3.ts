import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `mcat-es2`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`What symbol stands for the electric dipole moment, and what is its SI unit?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A computational model puts a partial charge of +0.50e on the hydrogen end of a bond and −0.50e on the other end, with a bond length of 1.5 × 10⁻¹⁰ m. What dipole moment does the model predict? (e = 1.6 × 10⁻¹⁹ C)`,
        options: [r`5.3 × 10⁻¹⁰ C/m`, r`1.2 × 10⁻²⁹ C·m`, r`7.5 × 10⁻¹¹ C·m`, r`1.2 × 10⁻³⁰ C·m`],
        correctAnswer: 1,
        explanation: r`Each charge is 0.50 × 1.6 × 10⁻¹⁹ C = 8.0 × 10⁻²⁰ C, so p = qd = 8.0 × 10⁻²⁰ C × 1.5 × 10⁻¹⁰ m = 12 × 10⁻³⁰ = 1.2 × 10⁻²⁹ C·m. The 10⁻³⁰ value slips a power of ten in that last step, 7.5 × 10⁻¹¹ multiplies 0.50 by the distance without turning e into coulombs, and the C/m value divides the charge by the separation.`,
      },
      {
        question: r`A model of a polar bond in a protein side chain has charges of +2.0 × 10⁻²⁰ C and −2.0 × 10⁻²⁰ C and a dipole moment of 6.0 × 10⁻³⁰ C·m. How far apart are the two charges?`,
        options: [r`1.2 × 10⁻⁴⁹ m`, r`3.3 × 10⁹ m`, r`3.0 × 10⁻¹¹ m`, r`3.0 × 10⁻¹⁰ m`],
        correctAnswer: 3,
        explanation: r`From p = qd, d = p/q = 6.0 × 10⁻³⁰ C·m ÷ 2.0 × 10⁻²⁰ C = 3.0 × 10⁻¹⁰ m, a sensible bond-scale distance. Multiplying p by q gives the 10⁻⁴⁹ value, dividing q by p gives 3.3 × 10⁹ m, and 3.0 × 10⁻¹¹ m drops a power of ten in the division.`,
      },
      {
        question: r`For a lecture demo, a +4.0 nC bead and a −4.0 nC bead are glued 5.0 mm apart on the ends of a short plastic stick. What is the size of the stick's dipole moment?`,
        options: [r`2.0 × 10⁻¹¹ C·m`, r`2.0 × 10⁻⁸ C·m`, r`4.0 × 10⁻¹¹ C·m`, r`8.0 × 10⁻⁷ C/m`],
        correctAnswer: 0,
        explanation: r`Convert first: 4.0 nC = 4.0 × 10⁻⁹ C and 5.0 mm = 5.0 × 10⁻³ m, so p = qd = 2.0 × 10⁻¹¹ C·m, with q the size of ONE charge. The 10⁻⁸ value leaves the distance in millimeters, 4.0 × 10⁻¹¹ uses the 8.0 nC total of both beads, and the C/m value divides the charge by the separation.`,
      },
      {
        question: r`A chemist compares two model molecules. In the second, the partial charges are three times as large as in the first, but the bond is half as long. How does the second molecule's dipole moment compare with the first's?`,
        options: [r`6 times as large`, r`3 times as large`, r`1.5 times as large`, r`0.67 times as large`],
        correctAnswer: 2,
        explanation: r`Since p = qd, the dipole moment scales with both factors: 3 × ½ = 1.5 times as large. Six times multiplies by 2 instead of halving, three times ignores the shorter bond, and 0.67 inverts the ratio.`,
      },
      {
        question: r`A folded protein has a +e charged group and a −e charged group 2.5 nm apart. What is the size of the dipole moment of this pair? (e = 1.6 × 10⁻¹⁹ C)`,
        options: [r`4.0 × 10⁻¹⁹ C·m`, r`4.0 × 10⁻²⁸ C·m`, r`8.0 × 10⁻²⁸ C·m`, r`6.4 × 10⁻¹¹ C/m`],
        correctAnswer: 1,
        explanation: r`2.5 nm is 2.5 × 10⁻⁹ m, so p = qd = 1.6 × 10⁻¹⁹ C × 2.5 × 10⁻⁹ m = 4.0 × 10⁻²⁸ C·m. The 10⁻¹⁹ value leaves the distance in nanometers, 8.0 × 10⁻²⁸ uses 2e as if both charges added, and the C/m value divides the charge by the distance.`,
      },
      {
        question: r`Molecule X is modelled as charges of ±0.20e held 1.0 × 10⁻¹⁰ m apart, and molecule Y as charges of ±0.40e held 1.5 × 10⁻¹⁰ m apart. How does Y's dipole moment compare with X's?`,
        options: [r`2.0 times X's`, r`1.5 times X's`, r`3.5 times X's`, r`3.0 times X's`],
        correctAnswer: 3,
        explanation: r`With p = qd, the ratio is (0.40 × 1.5) ÷ (0.20 × 1.0) = 0.60 ÷ 0.20 = 3.0, so Y's moment is 3.0 times X's. Twice compares only the charges, 1.5 times only the distances, and 3.5 times adds the two factors instead of multiplying them.`,
      },
    ],
  },
  [r`What are the rules for drawing electric field lines?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A field line curves around between two charges and passes through point P, with its arrow pointing along the curve. Which way does the electric force on a proton placed at P point?`,
        options: [r`Toward the center of the line's curve at P`, r`Straight at the charge where the line began`, r`Along the line's tangent at P, with the arrow`, r`At right angles to the line at P, outward`],
        correctAnswer: 2,
        explanation: r`The field at any point is tangent to the field line through it, and a proton is pushed along the field, so the force runs along the tangent in the arrow's direction. A curving line does not mean the force points to the curve's center, back at the charge the line started on, or across the line.`,
      },
      {
        question: r`A tutor lists four rules for sketching electric field lines, but one of them is wrong. Which rule must be dropped?`,
        options: [r`Lines may start on a − charge if a + charge is near`, r`Lines may end on a − charge or run off to infinity`, r`A +2Q charge has twice the lines of a +Q charge`, r`The field at a point is tangent to the line there`],
        correctAnswer: 0,
        explanation: r`Field lines always start on positive charges, whatever else is nearby, so a line can never start on a negative charge. The other rules are right: lines end on negative charges or run off to infinity, the number of lines is proportional to the charge, and the field is tangent to the line at each point.`,
      },
    ],
  },
  [r`Why can two electric field lines never cross?`]: {
    kind: 'concept',
    more: [
      {
        question: r`At point P, charge A's field points east and charge B's field points north, and the two have equal sizes. How should a correct field-line sketch show the field at P?`,
        options: [r`Two lines, one east and one north, crossing at P`, r`One line, running northeast along the net field`, r`No line, as two fields that meet cancel at P`, r`Two lines that touch at P but do not cross it`],
        correctAnswer: 1,
        explanation: r`Field lines show the NET field, and the two equal fields add to one field pointing northeast, so a single line runs through P in that direction. Drawing one line per charge would make lines cross, giving P two directions at once. Fields at right angles do not cancel, and lines that touch would still give P two directions.`,
      },
      {
        question: r`A student says field lines can cross wherever the fields of two charges overlap. Which reply corrects her?`,
        options: [r`They can cross, but only far from every charge`, r`They can cross, but only between opposite charges`, r`Overlapping fields cancel, so no line passes there`, r`The fields add to one net field, with one direction`],
        correctAnswer: 3,
        explanation: r`Where fields overlap they add as vectors to a single net field, which has only one direction at each point, so only one line can pass through it. Lines never cross anywhere, near charges or far from them, and overlapping fields cancel only where they happen to be equal and opposite.`,
      },
    ],
  },
  [r`What does the spacing of field lines tell you?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A field meter reads 500 N/C at point A and 100 N/C at point B in the same region. On an accurate field-line sketch of that region, how do the lines look?`,
        options: [r`Packed closer together at A than at B`, r`Packed closer together at B than at A`, r`Spaced evenly, but drawn longer at A`, r`Curving more sharply near A than B`],
        correctAnswer: 0,
        explanation: r`Line spacing shows field strength, so the stronger field at A must be drawn with the lines crowded closer together there. Crowding at B would show B as stronger, and neither the length of a drawn line nor how sharply it curves carries the field's strength.`,
      },
      {
        question: r`In the field-line sketch of a single point charge, how does the spacing of the lines change as you move outward from the charge, and what does that show?`,
        options: [r`They stay evenly spaced, so the field is constant`, r`They crowd together, so the field grows outward`, r`They spread apart, so the field weakens outward`, r`They spread apart, but the field stays the same`],
        correctAnswer: 2,
        explanation: r`The lines fan out from the charge, so they spread apart with distance, and wider spacing means a weaker field, matching the falling k|Q|/r². Evenly spaced lines would show a uniform field, crowding would show a growing one, and spreading lines cannot go with an unchanged field.`,
      },
    ],
  },
  [r`What field-line pattern shows a uniform field, and where is one found?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A field map shows nearly straight lines that all point upward, but they fan in, crowding closer together toward the top of the map. Is the field in this region uniform?`,
        options: [r`Yes; lines that all point one way always mean uniform`, r`No; the field is weaker toward the top of the map`, r`Yes; only curved lines can show a changing field`, r`No; the field is stronger toward the top of the map`],
        correctAnswer: 3,
        explanation: r`A uniform field needs lines that are straight, parallel AND evenly spaced. Here the lines crowd together toward the top, so the field is stronger there and not uniform. Pointing the same way is not enough, and closer lines mean a stronger field, not a weaker one.`,
      },
      {
        question: r`Two large, parallel plates carry equal and opposite charges. Which statement about the field lines in the gap between them, away from the edges, is wrong?`,
        options: [r`Lines run from the + plate to the − plate`, r`The field is stronger near the + plate`, r`Lines are evenly spaced away from the edges`, r`Lines are straight and parallel in the gap`],
        correctAnswer: 1,
        explanation: r`Between large charged plates the field is uniform: the lines are straight, parallel and evenly spaced and run from the + plate to the − plate. The field therefore has the same strength near the + plate, near the − plate and in the middle, so the claim of a stronger field near the + plate is the wrong one.`,
      },
    ],
  },
  [r`What do the field lines of two equal positive charges look like?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Far from a pair of equal positive charges, in every direction, how do the field lines of the pair look?`,
        options: [r`Outward, as if from one charge of +2Q`, r`Looping from one charge round to the other`, r`Absent, as the two fields cancel far away`, r`Inward, as if toward one charge of −2Q`],
        correctAnswer: 0,
        explanation: r`Every line leaves one of the two positive charges and bends away from the other, so none ends on the pair; far away they run straight out as if from a single +2Q charge. Lines cannot loop from one positive charge to another, the two fields add rather than cancel far away, and inward lines would need a negative charge.`,
      },
      {
        question: r`A sketch with no arrows shows two equal charges whose lines bend away from each other, leaving an empty spot at the midpoint. What can a student conclude about the charges?`,
        options: [r`They have opposite signs, one + and one −`, r`They are both positive, as lines bend away`, r`They have the same sign; arrows would show which`, r`They are both negative, as the midpoint is empty`],
        correctAnswer: 2,
        explanation: r`Lines bending away from each other around an empty null point at the midpoint is the pattern of two equal LIKE charges; two negatives give the same shape with every arrow reversed, so only arrows would settle the sign. Opposite charges would have lines joining them through the middle, and neither the bending nor the empty midpoint picks positive over negative.`,
      },
    ],
  },
  [r`In a sketch of $+2Q$ and $-Q$, how do the lines leaving $+2Q$ compare with the lines ending on $-Q$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`In a field-line sketch of a +2Q charge near a −Q charge, 12 lines end on the −Q. How many lines leave the +2Q?`,
        options: [r`6 lines`, r`12 lines`, r`24 lines`, r`36 lines`],
        correctAnswer: 2,
        explanation: r`The number of lines is proportional to the charge, and +2Q is twice the size of −Q, so 2 × 12 = 24 lines leave it: 12 end on the −Q and 12 run off to infinity. Six halves instead of doubling, 12 assumes the two counts match, and 36 adds 12 to 24.`,
      },
      {
        question: r`A textbook figure of a +2Q charge beside a −Q charge has 20 lines leaving the +2Q. How many of those lines run off to infinity instead of ending on the −Q?`,
        options: [r`10 lines`, r`20 lines`, r`0 lines`, r`30 lines`],
        correctAnswer: 0,
        explanation: r`The −Q has half the size of charge, so 10 of the 20 lines end on it and the other 10 run off to infinity. Zero assumes every line must end on the negative charge, 20 assumes none does, and 30 adds the two counts.`,
      },
      {
        question: r`A drawing of +2Q and −Q shows exactly 7 lines escaping from the +2Q to infinity. How many lines leave the +2Q altogether?`,
        options: [r`7 lines`, r`21 lines`, r`28 lines`, r`14 lines`],
        correctAnswer: 3,
        explanation: r`Half of the lines leaving +2Q end on −Q and the other half run off to infinity, so 7 escaping lines means 7 end on −Q and 7 + 7 = 14 leave +2Q. Seven counts only the escaping lines, 21 adds 7 to the total of 14 again, and 28 doubles twice.`,
      },
      {
        question: r`A computer program draws field lines at 4 lines per nanocoulomb. It plots a +2Q charge and a −Q charge with Q = 1.5 nC. How many lines end on the −Q?`,
        options: [r`12 lines`, r`6 lines`, r`3 lines`, r`18 lines`],
        correctAnswer: 1,
        explanation: r`The −Q charge is 1.5 nC in size, so it gets 4 × 1.5 = 6 lines; the +2Q, 3.0 nC, gets 12, half of which end on the −Q. Twelve is the +2Q's count, 3 halves once too often, and 18 counts lines for the 4.5 nC of both charges together.`,
      },
      {
        question: r`In any correct field-line sketch of a +2Q charge near a −Q charge, what fraction of the lines leaving the +2Q end on the −Q?`,
        options: [r`All of them`, r`One third`, r`One half`, r`Two thirds`],
        correctAnswer: 2,
        explanation: r`Line counts follow charge size, so the −Q receives half as many lines as leave the +2Q: one half of them end there and the rest run off to infinity. All of them would need a −2Q, and one third and two thirds come from dividing by the 3Q total of the two sizes.`,
      },
      {
        question: r`A student's sketch shows 10 lines leaving a +2Q charge, and every one of them ends on a nearby −Q charge. Keeping 10 lines on the +2Q, how many should end on the −Q?`,
        options: [r`5 lines`, r`10 lines`, r`20 lines`, r`15 lines`],
        correctAnswer: 0,
        explanation: r`Lines are proportional to charge, so the −Q should have half as many as the +2Q: 5 lines, with the other 5 from the +2Q running off to infinity. Ten repeats the student's error of matching the counts, 20 doubles instead of halving, and 15 adds the two.`,
      },
    ],
  },
  [r`What is an electric dipole, and what do its field lines look like?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A sketch shows two charges. Every line that leaves the left charge loops around and ends on the right charge, and no line runs to or from infinity. Which pair is drawn?`,
        options: [r`+q on the left, −2q on the right`, r`+2q on the left, −q on the right`, r`−q on the left, +q on the right`, r`+q on the left, −q on the right`],
        correctAnswer: 3,
        explanation: r`Only an equal and opposite pair, a dipole, has every line that leaves one charge end on the other, and lines leave positive charges, so +q is on the left. A −2q would also have lines coming in from infinity, a +2q would send extra lines off to infinity, and lines never leave a negative charge.`,
      },
      {
        question: r`A chemist wants an example of an electric dipole for a lecture. Which of these is best modelled as one?`,
        options: [r`A dissolved sodium ion (Na⁺)`, r`A hydrogen fluoride (HF) molecule`, r`A dissolved chloride ion (Cl⁻)`, r`An oxygen (O₂) molecule`],
        correctAnswer: 1,
        explanation: r`HF has a partial positive charge on H and an equal partial negative charge on F a short distance apart, which is exactly a dipole. A single Na⁺ or Cl⁻ ion carries one net charge, not an equal and opposite pair, and O₂ shares its electrons evenly, so it has no separated charges.`,
      },
    ],
  },
  [r`Which way does a dipole's field point between its charges, and on the line halfway between them?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A dipole lies on an east-west line. At the midpoint between its two charges the field points due west. Where is the +q charge?`,
        options: [r`East of the midpoint, with −q to the west`, r`West of the midpoint, with −q to the east`, r`North of the midpoint, with −q to the south`, r`South of the midpoint, with −q to the north`],
        correctAnswer: 0,
        explanation: r`Between a dipole's charges the field points from + to −, so a westward field means −q is to the west and +q to the east. Swapping them would reverse the field, and the charges cannot lie north and south because the dipole lies on an east-west line, with the midpoint field along that line.`,
      },
      {
        question: r`A dipole sits on the x-axis with −q at x = −a and +q at x = +a. A student works out the field at a point on the y-axis. Which reasoning is correct?`,
        options: [r`The x-parts cancel, leaving a field along +y`, r`The y-parts cancel, leaving a field along +x`, r`The y-parts cancel, leaving a field along −x`, r`The two fields cancel, leaving no field there`],
        correctAnswer: 2,
        explanation: r`Any point on the y-axis is equally far from both charges, so the fields are equal in size; the +q field points away from +q and the −q field toward −q, so their y-parts cancel and their x-parts add along −x, from the + side toward the − side. Keeping the y-parts or pointing along +x gets a direction wrong, and the fields cannot cancel fully because their x-parts point the same way.`,
      },
    ],
  },
  [r`What three things are true of a conductor in electrostatic equilibrium?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A hollow copper shell with nothing inside its cavity is given excess charge and reaches electrostatic equilibrium. Which statement about it is FALSE?`,
        options: [r`Excess charge sits on its outer surface`, r`The field outside meets the surface at 90°`, r`The field in the metal of its wall is zero`, r`Some excess charge sits on its inner wall`],
        correctAnswer: 3,
        explanation: r`In equilibrium all the excess charge sits on the OUTER surface, so none sits on the inner wall of an empty cavity, and that statement is false. The field inside the metal is zero and the field just outside is perpendicular to the surface, so the other statements are true.`,
      },
      {
        question: r`A neutral sheet of aluminum is placed across a uniform electric field. Once the charges in the metal stop moving, which description of the sheet is right?`,
        options: [r`No charges move; the field passes through unchanged`, r`Opposite charges gather on its faces; E inside is zero`, r`Opposite charges gather on its faces; E inside doubles`, r`Charge spreads evenly through it; E inside is zero`],
        correctAnswer: 1,
        explanation: r`Free electrons shift against the field until one face is negative and the other positive; their own field then cancels the outside field in the metal, so E inside is zero. Charges must move for the metal to reach equilibrium, the induced charges oppose the field rather than doubling it, and they sit on the surfaces, not through the bulk.`,
      },
    ],
  },
  [r`Why is the field just outside a conductor in equilibrium perpendicular to its surface?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Just after extra charge is sprayed onto one spot of an isolated metal plate, the field just outside has a part along the surface. What does that part do?`,
        options: [r`Pushes the charges into the metal's interior`, r`Nothing, as surface charges cannot move sideways`, r`Pushes surface charges along until it is gone`, r`Grows until the field lies along the surface`],
        correctAnswer: 2,
        explanation: r`A field part along the surface pushes the free surface charges sideways, and they spread out until that part is gone, leaving only a perpendicular field in equilibrium. Excess charge does not move into a conductor's interior, charges on a metal surface are free to move sideways, and the moving charges cancel the parallel part rather than growing it.`,
      },
      {
        question: r`The field just outside a charged plastic rod can point at a slant to its surface, but the field just outside a charged copper rod cannot. Why is the plastic rod different?`,
        options: [r`Its charges cannot move along its surface`, r`Its field inside is zero, as in a metal`, r`Its charges all sit on its outer surface`, r`Its surface is never in equilibrium`],
        correctAnswer: 0,
        explanation: r`The perpendicular rule comes from free charges that would move along the surface if any part of the field lay along it. Plastic is an insulator, so its charges are stuck in place and a slanted field moves nothing. A zero field inside and charge only on the outer surface are properties of conductors, and the plastic's charges are at rest, so it is in equilibrium.`,
      },
    ],
  },
  [r`What is the field outside a charged conducting sphere?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A charged metal ball on an insulating stand has a radius of 0.10 m and carries −3.0 nC. A field meter is held 0.20 m from the ball's surface. What does it read, and which way does the field point? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`300 N/C, away from the ball`, r`300 N/C, toward the ball`, r`2700 N/C, toward the ball`, r`675 N/C, toward the ball`],
        correctAnswer: 1,
        explanation: r`Distances run from the center, so r = 0.10 + 0.20 = 0.30 m and |E| = (9.0 × 10⁹)(3.0 × 10⁻⁹)/0.090 = 27/0.090 = 300 N/C, pointing toward the negative ball. Using the 0.20 m gap gives 675 N/C, using the radius gives 2700 N/C, and a negative ball's field points inward, not away.`,
      },
      {
        question: r`A meter held 0.10 m from the surface of a charged metal sphere of radius 0.20 m reads 1000 N/C, pointing away from the sphere. What is the sphere's charge? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`−10 nC`, r`+1.1 nC`, r`+4.4 nC`, r`+10 nC`],
        correctAnswer: 3,
        explanation: r`From |Q| = Er²/k with r measured from the center, r = 0.30 m: |Q| = 1000 × 0.090 ÷ 9.0 × 10⁹ = 1.0 × 10⁻⁸ C = 10 nC, positive because the field points away. The 1.1 nC value uses the 0.10 m gap, 4.4 nC uses the radius alone, and −10 nC gets the sign backward.`,
      },
      {
        question: r`A conducting sphere of radius 0.10 m carries +4.0 nC. How far from the sphere's SURFACE is the field 400 N/C? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`0.20 m`, r`0.30 m`, r`0.09 m`, r`0.40 m`],
        correctAnswer: 0,
        explanation: r`Solve r² = k|Q|/E = 36/400 = 0.090 m², so r = 0.30 m from the CENTER, which is 0.30 − 0.10 = 0.20 m from the surface. The 0.30 m value is the distance from the center, 0.09 m forgets the square root, and 0.40 m adds the radius instead of subtracting it.`,
      },
      {
        question: r`A charged metal sphere has a radius of 0.20 m. Field meters are placed 0.10 m and 0.40 m from its surface. How many times larger is the reading at the nearer meter?`,
        options: [r`16 times`, r`2 times`, r`4 times`, r`8 times`],
        correctAnswer: 2,
        explanation: r`From the center the meters are 0.30 m and 0.60 m away, so one is twice as far as the other, and the field falls as 1/r², making the nearer reading 2² = 4 times as large. Sixteen squares the 4-to-1 ratio of the distances from the surface, 2 times forgets to square, and 8 times cubes the ratio.`,
      },
      {
        question: r`A small charged metal ball of radius 2.0 cm carries +0.40 nC. What is the size of the field 4.0 cm from its surface? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`2.3 × 10³ N/C`, r`9.0 × 10³ N/C`, r`1.0 × 10⁻¹ N/C`, r`1.0 × 10³ N/C`],
        correctAnswer: 3,
        explanation: r`Measure from the center and convert: r = 2.0 + 4.0 = 6.0 cm = 0.060 m, so |E| = (9.0 × 10⁹)(0.40 × 10⁻⁹) ÷ 0.0036 = 3.6 ÷ 0.0036 = 1.0 × 10³ N/C. Using the 4.0 cm gap gives about 2.3 × 10³, using the 2.0 cm radius gives 9.0 × 10³, and leaving 6.0 cm unconverted gives 1.0 × 10⁻¹ N/C.`,
      },
      {
        question: r`A solid steel ball and a thin hollow steel shell, both 0.10 m in radius, each carry −5.0 nC. What is the field 0.50 m from the center of each? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`180 N/C toward the ball, 0 for the shell`, r`180 N/C toward each, the same for both`, r`4500 N/C toward each, the same for both`, r`180 N/C away from each, the same for both`],
        correctAnswer: 1,
        explanation: r`Outside either conductor the field is as if all the charge sat at the center: (9.0 × 10⁹)(5.0 × 10⁻⁹) ÷ 0.25 = 180 N/C, inward toward the negative charge, whether the sphere is solid or hollow. Zero belongs only to the shell's hollow interior, 4500 N/C uses the radius instead of 0.50 m, and a negative sphere's field points inward.`,
      },
    ],
  },
  [r`Why does a car protect the people inside from lightning?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Which of these places would NOT shield a person inside it from a strong electric field outside?`,
        options: [r`Sitting in a closed metal car`, r`Standing in a closed steel shed`, r`Standing in a metal mesh cage`, r`Sitting in a closed plastic cabin`],
        correctAnswer: 3,
        explanation: r`Shielding needs a conductor around the space: charges on the metal's outer surface end the outside field's lines, leaving no field within. A car body, a steel shed and a metal mesh cage are all conducting shells, but plastic is an insulator whose charges cannot move to cancel the field.`,
      },
      {
        question: r`A friend says a car keeps its passengers safe from lightning because of its rubber tires. What is the real reason?`,
        options: [r`Its rubber tires stop charge reaching the car`, r`Charges on its metal shell leave no field inside`, r`Its glass windows absorb the field from outside`, r`The air in the cabin cancels the outside field`],
        correctAnswer: 1,
        explanation: r`The car body is a hollow metal shell: charges on its outer surface end the outside field's lines, so the space inside has no field. Tires a few centimeters thick cannot stop lightning that has crossed kilometers of air, glass does not absorb a static field, and the cabin air plays no part in the shielding.`,
      },
    ],
  },
  [r`What force and torque does a UNIFORM field put on a dipole?`]: {
    kind: 'calc',
    more: [
      {
        question: r`In a solvent, a polar solute's dipole moment of 4.0 × 10⁻³⁰ C·m makes an angle of 150° with an applied uniform field of 5.0 × 10⁴ N/C (sin 150° = 0.50, cos 150° = −0.87). How big is the turning torque?`,
        options: [r`1.0 × 10⁻²⁵ N·m`, r`2.0 × 10⁻²⁵ N·m`, r`1.7 × 10⁻²⁵ N·m`, r`8.0 × 10⁻³⁵ N·m`],
        correctAnswer: 0,
        explanation: r`τ = pE sin θ = 4.0 × 10⁻³⁰ × 5.0 × 10⁴ × 0.50 = 1.0 × 10⁻²⁵ N·m; an angle past 90° still gives a torque, since sin 150° is positive. 2.0 × 10⁻²⁵ leaves out sin θ, 1.7 × 10⁻²⁵ uses the cosine, and the 10⁻³⁵ value divides p by E.`,
      },
      {
        question: r`A polar molecule with dipole moment 1.5 × 10⁻²⁹ C·m feels its largest possible torque, 3.0 × 10⁻²⁴ N·m, when held at right angles to a uniform field. How strong is the field?`,
        options: [r`4.5 × 10⁻⁵³ N/C`, r`5.0 × 10⁻⁶ N/C`, r`2.0 × 10⁵ N/C`, r`2.0 × 10⁶ N/C`],
        correctAnswer: 2,
        explanation: r`The torque is largest at 90°, where sin θ = 1, so E = τ/p = 3.0 × 10⁻²⁴ ÷ 1.5 × 10⁻²⁹ = 2.0 × 10⁵ N/C. The 10⁻⁵³ value multiplies instead of dividing, 5.0 × 10⁻⁶ divides p by τ, and 2.0 × 10⁶ slips a power of ten.`,
      },
      {
        question: r`An applied field of 2.0 × 10⁴ N/C twists a polar solute with a torque of 4.0 × 10⁻²⁵ N·m while its dipole points 30° off the field direction (sin 30° = 0.50). How large is the solute's dipole moment?`,
        options: [r`2.0 × 10⁻²⁹ C·m`, r`1.0 × 10⁻²⁹ C·m`, r`8.0 × 10⁻²¹ C·m`, r`4.0 × 10⁻²⁹ C·m`],
        correctAnswer: 3,
        explanation: r`Rearranging τ = pE sin θ gives p = τ/(E sin θ) = 4.0 × 10⁻²⁵ ÷ (2.0 × 10⁴ × 0.50) = 4.0 × 10⁻²⁹ C·m. Dropping sin θ gives 2.0 × 10⁻²⁹, multiplying by it instead of dividing gives 1.0 × 10⁻²⁹, and 8.0 × 10⁻²¹ multiplies τ by E.`,
      },
      {
        question: r`A dipole in a uniform field is turned from 30° to 90° to the field, with p and E unchanged (sin 30° = 0.50, sin 90° = 1). By what factor does the torque on it change?`,
        options: [r`It triples`, r`It doubles`, r`It halves`, r`It stays the same`],
        correctAnswer: 1,
        explanation: r`The torque goes from pE × 0.50 to pE × 1, so it doubles. Tripling follows the angle itself (90° is 3 × 30°) instead of its sine, halving inverts the ratio, and the torque must change because it depends on the angle through sin θ.`,
      },
      {
        question: r`A bond is modelled as charges of +2.0 × 10⁻²⁰ C and −2.0 × 10⁻²⁰ C held 1.0 × 10⁻¹⁰ m apart. It lies at 90° to a uniform field of 5.0 × 10⁵ N/C. What torque acts on it?`,
        options: [r`1.0 × 10⁻²⁴ N·m`, r`1.0 × 10⁻¹⁴ N·m`, r`2.0 × 10⁻²⁴ N·m`, r`5.0 × 10⁻²⁵ N·m`],
        correctAnswer: 0,
        explanation: r`First p = qd = 2.0 × 10⁻³⁰ C·m, then τ = pE sin 90° = 2.0 × 10⁻³⁰ × 5.0 × 10⁵ = 1.0 × 10⁻²⁴ N·m. 1.0 × 10⁻¹⁴ is qE, the force on one end with no lever arm; 2.0 × 10⁻²⁴ counts each end's force at the full separation; and 5.0 × 10⁻²⁵ counts only one end's force at half the separation.`,
      },
      {
        question: r`A dipole made of +5.0 × 10⁻²⁰ C and −5.0 × 10⁻²⁰ C charges sits at 30° to a uniform field of 4.0 × 10⁵ N/C (sin 30° = 0.50). What force acts on its positive end, and what is the net force on the dipole?`,
        options: [r`2.0 × 10⁻¹⁴ N on that end; net 4.0 × 10⁻¹⁴ N`, r`1.0 × 10⁻¹⁴ N on that end; net force zero`, r`2.0 × 10⁻¹⁴ N on that end; net force zero`, r`2.0 × 10⁻¹⁴ N on that end; net 2.0 × 10⁻¹⁴ N`],
        correctAnswer: 2,
        explanation: r`Each end feels |F| = qE = 5.0 × 10⁻²⁰ × 4.0 × 10⁵ = 2.0 × 10⁻¹⁴ N whatever the angle, the + end along E and the − end against it, so in a uniform field the two cancel and the net force is zero. Adding the two ends ignores their opposite directions, the 1.0 × 10⁻¹⁴ value wrongly applies sin θ to a force, and a net force equal to one end's force forgets the other end.`,
      },
    ],
  },
  [r`How do line counts on a field-line diagram give the signs and the ratio of two charges?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Ion B, of charge −1.5 nC, has 6 field lines ending on it, all of which come from ion A. Ion A has 18 lines leaving it in all, the other 12 running off to infinity. What is ion A's charge?`,
        options: [r`−4.5 nC`, r`+0.50 nC`, r`+1.5 nC`, r`+4.5 nC`],
        correctAnswer: 3,
        explanation: r`Charge sizes follow line counts, so |A|/|B| = 18/6 = 3 and |A| = 3 × 1.5 nC = 4.5 nC; lines leave A, so it is positive. Counting only the 6 shared lines gives 1.5 nC, inverting the ratio gives 0.50 nC, and lines leaving a charge mean it is positive, not negative.`,
      },
      {
        question: r`On a field-line diagram, 10 lines end on charge M and 5 lines leave charge N. What are the signs of the two charges, and how do their sizes compare?`,
        options: [r`M is +, N is −; |M| is twice |N|`, r`M is −, N is +; |M| is twice |N|`, r`M is −, N is +; |M| is half |N|`, r`M is −, N is +; |M| is 4 times |N|`],
        correctAnswer: 1,
        explanation: r`Lines ending on a charge make it negative and lines leaving make it positive, so M is − and N is +; the ratio of the sizes is the ratio of the line counts, 10/5 = 2. Swapping the signs reverses the rule, half inverts the ratio, and 4 times squares it.`,
      },
      {
        question: r`Charge A, +3.0 nC, has 9 lines leaving it. Six of them end on charge B and the other 3 end on charge C, and no other lines touch B or C. What are B and C?`,
        options: [r`B −2.0 nC, C −1.0 nC`, r`B +2.0 nC, C +1.0 nC`, r`B −6.0 nC, C −3.0 nC`, r`B −1.0 nC, C −2.0 nC`],
        correctAnswer: 0,
        explanation: r`Nine lines stand for 3.0 nC, so each line is one third of a nanocoulomb: B, with 6 lines ending on it, is −2.0 nC and C, with 3, is −1.0 nC. Both are negative because lines end on them; the −6.0 and −3.0 values treat each line as 1 nC, and the swapped pair mixes up the counts.`,
      },
      {
        question: r`A field-line plot is drawn at one line for every 0.50 μC of charge. A charge has 14 lines ending on it and none leaving. What is the charge, in coulombs?`,
        options: [r`+7.0 × 10⁻⁶ C`, r`−7.0 × 10⁻³ C`, r`−7.0 × 10⁻⁶ C`, r`−2.8 × 10⁻⁵ C`],
        correctAnswer: 2,
        explanation: r`14 lines × 0.50 μC per line = 7.0 μC = 7.0 × 10⁻⁶ C, and lines ending on it make it negative. The 10⁻³ value reads micro as milli, 2.8 × 10⁻⁵ divides 14 by 0.50 instead of multiplying, and a positive sign would need lines leaving the charge.`,
      },
      {
        question: r`A sketch is drawn at a fixed number of lines per nanocoulomb. The +6.0 nC charge T has 12 lines, all pointing outward, and charge S has 8 lines, all pointing inward. What is S?`,
        options: [r`+4.0 nC`, r`−9.0 nC`, r`−6.0 nC`, r`−4.0 nC`],
        correctAnswer: 3,
        explanation: r`The sketch uses 12 lines for 6.0 nC, which is 2 lines per nC, so S's 8 lines stand for 4.0 nC, and lines pointing into S make it −4.0 nC. The −9.0 value inverts the ratio, −6.0 assumes the two charges must be equal, and +4.0 gets the sign backward.`,
      },
      {
        question: r`On a diagram, 3 lines leave charge B and all end on charge A, and 6 more lines come in from infinity and also end on A. What are A's sign and size compared with B?`,
        options: [r`A is − and the same size as B`, r`A is − and three times the size of B`, r`A is + and three times the size of B`, r`A is − and twice the size of B`],
        correctAnswer: 1,
        explanation: r`All 9 lines that end on A count toward A, including the 6 from infinity, so A is negative and 9/3 = 3 times the size of B. Counting only the 3 shared lines gives the same size, counting only the 6 from infinity gives twice, and lines ending on A make it negative, not positive.`,
      },
    ],
  },
  [r`How do you compare the field at two points on a field-line diagram?`]: {
    kind: 'calc',
    more: [
      {
        question: r`On a field map of the region near a charged electrode, 12 lines cross a 1 cm² patch at A and 4 lines cross a 1 cm² patch at B. A probe reads 900 N/C at A. What should it read at B?`,
        options: [r`100 N/C`, r`2700 N/C`, r`300 N/C`, r`900 N/C`],
        correctAnswer: 2,
        explanation: r`Field strength is in proportion to line density, so B, with 4/12 = one third of A's density, has one third of A's field: 900 ÷ 3 = 300 N/C. 100 N/C squares the density ratio, 2700 N/C multiplies instead of dividing, and 900 N/C ignores the change in density.`,
      },
      {
        question: r`In a field-line diagram drawn to scale, 9 lines cross a small square where the field is 1800 N/C. How many lines should cross a square of the same size where the field is 600 N/C?`,
        options: [r`3 lines`, r`27 lines`, r`1 line`, r`9 lines`],
        correctAnswer: 0,
        explanation: r`Line density is in proportion to the field, and 600 N/C is one third of 1800 N/C, so the square should carry 9 ÷ 3 = 3 lines. One line squares the ratio, 27 multiplies by 3 instead of dividing, and 9 ignores the weaker field.`,
      },
      {
        question: r`On a field-line diagram, 8 lines cross a 1.0 cm² square at point A, and 8 lines cross a 4.0 cm² square at point B. The field at A is 800 N/C. What is the field at B?`,
        options: [r`800 N/C`, r`50 N/C`, r`3200 N/C`, r`200 N/C`],
        correctAnswer: 3,
        explanation: r`The field follows line DENSITY, lines per unit area: 8 per cm² at A and 8/4.0 = 2 per cm² at B, a quarter as much, so the field at B is 800 ÷ 4 = 200 N/C. 800 N/C compares raw counts without the areas, 50 N/C squares the ratio, and 3200 N/C inverts it.`,
      },
      {
        question: r`A proton at point X, where a field map shows 6 lines per cm², feels a force of 4.8 × 10⁻¹⁵ N. At point Y the same map shows 2 lines per cm². What is the field at Y? (e = 1.6 × 10⁻¹⁹ C)`,
        options: [r`3.0 × 10⁴ N/C`, r`1.0 × 10⁴ N/C`, r`3.3 × 10³ N/C`, r`9.0 × 10⁴ N/C`],
        correctAnswer: 1,
        explanation: r`At X the field is F/e = 4.8 × 10⁻¹⁵ ÷ 1.6 × 10⁻¹⁹ = 3.0 × 10⁴ N/C, and Y has one third of the line density, so its field is 1.0 × 10⁴ N/C. 3.0 × 10⁴ is the field at X, 3.3 × 10³ squares the density ratio, and 9.0 × 10⁴ multiplies by 3 instead of dividing.`,
      },
      {
        question: r`An ion moves from point M, where a field-line sketch shows 3 lines per cm², to point N, where it shows 12 lines per cm². How does the electric force on the ion at N compare with that at M?`,
        options: [r`4 times as large`, r`16 times as large`, r`one quarter as large`, r`9 times as large`],
        correctAnswer: 0,
        explanation: r`The force is qE and the field follows line density, which is 12/3 = 4 times as great at N, so the force is 4 times as large. Sixteen times squares the ratio, one quarter inverts it, and 9 times takes the difference in counts, 12 − 3, as a factor.`,
      },
      {
        question: r`Equal-sized squares at points P, Q and R on a field-line diagram are crossed by 6, 9 and 3 lines. The field at R is 400 N/C. What is the field at Q?`,
        options: [r`3600 N/C`, r`800 N/C`, r`1200 N/C`, r`133 N/C`],
        correctAnswer: 2,
        explanation: r`Q has 9/3 = 3 times R's line density, so its field is 3 × 400 = 1200 N/C. 3600 N/C squares the ratio, 800 N/C is the field at P, which has twice R's density, and 133 N/C inverts the ratio.`,
      },
    ],
  },
  [r`How do you find the force on an electron at a point on a field-line diagram?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Where a field-line diagram shows a field of 5.0 × 10³ N/C pointing east, what force acts on an electron? (e = 1.6 × 10⁻¹⁹ C)`,
        options: [r`8.0 × 10⁻¹⁶ N, east`, r`3.1 × 10²² N, west`, r`8.0 × 10⁻¹⁵ N, west`, r`8.0 × 10⁻¹⁶ N, west`],
        correctAnswer: 3,
        explanation: r`|F| = eE = 1.6 × 10⁻¹⁹ C × 5.0 × 10³ N/C = 8.0 × 10⁻¹⁶ N, and the electron is pushed against the field, so west. The eastward answer treats the electron as positive, 3.1 × 10²² divides E by e, and 8.0 × 10⁻¹⁵ slips a power of ten.`,
      },
      {
        question: r`An electron at point P on a field-line diagram feels a force of 3.2 × 10⁻¹⁶ N pointing left. What are the size and direction of the field at P? (e = 1.6 × 10⁻¹⁹ C)`,
        options: [r`2.0 × 10³ N/C, left`, r`2.0 × 10³ N/C, right`, r`5.1 × 10⁻³⁵ N/C, right`, r`2.0 × 10² N/C, right`],
        correctAnswer: 1,
        explanation: r`E = F/e = 3.2 × 10⁻¹⁶ ÷ 1.6 × 10⁻¹⁹ = 2.0 × 10³ N/C, and since the force on an electron points against the field, the field points right. A leftward field copies the force's direction, 5.1 × 10⁻³⁵ multiplies F by e, and 2.0 × 10² slips a power of ten.`,
      },
      {
        question: r`Between the plates of a lab device the field lines point straight down, and the field is 40 kN/C. What force acts on an electron there? (e = 1.6 × 10⁻¹⁹ C)`,
        options: [r`6.4 × 10⁻¹⁵ N, upward`, r`6.4 × 10⁻¹⁸ N, upward`, r`6.4 × 10⁻¹⁵ N, downward`, r`6.4 × 10⁻¹² N, upward`],
        correctAnswer: 0,
        explanation: r`40 kN/C is 4.0 × 10⁴ N/C, so |F| = eE = 1.6 × 10⁻¹⁹ × 4.0 × 10⁴ = 6.4 × 10⁻¹⁵ N, upward because the electron is pushed against the downward field. 6.4 × 10⁻¹⁸ forgets the kilo, 6.4 × 10⁻¹² reads kilo as mega, and the downward answer treats the electron as positive.`,
      },
      {
        question: r`On a field-line diagram, the field is 3.0 × 10⁴ N/C pointing north at point P and 1.0 × 10⁴ N/C pointing north at point Q. Compared with the force on an electron at P, the force on an electron at Q is:`,
        options: [r`One third as large, pointing north`, r`One ninth as large, pointing south`, r`One third as large, pointing south`, r`Three times as large, pointing south`],
        correctAnswer: 2,
        explanation: r`Since |F| = eE, the force follows the field: one third of the field at Q gives one third of the force, and on an electron it points against the northward field, to the south. One ninth squares the ratio, three times inverts it, and a northward force treats the electron as positive.`,
      },
      {
        question: r`On a fair-weather day the electric field near the ground is about 150 N/C, pointing straight down. What force does it put on a free electron in the air? (e = 1.6 × 10⁻¹⁹ C)`,
        options: [r`2.4 × 10⁻¹⁷ N, downward`, r`9.4 × 10²⁰ N, upward`, r`2.4 × 10⁻¹⁵ N, upward`, r`2.4 × 10⁻¹⁷ N, upward`],
        correctAnswer: 3,
        explanation: r`|F| = eE = 1.6 × 10⁻¹⁹ × 150 = 2.4 × 10⁻¹⁷ N, and the electron is pushed against the downward field, so upward. The downward answer treats the electron as positive, 9.4 × 10²⁰ divides E by e, and 2.4 × 10⁻¹⁵ slips two powers of ten.`,
      },
      {
        question: r`At point P the field line runs up and to the right, at 30° above the +x axis, and the field is 2.0 × 10⁵ N/C. What force acts on an electron at P? (e = 1.6 × 10⁻¹⁹ C)`,
        options: [r`3.2 × 10⁻¹⁴ N, 30° below the −x axis`, r`3.2 × 10⁻¹⁴ N, 30° above the +x axis`, r`3.2 × 10⁻¹⁴ N, 30° above the −x axis`, r`1.3 × 10²⁴ N, 30° below the −x axis`],
        correctAnswer: 0,
        explanation: r`|F| = eE = 1.6 × 10⁻¹⁹ × 2.0 × 10⁵ = 3.2 × 10⁻¹⁴ N, pointing exactly opposite the field: down and to the left, 30° below the −x axis. Pointing along the line treats the electron as positive, 30° above the −x axis flips only the horizontal part, and 1.3 × 10²⁴ divides E by e.`,
      },
    ],
  },
  [r`What is the field everywhere inside a charged conducting sphere, solid or hollow?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A student finds the field 0.05 m from the center of a solid copper ball of radius 0.20 m, carrying +4.0 nC, as kQ/r² = 1.4 × 10⁴ N/C. What is wrong with her answer?`,
        options: [r`She should use the radius, 0.20 m, not 0.05 m`, r`Inside the metal E is zero, not kQ/r²`, r`She should use the 0.15 m from the surface`, r`Nothing; kQ/r² holds at any distance`],
        correctAnswer: 1,
        explanation: r`The point is inside the metal, and the field everywhere inside a charged conductor is zero, so kQ/r² does not apply there at all. Using the radius gives the field just outside the surface, not inside; the distance from the surface is never used in kQ/r²; and the formula holds only outside the sphere.`,
      },
      {
        question: r`A probe is moved in a straight line from the center of a charged hollow metal sphere, out through its wall and far beyond. How does the field it reads change?`,
        options: [r`Rises from the center, peaks at the surface, then falls`, r`Largest at the center, then falls as 1/r² everywhere`, r`Zero up to the surface, then jumps up and falls as 1/r²`, r`Zero inside, and zero everywhere outside it as well`],
        correctAnswer: 2,
        explanation: r`The field is zero everywhere inside, in the hollow and in the metal, then jumps to k|Q|/R² just outside and falls off as 1/r² from the center. A steady rise from the center describes a sphere with charge spread through its volume, the 1/r² law fails inside a conductor, and the field outside a charged sphere is not zero.`,
      },
    ],
  },
  [r`How do you find the field just outside the surface of a charged conducting sphere?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A field meter held against the outside of a metal sphere of radius 0.30 m reads 900 N/C, with the field pointing into the sphere. What is the sphere's charge? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`+9.0 nC`, r`−30 nC`, r`−36 nC`, r`−9.0 nC`],
        correctAnswer: 3,
        explanation: r`Rearranging E = k|Q|/R² gives |Q| = ER²/k = 900 × 0.090 ÷ 9.0 × 10⁹ = 9.0 × 10⁻⁹ C, and a field pointing into the sphere means it is negative: −9.0 nC. +9.0 nC gets the sign backward, −30 nC forgets to square the radius, and −36 nC uses the 0.60 m diameter.`,
      },
      {
        question: r`The field just outside a Van de Graaff dome of radius 0.15 m is 2.0 × 10⁵ N/C, pointing outward. What charge does the dome carry? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`+0.50 μC`, r`−0.50 μC`, r`+3.3 μC`, r`+50 μC`],
        correctAnswer: 0,
        explanation: r`Rearranging gives |Q| = ER²/k = 2.0 × 10⁵ × 0.0225 ÷ 9.0 × 10⁹ = 5.0 × 10⁻⁷ C = 0.50 μC, positive because the field points outward. 3.3 μC forgets to square the radius, 50 μC slips two powers of ten, and the negative sign would need an inward field.`,
      },
      {
        question: r`A metal sphere carrying +2.0 nC has a field of 450 N/C just outside its surface. What is its radius? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`0.040 m`, r`5.0 m`, r`0.20 m`, r`0.40 m`],
        correctAnswer: 2,
        explanation: r`From E = k|Q|/R², R² = k|Q|/E = 18 ÷ 450 = 0.040 m², so R = 0.20 m. 0.040 m forgets the square root, 5.0 m inverts the ratio before taking it, and 0.40 m is the diameter, not the radius.`,
      },
      {
        question: r`A metal-coated balloon holds a fixed charge. It is inflated until its radius is 3 times as large. How does the field just outside its surface change?`,
        options: [r`One third as strong`, r`One ninth as strong`, r`Three times as strong`, r`Nine times as strong`],
        correctAnswer: 1,
        explanation: r`Just outside, E = k|Q|/R², so with the same charge and three times the radius the field falls to 1/3² = one ninth. One third forgets to square the radius, and the larger answers put the radius on top of the fraction instead of below it.`,
      },
      {
        question: r`A small metal sphere on a lab stand, 3.0 cm in radius, carries +2.0 nC. What is the field just outside its surface? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`2.0 N/C, outward`, r`6.0 × 10² N/C, outward`, r`2.0 × 10⁴ N/C, inward`, r`2.0 × 10⁴ N/C, outward`],
        correctAnswer: 3,
        explanation: r`Convert first: R = 0.030 m, so |E| = (9.0 × 10⁹)(2.0 × 10⁻⁹) ÷ 0.00090 = 18 ÷ 0.00090 = 2.0 × 10⁴ N/C, pointing outward from the positive sphere. 2.0 N/C leaves the radius in centimeters, 6.0 × 10² forgets to square it, and inward would need a negative sphere.`,
      },
      {
        question: r`Metal ball A has radius 0.10 m and carries +1.0 nC; metal ball B has radius 0.05 m and carries +0.50 nC. Which has the stronger field just outside its surface, and by how much? (k = 9.0 × 10⁹ N·m²/C²)`,
        options: [r`B's, twice as strong as A's`, r`A's, twice as strong as B's`, r`B's, four times as strong as A's`, r`Equal, as Q/R is the same for both`],
        correctAnswer: 0,
        explanation: r`$E_A$ = 9.0 ÷ 0.010 = 900 N/C and $E_B$ = 4.5 ÷ 0.0025 = 1800 N/C, so B's surface field is twice A's: halving the charge halves E, but halving the radius makes it 4 times larger. Equal Q/R makes the potentials equal, not the fields; four times forgets B's smaller charge; and A's field is the weaker one.`,
      },
    ],
  },
  [r`You know the field at a charged sphere's surface. What is it at $n$ times the radius?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The field just outside a charged metal sphere is 3600 N/C. What is the field at a point 4 radii from the sphere's center?`,
        options: [r`900 N/C`, r`225 N/C`, r`144 N/C`, r`1.4 × 10⁴ N/C`],
        correctAnswer: 1,
        explanation: r`At n = 4 radii from the center the field is 1/n² = 1/16 of the surface value: 3600 ÷ 16 = 225 N/C. 900 N/C divides by 4 without squaring, 144 N/C counts 4 radii from the surface (5 from the center), and the 10⁴ value multiplies instead of dividing.`,
      },
      {
        question: r`A charged conducting sphere of radius 0.10 m has a field of 8000 N/C at its surface. How far beyond its SURFACE does the field fall to 500 N/C?`,
        options: [r`0.40 m`, r`1.5 m`, r`0.30 m`, r`0.50 m`],
        correctAnswer: 2,
        explanation: r`500 is 1/16 of 8000, so n² = 16 and n = 4: the point is 4 × 0.10 = 0.40 m from the center, which is 0.30 m beyond the surface. 0.40 m is the distance from the center, 1.5 m forgets the square root (16 radii from the center), and 0.50 m adds the radius instead of subtracting it.`,
      },
      {
        question: r`A probe 0.10 m from the surface of a charged copper ball of radius 0.10 m reads 450 N/C. What would the probe read just outside the surface?`,
        options: [r`1800 N/C`, r`900 N/C`, r`113 N/C`, r`4050 N/C`],
        correctAnswer: 0,
        explanation: r`The probe is 0.20 m from the center, 2 radii, so its reading is 1/2² = 1/4 of the surface value, which is therefore 4 × 450 = 1800 N/C. 900 N/C multiplies by 2 without squaring, 113 N/C divides instead of multiplying, and 4050 N/C treats the probe as 3 radii out.`,
      },
      {
        question: r`Two probes sit outside a charged metal sphere, one 1 radius and the other 3 radii beyond its surface. How many times stronger is the field at the nearer probe?`,
        options: [r`9 times`, r`2 times`, r`16 times`, r`4 times`],
        correctAnswer: 3,
        explanation: r`From the center the probes are 2 and 4 radii away, so the nearer one is half as far and the field there is 2² = 4 times as strong. Nine times uses the 1-to-3 ratio of the distances from the surface, 2 times forgets to square, and 16 times squares twice.`,
      },
      {
        question: r`A tiny charged metal bead of radius 4.0 mm has a surface field of 1.6 × 10⁶ N/C. What is the field 1.2 cm from its surface?`,
        options: [r`1.8 × 10⁵ N/C`, r`1.0 × 10⁵ N/C`, r`4.0 × 10⁵ N/C`, r`5.3 × 10⁵ N/C`],
        correctAnswer: 1,
        explanation: r`In one unit, 1.2 cm is 12 mm, so the point is 4.0 + 12 = 16 mm from the center, which is 4 radii, and the field is 1.6 × 10⁶ ÷ 4² = 1.0 × 10⁵ N/C. 1.8 × 10⁵ counts 3 radii from the surface, 4.0 × 10⁵ divides by 4 without squaring, and 5.3 × 10⁵ makes both mistakes.`,
      },
      {
        question: r`A field meter 2 radii from the center of a charged metal sphere reads 3600 N/C. It is moved out to 6 radii from the center. What does it read now?`,
        options: [r`1200 N/C`, r`100 N/C`, r`400 N/C`, r`900 N/C`],
        correctAnswer: 2,
        explanation: r`Going from 2 to 6 radii triples the distance from the center, so the field falls by 3² = 9: 3600 ÷ 9 = 400 N/C. 1200 N/C divides by 3 without squaring, 100 N/C divides by 6² as if the first reading were at the surface, and 900 N/C divides by 2² instead of using the ratio of the two distances.`,
      },
    ],
  },
}
