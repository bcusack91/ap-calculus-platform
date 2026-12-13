// AP Physics 1: Algebra-Based Free-Response Questions
// Built to the 2025+ exam: four typed FRQs per exam, 95 minutes, 40 points.
//   Mathematical Routines (MR) 10 · Translation Between Representations (TBR) 12
//   Experimental Design and Analysis (LAB) 10 · Qualitative/Quantitative Translation (QQT) 8
// Four questions per type (four complete exams) and two questions per unit.
// Units follow the 2024-25 CED:
// 1 Kinematics, 2 Force and Translational Dynamics, 3 Work, Energy, and Power,
// 4 Linear Momentum, 5 Torque and Rotational Dynamics, 6 Energy and Momentum of
// Rotating Systems, 7 Oscillations, 8 Fluids.
// Every rubric line is worth one point, as on the official scoring guidelines.

import { shuffleArray } from '@/lib/shuffle-options'

export interface FRQRubricItem {
  points: number
  description: string
  keywords: string[]
}

export interface FRQPart {
  label: string
  prompt: string
  maxPoints: number
  rubric: FRQRubricItem[]
  sampleAnswer: string
}

export type Physics1FRQType = 'mr' | 'tbr' | 'lab' | 'qqt'

/** Exam order, labels, points, and suggested minutes for the four real FRQ types. */
export const PHYSICS1_FRQ_TYPES: { type: Physics1FRQType; label: string; short: string; points: number; minutes: number }[] = [
  { type: 'mr', label: 'Mathematical Routines', short: 'MR', points: 10, minutes: 20 },
  { type: 'tbr', label: 'Translation Between Representations', short: 'TBR', points: 12, minutes: 25 },
  { type: 'lab', label: 'Experimental Design and Analysis', short: 'LAB', points: 10, minutes: 30 },
  { type: 'qqt', label: 'Qualitative/Quantitative Translation', short: 'QQT', points: 8, minutes: 20 },
]

export interface Physics1FRQ {
  id: string
  type: Physics1FRQType
  unit: number
  title: string
  prompt: string
  parts: FRQPart[]
  totalPoints: number
  timeRecommendation: string
  calculatorAllowed: boolean
  dataTableHtml?: string
}

