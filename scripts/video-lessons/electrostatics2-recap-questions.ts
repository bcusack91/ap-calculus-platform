/**
 * Electrostatics Part 2: the extra conceptual questions for each CONCEPT video
 * (videos 1, 3, 5, 7). Entry [0] sits on a regular section of the video (named
 * in its comment); entries [1]–[3] are the video's "Remember" questions, about
 * the ideas on its review flashcards. Together with the shot list's three
 * checkpoints they give every concept video at least three questions spread
 * over its sections and three on its "Remember" section;
 * electrostatics2-lesson.ts says which goes where. Each one uses a new
 * situation, so none repeats a shot-list checkpoint, a worked example, an
 * exit-quiz item or a card check. See circuits1-recap-questions.ts for the rules.
 */
import type { CheckpointQuestion } from '../../src/lib/video-lesson-core'

export const RECAP: Record<number, CheckpointQuestion[]> = {
  // 1 · The Electric Field
  1: [
    {
      // on 02-field-idea
      question: 'A charged sphere sits alone on an insulating stand in an empty room. A student says there is no electric field near it, because no other charge is around to feel a force. Is the student right?',
      options: [
        'No; the sphere’s field fills the space whether or not a charge is there',
        'Yes; a field appears only once a second charge is placed nearby',
        'Yes; the field exists only at points where a force is measured',
        'No; but the field vanishes as soon as a test charge is removed',
      ],
      correctAnswer: 0,
      explanation: 'A charge sets up a field in the space around it on its own; a second charge only reveals the field by feeling a force there. So the field is there with nothing placed in it, and taking a test charge away does not remove it. The other answers tie the field’s existence to a charge being present to feel it.',
    },
    {
      // Remember
      question: 'Near Earth’s surface a 2 kg rock feels twice the gravitational force of a 1 kg rock, although both sit in the same 9.8 N/kg field. Which electric statement matches this?',
      options: [
        'A 2 nC charge creates twice the field at the spot where it sits',
        'A 2 nC charge feels the same force as a 1 nC charge in one field',
        'A 2 nC charge feels twice the force of a 1 nC charge in one field',
        'A 2 nC charge halves the field at the spot where it is placed',
      ],
      correctAnswer: 2,
      explanation: 'The electric field is a force per coulomb, just as g is a force per kilogram, so in the same field F = qE doubles when the charge doubles. The field itself belongs to the source charges and the location, so the placed charge neither doubles nor halves it, and the force is not the same for both charges.',
    },
    {
      // Remember
      question: 'At point P the electric field points straight up. A proton and then an electron are placed at P. Which describes the forces on them?',
      options: [
        'Both pushed up, with the electron pushed harder',
        'Proton pushed up, electron pushed down, equal sizes',
        'Proton pushed up, electron pushed down, electron harder',
        'Both pushed down, since the field points away from them',
      ],
      correctAnswer: 1,
      explanation: 'F = qE: the positive proton is pushed along the field, up, and the negative electron against it, down. Their charges have the same size, so the forces are equal in size. The electron’s smaller mass gives it a larger ACCELERATION, not a larger force, and neither particle is pushed with the field’s direction reversed.',
    },
    {
      // Remember
      question: 'Point X is 2 m from a small charge −Q and point Y is 4 m from it, on the same side. How do the fields at X and Y compare?',
      options: [
        'At Y it is half as strong, and both point toward the charge',
        'At Y it is a quarter as strong, and both point away from it',
        'At Y it is twice as strong, as Y is farther from the charge',
        'At Y it is a quarter as strong, and both point toward the charge',
      ],
      correctAnswer: 3,
      explanation: 'Y is twice as far, and the field of a point charge goes as 1/r², so it is (1/2)² = a quarter as strong. The source is negative, so at both points the field points toward it. Half as strong scales with 1/r, pointing away draws a negative charge’s field outward, and a field never grows with distance.',
    },
  ],
  // 3 · Field Superposition & Null Points
  3: [
    {
      // on 05-locate
      question: 'Two positive charges of different sizes are fixed a distance d apart, and the field is zero at one point between them. The smaller charge is then made smaller still. Which way does the null point move?',
      options: [
        'Toward the larger charge, whose field now wins by more',
        'Toward the smaller charge, which must be nearer to compete',
        'Nowhere; only the distance d sets where the point is',
        'Out beyond the smaller charge, to the outside of the pair',
      ],
      correctAnswer: 1,
      explanation: 'At the old null point the larger charge’s field now wins, so the balance point must lie nearer the weaker charge, where being closer makes up for being smaller: the distance ratio is the square root of the charge ratio, which has changed. It stays between the charges because they are still like charges, where the two fields point opposite ways.',
    },
    {
      // Remember
      question: 'At point P, charge A alone gives a field of size E, and charge B alone gives a field of the same size E. With both present, the net field at P also has size exactly E. What angle is there between the two fields?',
      options: ['Exactly 120°', 'Exactly 60°', 'Exactly 90°', 'Exactly 0°'],
      correctAnswer: 0,
      explanation: 'Fields add as vectors, tip to tail. Two arrows of size E whose sum is also E form an equilateral triangle, so each turns by 60° at the joint and the angle between the fields themselves is 120°. At 0° the sum would be 2E, at 90° it would be about 1.4E, and at 60° about 1.7E.',
    },
    {
      // Remember
      question: 'Charges +2Q and +Q are fixed a short distance apart. At a point between them, very close to the +Q charge, which way does the net field point?',
      options: [
        'Toward the +Q charge, as the +2Q charge is larger',
        'Zero, as the two fields always cancel between them',
        'Toward the +Q charge, as fields point toward charges',
        'Toward the +2Q charge, as the nearby +Q field wins',
      ],
      correctAnswer: 3,
      explanation: 'Between like charges the fields point opposite ways, and the larger one, k|q|/r², wins. Very close to +Q, its field is the larger, and it points away from +Q, toward the +2Q charge. Size alone does not decide it when the distances differ; the fields cancel only at the null point; and fields point away from positive charges, not toward them.',
    },
    {
      // Remember
      question: 'A charge +Q sits at (−a, 0) and a charge −Q at (+a, 0). Which way does their net field point at a point on the y-axis above the origin?',
      options: [
        'Along +y, straight up from the origin',
        'Along +x, toward the negative charge’s side',
        'Along −x, toward the positive charge’s side',
        'Zero, as the two charges are equal in size',
      ],
      correctAnswer: 1,
      explanation: 'Split each field into components. The +Q field points away from +Q (up and to the right) and the −Q field points toward −Q (down and to the right), with equal sizes by symmetry. The y-parts cancel and the x-parts add, so the net field points along +x, toward the negative charge’s side. Equal sizes give zero only when the fields point opposite ways.',
    },
  ],
  // 5 · Field Lines, Dipoles & Conductors
  5: [
    {
      // on 02-field-lines
      question: 'A curved field line runs through point X, and its arrows point up and to the right there. A proton is placed at X. Which way is the electric force on it at that moment?',
      options: [
        'Straight toward the charge the line started on',
        'Perpendicular to the line at X, toward its inside',
        'Along the tangent at X, the way the arrows go',
        'Along the tangent at X, against the arrows’ way',
      ],
      correctAnswer: 2,
      explanation: 'The field at a point is tangent to the field line through it, pointing the way the arrows go, and a positive charge is pushed along the field. So the force on the proton is along the tangent at X, up and to the right. A field line is not aimed at the charge it started on, the field is never perpendicular to its own line, and the force on a positive charge does not point against the field.',
    },
    {
      // Remember
      question: 'In a field-line diagram the lines near point A are spread far apart and the lines near point B are packed closely together. Where is the field stronger, and where would an electron feel the larger force?',
      options: [
        'At A for both, as wider spacing means a stronger field',
        'At B for the field, but at A for the force on an electron',
        'At B for both, as denser lines mean a stronger field',
        'Neither, as line spacing shows direction, not strength',
      ],
      correctAnswer: 2,
      explanation: 'The density of field lines shows the field’s strength: closely packed lines at B mean a strong field. The force on any charge has size |q|E, so the electron also feels the larger force at B; its negative sign changes only the force’s direction. Spacing shows strength, and wider spacing means a weaker field.',
    },
    {
      // Remember
      question: 'A polar molecule is modeled as a dipole with its + end on the right and its − end on the left. At a point directly above the middle of the molecule, which way does its field point?',
      options: [
        'To the left, from the + side toward the − side',
        'To the right, from the − side toward the + side',
        'Straight up, directly away from the molecule',
        'Zero, as the two equal charges cancel there',
      ],
      correctAnswer: 0,
      explanation: 'On the line halfway between a dipole’s charges, the sideways parts of the two fields cancel and the parts along the axis add, so the field points parallel to the axis, from the + side toward the − side: to the left here. The fields of equal and opposite charges do not cancel there, and the field does not point straight out from the molecule.',
    },
    {
      // Remember
      question: 'A solid metal sphere is given some excess charge and comes to equilibrium. Which statement about it is true?',
      options: [
        'The field is weak inside, and the charge spreads through it',
        'The field is zero inside, and the charge spreads through it',
        'The field points along the surface just outside the metal',
        'The field is zero inside, and the charge sits on the surface',
      ],
      correctAnswer: 3,
      explanation: 'Free charges in a conductor move until the field inside the metal is zero, and they push each other as far apart as they can go: onto the outer surface. Just outside, the field is perpendicular to the surface, because any part along it would keep the charges moving. So the field inside is zero, not merely weak, and the charge does not spread through the metal.',
    },
  ],
  // 7 · Charges in a Uniform Field
  7: [
    {
      // on 03-voltage-gap
      question: 'A student finds the field between two plates with 12 V across a 3.0 mm gap and writes E = 12/3.0 = 4.0 V/m. What is the field really, and what went wrong?',
      options: [
        'It is 0.25 V/m; the voltage and the gap were swapped',
        'It is 4.0 N/C; only the unit was wrong, not the value',
        'It is 36 V/m; the voltage should be times the gap',
        'It is 4000 V/m; the gap was left in millimeters',
      ],
      correctAnswer: 3,
      explanation: 'E = ΔV/d needs the gap in meters: 3.0 mm = 0.0030 m, so E = 12/0.0030 = 4000 V/m. Dividing by 3.0 left the gap in millimeters, a factor of 1000 too small. V/m and N/C are the same unit, so renaming it changes nothing, and the field is the voltage divided by the gap, not multiplied by it or flipped.',
    },
    {
      // Remember
      question: 'A proton is released from rest between two large charged plates. In the first microsecond it moves 2.0 mm. Ignoring gravity, how far does it move in the first 2.0 microseconds?',
      options: ['4.0 mm', '8.0 mm', '16 mm', '2.0 mm'],
      correctAnswer: 1,
      explanation: 'The field is uniform, so the force and the acceleration are constant, and from rest d = ½at²: twice the time gives 2² = 4 times the distance, 8.0 mm. 4.0 mm treats the proton as moving at a steady speed; 16 mm uses the fourth power; and 2.0 mm forgets that it keeps speeding up.',
    },
    {
      // Remember
      question: 'A charged ink drop is fired horizontally into the uniform vertical field between two horizontal plates. While it is between the plates, which part of its velocity stays constant?',
      options: [
        'The part along the field; the part across it grows',
        'Neither part, since the drop moves in a circle',
        'The part across the field; the part along it grows',
        'Both parts, as the electric force is constant',
      ],
      correctAnswer: 2,
      explanation: 'The electric force acts only along the field, so the drop’s velocity across the field (horizontal here) never changes, while its velocity along the field grows steadily: a parabola, like a ball thrown horizontally. A constant force still changes the velocity along it, and a circle is the path in a magnetic field, not an electric one.',
    },
    {
      // Remember
      question: 'A tiny oil drop carrying extra electrons hovers, at rest, between two horizontal plates. Which plate is positive, and what balances the drop’s weight?',
      options: [
        'The top plate; the upward electric force balances it',
        'The bottom plate; the upward electric force balances it',
        'The top plate; the drop’s own field balances its weight',
        'The bottom plate; the air pressure balances its weight',
      ],
      correctAnswer: 0,
      explanation: 'The drop is negative, so it is pushed against the field, toward the positive plate. To hover, that electric force must point up and equal its weight, qE = mg, so the top plate is positive. With the bottom plate positive the field points up and pushes the negative drop down; a charge’s own field puts no force on it.',
    },
  ],
}
