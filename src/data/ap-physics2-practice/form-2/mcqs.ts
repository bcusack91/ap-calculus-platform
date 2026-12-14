import type { MCQItem } from '@/components/FullLengthPracticeExam'
import { FLUX_GRAPH_FIGURE, POTENTIAL_GRAPH_FIGURE, PV_CYCLE_FIGURE, RC_CIRCUIT_FIGURE, TWO_BATTERY_FIGURE } from './figures'

/**
 * AP Physics 2 practice exam, form 2: 42 MCQs (Section I, 85 min, May 2027 format, 4 options).
 * CED unit tally (2026-27 CED exam weighting):
 *   U9  Thermodynamics                                7   (15-18%)
 *   U10 Electric Force, Field, and Potential          7   (15-18%)
 *   U11 Electric Circuits                             7   (15-18%)
 *   U12 Magnetism and Electromagnetism                5   (12-15%)
 *   U13 Geometric Optics                              5   (12-15%)
 *   U14 Waves, Sound, and Physical Optics             6   (12-15%)
 *   U15 Modern Physics                                5   (12-15%)
 * The topic slugs are the ones form 1 uses (unit-1-waves-sound is CED Unit 14, and so on).
 * Stimulus items (figure, graph or data table): sets on the P-V cycle, two point charges, the V(x)
 * graph, the RC circuit, the two-battery circuit, the current balance, the lens graph and the
 * photoelectric table, plus single-stimulus items. Figures are inline SVG (./figures.ts) and every
 * stimulus also states its setup in words. Calculator allowed throughout.
 */

const PV_CYCLE =
  'The figure shows a cycle for a sample of ideal monatomic gas on a graph of pressure $P$ versus volume $V$. State 1 is at $V = 2.0 \\times 10^{-3}\\,\\text{m}^3$ and $P = 3.0 \\times 10^5\\,\\text{Pa}$. Process 1 → 2 lowers the pressure to $1.0 \\times 10^5\\,\\text{Pa}$ at constant volume. Process 2 → 3 expands the gas to $6.0 \\times 10^{-3}\\,\\text{m}^3$ at constant pressure. Process 3 → 1 returns the gas to state 1 along a straight line on the graph.'

const TWO_CHARGES =
  'A point charge of $+4.0\\,\\mu\\text{C}$ is fixed at $x = 0$ on the $x$-axis, and a point charge of $-1.0\\,\\mu\\text{C}$ is fixed at $x = 0.30$ m. No other charges are nearby. Take the electric potential to be zero infinitely far from the charges.'

const POTENTIAL_GRAPH =
  'The graph shows the electric potential $V$ along the $x$-axis in a region of space. $V$ is 40 V at $x = 0$ and decreases linearly to 0 V at $x = 0.20$ m, stays at 0 V from $x = 0.20$ m to $x = 0.30$ m, and then increases linearly to 30 V at $x = 0.40$ m. The electric field points along the $x$-axis everywhere in the region. Gravity is negligible.'

const RC_CIRCUIT =
  'In the circuit shown, an ideal 12 V battery, an open switch S and a resistor $R_1 = 2.0\\,\\text{k}\\Omega$ are connected in series. This series combination is connected across the two ends of a parallel pair formed by a resistor $R_2 = 4.0\\,\\text{k}\\Omega$ and a capacitor $C = 50\\,\\mu\\text{F}$. The capacitor is initially uncharged. At $t = 0$ the switch is closed.'

const TWO_BATTERY =
  'In the circuit shown, three branches connect a top wire to a bottom wire. The left branch is an ideal 12 V battery in series with a $2.0\\,\\Omega$ resistor. The middle branch is a $4.0\\,\\Omega$ resistor. The right branch is an ideal 6.0 V battery in series with a $2.0\\,\\Omega$ resistor. Both batteries have their positive terminals toward the top wire.'

const CURRENT_BALANCE =
  'A permanent magnet rests on an electronic balance. A rigid horizontal wire, held by a clamp that does not touch the magnet or the balance, passes through the gap between the magnet\'s poles. In the gap the magnetic field is uniform, horizontal and perpendicular to the wire, and 0.050 m of the wire lies in the field. With no current in the wire the balance reads 40.00 g. With a current of 4.0 A in the wire the balance reads 40.80 g. Use $g = 9.8\\,\\text{m/s}^2$.'

const LENS_GRAPH =
  'A student places an object at several distances $d_o$ from a thin lens and, for each one, moves a screen until a sharp image forms on it, recording the image distance $d_i$. The object distances range from 25 cm to 60 cm. The student graphs $1/d_i$ on the vertical axis against $1/d_o$ on the horizontal axis. The best-fit line has a slope of $-1.0$ and a vertical intercept of $0.050\\,\\text{cm}^{-1}$.'

const PHOTOELECTRIC =
  'In a photoelectric experiment, light of several frequencies $f$ shines on a clean metal surface, and the stopping potential $V_s$ is measured for each frequency. Use $h = 4.14 \\times 10^{-15}\\,\\text{eV·s}$ and $hc = 1240\\,\\text{eV·nm}$.\n\n| $f$ ($10^{14}$ Hz) | $V_s$ (V) |\n|---|---|\n| 6.0 | 0.20 |\n| 7.0 | 0.62 |\n| 8.0 | 1.03 |\n| 9.0 | 1.45 |'

