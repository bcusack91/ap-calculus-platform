// AP Physics C: Mechanics Free-Response Questions
// Built to the 2025+ exam: four typed FRQs per exam, 95 minutes, 40 points.
//   Mathematical Routines (MR) 10 · Translation Between Representations (TBR) 12
//   Experimental Design and Analysis (LAB) 10 · Qualitative/Quantitative Translation (QQT) 8
// Three or four questions per type and two questions per unit, calculus-based. Units follow the
// 2024-25 CED: 1 Kinematics, 2 Force and Translational Dynamics, 3 Work, Energy,
// and Power, 4 Linear Momentum, 5 Torque and Rotational Dynamics, 6 Energy and
// Momentum of Rotating Systems, 7 Oscillations.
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

export type PhysicsCMechFRQType = 'mr' | 'tbr' | 'lab' | 'qqt'

/** Exam order, labels, points, and suggested minutes for the four real FRQ types. */
export const PHYSICS_C_MECH_FRQ_TYPES: { type: PhysicsCMechFRQType; label: string; short: string; points: number; minutes: number }[] = [
  { type: 'mr', label: 'Mathematical Routines', short: 'MR', points: 10, minutes: 20 },
  { type: 'tbr', label: 'Translation Between Representations', short: 'TBR', points: 12, minutes: 25 },
  { type: 'lab', label: 'Experimental Design and Analysis', short: 'LAB', points: 10, minutes: 30 },
  { type: 'qqt', label: 'Qualitative/Quantitative Translation', short: 'QQT', points: 8, minutes: 20 },
]

export interface PhysicsCMechFRQ {
  id: string
  type: PhysicsCMechFRQType
  unit: number
  title: string
  prompt: string
  parts: FRQPart[]
  totalPoints: number
  /** Suggested minutes. */
  timeRecommendation: number
  calculatorAllowed: boolean
  dataTableHtml?: string
}