const physics1FRQs: Physics1FRQ[] = [
  // =========================================================================
  // MR 1 — Collision through a spring bumper (Units 3 and 4)
  // =========================================================================
  {
    id: 'phys1-frq-mr-1',
    type: 'mr',
    unit: 4,
    title: 'Mathematical Routines: Carts Colliding Through a Spring Bumper',
    prompt:
      'Cart A of mass $m_A = 2.0$ kg moves to the right at $3.0$ m/s along a level, frictionless track toward cart B of mass $m_B = 4.0$ kg, which is at rest. Cart B has an ideal spring bumper of negligible mass and spring constant $k = 1200$ N/m attached to its left side. The carts interact only through the spring, and the collision is elastic. Take the system to be both carts and the spring.',
    totalPoints: 10,
    timeRecommendation: '~20 minutes',
    calculatorAllowed: true,
    parts: [
      {
        label: '(a)',
        prompt:
          'At the instant the spring is maximally compressed, the two carts have the same velocity. Calculate that common velocity.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description:
              'Uses conservation of momentum for the two-cart system: $m_A v_{A0} = (m_A + m_B) v$.',
            keywords: ['momentum', '2(3)', '6 = 6v', 'm_a v'],
          },
          {
            points: 1,
            description: 'Correct answer with units and direction: $v = 1.0$ m/s to the right.',
            keywords: ['1.0 m/s', '1 m/s', 'v = 1'],
          },
        ],
        sampleAnswer:
          'No net external horizontal force acts on the system, so momentum is conserved:\n\n$m_A v_{A0} = (m_A + m_B) v \\Rightarrow (2.0)(3.0) = (6.0) v \\Rightarrow v = 1.0$ m/s, to the right.',
      },
      {
        label: '(b)',
        prompt: 'Calculate the maximum compression of the spring.',
        maxPoints: 3,
        rubric: [
          {
            points: 1,
            description:
              'Uses conservation of energy: the initial kinetic energy equals the kinetic energy at maximum compression plus the spring potential energy, $\\tfrac{1}{2}m_A v_{A0}^2 = \\tfrac{1}{2}(m_A + m_B)v^2 + \\tfrac{1}{2}kx^2$.',
            keywords: ['conservation of energy', 'energy is conserved', 'spring potential', '1/2kx', '1/2 kx'],
          },
          {
            points: 1,
            description:
              'Correct kinetic energies: 9.0 J initially and 3.0 J at maximum compression, so the spring stores 6.0 J.',
            keywords: ['9 j', '9.0 j', '6 j', '6.0 j'],
          },
          {
            points: 1,
            description: 'Correct answer with units: $x = \\sqrt{2(6.0)/1200} = 0.10$ m.',
            keywords: ['0.10 m', '0.1 m', '10 cm'],
          },
        ],
        sampleAnswer:
          'Mechanical energy is conserved because the spring is ideal and the track is frictionless.\n\n$K_0 = \\tfrac{1}{2}(2.0)(3.0)^2 = 9.0$ J. At maximum compression, $K = \\tfrac{1}{2}(6.0)(1.0)^2 = 3.0$ J.\n\nSo $U_s = \\tfrac{1}{2}kx^2 = 9.0 - 3.0 = 6.0$ J, and $x = \\sqrt{2(6.0)/1200} = \\sqrt{0.010} = 0.10$ m.',
      },
      {
        label: '(c)',
        prompt:
          'Calculate the velocity of each cart after the carts separate. Indicate the direction of each.',
        maxPoints: 3,
        rubric: [
          {
            points: 1,
            description:
              'Writes a momentum equation for the separated carts: $(2.0)(3.0) = 2.0\\,v_A + 4.0\\,v_B$.',
            keywords: ['momentum', '6 = 2v', '2v_a + 4v_b'],
          },
          {
            points: 1,
            description:
              'Writes a kinetic energy equation (elastic) or uses the reversal of relative velocity, $v_B - v_A = 3.0$ m/s.',
            keywords: ['kinetic energy', 'elastic', 'relative velocity', '9 = '],
          },
          {
            points: 1,
            description:
              'Correct answers: cart A moves at 1.0 m/s to the left ($v_A = -1.0$ m/s) and cart B at 2.0 m/s to the right.',
            keywords: ['-1.0 m/s', '-1 m/s', '1 m/s to the left', '1.0 m/s to the left', '2.0 m/s', '2 m/s'],
          },
        ],
        sampleAnswer:
          'Momentum: $6.0 = 2.0\\,v_A + 4.0\\,v_B$.\n\nFor an elastic collision the relative velocity reverses: $v_B - v_A = 3.0$ m/s, so $v_B = v_A + 3.0$.\n\nSubstituting: $6.0 = 2.0\\,v_A + 4.0\\,v_A + 12.0$, so $v_A = -1.0$ m/s and $v_B = 2.0$ m/s.\n\nCart A moves 1.0 m/s to the left; cart B moves 2.0 m/s to the right. Check: $K = \\tfrac{1}{2}(2)(1)^2 + \\tfrac{1}{2}(4)(2)^2 = 9.0$ J, as required.',
      },
      {
        label: '(d)',
        prompt:
          'The bumper is replaced with a stiffer ideal spring, and the experiment is repeated with the same initial velocities. Indicate whether the maximum magnitude of the force exerted on cart B by the spring is greater than, less than, or equal to the value in the original collision. Justify your answer.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description: 'Indicates that the maximum force is greater.',
            keywords: ['greater', 'increase', 'larger'],
          },
          {
            points: 1,
            description:
              'Justifies: the energy stored at maximum compression is still 6.0 J (the common velocity is unchanged), so $\\tfrac{1}{2}kx^2$ is fixed; a larger $k$ gives a smaller $x$, but $F = kx = \\sqrt{2kU_s}$ grows with $k$.',
            keywords: ['same energy', '6 j', 'smaller compression', 'sqrt(2ku', 'kx'],
          },
        ],
        sampleAnswer:
          'Greater. The common velocity at maximum compression is still 1.0 m/s, so the spring still stores $U_s = 6.0$ J. From $U_s = \\tfrac{1}{2}kx^2$, the stiffer spring compresses less, but the force at maximum compression is $F = kx = \\sqrt{2kU_s}$, which increases as $k$ increases.',
      },
    ],
  },

  // =========================================================================
  // MR 2 — Submerged block held by a string (Unit 8: Fluids)
  // =========================================================================
  {
    id: 'phys1-frq-mr-2',
    type: 'mr',
    unit: 8,
    title: 'Mathematical Routines: A Submerged Block Held by a String',
    prompt:
      'A solid wooden block of volume $V = 2.0 \\times 10^{-3}$ m³ and uniform density $\\rho_b = 600$ kg/m³ is held completely under water (density $\\rho_w = 1000$ kg/m³) by a light string tied to the bottom of a tank. The block is at rest. Use $g = 10$ m/s².',
    totalPoints: 10,
    timeRecommendation: '~20 minutes',
    calculatorAllowed: true,
    parts: [
      {
        label: '(a)',
        prompt:
          'Describe the free-body diagram of the block: identify every force exerted on it, its direction, and how the lengths of the force arrows compare.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description:
              'Three forces and no others: the gravitational force (weight) downward, the buoyant force upward, and the tension from the string downward.',
            keywords: ['tension down', 'tension downward', 'string pulls down', 'buoyant force up', 'buoyant up'],
          },
          {
            points: 1,
            description:
              'The upward buoyant-force arrow is longer than the weight arrow, and its length equals the sum of the weight and tension arrows.',
            keywords: ['sum of', 'longer', 'equals the weight plus', 'larger than the weight'],
          },
        ],
        sampleAnswer:
          'Three forces act on the block: the gravitational force $mg$ downward, the tension $T$ from the string downward, and the buoyant force $F_B$ upward. The block is in equilibrium, so the buoyant-force arrow is the longest, equal in length to the weight arrow plus the tension arrow.',
      },
      {
        label: '(b)',
        prompt: 'Calculate the magnitude of the buoyant force exerted on the block.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description:
              'Uses Archimedes\u2019 principle with the full block volume submerged: $F_B = \\rho_w V g$.',
            keywords: ['archimedes', 'displaced', 'rho_w v g', 'ρvg', 'rho v g'],
          },
          {
            points: 1,
            description: 'Correct answer with units: $F_B = (1000)(2.0 \\times 10^{-3})(10) = 20$ N.',
            keywords: ['20 n', '20.0 n'],
          },
        ],
        sampleAnswer:
          'The block displaces its full volume of water: $F_B = \\rho_w V g = (1000)(2.0 \\times 10^{-3})(10) = 20$ N.',
      },
      {
        label: '(c)',
        prompt:
          'Derive an expression for the tension in the string in terms of $\\rho_w$, $\\rho_b$, $V$, and $g$. Then calculate its value.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description:
              'Applies Newton\u2019s second law with zero acceleration, $F_B - mg - T = 0$, with $m = \\rho_b V$, giving $T = (\\rho_w - \\rho_b)Vg$.',
            keywords: ['(rho_w - rho_b)', '(ρw − ρb)', '(ρw - ρb)', 'fb - mg', 'f_b - mg', 'equilibrium'],
          },
          {
            points: 1,
            description: 'Correct value with units: $T = 20 - 12 = 8.0$ N.',
            keywords: ['8 n', '8.0 n'],
          },
        ],
        sampleAnswer:
          'Equilibrium: $F_B - mg - T = 0$, with $F_B = \\rho_w V g$ and $m = \\rho_b V$.\n\n$T = \\rho_w V g - \\rho_b V g = (\\rho_w - \\rho_b) V g$.\n\n$T = (1000 - 600)(2.0 \\times 10^{-3})(10) = 8.0$ N. (The weight is $mg = 12$ N.)',
      },
      {
        label: '(d)',
        prompt:
          'The string is cut. Calculate the magnitude and direction of the acceleration of the block immediately after the string is cut. Neglect drag and the motion of the water.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description:
              'Net force is $F_B - mg = 8.0$ N upward, with $m = \\rho_b V = 1.2$ kg.',
            keywords: ['1.2 kg', 'net force', '8 n'],
          },
          {
            points: 1,
            description: 'Correct answer with units and direction: $a = 8.0/1.2 \\approx 6.7$ m/s² upward.',
            keywords: ['6.7', '6.67', '20/3'],
          },
        ],
        sampleAnswer:
          'Once the tension is gone, $F_{net} = F_B - mg = 20 - 12 = 8.0$ N upward. The mass is $m = \\rho_b V = (600)(2.0 \\times 10^{-3}) = 1.2$ kg.\n\n$a = F_{net}/m = 8.0/1.2 \\approx 6.7$ m/s², directed upward.',
      },
      {
        label: '(e)',
        prompt:
          'The block rises and eventually floats at rest at the surface. Calculate the fraction of the block\u2019s volume that is below the water surface.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description:
              'Sets the buoyant force equal to the weight for a floating object: $\\rho_w V_{sub} g = \\rho_b V g$.',
            keywords: ['buoyant force equals', 'equals the weight', 'f_b = mg', 'fb = mg', 'v_sub'],
          },
          {
            points: 1,
            description: 'Correct answer: $V_{sub}/V = \\rho_b/\\rho_w = 0.60$ (60%).',
            keywords: ['0.6', '60%', '60 %', '3/5'],
          },
        ],
        sampleAnswer:
          'Floating at rest, $F_B = mg$: $\\rho_w V_{sub} g = \\rho_b V g$.\n\n$\\dfrac{V_{sub}}{V} = \\dfrac{\\rho_b}{\\rho_w} = \\dfrac{600}{1000} = 0.60$, so 60% of the block is under water.',
      },
    ],
  },

  // =========================================================================
  // TBR 1 — Horizontal block-spring oscillator (Units 3 and 7)
  // =========================================================================
  {
    id: 'phys1-frq-tbr-1',
    type: 'tbr',
    unit: 7,
    title: 'Translation Between Representations: A Block-Spring Oscillator',
    prompt:
      'A block of mass $m = 0.50$ kg rests on a horizontal, frictionless surface and is attached to an ideal spring of spring constant $k = 50$ N/m. The block is pulled to position $x = +A$, where $A = 0.20$ m, and released from rest at time $t = 0$. Position $x = 0$ is the equilibrium position. The system is the block and the spring.',
    totalPoints: 12,
    timeRecommendation: '~25 minutes',
    calculatorAllowed: true,
    parts: [
      {
        label: '(a)',
        prompt:
          'Describe energy bar charts for the system at three positions: $x = +A$, $x = 0$, and $x = +A/2$. For each, give the kinetic energy $K$ and the spring potential energy $U_s$ as fractions of the total mechanical energy $E$.',
        maxPoints: 3,
        rubric: [
          {
            points: 1,
            description: 'At $x = +A$: all spring potential energy, $U_s = E$ and $K = 0$.',
            keywords: ['all spring', 'k = 0 at', 'u_s = e', 'us = e', 'only spring'],
          },
          {
            points: 1,
            description: 'At $x = 0$: all kinetic energy, $K = E$ and $U_s = 0$.',
            keywords: ['all kinetic', 'k = e', 'only kinetic', 'us = 0', 'u_s = 0'],
          },
          {
            points: 1,
            description:
              'At $x = +A/2$: $U_s = E/4$ and $K = 3E/4$ (because $U_s \\propto x^2$); all three charts have the same total height.',
            keywords: ['1/4', '3/4', 'one quarter', 'one-fourth', 'three quarters'],
          },
        ],
        sampleAnswer:
          'Total energy: $E = \\tfrac{1}{2}kA^2 = \\tfrac{1}{2}(50)(0.20)^2 = 1.0$ J, the same total height in every chart.\n\n- $x = +A$: $U_s = E$ (1.0 J), $K = 0$.\n- $x = 0$: $K = E$ (1.0 J), $U_s = 0$.\n- $x = +A/2$: $U_s = \\tfrac{1}{2}k(A/2)^2 = E/4$ (0.25 J), so $K = 3E/4$ (0.75 J).',
      },
      {
        label: '(b)',
        prompt:
          'Derive an expression for the speed of the block at $x = +A/2$ in terms of $k$, $m$, and $A$. Then calculate its value.',
        maxPoints: 3,
        rubric: [
          {
            points: 1,
            description: 'Starts from conservation of mechanical energy for the block-spring system.',
            keywords: ['conservation of energy', 'energy is conserved', 'mechanical energy'],
          },
          {
            points: 1,
            description:
              'Correct energy equation: $\\tfrac{1}{2}kA^2 = \\tfrac{1}{2}k(A/2)^2 + \\tfrac{1}{2}mv^2$.',
            keywords: ['(a/2)', 'a/2)^2', 'a^2/4', 'ka^2/4'],
          },
          {
            points: 1,
            description:
              'Correct expression and value: $v = \\tfrac{\\sqrt{3}}{2}A\\sqrt{k/m} \\approx 1.7$ m/s.',
            keywords: ['sqrt(3)', '√3', '1.73', '1.7 m/s'],
          },
        ],
        sampleAnswer:
          'Mechanical energy is conserved (no friction):\n\n$\\tfrac{1}{2}kA^2 = \\tfrac{1}{2}k\\left(\\tfrac{A}{2}\\right)^2 + \\tfrac{1}{2}mv^2 \\Rightarrow mv^2 = \\tfrac{3}{4}kA^2$\n\n$v = \\dfrac{\\sqrt{3}}{2}A\\sqrt{\\dfrac{k}{m}} = \\dfrac{\\sqrt{3}}{2}(0.20)\\sqrt{100} = \\sqrt{3} \\approx 1.7$ m/s.',
      },
      {
        label: '(c)',
        prompt:
          'Describe graphs of the block\u2019s position $x$ and velocity $v_x$ as functions of time from $t = 0$ to $t = T$, where $T$ is the period. Give the numerical value of $T$ and the values of the maximum position and maximum velocity on the axes.',
        maxPoints: 3,
        rubric: [
          {
            points: 1,
            description:
              'Position: a cosine curve starting at $+A = 0.20$ m, reaching $-A$ at $T/2$ and returning to $+A$ at $T$.',
            keywords: ['cosine', 'starts at +a', 'starts at 0.20', 'starts at a maximum'],
          },
          {
            points: 1,
            description:
              'Velocity: starts at zero and first becomes negative (a negative sine curve), with extreme values $\\pm A\\sqrt{k/m} = \\pm 2.0$ m/s at $T/4$ and $3T/4$.',
            keywords: ['negative sine', '-sine', 'starts at zero', 'starts at 0', '2.0 m/s', '2 m/s'],
          },
          {
            points: 1,
            description: 'Correct period: $T = 2\\pi\\sqrt{m/k} \\approx 0.63$ s.',
            keywords: ['0.63', '0.628', '0.2π', '0.2pi'],
          },
        ],
        sampleAnswer:
          '$T = 2\\pi\\sqrt{m/k} = 2\\pi\\sqrt{0.50/50} = 0.2\\pi \\approx 0.63$ s.\n\nPosition: $x(t) = A\\cos(2\\pi t/T)$, a cosine curve that starts at $+0.20$ m, crosses zero at $T/4$, reaches $-0.20$ m at $T/2$, and returns to $+0.20$ m at $T$.\n\nVelocity: $v_x$ starts at zero, becomes negative (the block moves toward equilibrium), reaches $-2.0$ m/s at $T/4$, returns to zero at $T/2$, reaches $+2.0$ m/s at $3T/4$, and returns to zero at $T$. The maximum speed is $A\\sqrt{k/m} = (0.20)(10) = 2.0$ m/s.',
      },
      {
        label: '(d)',
        prompt:
          'The block is replaced by one of mass $4m$, and it is again released from rest at $x = +A$. Indicate how the new period and the new maximum speed compare with the original values (give the factor for each). Justify each answer using the equations for the period and the maximum speed.',
        maxPoints: 3,
        rubric: [
          {
            points: 1,
            description: 'The period doubles (to about 1.3 s).',
            keywords: ['period doubles', 'twice the period', 'doubles', '1.26', '1.3 s'],
          },
          {
            points: 1,
            description: 'The maximum speed is halved (to 1.0 m/s).',
            keywords: ['halved', 'half', '1.0 m/s', '1 m/s'],
          },
          {
            points: 1,
            description:
              'Justification from functional dependence: $T \\propto \\sqrt{m}$ and $v_{max} = A\\sqrt{k/m} \\propto 1/\\sqrt{m}$; the stored energy $\\tfrac{1}{2}kA^2$ is unchanged, so four times the mass moves at half the speed.',
            keywords: ['square root', 'sqrt(m', '√m', 'same energy', 'proportional'],
          },
        ],
        sampleAnswer:
          'Period: $T = 2\\pi\\sqrt{m/k} \\propto \\sqrt{m}$, so with $4m$ the period doubles to about 1.26 s.\n\nMaximum speed: the total energy $\\tfrac{1}{2}kA^2 = 1.0$ J is unchanged because $A$ and $k$ are unchanged. At equilibrium $\\tfrac{1}{2}(4m)v_{max}^2 = \\tfrac{1}{2}kA^2$, so $v_{max} = A\\sqrt{k/(4m)}$, half the original: 1.0 m/s.',
      },
    ],
  },

  // =========================================================================
  // TBR 2 — Block hanging from a disk pulley (Units 5 and 6)
  // =========================================================================
  {
    id: 'phys1-frq-tbr-2',
    type: 'tbr',
    unit: 5,
    title: 'Translation Between Representations: A Block Unwinding a Disk Pulley',
    prompt:
      'A uniform solid disk of mass $M$ and radius $R$ is free to rotate without friction about a fixed horizontal axle through its center. Its rotational inertia is $I = \\tfrac{1}{2}MR^2$. A light string is wrapped around the rim of the disk, and a block of mass $m$ hangs from the free end of the string. The block is released from rest, and the string does not slip on the disk.',
    totalPoints: 12,
    timeRecommendation: '~25 minutes',
    calculatorAllowed: true,
    parts: [
      {
        label: '(a)',
        prompt:
          'Describe (i) a free-body diagram for the block and (ii) a force diagram for the disk, showing where each force on the disk is applied. Indicate how the tension compares with the block\u2019s weight.',
        maxPoints: 3,
        rubric: [
          {
            points: 1,
            description: 'Block: weight $mg$ downward and tension $T$ upward, with no other forces.',
            keywords: ['tension up', 'tension upward', 'weight down', 'mg down'],
          },
          {
            points: 1,
            description: 'The tension arrow on the block is shorter than the weight arrow ($T < mg$) because the block accelerates downward.',
            keywords: ['t < mg', 'less than mg', 'less than the weight', 'shorter'],
          },
          {
            points: 1,
            description:
              'Disk: the tension acts downward at the rim, tangent to the disk, a distance $R$ from the axle; the disk\u2019s weight and the axle force act at the center (and produce no torque).',
            keywords: ['at the rim', 'at the edge', 'tangent', 'at the center', 'axle force'],
          },
        ],
        sampleAnswer:
          '(i) Block: the gravitational force $mg$ points down and the string tension $T$ points up. Since the block accelerates downward, the $T$ arrow is shorter than the $mg$ arrow.\n\n(ii) Disk: the string tension $T$ acts straight down at the edge of the disk, tangent to the rim, a distance $R$ from the axle. The disk\u2019s weight $Mg$ acts down at the center and the axle force acts up at the center; these pass through the axle and exert no torque.',
      },
      {
        label: '(b)',
        prompt:
          'Derive an expression for the magnitude of the acceleration $a$ of the block in terms of $m$, $M$, and $g$.',
        maxPoints: 4,
        rubric: [
          {
            points: 1,
            description: 'Newton\u2019s second law for the block: $mg - T = ma$.',
            keywords: ['mg - t = ma', 'mg − t = ma', 'mg-t=ma'],
          },
          {
            points: 1,
            description: 'Rotational form of Newton\u2019s second law for the disk: $TR = I\\alpha$.',
            keywords: ['tr = iα', 'tr = i alpha', 'torque', 'τ = iα'],
          },
          {
            points: 1,
            description: 'No-slip condition relating the motions: $a = \\alpha R$.',
            keywords: ['a = αr', 'a = alpha r', 'a = rα', 'no slip', 'does not slip'],
          },
          {
            points: 1,
            description: 'Correct expression: $a = \\dfrac{mg}{m + M/2} = \\dfrac{2mg}{2m + M}$.',
            keywords: ['m + m/2', '2mg/(2m + m)', '2mg/(2m+m)', 'mg/(m + m/2)', 'mg/(m+m/2)'],
          },
        ],
        sampleAnswer:
          'Block: $mg - T = ma$.\n\nDisk: $\\tau = TR = I\\alpha = \\tfrac{1}{2}MR^2 \\alpha$.\n\nNo slipping: $a = \\alpha R$, so $TR = \\tfrac{1}{2}MR^2(a/R)$, giving $T = \\tfrac{1}{2}Ma$.\n\nThen $mg - \\tfrac{1}{2}Ma = ma$, so $a = \\dfrac{mg}{m + M/2} = \\dfrac{2mg}{2m + M}$.',
      },
      {
        label: '(c)',
        prompt:
          'In one trial, $m = 2.0$ kg, $M = 4.0$ kg, and $R = 0.10$ m. Use $g = 10$ m/s². Describe a graph of the angular velocity $\\omega$ of the disk as a function of time from $t = 0$ to $t = 0.80$ s, including the value of $\\omega$ at $t = 0.80$ s, and state the physical meaning of the slope.',
        maxPoints: 3,
        rubric: [
          {
            points: 1,
            description: 'Calculates $a = 20/(2.0 + 2.0) = 5.0$ m/s² and $\\alpha = a/R = 50$ rad/s².',
            keywords: ['50 rad/s', '5.0 m/s', '5 m/s'],
          },
          {
            points: 1,
            description: 'The graph is a straight line through the origin, reaching $\\omega = 40$ rad/s at $t = 0.80$ s.',
            keywords: ['40 rad/s', 'straight line', 'through the origin', 'linear'],
          },
          {
            points: 1,
            description: 'The slope of the graph is the angular acceleration of the disk (constant, 50 rad/s²).',
            keywords: ['slope is the angular acceleration', 'slope = α', 'slope equals the angular acceleration', 'angular acceleration'],
          },
        ],
        sampleAnswer:
          '$a = \\dfrac{mg}{m + M/2} = \\dfrac{(2.0)(10)}{2.0 + 2.0} = 5.0$ m/s², so $\\alpha = a/R = 5.0/0.10 = 50$ rad/s².\n\nThe disk starts from rest with constant $\\alpha$, so $\\omega(t) = \\alpha t$: a straight line through the origin, reaching $\\omega = (50)(0.80) = 40$ rad/s at $t = 0.80$ s. (In that time the block falls $\\tfrac{1}{2}(5.0)(0.80)^2 = 1.6$ m.) The slope of the line is the angular acceleration, 50 rad/s².',
      },
      {
        label: '(d)',
        prompt:
          'A student claims: "If the disk is replaced by a thin ring (hoop) of the same mass and radius, $I = MR^2$, the block will accelerate faster because more of the mass is at the rim, where the string pulls." Evaluate the claim using your derivation from part (b).',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description: 'States the claim is incorrect: the block accelerates more slowly with the hoop.',
            keywords: ['incorrect', 'smaller acceleration', 'slower', 'decreases', 'less acceleration'],
          },
          {
            points: 1,
            description:
              'Reasoning from the derivation: a larger rotational inertia gives $TR = MR^2\\alpha$, so $a = mg/(m + M) \\approx 3.3$ m/s², smaller than with the disk; more inertia means more of the gravitational energy goes into rotation.',
            keywords: ['mg/(m + m)', 'mg/(m+m)', '3.3', 'larger rotational inertia', 'greater rotational inertia'],
          },
        ],
        sampleAnswer:
          'The claim is incorrect. Repeating the derivation with $I = MR^2$ gives $T = Ma$ and $a = \\dfrac{mg}{m + M}$. With the numbers from part (c), $a = 20/6.0 \\approx 3.3$ m/s², less than 5.0 m/s². Placing the mass at the rim increases the rotational inertia, so the same torque produces a smaller angular acceleration, and the block accelerates more slowly.',
      },
    ],
  },

  // =========================================================================
  // LAB 1 — Density of an unknown liquid from buoyant force (Unit 8: Fluids)
  // =========================================================================
  {
    id: 'phys1-frq-lab-1',
    type: 'lab',
    unit: 8,
    title: 'Experimental Design and Analysis: Density of an Unknown Liquid',
    prompt:
      'Students want to determine the density $\\rho_L$ of an unknown liquid. They have a metal cylinder with a hook on top and a uniform cross-sectional area $A = 4.0 \\times 10^{-4}$ m², a force sensor that can hang vertically from a stand, a tall beaker of the liquid, a lab jack that raises and lowers the beaker, and a meterstick. The cylinder is denser than the liquid. Use $g = 9.8$ m/s².',
    totalPoints: 10,
    timeRecommendation: '~30 minutes',
    calculatorAllowed: true,
    dataTableHtml:
      '<table><tr><th>Submerged depth d (m)</th><td>0.020</td><td>0.040</td><td>0.060</td><td>0.080</td><td>0.100</td></tr><tr><th>Force sensor reading F (N)</th><td>5.91</td><td>5.80</td><td>5.72</td><td>5.63</td><td>5.52</td></tr></table>',
    parts: [
      {
        label: '(a)',
        prompt:
          'Describe a procedure the students could use to collect data that would allow them to determine $\\rho_L$. Include enough detail that another student could repeat it.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description:
              'Hangs the cylinder from the force sensor, raises the beaker so the cylinder is partially submerged (not touching the bottom or sides), and records the force reading and the submerged depth measured with the meterstick.',
            keywords: ['force sensor', 'submerged depth', 'depth', 'reading'],
          },
          {
            points: 1,
            description:
              'Reduces experimental uncertainty: measures at several different depths and/or repeats each measurement and averages.',
            keywords: ['different depths', 'several depths', 'repeat', 'average', 'multiple'],
          },
        ],
        sampleAnswer:
          '1. Hang the cylinder from the force sensor and record the reading with the cylinder in air.\n2. Raise the beaker with the lab jack until the bottom 2 cm of the cylinder is submerged, keeping the cylinder from touching the beaker. Measure the submerged depth $d$ with the meterstick and record the force sensor reading $F$.\n3. Raise the beaker to increase $d$ in steps of about 2 cm, recording $d$ and $F$ each time, up to 10 cm.\n4. Repeat the whole set three times and average the readings at each depth.',
      },
      {
        label: '(b)',
        prompt:
          'Derive an equation for the force sensor reading $F$ in terms of the cylinder\u2019s weight $W$, $\\rho_L$, $A$, $d$, and $g$. Then describe how a graph of the data could be used to find $\\rho_L$.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description:
              'Equilibrium of the cylinder with the buoyant force equal to the weight of displaced liquid: $F + \\rho_L A d g = W$, so $F = W - \\rho_L g A d$.',
            keywords: ['w - ρ', 'w - rho', 'mg - ρ', 'mg - rho', 'f = w -', 'f = mg -'],
          },
          {
            points: 1,
            description:
              'Graphing $F$ versus $d$ gives a straight line whose slope is $-\\rho_L g A$, so $\\rho_L = -\\text{slope}/(gA)$.',
            keywords: ['f versus d', 'f vs d', 'f vs. d', 'slope = -ρ', 'slope is -ρ', '-rho g a', '−ρ'],
          },
        ],
        sampleAnswer:
          'The cylinder is in equilibrium: $F + F_B - W = 0$, where $F_B = \\rho_L V_{sub} g = \\rho_L A d g$.\n\n$F = W - \\rho_L g A d$.\n\nA graph of $F$ (vertical) versus $d$ (horizontal) is linear with slope $-\\rho_L g A$ and vertical intercept $W$. So $\\rho_L = -\\dfrac{\\text{slope}}{gA}$.',
      },
      {
        label: '(c)',
        prompt:
          'The table shows the students\u2019 averaged data. Using the quantities from part (b), describe the graph of the data and the best-fit line, and calculate the slope of the best-fit line, using points on the line rather than data points.',
        maxPoints: 4,
        rubric: [
          {
            points: 1,
            description: 'Plots force sensor reading $F$ (N) on the vertical axis against submerged depth $d$ (m) on the horizontal axis.',
            keywords: ['f on the vertical', 'force on the vertical', 'f (n)', 'f vs d', 'f versus d'],
          },
          {
            points: 1,
            description: 'Axes are labeled with units on linear scales that use most of the grid.',
            keywords: ['units', 'linear scale', '(m)', '(n)'],
          },
          {
            points: 1,
            description: 'The data fall close to a straight line with a negative slope; the best-fit line passes among the points rather than through every point.',
            keywords: ['negative slope', 'decreasing', 'straight line', 'best-fit', 'best fit'],
          },
          {
            points: 1,
            description: 'Slope of the best-fit line between $-4.5$ and $-5.0$ N/m (least-squares value $-4.75$ N/m).',
            keywords: ['-4.7', '-4.8', '-4.75', '-4.6', '4.7 n/m', '4.75 n/m', '4.8 n/m'],
          },
        ],
        sampleAnswer:
          'Plot $F$ (N) on the vertical axis and $d$ (m) on the horizontal axis, with linear scales from about 5.5 N to 6.0 N and 0 to 0.10 m. The five points fall close to a straight line that slopes downward.\n\nA best-fit line passes through about $(0.010\\text{ m}, 5.95\\text{ N})$ and $(0.090\\text{ m}, 5.57\\text{ N})$:\n\n$\\text{slope} = \\dfrac{5.57 - 5.95}{0.090 - 0.010} = \\dfrac{-0.38}{0.080} \\approx -4.75$ N/m.',
      },
      {
        label: '(d)',
        prompt: 'Use your slope to calculate the density of the liquid.',
        maxPoints: 1,
        rubric: [
          {
            points: 1,
            description:
              'Uses $\\rho_L = -\\text{slope}/(gA)$ and obtains a value between 1150 and 1270 kg/m³ (about 1200 kg/m³).',
            keywords: ['1200', '1210', '1212', '1190', '1180', '1220', '1230', '1250'],
          },
        ],
        sampleAnswer:
          '$\\rho_L = \\dfrac{-\\text{slope}}{gA} = \\dfrac{4.75}{(9.8)(4.0 \\times 10^{-4})} \\approx 1.2 \\times 10^{3}$ kg/m³ (about 1210 kg/m³).',
      },
      {
        label: '(e)',
        prompt:
          'Identify the physical quantity represented by the vertical intercept of the best-fit line, and give its approximate value.',
        maxPoints: 1,
        rubric: [
          {
            points: 1,
            description: 'The intercept is the reading with nothing submerged: the weight of the cylinder, about 6.0 N.',
            keywords: ['weight', '6.0 n', '6 n', 'in air'],
          },
        ],
        sampleAnswer:
          'At $d = 0$ there is no buoyant force, so the intercept equals the cylinder\u2019s weight $W$, about 6.0 N.',
      },
    ],
  },

  // =========================================================================
  // LAB 2 — Mass of a cart from accelerations on a track (Units 1 and 2)
  // =========================================================================
  {
    id: 'phys1-frq-lab-2',
    type: 'lab',
    unit: 2,
    title: 'Experimental Design and Analysis: Finding a Cart\u2019s Mass From Its Acceleration',
    prompt:
      'Students want to determine the mass $M$ of a cart without using a balance. The cart is on a level track with negligible friction. A light string attached to the cart passes over a light, frictionless pulley at the end of the track and supports a hanger to which slotted masses can be added. A motion detector can record the cart\u2019s velocity as a function of time. The masses of the hanger and slotted masses are known. Use $g = 9.8$ m/s².',
    totalPoints: 10,
    timeRecommendation: '~30 minutes',
    calculatorAllowed: true,
    dataTableHtml:
      '<table><tr><th>Hanging mass m (kg)</th><td>0.050</td><td>0.100</td><td>0.150</td><td>0.200</td><td>0.250</td></tr><tr><th>Acceleration a (m/s²)</th><td>0.58</td><td>1.08</td><td>1.56</td><td>1.95</td><td>2.34</td></tr></table>',
    parts: [
      {
        label: '(a)',
        prompt:
          'Describe a procedure the students could use to measure the acceleration of the cart for different hanging masses. Include how the acceleration is found from the motion detector data.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description:
              'Releases the cart from rest with a known hanging mass, records velocity versus time with the motion detector, and finds the acceleration as the slope of the velocity-time graph.',
            keywords: ['slope of the velocity', 'slope of the v', 'velocity-time', 'velocity vs time', 'velocity versus time'],
          },
          {
            points: 1,
            description: 'Repeats for several different hanging masses (and/or repeats trials at each mass and averages).',
            keywords: ['different hanging masses', 'several masses', 'repeat', 'average', 'multiple trials'],
          },
        ],
        sampleAnswer:
          '1. Hang a known mass $m$ on the string, hold the cart at rest, and start the motion detector.\n2. Release the cart and record its velocity versus time until just before the hanger reaches the floor.\n3. Fit a straight line to the velocity-time graph; its slope is the acceleration $a$.\n4. Repeat three times for this mass and average.\n5. Repeat steps 1 to 4 for at least five different hanging masses.',
      },
      {
        label: '(b)',
        prompt:
          'Derive an expression for the acceleration $a$ of the cart in terms of $m$, $M$, and $g$, treating the cart, string, and hanging mass as one system.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description:
              'Applies Newton\u2019s second law to the system: the only unbalanced external force is the weight of the hanging mass, $mg = (M + m)a$.',
            keywords: ['mg = (m + m)a', 'mg = (m+m)a', 'newton', 'net force'],
          },
          {
            points: 1,
            description: 'Correct expression: $a = \\dfrac{mg}{M + m}$.',
            keywords: ['mg/(m + m)', 'mg/(m+m)', 'a = mg/'],
          },
        ],
        sampleAnswer:
          'For the system of cart, string, and hanging mass, the normal force on the cart balances its weight, so the net external force is the hanging weight $mg$, and the whole system of mass $M + m$ shares one acceleration magnitude:\n\n$mg = (M + m)a \\Rightarrow a = \\dfrac{mg}{M + m}$.',
      },
      {
        label: '(c)',
        prompt:
          'The table shows the students\u2019 data. (i) Identify quantities that could be graphed to produce a straight line whose slope can be used to find $M$. (ii) Calculate the values of those quantities for the data. (iii) Determine the slope of the best-fit line.',
        maxPoints: 3,
        rubric: [
          {
            points: 1,
            description:
              'Linearizes: $\\dfrac{1}{a} = \\dfrac{M}{g}\\cdot\\dfrac{1}{m} + \\dfrac{1}{g}$, so graph $1/a$ (vertical) versus $1/m$ (horizontal). Any correct linearization earns this point.',
            keywords: ['1/a', '1/m'],
          },
          {
            points: 1,
            description:
              'Correct transformed values: $1/m$ = 20, 10, 6.7, 5.0, 4.0 kg⁻¹ and $1/a$ = 1.72, 0.93, 0.64, 0.51, 0.43 s²/m.',
            keywords: ['1.72', '0.93', '0.64', '0.926', '0.641'],
          },
          {
            points: 1,
            description: 'Slope of the best-fit line between about 0.077 and 0.085 kg·s²/m (least-squares value 0.081).',
            keywords: ['0.081', '0.080', '0.08', '0.082', '0.079'],
          },
        ],
        sampleAnswer:
          'Taking reciprocals of $a = mg/(M + m)$:\n\n$\\dfrac{1}{a} = \\dfrac{M}{g}\\left(\\dfrac{1}{m}\\right) + \\dfrac{1}{g}$, so a graph of $1/a$ versus $1/m$ is linear with slope $M/g$.\n\n$1/m$ (kg⁻¹): 20, 10, 6.67, 5.00, 4.00\n\n$1/a$ (s²/m): 1.72, 0.93, 0.64, 0.51, 0.43\n\nA best-fit line through about $(4.0, 0.43)$ and $(20, 1.73)$ has slope $\\approx (1.73 - 0.43)/16 \\approx 0.081$ kg·s²/m.',
      },
      {
        label: '(d)',
        prompt:
          'Use the slope to calculate $M$. Then explain what the vertical intercept of your best-fit line should equal according to the model, and whether the data are consistent with it.',
        maxPoints: 3,
        rubric: [
          {
            points: 1,
            description: 'Relates the slope to the unknown: $\\text{slope} = M/g$, so $M = g \\cdot \\text{slope}$.',
            keywords: ['m = g', 'slope = m/g', 'slope times g', 'g × slope', 'g x slope'],
          },
          {
            points: 1,
            description: 'Value of $M$ between 0.75 and 0.85 kg (about 0.79 kg).',
            keywords: ['0.79', '0.8 kg', '0.80', '0.78', '0.77', '0.81'],
          },
          {
            points: 1,
            description:
              'For the $1/a$ versus $1/m$ graph, the model predicts an intercept of $1/g \\approx 0.10$ s²/m and the best-fit intercept is about 0.10 to 0.11 s²/m, so the data are consistent. (For another valid linearization, such as $m(g - a)$ versus $a$ with slope $M$, the model predicts an intercept of zero, and the fit gives about zero.)',
            keywords: ['1/g', '0.10', '0.102', '0.11', 'intercept of zero', 'intercept is zero', 'intercept should be zero'],
          },
        ],
        sampleAnswer:
          '$M = g \\cdot \\text{slope} = (9.8)(0.081) \\approx 0.79$ kg.\n\nAccording to the model, the vertical intercept (where $1/m \\to 0$, a very large hanging mass) is $1/g \\approx 0.102$ s²/m: the acceleration approaches $g$. The best-fit intercept is about 0.11 s²/m, close to $1/g$, so the data agree with the model.',
      },
    ],
  },

  // =========================================================================
  // QQT 1 — Maximum speed on a flat curve (Unit 2)
  // =========================================================================
  {
    id: 'phys1-frq-qqt-1',
    type: 'qqt',
    unit: 2,
    title: 'Qualitative/Quantitative Translation: Rounding a Flat Curve',
    prompt:
      'Car 1, of mass $m$, travels around a flat, horizontal circular curve of radius $r$. The coefficient of static friction between its tires and the road is $\\mu_s$. Car 2 has mass $2m$, identical tires, and travels around the same curve. Air resistance is negligible.',
    totalPoints: 8,
    timeRecommendation: '~20 minutes',
    calculatorAllowed: true,
    parts: [
      {
        label: '(a)',
        prompt:
          'Indicate whether the maximum speed at which car 2 can round the curve without sliding is greater than, less than, or equal to the maximum speed for car 1. Justify your answer without deriving or manipulating equations.',
        maxPoints: 3,
        rubric: [
          {
            points: 1,
            description: 'Indicates that the maximum speeds are equal.',
            keywords: ['equal', 'same maximum speed', 'the same', 'same speed'],
          },
          {
            points: 1,
            description:
              'Indicates that the maximum static friction force on car 2 is twice as large, because the normal force (equal to the weight on a flat road) is twice as large.',
            keywords: ['normal force', 'twice the friction', 'twice as much friction', 'friction doubles'],
          },
          {
            points: 1,
            description:
              'Indicates that car 2 also needs twice the net (centripetal) force to follow the same circle at the same speed, so the effects cancel.',
            keywords: ['twice the centripetal', 'twice the net force', 'needs twice', 'requires twice', 'cancel'],
          },
        ],
        sampleAnswer:
          'The maximum speeds are equal. Static friction is the only horizontal force, so it supplies the centripetal force. Car 2 has twice the weight, so the road pushes up with twice the normal force, and the maximum static friction is twice as large. But car 2 also has twice the mass, so it needs twice the centripetal force to travel the same circle at the same speed. The extra available friction exactly matches the extra required force.',
      },
      {
        label: '(b)',
        prompt:
          'Derive an expression for the maximum speed $v_{max}$ at which a car can round the curve without sliding, in terms of $\\mu_s$, $r$, $g$, and the car\u2019s mass $M$ as needed.',
        maxPoints: 3,
        rubric: [
          {
            points: 1,
            description: 'Newton\u2019s second law in the radial direction with friction as the net force: $f_s = Mv^2/r$.',
            keywords: ['mv^2/r', 'mv²/r', 'centripetal'],
          },
          {
            points: 1,
            description: 'Maximum static friction with the normal force equal to the weight: $f_{s,max} = \\mu_s Mg$.',
            keywords: ['μmg', 'μ_s mg', 'mu mg', 'mu_s mg', 'μsmg', 'μs mg'],
          },
          {
            points: 1,
            description: 'Correct expression: $v_{max} = \\sqrt{\\mu_s g r}$.',
            keywords: ['sqrt(μ', 'sqrt(mu', '√(μ', 'sqrt(μsgr', '√μ'],
          },
        ],
        sampleAnswer:
          'Radially: $f_s = \\dfrac{Mv^2}{r}$. Vertically: $F_N = Mg$.\n\nAt the maximum speed, $f_s = \\mu_s F_N = \\mu_s Mg$:\n\n$\\mu_s Mg = \\dfrac{Mv_{max}^2}{r} \\Rightarrow v_{max} = \\sqrt{\\mu_s g r}$.',
      },
      {
        label: '(c)',
        prompt:
          'Explain how your expression from part (b) is or is not consistent with your answer to part (a).',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description:
              'Uses functional-dependence language about the derived expression: $v_{max}$ does not depend on (is independent of) the mass, because mass appears on both sides and cancels.',
            keywords: ['independent of mass', 'does not depend on mass', 'does not depend on the mass', 'mass cancels', 'no mass'],
          },
          {
            points: 1,
            description:
              'Connects to part (a): the cancellation matches the reasoning that doubling the mass doubles both the available friction and the required centripetal force, so the expression is consistent with "equal".',
            keywords: ['consistent', 'agrees', 'matches'],
          },
        ],
        sampleAnswer:
          'The expression $v_{max} = \\sqrt{\\mu_s g r}$ does not depend on the car\u2019s mass: $M$ appears in both the friction force and the required centripetal force and cancels. That is consistent with part (a), where I reasoned that doubling the mass doubles both forces, so both cars have the same maximum speed.',
      },
    ],
  },

  // =========================================================================
  // QQT 2 — Rolling race down an incline (Units 6 and 3)
  // =========================================================================
  {
    id: 'phys1-frq-qqt-2',
    type: 'qqt',
    unit: 6,
    title: 'Qualitative/Quantitative Translation: Rolling Race Down a Ramp',
    prompt:
      'A solid sphere and a thin-walled hoop have the same mass $M$ and the same radius $R$. Both are released from rest at the same height $h$ on the same ramp and roll without slipping to the bottom. The rotational inertia of each object about its center can be written $I = \\beta MR^2$, where $\\beta = \\tfrac{2}{5}$ for the sphere and $\\beta = 1$ for the hoop. Air resistance is negligible.',
    totalPoints: 8,
    timeRecommendation: '~20 minutes',
    calculatorAllowed: true,
    parts: [
      {
        label: '(a)',
        prompt:
          'Indicate which object has the greater translational speed at the bottom of the ramp, or whether the speeds are equal. Justify your answer without deriving or manipulating equations.',
        maxPoints: 3,
        rubric: [
          {
            points: 1,
            description: 'Indicates that the sphere is faster at the bottom.',
            keywords: ['sphere is faster', 'sphere has the greater', 'sphere has a greater', 'sphere moves faster', 'sphere reaches', 'hoop is slower'],
          },
          {
            points: 1,
            description:
              'Indicates that both objects convert the same gravitational potential energy (same mass and height) into kinetic energy.',
            keywords: ['same potential energy', 'same gravitational potential', 'same total kinetic', 'same energy'],
          },
          {
            points: 1,
            description:
              'Indicates that the hoop\u2019s larger rotational inertia means a larger share of its kinetic energy is rotational, leaving less translational kinetic energy.',
            keywords: ['larger rotational inertia', 'greater rotational inertia', 'more rotational', 'more of its energy', 'less translational'],
          },
        ],
        sampleAnswer:
          'The sphere is faster at the bottom. Both objects have the same mass and drop the same height, so each converts the same gravitational potential energy into kinetic energy. Rolling objects split that energy between translation and rotation. The hoop has all of its mass at the rim, so it has the larger rotational inertia and a larger fraction of its energy goes into rotation, leaving less translational kinetic energy and a smaller speed.',
      },
      {
        label: '(b)',
        prompt:
          'Derive an expression for the translational speed $v$ of an object at the bottom of the ramp in terms of $\\beta$, $g$, and $h$.',
        maxPoints: 3,
        rubric: [
          {
            points: 1,
            description:
              'Conservation of energy including both translational and rotational kinetic energy: $Mgh = \\tfrac{1}{2}Mv^2 + \\tfrac{1}{2}I\\omega^2$.',
            keywords: ['1/2 iω', '1/2iω', '1/2 i omega', 'rotational kinetic', 'mgh ='],
          },
          {
            points: 1,
            description: 'Uses $I = \\beta MR^2$ and the rolling condition $v = \\omega R$.',
            keywords: ['v = ωr', 'v = omega r', 'v = rω', 'ω = v/r', 'without slipping'],
          },
          {
            points: 1,
            description: 'Correct expression: $v = \\sqrt{\\dfrac{2gh}{1 + \\beta}}$.',
            keywords: ['2gh/(1 + β)', '2gh/(1+β)', '2gh/(1 + beta)', '2gh/(1+beta)'],
          },
        ],
        sampleAnswer:
          'Energy is conserved (static friction does no work when there is no slipping):\n\n$Mgh = \\tfrac{1}{2}Mv^2 + \\tfrac{1}{2}(\\beta MR^2)\\omega^2$, with $\\omega = v/R$:\n\n$Mgh = \\tfrac{1}{2}Mv^2(1 + \\beta) \\Rightarrow v = \\sqrt{\\dfrac{2gh}{1 + \\beta}}$.',
      },
      {
        label: '(c)',
        prompt:
          'Explain how your expression from part (b) is or is not consistent with your answer to part (a).',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description:
              'Uses functional dependence: $\\beta$ is in the denominator, so a larger $\\beta$ (larger rotational inertia) gives a smaller speed; the mass and radius cancel.',
            keywords: ['denominator', 'inversely', 'larger β', 'larger beta', 'as β increases', 'as beta increases'],
          },
          {
            points: 1,
            description:
              'Connects to part (a): the hoop ($\\beta = 1$, $v = \\sqrt{gh}$) is slower than the sphere ($\\beta = 2/5$, $v = \\sqrt{10gh/7}$), consistent with the claim that the sphere is faster.',
            keywords: ['consistent', 'agrees', 'matches'],
          },
        ],
        sampleAnswer:
          'In $v = \\sqrt{2gh/(1 + \\beta)}$, $\\beta$ is in the denominator, so a larger $\\beta$ means a smaller speed. The hoop ($\\beta = 1$) reaches $v = \\sqrt{gh}$ and the sphere ($\\beta = 2/5$) reaches $v = \\sqrt{10gh/7} \\approx 1.2\\sqrt{gh}$. The sphere is faster, consistent with part (a). The mass and radius cancel, so the result depends only on how the mass is distributed.',
      },
    ],
  },

  // =========================================================================
  // MR 3 — Ramp, rough patch, and spring (Unit 3: Work, Energy, and Power)
  // =========================================================================
  {
    id: 'phys1-frq-mr-3',
    type: 'mr',
    unit: 3,
    title: 'Mathematical Routines: A Block, a Rough Patch, and a Spring',
    prompt:
      'A block of mass $m = 2.0$ kg is released from rest at the top of a frictionless ramp, at a height $h = 1.0$ m above a horizontal track. At the bottom of the ramp the block slides smoothly onto the track. The first $d = 1.5$ m of the track is rough, with a coefficient of kinetic friction $\\mu_k = 0.20$ between the block and the track. The rest of the track is frictionless and ends at an ideal spring of spring constant $k = 686$ N/m that is fixed to a wall. Use $g = 9.8$ m/s².',
    totalPoints: 10,
    timeRecommendation: '~20 minutes',
    calculatorAllowed: true,
    parts: [
      {
        label: '(a)',
        prompt: 'Calculate the speed of the block at the bottom of the ramp, just before it reaches the rough section.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description:
              'Uses conservation of mechanical energy on the frictionless ramp: $mgh = \\tfrac{1}{2}mv_1^2$.',
            keywords: ['conservation of energy', 'mgh', '1/2mv', '1/2 mv', '19.6'],
          },
          {
            points: 1,
            description: 'Correct answer with units: $v_1 = \\sqrt{2(9.8)(1.0)} \\approx 4.4$ m/s.',
            keywords: ['4.4 m/s', '4.43', 'sqrt(19.6)'],
          },
        ],
        sampleAnswer:
          'The ramp is frictionless, so mechanical energy is conserved for the block-Earth system:\n\n$mgh = \\tfrac{1}{2}mv_1^2 \\Rightarrow v_1 = \\sqrt{2gh} = \\sqrt{2(9.8)(1.0)} \\approx 4.4$ m/s.\n\n(The block has $mgh = 19.6$ J of kinetic energy at the bottom.)',
      },
      {
        label: '(b)',
        prompt: 'Calculate the speed of the block just after it leaves the rough section for the first time.',
        maxPoints: 3,
        rubric: [
          {
            points: 1,
            description:
              'Determines the friction force using $F_N = mg$ on the level track: $f_k = \\mu_k mg = (0.20)(2.0)(9.8) = 3.92$ N.',
            keywords: ['3.92', '3.9 n', 'mu_k mg', 'μmg', 'friction force'],
          },
          {
            points: 1,
            description:
              'Applies the work-energy theorem (or energy conservation with energy dissipated by friction): $\\tfrac{1}{2}mv_2^2 = \\tfrac{1}{2}mv_1^2 - f_k d$, with $f_k d = 5.88$ J.',
            keywords: ['work-energy', 'work energy', '5.88', '5.9 j', '13.72', '13.7'],
          },
          {
            points: 1,
            description: 'Correct answer with units: $v_2 = \\sqrt{2(13.72)/2.0} \\approx 3.7$ m/s.',
            keywords: ['3.7 m/s', '3.70'],
          },
        ],
        sampleAnswer:
          'On the level track $F_N = mg$, so $f_k = \\mu_k mg = (0.20)(2.0)(9.8) = 3.92$ N.\n\nFriction does work $-f_k d = -(3.92)(1.5) = -5.88$ J on the block.\n\n$\\tfrac{1}{2}mv_2^2 = 19.6 - 5.88 = 13.72$ J, so $v_2 = \\sqrt{2(13.72)/2.0} \\approx 3.7$ m/s.',
      },
      {
        label: '(c)',
        prompt:
          'Derive an expression for the maximum compression $x$ of the spring in terms of $m$, $g$, $h$, $\\mu_k$, $d$, and $k$. Then calculate its value.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description:
              'Writes an energy equation from the release point to maximum compression that includes the energy dissipated by friction, $mgh - \\mu_k mgd = \\tfrac{1}{2}kx^2$, and solves it: $x = \\sqrt{2mg(h - \\mu_k d)/k}$.',
            keywords: ['1/2kx', '1/2 kx', 'mgh', 'mu_k mgd', '2mg(h', 'sqrt(2mg'],
          },
          {
            points: 1,
            description: 'Correct answer with units: $x = \\sqrt{2(13.72)/686} = 0.20$ m.',
            keywords: ['0.20 m', '0.2 m', '20 cm'],
          },
        ],
        sampleAnswer:
          'From the release point to maximum compression, the block starts and ends at rest, and friction dissipates $\\mu_k mgd$ on the rough section:\n\n$mgh - \\mu_k mgd = \\tfrac{1}{2}kx^2 \\Rightarrow x = \\sqrt{\\dfrac{2mg(h - \\mu_k d)}{k}}$.\n\n$x = \\sqrt{\\dfrac{2(2.0)(9.8)(1.0 - 0.30)}{686}} = \\sqrt{0.040} = 0.20$ m.',
      },
      {
        label: '(d)',
        prompt:
          'The spring pushes the block back, and the block continues to move back and forth until it comes to rest. Determine where the block finally comes to rest. Give the location as a distance from the bottom of the ramp.',
        maxPoints: 3,
        rubric: [
          {
            points: 1,
            description:
              'Recognizes that mechanical energy is removed only on the rough section, so all 19.6 J is eventually dissipated there: $f_k s_{total} = mgh$.',
            keywords: ['all of the energy', 'dissipated', 'only on the rough', '19.6', 'total distance'],
          },
          {
            points: 1,
            description: 'Calculates the total distance traveled on the rough section: $s_{total} = 19.6/3.92 = 5.0$ m.',
            keywords: ['5.0 m', '5 m', '19.6/3.92'],
          },
          {
            points: 1,
            description:
              'Converts the total distance into a location: three full crossings (4.5 m) plus 0.50 m of a fourth crossing, which is toward the ramp, so the block stops 1.0 m from the bottom of the ramp.',
            keywords: ['1.0 m from', '1 m from', 'three crossings', '3 crossings', '0.5 m', '0.50 m'],
          },
        ],
        sampleAnswer:
          'The ramp, the spring, and the rest of the track are frictionless, so the block loses mechanical energy only while it is on the rough section. It stops when all 19.6 J has been dissipated:\n\n$f_k s_{total} = mgh \\Rightarrow s_{total} = \\dfrac{19.6}{3.92} = 5.0$ m.\n\nEach crossing is 1.5 m, so the block makes three full crossings (4.5 m) and stops 0.50 m into its fourth crossing. Crossings 1 and 3 are toward the spring and crossings 2 and 4 are toward the ramp, so on the fourth crossing the block enters from the spring side and stops 0.50 m in. That point is $1.5 - 0.50 = 1.0$ m from the bottom of the ramp.',
      },
    ],
  },

  // =========================================================================
  // MR 4 — Child lands on a rotating platform (Unit 6)
  // =========================================================================
  {
    id: 'phys1-frq-mr-4',
    type: 'mr',
    unit: 6,
    title: 'Mathematical Routines: Stepping Onto a Rotating Platform',
    prompt:
      'A playground platform is a uniform horizontal disk of mass $M = 120$ kg and radius $R = 2.0$ m that rotates about a frictionless vertical axle through its center. The platform is rotating freely at $\\omega_0 = 1.5$ rad/s. A child of mass $m = 30$ kg, who is standing still on the ground next to the platform, steps straight onto the rim and holds on. Treat the child as a point mass. The rotational inertia of a uniform disk about its center is $\\tfrac{1}{2}MR^2$.',
    totalPoints: 10,
    timeRecommendation: '~20 minutes',
    calculatorAllowed: true,
    parts: [
      {
        label: '(a)',
        prompt: 'Calculate the angular speed of the platform after the child is standing on the rim.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description:
              'Uses conservation of angular momentum for the platform-child system about the axle, with the child adding rotational inertia $mR^2$: $I_0\\omega_0 = (I_0 + mR^2)\\omega_1$.',
            keywords: ['angular momentum', 'conserved', 'i_0 omega', 'mr^2', '360'],
          },
          {
            points: 1,
            description: 'Correct answer with units: $\\omega_1 = 360/360 = 1.0$ rad/s.',
            keywords: ['1.0 rad/s', '1 rad/s'],
          },
        ],
        sampleAnswer:
          'The axle is frictionless and the child has no angular momentum about the axle before stepping on, so the angular momentum of the platform-child system is conserved.\n\n$I_0 = \\tfrac{1}{2}MR^2 = \\tfrac{1}{2}(120)(2.0)^2 = 240$ kg·m². The child at the rim adds $mR^2 = (30)(2.0)^2 = 120$ kg·m².\n\n$I_0\\omega_0 = (I_0 + mR^2)\\omega_1 \\Rightarrow (240)(1.5) = (360)\\omega_1 \\Rightarrow \\omega_1 = 1.0$ rad/s.',
      },
      {
        label: '(b)',
        prompt:
          'Calculate the change in the rotational kinetic energy of the platform-child system from just before the child steps on to just after. Explain what accounts for the change.',
        maxPoints: 3,
        rubric: [
          {
            points: 1,
            description: 'Correct initial rotational kinetic energy: $K_0 = \\tfrac{1}{2}(240)(1.5)^2 = 270$ J.',
            keywords: ['270 j', '270'],
          },
          {
            points: 1,
            description:
              'Correct final kinetic energy and change: $K_1 = \\tfrac{1}{2}(360)(1.0)^2 = 180$ J, so $\\Delta K = -90$ J.',
            keywords: ['180 j', '-90', '90 j', 'decrease'],
          },
          {
            points: 1,
            description:
              'Explains that the child and platform slide against each other until they move together (an inelastic interaction), so friction between them dissipates the 90 J as thermal energy.',
            keywords: ['friction', 'inelastic', 'thermal', 'dissipated', 'heat'],
          },
        ],
        sampleAnswer:
          '$K_0 = \\tfrac{1}{2}I_0\\omega_0^2 = \\tfrac{1}{2}(240)(1.5)^2 = 270$ J.\n\n$K_1 = \\tfrac{1}{2}(360)(1.0)^2 = 180$ J.\n\n$\\Delta K = 180 - 270 = -90$ J.\n\nThe child starts at rest and the rim is moving, so the child\u2019s shoes and hands slide against the platform until the two move together. This is like a perfectly inelastic collision: friction between the child and the platform converts 90 J of kinetic energy into thermal energy.',
      },
      {
        label: '(c)',
        prompt:
          'The child now walks slowly toward the center and stops at a distance of $1.0$ m from the axle. Calculate the new angular speed of the platform.',
        maxPoints: 3,
        rubric: [
          {
            points: 1,
            description: 'Calculates the new rotational inertia of the system: $240 + (30)(1.0)^2 = 270$ kg·m².',
            keywords: ['270 kg', '270', '30(1', 'mr^2'],
          },
          {
            points: 1,
            description:
              'Applies conservation of angular momentum again, because the forces between the child and the platform are internal to the system: $360 = 270\\,\\omega_2$.',
            keywords: ['angular momentum', 'conserved', 'internal', '360 ='],
          },
          {
            points: 1,
            description: 'Correct answer with units: $\\omega_2 \\approx 1.3$ rad/s.',
            keywords: ['1.3 rad/s', '1.33', '4/3'],
          },
        ],
        sampleAnswer:
          'The forces the child and platform exert on each other are internal to the system and the axle is frictionless, so angular momentum is still conserved: $L = 360$ kg·m²/s.\n\n$I_2 = 240 + (30)(1.0)^2 = 270$ kg·m².\n\n$\\omega_2 = \\dfrac{L}{I_2} = \\dfrac{360}{270} \\approx 1.3$ rad/s.',
      },
      {
        label: '(d)',
        prompt:
          'Indicate whether the rotational kinetic energy of the system with the child at $1.0$ m from the axle is greater than, less than, or equal to the rotational kinetic energy with the child at the rim. Justify your answer.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description: 'Indicates that the rotational kinetic energy is greater with the child closer to the axle.',
            keywords: ['greater', 'increase', 'larger', '240 j'],
          },
          {
            points: 1,
            description:
              'Justifies with $K = L^2/(2I)$ at constant $L$ and smaller $I$ (240 J compared with 180 J), or by stating that the child does positive work on the system by pulling inward while walking toward the center.',
            keywords: ['l^2/2i', 'l²/(2i)', 'smaller rotational inertia', 'does work', 'positive work', '240'],
          },
        ],
        sampleAnswer:
          'Greater. Angular momentum is the same in both cases, and $K = \\tfrac{1}{2}I\\omega^2 = \\dfrac{L^2}{2I}$. A smaller rotational inertia gives a larger kinetic energy: $K_2 = \\dfrac{(360)^2}{2(270)} = 240$ J, compared with 180 J at the rim. The extra 60 J comes from the child, whose muscles do positive work pulling the child inward against the tendency to keep moving in a straight line.',
      },
    ],
  },

  // =========================================================================
  // TBR 3 — Three-stage motion of a cart (Unit 1: Kinematics)
  // =========================================================================
  {
    id: 'phys1-frq-tbr-3',
    type: 'tbr',
    unit: 1,
    title: 'Translation Between Representations: A Cart That Speeds Up, Cruises, and Stops',
    prompt:
      'Cart 1 moves along a straight, level track in the $+x$ direction. It starts from rest at $x = 0$ at time $t = 0$. From $t = 0$ to $t = 2.0$ s it has a constant acceleration of $+3.0$ m/s². From $t = 2.0$ s to $t = 5.0$ s it moves at constant velocity. From $t = 5.0$ s to $t = 8.0$ s it has a constant acceleration of $-2.0$ m/s².',
    totalPoints: 12,
    timeRecommendation: '~25 minutes',
    calculatorAllowed: true,
    parts: [
      {
        label: '(a)',
        prompt:
          'Describe the graph of the velocity of cart 1 as a function of time from $t = 0$ to $t = 8.0$ s. Give the shape of the graph in each of the three intervals and the value of the velocity at $t = 2.0$ s, $5.0$ s, and $8.0$ s.',
        maxPoints: 3,
        rubric: [
          {
            points: 1,
            description:
              'First interval: a straight line from the origin with positive slope, reaching $v = (3.0)(2.0) = 6.0$ m/s at $t = 2.0$ s.',
            keywords: ['6.0 m/s', '6 m/s', 'straight line', 'positive slope', 'linear'],
          },
          {
            points: 1,
            description: 'Second interval: a horizontal line at 6.0 m/s from 2.0 s to 5.0 s.',
            keywords: ['horizontal', 'constant', 'flat'],
          },
          {
            points: 1,
            description:
              'Third interval: a straight line with negative slope that reaches $v = 6.0 - (2.0)(3.0) = 0$ at $t = 8.0$ s, less steep than the first segment.',
            keywords: ['negative slope', 'zero at', 'v = 0', 'comes to rest', 'less steep'],
          },
        ],
        sampleAnswer:
          'From 0 to 2.0 s the graph is a straight line from $(0, 0)$ up to $(2.0\\text{ s}, 6.0\\text{ m/s})$, because $v = at = (3.0)(2.0) = 6.0$ m/s.\n\nFrom 2.0 s to 5.0 s the graph is a horizontal line at 6.0 m/s.\n\nFrom 5.0 s to 8.0 s the graph is a straight line that slopes downward to $(8.0\\text{ s}, 0)$, because $v = 6.0 - (2.0)(3.0) = 0$. This segment is less steep than the first one because the magnitude of the acceleration is smaller (2.0 m/s² compared with 3.0 m/s²).',
      },
      {
        label: '(b)',
        prompt:
          'Calculate the position of cart 1 at $t = 8.0$ s. Explain how your calculation is related to the velocity-time graph.',
        maxPoints: 3,
        rubric: [
          {
            points: 1,
            description: 'States that the displacement equals the area under the velocity-time graph (or applies kinematics equations to each interval).',
            keywords: ['area under', 'area', 'displacement'],
          },
          {
            points: 1,
            description: 'Correct displacements for the three intervals: 6.0 m, 18 m, and 9.0 m.',
            keywords: ['6.0 m', '18 m', '9.0 m', '6 + 18 + 9'],
          },
          {
            points: 1,
            description: 'Correct answer with units: $x = 33$ m.',
            keywords: ['33 m', 'x = 33'],
          },
        ],
        sampleAnswer:
          'The displacement is the area between the velocity-time graph and the time axis.\n\n- 0 to 2.0 s (triangle): $\\tfrac{1}{2}(2.0)(6.0) = 6.0$ m\n- 2.0 s to 5.0 s (rectangle): $(3.0)(6.0) = 18$ m\n- 5.0 s to 8.0 s (triangle): $\\tfrac{1}{2}(3.0)(6.0) = 9.0$ m\n\nThe cart starts at $x = 0$, so at 8.0 s it is at $x = 6.0 + 18 + 9.0 = 33$ m.',
      },
      {
        label: '(c)',
        prompt:
          'Describe the graph of the position of cart 1 as a function of time from $t = 0$ to $t = 8.0$ s. Give the shape of the graph in each interval and the position at $t = 2.0$ s, $5.0$ s, and $8.0$ s.',
        maxPoints: 3,
        rubric: [
          {
            points: 1,
            description:
              'First interval: a curve that is concave up (slope increasing from zero), reaching $x = 6.0$ m at 2.0 s.',
            keywords: ['concave up', 'curves upward', 'parabola', 'slope increases', '6.0 m', '6 m'],
          },
          {
            points: 1,
            description: 'Second interval: a straight line with constant positive slope, reaching $x = 24$ m at 5.0 s.',
            keywords: ['straight line', 'linear', 'constant slope', '24 m'],
          },
          {
            points: 1,
            description:
              'Third interval: a curve that is concave down, with the slope decreasing to zero at 8.0 s, where $x = 33$ m.',
            keywords: ['concave down', 'slope decreases', 'levels off', 'slope is zero', '33 m'],
          },
        ],
        sampleAnswer:
          'From 0 to 2.0 s the graph is a parabola that is concave up. It starts at the origin with zero slope and gets steeper, reaching $x = 6.0$ m at 2.0 s.\n\nFrom 2.0 s to 5.0 s the graph is a straight line with a slope of 6.0 m/s, rising from 6.0 m to 24 m.\n\nFrom 5.0 s to 8.0 s the graph is concave down. Its slope decreases from 6.0 m/s to zero, so the curve levels off at $x = 33$ m at 8.0 s. The graph has no corners, because the velocity never changes suddenly.',
      },
      {
        label: '(d)',
        prompt:
          'Cart 2 moves on a parallel track at a constant velocity of $+4.0$ m/s and is also at $x = 0$ at $t = 0$. Determine the time between $t = 0$ and $t = 8.0$ s (not including $t = 0$) at which the two carts are at the same position, and determine that position. Describe how this event appears on a position-time graph that shows both carts.',
        maxPoints: 3,
        rubric: [
          {
            points: 1,
            description:
              'Shows that the carts do not meet during the first interval: at 2.0 s cart 2 is at 8.0 m and cart 1 is at 6.0 m, so cart 2 is still ahead.',
            keywords: ['8.0 m', '8 m', 'cart 2 is ahead', 'still ahead', 'not in the first'],
          },
          {
            points: 1,
            description:
              'Sets the positions equal during the constant-velocity interval: $6.0 + 6.0(t - 2.0) = 4.0t$.',
            keywords: ['6 + 6(t', '6t - 6', '4t', '4.0t'],
          },
          {
            points: 1,
            description:
              'Correct answer, $t = 3.0$ s at $x = 12$ m, described as the point where the two position-time graphs intersect. (The solution $t = 2.7$ s of $1.5t^2 = 4.0t$ lies outside the first interval and earns no credit.)',
            keywords: ['3.0 s', 't = 3', '12 m', 'intersect', 'cross'],
          },
        ],
        sampleAnswer:
          'Cart 2: $x_2 = 4.0t$. At 2.0 s cart 2 is at 8.0 m and cart 1 is only at 6.0 m, so cart 2 is ahead for the whole first interval. (Setting $1.5t^2 = 4.0t$ gives $t = 2.7$ s, which is outside that interval.)\n\nFor 2.0 s to 5.0 s, $x_1 = 6.0 + 6.0(t - 2.0) = 6.0t - 6.0$. Setting $x_1 = x_2$:\n\n$6.0t - 6.0 = 4.0t \\Rightarrow t = 3.0$ s, and $x = (4.0)(3.0) = 12$ m.\n\nOn a position-time graph, cart 2 is a straight line through the origin with slope 4.0 m/s. It lies above the cart 1 curve until the two graphs intersect at $(3.0\\text{ s}, 12\\text{ m})$. After that cart 1 stays ahead: at 8.0 s cart 1 is at 33 m and cart 2 is at 32 m.',
      },
    ],
  },

  // =========================================================================
  // TBR 4 — Cart and force sensor collision (Unit 4: Linear Momentum)
  // =========================================================================
  {
    id: 'phys1-frq-tbr-4',
    type: 'tbr',
    unit: 4,
    title: 'Translation Between Representations: A Cart Bouncing Off a Force Sensor',
    prompt:
      'A cart of mass $m = 0.50$ kg moves in the $+x$ direction at $2.0$ m/s on a level, frictionless track and collides with a rubber bumper mounted on a fixed force sensor. The cart is in contact with the bumper from $t = 0$ to $t = 0.050$ s. During that time the magnitude of the force exerted on the cart by the bumper increases linearly from zero to a maximum of $60$ N at $t = 0.025$ s and then decreases linearly back to zero at $t = 0.050$ s. The force on the cart is in the $-x$ direction.',
    totalPoints: 12,
    timeRecommendation: '~25 minutes',
    calculatorAllowed: true,
    parts: [
      {
        label: '(a)',
        prompt:
          'Calculate the impulse exerted on the cart by the bumper, including its direction. Explain how the impulse is related to the force-time graph.',
        maxPoints: 3,
        rubric: [
          {
            points: 1,
            description: 'States that the impulse is the area under the force-time graph.',
            keywords: ['area under', 'area', 'force-time', 'force vs time'],
          },
          {
            points: 1,
            description: 'Calculates the area of the triangle: $\\tfrac{1}{2}(0.050)(60) = 1.5$ N·s.',
            keywords: ['1.5 n', '1.5 kg', '1/2(0.05', '1/2 (0.05'],
          },
          {
            points: 1,
            description: 'Gives the direction: the impulse is in the $-x$ direction ($J_x = -1.5$ N·s).',
            keywords: ['-1.5', 'negative', '-x', 'to the left', 'opposite'],
          },
        ],
        sampleAnswer:
          'The impulse is the area under the force-time graph. The graph is a triangle with a base of 0.050 s and a height of 60 N:\n\n$J = \\tfrac{1}{2}(0.050\\text{ s})(60\\text{ N}) = 1.5$ N·s.\n\nThe force on the cart is in the $-x$ direction, so $J_x = -1.5$ N·s.',
      },
      {
        label: '(b)',
        prompt:
          'Describe a momentum bar chart for the cart with three bars: the initial momentum, the impulse, and the final momentum. Give the value and sign of each bar, and calculate the velocity of the cart after the collision.',
        maxPoints: 3,
        rubric: [
          {
            points: 1,
            description: 'Correct initial momentum bar: $p_i = (0.50)(2.0) = +1.0$ kg·m/s.',
            keywords: ['+1.0', '1.0 kg', 'p_i = 1'],
          },
          {
            points: 1,
            description:
              'Applies the impulse-momentum theorem so that the bars satisfy $p_i + J = p_f$: $p_f = 1.0 - 1.5 = -0.50$ kg·m/s.',
            keywords: ['-0.50', '-0.5 kg', 'impulse-momentum', 'p_i + j'],
          },
          {
            points: 1,
            description: 'Correct final velocity with direction: $v_f = -1.0$ m/s (1.0 m/s in the $-x$ direction).',
            keywords: ['-1.0 m/s', '-1 m/s', '1.0 m/s in the -x', '1 m/s to the left'],
          },
        ],
        sampleAnswer:
          'Initial momentum: $p_i = mv_i = (0.50)(2.0) = +1.0$ kg·m/s, a bar one unit tall above the axis.\n\nImpulse: $J = -1.5$ N·s, a bar 1.5 units tall below the axis.\n\nFinal momentum: $p_f = p_i + J = 1.0 - 1.5 = -0.50$ kg·m/s, a bar half a unit tall below the axis.\n\n$v_f = \\dfrac{p_f}{m} = \\dfrac{-0.50}{0.50} = -1.0$ m/s. The cart rebounds at 1.0 m/s in the $-x$ direction.',
      },
      {
        label: '(c)',
        prompt:
          'Describe the graph of the velocity of the cart as a function of time from $t = 0$ to $t = 0.050$ s. Give the velocity at $t = 0$, $t = 0.025$ s, and $t = 0.050$ s, and state where the graph is steepest.',
        maxPoints: 3,
        rubric: [
          {
            points: 1,
            description: 'Correct endpoints: the velocity decreases from $+2.0$ m/s at $t = 0$ to $-1.0$ m/s at $t = 0.050$ s.',
            keywords: ['2.0 m/s', '-1.0 m/s', 'decreases'],
          },
          {
            points: 1,
            description:
              'Correct midpoint value: half of the impulse ($-0.75$ N·s) has been delivered by 0.025 s, so $v = 2.0 - 0.75/0.50 = +0.50$ m/s (the cart is still moving forward at the instant of maximum force).',
            keywords: ['0.50 m/s', '0.5 m/s', '0.75', 'half the impulse', 'half of the impulse'],
          },
          {
            points: 1,
            description:
              'Relates the slope to the force: the slope of the graph is the acceleration $F/m$, so the graph is flat at the start and end and steepest at 0.025 s, when the force is largest (a curve, not a straight line).',
            keywords: ['steepest', 'slope', 'acceleration', 'f/m', 'curve', 'not a straight line'],
          },
        ],
        sampleAnswer:
          'The slope of a velocity-time graph is the acceleration, $a_x = F_x/m$, and the force is always in the $-x$ direction, so the velocity decreases the whole time.\n\nThe graph starts at $+2.0$ m/s with zero slope, because the force is zero at $t = 0$. It gets steeper as the force grows and is steepest at 0.025 s, where the acceleration is $-60/0.50 = -120$ m/s². By then half of the impulse has been delivered, so $v = 2.0 - \\dfrac{0.75}{0.50} = +0.50$ m/s.\n\nAfter 0.025 s the slope becomes less steep. The velocity passes through zero shortly after 0.025 s and levels off at $-1.0$ m/s at 0.050 s, where the slope is zero again. The graph is a smooth S-shaped curve, not a straight line.',
      },
      {
        label: '(d)',
        prompt:
          'The rubber bumper is replaced by a softer one. The cart again arrives at $2.0$ m/s and leaves with the same velocity as in the original collision, but the collision now lasts $0.100$ s, and the force-time graph is again a triangle. Determine the new maximum force, and justify your answer by referring to the force-time graphs.',
        maxPoints: 3,
        rubric: [
          {
            points: 1,
            description: 'Recognizes that the change in momentum of the cart is the same, so the impulse is the same, 1.5 N·s.',
            keywords: ['same impulse', 'same change in momentum', 'impulse is the same', '1.5'],
          },
          {
            points: 1,
            description: 'Relates equal impulses to equal areas under the two force-time graphs.',
            keywords: ['same area', 'equal area', 'area under'],
          },
          {
            points: 1,
            description: 'Correct answer with units: doubling the base of the triangle halves its height, so $F_{max} = 30$ N.',
            keywords: ['30 n', 'half', 'halved'],
          },
        ],
        sampleAnswer:
          'The cart has the same initial and final velocities, so its change in momentum is the same, and the impulse is still 1.5 N·s. The two force-time graphs must therefore enclose the same area.\n\nThe new triangle has a base twice as long, so its height must be half as large:\n\n$\\tfrac{1}{2}(0.100)F_{max} = 1.5 \\Rightarrow F_{max} = 30$ N.',
      },
    ],
  },

  // =========================================================================
  // LAB 3 — Free-fall acceleration from drop times (Unit 1: Kinematics)
  // =========================================================================
  {
    id: 'phys1-frq-lab-3',
    type: 'lab',
    unit: 1,
    title: 'Experimental Design and Analysis: Measuring the Acceleration of a Falling Ball',
    prompt:
      'Students want to determine the acceleration of a small steel ball in free fall, $a_g$. They have an electromagnet on an adjustable stand that can hold the ball and release it from rest, a pad on the floor that stops an electronic timer when the ball lands, and a meterstick. The timer starts at the instant the electromagnet releases the ball. Air resistance is negligible.',
    totalPoints: 10,
    timeRecommendation: '~30 minutes',
    calculatorAllowed: true,
    dataTableHtml:
      '<table><tr><th>Drop height h (m)</th><td>0.20</td><td>0.40</td><td>0.60</td><td>0.80</td><td>1.00</td></tr><tr><th>Average fall time t (s)</th><td>0.204</td><td>0.287</td><td>0.352</td><td>0.401</td><td>0.455</td></tr></table>',
    parts: [
      {
        label: '(a)',
        prompt:
          'Describe a procedure the students could use to collect data that would allow them to determine $a_g$. Include the quantities to be measured, the equipment used to measure each, and a way to reduce experimental uncertainty.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description:
              'Describes measuring the drop height (from the bottom of the ball to the pad, with the meterstick) and the fall time (with the timer) for several different heights.',
            keywords: ['height', 'meterstick', 'timer', 'fall time', 'several heights', 'different heights'],
          },
          {
            points: 1,
            description: 'Includes a valid way to reduce uncertainty, such as repeating the drop several times at each height and averaging the times.',
            keywords: ['repeat', 'average', 'multiple trials', 'several trials'],
          },
        ],
        sampleAnswer:
          '1. Hold the ball with the electromagnet. Use the meterstick to measure the height $h$ from the bottom of the ball to the top of the landing pad.\n2. Release the ball and record the fall time $t$ from the timer.\n3. Repeat the drop five times at this height and average the times.\n4. Move the electromagnet to change $h$, and repeat steps 1 to 3 for at least five heights between 0.20 m and 1.00 m.',
      },
      {
        label: '(b)',
        prompt:
          'Starting from an equation for motion with constant acceleration, derive a relationship between $h$, $t$, and $a_g$. Then indicate which quantities should be graphed to produce a straight line, and state how $a_g$ could be found from that graph.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description: 'Derives $h = \\tfrac{1}{2}a_g t^2$ from $\\Delta x = v_0 t + \\tfrac{1}{2}at^2$ with $v_0 = 0$.',
            keywords: ['1/2 a', '1/2a', 'h = ', 'v_0 = 0', 'from rest'],
          },
          {
            points: 1,
            description:
              'Identifies a linear graph and its slope, such as $h$ versus $t^2$ with slope $\\tfrac{1}{2}a_g$, so $a_g = 2 \\times \\text{slope}$.',
            keywords: ['t^2', 't²', 't squared', 'slope', '2 x slope', 'twice the slope', '2(slope)'],
          },
        ],
        sampleAnswer:
          'The ball starts from rest, so $\\Delta x = v_0 t + \\tfrac{1}{2}at^2$ becomes $h = \\tfrac{1}{2}a_g t^2$.\n\nA graph of $h$ (vertical) versus $t^2$ (horizontal) is a straight line through the origin with slope $\\tfrac{1}{2}a_g$. So $a_g = 2 \\times \\text{slope}$.',
      },
      {
        label: '(c)',
        prompt:
          'The table shows the students\u2019 averaged data. Using the quantities from part (b), calculate the values that need to be plotted, describe the graph and the best-fit line, and calculate the slope of the best-fit line using points on the line rather than data points.',
        maxPoints: 4,
        rubric: [
          {
            points: 1,
            description:
              'Calculates the values of $t^2$: about 0.042, 0.082, 0.124, 0.161, and 0.207 s².',
            keywords: ['0.042', '0.082', '0.124', '0.161', '0.207'],
          },
          {
            points: 1,
            description: 'Describes axes labeled with quantities and units ($h$ in m, $t^2$ in s²) and linear scales that spread the data over most of the grid.',
            keywords: ['axes', 'units', 's^2', 's²', 'scale', 'vertical axis', 'horizontal axis'],
          },
          {
            points: 1,
            description: 'Describes a straight best-fit line that follows the trend of all five points, with points scattered on both sides.',
            keywords: ['best-fit', 'best fit', 'straight line', 'trend'],
          },
          {
            points: 1,
            description:
              'Calculates the slope from two points on the line that are far apart, with units: about 4.9 m/s² (accept 4.7 to 5.1).',
            keywords: ['4.9', '4.93', '4.88', 'm/s^2', 'm/s²'],
          },
        ],
        sampleAnswer:
          'Values of $t^2$: 0.042, 0.082, 0.124, 0.161, and 0.207 s².\n\nPlot $h$ (m) on the vertical axis from 0 to 1.0 m and $t^2$ (s²) on the horizontal axis from 0 to 0.22 s². The five points lie close to a straight line that passes near the origin.\n\nA best-fit line passes through about $(0.050\\text{ s}^2, 0.24\\text{ m})$ and $(0.200\\text{ s}^2, 0.98\\text{ m})$:\n\n$\\text{slope} = \\dfrac{0.98 - 0.24}{0.200 - 0.050} = \\dfrac{0.74}{0.150} \\approx 4.9$ m/s².',
      },
      {
        label: '(d)',
        prompt: 'Use your slope to calculate the experimental value of $a_g$.',
        maxPoints: 1,
        rubric: [
          {
            points: 1,
            description: 'Correct value with units, consistent with the slope: $a_g = 2(4.9) \\approx 9.9$ m/s² (accept 9.4 to 10.2).',
            keywords: ['9.9', '9.8', '9.76', '9.86', '2(4.9', '2 x 4.9'],
          },
        ],
        sampleAnswer: '$a_g = 2 \\times \\text{slope} = 2(4.93) \\approx 9.9$ m/s².',
      },
      {
        label: '(e)',
        prompt:
          'A student later discovers that the electromagnet actually lets go of the ball a short, constant time after the timer starts. Indicate whether this delay makes the experimental value of $a_g$ greater than, less than, or equal to the actual value. Briefly justify your answer.',
        maxPoints: 1,
        rubric: [
          {
            points: 1,
            description:
              'Indicates less than, because every recorded time is longer than the actual fall time, and $a_g = 2h/t^2$ decreases when $t$ is too large.',
            keywords: ['less', 'smaller', 'too long', 'longer than', 'overestimate'],
          },
        ],
        sampleAnswer:
          'Less than the actual value. Each recorded time is longer than the real fall time, so every value of $t^2$ is too large for its height. Since $a_g = 2h/t^2$, times that are too long give a value of $a_g$ that is too small.',
      },
    ],
  },

  // =========================================================================
  // LAB 4 — Spring constant from oscillation periods (Unit 7: Oscillations)
  // =========================================================================
  {
    id: 'phys1-frq-lab-4',
    type: 'lab',
    unit: 7,
    title: 'Experimental Design and Analysis: Spring Constant From Oscillation Periods',
    prompt:
      'Students want to determine the spring constant $k$ of a spring by using oscillations, without measuring how far the spring stretches. They have the spring hanging vertically from a clamp, a set of objects of known mass that can be hung from the spring, and a stopwatch.',
    totalPoints: 10,
    timeRecommendation: '~30 minutes',
    calculatorAllowed: true,
    dataTableHtml:
      '<table><tr><th>Hanging mass m (kg)</th><td>0.10</td><td>0.20</td><td>0.30</td><td>0.40</td><td>0.50</td></tr><tr><th>Time for 10 oscillations (s)</th><td>4.7</td><td>6.4</td><td>7.8</td><td>9.0</td><td>10.0</td></tr></table>',
    parts: [
      {
        label: '(a)',
        prompt:
          'Describe a procedure the students could use to collect data that would allow them to determine $k$. Include a way to reduce the uncertainty in the measured period.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description:
              'Describes hanging a known mass, setting it into small vertical oscillations, measuring the period, and repeating for several different masses.',
            keywords: ['hang', 'oscillat', 'period', 'different masses', 'several masses'],
          },
          {
            points: 1,
            description:
              'Reduces the uncertainty in the period by timing many oscillations (for example 10) and dividing by the number of oscillations, or by repeating and averaging.',
            keywords: ['10 oscillations', 'ten oscillations', 'divide by', 'many oscillations', 'average', 'repeat'],
          },
        ],
        sampleAnswer:
          '1. Hang a 0.10 kg object from the spring and let it come to rest.\n2. Pull the object down a few centimeters and release it so that it oscillates vertically.\n3. Use the stopwatch to time 10 complete oscillations. Divide by 10 to get the period $T$. Timing 10 oscillations makes the reaction-time error a much smaller fraction of the measurement.\n4. Repeat steps 1 to 3 for masses of 0.20, 0.30, 0.40, and 0.50 kg. Repeat each measurement three times and average.',
      },
      {
        label: '(b)',
        prompt:
          'Indicate which quantities should be graphed to produce a straight line whose slope can be used to find $k$. Justify your choice with an equation, and state how $k$ is found from the slope.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description: 'Starts from $T = 2\\pi\\sqrt{m/k}$ and rewrites it in a linear form, such as $T^2 = \\dfrac{4\\pi^2}{k}m$.',
            keywords: ['2pi', '2π', 't^2', 't²', '4pi^2', '4π²'],
          },
          {
            points: 1,
            description:
              'Identifies the graph and the slope: $T^2$ versus $m$ has slope $4\\pi^2/k$, so $k = 4\\pi^2/\\text{slope}$.',
            keywords: ['slope', '4pi^2/k', '4π²/k', 't^2 versus m', 't² versus m', 't^2 vs m'],
          },
        ],
        sampleAnswer:
          'For an object on a spring, $T = 2\\pi\\sqrt{m/k}$. Squaring both sides gives $T^2 = \\dfrac{4\\pi^2}{k}m$.\n\nA graph of $T^2$ (vertical) versus $m$ (horizontal) is a straight line with slope $\\dfrac{4\\pi^2}{k}$, so $k = \\dfrac{4\\pi^2}{\\text{slope}}$.',
      },
      {
        label: '(c)',
        prompt:
          'The table shows the students\u2019 data. Calculate the values that need to be plotted, describe the graph and the best-fit line, and calculate the slope of the best-fit line using points on the line rather than data points.',
        maxPoints: 4,
        rubric: [
          {
            points: 1,
            description:
              'Calculates the periods (0.47, 0.64, 0.78, 0.90, 1.00 s) and the values of $T^2$: about 0.22, 0.41, 0.61, 0.81, and 1.00 s².',
            keywords: ['0.22', '0.41', '0.61', '0.81', '1.00'],
          },
          {
            points: 1,
            description: 'Describes axes labeled with quantities and units ($T^2$ in s², $m$ in kg) and linear scales that spread the data over most of the grid.',
            keywords: ['axes', 'units', 's^2', 's²', 'kg', 'scale'],
          },
          {
            points: 1,
            description: 'Describes a straight best-fit line that follows the trend of all five points.',
            keywords: ['best-fit', 'best fit', 'straight line', 'trend'],
          },
          {
            points: 1,
            description:
              'Calculates the slope from two points on the line that are far apart, with units: about 1.9 to 2.0 s²/kg.',
            keywords: ['1.9', '1.93', '1.96', '2.0', 's^2/kg', 's²/kg'],
          },
        ],
        sampleAnswer:
          'Periods: 0.47, 0.64, 0.78, 0.90, and 1.00 s. Values of $T^2$: 0.22, 0.41, 0.61, 0.81, and 1.00 s².\n\nPlot $T^2$ (s²) on the vertical axis from 0 to 1.0 s² and $m$ (kg) on the horizontal axis from 0 to 0.50 kg. The points lie close to a straight line.\n\nA best-fit line passes through about $(0.15\\text{ kg}, 0.32\\text{ s}^2)$ and $(0.45\\text{ kg}, 0.90\\text{ s}^2)$:\n\n$\\text{slope} = \\dfrac{0.90 - 0.32}{0.45 - 0.15} = \\dfrac{0.58}{0.30} \\approx 1.9$ s²/kg.',
      },
      {
        label: '(d)',
        prompt: 'Use your slope to calculate the spring constant.',
        maxPoints: 1,
        rubric: [
          {
            points: 1,
            description: 'Correct value with units, consistent with the slope: $k = 4\\pi^2/1.93 \\approx 20$ N/m (accept 19 to 21).',
            keywords: ['20 n/m', '20.4', '20.5', '20.2', '20.1'],
          },
        ],
        sampleAnswer: '$k = \\dfrac{4\\pi^2}{\\text{slope}} = \\dfrac{39.5}{1.93} \\approx 20$ N/m.',
      },
      {
        label: '(e)',
        prompt:
          'The best-fit line of the students\u2019 linear graph does not pass through the origin. It has a small positive vertical intercept. Give a physical reason for this intercept.',
        maxPoints: 1,
        rubric: [
          {
            points: 1,
            description:
              'Attributes the intercept to the mass of the spring itself (or of a hanger): part of the spring oscillates along with the object, so the oscillating mass is larger than the hanging mass $m$, and the period is not zero when $m = 0$.',
            keywords: ['mass of the spring', 'spring has mass', 'spring itself', 'hanger', 'effective mass'],
          },
        ],
        sampleAnswer:
          'The spring is not massless. Part of the spring moves up and down with the object, so the mass that is oscillating is a little larger than the hanging mass $m$. Even with nothing attached ($m = 0$), the spring would still oscillate with a period greater than zero, which gives a positive vertical intercept on the graph of $T^2$ versus $m$.',
      },
    ],
  },

  // =========================================================================
  // QQT 3 — Same force, same distance, different masses (Unit 3)
  // =========================================================================
  {
    id: 'phys1-frq-qqt-3',
    type: 'qqt',
    unit: 3,
    title: 'Qualitative/Quantitative Translation: Pushing Two Sleds the Same Distance',
    prompt:
      'Sled 1 has mass $m$ and sled 2 has mass $2m$. Both start at rest on level, frictionless ice. Each sled is pushed with the same constant horizontal force of magnitude $F$ across the same distance $d$, and then the force is removed.',
    totalPoints: 8,
    timeRecommendation: '~20 minutes',
    calculatorAllowed: true,
    parts: [
      {
        label: '(a)',
        prompt:
          'Indicate whether the kinetic energy of sled 2 at the end of the push is greater than, less than, or equal to the kinetic energy of sled 1. Then indicate which sled, if either, is moving faster at the end of the push. Justify your answers without deriving or manipulating equations.',
        maxPoints: 3,
        rubric: [
          {
            points: 1,
            description: 'Indicates that the kinetic energies are equal.',
            keywords: ['equal', 'same kinetic energy', 'the same'],
          },
          {
            points: 1,
            description:
              'Justifies with work: the same force acts through the same displacement, so the same work is done on each sled, and each sled starts with zero kinetic energy.',
            keywords: ['same work', 'work', 'same force', 'same distance', 'same displacement'],
          },
          {
            points: 1,
            description:
              'Indicates that sled 1 is faster, because with equal kinetic energies the sled with less mass must have the greater speed.',
            keywords: ['sled 1 is faster', 'sled 1 moves faster', 'less mass', 'smaller mass', 'lighter'],
          },
        ],
        sampleAnswer:
          'The kinetic energies are equal. The work done on a sled depends only on the force and on the distance the sled moves while the force acts. Both are the same for the two sleds, so the same amount of energy is transferred to each one. Both sleds start with no kinetic energy, so they end with the same kinetic energy.\n\nSled 1 is moving faster. The two sleds have the same kinetic energy, and sled 1 has less mass, so it needs a greater speed to have that same energy.',
      },
      {
        label: '(b)',
        prompt:
          'Derive expressions for the kinetic energy $K$ and the speed $v$ of a sled of mass $M$ at the end of the push, in terms of $F$, $d$, and $M$ as needed.',
        maxPoints: 3,
        rubric: [
          {
            points: 1,
            description: 'Applies the work-energy theorem with the sled starting from rest: $W = \\Delta K$, so $Fd = K - 0$.',
            keywords: ['work-energy', 'work energy', 'fd = ', 'w = ', 'delta k', 'Δk'],
          },
          {
            points: 1,
            description: 'Correct kinetic energy: $K = Fd$.',
            keywords: ['k = fd', 'fd'],
          },
          {
            points: 1,
            description: 'Correct speed: $v = \\sqrt{2Fd/M}$.',
            keywords: ['sqrt(2fd/m)', '√(2fd/m)', '2fd/m'],
          },
        ],
        sampleAnswer:
          'The push is the only force that does work on the sled, and it is parallel to the displacement:\n\n$W = Fd = \\Delta K = K - 0 \\Rightarrow K = Fd$.\n\nThen $\\tfrac{1}{2}Mv^2 = Fd \\Rightarrow v = \\sqrt{\\dfrac{2Fd}{M}}$.\n\n(Kinematics gives the same result: $a = F/M$ and $v^2 = 2ad$.)',
      },
      {
        label: '(c)',
        prompt: 'Explain how your expressions from part (b) are or are not consistent with your answers to part (a).',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description:
              'Kinetic energy: $K = Fd$ does not contain the mass, which is consistent with the claim that the kinetic energies are equal.',
            keywords: ['does not depend on mass', 'independent of mass', 'no mass', 'does not contain'],
          },
          {
            points: 1,
            description:
              'Speed: $v = \\sqrt{2Fd/M}$ decreases as $M$ increases (sled 2 has $1/\\sqrt{2}$ of the speed of sled 1), consistent with sled 1 being faster.',
            keywords: ['inversely', 'decreases', 'sqrt(2)', '√2', 'denominator', 'smaller speed'],
          },
        ],
        sampleAnswer:
          'The expression $K = Fd$ has no mass in it, so both sleds end with the same kinetic energy, which matches my answer in part (a).\n\nIn $v = \\sqrt{2Fd/M}$ the mass is in the denominator, so the sled with more mass ends with less speed. Sled 2 has twice the mass, so its speed is $1/\\sqrt{2} \\approx 0.71$ of the speed of sled 1. That also matches part (a), where I reasoned that sled 1 is faster.',
      },
    ],
  },

  // =========================================================================
  // QQT 4 — Hinged rods released from horizontal (Unit 5)
  // =========================================================================
  {
    id: 'phys1-frq-qqt-4',
    type: 'qqt',
    unit: 5,
    title: 'Qualitative/Quantitative Translation: Two Hinged Rods Released From Rest',
    prompt:
      'Rod A and rod B are uniform rods of the same mass $M$. Rod A has length $L$ and rod B has length $2L$. Each rod is attached at one end to a frictionless hinge on a wall and is held horizontal. Both rods are released from rest at the same instant. The rotational inertia of a uniform rod of mass $M$ and length $\\ell$ about one end is $\\tfrac{1}{3}M\\ell^2$.',
    totalPoints: 8,
    timeRecommendation: '~20 minutes',
    calculatorAllowed: true,
    parts: [
      {
        label: '(a)',
        prompt:
          'Indicate whether the magnitude of the angular acceleration of rod B immediately after release is greater than, less than, or equal to that of rod A. Justify your answer without deriving or manipulating equations.',
        maxPoints: 3,
        rubric: [
          {
            points: 1,
            description: 'Indicates that the angular acceleration of rod B is less than that of rod A.',
            keywords: ['less', 'smaller', 'rod a is greater', 'rod a has the greater'],
          },
          {
            points: 1,
            description:
              'Torque reasoning: the gravitational force is the same on both rods, but it acts at the center of rod B, which is twice as far from the hinge, so the torque on rod B is twice as large.',
            keywords: ['torque', 'twice as far', 'center of mass', 'lever arm', 'twice the torque', 'doubles'],
          },
          {
            points: 1,
            description:
              'Rotational inertia reasoning: the mass of rod B is spread twice as far from the hinge, and rotational inertia depends on the square of the distance, so it is four times as large, which more than offsets the doubled torque.',
            keywords: ['rotational inertia', 'four times', 'square of the distance', 'distance squared', 'harder to rotate'],
          },
        ],
        sampleAnswer:
          'The angular acceleration of rod B is less than that of rod A.\n\nGravity pulls on both rods with the same force, because they have the same mass. That force acts at the center of each rod. The center of rod B is twice as far from the hinge, so the torque on rod B is twice as large.\n\nBut the mass of rod B is also spread out twice as far from the hinge, and rotational inertia depends on the square of the distance from the axis. Rod B therefore has four times the rotational inertia. Twice the torque acting on four times the rotational inertia gives a smaller angular acceleration.',
      },
      {
        label: '(b)',
        prompt:
          'Derive an expression for the magnitude of the angular acceleration immediately after release for a uniform rod of mass $M$ and length $\\ell$, in terms of $M$, $\\ell$, and $g$ as needed.',
        maxPoints: 3,
        rubric: [
          {
            points: 1,
            description:
              'Writes the torque about the hinge due to the gravitational force acting at the center of the rod: $\\tau = Mg\\,\\dfrac{\\ell}{2}$.',
            keywords: ['mg(l/2)', 'mgl/2', 'mg l/2', 'torque'],
          },
          {
            points: 1,
            description: 'Applies the rotational form of Newton\u2019s second law about the hinge: $\\tau = I\\alpha$ with $I = \\tfrac{1}{3}M\\ell^2$.',
            keywords: ['tau = i', 'τ = i', 'i alpha', 'iα', '1/3 m'],
          },
          {
            points: 1,
            description: 'Correct expression: $\\alpha = \\dfrac{3g}{2\\ell}$.',
            keywords: ['3g/2l', '3g/(2l)', '3g / 2l', '3g/2ℓ'],
          },
        ],
        sampleAnswer:
          'Take torques about the hinge. The hinge force exerts no torque about that point, and the gravitational force $Mg$ acts at the center of the rod, a distance $\\ell/2$ from the hinge and perpendicular to the horizontal rod:\n\n$\\tau = Mg\\,\\dfrac{\\ell}{2}$.\n\n$\\tau = I\\alpha \\Rightarrow Mg\\,\\dfrac{\\ell}{2} = \\tfrac{1}{3}M\\ell^2\\,\\alpha \\Rightarrow \\alpha = \\dfrac{3g}{2\\ell}$.',
      },
      {
        label: '(c)',
        prompt: 'Explain how your expression from part (b) is or is not consistent with your answer to part (a).',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description:
              'States that $\\alpha = 3g/(2\\ell)$ is inversely proportional to the length, so the longer rod has the smaller angular acceleration (rod B has half that of rod A).',
            keywords: ['inversely', 'half', 'denominator', '1/l', 'longer rod'],
          },
          {
            points: 1,
            description:
              'Connects the expression to the reasoning in part (a): the torque is proportional to $\\ell$ and the rotational inertia to $\\ell^2$, so their ratio is proportional to $1/\\ell$, which agrees with part (a).',
            keywords: ['consistent', 'agrees', 'l^2', 'ℓ²', 'ratio', 'torque is proportional'],
          },
        ],
        sampleAnswer:
          'The expression $\\alpha = \\dfrac{3g}{2\\ell}$ has the length in the denominator, so doubling the length cuts the angular acceleration in half. Rod B has $\\alpha_B = \\dfrac{3g}{4L}$, which is half of $\\alpha_A = \\dfrac{3g}{2L}$.\n\nThis is consistent with part (a). In the derivation the torque is proportional to $\\ell$ and the rotational inertia is proportional to $\\ell^2$, so their ratio is proportional to $1/\\ell$. That is the same argument I made in words: twice the torque on four times the rotational inertia.',
      },
    ],
  },
]

// ============================================================================
// Accessor functions
// ============================================================================

export function getPhysics1FRQs(): Physics1FRQ[] {
  return physics1FRQs
}

export function getPhysics1FRQsByType(type: Physics1FRQType): Physics1FRQ[] {
  return physics1FRQs.filter((q) => q.type === type)
}

/** One FRQ of each real type, in exam order (MR, TBR, LAB, QQT): 40 points in 95 minutes. */
export function generateFullExamFRQs(): {
  questions: Physics1FRQ[]
  totalPoints: number
  totalMinutes: number
} {
  const questions = PHYSICS1_FRQ_TYPES.map(({ type }) => shuffleArray(getPhysics1FRQsByType(type))[0])
  return {
    questions,
    totalPoints: questions.reduce((sum, q) => sum + q.totalPoints, 0),
    totalMinutes: 95,
  }
}