export const MCQS: MCQItem[] = [
  /* ---- U9 Thermodynamics (7) ---- */
  {
    type: 'mcq',
    topic: 'unit-2-thermodynamics',
    stimulus: PV_CYCLE,
    figureHtml: PV_CYCLE_FIGURE,
    question: 'How much energy is transferred to the gas by heating during process 3 → 1?',
    options: ['$-800$ J', '$-400$ J', '0 J', '$+800$ J'],
    correctAnswer: 0,
    explanation:
      'States 1 and 3 have the same product $PV$ ($600$ J), so they have the same temperature and $\\Delta U = 0$ for process 3 → 1. The work done on the gas is the area under the line, $\\tfrac{1}{2}(3.0 + 1.0)(10^5)(4.0 \\times 10^{-3}) = +800$ J, since the gas is compressed. Then $Q = \\Delta U - W = 0 - 800 = -800$ J: the gas gives off 800 J.',
    optionExplanations: [
      'States 1 and 3 have equal $PV$, so $\\Delta U = 0$. The work done on the gas is the trapezoid area, $+800$ J, so $Q = \\Delta U - W = -800$ J.',
      '$-400$ J uses the area of the triangle enclosed by the cycle, which is the net work for the whole cycle, not the work for process 3 → 1 alone.',
      '0 J follows from $\\Delta U = 0$ only if no work were done; here the gas is compressed, so 800 J of work is done on it and must leave as heat.',
      '$+800$ J has the sign reversed. Work is done ON the gas during the compression, and with no change in internal energy that energy must leave the gas.',
    ],
  },
  {
    type: 'mcq',
    topic: 'unit-2-thermodynamics',
    stimulus: PV_CYCLE,
    figureHtml: PV_CYCLE_FIGURE,
    question: 'What is the net work done BY the gas on its surroundings during one complete cycle?',
    options: ['$+400$ J', '$-400$ J', '$-800$ J', '$+1200$ J'],
    correctAnswer: 1,
    explanation:
      'The gas does $+400$ J of work while expanding in process 2 → 3 ($P\\Delta V = (1.0 \\times 10^5)(4.0 \\times 10^{-3})$), no work in 1 → 2, and $-800$ J during the compression 3 → 1. The net is $-400$ J, the enclosed triangle area with a negative sign because the cycle runs counterclockwise on the $P$-$V$ graph.',
    optionExplanations: [
      '$+400$ J is the enclosed area with the wrong sign. The cycle runs counterclockwise, so more work is done on the gas during compression than the gas does during expansion.',
      'The gas does $+400$ J in process 2 → 3 and $-800$ J in process 3 → 1, so the net work by the gas is $-400$ J, the enclosed area taken as negative for a counterclockwise cycle.',
      '$-800$ J counts only the compression 3 → 1 and leaves out the $+400$ J the gas does while expanding in process 2 → 3.',
      '$+1200$ J adds the magnitudes of the work in the two processes instead of combining expansion work (positive) with compression work (negative).',
    ],
  },
  {
    type: 'mcq',
    topic: 'unit-2-thermodynamics',
    stimulus: PV_CYCLE,
    figureHtml: PV_CYCLE_FIGURE,
    question: 'Which statement about the temperature of the gas during the cycle is correct?',
    options: [
      'It is highest at state 1, where the pressure is greatest.',
      'It is equal at states 1 and 3 and constant between them.',
      'It is highest at a point partway along process 3 → 1.',
      'It is highest at state 3, where the volume is greatest.',
    ],
    correctAnswer: 2,
    explanation:
      'Temperature is proportional to $PV$. Along the straight line from state 3 to state 1, $P = 4.0 \\times 10^5 - (5.0 \\times 10^7)V$ in SI units, so $PV$ is 600 J at both ends but 800 J at $V = 4.0 \\times 10^{-3}\\,\\text{m}^3$, the middle of the line. The temperature therefore rises above $T_1 = T_3$ partway along process 3 → 1, and that is its maximum.',
    optionExplanations: [
      'State 1 has the greatest pressure but the smallest volume; its $PV$ (600 J) is less than the 800 J reached at the middle of the line from 3 to 1.',
      'States 1 and 3 do have equal temperatures, but a straight line on a $P$-$V$ graph is not an isotherm: $PV$ rises to 800 J in the middle of the line.',
      '$T$ is proportional to $PV$. On the straight line, $PV$ is 600 J at each end and 800 J at its middle, so the temperature peaks partway along process 3 → 1.',
      'State 3 has the greatest volume but the lowest pressure; its $PV$ equals that of state 1 and is less than the value at the middle of the line.',
    ],
  },
  {
    type: 'mcq',
    topic: 'unit-2-thermodynamics',
    question:
      'A sealed container holds a mixture of helium atoms (molar mass 4.0 g/mol) and neon atoms (molar mass 20 g/mol) in thermal equilibrium. Which statement correctly compares the two kinds of atoms?',
    options: [
      'Their average kinetic energies are equal, and the rms speed of helium is about 2.2 times that of neon.',
      'Their average kinetic energies are equal, and the rms speed of helium is 5 times that of neon.',
      'Their rms speeds are equal, and the average kinetic energy of helium is one-fifth that of neon.',
      'Their average kinetic energies differ by a factor of 5, and their rms speeds are equal.',
    ],
    correctAnswer: 0,
    explanation:
      'In thermal equilibrium both gases have the same temperature, and the average kinetic energy per atom, $\\tfrac{3}{2}k_BT$, depends only on temperature. With equal $\\tfrac{1}{2}mv_{rms}^2$, $v_{rms} \\propto 1/\\sqrt{m}$, so helium\'s rms speed is $\\sqrt{20/4.0} = \\sqrt{5} \\approx 2.2$ times neon\'s.',
    optionExplanations: [
      'Equal temperatures give equal average kinetic energies, $\\tfrac{3}{2}k_BT$. Then $v_{rms} \\propto 1/\\sqrt{m}$, so helium is faster by $\\sqrt{5} \\approx 2.2$.',
      'The kinetic energy depends on the square of the speed, so a mass ratio of 5 gives a speed ratio of $\\sqrt{5}$, not 5.',
      'Equal temperatures fix equal average kinetic energies, not equal speeds; with equal speeds the lighter atoms would have less kinetic energy, which contradicts equilibrium.',
      'Average kinetic energy depends only on temperature, not on the mass of the atom, so atoms at the same temperature cannot differ in it.',
    ],
  },
  {
    type: 'mcq',
    topic: 'unit-2-thermodynamics',
    question:
      'An ideal gas in a cylinder is compressed slowly to half its original volume while the cylinder stays in thermal contact with a large water bath, so the temperature of the gas does not change. The pressure of the gas doubles. Which explanation at the molecular level accounts for the increase in pressure?',
    options: [
      'Molecules hit each square meter of wall more often, and the average impulse per collision is unchanged.',
      'Molecules move faster on average, so each collision with the wall delivers a larger impulse to it.',
      'Molecules collide with one another more often, and these collisions push outward on the walls.',
      'Molecules are squeezed closer together, so the repulsive forces between them push on the walls.',
    ],
    correctAnswer: 0,
    explanation:
      'At constant temperature the molecules\' average speed, and so the average impulse each one delivers in a wall collision, is unchanged. Halving the volume doubles the number of molecules per unit volume, so twice as many collisions strike each square meter of wall per second, doubling the pressure.',
    optionExplanations: [
      'The temperature, and so the average molecular speed and impulse per collision, is unchanged; with twice the number density, collisions with each square meter of wall happen twice as often.',
      'The gas is held at constant temperature, so the average molecular speed does not change; the impulse delivered per collision is the same as before.',
      'Collisions between molecules do not exert force on the walls; pressure comes from molecules striking the walls, and in an ideal gas intermolecular collisions do not change the result.',
      'An ideal gas model has no forces between molecules except during collisions, so there are no repulsive forces to push on the walls.',
    ],
  },
  {
    type: 'mcq',
    topic: 'unit-2-thermodynamics',
    stimulus:
      'Four metal rods are each insulated along their sides, with their ends held at fixed temperatures. Three of the rods are made of brass. The table gives each rod\'s length, cross-sectional area, temperature difference between its ends, and the measured rate of energy transfer through it once conditions are steady.\n\n| Rod | Length (m) | Area (cm²) | Temperature difference (K) | Energy transfer rate (W) |\n|---|---|---|---|---|\n| 1 | 0.20 | 4.0 | 50 | 11 |\n| 2 | 0.40 | 8.0 | 50 | 11 |\n| 3 | 0.10 | 2.0 | 40 | 8.8 |\n| 4 | 0.30 | 6.0 | 30 | 13 |',
    question: 'Which rod is not made of brass, and how does the thermal conductivity of its material compare with that of brass?',
    options: [
      'Rod 4, with a conductivity about twice that of brass',
      'Rod 4, with a conductivity about one-half that of brass',
      'Rod 2, with a conductivity about one-half that of brass',
      'Rod 3, with a conductivity about four-fifths that of brass',
    ],
    correctAnswer: 0,
    explanation:
      'The rate is $P = kA\\Delta T/L$, so $k = PL/(A\\Delta T)$. Rods 1, 2 and 3 all give $k = 11(0.20)/[(4.0 \\times 10^{-4})(50)] = 110\\,\\text{W/(m·K)}$. Rod 4 gives $k = 13(0.30)/[(6.0 \\times 10^{-4})(30)] \\approx 220\\,\\text{W/(m·K)}$, about twice brass\'s value.',
    optionExplanations: [
      'Computing $k = PL/(A\\Delta T)$ gives about 110 W/(m·K) for rods 1, 2 and 3 and about 220 W/(m·K) for rod 4, twice the brass value.',
      'Rod 4 is the odd one, but brass would carry only about 6.6 W under its conditions; the measured 13 W means its conductivity is larger, not smaller.',
      'Rod 2 is twice as long as rod 1, which halves the rate, but it also has twice the area, which doubles it; the same 11 W is exactly what brass predicts.',
      'Rod 3 carries four-fifths of rod 1\'s rate, but half the area, half the length and 40 K instead of 50 K predict exactly 8.8 W for brass; the rate ratio is not a conductivity ratio.',
    ],
  },
  {
    type: 'mcq',
    topic: 'unit-2-thermodynamics',
    question:
      'A 1.0 kg copper block at 90 °C and a 3.0 kg aluminum block at 10 °C are placed in contact inside an insulated container and left alone. Which statement describes what happens?',
    options: [
      'Energy flows until the internal energies are equal, and the total entropy of the blocks increases.',
      'Energy flows until the temperatures are equal, and the total entropy of the blocks stays the same.',
      'Energy flows until the internal energies are equal, and the total entropy of the blocks stays the same.',
      'Energy flows until the temperatures are equal, and the total entropy of the blocks increases.',
    ],
    correctAnswer: 3,
    explanation:
      'Thermal equilibrium means equal temperatures, not equal internal energies: the blocks have different masses and materials. Energy flowing spontaneously from a hotter to a colder object is irreversible, so the total entropy of the isolated two-block system increases.',
    optionExplanations: [
      'Equilibrium is reached when the temperatures, not the internal energies, are equal; blocks of different mass and material can have equal temperatures with very different internal energies.',
      'The temperatures do become equal, but spontaneous heat flow between objects at different temperatures is irreversible, so the total entropy rises rather than staying constant.',
      'Both parts are wrong: equilibrium means equal temperatures, and an irreversible process in an isolated system increases its total entropy.',
      'Energy flows from the hotter block to the colder one until their temperatures match, and this irreversible process increases the total entropy of the isolated system.',
    ],
  },

  /* ---- U10 Electric Force, Field, and Potential (7) ---- */
  {
    type: 'mcq',
    topic: 'unit-3-electric-forces-fields-potential',
    stimulus: TWO_CHARGES,
    question: 'At what position on the $x$-axis, other than infinitely far away, is the electric field zero?',
    options: ['$x = 0.20$ m', '$x = 0.40$ m', '$x = 0.60$ m', '$x = -0.30$ m'],
    correctAnswer: 2,
    explanation:
      'Between the charges both fields point in $+x$ (away from the positive charge and toward the negative one), so they cannot cancel there. Left of $x = 0$ the larger charge is always closer, so its field wins. To the right of the $-1.0\\,\\mu\\text{C}$ charge, $\\dfrac{4.0}{x^2} = \\dfrac{1.0}{(x - 0.30)^2}$ gives $2(x - 0.30) = x$, so $x = 0.60$ m.',
    optionExplanations: [
      '$x = 0.20$ m makes the two field magnitudes equal between the charges, but there both fields point in $+x$ and add instead of cancelling.',
      '$x = 0.40$ m is where the electric potential is zero to the right of the charges; setting $kq/r$ terms equal is the condition for potential, not field.',
      'To the right of the negative charge the fields point in opposite directions, and $4.0/x^2 = 1.0/(x - 0.30)^2$ gives $x = 0.60$ m.',
      'To the left of $x = 0$ the larger $+4.0\\,\\mu\\text{C}$ charge is always the closer one, so its field is always stronger and they cannot cancel.',
    ],
  },
  {
    type: 'mcq',
    topic: 'unit-3-electric-forces-fields-potential',
    stimulus: TWO_CHARGES,
    question: 'At what position between the two charges is the electric potential zero?',
    options: ['$x = 0.24$ m', '$x = 0.20$ m', '$x = 0.15$ m', '$x = 0.06$ m'],
    correctAnswer: 0,
    explanation:
      'Potential is a scalar: $\\dfrac{k(4.0\\,\\mu\\text{C})}{x} - \\dfrac{k(1.0\\,\\mu\\text{C})}{0.30 - x} = 0$ gives $4.0(0.30 - x) = x$, so $x = 0.24$ m, four times as far from the $+4.0\\,\\mu\\text{C}$ charge as from the $-1.0\\,\\mu\\text{C}$ charge.',
    optionExplanations: [
      'Setting $4.0/x = 1.0/(0.30 - x)$ makes the two potentials cancel: $x = 0.24$ m, with the point four times as far from the larger charge.',
      '$x = 0.20$ m comes from an inverse-square condition, which describes equal field magnitudes; potential falls off as $1/r$, not $1/r^2$.',
      'The midpoint would work only for charges of equal magnitude and opposite sign; here the positive charge is four times larger.',
      '$x = 0.06$ m puts the point four times as far from the smaller charge, which reverses the ratio; it must be closer to the smaller charge.',
    ],
  },
  {
    type: 'mcq',
    topic: 'unit-3-electric-forces-fields-potential',
    question:
      'A parallel-plate capacitor stays connected to a battery of constant emf. A slab of dielectric with dielectric constant $\\kappa = 3$ is slid between the plates so that it fills the gap. Compared with their values before the slab was inserted, how have the charge $Q$ on the plates, the stored energy $U$, and the electric field $E$ between the plates changed?',
    options: [
      '$Q$ triples, $U$ is nine times as large, and $E$ triples.',
      '$Q$ is unchanged, $U$ is one-third as large, and $E$ is one-third as large.',
      '$Q$ triples, $U$ triples, and $E$ is unchanged.',
      '$Q$ triples, $U$ triples, and $E$ is one-third as large.',
    ],
    correctAnswer: 2,
    explanation:
      'The battery holds $\\Delta V$ fixed while $C = \\kappa\\varepsilon_0A/d$ triples. So $Q = C\\Delta V$ triples, $U = \\tfrac{1}{2}C(\\Delta V)^2$ triples, and $E = \\Delta V/d$ is unchanged because neither $\\Delta V$ nor $d$ changes.',
    optionExplanations: [
      'Squaring applies to $\\Delta V$ in $U = \\tfrac{1}{2}C(\\Delta V)^2$, and $\\Delta V$ is fixed by the battery, so $U$ only triples; $E = \\Delta V/d$ does not change at all.',
      'These are the changes for an isolated capacitor, where $Q$ is fixed. Here the battery keeps $\\Delta V$ fixed and supplies more charge.',
      'With $\\Delta V$ fixed and $C$ tripled, $Q = C\\Delta V$ and $U = \\tfrac{1}{2}C(\\Delta V)^2$ both triple, while $E = \\Delta V/d$ is unchanged.',
      'The field is reduced by $\\kappa$ only when the charge is held fixed. With the battery connected, $\\Delta V$ and $d$ are fixed, so $E = \\Delta V/d$ is unchanged.',
    ],
  },
  {
    type: 'mcq',
    topic: 'unit-3-electric-forces-fields-potential',
    stimulus:
      'Two large horizontal metal plates are 2.0 cm apart, with the upper plate at a potential 500 V higher than the lower plate. A tiny oil drop of mass $4.9 \\times 10^{-15}$ kg is observed to hover at rest between the plates. Use $g = 9.8\\,\\text{m/s}^2$.',
    question: 'What is the net charge on the drop?',
    options: ['$+1.9 \\times 10^{-18}$ C', '$-1.9 \\times 10^{-18}$ C', '$-1.9 \\times 10^{-16}$ C', '$-9.6 \\times 10^{-17}$ C'],
    correctAnswer: 1,
    explanation:
      'The field is $E = \\Delta V/d = 500/0.020 = 2.5 \\times 10^4$ V/m, pointing down from the higher-potential plate. Hovering requires $|q|E = mg$, so $|q| = (4.9 \\times 10^{-15})(9.8)/(2.5 \\times 10^4) = 1.9 \\times 10^{-18}$ C (12 elementary charges). The electric force must point up, opposite the field, so the charge is negative.',
    optionExplanations: [
      'The magnitude is right, but the field points down (from high to low potential), so an upward force requires a negative charge.',
      '$E = 500/0.020 = 2.5 \\times 10^4$ V/m downward, and $|q| = mg/E = 1.9 \\times 10^{-18}$ C; the upward force opposite the field means the charge is negative.',
      'This uses $d = 2.0$ in the field calculation without converting centimeters to meters, which makes $E$ one hundred times too small.',
      'This divides $mg$ by the potential difference itself, leaving out the plate separation; the force depends on the field $\\Delta V/d$.',
    ],
  },
  {
    type: 'mcq',
    topic: 'unit-3-electric-forces-fields-potential',
    stimulus: POTENTIAL_GRAPH,
    figureHtml: POTENTIAL_GRAPH_FIGURE,
    question: 'What is the electric field at $x = 0.35$ m?',
    options: ['300 V/m in the $-x$ direction', '300 V/m in the $+x$ direction', '43 V/m in the $-x$ direction', '200 V/m in the $+x$ direction'],
    correctAnswer: 0,
    explanation:
      'The field is the negative slope of $V(x)$. From 0.30 m to 0.40 m the potential rises 30 V over 0.10 m, a slope of $+300$ V/m, so $E = -300$ V/m: 300 V/m pointing in the $-x$ direction, toward lower potential.',
    optionExplanations: [
      '$E_x = -\\Delta V/\\Delta x = -(30\\,\\text{V})/(0.10\\,\\text{m}) = -300$ V/m, so the field is 300 V/m pointing toward lower potential, in $-x$.',
      'The magnitude is right, but the field points from high to low potential, and here the potential decreases toward $-x$.',
      '43 V/m divides the potential at that point (15 V) by the position (0.35 m); the field depends on how fast $V$ changes, not on $V/x$.',
      '200 V/m in $+x$ is the field between $x = 0$ and $x = 0.20$ m, where the potential falls 40 V over 0.20 m.',
    ],
  },
  {
    type: 'mcq',
    topic: 'unit-3-electric-forces-fields-potential',
    stimulus: POTENTIAL_GRAPH,
    figureHtml: POTENTIAL_GRAPH_FIGURE,
    question: 'A proton is released from rest at $x = 0.10$ m. What is the greatest value of $x$ that the proton reaches?',
    options: ['0.30 m', '0.37 m', '0.40 m', '0.20 m'],
    correctAnswer: 1,
    explanation:
      'The proton starts where $V = 20$ V and accelerates toward lower potential, in $+x$. It coasts through the 0 V region and slows as it climbs the rising potential. Energy conservation stops it where $V$ is again 20 V: $x = 0.30 + 20/300 \\approx 0.37$ m, after which it moves back.',
    optionExplanations: [
      'At 0.30 m the proton still has 20 eV of kinetic energy, the drop from 20 V to 0 V, so it continues into the rising region.',
      'With no other forces, the proton turns around where its potential energy equals the starting value, $V = 20$ V, at $x = 0.30 + 20/300 \\approx 0.37$ m.',
      'Reaching 0.40 m would require climbing to 30 V, but the proton started at only 20 V, so it lacks the energy.',
      'The proton has its greatest kinetic energy at 0.20 m and keeps moving through the flat 0 V region; it does not stop there.',
    ],
  },
  {
    type: 'mcq',
    topic: 'unit-3-electric-forces-fields-potential',
    question:
      'Two identical small conducting spheres carry charges of $+6.0$ nC and $-2.0$ nC and are held 0.10 m apart. They are touched together and then returned to the same 0.10 m separation. Compared with the force between them before they touched, the force afterward is',
    options: [
      'repulsive, and one-third as large as before',
      'attractive, and one-third as large as before',
      'repulsive, and equal in strength to the original',
      'repulsive, and three times as large as before',
    ],
    correctAnswer: 0,
    explanation:
      'Touching shares the net charge $+4.0$ nC equally, leaving $+2.0$ nC on each. The force goes from $k(6.0)(2.0)/r^2$ (attractive) to $k(2.0)(2.0)/r^2$ (repulsive), a ratio of $4/12 = 1/3$.',
    optionExplanations: [
      'Each sphere ends with $+2.0$ nC, so the force changes from $k(12\\,\\text{nC}^2)/r^2$, attractive, to $k(4.0\\,\\text{nC}^2)/r^2$, repulsive: one-third as large.',
      'The magnitude is right, but after sharing the net charge both spheres are positive, so they repel.',
      'The product of the charges falls from 12 to 4 (in nC²), so the force cannot keep the same magnitude.',
      'This inverts the ratio; the product of the charges decreases from 12 to 4, so the force becomes weaker, not stronger.',
    ],
  },

  /* ---- U11 Electric Circuits (7) ---- */
  {
    type: 'mcq',
    topic: 'unit-4-dc-circuits',
    stimulus: RC_CIRCUIT,
    figureHtml: RC_CIRCUIT_FIGURE,
    question: 'What are the currents in $R_1$ and $R_2$ immediately after the switch is closed?',
    options: ['6.0 mA in $R_1$ and 0 in $R_2$', '2.0 mA in $R_1$ and 2.0 mA in $R_2$', '0 in $R_1$ and 0 in $R_2$', '2.0 mA in $R_1$ and 0 in $R_2$'],
    correctAnswer: 0,
    explanation:
      'An uncharged capacitor has no potential difference across it, so at $t = 0$ the parallel pair has 0 V across it: $R_2$ carries no current, and the whole 12 V is across $R_1$, giving $12/2000 = 6.0$ mA, all of which flows onto the capacitor.',
    optionExplanations: [
      'The uncharged capacitor has 0 V across it, so $R_2$ (in parallel with it) has 0 V and no current, and $R_1$ has all 12 V: $12/2000 = 6.0$ mA.',
      '2.0 mA in each resistor is the steady state long after closing, once the capacitor is fully charged and carries no current.',
      'An uncharged capacitor does not block current at first; charge flows onto its plates at the full rate set by $R_1$.',
      'If $R_2$ carries no current, the full 12 V is across $R_1$ alone, so its current is 6.0 mA, not the 2.0 mA found with both resistors in series.',
    ],
  },
  {
    type: 'mcq',
    topic: 'unit-4-dc-circuits',
    stimulus: RC_CIRCUIT,
    figureHtml: RC_CIRCUIT_FIGURE,
    question: 'What is the charge on the capacitor a long time after the switch is closed?',
    options: ['$6.0 \\times 10^{-4}$ C', '$4.0 \\times 10^{-4}$ C', '$2.0 \\times 10^{-4}$ C', '0 C'],
    correctAnswer: 1,
    explanation:
      'Once the capacitor is charged it carries no current, so the 2.0 mA current flows through $R_1$ and $R_2$ in series ($12/6000$). The capacitor has the same potential difference as $R_2$: $(2.0\\,\\text{mA})(4.0\\,\\text{k}\\Omega) = 8.0$ V, so $Q = C\\Delta V = (50\\,\\mu\\text{F})(8.0\\,\\text{V}) = 4.0 \\times 10^{-4}$ C.',
    optionExplanations: [
      'This charges the capacitor to the full 12 V, but $R_1$ takes 4.0 V of the emf while the steady 2.0 mA current flows, leaving 8.0 V across the capacitor.',
      'In the steady state $I = 12/6000 = 2.0$ mA through $R_1$ and $R_2$, so the capacitor has $\\Delta V_{R_2} = 8.0$ V and $Q = (50\\,\\mu\\text{F})(8.0\\,\\text{V}) = 4.0 \\times 10^{-4}$ C.',
      'This uses the 4.0 V across $R_1$; the capacitor is in parallel with $R_2$, so it has $R_2$\'s 8.0 V.',
      'A resistor in parallel does not drain the capacitor while the battery is connected; the capacitor holds the 8.0 V that is across $R_2$.',
    ],
  },
  {
    type: 'mcq',
    topic: 'unit-4-dc-circuits',
    stimulus: RC_CIRCUIT,
    figureHtml: RC_CIRCUIT_FIGURE,
    question: 'After the capacitor is fully charged, the switch is opened again. What is the time constant of the capacitor\'s discharge?',
    options: ['0.30 s', '0.10 s', '0.20 s', '0.067 s'],
    correctAnswer: 2,
    explanation:
      'With the switch open, the branch containing the battery and $R_1$ carries no current, so the capacitor discharges through $R_2$ alone: $\\tau = R_2C = (4000\\,\\Omega)(50 \\times 10^{-6}\\,\\text{F}) = 0.20$ s.',
    optionExplanations: [
      '0.30 s uses $R_1 + R_2$, but the open switch removes $R_1$ from the discharge path.',
      '0.10 s uses $R_1$, which is in the open branch and carries no current once the switch is opened.',
      'Only the loop of $C$ and $R_2$ remains closed, so $\\tau = R_2C = (4000)(50 \\times 10^{-6}) = 0.20$ s.',
      '0.067 s treats $R_1$ and $R_2$ as being in parallel across the capacitor, but $R_1$\'s branch is broken by the open switch.',
    ],
  },
  {
    type: 'mcq',
    topic: 'unit-4-dc-circuits',
    stimulus: TWO_BATTERY,
    figureHtml: TWO_BATTERY_FIGURE,
    question: 'What is the current in the $4.0\\,\\Omega$ resistor?',
    options: ['1.2 A', '2.4 A', '4.5 A', '1.8 A'],
    correctAnswer: 3,
    explanation:
      'Let $V$ be the potential of the top wire relative to the bottom wire. The junction rule gives $\\dfrac{12 - V}{2.0} + \\dfrac{6.0 - V}{2.0} = \\dfrac{V}{4.0}$, so $18 - 2V = V/2$ and $V = 7.2$ V. The current in the $4.0\\,\\Omega$ resistor is $7.2/4.0 = 1.8$ A.',
    optionExplanations: [
      '1.2 A ignores the 6.0 V battery, treating its branch as a plain $2.0\\,\\Omega$ resistor in parallel with the $4.0\\,\\Omega$ resistor.',
      '2.4 A is the current in the left branch, $(12 - 7.2)/2.0$; part of it continues through the right branch instead of the middle resistor.',
      '4.5 A adds the two emfs and divides by $4.0\\,\\Omega$, ignoring the $2.0\\,\\Omega$ resistors and the fact that the batteries are in parallel branches.',
      'The junction rule with top-wire potential $V$ gives $(12 - V)/2 + (6 - V)/2 = V/4$, so $V = 7.2$ V and $I = 7.2/4.0 = 1.8$ A.',
    ],
  },
  {
    type: 'mcq',
    topic: 'unit-4-dc-circuits',
    stimulus: TWO_BATTERY,
    figureHtml: TWO_BATTERY_FIGURE,
    question: 'Which describes the current in the 6.0 V battery?',
    options: [
      '0.60 A, leaving the battery at its positive terminal',
      '1.8 A, leaving the battery at its positive terminal',
      '0.60 A, entering the battery at its positive terminal',
      '3.0 A, leaving the battery at its positive terminal',
    ],
    correctAnswer: 2,
    explanation:
      'The top wire is at 7.2 V, higher than the 6.0 V the right battery can push up to. The right branch therefore carries $(7.2 - 6.0)/2.0 = 0.60$ A downward, entering the 6.0 V battery at its positive terminal (the battery is being charged).',
    optionExplanations: [
      'The size is right, but the top wire sits at 7.2 V, above the battery\'s 6.0 V emf, so current is pushed into the positive terminal, not out of it.',
      '1.8 A is the current in the middle resistor; the right branch carries only the difference between the left-branch current and that value.',
      'The top wire is at 7.2 V, so the right branch carries $(7.2 - 6.0)/2.0 = 0.60$ A downward, into the battery\'s positive terminal.',
      '3.0 A is the current the 6.0 V battery would drive through its own $2.0\\,\\Omega$ resistor alone, ignoring the 7.2 V set by the rest of the circuit.',
    ],
  },
  {
    type: 'mcq',
    topic: 'unit-4-dc-circuits',
    question:
      'A 60 W bulb and a 100 W bulb are each rated for use at 120 V. They are connected in series to a 120 V source. Treating each bulb\'s resistance as constant, which bulb is brighter, and what is the total power delivered to the two bulbs?',
    options: [
      'The 100 W bulb is brighter, and the total power is about 38 W.',
      'The 60 W bulb is brighter, and the total power is about 38 W.',
      'The 100 W bulb is brighter, and the total power is the full 160 W.',
      'The bulbs are equally bright, and the total power is about 38 W.',
    ],
    correctAnswer: 1,
    explanation:
      'From $R = (\\Delta V)^2/P$, the 60 W bulb has $240\\,\\Omega$ and the 100 W bulb $144\\,\\Omega$. In series the current is $120/384 = 0.31$ A in both, so the larger resistance dissipates more ($P = I^2R$): about 23 W versus 14 W. The total is $(120)^2/384 \\approx 38$ W.',
    optionExplanations: [
      'The total is right, but with equal currents in series $P = I^2R$ favors the larger resistance, which belongs to the 60 W bulb.',
      'The 60 W bulb has the larger resistance (240 Ω versus 144 Ω), so with the same current it dissipates more, and the total is $120^2/384 \\approx 38$ W.',
      'The ratings apply only with 120 V across each bulb; in series they share the 120 V, and the 100 W bulb gets the smaller share.',
      'The bulbs carry the same current, but brightness depends on the power $I^2R$, and their resistances differ (240 Ω and 144 Ω), so their powers differ.',
    ],
  },
  {
    type: 'mcq',
    topic: 'unit-4-dc-circuits',
    stimulus:
      'A student connects a battery to a variable resistor and measures the terminal voltage $\\Delta V$ of the battery for several values of the current $I$ in it.\n\n| $I$ (A) | $\\Delta V$ (V) |\n|---|---|\n| 0.50 | 8.5 |\n| 1.00 | 8.0 |\n| 1.50 | 7.5 |\n| 2.00 | 7.0 |',
    question: 'What are the emf $\\varepsilon$ and the internal resistance $r$ of the battery?',
    options: [
      '$\\varepsilon = 8.5$ V and $r = 17\\,\\Omega$',
      '$\\varepsilon = 9.0$ V and $r = 1.0\\,\\Omega$',
      '$\\varepsilon = 7.0$ V and $r = 1.0\\,\\Omega$',
      '$\\varepsilon = 9.0$ V and $r = 17\\,\\Omega$',
    ],
    correctAnswer: 1,
    explanation:
      'The terminal voltage is $\\Delta V = \\varepsilon - Ir$, a straight line with slope $-r$ and intercept $\\varepsilon$. The voltage falls 0.50 V for every 0.50 A, so $r = 1.0\\,\\Omega$, and extending back to $I = 0$ gives $\\varepsilon = 8.5 + 0.50 = 9.0$ V.',
    optionExplanations: [
      'This takes the first reading as the emf and divides it by the current, which gives the external load resistance, not the internal resistance.',
      '$\\Delta V = \\varepsilon - Ir$: the slope is $-1.0$ V/A, so $r = 1.0\\,\\Omega$, and the intercept at $I = 0$ is $\\varepsilon = 9.0$ V.',
      'The slope gives $r = 1.0\\,\\Omega$, but 7.0 V is the terminal voltage at 2.00 A, not the emf, which is the voltage at zero current.',
      'The emf is right, but $8.5/0.50 = 17\\,\\Omega$ is the load resistance at that reading; the internal resistance is the magnitude of the slope.',
    ],
  },

  /* ---- U12 Magnetism and Electromagnetism (5) ---- */
  {
    type: 'mcq',
    topic: 'unit-5-magnetism-induction',
    question:
      'Two long, straight, parallel wires lie in the plane of the page, 0.10 m apart. Wire 1, on the left, carries 6.0 A toward the top of the page; wire 2, on the right, carries 2.0 A toward the bottom of the page. Where in the plane of the page is the net magnetic field from the two wires zero?',
    options: [
      '0.050 m to the right of wire 2',
      '0.15 m to the right of wire 2',
      '0.025 m to the left of wire 2',
      '0.050 m to the left of wire 1',
    ],
    correctAnswer: 0,
    explanation:
      'Each wire\'s field is $B = \\mu_0I/(2\\pi r)$. With opposite currents, the fields point the same way between the wires, so they can cancel only outside, nearer the smaller current. To the right of wire 2, $6.0/(d + 0.10) = 2.0/d$ gives $d = 0.050$ m.',
    optionExplanations: [
      'Outside the pair on the side of the smaller current, $6.0/(d + 0.10) = 2.0/d$, so $d = 0.050$ m to the right of wire 2.',
      '0.15 m is the distance from wire 1 to the zero-field point, measured from the wrong wire.',
      'For opposite currents the two fields point the same way between the wires, so they add there; this point would be correct only for currents in the same direction.',
      'Left of wire 1 the larger current is always closer, so its field always wins and the fields cannot cancel.',
    ],
  },
  {
    type: 'mcq',
    topic: 'unit-5-magnetism-induction',
    stimulus: CURRENT_BALANCE,
    question: 'What is the magnitude of the magnetic field in the gap?',
    options: ['0.039 T', '0.0040 T', '2.0 T', '4.0 T'],
    correctAnswer: 0,
    explanation:
      'By Newton\'s third law, the 0.80 g change in the reading equals the magnetic force on the wire: $F = (0.80 \\times 10^{-3})(9.8) = 7.8 \\times 10^{-3}$ N. Then $B = F/(IL) = 7.8 \\times 10^{-3}/[(4.0)(0.050)] = 0.039$ T.',
    optionExplanations: [
      'The magnetic force on the wire equals the change in the balance force, $(0.80 \\times 10^{-3}\\,\\text{kg})(9.8) = 7.8 \\times 10^{-3}$ N, so $B = F/(IL) = 0.039$ T.',
      '0.0040 T uses the mass change in kilograms as if it were a force, leaving out the factor of $g$.',
      '2.0 T uses the whole 40.80 g reading, but most of that is the magnet\'s weight; only the 0.80 g change comes from the magnetic force.',
      '4.0 T treats the 0.80 g change as 0.80 kg and leaves out $g$.',
    ],
  },
  {
    type: 'mcq',
    topic: 'unit-5-magnetism-induction',
    stimulus: CURRENT_BALANCE,
    question: 'The current in the wire is reversed, keeping its magnitude at 4.0 A. What does the balance read?',
    options: ['40.00 g', '39.20 g', '40.80 g', '41.60 g'],
    correctAnswer: 1,
    explanation:
      'Reversing the current reverses the magnetic force on the wire and therefore the reaction force on the magnet. The extra 0.80 g of downward force becomes 0.80 g of upward force, so the balance reads $40.00 - 0.80 = 39.20$ g.',
    optionExplanations: [
      '40.00 g would require no force between wire and magnet, but a 4.0 A current still feels the same size force, now in the opposite direction.',
      'The force on the magnet reverses with the current, so the reading drops 0.80 g below the no-current value: 39.20 g.',
      '40.80 g ignores the reversal; the force on the wire, and so the reaction on the magnet, depends on the direction of the current.',
      '41.60 g doubles the change in the same direction, but reversing the current reverses the force rather than adding to it.',
    ],
  },
  {
    type: 'mcq',
    topic: 'unit-5-magnetism-induction',
    stimulus:
      'The graph shows the magnetic flux $\\Phi$ through a single conducting loop as a function of time. The flux increases linearly from 0 to 0.060 Wb between $t = 0$ and $t = 2.0$ s, stays at 0.060 Wb until $t = 5.0$ s, and then decreases linearly to 0 at $t = 6.0$ s.',
    figureHtml: FLUX_GRAPH_FIGURE,
    question: 'Which statement correctly describes the emf induced in the loop?',
    options: [
      'It is largest from 2.0 s to 5.0 s, when the flux is greatest.',
      'From 5.0 s to 6.0 s it is twice that from 0 to 2.0 s, in the opposite sense.',
      'From 5.0 s to 6.0 s it is twice that from 0 to 2.0 s, in the same sense.',
      'From 5.0 s to 6.0 s it is half that from 0 to 2.0 s, in the opposite sense.',
    ],
    correctAnswer: 1,
    explanation:
      'The emf is $-\\Delta\\Phi/\\Delta t$. From 0 to 2.0 s its magnitude is $0.060/2.0 = 0.030$ V; from 2.0 s to 5.0 s it is zero; from 5.0 s to 6.0 s it is $0.060/1.0 = 0.060$ V, twice as large, and in the opposite sense because the flux is now decreasing.',
    optionExplanations: [
      'The emf depends on how fast the flux changes, not on its size; from 2.0 s to 5.0 s the flux is constant, so the emf is zero.',
      'The magnitudes are $0.060/2.0 = 0.030$ V and $0.060/1.0 = 0.060$ V, and the sense reverses because the flux decreases instead of increasing.',
      'The magnitude ratio is right, but a decreasing flux induces an emf in the sense opposite to that of an increasing flux.',
      'The flux falls by the same 0.060 Wb in half the time, so the rate of change, and the emf, is twice as large, not half.',
    ],
  },
  {
    type: 'mcq',
    topic: 'unit-5-magnetism-induction',
    question:
      'A bar magnet is held vertically above a horizontal conducting ring, north pole down, and released. It falls straight down through the ring. As viewed from above, what is the direction of the induced current in the ring while the magnet approaches and while it moves away below, and what force does the ring exert on the magnet in each stage?',
    options: [
      'Counterclockwise, then clockwise; an upward force in both stages',
      'Counterclockwise, then clockwise; upward, then downward',
      'Clockwise, then counterclockwise; an upward force in both stages',
      'Counterclockwise, then counterclockwise; an upward force in both stages',
    ],
    correctAnswer: 0,
    explanation:
      'Approaching, the downward flux through the ring increases, so the induced current makes an upward field inside the ring: counterclockwise from above. Leaving, the downward flux decreases, so the induced field points down: clockwise from above. In both stages the induced current opposes the relative motion, so the ring pushes up on the falling magnet.',
    optionExplanations: [
      'The induced field opposes the change in the downward flux: upward while it grows (counterclockwise from above) and downward while it shrinks (clockwise). The force opposes the motion both times, so it is upward.',
      'The current directions are right, but the force always opposes the relative motion; the magnet is falling in both stages, so the force is upward in both.',
      'This reverses both directions: an increasing downward flux calls for an upward induced field, which is counterclockwise as seen from above.',
      'The flux increases and then decreases, so the induced current must reverse between the two stages.',
    ],
  },

  /* ---- U13 Geometric Optics (5) ---- */
  {
    type: 'mcq',
    topic: 'unit-6-optics-waves',
    stimulus: LENS_GRAPH,
    question: 'What kind of lens is it, and what is its focal length?',
    options: ['A converging lens, $f = 20$ cm', 'A diverging lens, $f = -20$ cm', 'A converging lens, $f = 0.050$ cm', 'A diverging lens, $f = 20$ cm'],
    correctAnswer: 0,
    explanation:
      'The thin lens equation gives $1/d_i = -1/d_o + 1/f$, a line with slope $-1$ and intercept $1/f$. So $1/f = 0.050\\,\\text{cm}^{-1}$ and $f = +20$ cm. The positive focal length, and the real images formed on a screen, mean the lens is converging.',
    optionExplanations: [
      'Writing $1/d_i = -1/d_o + 1/f$, the intercept is $1/f = 0.050\\,\\text{cm}^{-1}$, so $f = +20$ cm, and a positive focal length means a converging lens.',
      'A diverging lens forms only virtual images, which cannot appear on a screen; the positive intercept gives a positive focal length.',
      'The intercept is $1/f$, not $f$; its reciprocal is 20 cm.',
      'A positive focal length belongs to a converging lens; a diverging lens has a negative focal length and could not form images on a screen.',
    ],
  },
  {
    type: 'mcq',
    topic: 'unit-6-optics-waves',
    stimulus: LENS_GRAPH,
    question: 'A 2.0 cm tall object is placed 25 cm from this lens. What are the height and orientation of the image?',
    options: ['8.0 cm tall and inverted', '8.0 cm tall and right side up', '0.50 cm tall and inverted', '0.89 cm tall and inverted'],
    correctAnswer: 0,
    explanation:
      'With $f = 20$ cm, $1/d_i = 1/20 - 1/25 = 1/100$, so $d_i = 100$ cm. The magnification is $M = -d_i/d_o = -4.0$, so the image is $4.0 \\times 2.0 = 8.0$ cm tall and inverted.',
    optionExplanations: [
      '$1/d_i = 1/20 - 1/25$ gives $d_i = 100$ cm, so $M = -100/25 = -4.0$: an inverted image 8.0 cm tall.',
      'A real image formed by a single lens is inverted; the negative magnification shows this.',
      '0.50 cm uses $M = d_o/d_i$, the reciprocal of the magnification.',
      '0.89 cm comes from adding $1/d_o$ to $1/f$ instead of subtracting it, which gives $d_i = 11$ cm.',
    ],
  },
  {
    type: 'mcq',
    topic: 'unit-6-optics-waves',
    question:
      'A beam of light with a wavelength of 600 nm in air strikes the flat surface of a clear liquid. The angle of incidence is 50°, and the angle of refraction is 30°. What are the frequency and wavelength of the light in the liquid, compared with their values in air?',
    options: [
      'The frequency decreases, and the wavelength is about 390 nm.',
      'The frequency is unchanged, and the wavelength is 920 nm.',
      'The frequency decreases, and the wavelength stays 600 nm.',
      'The frequency is unchanged, and the wavelength is about 390 nm.',
    ],
    correctAnswer: 3,
    explanation:
      'Snell\'s law gives $n = \\sin 50°/\\sin 30° = 0.766/0.500 = 1.53$. The frequency is set by the source and does not change at the boundary, while the speed drops by a factor of $n$, so the wavelength becomes $600/1.53 \\approx 390$ nm.',
    optionExplanations: [
      'The wavelength is right, but the frequency is set by the source; the number of wave crests arriving at the boundary per second equals the number leaving it.',
      '920 nm multiplies by $n$ instead of dividing; the light slows down in the liquid, so its wavelength shortens.',
      'The frequency cannot change at a boundary, and the slower speed in the liquid must shorten the wavelength.',
      '$n = \\sin 50°/\\sin 30° = 1.53$. The frequency is unchanged at the boundary, and $\\lambda = 600/1.53 \\approx 390$ nm.',
    ],
  },
  {
    type: 'mcq',
    topic: 'unit-6-optics-waves',
    question:
      'A convex security mirror has a focal length of magnitude 0.50 m. A shopper stands 2.0 m in front of it. Which describes the shopper\'s image?',
    options: [
      'Virtual and upright, 2.0 m behind the mirror, the same height as the shopper',
      'Virtual and upright, 0.40 m behind the mirror, 0.20 times the shopper\'s height',
      'Real and inverted, 0.67 m in front, 0.33 times the shopper\'s height',
      'Virtual and upright, 0.40 m behind the mirror, 5.0 times the shopper\'s height',
    ],
    correctAnswer: 1,
    explanation:
      'For a convex mirror $f = -0.50$ m. Then $1/d_i = 1/f - 1/d_o = -2.0 - 0.50 = -2.5\\,\\text{m}^{-1}$, so $d_i = -0.40$ m: a virtual image 0.40 m behind the mirror. $M = -d_i/d_o = 0.40/2.0 = +0.20$, so it is upright and one-fifth as tall.',
    optionExplanations: [
      'This is the image in a plane mirror; a convex mirror forms a smaller image closer to the mirror.',
      'With $f = -0.50$ m, $1/d_i = -2.0 - 0.5$ gives $d_i = -0.40$ m (virtual), and $M = 0.40/2.0 = +0.20$ (upright, one-fifth the height).',
      'These are the results for a concave mirror with $f = +0.50$ m; a convex mirror has a negative focal length and forms only virtual images of real objects.',
      'The image position is right, but the magnification is $|d_i|/d_o = 0.20$, not its reciprocal.',
    ],
  },
  {
    type: 'mcq',
    topic: 'unit-6-optics-waves',
    question:
      'A converging lens forms a sharp, real image of a candle flame on a screen. A card is then placed against the lens so that it blocks the upper half of the lens. What happens to the image on the screen?',
    options: [
      'Only the lower half of the image remains, with the same brightness.',
      'Only the upper half of the image remains, with the same brightness.',
      'The full image remains at the same brightness but becomes blurred.',
      'The whole image remains in position, but it is dimmer.',
    ],
    correctAnswer: 3,
    explanation:
      'Light from every point of the flame passes through every part of the lens. Rays through the uncovered lower half still converge to every image point, so the whole image forms in the same place, but with about half the light it is dimmer.',
    optionExplanations: [
      'Each image point receives rays through the entire lens, so blocking part of the lens removes some rays to every point rather than removing part of the image.',
      'No half of the image disappears: rays from each point of the flame still pass through the uncovered half of the lens and reach their image point.',
      'The remaining rays still meet at the same image points, so the image stays sharp; what changes is how much light reaches it.',
      'Rays from every point of the flame still pass through the lower half and converge to the same image points, so the whole image forms with less light.',
    ],
  },

  /* ---- U14 Waves, Sound, and Physical Optics (6) ---- */
  {
    type: 'mcq',
    topic: 'unit-1-waves-sound',
    stimulus:
      'A string 0.80 m long is fixed at both ends and driven by a vibrator whose frequency can be adjusted. A student slowly raises the frequency from 50 Hz to 160 Hz and sees standing waves form only at 60 Hz, 90 Hz, 120 Hz and 150 Hz. The tension in the string is constant.',
    question: 'What is the speed of transverse waves on the string?',
    options: ['96 m/s', '48 m/s', '24 m/s', '72 m/s'],
    correctAnswer: 1,
    explanation:
      'Successive harmonics of a string fixed at both ends differ by the fundamental frequency, so $f_1 = 30$ Hz (the 60 Hz pattern is the second harmonic). Then $\\lambda_1 = 2L = 1.60$ m and $v = f_1\\lambda_1 = (30)(1.60) = 48$ m/s.',
    optionExplanations: [
      '96 m/s treats 60 Hz as the fundamental, but the spacing between resonances shows the fundamental is 30 Hz, below the range scanned.',
      'The resonances are 30 Hz apart, so $f_1 = 30$ Hz, and with $\\lambda_1 = 2L = 1.60$ m, $v = 48$ m/s.',
      '24 m/s uses $\\lambda_1 = L$, but the fundamental of a string fixed at both ends is half a wavelength long, so $\\lambda_1 = 2L$.',
      '72 m/s takes $\\lambda = L$ at 90 Hz, but 90 Hz is the third harmonic, with $\\lambda = 2L/3$.',
    ],
  },
  {
    type: 'mcq',
    topic: 'unit-1-waves-sound',
    question:
      'A tube resonates with sound at 450 Hz and at 750 Hz, with no resonance at any frequency between them. Which describes the tube?',
    options: [
      'Open at both ends, with a fundamental of 300 Hz',
      'Closed at one end, with a fundamental of 300 Hz',
      'Open at both ends, with a fundamental of 150 Hz',
      'Closed at one end, with a fundamental of 150 Hz',
    ],
    correctAnswer: 3,
    explanation:
      'For a tube open at both ends, neighboring resonances differ by $f_1$, so $f_1$ would be 300 Hz, but 450 Hz is not a whole-number multiple of 300 Hz. For a tube closed at one end only odd harmonics occur, so neighbors differ by $2f_1$: $f_1 = 150$ Hz, and 450 Hz and 750 Hz are the third and fifth harmonics.',
    optionExplanations: [
      'An open tube has all harmonics, so its resonances would be multiples of 300 Hz, but 450 Hz is not a multiple of 300 Hz.',
      'A closed tube\'s neighboring resonances differ by $2f_1$, so a 300 Hz difference means $f_1 = 150$ Hz, not 300 Hz.',
      'An open tube with $f_1 = 150$ Hz would also resonate at 600 Hz, between the two observed frequencies.',
      'Only odd harmonics occur in a tube closed at one end, so neighbors differ by $2f_1 = 300$ Hz: $f_1 = 150$ Hz, with 450 and 750 Hz as the 3rd and 5th harmonics.',
    ],
  },
  {
    type: 'mcq',
    topic: 'unit-1-waves-sound',
    question:
      'A soap film ($n = 1.33$) surrounded by air is lit at normal incidence by green light with a wavelength of 532 nm in air. What is the smallest thickness of the film for which the reflected green light is brightest?',
    options: ['133 nm', '200 nm', '100 nm', '266 nm'],
    correctAnswer: 2,
    explanation:
      'Reflection off the front surface (air to soap) has a half-wavelength phase shift; reflection off the back (soap to air) has none. Constructive interference then requires $2t = \\tfrac{1}{2}\\lambda_{film}$ for the thinnest film, so $t = \\lambda/(4n) = 532/(4 \\times 1.33) = 100$ nm.',
    optionExplanations: [
      '133 nm is a quarter of the wavelength in air; the path difference occurs inside the film, where the wavelength is $532/1.33 = 400$ nm.',
      '200 nm satisfies $2t = \\lambda_{film}$, which ignores the half-wavelength phase shift at the front surface; with that shift, this thickness gives a dark reflection.',
      'One reflection is phase shifted by half a wavelength, so the thinnest bright film has $2t = \\lambda_{film}/2$, giving $t = 532/(4 \\times 1.33) = 100$ nm.',
      '266 nm is half the wavelength in air; it neither uses the wavelength inside the film nor accounts for the phase shift.',
    ],
  },
  {
    type: 'mcq',
    topic: 'unit-1-waves-sound',
    question:
      'Laser light passes through a diffraction grating with 600 lines per millimeter, and the first-order bright spots appear at 22.0° from the central spot. The grating is replaced by one with 1200 lines per millimeter. At what angle do the first-order spots appear now? ($\\sin 22.0° = 0.375$)',
    options: ['44.0°', '11.0°', '22.0°', '48.6°'],
    correctAnswer: 3,
    explanation:
      'For the first grating $d = 1/600$ mm, so $\\lambda = d\\sin\\theta = (1.667 \\times 10^{-6})(0.375) \\approx 625$ nm. The new grating has $d = 8.33 \\times 10^{-7}$ m, so $\\sin\\theta = \\lambda/d = 0.750$ and $\\theta \\approx 48.6°$. Doubling the line density doubles $\\sin\\theta$, not $\\theta$.',
    optionExplanations: [
      '44.0° doubles the angle, but the grating equation $d\\sin\\theta = \\lambda$ doubles $\\sin\\theta$, which gives a larger angle when the angle is not small.',
      'More lines per millimeter means a smaller spacing $d$, which spreads the spots farther apart, not closer together.',
      'The wavelength is unchanged, but the spot positions depend on the line spacing as well; halving $d$ moves the spots outward.',
      '$\\lambda = (1/600\\,\\text{mm})(0.375) \\approx 625$ nm; with $d = 1/1200$ mm, $\\sin\\theta = 0.750$, so $\\theta \\approx 48.6°$.',
    ],
  },
  {
    type: 'mcq',
    topic: 'unit-1-waves-sound',
    question:
      'A single upward pulse travels along a light rope toward the point where the rope is tied to a much heavier rope. Which describes the pulses after the original pulse reaches the junction?',
    options: [
      'The reflected pulse is upright; the transmitted pulse is upright and slower.',
      'The reflected pulse is inverted; the transmitted pulse is inverted and slower.',
      'The reflected pulse is inverted; the transmitted pulse is upright and faster.',
      'The reflected pulse is inverted; the transmitted pulse is upright and slower.',
    ],
    correctAnswer: 3,
    explanation:
      'At a junction with a denser medium, the reflected pulse is inverted, as at a fixed end. The transmitted pulse keeps the orientation of the incoming pulse because the junction moves up as the pulse arrives. Waves travel more slowly on the heavier rope (greater mass per unit length) under the same tension.',
    optionExplanations: [
      'An upright reflection happens at a junction with a lighter medium; the heavy rope acts more like a fixed end, so the reflection is inverted.',
      'The junction is pulled upward by the arriving pulse, so the transmitted pulse starts upward, the same orientation as the original.',
      'Both ropes have the same tension, so the rope with more mass per unit length carries waves more slowly, not faster.',
      'The heavier rope inverts the reflection (like a fixed end), the transmitted pulse keeps its upward orientation, and the heavier rope carries waves more slowly.',
    ],
  },
  {
    type: 'mcq',
    topic: 'unit-1-waves-sound',
    stimulus:
      'Two snapshots of a sinusoidal transverse wave traveling in the $+x$ direction along a string are taken 0.020 s apart, less than one period. In the first snapshot, neighboring crests are at $x = 0.10$ m and $x = 0.50$ m. In the second snapshot, the crest that was at $x = 0.10$ m is at $x = 0.16$ m.',
    question: 'What is the frequency of the wave?',
    options: ['15 Hz', '7.5 Hz', '50 Hz', '20 Hz'],
    correctAnswer: 1,
    explanation:
      'The wavelength is the crest spacing, $0.50 - 0.10 = 0.40$ m. The crest moves 0.060 m in 0.020 s, so $v = 3.0$ m/s. Then $f = v/\\lambda = 3.0/0.40 = 7.5$ Hz.',
    optionExplanations: [
      '15 Hz uses half the crest spacing as the wavelength; neighboring crests are one full wavelength apart, 0.40 m.',
      'The crest moves 0.060 m in 0.020 s, so $v = 3.0$ m/s, and with $\\lambda = 0.40$ m, $f = v/\\lambda = 7.5$ Hz.',
      '50 Hz treats the 0.020 s between snapshots as the period, but the crest moved only a fraction of a wavelength in that time.',
      '20 Hz divides the wavelength by the 0.020 s between snapshots, but in that time the crest moved only 0.060 m, not a full wavelength.',
    ],
  },

  /* ---- U15 Modern Physics (5) ---- */
  {
    type: 'mcq',
    topic: 'unit-7-modern-physics',
    stimulus: PHOTOELECTRIC,
    question: 'What is the work function of the metal?',
    options: ['2.5 eV', '0.20 eV', '2.3 eV', '3.7 eV'],
    correctAnswer: 2,
    explanation:
      'The maximum kinetic energy is $eV_s = hf - \\phi$. Using the first row, $\\phi = hf - eV_s = (4.14 \\times 10^{-15})(6.0 \\times 10^{14}) - 0.20 = 2.48 - 0.20 \\approx 2.3$ eV. The other rows give the same value, and the slope of the data, about $4.1 \\times 10^{-15}$ V/Hz, matches $h/e$.',
    optionExplanations: [
      '2.5 eV is the photon energy at $6.0 \\times 10^{14}$ Hz; the electrons leave with 0.20 eV of it, so the work function is less than that.',
      '0.20 eV is the maximum kinetic energy of the electrons at the lowest frequency, not the energy needed to free them.',
      '$\\phi = hf - eV_s = 2.48 - 0.20 \\approx 2.3$ eV, and every row of the table gives the same result.',
      '3.7 eV is the photon energy at $9.0 \\times 10^{14}$ Hz, which still includes the 1.45 eV of kinetic energy the electrons carry away.',
    ],
  },
  {
    type: 'mcq',
    topic: 'unit-7-modern-physics',
    stimulus: PHOTOELECTRIC,
    question: 'Light with a wavelength of 400 nm shines on the same metal. What is the maximum kinetic energy of the emitted electrons?',
    options: ['3.1 eV', '0.80 eV', '5.4 eV', '0 eV'],
    correctAnswer: 1,
    explanation:
      'Each photon carries $E = hc/\\lambda = 1240/400 = 3.10$ eV. With the work function of about 2.3 eV from the data, $K_{max} = 3.10 - 2.3 \\approx 0.80$ eV.',
    optionExplanations: [
      '3.1 eV is the photon energy; the electron must use about 2.3 eV of it to escape the metal.',
      '$E = 1240/400 = 3.10$ eV, and subtracting the 2.3 eV work function leaves $K_{max} \\approx 0.80$ eV.',
      '5.4 eV adds the work function to the photon energy instead of subtracting it.',
      '400 nm light has $f = 7.5 \\times 10^{14}$ Hz, above the threshold of about $5.5 \\times 10^{14}$ Hz, so electrons are emitted.',
    ],
  },
  {
    type: 'mcq',
    topic: 'unit-7-modern-physics',
    question:
      'A gas of atoms, all initially in the ground state, has energy levels of $-10.0$ eV (ground state), $-6.0$ eV, $-4.0$ eV and $-1.0$ eV. A beam of electrons, each with 5.0 eV of kinetic energy, passes through the gas. Which photon energies can the gas emit as a result?',
    options: [
      '1.0 eV and 4.0 eV',
      '4.0 eV only',
      '2.0 eV, 4.0 eV and 6.0 eV',
      'None, since 5.0 eV matches no level spacing',
    ],
    correctAnswer: 1,
    explanation:
      'A colliding electron can give up any part of its kinetic energy, so it can raise an atom from $-10.0$ eV to $-6.0$ eV (4.0 eV) but not to $-4.0$ eV (6.0 eV needed). Atoms in the $-6.0$ eV level can only return to the ground state, emitting 4.0 eV photons.',
    optionExplanations: [
      'The 1.0 eV the electron keeps stays with the electron as kinetic energy; it is not absorbed by the atom, so no 1.0 eV photon is emitted.',
      'The 5.0 eV electrons can supply the 4.0 eV needed to reach $-6.0$ eV but not the 6.0 eV needed for $-4.0$ eV, so only 4.0 eV photons follow.',
      'Emission at 2.0 eV and 6.0 eV requires atoms in the $-4.0$ eV level, which needs 6.0 eV of excitation, more than an electron carries.',
      'An exact match is required when a photon is absorbed, but a colliding electron can transfer part of its energy and keep the rest.',
    ],
  },
  {
    type: 'mcq',
    topic: 'unit-7-modern-physics',
    question:
      'The mass of a proton is 1.00728 u, the mass of a neutron is 1.00866 u, and the mass of a deuteron (a nucleus of one proton and one neutron) is 2.01355 u. One atomic mass unit corresponds to 931.5 MeV. What is the minimum energy needed to separate a deuteron into a free proton and a free neutron?',
    options: ['1.1 MeV', '2.2 MeV', '940 MeV', '1880 MeV'],
    correctAnswer: 1,
    explanation:
      'The separated particles have more mass than the deuteron: $1.00728 + 1.00866 - 2.01355 = 0.00239$ u. The energy needed is this mass difference times $c^2$: $0.00239 \\times 931.5 \\approx 2.2$ MeV, the deuteron\'s binding energy.',
    optionExplanations: [
      '1.1 MeV is the binding energy per nucleon; separating the deuteron requires the whole binding energy.',
      'The free particles have 0.00239 u more mass than the deuteron, and $0.00239 \\times 931.5 \\approx 2.2$ MeV must be supplied to create it.',
      '940 MeV is roughly the rest energy of one nucleon; none of the rest energy of the particles is used up in separating them.',
      '1880 MeV is roughly the rest energy of the whole deuteron; only the mass difference, not the total mass, must be supplied.',
    ],
  },
  {
    type: 'mcq',
    topic: 'unit-7-modern-physics',
    stimulus:
      'The table gives the activity of a sample of a single radioactive isotope, measured every 3.0 hours.\n\n| Time (h) | Activity (Bq) |\n|---|---|\n| 0 | 800 |\n| 3.0 | 566 |\n| 6.0 | 400 |\n| 9.0 | 283 |\n| 12.0 | 200 |',
    question: 'If the measurements continue, what activity will the sample have at $t = 30$ h?',
    options: ['50 Bq', '25 Bq', '13 Bq', '0 Bq'],
    correctAnswer: 1,
    explanation:
      'The activity halves every 6.0 h (800 to 400 to 200), so the half-life is 6.0 h. Thirty hours is five half-lives, and $800/2^5 = 25$ Bq.',
    optionExplanations: [
      '50 Bq is the activity after four half-lives, at $t = 24$ h.',
      'The activity halves every 6.0 h, and 30 h is five half-lives: $800/2^5 = 25$ Bq.',
      'About 13 Bq would follow six half-lives, which uses a half-life of 5.0 h instead of the 6.0 h shown by the data.',
      '0 Bq comes from extending a straight line through the data, but radioactive decay is exponential and never reaches zero in a fixed time.',
    ],
  },
]