const mechFRQs: PhysicsCMechFRQ[] = [
  // =========================================================================
  // MR 1 — Falling sphere with a linear drag force (Units 1 and 2)
  // =========================================================================
  {
    id: 'mech-frq-mr-1',
    type: 'mr',
    unit: 2,
    title: 'Mathematical Routines: A Sphere Falling With Linear Drag',
    prompt:
      'A small sphere of mass $m = 0.20$ kg is released from rest at time $t = 0$ and falls vertically through a viscous fluid. The fluid exerts a resistive force of magnitude $bv$ directed opposite the velocity, where $v$ is the sphere\u2019s speed and $b = 0.50$ kg/s. Neglect the buoyant force. Take downward as positive, and use $g = 9.8$ m/s².',
    totalPoints: 10,
    timeRecommendation: 20,
    calculatorAllowed: true,
    parts: [
      {
        label: '(a)',
        prompt: 'Calculate the terminal speed $v_T$ of the sphere.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description:
              'At terminal speed the acceleration is zero, so the forces balance: $mg - bv_T = 0$.',
            keywords: ['mg - bv', 'mg − bv', 'mg = bv', 'mg/b', 'a = 0', 'net force is zero', 'forces balance'],
          },
          {
            points: 1,
            description: 'Correct answer with units: $v_T = mg/b = (0.20)(9.8)/0.50 \\approx 3.9$ m/s.',
            keywords: ['3.9', '3.92'],
          },
        ],
        sampleAnswer:
          'At terminal speed $a = 0$, so the drag balances the weight: $mg - bv_T = 0$.\n\n$v_T = \\dfrac{mg}{b} = \\dfrac{(0.20)(9.8)}{0.50} \\approx 3.9$ m/s.',
      },
      {
        label: '(b)',
        prompt:
          'Derive an expression for the speed $v(t)$ of the sphere as a function of time, in terms of $m$, $b$, $g$, and $t$.',
        maxPoints: 3,
        rubric: [
          {
            points: 1,
            description: 'Writes Newton\u2019s second law as a differential equation: $m\\dfrac{dv}{dt} = mg - bv$.',
            keywords: ['dv/dt', 'm dv', 'mdv'],
          },
          {
            points: 1,
            description:
              'Separates variables and integrates with the initial condition $v(0) = 0$ (appropriate limits or a constant of integration): $\\displaystyle\\int_0^v \\frac{dv\'}{g - (b/m)v\'} = \\int_0^t dt\'$.',
            keywords: ['separat', 'integrat', 'ln(', 'ln ', '∫'],
          },
          {
            points: 1,
            description: 'Correct expression: $v(t) = \\dfrac{mg}{b}\\left(1 - e^{-bt/m}\\right)$.',
            keywords: ['1 - e^', '1 − e^', '1-e^', 'e^(-bt/m)', 'e^{-bt/m}', 'e^-bt/m', 'e^(−bt/m)'],
          },
        ],
        sampleAnswer:
          'Newton\u2019s second law (down positive): $m\\dfrac{dv}{dt} = mg - bv$.\n\nSeparate variables: $\\dfrac{dv}{mg - bv} = \\dfrac{dt}{m}$. Integrate from $v = 0$ at $t = 0$:\n\n$-\\dfrac{1}{b}\\ln\\left(\\dfrac{mg - bv}{mg}\\right) = \\dfrac{t}{m} \\Rightarrow mg - bv = mg\\,e^{-bt/m}$.\n\n$v(t) = \\dfrac{mg}{b}\\left(1 - e^{-bt/m}\\right) = v_T\\left(1 - e^{-bt/m}\\right)$.',
      },
      {
        label: '(c)',
        prompt: 'Calculate the time at which the speed of the sphere is half its terminal speed.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description:
              'Sets $1 - e^{-bt/m} = \\tfrac{1}{2}$ and solves: $t = \\dfrac{m}{b}\\ln 2$.',
            keywords: ['ln 2', 'ln(2)', 'ln2', '= 1/2', '= 0.5'],
          },
          {
            points: 1,
            description: 'Correct answer with units: $t = (0.40\\text{ s})\\ln 2 \\approx 0.28$ s.',
            keywords: ['0.28', '0.277'],
          },
        ],
        sampleAnswer:
          '$\\tfrac{1}{2}v_T = v_T\\left(1 - e^{-bt/m}\\right) \\Rightarrow e^{-bt/m} = \\tfrac{1}{2} \\Rightarrow t = \\dfrac{m}{b}\\ln 2$.\n\nWith $m/b = 0.20/0.50 = 0.40$ s: $t = 0.40\\ln 2 \\approx 0.28$ s.',
      },
      {
        label: '(d)',
        prompt: 'Calculate the distance the sphere falls from $t = 0$ to the time found in part (c).',
        maxPoints: 3,
        rubric: [
          {
            points: 1,
            description: 'Integrates the velocity: $y = \\displaystyle\\int_0^{t} v(t\')\\,dt\'$.',
            keywords: ['∫', 'integral', 'integrat', 'area under'],
          },
          {
            points: 1,
            description:
              'Correct position function: $y(t) = v_T t - v_T\\dfrac{m}{b}\\left(1 - e^{-bt/m}\\right)$, which at $t = (m/b)\\ln 2$ is $v_T\\dfrac{m}{b}\\left(\\ln 2 - \\tfrac{1}{2}\\right)$.',
            keywords: ['(m/b)(1', 'm/b(1', 'ln 2 - 1/2', 'ln2 - 0.5', 'ln 2 - 0.5', 'ln(2) - 1/2', '(m/b)(ln'],
          },
          {
            points: 1,
            description: 'Correct answer with units: $y \\approx 0.30$ m.',
            keywords: ['0.30 m', '0.3 m', '0.303', '30 cm'],
          },
        ],
        sampleAnswer:
          '$y(t) = \\displaystyle\\int_0^t v_T\\left(1 - e^{-bt\'/m}\\right)dt\' = v_T t - v_T\\frac{m}{b}\\left(1 - e^{-bt/m}\\right)$.\n\nAt $t = (m/b)\\ln 2$, $e^{-bt/m} = \\tfrac{1}{2}$:\n\n$y = v_T\\dfrac{m}{b}\\left(\\ln 2 - \\tfrac{1}{2}\\right) = (3.92)(0.40)(0.193) \\approx 0.30$ m.',
      },
    ],
  },

  // =========================================================================
  // MR 2 — Nonuniform rod swinging about one end (Units 5 and 6)
  // =========================================================================
  {
    id: 'mech-frq-mr-2',
    type: 'mr',
    unit: 5,
    title: 'Mathematical Routines: A Nonuniform Rod Swinging About One End',
    prompt:
      'A thin rod of length $L = 1.5$ m lies along the $x$-axis from $x = 0$ to $x = L$. Its linear mass density increases with distance from the left end as $\\lambda(x) = \\beta x$, where $\\beta = 2.0$ kg/m². The rod can rotate without friction in a vertical plane about a horizontal axle through its left end ($x = 0$). Use $g = 9.8$ m/s².',
    totalPoints: 10,
    timeRecommendation: 20,
    calculatorAllowed: true,
    parts: [
      {
        label: '(a)',
        prompt:
          'Derive an expression for the total mass $M$ of the rod in terms of $\\beta$ and $L$. Then calculate its value.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description: 'Integrates the density along the rod: $M = \\displaystyle\\int_0^L \\beta x\\,dx$.',
            keywords: ['βx dx', 'beta x dx', 'λ dx', 'lambda dx', '∫', 'integral'],
          },
          {
            points: 1,
            description: 'Correct expression and value: $M = \\tfrac{1}{2}\\beta L^2 = 2.25$ kg.',
            keywords: ['2.25', '2.3 kg', 'βl^2/2', 'βl²/2'],
          },
        ],
        sampleAnswer:
          '$M = \\displaystyle\\int_0^L \\lambda\\,dx = \\int_0^L \\beta x\\,dx = \\frac{\\beta L^2}{2} = \\frac{(2.0)(1.5)^2}{2} = 2.25$ kg.',
      },
      {
        label: '(b)',
        prompt:
          'Derive an expression for the rotational inertia $I$ of the rod about the axle, in terms of $M$ and $L$.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description: 'Uses $I = \\displaystyle\\int x^2\\,dm = \\int_0^L \\beta x^3\\,dx = \\tfrac{1}{4}\\beta L^4$.',
            keywords: ['x^2 dm', 'x² dm', 'r^2 dm', 'r² dm', 'βx^3', 'βx³', 'beta x^3', 'x^3 dx', 'x³ dx'],
          },
          {
            points: 1,
            description: 'Correct expression in terms of $M$ and $L$: $I = \\tfrac{1}{2}ML^2$ (about 2.53 kg·m²).',
            keywords: ['1/2 ml^2', '1/2ml^2', 'ml^2/2', 'ml²/2', '1/2 ml²', '½ml', '2.53'],
          },
        ],
        sampleAnswer:
          '$I = \\displaystyle\\int_0^L x^2\\,dm = \\int_0^L x^2(\\beta x)\\,dx = \\frac{\\beta L^4}{4}$.\n\nSince $\\beta L^2 = 2M$: $I = \\dfrac{(2M)L^2}{4} = \\tfrac{1}{2}ML^2 = \\tfrac{1}{2}(2.25)(1.5)^2 \\approx 2.53$ kg·m².',
      },
      {
        label: '(c)',
        prompt: 'Calculate the distance of the rod\u2019s center of mass from the axle.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description: 'Uses $x_{cm} = \\dfrac{1}{M}\\displaystyle\\int x\\,dm = \\dfrac{1}{M}\\int_0^L \\beta x^2\\,dx$.',
            keywords: ['x dm', 'βx^2', 'βx²', 'beta x^2', 'x^2 dx', 'x² dx'],
          },
          {
            points: 1,
            description: 'Correct answer: $x_{cm} = \\tfrac{2}{3}L = 1.0$ m.',
            keywords: ['2l/3', '2/3 l', '(2/3)l', '1.0 m', '1 m'],
          },
        ],
        sampleAnswer:
          '$x_{cm} = \\dfrac{1}{M}\\displaystyle\\int_0^L x(\\beta x)\\,dx = \\frac{\\beta L^3/3}{\\beta L^2/2} = \\frac{2L}{3} = \\frac{2(1.5)}{3} = 1.0$ m.\n\nThe center of mass is past the midpoint because more of the mass is near the far end.',
      },
      {
        label: '(d)',
        prompt:
          'The rod is held horizontal and released from rest. Calculate the magnitude of its angular acceleration immediately after release.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description:
              'Applies the rotational form of Newton\u2019s second law with the weight acting at the center of mass: $Mg\\,x_{cm} = I\\alpha$.',
            keywords: ['τ = iα', 'τ=iα', 'torque', 'i alpha', 'iα'],
          },
          {
            points: 1,
            description: 'Correct answer with units: $\\alpha = \\dfrac{4g}{3L} \\approx 8.7$ rad/s².',
            keywords: ['8.7', '4g/3l', '4g/(3l)'],
          },
        ],
        sampleAnswer:
          'The weight acts at the center of mass, a lever arm $x_{cm} = 2L/3$ from the axle when the rod is horizontal:\n\n$\\tau = Mg\\left(\\tfrac{2L}{3}\\right) = I\\alpha = \\tfrac{1}{2}ML^2\\alpha \\Rightarrow \\alpha = \\dfrac{4g}{3L} = \\dfrac{4(9.8)}{3(1.5)} \\approx 8.7$ rad/s².',
      },
      {
        label: '(e)',
        prompt: 'Calculate the angular speed of the rod as it swings through the vertical position.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description:
              'Uses conservation of energy for the rod-Earth system: the center of mass falls $x_{cm}$, so $Mg\\,x_{cm} = \\tfrac{1}{2}I\\omega^2$.',
            keywords: ['1/2 iω', '1/2iω', '1/2 i omega', 'conservation of energy', 'energy is conserved', 'mgh = 1/2'],
          },
          {
            points: 1,
            description: 'Correct answer with units: $\\omega = \\sqrt{\\dfrac{8g}{3L}} \\approx 4.2$ rad/s.',
            keywords: ['4.2', '4.17', '8g/3l', '8g/(3l)'],
          },
        ],
        sampleAnswer:
          'Mechanical energy is conserved (frictionless axle). The center of mass drops $x_{cm} = 1.0$ m:\n\n$Mg\\,x_{cm} = \\tfrac{1}{2}I\\omega^2 \\Rightarrow (2.25)(9.8)(1.0) = \\tfrac{1}{2}(2.53)\\omega^2$\n\n$\\omega = \\sqrt{\\dfrac{8g}{3L}} = \\sqrt{17.4} \\approx 4.2$ rad/s.',
      },
    ],
  },

  // =========================================================================
  // TBR 1 — Potential-energy curve and force graph (Units 3 and 7)
  // =========================================================================
  {
    id: 'mech-frq-tbr-1',
    type: 'tbr',
    unit: 3,
    title: 'Translation Between Representations: Motion in a Double Potential Well',
    prompt:
      'A particle of mass $m = 0.50$ kg moves along the $x$-axis. The only force exerted on it is conservative, with potential energy $U(x) = Ax^4 - Bx^2$, where $A = 2.0$ J/m⁴ and $B = 4.0$ J/m². A graph of $U$ versus $x$ is a symmetric "W" shape: $U = 0$ at $x = 0$, minima of $-2.0$ J at $x = \\pm 1.0$ m, and $U$ rising back through zero at $x = \\pm 1.41$ m.',
    totalPoints: 12,
    timeRecommendation: 25,
    calculatorAllowed: true,
    parts: [
      {
        label: '(a)',
        prompt:
          'Derive an expression for the force $F_x(x)$ exerted on the particle. Then describe a graph of $F_x$ versus $x$ for $-1.5\\text{ m} \\le x \\le 1.5$ m, labeling every position where $F_x = 0$ and the value of $F_x$ at $x = 1.5$ m.',
        maxPoints: 3,
        rubric: [
          {
            points: 1,
            description: 'Uses $F_x = -dU/dx$ to obtain $F_x = 2Bx - 4Ax^3 = 8x - 8x^3$ (in newtons, $x$ in meters).',
            keywords: ['-du/dx', '−du/dx', '- du/dx', '8x - 8x^3', '8x − 8x^3', '8x-8x^3', '-8x^3 + 8x', '8x(1 - x^2)', '8x(1-x^2)'],
          },
          {
            points: 1,
            description: 'The graph crosses zero at $x = -1.0$ m, $0$, and $+1.0$ m.',
            keywords: ['±1', 'x = -1', 'x = −1', 'zeros at', 'zero at x = 0', '-1, 0', '−1, 0'],
          },
          {
            points: 1,
            description:
              'Correct signs: $F_x > 0$ for $x < -1$ m and $0 < x < 1$ m, $F_x < 0$ for $-1 < x < 0$ m and $x > 1$ m, with $F_x(1.5\\text{ m}) = -15$ N.',
            keywords: ['-15 n', '−15 n', '-15', '−15'],
          },
        ],
        sampleAnswer:
          '$F_x = -\\dfrac{dU}{dx} = -(4Ax^3 - 2Bx) = 8x - 8x^3 = 8x(1 - x^2)$.\n\nThe graph is an odd (point-symmetric) cubic. It is zero at $x = -1.0$, $0$, and $+1.0$ m. It is positive for $0 < x < 1$ m (peaking near $+3.1$ N at $x \\approx 0.58$ m) and negative for $x > 1$ m, falling to $F_x(1.5) = 8(1.5) - 8(3.375) = -15$ N. By symmetry it is negative for $-1 < x < 0$ m and positive for $x < -1$ m, reaching $+15$ N at $x = -1.5$ m.',
      },
      {
        label: '(b)',
        prompt:
          'Identify each equilibrium position and classify each as stable or unstable. Justify your classifications using both the $U(x)$ graph and the $F_x(x)$ graph.',
        maxPoints: 3,
        rubric: [
          {
            points: 1,
            description:
              'Equilibrium positions are $x = 0$ and $x = \\pm 1.0$ m, where the slope of $U(x)$ is zero and $F_x = 0$.',
            keywords: ['slope of u', 'slope of the u', 'du/dx = 0', 'f = 0', 'force is zero', 'f_x = 0'],
          },
          {
            points: 1,
            description:
              '$x = \\pm 1.0$ m are stable: they are minima of $U$, and $F_x$ goes from positive to negative through them, so a small displacement produces a restoring force.',
            keywords: ['minimum', 'minima', 'restoring', 'back toward'],
          },
          {
            points: 1,
            description:
              '$x = 0$ is unstable: it is a maximum of $U$, and $F_x$ goes from negative to positive through it, so a small displacement produces a force away from equilibrium.',
            keywords: ['unstable', 'maximum', 'away from'],
          },
        ],
        sampleAnswer:
          'Equilibrium requires $F_x = -dU/dx = 0$: $x = 0$ and $x = \\pm 1.0$ m.\n\n- $x = \\pm 1.0$ m are stable. They are the minima of $U(x)$. On the $F_x$ graph the force is positive just to the left and negative just to the right, so a small displacement in either direction produces a restoring force back toward equilibrium.\n- $x = 0$ is unstable. It is a local maximum of $U(x)$. The force is negative just to the left and positive just to the right, so a small displacement produces a force that pushes the particle farther away.',
      },
      {
        label: '(c)',
        prompt:
          'The particle is released from rest at $x = 0.50$ m. (i) Calculate the total mechanical energy of the system. (ii) Describe energy bar charts showing $K$, $U$, and the total energy at $x = 0.50$ m and at $x = 1.0$ m. (iii) Calculate the speed of the particle at $x = 1.0$ m. (iv) Determine the other position at which the particle momentarily comes to rest.',
        maxPoints: 4,
        rubric: [
          {
            points: 1,
            description: 'Total energy equals the potential energy at release: $E = U(0.50) = 2(0.0625) - 4(0.25) = -0.875$ J.',
            keywords: ['-0.875', '−0.875', '-0.88', '−0.88'],
          },
          {
            points: 1,
            description:
              'Bar charts: at $x = 0.50$ m, $K = 0$ and $U = E = -0.875$ J (a negative bar); at $x = 1.0$ m, $U = -2.0$ J (a longer negative bar) and $K = +1.125$ J, with the same total in both charts.',
            keywords: ['k = 0', 'negative bar', '1.125', '1.13', 'same total'],
          },
          {
            points: 1,
            description: 'Speed at $x = 1.0$ m: $\\tfrac{1}{2}mv^2 = 1.125$ J, so $v \\approx 2.1$ m/s.',
            keywords: ['2.1 m/s', '2.12', '√4.5', 'sqrt(4.5)'],
          },
          {
            points: 1,
            description:
              'Other turning point where $U(x) = E$: $2x^4 - 4x^2 + 0.875 = 0$ gives $x^2 = 1.75$, so $x \\approx 1.32$ m.',
            keywords: ['1.32', '1.3 m', 'sqrt(1.75)', '√1.75'],
          },
        ],
        sampleAnswer:
          '(i) Released from rest, so $E = U(0.50) = 2(0.50)^4 - 4(0.50)^2 = 0.125 - 1.000 = -0.875$ J.\n\n(ii) At $x = 0.50$ m: $K = 0$; $U = -0.875$ J (a bar below the axis); total $-0.875$ J. At $x = 1.0$ m: $U = -2.0$ J (a longer bar below the axis), $K = +1.125$ J (above the axis), total still $-0.875$ J.\n\n(iii) $K = E - U(1.0) = -0.875 - (-2.0) = 1.125$ J, so $v = \\sqrt{2K/m} = \\sqrt{2(1.125)/0.50} = \\sqrt{4.5} \\approx 2.1$ m/s.\n\n(iv) The particle turns around where $U(x) = E$: $2x^4 - 4x^2 = -0.875$. With $u = x^2$: $2u^2 - 4u + 0.875 = 0$, so $u = \\dfrac{4 \\pm 3}{4} = 0.25$ or $1.75$. The root $x = 0.50$ m is the release point; the other turning point is $x = \\sqrt{1.75} \\approx 1.32$ m. The particle oscillates between 0.50 m and 1.32 m.',
      },
      {
        label: '(d)',
        prompt:
          'A student claims: "If the particle is instead released from rest at $x = 0.10$ m, it will cross $x = 0$ and reach the region $x < 0$, because it starts so close to the origin." Evaluate the student\u2019s claim.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description: 'States that the claim is incorrect: the particle stays in the region $x > 0$.',
            keywords: ['incorrect', 'does not cross', 'cannot reach', 'never reaches', 'stays', 'remains'],
          },
          {
            points: 1,
            description:
              'Justifies with energy or force: $E = U(0.10) \\approx -0.040$ J is less than $U(0) = 0$, so the particle cannot reach $x = 0$; equivalently, at release $F_x \\approx +0.79$ N pushes it away from the origin.',
            keywords: ['-0.04', '−0.04', 'less than u(0)', 'barrier', 'away from the origin', 'not enough energy', '0.79'],
          },
        ],
        sampleAnswer:
          'The claim is incorrect. Released from rest at $x = 0.10$ m, the total energy is $E = U(0.10) = 2(0.10)^4 - 4(0.10)^2 \\approx -0.040$ J. Reaching $x = 0$ would require $U = 0 > E$, which would make the kinetic energy negative, so the particle can never get there. The force at release is $F_x = 8(0.10) - 8(0.10)^3 \\approx +0.79$ N, pointing away from the origin, so the particle moves to the right and oscillates in the right-hand well.',
      },
    ],
  },

  // =========================================================================
  // TBR 2 — Bowling ball that slides, then rolls (Units 5 and 6)
  // =========================================================================
  {
    id: 'mech-frq-tbr-2',
    type: 'tbr',
    unit: 6,
    title: 'Translation Between Representations: A Bowling Ball That Slides Before It Rolls',
    prompt:
      'A bowling ball, modeled as a uniform solid sphere of mass $M = 6.0$ kg and radius $R = 0.11$ m ($I = \\tfrac{2}{5}MR^2$ about its center), is launched along a level lane at $t = 0$ with a forward speed $v_0 = 7.0$ m/s and no rotation. The coefficient of kinetic friction between the ball and the lane is $\\mu_k = 0.20$. The ball slides as it begins to spin, until at time $t_1$ it rolls without slipping. Use $g = 9.8$ m/s².',
    totalPoints: 12,
    timeRecommendation: 25,
    calculatorAllowed: true,
    parts: [
      {
        label: '(a)',
        prompt:
          'Describe a force diagram for the ball while it is slipping, showing the point of application of each force. Indicate the direction of the frictional force and its effect on the ball\u2019s translational and rotational motion.',
        maxPoints: 3,
        rubric: [
          {
            points: 1,
            description:
              'Exactly three forces: the gravitational force downward at the center, the normal force upward at the contact point, and kinetic friction at the contact point.',
            keywords: ['three forces', 'normal force up', 'normal force upward', 'weight down', 'gravitational force down'],
          },
          {
            points: 1,
            description: 'Friction points backward, opposite the velocity of the ball\u2019s center, so it decreases the translational speed.',
            keywords: ['backward', 'opposite the velocity', 'opposite the motion', 'opposite to the motion', 'opposite its velocity'],
          },
          {
            points: 1,
            description:
              'Friction acts at the contact point, a distance $R$ below the center, so it exerts a torque about the center that increases the angular speed in the forward-rolling sense.',
            keywords: ['torque', 'at the contact point', 'at the bottom', 'increases the angular', 'spins up'],
          },
        ],
        sampleAnswer:
          'Three forces act: the gravitational force $Mg$ downward at the center, the normal force $F_N = Mg$ upward at the contact point, and kinetic friction $f_k = \\mu_k Mg$ at the contact point. The bottom of the ball slides forward over the lane, so friction points backward. It slows the center of mass, and because it acts at the contact point, a distance $R$ from the center, it also exerts a torque $f_kR$ about the center that spins the ball up in the forward-rolling direction.',
      },
      {
        label: '(b)',
        prompt:
          'Derive an expression for $t_1$ in terms of $v_0$, $\\mu_k$, and $g$. Then calculate its value.',
        maxPoints: 4,
        rubric: [
          {
            points: 1,
            description: 'Translational: $-\\mu_k Mg = Ma$, so $v = v_0 - \\mu_k g t$.',
            keywords: ['v0 - μ', 'v_0 - μ', 'v0 - mu', 'v0 − μ', 'a = -μ', 'a = −μ', 'μmg = ma', 'μkmg = ma'],
          },
          {
            points: 1,
            description:
              'Rotational: $\\mu_k MgR = \\tfrac{2}{5}MR^2\\alpha$, so $R\\omega = \\tfrac{5}{2}\\mu_k g t$.',
            keywords: ['5/2', '5μg/2', '5μkg/2', '2.5μ', 'iα', 'τ = i'],
          },
          {
            points: 1,
            description: 'Uses the rolling-without-slipping condition $v = R\\omega$ to define $t_1$.',
            keywords: ['v = rω', 'v = ωr', 'v = omega r', 'v = r omega', 'rolling without slipping when'],
          },
          {
            points: 1,
            description: 'Correct result: $t_1 = \\dfrac{2v_0}{7\\mu_k g} \\approx 1.0$ s.',
            keywords: ['2v0/(7', '2v_0/(7', '2v0/7', '1.02', '1.0 s'],
          },
        ],
        sampleAnswer:
          'Translation: $-\\mu_k Mg = Ma \\Rightarrow v(t) = v_0 - \\mu_k g t$.\n\nRotation about the center: $\\tau = \\mu_k MgR = \\tfrac{2}{5}MR^2\\alpha \\Rightarrow \\alpha = \\dfrac{5\\mu_k g}{2R}$, so $R\\omega(t) = \\tfrac{5}{2}\\mu_k g t$.\n\nRolling without slipping begins when $v = R\\omega$:\n\n$v_0 - \\mu_k g t_1 = \\tfrac{5}{2}\\mu_k g t_1 \\Rightarrow t_1 = \\dfrac{2v_0}{7\\mu_k g} = \\dfrac{2(7.0)}{7(0.20)(9.8)} \\approx 1.0$ s.',
      },
      {
        label: '(c)',
        prompt:
          'On the same axes, describe graphs of the speed $v$ of the ball\u2019s center and the rim speed $R\\omega$ as functions of time from $t = 0$ to $t = 2.0$ s. Label the starting values and the time and speed at which the graphs meet.',
        maxPoints: 3,
        rubric: [
          {
            points: 1,
            description: '$v$: a straight line starting at 7.0 m/s and decreasing with slope $-\\mu_k g = -1.96$ m/s².',
            keywords: ['-1.96', '−1.96', 'starts at 7', 'from 7.0', 'decreases linearly'],
          },
          {
            points: 1,
            description: '$R\\omega$: a straight line starting at zero and increasing with slope $\\tfrac{5}{2}\\mu_k g = 4.9$ m/s².',
            keywords: ['4.9', 'starts at 0', 'starts at zero', 'from zero'],
          },
          {
            points: 1,
            description:
              'The lines meet at $t_1 \\approx 1.0$ s at $v = \\tfrac{5}{7}v_0 = 5.0$ m/s; after that both are horizontal (constant) at 5.0 m/s.',
            keywords: ['5.0 m/s', '5 m/s', '5/7', 'horizontal'],
          },
        ],
        sampleAnswer:
          '$v$ starts at 7.0 m/s and decreases linearly with slope $-1.96$ m/s². $R\\omega$ starts at 0 and increases linearly with slope $+4.9$ m/s². The lines meet at $t_1 \\approx 1.02$ s, where both equal $7.0 - (1.96)(1.02) = 5.0$ m/s ($= \\tfrac{5}{7}v_0$). From $t_1$ to 2.0 s both graphs are the same horizontal line at 5.0 m/s, because a ball rolling without slipping on a level surface needs no friction.',
      },
      {
        label: '(d)',
        prompt:
          'A student claims: "Friction keeps acting on the ball after $t_1$, so the ball keeps losing kinetic energy all the way down the lane." Evaluate the claim, and calculate the kinetic energy converted to thermal energy before $t_1$.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description:
              'The claim is incorrect: once the ball rolls without slipping on level ground, no friction is needed (the contact point is at rest), so the kinetic energy stays constant.',
            keywords: ['incorrect', 'no friction', 'friction is zero', 'zero friction', 'stays constant', 'remains constant', 'does no work'],
          },
          {
            points: 1,
            description:
              'Energy dissipated: $K_0 = 147$ J and $K_1 = \\tfrac{1}{2}Mv^2 + \\tfrac{1}{2}I\\omega^2 = \\tfrac{7}{10}Mv^2 = 105$ J, so 42 J (2/7 of the initial energy) is converted to thermal energy.',
            keywords: ['42 j', '42.0', '42 joules', '2/7'],
          },
        ],
        sampleAnswer:
          'The claim is incorrect. After $t_1$ the contact point is momentarily at rest, so there is no sliding and no kinetic friction. On a level lane nothing else exerts a horizontal force or a torque about the center, so static friction is zero too, and the kinetic energy stays constant.\n\nBefore $t_1$: $K_0 = \\tfrac{1}{2}(6.0)(7.0)^2 = 147$ J. At $t_1$: $K_1 = \\tfrac{1}{2}Mv^2 + \\tfrac{1}{2}\\left(\\tfrac{2}{5}MR^2\\right)\\left(\\tfrac{v}{R}\\right)^2 = \\tfrac{7}{10}(6.0)(5.0)^2 = 105$ J. So $147 - 105 = 42$ J was converted to thermal energy while the ball slipped.',
      },
    ],
  },

  // =========================================================================
  // LAB 1 — Measuring g with a physical pendulum (Unit 7)
  // =========================================================================
  {
    id: 'mech-frq-lab-1',
    type: 'lab',
    unit: 7,
    title: 'Experimental Design and Analysis: Measuring g With a Physical Pendulum',
    prompt:
      'Students want to determine the acceleration due to gravity $g$ using a physical pendulum. They have a uniform meterstick of length $L = 1.00$ m with small holes drilled along it, a horizontal nail that fits through any hole as a pivot with negligible friction, a stopwatch, and a second meterstick for measuring. The pivot is a distance $d$ from the center of the meterstick. The rotational inertia of a uniform rod about its center is $\\tfrac{1}{12}ML^2$.',
    totalPoints: 10,
    timeRecommendation: 30,
    calculatorAllowed: true,
    dataTableHtml:
      '<table><tr><th>Pivot distance from center d (m)</th><td>0.10</td><td>0.15</td><td>0.20</td><td>0.30</td><td>0.40</td><td>0.50</td></tr><tr><th>Period T (s)</th><td>1.94</td><td>1.67</td><td>1.58</td><td>1.53</td><td>1.56</td><td>1.64</td></tr></table>',
    parts: [
      {
        label: '(a)',
        prompt:
          'Describe a procedure the students could use to measure the period $T$ for different values of $d$. Include enough detail that another student could repeat it.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description:
              'Measures $d$ and finds $T$ by releasing the stick from a small angle and timing several oscillations, then dividing by the number of oscillations.',
            keywords: ['small angle', 'small amplitude', '10 oscillations', 'ten oscillations', 'several oscillations', 'divide by'],
          },
          {
            points: 1,
            description:
              'Reduces experimental uncertainty: repeats the timing and averages, and/or uses several different values of $d$.',
            keywords: ['repeat', 'average', 'different d', 'different pivot', 'several values', 'different holes'],
          },
        ],
        sampleAnswer:
          '1. Hang the meterstick on the nail through a hole and measure $d$ from the nail to the 50 cm mark.\n2. Pull the stick aside by less than about 10° and release it from rest.\n3. Time 10 complete oscillations with the stopwatch and divide by 10 to get $T$.\n4. Repeat the timing three times and average.\n5. Repeat steps 1 to 4 for at least five different holes (values of $d$).',
      },
      {
        label: '(b)',
        prompt:
          'Derive an expression for the period $T$ of small oscillations in terms of $d$, $L$, and $g$.',
        maxPoints: 3,
        rubric: [
          {
            points: 1,
            description: 'Parallel-axis theorem: $I = \\tfrac{1}{12}ML^2 + Md^2$.',
            keywords: ['parallel axis', 'parallel-axis', 'ml^2/12 + md^2', 'ml²/12 + md²', '+ md^2', '+ md²'],
          },
          {
            points: 1,
            description:
              'Restoring torque $\\tau = -Mgd\\sin\\theta \\approx -Mgd\\,\\theta$ (small angle), giving simple harmonic motion with $\\omega^2 = Mgd/I$.',
            keywords: ['sin θ ≈ θ', 'sinθ ≈ θ', 'sin(θ) ≈ θ', 'small angle', 'mgd/i', '-mgdθ', '−mgdθ', '-mgd sin'],
          },
          {
            points: 1,
            description: 'Correct expression: $T = 2\\pi\\sqrt{\\dfrac{L^2/12 + d^2}{gd}}$.',
            keywords: ['2π√', '2pi sqrt', '2π sqrt', 'l^2/12 + d^2', 'l²/12 + d²', '(l^2 + 12d^2)'],
          },
        ],
        sampleAnswer:
          'About the pivot, $I = \\tfrac{1}{12}ML^2 + Md^2$ (parallel-axis theorem).\n\nThe weight acts at the center, so $\\tau = -Mgd\\sin\\theta \\approx -Mgd\\,\\theta$ for small angles. Then $I\\dfrac{d^2\\theta}{dt^2} = -Mgd\\,\\theta$, which is simple harmonic motion with $\\omega^2 = \\dfrac{Mgd}{I}$.\n\n$T = \\dfrac{2\\pi}{\\omega} = 2\\pi\\sqrt{\\dfrac{L^2/12 + d^2}{gd}}$.',
      },
      {
        label: '(c)',
        prompt:
          'The table shows the students\u2019 averaged data. (i) Using your expression from part (b), identify quantities that could be graphed to produce a straight line whose slope can be used to determine $g$. (ii) Calculate the values of those quantities for the data. (iii) Determine the slope of the best-fit line.',
        maxPoints: 3,
        rubric: [
          {
            points: 1,
            description:
              'Linearizes: $T^2 d = \\dfrac{4\\pi^2}{g}d^2 + \\dfrac{4\\pi^2 L^2}{12g}$, so graph $T^2 d$ (vertical) versus $d^2$ (horizontal). Any correct linearization earns this point.',
            keywords: ['t^2 d', 't²d', 't^2d', 't² d', 't^2*d', 't^2·d', 'd + l^2/(12d)', 'd + l²/(12d)'],
          },
          {
            points: 1,
            description:
              'Correct transformed values: $d^2$ = 0.010, 0.0225, 0.040, 0.090, 0.160, 0.250 m²; $T^2 d$ = 0.376, 0.418, 0.499, 0.702, 0.973, 1.345 s²·m.',
            keywords: ['0.376', '0.499', '0.702', '0.973', '1.345', '1.34'],
          },
          {
            points: 1,
            description: 'Slope of the best-fit line between 3.9 and 4.2 s²/m (least-squares value 4.03 s²/m).',
            keywords: ['4.03', '4.0 s', '4.04', '4.1', '3.9', '4.02'],
          },
        ],
        sampleAnswer:
          'Squaring and multiplying by $d$: $T^2 d = \\dfrac{4\\pi^2}{g}\\,d^2 + \\dfrac{4\\pi^2}{g}\\cdot\\dfrac{L^2}{12}$.\n\nSo $T^2 d$ versus $d^2$ is linear with slope $4\\pi^2/g$.\n\n$d^2$ (m²): 0.010, 0.0225, 0.040, 0.090, 0.160, 0.250\n\n$T^2 d$ (s²·m): 0.376, 0.418, 0.499, 0.702, 0.973, 1.345\n\nA best-fit line through about $(0, 0.334)$ and $(0.250, 1.343)$ has slope $\\approx 1.009/0.250 \\approx 4.03$ s²/m.',
      },
      {
        label: '(d)',
        prompt:
          'Use your slope to calculate $g$. Then determine what the vertical intercept of your best-fit line should equal according to the model, and state whether the data are consistent with it.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description: '$g = 4\\pi^2/\\text{slope}$, giving a value between 9.4 and 10.1 m/s² (about 9.8 m/s²).',
            keywords: ['9.8', '9.79', '9.7', '9.9', '9.6', '10.0'],
          },
          {
            points: 1,
            description:
              'The model predicts an intercept of $\\dfrac{4\\pi^2 L^2}{12g} \\approx 0.34$ s²·m; the best-fit intercept is about 0.33 s²·m, so the data are consistent. (For another valid linearization, the corresponding predicted intercept.)',
            keywords: ['0.33', '0.34', '0.336', '0.334'],
          },
        ],
        sampleAnswer:
          '$g = \\dfrac{4\\pi^2}{\\text{slope}} = \\dfrac{39.48}{4.03} \\approx 9.8$ m/s².\n\nThe model predicts the intercept $\\dfrac{4\\pi^2}{g}\\cdot\\dfrac{L^2}{12} = (4.03)(0.0833) \\approx 0.34$ s²·m. The best-fit intercept is about 0.33 s²·m, which agrees, so the data are consistent with the model (equivalently, the intercept gives $L \\approx 1.00$ m).',
      },
    ],
  },

  // =========================================================================
  // LAB 2 — Finding a cart's mass from impulse data (Units 4 and 1)
  // =========================================================================
  {
    id: 'mech-frq-lab-2',
    type: 'lab',
    unit: 4,
    title: 'Experimental Design and Analysis: A Cart\u2019s Mass From Impulse Data',
    prompt:
      'Students want to determine the mass $m$ of a cart using the impulse-momentum theorem, without a balance. The cart rolls along a level, low-friction track into a spring bumper on a force sensor fixed at the end of the track, and rebounds. A motion detector measures the cart\u2019s speed $v_i$ just before and $v_f$ just after the collision, and the force sensor records the force $F(t)$ the bumper exerts on the cart, 1000 times per second. The students launch the cart at five different speeds.',
    totalPoints: 10,
    timeRecommendation: 30,
    calculatorAllowed: true,
    dataTableHtml:
      '<table><tr><th>Speed before v<sub>i</sub> (m/s)</th><td>0.40</td><td>0.60</td><td>0.80</td><td>1.00</td><td>1.20</td></tr><tr><th>Speed after v<sub>f</sub> (m/s)</th><td>0.31</td><td>0.49</td><td>0.63</td><td>0.81</td><td>0.95</td></tr><tr><th>Area under F-t graph J (N·s)</th><td>0.36</td><td>0.54</td><td>0.72</td><td>0.89</td><td>1.08</td></tr></table>',
    parts: [
      {
        label: '(a)',
        prompt:
          'Describe how the students should determine the impulse $J$ for one trial from the force sensor data, and describe one way they could reduce experimental uncertainty.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description:
              'The impulse is the area under the force-time graph over the duration of the collision, found by numerically integrating (summing $F\\,\\Delta t$ over the samples).',
            keywords: ['area under', 'integrat', 'sum of f', 'f δt', 'fδt', 'f*dt'],
          },
          {
            points: 1,
            description: 'Reduces uncertainty: repeats each launch speed and averages, and/or uses many launch speeds.',
            keywords: ['repeat', 'average', 'several speeds', 'multiple trials', 'different speeds'],
          },
        ],
        sampleAnswer:
          'Select the part of the force-time graph from the instant the force rises from zero until it returns to zero. The impulse is the area under that curve: with 1000 samples per second, add up $F\\,\\Delta t$ for every sample, with $\\Delta t = 0.001$ s (or use the software\u2019s integral tool). To reduce uncertainty, repeat each launch speed three times and average the values of $v_i$, $v_f$, and $J$.',
      },
      {
        label: '(b)',
        prompt:
          'In trial 3, the force sensor graph is well modeled by $F(t) = F_{max}\\sin(\\pi t/\\Delta t)$ for $0 \\le t \\le \\Delta t$, with $F_{max} = 22.6$ N and $\\Delta t = 0.050$ s. Derive an expression for the impulse in terms of $F_{max}$ and $\\Delta t$. Then calculate its value and compare it with the value in the table.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description:
              'Integrates: $J = \\displaystyle\\int_0^{\\Delta t} F_{max}\\sin\\left(\\frac{\\pi t}{\\Delta t}\\right)dt = \\frac{2F_{max}\\Delta t}{\\pi}$.',
            keywords: ['2f_max', '2fmax', '2 f_max', '2 fmax', '2fδt/π', '/π', '/pi', 'cos(π'],
          },
          {
            points: 1,
            description: 'Correct value: $J \\approx 0.72$ N·s, which matches the table value for trial 3.',
            keywords: ['0.72', '0.719'],
          },
        ],
        sampleAnswer:
          '$J = \\displaystyle\\int_0^{\\Delta t} F_{max}\\sin\\left(\\frac{\\pi t}{\\Delta t}\\right)dt = F_{max}\\frac{\\Delta t}{\\pi}\\left[-\\cos\\left(\\frac{\\pi t}{\\Delta t}\\right)\\right]_0^{\\Delta t} = \\frac{2F_{max}\\Delta t}{\\pi}$.\n\n$J = \\dfrac{2(22.6)(0.050)}{\\pi} \\approx 0.72$ N·s, the same as the table value for trial 3.',
      },
      {
        label: '(c)',
        prompt:
          '(i) Using the impulse-momentum theorem, identify quantities that could be graphed to produce a straight line whose slope is the mass $m$. (ii) Calculate any quantities you need from the data, and describe the graph and best-fit line. (iii) Determine the slope of the best-fit line.',
        maxPoints: 4,
        rubric: [
          {
            points: 1,
            description:
              'The cart reverses direction, so $J = m(v_i + v_f)$ in terms of speeds; graph $J$ versus $(v_i + v_f)$. Any correct linearization earns this point.',
            keywords: ['v_i + v_f', 'vi + vf', 'v_f + v_i', 'vf + vi', 'sum of the speeds', 'sum of speeds', 'reverses direction'],
          },
          {
            points: 1,
            description: 'Correct values of $v_i + v_f$: 0.71, 1.09, 1.43, 1.81, 2.15 m/s.',
            keywords: ['0.71', '1.09', '1.43', '1.81', '2.15'],
          },
          {
            points: 1,
            description:
              'Axes labeled with units on linear scales; the points lie close to a straight line through (approximately) the origin, and the best-fit line passes among them.',
            keywords: ['best-fit', 'best fit', 'through the origin', 'straight line'],
          },
          {
            points: 1,
            description: 'Slope between 0.48 and 0.52 kg (least-squares value 0.50 kg).',
            keywords: ['0.50', '0.497', '0.49', '0.5 kg', '0.51'],
          },
        ],
        sampleAnswer:
          'Taking the direction toward the bumper as positive, $\\Delta p = m(-v_f) - m(v_i)$, so the impulse from the bumper has magnitude $J = m(v_i + v_f)$. A graph of $J$ (N·s, vertical) versus $v_i + v_f$ (m/s, horizontal) is a straight line through the origin with slope $m$.\n\n$v_i + v_f$ (m/s): 0.71, 1.09, 1.43, 1.81, 2.15\n\nThe five points fall close to a straight line through the origin. A best-fit line through $(0, 0)$ and about $(2.15, 1.07)$ has slope $\\approx 0.50$ kg (N·s per m/s).',
      },
      {
        label: '(d)',
        prompt:
          'Use your slope to determine $m$. A second student analyzes the same data using $J = m(v_i - v_f)$. Indicate whether that student\u2019s value of $m$ is greater than, less than, or equal to yours, and explain the error.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description: 'The mass equals the slope: $m \\approx 0.50$ kg.',
            keywords: ['0.50 kg', '0.5 kg', '0.497', 'm = 0.50', 'm = 0.5'],
          },
          {
            points: 1,
            description:
              'The second student\u2019s mass is much greater (about 4 kg for trial 3, since $0.72/0.17 \\approx 4.2$ kg) because that equation ignores the reversal of direction, using a change in velocity that is far too small.',
            keywords: ['greater', 'larger', 'too large', 'overestimat', 'direction', 'reverses'],
          },
        ],
        sampleAnswer:
          '$m = \\text{slope} \\approx 0.50$ kg.\n\nThe second student\u2019s value is much greater. Velocity is a vector: the cart moves toward the bumper at $v_i$ and away at $v_f$, so the change in velocity has magnitude $v_i + v_f$ (1.43 m/s in trial 3), not $v_i - v_f$ (0.17 m/s). Dividing the same impulse by the much smaller $v_i - v_f$ gives $m \\approx 0.72/0.17 \\approx 4.2$ kg, far too large.',
      },
    ],
  },

  // =========================================================================
  // QQT 1 — Ring dropped onto a spinning disk (Unit 6)
  // =========================================================================
  {
    id: 'mech-frq-qqt-1',
    type: 'qqt',
    unit: 6,
    title: 'Qualitative/Quantitative Translation: A Ring Dropped Onto a Spinning Disk',
    prompt:
      'A uniform disk of mass $M$ and radius $R$ ($I = \\tfrac{1}{2}MR^2$) spins freely about a frictionless vertical axle with angular speed $\\omega_0$. A thin ring of the same mass $M$ and radius $R$ ($I = MR^2$), initially not rotating, is dropped from a small height so that it lands flat on top of the disk, centered on the axle. Friction between the ring and the disk eventually makes them rotate together.',
    totalPoints: 8,
    timeRecommendation: 20,
    calculatorAllowed: true,
    parts: [
      {
        label: '(a)',
        prompt:
          'Indicate whether the final rotational kinetic energy of the disk-ring system is greater than, less than, or equal to the initial kinetic energy of the disk. Justify your answer without deriving or manipulating equations.',
        maxPoints: 3,
        rubric: [
          {
            points: 1,
            description: 'Indicates that the final kinetic energy is less.',
            keywords: ['is less', 'less than', 'decreases', 'smaller', 'lower', 'energy is lost'],
          },
          {
            points: 1,
            description:
              'Indicates that the angular momentum of the disk-ring system is conserved because the frictionless axle exerts no external torque about the axis.',
            keywords: ['angular momentum is conserved', 'conservation of angular momentum', 'no external torque', 'no net external torque'],
          },
          {
            points: 1,
            description:
              'Indicates that while the surfaces slip, kinetic friction between them converts some kinetic energy to thermal energy (a rotational inelastic collision); the same angular momentum shared by a larger rotational inertia means a slower rotation and less kinetic energy.',
            keywords: ['thermal', 'heat', 'slip', 'inelastic', 'internal energy'],
          },
        ],
        sampleAnswer:
          'The final kinetic energy is less. The axle is frictionless and the ring falls along the axis, so nothing exerts an external torque about the axle and the angular momentum of the disk-ring system stays the same. But until they rotate together, the ring slides over the disk, and kinetic friction between the rubbing surfaces converts some of the kinetic energy into thermal energy. This is the rotational version of a perfectly inelastic collision: the same angular momentum is shared by a larger rotational inertia, which turns more slowly and carries less kinetic energy.',
      },
      {
        label: '(b)',
        prompt:
          'Derive expressions for the final angular speed $\\omega_f$ in terms of $\\omega_0$, and for the ratio of the final kinetic energy to the initial kinetic energy, $K_f/K_0$.',
        maxPoints: 3,
        rubric: [
          {
            points: 1,
            description:
              'Writes conservation of angular momentum: $\\tfrac{1}{2}MR^2\\omega_0 = \\left(\\tfrac{1}{2}MR^2 + MR^2\\right)\\omega_f$.',
            keywords: ['1/2 mr^2 ω0', '1/2mr^2ω0', 'iω0 =', 'i1ω0', 'i_1ω_0', 'l_i = l_f', 'li = lf', '3/2 mr^2'],
          },
          {
            points: 1,
            description: 'Correct final angular speed: $\\omega_f = \\omega_0/3$.',
            keywords: ['ω0/3', 'ω_0/3', 'omega0/3', 'omega_0/3', 'w0/3', '(1/3)ω'],
          },
          {
            points: 1,
            description:
              'Correct ratio: $K_f/K_0 = \\dfrac{\\tfrac{1}{2}\\left(\\tfrac{3}{2}MR^2\\right)(\\omega_0/3)^2}{\\tfrac{1}{2}\\left(\\tfrac{1}{2}MR^2\\right)\\omega_0^2} = \\tfrac{1}{3}$.',
            keywords: ['kf/k0 = 1/3', 'k_f/k_0 = 1/3', 'one third of', 'one-third of', 'k0/3', 'k_0/3', 'ratio is 1/3', '= 1/3'],
          },
        ],
        sampleAnswer:
          'Angular momentum about the axle is conserved:\n\n$\\tfrac{1}{2}MR^2\\omega_0 = \\left(\\tfrac{1}{2}MR^2 + MR^2\\right)\\omega_f = \\tfrac{3}{2}MR^2\\omega_f \\Rightarrow \\omega_f = \\dfrac{\\omega_0}{3}$.\n\n$K_0 = \\tfrac{1}{2}\\left(\\tfrac{1}{2}MR^2\\right)\\omega_0^2 = \\tfrac{1}{4}MR^2\\omega_0^2$\n\n$K_f = \\tfrac{1}{2}\\left(\\tfrac{3}{2}MR^2\\right)\\left(\\tfrac{\\omega_0}{3}\\right)^2 = \\tfrac{1}{12}MR^2\\omega_0^2$\n\n$K_f/K_0 = 1/3$.',
      },
      {
        label: '(c)',
        prompt: 'Explain how your result from part (b) is or is not consistent with your answer to part (a).',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description:
              'Uses functional dependence: for a fixed angular momentum, $K = L^2/(2I)$, so tripling the rotational inertia reduces the kinetic energy to one third.',
            keywords: ['l^2/2i', 'l²/2i', 'l^2/(2i)', 'l²/(2i)', 'triples', 'tripled', 'three times', 'inversely'],
          },
          {
            points: 1,
            description: 'Connects to part (a): $K_f/K_0 = 1/3 < 1$, so the kinetic energy decreases, consistent with "less".',
            keywords: ['consistent', 'agrees', 'matches'],
          },
        ],
        sampleAnswer:
          'For a fixed angular momentum $L$, the kinetic energy is $K = \\dfrac{L^2}{2I}$, inversely proportional to the rotational inertia. Adding the ring triples the rotational inertia ($\\tfrac{1}{2}MR^2 \\to \\tfrac{3}{2}MR^2$) while $L$ is unchanged, so $K$ falls to one third. Since $K_f/K_0 = 1/3 < 1$, this is consistent with my answer in part (a) that the kinetic energy decreases; the missing two thirds became thermal energy.',
      },
    ],
  },

  // =========================================================================
  // QQT 2 — Stopping on a surface whose friction grows with distance (Units 3 and 2)
  // =========================================================================
  {
    id: 'mech-frq-qqt-2',
    type: 'qqt',
    unit: 3,
    title: 'Qualitative/Quantitative Translation: Stopping Where Friction Grows With Distance',
    prompt:
      'A block of mass $m$ slides on a frictionless horizontal surface with speed $v_0$. At $x = 0$ it enters a rough horizontal region where the coefficient of kinetic friction increases with distance as $\\mu_k(x) = \\gamma x$, where $\\gamma$ is a positive constant. The block comes to rest at $x = D$. Air resistance is negligible.',
    totalPoints: 8,
    timeRecommendation: 20,
    calculatorAllowed: true,
    parts: [
      {
        label: '(a)',
        prompt:
          'An identical block enters the rough region with speed $2v_0$. Indicate whether its stopping distance is greater than $2D$, equal to $2D$, or less than $2D$. Justify your answer without deriving or manipulating equations.',
        maxPoints: 3,
        rubric: [
          {
            points: 1,
            description: 'Indicates that the stopping distance equals $2D$.',
            keywords: ['equal to 2d', 'exactly twice', 'twice the distance', 'twice as far', '= 2d', 'equals 2d'],
          },
          {
            points: 1,
            description: 'Indicates that the second block starts with four times the kinetic energy.',
            keywords: ['four times', '4 times', 'quadruple', '4k'],
          },
          {
            points: 1,
            description:
              'Indicates that the friction force grows in proportion to the distance traveled, so the work done by friction (the triangular area under a force-versus-position graph) grows as the square of the distance; doubling the distance gives four times the work.',
            keywords: ['triangle', 'area under', 'square of the distance', 'proportional to the distance', 'grows linearly', 'increases linearly', 'twice the average', 'average friction'],
          },
        ],
        sampleAnswer:
          'The stopping distance is exactly $2D$. Doubling the speed gives the block four times the kinetic energy, so friction must do four times as much negative work. The friction force is not constant: it grows in proportion to the distance into the rough region, so a graph of friction force versus position is a straight line from the origin, and the work is the triangular area under it. If the distance doubles, both the base and the height of that triangle double, so the area (the work) is four times as large. Four times the work needs exactly twice the distance.',
      },
      {
        label: '(b)',
        prompt: 'Derive an expression for $D$ in terms of $v_0$, $\\gamma$, and $g$.',
        maxPoints: 3,
        rubric: [
          {
            points: 1,
            description:
              'Writes the work done by the position-dependent friction force as an integral, $W_f = -\\displaystyle\\int_0^D \\gamma m g x\\,dx$ (or uses $a = v\\,dv/dx$).',
            keywords: ['∫', 'integral', 'γmgx', 'γ m g x', 'gamma m g x', 'v dv/dx', 'vdv/dx'],
          },
          {
            points: 1,
            description: 'Applies the work-energy theorem: $-\\tfrac{1}{2}\\gamma m g D^2 = 0 - \\tfrac{1}{2}mv_0^2$.',
            keywords: ['1/2 γmgd^2', '1/2γmgd^2', 'γmgd^2/2', 'γmgd²/2', 'work-energy', 'work energy', '1/2 mv0^2', '1/2mv0^2'],
          },
          {
            points: 1,
            description: 'Correct expression: $D = \\dfrac{v_0}{\\sqrt{\\gamma g}}$.',
            keywords: ['v0/sqrt(γg)', 'v0/√(γg)', 'v_0/sqrt', 'v0/sqrt(gamma g)', 'v0/√γg', 'v_0/√', 'v0/sqrt(gγ)', 'v0/√(gγ)'],
          },
        ],
        sampleAnswer:
          'The normal force is $mg$, so the friction force at position $x$ is $f = \\mu_k(x)mg = \\gamma m g x$, opposite the motion.\n\nWork done by friction: $W_f = -\\displaystyle\\int_0^D \\gamma m g x\\,dx = -\\tfrac{1}{2}\\gamma m g D^2$.\n\nWork-energy theorem: $-\\tfrac{1}{2}\\gamma m g D^2 = 0 - \\tfrac{1}{2}mv_0^2 \\Rightarrow D = \\dfrac{v_0}{\\sqrt{\\gamma g}}$.',
      },
      {
        label: '(c)',
        prompt: 'Explain how your expression from part (b) is or is not consistent with your answer to part (a).',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description:
              'Uses functional dependence: $D$ is directly proportional to $v_0$ (and independent of mass), so doubling $v_0$ doubles $D$.',
            keywords: ['directly proportional', 'proportional to v0', 'proportional to v_0', 'linear in v', 'doubles'],
          },
          {
            points: 1,
            description: 'Connects to part (a): the new stopping distance is exactly $2D$, consistent with the prediction.',
            keywords: ['consistent', 'agrees', 'matches'],
          },
        ],
        sampleAnswer:
          'In $D = v_0/\\sqrt{\\gamma g}$, the stopping distance is directly proportional to $v_0$, and the mass cancels. Doubling $v_0$ therefore doubles $D$, giving exactly $2D$. This is consistent with part (a): four times the kinetic energy requires twice the distance because the work done by friction grows as the square of the distance.',
      },
    ],
  },
  // =========================================================================
  // MR 3 — Motion from a velocity function (Unit 1: Kinematics)
  // =========================================================================
  {
    id: 'mech-frq-mr-3',
    type: 'mr',
    unit: 1,
    title: 'Mathematical Routines: Motion Described by a Velocity Function',
    prompt:
      'A particle moves along the $x$-axis. Its velocity as a function of time is $v(t) = 12 - 3t^2$, where $v$ is in meters per second and $t$ is in seconds. At $t = 0$ the particle is at $x = 2.0$ m.',
    totalPoints: 10,
    timeRecommendation: 20,
    calculatorAllowed: true,
    parts: [
      {
        label: '(a)',
        prompt: 'Derive an expression for the acceleration of the particle as a function of time, and calculate the acceleration at $t = 1.0$ s.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description: 'Differentiates the velocity: $a(t) = \\dfrac{dv}{dt} = -6t$.',
            keywords: ['dv/dt', '-6t', 'derivative'],
          },
          {
            points: 1,
            description: 'Correct value with units: $a(1.0) = -6.0$ m/s².',
            keywords: ['-6.0 m/s', '-6 m/s', 'a = -6'],
          },
        ],
        sampleAnswer: '$a(t) = \\dfrac{dv}{dt} = \\dfrac{d}{dt}(12 - 3t^2) = -6t$.\n\nAt $t = 1.0$ s, $a = -6.0$ m/s².',
      },
      {
        label: '(b)',
        prompt:
          'Derive an expression for the position of the particle as a function of time. Then determine the time $t > 0$ at which the particle is momentarily at rest and its position at that time.',
        maxPoints: 3,
        rubric: [
          {
            points: 1,
            description: 'Integrates the velocity and applies the initial condition: $x(t) = 2.0 + 12t - t^3$.',
            keywords: ['integral', 'integrate', '12t - t^3', '2 + 12t', '+ c'],
          },
          {
            points: 1,
            description: 'Sets $v = 0$: $12 - 3t^2 = 0$, so $t = 2.0$ s.',
            keywords: ['v = 0', 't = 2', '2.0 s', 't^2 = 4'],
          },
          {
            points: 1,
            description: 'Correct position with units: $x(2.0) = 2.0 + 24 - 8.0 = 18$ m.',
            keywords: ['18 m', 'x = 18'],
          },
        ],
        sampleAnswer:
          '$x(t) = x_0 + \\displaystyle\\int_0^t v\\,dt\' = 2.0 + 12t - t^3$.\n\nThe particle is at rest when $v = 0$: $12 - 3t^2 = 0 \\Rightarrow t^2 = 4 \\Rightarrow t = 2.0$ s.\n\n$x(2.0) = 2.0 + 12(2.0) - (2.0)^3 = 2.0 + 24 - 8.0 = 18$ m.',
      },
      {
        label: '(c)',
        prompt: 'Calculate the total distance traveled by the particle from $t = 0$ to $t = 3.0$ s.',
        maxPoints: 3,
        rubric: [
          {
            points: 1,
            description: 'Recognizes that the particle reverses direction at $t = 2.0$ s, so the distance must be found in two pieces (or by integrating $|v|$).',
            keywords: ['reverses', 'changes direction', 'turns around', 'two parts', '|v|', 'absolute value'],
          },
          {
            points: 1,
            description: 'Correct position at 3.0 s: $x(3.0) = 2.0 + 36 - 27 = 11$ m.',
            keywords: ['11 m', 'x(3) = 11', 'x = 11'],
          },
          {
            points: 1,
            description: 'Correct total distance: $(18 - 2.0) + (18 - 11) = 16 + 7.0 = 23$ m.',
            keywords: ['23 m', '16 + 7'],
          },
        ],
        sampleAnswer:
          'The velocity is positive for $t < 2.0$ s and negative afterward, so the particle moves in the $+x$ direction, stops at $x = 18$ m, and then moves back.\n\n$x(3.0) = 2.0 + 12(3.0) - (3.0)^3 = 2.0 + 36 - 27 = 11$ m.\n\nDistance from 0 to 2.0 s: $18 - 2.0 = 16$ m. Distance from 2.0 s to 3.0 s: $18 - 11 = 7.0$ m.\n\nTotal distance $= 16 + 7.0 = 23$ m.',
      },
      {
        label: '(d)',
        prompt:
          'Calculate the average velocity and the average speed of the particle from $t = 0$ to $t = 3.0$ s, and explain why they are different.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description: 'Correct average velocity: $\\dfrac{\\Delta x}{\\Delta t} = \\dfrac{11 - 2.0}{3.0} = 3.0$ m/s.',
            keywords: ['3.0 m/s', '3 m/s', '9/3', 'displacement'],
          },
          {
            points: 1,
            description:
              'Correct average speed, $\\dfrac{23}{3.0} \\approx 7.7$ m/s, with the explanation that distance exceeds the magnitude of the displacement because the particle reverses direction.',
            keywords: ['7.7 m/s', '7.67', '23/3', 'reverses', 'distance'],
          },
        ],
        sampleAnswer:
          'Average velocity $= \\dfrac{\\Delta x}{\\Delta t} = \\dfrac{11 - 2.0}{3.0} = 3.0$ m/s.\n\nAverage speed $= \\dfrac{\\text{distance}}{\\Delta t} = \\dfrac{23}{3.0} \\approx 7.7$ m/s.\n\nThey differ because the particle reverses direction at 2.0 s. The displacement counts only the net change in position (9.0 m), while the distance counts the whole path (23 m).',
      },
    ],
  },

  // =========================================================================
  // TBR 3 — Projectile launched from a cliff (Unit 1: Kinematics)
  // =========================================================================
  {
    id: 'mech-frq-tbr-3',
    type: 'tbr',
    unit: 1,
    title: 'Translation Between Representations: A Ball Launched From a Cliff',
    prompt:
      'A ball is launched from the edge of a cliff with an initial speed $v_0 = 20$ m/s at an angle $\\theta = 30^\\circ$ above the horizontal. The launch point is $15$ m above level ground. Take the launch point as the origin, with $+x$ horizontal in the direction of the launch and $+y$ upward. Air resistance is negligible. Use $g = 9.8$ m/s².',
    totalPoints: 12,
    timeRecommendation: 25,
    calculatorAllowed: true,
    parts: [
      {
        label: '(a)',
        prompt:
          'Describe the graphs of the velocity components $v_x$ and $v_y$ as functions of time, from launch until just before the ball lands. Give the initial value of each component and the time at which $v_y = 0$.',
        maxPoints: 3,
        rubric: [
          {
            points: 1,
            description: 'The $v_x$ graph is a horizontal line at $v_0\\cos\\theta \\approx 17$ m/s (17.3 m/s).',
            keywords: ['horizontal line', 'constant', '17.3', '17 m/s'],
          },
          {
            points: 1,
            description: 'The $v_y$ graph is a straight line that starts at $v_0\\sin\\theta = +10$ m/s and has a slope of $-9.8$ m/s², continuing below zero.',
            keywords: ['10 m/s', 'straight line', '-9.8', 'negative slope', 'linear'],
          },
          {
            points: 1,
            description: 'The $v_y$ graph crosses zero at $t = 10/9.8 \\approx 1.0$ s (1.02 s), the top of the path.',
            keywords: ['1.02', '1.0 s', '10/9.8', 'top of the path', 'maximum height'],
          },
        ],
        sampleAnswer:
          '$v_x$: there is no horizontal force, so $v_x$ is constant. The graph is a horizontal line at $v_0\\cos\\theta = 20\\cos 30^\\circ \\approx 17.3$ m/s.\n\n$v_y$: the graph is a straight line with slope $-g = -9.8$ m/s². It starts at $v_0\\sin\\theta = 20\\sin 30^\\circ = +10$ m/s, crosses zero at $t = 10/9.8 \\approx 1.02$ s (the top of the path), and keeps decreasing to about $-20$ m/s just before landing.',
      },
      {
        label: '(b)',
        prompt:
          'Derive an equation for the path of the ball, $y$ as a function of $x$, in terms of $v_0$, $\\theta$, and $g$. Then write the equation with numerical coefficients.',
        maxPoints: 3,
        rubric: [
          {
            points: 1,
            description: 'Writes both position equations: $x = v_0\\cos\\theta\\,t$ and $y = v_0\\sin\\theta\\,t - \\tfrac{1}{2}gt^2$.',
            keywords: ['v_0 cos', 'v0 cos', 'v_0 sin', '1/2 g t', '1/2gt'],
          },
          {
            points: 1,
            description: 'Eliminates the time to obtain $y = x\\tan\\theta - \\dfrac{g x^2}{2v_0^2\\cos^2\\theta}$.',
            keywords: ['tan', 'x tan', 'gx^2', 'g x^2', '2v_0^2 cos^2', 'eliminate'],
          },
          {
            points: 1,
            description: 'Correct numerical form: $y = 0.577x - 0.0163x^2$ (with $x$ and $y$ in meters).',
            keywords: ['0.577', '0.58', '0.0163', '0.016'],
          },
        ],
        sampleAnswer:
          '$x = v_0\\cos\\theta\\,t \\Rightarrow t = \\dfrac{x}{v_0\\cos\\theta}$.\n\n$y = v_0\\sin\\theta\\,t - \\tfrac{1}{2}gt^2 = x\\tan\\theta - \\dfrac{g x^2}{2v_0^2\\cos^2\\theta}$.\n\nWith numbers: $\\tan 30^\\circ = 0.577$ and $\\dfrac{9.8}{2(20)^2\\cos^2 30^\\circ} = \\dfrac{9.8}{600} = 0.0163$ m⁻¹, so\n\n$y = 0.577x - 0.0163x^2$, a parabola that opens downward.',
      },
      {
        label: '(c)',
        prompt: 'Calculate the time at which the ball strikes the ground and the horizontal distance from the launch point to the landing point.',
        maxPoints: 3,
        rubric: [
          {
            points: 1,
            description: 'Sets $y = -15$ m in the vertical position equation: $-15 = 10t - 4.9t^2$.',
            keywords: ['-15', '4.9t^2', '10t - 4.9', 'quadratic'],
          },
          {
            points: 1,
            description: 'Correct time (the positive root): $t \\approx 3.0$ s (3.05 s).',
            keywords: ['3.05', '3.0 s', '3.04', '3.1 s'],
          },
          {
            points: 1,
            description: 'Correct horizontal distance: $x = (17.3)(3.05) \\approx 53$ m.',
            keywords: ['53 m', '52.8', '52.7', '52.9'],
          },
        ],
        sampleAnswer:
          'The ground is at $y = -15$ m:\n\n$-15 = 10t - 4.9t^2 \\Rightarrow 4.9t^2 - 10t - 15 = 0$\n\n$t = \\dfrac{10 + \\sqrt{(10)^2 + 4(4.9)(15)}}{2(4.9)} = \\dfrac{10 + 19.85}{9.8} \\approx 3.05$ s (the negative root is discarded).\n\n$x = v_0\\cos\\theta\\,t = (17.3)(3.05) \\approx 53$ m.',
      },
      {
        label: '(d)',
        prompt:
          'Describe the graph of the speed of the ball as a function of time, from launch until just before it lands. Give the speed at launch, the minimum speed and when it occurs, and the speed just before landing.',
        maxPoints: 3,
        rubric: [
          {
            points: 1,
            description: 'The speed starts at 20 m/s and decreases to a minimum of 17.3 m/s (it never reaches zero, because $v_x$ is never zero).',
            keywords: ['20 m/s', '17.3', '17 m/s', 'minimum', 'never zero'],
          },
          {
            points: 1,
            description: 'The minimum occurs at the top of the path, $t \\approx 1.0$ s, where $v_y = 0$.',
            keywords: ['1.02', '1.0 s', 'top of the path', 'v_y = 0', 'maximum height'],
          },
          {
            points: 1,
            description:
              'The speed then increases to about 26 m/s just before landing, from $\\sqrt{v_x^2 + v_y^2}$ or from energy conservation, $\\sqrt{v_0^2 + 2g(15)}$.',
            keywords: ['26 m/s', '26.3', 'sqrt(694)', 'energy'],
          },
        ],
        sampleAnswer:
          'Speed is $\\sqrt{v_x^2 + v_y^2}$. It starts at 20 m/s and decreases as $v_y$ shrinks. The minimum is at the top of the path, at $t \\approx 1.02$ s, where $v_y = 0$ and the speed equals $v_x = 17.3$ m/s. The speed never reaches zero.\n\nAfter that the speed increases. Just before landing, $v_y = 10 - (9.8)(3.05) \\approx -19.9$ m/s, so the speed is $\\sqrt{(17.3)^2 + (19.9)^2} \\approx 26$ m/s. Energy conservation gives the same value: $\\sqrt{v_0^2 + 2g(15)} = \\sqrt{400 + 294} \\approx 26.3$ m/s.\n\nThe graph is a smooth curve with a rounded minimum at 1.02 s, not two straight lines.',
      },
    ],
  },

  // =========================================================================
  // TBR 4 — Time-dependent force on a block (Unit 4: Linear Momentum)
  // =========================================================================
  {
    id: 'mech-frq-tbr-4',
    type: 'tbr',
    unit: 4,
    title: 'Translation Between Representations: A Time-Dependent Force on a Block',
    prompt:
      'A block of mass $m = 4.0$ kg slides on a level, frictionless surface. At $t = 0$ its velocity is $-4.0$ m/s (it is moving in the $-x$ direction). From $t = 0$ to $t = 4.0$ s a single horizontal force acts on the block, with $x$-component $F(t) = 12t - 3t^2$, where $F$ is in newtons and $t$ is in seconds. No horizontal force acts after $t = 4.0$ s.',
    totalPoints: 12,
    timeRecommendation: 25,
    calculatorAllowed: true,
    parts: [
      {
        label: '(a)',
        prompt:
          'Describe the graph of $F$ as a function of time from $t = 0$ to $t = 4.0$ s. Give its shape, the times at which $F = 0$, and the maximum value of $F$ and the time at which it occurs.',
        maxPoints: 3,
        rubric: [
          {
            points: 1,
            description: 'Shape: a parabola that opens downward and is positive throughout the interval.',
            keywords: ['parabola', 'opens downward', 'concave down', 'positive'],
          },
          {
            points: 1,
            description: 'Zeros at $t = 0$ and $t = 4.0$ s, from $3t(4 - t) = 0$.',
            keywords: ['t = 0', 't = 4', '4.0 s', '3t(4 - t)'],
          },
          {
            points: 1,
            description: 'Maximum from $dF/dt = 12 - 6t = 0$: $F = 12$ N at $t = 2.0$ s.',
            keywords: ['12 n', 't = 2', '2.0 s', 'df/dt', '12 - 6t'],
          },
        ],
        sampleAnswer:
          '$F(t) = 3t(4 - t)$ is a parabola that opens downward. It is zero at $t = 0$ and at $t = 4.0$ s and positive in between.\n\nThe maximum is where $\\dfrac{dF}{dt} = 12 - 6t = 0$, at $t = 2.0$ s: $F = 12(2.0) - 3(2.0)^2 = 12$ N. The graph is symmetric about $t = 2.0$ s.',
      },
      {
        label: '(b)',
        prompt: 'Calculate the impulse delivered to the block from $t = 0$ to $t = 4.0$ s and the velocity of the block at $t = 4.0$ s.',
        maxPoints: 3,
        rubric: [
          {
            points: 1,
            description: 'Writes the impulse as the integral of the force (the area under the force-time graph): $J = \\displaystyle\\int_0^{4.0}(12t - 3t^2)\\,dt$.',
            keywords: ['integral', 'integrate', 'area under', '6t^2 - t^3'],
          },
          {
            points: 1,
            description: 'Correct impulse: $J = [6t^2 - t^3]_0^{4.0} = 96 - 64 = 32$ N·s.',
            keywords: ['32 n', '32 kg', '96 - 64', 'j = 32'],
          },
          {
            points: 1,
            description: 'Applies the impulse-momentum theorem: $v_f = v_i + J/m = -4.0 + 32/4.0 = +4.0$ m/s.',
            keywords: ['4.0 m/s', '+4', 'impulse-momentum', '32/4'],
          },
        ],
        sampleAnswer:
          '$J = \\displaystyle\\int_0^{4.0}(12t - 3t^2)\\,dt = \\left[6t^2 - t^3\\right]_0^{4.0} = 96 - 64 = 32$ N·s, in the $+x$ direction.\n\n$J = m(v_f - v_i) \\Rightarrow v_f = v_i + \\dfrac{J}{m} = -4.0 + \\dfrac{32}{4.0} = +4.0$ m/s. The block ends up moving in the $+x$ direction at the same speed it started with.',
      },
      {
        label: '(c)',
        prompt:
          'Derive an expression for the velocity of the block as a function of time for $0 \\le t \\le 4.0$ s. Then describe the velocity-time graph: give the velocity at $t = 0$ and $t = 4.0$ s, state where the graph is steepest, and determine the time at which the block is momentarily at rest.',
        maxPoints: 3,
        rubric: [
          {
            points: 1,
            description: 'Correct expression: $v(t) = -4.0 + \\dfrac{1}{m}\\displaystyle\\int_0^t F\\,dt\' = -4.0 + 1.5t^2 - 0.25t^3$.',
            keywords: ['1.5t^2', '0.25t^3', '-4 + ', '(6t^2 - t^3)/4'],
          },
          {
            points: 1,
            description:
              'Correct values and shape: $-4.0$ m/s at $t = 0$ and $+4.0$ m/s at 4.0 s, with zero slope at $t = 0$ and $t = 4.0$ s and the steepest slope (3.0 m/s²) at 2.0 s.',
            keywords: ['-4.0 m/s', '4.0 m/s', 'steepest', 'zero slope', '3.0 m/s'],
          },
          {
            points: 1,
            description: 'Sets $v = 0$, $1.5t^2 - 0.25t^3 = 4.0$, and finds that the block is at rest at $t = 2.0$ s, the instant of maximum force.',
            keywords: ['t = 2', '2.0 s', 'v = 0', 'v(2'],
          },
        ],
        sampleAnswer:
          '$v(t) = v_i + \\dfrac{1}{m}\\displaystyle\\int_0^t F\\,dt\' = -4.0 + \\dfrac{6t^2 - t^3}{4.0} = -4.0 + 1.5t^2 - 0.25t^3$.\n\nValues: $v(0) = -4.0$ m/s and $v(4.0) = -4.0 + 24 - 16 = +4.0$ m/s.\n\nThe slope of the graph is the acceleration, $F/m$. It is zero at $t = 0$ and at $t = 4.0$ s, where the force is zero, and largest at $t = 2.0$ s, where $a = 12/4.0 = 3.0$ m/s². The graph is an S-shaped curve that always rises.\n\nThe block is momentarily at rest when $1.5t^2 - 0.25t^3 = 4.0$. Testing $t = 2.0$ s: $1.5(4.0) - 0.25(8.0) = 6.0 - 2.0 = 4.0$, so the block is at rest at $t = 2.0$ s, the same instant the force is largest. By the symmetry of the force-time graph, half of the impulse has been delivered by then, and half of 32 N·s is exactly enough to cancel the initial momentum.',
      },
      {
        label: '(d)',
        prompt:
          'Describe a momentum bar chart for the block with three bars: the initial momentum, the impulse, and the momentum at $t = 4.0$ s. Then calculate the average force on the block during the interval and compare it with the maximum force.',
        maxPoints: 3,
        rubric: [
          {
            points: 1,
            description: 'Correct initial momentum and impulse bars: $p_i = -16$ kg·m/s (below the axis) and $J = +32$ N·s (above the axis).',
            keywords: ['-16', '+32', '32'],
          },
          {
            points: 1,
            description: 'Correct final momentum bar, consistent with $p_i + J = p_f$: $p_f = +16$ kg·m/s.',
            keywords: ['+16', '16 kg', 'p_i + j'],
          },
          {
            points: 1,
            description: 'Correct average force, $F_{avg} = J/\\Delta t = 32/4.0 = 8.0$ N, which is two thirds of the 12 N maximum.',
            keywords: ['8.0 n', '8 n', '32/4', 'two thirds', '2/3'],
          },
        ],
        sampleAnswer:
          'Initial momentum: $p_i = (4.0)(-4.0) = -16$ kg·m/s, a bar 16 units below the axis.\n\nImpulse: $J = +32$ N·s, a bar 32 units above the axis.\n\nFinal momentum: $p_f = p_i + J = +16$ kg·m/s, a bar 16 units above the axis. (Check: $(4.0)(4.0) = 16$.)\n\n$F_{avg} = \\dfrac{J}{\\Delta t} = \\dfrac{32}{4.0} = 8.0$ N. That is two thirds of the 12 N maximum. A constant 8.0 N force for 4.0 s has the same area under its force-time graph as the parabola.',
      },
    ],
  },

  // =========================================================================
  // LAB 3 — Rotational inertia of a wheel (Unit 5)
  // =========================================================================
  {
    id: 'mech-frq-lab-3',
    type: 'lab',
    unit: 5,
    title: 'Experimental Design and Analysis: Rotational Inertia of a Wheel',
    prompt:
      'Students want to determine the rotational inertia $I$ of a wheel that rotates about a fixed horizontal axle. A light string is wrapped around a hub of radius $r$ on the wheel, passes over a light, low-friction pulley at the edge of the table, and supports a hanging object of mass $m$. When the object is released, the wheel turns with constant angular acceleration $\\alpha$, which is measured by a rotary motion sensor on the axle. The students also have a set of hanging objects of known mass and a caliper. The axle exerts a small, constant frictional torque $\\tau_f$ on the wheel.',
    totalPoints: 10,
    timeRecommendation: 30,
    calculatorAllowed: true,
    dataTableHtml:
      '<table><tr><th>Angular acceleration α (rad/s²)</th><td>1.0</td><td>2.0</td><td>3.0</td><td>4.0</td><td>5.0</td></tr><tr><th>Torque exerted by the string τ (N·m)</th><td>0.031</td><td>0.049</td><td>0.071</td><td>0.089</td><td>0.111</td></tr></table>',
    parts: [
      {
        label: '(a)',
        prompt:
          'Describe a procedure the students could use to collect data that would allow them to determine $I$. Include the quantities to be measured and the equipment used for each.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description:
              'Measures the hub radius with the caliper, and for a known hanging mass releases the object from rest and records the angular acceleration from the rotary motion sensor.',
            keywords: ['radius', 'caliper', 'rotary', 'angular acceleration', 'hanging mass', 'release'],
          },
          {
            points: 1,
            description: 'Repeats for several different hanging masses (and repeats trials to reduce uncertainty).',
            keywords: ['different masses', 'several masses', 'repeat', 'average', 'multiple trials'],
          },
        ],
        sampleAnswer:
          '1. Measure the diameter of the hub with the caliper and divide by 2 to get $r$.\n2. Wrap the string around the hub and attach a hanging object of known mass $m$.\n3. Release the object from rest and use the rotary motion sensor to record the angular velocity as a function of time. The slope of that graph is $\\alpha$.\n4. Repeat three times and average the values of $\\alpha$.\n5. Repeat steps 2 to 4 for at least five different hanging masses.',
      },
      {
        label: '(b)',
        prompt:
          'Derive an expression for the torque $\\tau$ exerted on the wheel by the string in terms of $m$, $g$, $r$, and $\\alpha$. Then write an equation relating $\\tau$, $\\alpha$, $I$, and $\\tau_f$, and state how $I$ can be found from a graph of $\\tau$ versus $\\alpha$.',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description:
              'Applies Newton\u2019s second law to the hanging object with $a = r\\alpha$: $mg - T = mr\\alpha$, so $\\tau = Tr = m(g - r\\alpha)r$.',
            keywords: ['mg - t', 'm(g - r', 'a = r alpha', 'a = rα', 'tr'],
          },
          {
            points: 1,
            description:
              'Applies the rotational form of Newton\u2019s second law to the wheel, $\\tau - \\tau_f = I\\alpha$, so $\\tau = I\\alpha + \\tau_f$ and the slope of $\\tau$ versus $\\alpha$ is $I$.',
            keywords: ['tau - tau_f', 'τ - τ_f', 'i alpha', 'iα', 'slope is i', 'slope = i', 'slope'],
          },
        ],
        sampleAnswer:
          'Hanging object (down is positive): $mg - T = ma$, and the string does not slip on the hub, so $a = r\\alpha$. Then $T = m(g - r\\alpha)$ and\n\n$\\tau = Tr = m(g - r\\alpha)r$.\n\nWheel: $\\tau - \\tau_f = I\\alpha \\Rightarrow \\tau = I\\alpha + \\tau_f$.\n\nA graph of $\\tau$ (vertical) versus $\\alpha$ (horizontal) is a straight line with slope $I$ and vertical intercept $\\tau_f$.',
      },
      {
        label: '(c)',
        prompt:
          'The table shows the torque values the students calculated from their measurements. Describe the graph of the data and the best-fit line, and calculate the slope of the best-fit line using points on the line rather than data points.',
        maxPoints: 4,
        rubric: [
          {
            points: 1,
            description: 'Describes axes labeled with quantities and units: $\\tau$ in N·m on the vertical axis and $\\alpha$ in rad/s² on the horizontal axis.',
            keywords: ['n·m', 'n m', 'rad/s', 'vertical axis', 'horizontal axis', 'axes'],
          },
          {
            points: 1,
            description: 'Uses linear scales that spread the data over most of the grid (for example 0 to 0.12 N·m and 0 to 5 rad/s²).',
            keywords: ['scale', 'linear', '0 to 0.12', '0 to 5'],
          },
          {
            points: 1,
            description: 'Describes a straight best-fit line that follows the trend of all five points and does not pass through the origin.',
            keywords: ['best-fit', 'best fit', 'straight line', 'trend', 'not through the origin', 'intercept'],
          },
          {
            points: 1,
            description:
              'Calculates the slope from two points on the line that are far apart, with units: about 0.020 N·m·s² (kg·m²), accept 0.019 to 0.021.',
            keywords: ['0.020', '0.02', 'kg·m', 'kg m^2', 'n·m·s'],
          },
        ],
        sampleAnswer:
          'Plot $\\tau$ (N·m) on the vertical axis from 0 to 0.12 N·m and $\\alpha$ (rad/s²) on the horizontal axis from 0 to 5.0 rad/s². The five points lie close to a straight line that does not pass through the origin.\n\nA best-fit line passes through about $(1.5\\text{ rad/s}^2, 0.040\\text{ N·m})$ and $(4.5\\text{ rad/s}^2, 0.100\\text{ N·m})$:\n\n$\\text{slope} = \\dfrac{0.100 - 0.040}{4.5 - 1.5} = \\dfrac{0.060}{3.0} = 0.020$ N·m·s².',
      },
      {
        label: '(d)',
        prompt: 'Use your slope to determine the rotational inertia of the wheel.',
        maxPoints: 1,
        rubric: [
          {
            points: 1,
            description: 'States $I$ equal to the slope with correct units: $I = 0.020$ kg·m².',
            keywords: ['0.020 kg', '0.02 kg', 'kg·m²', 'kg m^2', 'i = 0.02'],
          },
        ],
        sampleAnswer: 'The slope of $\\tau$ versus $\\alpha$ is the rotational inertia: $I = 0.020$ kg·m².',
      },
      {
        label: '(e)',
        prompt: 'Identify the physical quantity represented by the vertical intercept of the best-fit line, and give its approximate value.',
        maxPoints: 1,
        rubric: [
          {
            points: 1,
            description:
              'Identifies the intercept as the frictional torque of the axle, $\\tau_f \\approx 0.010$ N·m (the string torque needed just to keep the wheel turning with $\\alpha = 0$).',
            keywords: ['frictional torque', 'friction', '0.010', '0.01 n', 'tau_f', 'τ_f'],
          },
        ],
        sampleAnswer:
          'From $\\tau = I\\alpha + \\tau_f$, the intercept is the frictional torque exerted by the axle. Using the line, $\\tau_f = 0.040 - (0.020)(1.5) = 0.010$ N·m. The string must exert this much torque just to keep the wheel turning at constant angular velocity.',
      },
    ],
  },

  // =========================================================================
  // QQT 3 — Doubling both masses on an Atwood machine (Unit 2)
  // =========================================================================
  {
    id: 'mech-frq-qqt-3',
    type: 'qqt',
    unit: 2,
    title: 'Qualitative/Quantitative Translation: Doubling Both Masses on an Atwood Machine',
    prompt:
      'In arrangement 1, blocks of mass $m$ and $2m$ hang from the two ends of a light string that passes over a pulley of negligible mass and negligible friction. In arrangement 2, the blocks are replaced by blocks of mass $2m$ and $4m$ on an identical string and pulley. Each system is released from rest.',
    totalPoints: 8,
    timeRecommendation: 20,
    calculatorAllowed: true,
    parts: [
      {
        label: '(a)',
        prompt:
          'Indicate whether the magnitude of the acceleration of the blocks in arrangement 2 is greater than, less than, or equal to that in arrangement 1. Then indicate how the tension in the string in arrangement 2 compares with the tension in arrangement 1. Justify your answers without deriving or manipulating equations.',
        maxPoints: 3,
        rubric: [
          {
            points: 1,
            description: 'Indicates that the accelerations are equal.',
            keywords: ['equal', 'same acceleration', 'the same'],
          },
          {
            points: 1,
            description:
              'Justifies: the net force driving the system (the difference between the two weights) doubles, and the total mass being accelerated also doubles, so the acceleration is unchanged.',
            keywords: ['difference in weight', 'net force doubles', 'total mass doubles', 'both double', 'doubles'],
          },
          {
            points: 1,
            description:
              'Indicates that the tension in arrangement 2 is greater (twice as large), because each block has twice the mass and the same acceleration, so every force on it must be twice as large.',
            keywords: ['greater', 'twice', 'double', 'larger tension'],
          },
        ],
        sampleAnswer:
          'The accelerations are equal. What drives each system is the difference between the weights of its two blocks, and what resists is the total mass that has to be accelerated. In arrangement 2 the difference between the weights is twice as large, but the total mass is also twice as large, so the acceleration is the same.\n\nThe tension is greater in arrangement 2. Each block there has twice the mass of the corresponding block in arrangement 1 and the same acceleration, so the net force on it must be twice as large. Its weight is twice as large, so the tension must be twice as large too.',
      },
      {
        label: '(b)',
        prompt:
          'For an Atwood machine with blocks of mass $M_1$ and $M_2$, where $M_2 > M_1$, derive expressions for the magnitude of the acceleration of the blocks and for the tension in the string, in terms of $M_1$, $M_2$, and $g$.',
        maxPoints: 3,
        rubric: [
          {
            points: 1,
            description: 'Writes Newton\u2019s second law for each block with a consistent sign convention: $T - M_1 g = M_1 a$ and $M_2 g - T = M_2 a$.',
            keywords: ['t - m_1 g', 'm_2 g - t', 't - m1g', 'm2g - t', 'second law'],
          },
          {
            points: 1,
            description: 'Correct acceleration: $a = \\dfrac{(M_2 - M_1)g}{M_1 + M_2}$.',
            keywords: ['(m_2 - m_1)g', '(m2 - m1)g', 'm_1 + m_2', 'm1 + m2'],
          },
          {
            points: 1,
            description: 'Correct tension: $T = \\dfrac{2M_1 M_2 g}{M_1 + M_2}$.',
            keywords: ['2m_1 m_2', '2m1m2', '2 m_1 m_2 g'],
          },
        ],
        sampleAnswer:
          'The lighter block accelerates upward and the heavier block downward, with the same magnitude $a$:\n\n$T - M_1 g = M_1 a$ and $M_2 g - T = M_2 a$.\n\nAdding the equations: $(M_2 - M_1)g = (M_1 + M_2)a \\Rightarrow a = \\dfrac{(M_2 - M_1)g}{M_1 + M_2}$.\n\nSubstituting into the first equation: $T = M_1(g + a) = \\dfrac{2M_1 M_2 g}{M_1 + M_2}$.',
      },
      {
        label: '(c)',
        prompt: 'Explain how your expressions from part (b) are or are not consistent with your answers to part (a).',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description:
              'Acceleration: doubling both masses doubles the numerator and the denominator, so $a$ is unchanged ($g/3$ in both arrangements), consistent with part (a).',
            keywords: ['g/3', 'cancels', 'numerator and denominator', 'unchanged', 'ratio'],
          },
          {
            points: 1,
            description:
              'Tension: doubling both masses multiplies the numerator by 4 and the denominator by 2, so $T$ doubles ($\\tfrac{4}{3}mg$ to $\\tfrac{8}{3}mg$), consistent with part (a).',
            keywords: ['4/3', '8/3', 'doubles', 'twice', 'factor of 4'],
          },
        ],
        sampleAnswer:
          'Acceleration: arrangement 1 gives $a = \\dfrac{(2m - m)g}{3m} = \\dfrac{g}{3}$ and arrangement 2 gives $a = \\dfrac{(4m - 2m)g}{6m} = \\dfrac{g}{3}$. Doubling both masses doubles the numerator and the denominator, so the acceleration does not change, as I reasoned in part (a).\n\nTension: arrangement 1 gives $T = \\dfrac{2(m)(2m)g}{3m} = \\tfrac{4}{3}mg$ and arrangement 2 gives $T = \\dfrac{2(2m)(4m)g}{6m} = \\tfrac{8}{3}mg$. The numerator grows by a factor of 4 and the denominator by 2, so the tension doubles, which also matches part (a).',
      },
    ],
  },

  // =========================================================================
  // QQT 4 — Doubling the amplitude of a block-spring oscillator (Unit 7)
  // =========================================================================
  {
    id: 'mech-frq-qqt-4',
    type: 'qqt',
    unit: 7,
    title: 'Qualitative/Quantitative Translation: Doubling the Amplitude of an Oscillator',
    prompt:
      'A block of mass $m$ on a level, frictionless surface is attached to an ideal spring of spring constant $k$. In trial 1 the block is pulled a distance $A$ from equilibrium and released from rest. In trial 2 the same block is pulled a distance $2A$ from equilibrium and released from rest.',
    totalPoints: 8,
    timeRecommendation: 20,
    calculatorAllowed: true,
    parts: [
      {
        label: '(a)',
        prompt:
          'Indicate whether the period of the motion in trial 2 is greater than, less than, or equal to the period in trial 1. Then indicate how the maximum speed of the block in trial 2 compares with that in trial 1. Justify your answers without deriving or manipulating equations.',
        maxPoints: 3,
        rubric: [
          {
            points: 1,
            description: 'Indicates that the periods are equal.',
            keywords: ['equal', 'same period', 'the same'],
          },
          {
            points: 1,
            description:
              'Justifies: at every corresponding point of the motion the displacement, and so the spring force and the acceleration, is twice as large in trial 2, so the block moves twice as fast over twice the distance and takes the same time.',
            keywords: ['twice the force', 'twice the acceleration', 'twice the distance', 'twice as fast', 'proportional'],
          },
          {
            points: 1,
            description: 'Indicates that the maximum speed in trial 2 is greater (twice as large).',
            keywords: ['greater', 'twice', 'double', 'larger'],
          },
        ],
        sampleAnswer:
          'The periods are equal. The spring force is proportional to the displacement from equilibrium. In trial 2 the block is, at each stage of the motion, twice as far from equilibrium as in trial 1, so the force on it, and therefore its acceleration, is twice as large. With twice the acceleration at every stage, the block reaches twice the speed. It has twice as far to go, but it travels twice as fast the whole way, so each part of the cycle takes the same time.\n\nThe maximum speed in trial 2 is greater. By the same reasoning it is twice as large.',
      },
      {
        label: '(b)',
        prompt:
          'Starting from Newton\u2019s second law, write a differential equation for the position $x(t)$ of the block. Show that $x(t) = x_{max}\\cos(\\omega t)$, where $x_{max}$ is the amplitude, is a solution, and derive expressions for the period and for the maximum speed in terms of $m$, $k$, and $x_{max}$.',
        maxPoints: 3,
        rubric: [
          {
            points: 1,
            description: 'Writes the differential equation: $m\\dfrac{d^2x}{dt^2} = -kx$.',
            keywords: ['d^2x/dt^2', 'd²x/dt²', '-kx', 'differential'],
          },
          {
            points: 1,
            description:
              'Substitutes the trial solution to show that it works when $\\omega = \\sqrt{k/m}$, giving $T = \\dfrac{2\\pi}{\\omega} = 2\\pi\\sqrt{\\dfrac{m}{k}}$.',
            keywords: ['sqrt(k/m)', '√(k/m)', '2pi sqrt(m/k)', '2π√(m/k)', 'omega^2 = k/m', 'ω² = k/m'],
          },
          {
            points: 1,
            description: 'Differentiates to find the velocity and its maximum: $v = -\\omega x_{max}\\sin(\\omega t)$, so $v_{max} = x_{max}\\sqrt{\\dfrac{k}{m}}$.',
            keywords: ['v_max', 'vmax', 'x_max sqrt(k/m)', 'omega x_max', 'ωx_max', 'dx/dt'],
          },
        ],
        sampleAnswer:
          'The spring force is the only horizontal force: $m\\dfrac{d^2x}{dt^2} = -kx$.\n\nTry $x = x_{max}\\cos(\\omega t)$. Then $\\dfrac{d^2x}{dt^2} = -\\omega^2 x_{max}\\cos(\\omega t) = -\\omega^2 x$. Substituting: $-m\\omega^2 x = -kx$, which holds at all times if $\\omega = \\sqrt{k/m}$. This solution also has $x = x_{max}$ and $v = 0$ at $t = 0$, as required.\n\nPeriod: $T = \\dfrac{2\\pi}{\\omega} = 2\\pi\\sqrt{\\dfrac{m}{k}}$.\n\nVelocity: $v = \\dfrac{dx}{dt} = -\\omega x_{max}\\sin(\\omega t)$, so $v_{max} = \\omega x_{max} = x_{max}\\sqrt{\\dfrac{k}{m}}$.',
      },
      {
        label: '(c)',
        prompt: 'Explain how your expressions from part (b) are or are not consistent with your answers to part (a).',
        maxPoints: 2,
        rubric: [
          {
            points: 1,
            description: 'Period: $T = 2\\pi\\sqrt{m/k}$ does not contain the amplitude, so the periods are equal, consistent with part (a).',
            keywords: ['does not depend on amplitude', 'independent of amplitude', 'no amplitude', 'does not contain'],
          },
          {
            points: 1,
            description: 'Maximum speed: $v_{max}$ is directly proportional to $x_{max}$, so doubling the amplitude doubles the maximum speed, consistent with part (a).',
            keywords: ['proportional', 'doubles', 'twice', 'linear in'],
          },
        ],
        sampleAnswer:
          'The period $T = 2\\pi\\sqrt{m/k}$ depends only on $m$ and $k$. The amplitude does not appear, so both trials have the same period, as I argued in part (a).\n\nThe maximum speed $v_{max} = x_{max}\\sqrt{k/m}$ is directly proportional to the amplitude. Doubling the amplitude from $A$ to $2A$ doubles the maximum speed, which also agrees with part (a).',
      },
    ],
  },
]

// ============================================================================
// Accessor functions
// ============================================================================

export const getAllFRQs = (): PhysicsCMechFRQ[] => [...mechFRQs]

export function getFRQsByType(type: PhysicsCMechFRQType): PhysicsCMechFRQ[] {
  return mechFRQs.filter((q) => q.type === type)
}

/** One FRQ of each real type, in exam order (MR, TBR, LAB, QQT): 40 points in 95 minutes. */
export function generateFullExamFRQs(): {
  questions: PhysicsCMechFRQ[]
  totalPoints: number
  totalMinutes: number
} {
  const questions = PHYSICS_C_MECH_FRQ_TYPES.map(({ type }) => shuffleArray(getFRQsByType(type))[0])
  return {
    questions,
    totalPoints: questions.reduce((sum, q) => sum + q.totalPoints, 0),
    totalMinutes: 95,
  }
}
