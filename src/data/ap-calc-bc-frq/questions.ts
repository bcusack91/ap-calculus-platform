/**
 * AP Calculus BC FRQ Practice Questions
 * Based on College Board AP Calculus BC FRQ format:
 * - Part A: 2 FRQs, graphing calculator required (30 min)
 * - Part B: 4 FRQs, no calculator (60 min)
 * - Every FRQ is worth 9 points (~15 min each); 54 points in 90 minutes.
 * The `type` field ('long' | 'short') is a legacy grouping kept for the content store;
 * the page groups and times questions by `calculatorAllowed` (Part A vs Part B).
 * The legacy long/short groups span BC-only content (series, parametric/polar, advanced
 * integration). The ext group (2027 expansion) adds six AB-type FRQs in BC-level settings,
 * since about 60% of the BC exam is AB content, plus one vector-motion and one series FRQ.
 * ext-9 to ext-17 (May 2027 coverage pass) add two FRQs each for Units 1 to 4 and a second
 * for Unit 5, so every unit has at least two. 26 questions in all; by unit:
 * U1: 2, U2: 2, U3: 2, U4: 2, U5: 2, U6: 3, U7: 2, U8: 3, U9: 3, U10: 5.
 */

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

export interface CalcBCFRQ {
  id: string
  type: 'long' | 'short'
  unit: number
  title: string
  prompt: string
  parts: FRQPart[]
  totalPoints: number
  timeRecommendation: string
  calculatorAllowed: boolean
}

// ─── Legacy "long" group (9 points each, ~15 minutes) ──────────────

const longFRQs: CalcBCFRQ[] = [
  {
    id: 'calcbc-long-1',
    type: 'long',
    unit: 10,
    title: 'Taylor & Maclaurin Series',
    prompt: `Let $f$ be a function with $f(0) = 1$ and derivatives of all orders. The Maclaurin series for $f$ is given by

$$\\sum_{n=0}^{\\infty} \\frac{(-1)^n x^{2n}}{(2n)!}$$

which converges for all real numbers $x$.`,
    totalPoints: 9,
    timeRecommendation: '~15 minutes',
    calculatorAllowed: false,
    parts: [
      {
        label: '(a)',
        prompt: 'Write the first four nonzero terms of the Maclaurin series for $f$ and identify the function.',
        maxPoints: 2,
        rubric: [
          { points: 1, description: 'Writes first four terms: 1 − $x^{2}/2$! + $x^{4}/4$! − $x^{6}/6$!', keywords: ['1 -', 'x^2/2', 'x^4/24', 'x^4/4!', 'x^6/720', 'x^6/6!'] },
          { points: 1, description: 'Identifies the function as cos(x)', keywords: ['cos', 'cosine'] },
        ],
        sampleAnswer: 'The first four nonzero terms:\n\n$$f(x) = 1 - \\frac{x^2}{2!} + \\frac{x^4}{4!} - \\frac{x^6}{6!} + \\cdots = 1 - \\frac{x^2}{2} + \\frac{x^4}{24} - \\frac{x^6}{720} + \\cdots$$\n\nThis is the Maclaurin series for $f(x) = \\cos(x)$.',
      },
      {
        label: '(b)',
        prompt: 'Write the first four nonzero terms of the Maclaurin series for $f\'(x)$.',
        maxPoints: 2,
        rubric: [
          { points: 1, description: 'Differentiates term by term correctly', keywords: ['term by term', 'differentiate'] },
          { points: 1, description: 'Obtains −x + $x^{3}/3$! − $x^{5}/5$! + $x^{7}/7$! = −sin(x)', keywords: ['-x +', 'x^3/6', 'x^3/3!', 'x^5/120', 'x^5/5!', '-sin'] },
        ],
        sampleAnswer: 'Differentiating term by term:\n\n$$f\'(x) = -\\frac{2x}{2!} + \\frac{4x^3}{4!} - \\frac{6x^5}{6!} + \\frac{8x^7}{8!} - \\cdots$$\n\n$$= -x + \\frac{x^3}{3!} - \\frac{x^5}{5!} + \\frac{x^7}{7!} - \\cdots = -\\sin(x)$$',
      },
      {
        label: '(c)',
        prompt: 'Write the first four nonzero terms of the Maclaurin series for $g(x) = x\\,f(x)$.',
        maxPoints: 2,
        rubric: [
          { points: 1, description: 'Multiplies each term by x correctly', keywords: ['multiply by x', 'x \\cdot'] },
          { points: 1, description: 'Obtains x − $x^{3}/2$! + $x^{5}/4$! − $x^{7}/6$!', keywords: ['x -', 'x^3/2', 'x^3/2!', 'x^5/24', 'x^5/4!', 'x^7/720', 'x^7/6!'] },
        ],
        sampleAnswer: 'Multiplying the series by $x$:\n\n$$g(x) = x \\cdot f(x) = x - \\frac{x^3}{2!} + \\frac{x^5}{4!} - \\frac{x^7}{6!} + \\cdots$$\n\n$$= x - \\frac{x^3}{2} + \\frac{x^5}{24} - \\frac{x^7}{720} + \\cdots$$',
      },
      {
        label: '(d)',
        prompt: 'Use the alternating series error bound to show that $|f(1) - P_4(1)| < 0.05$, where $P_4(x)$ is the fourth-degree Taylor polynomial for $f$ about $x = 0$.',
        maxPoints: 3,
        rubric: [
          { points: 1, description: 'Identifies the first omitted term of the alternating series at x = 1', keywords: ['first omitted', 'next term', 'a_{n+1}'] },
          { points: 1, description: 'Computes |$(-1)^{3}$ · $1^{6}/6$!| = 1/720 ≈ 0.00139', keywords: ['1/720', '0.00139', '6!', '720'] },
          { points: 1, description: 'Concludes 1/720 < 0.05, so the error bound is satisfied', keywords: ['< 0.05', 'less than', 'error bound', 'alternating series'] },
        ],
        sampleAnswer: 'The alternating series error bound states that the error is bounded by the absolute value of the first omitted term.\n\n$P_4(x) = 1 - \\frac{x^2}{2} + \\frac{x^4}{24}$. The first omitted term at $x = 1$ is:\n\n$$\\left|\\frac{(-1)^3 \\cdot 1^6}{6!}\\right| = \\frac{1}{720} \\approx 0.00139$$\n\nSince $\\frac{1}{720} < 0.05$, by the alternating series error bound, $|f(1) - P_4(1)| \\le \\frac{1}{720} < 0.05$.',
      },
    ],
  },
  {
    id: 'calcbc-long-2',
    type: 'long',
    unit: 9,
    title: 'Parametric Motion & Arc Length',
    prompt: `A particle moves in the $xy$-plane so that its position at time $t$ is given by $x(t) = 3\\cos(t)$ and $y(t) = 2\\sin(t)$ for $0 \\le t \\le 2\\pi$.`,
    totalPoints: 9,
    timeRecommendation: '~15 minutes',
    calculatorAllowed: true,
    parts: [
      {
        label: '(a)',
        prompt: 'Find $\\frac{dy}{dx}$ in terms of $t$. Find all values of $t$ in $[0, 2\\pi)$ where the tangent line is horizontal.',
        maxPoints: 3,
        rubric: [
          { points: 1, description: 'Computes dy/dt = 2cos(t) and dx/dt = −3sin(t)', keywords: ['2cos', '-3sin', 'dy/dt', 'dx/dt'] },
          { points: 1, description: 'Finds dy/dx = (2cos t)/(−3sin t) = −(2/3)cot(t)', keywords: ['dy/dx', '2cos', '-3sin', 'cot', '-2/3'] },
          { points: 1, description: 'Horizontal tangent when dy/dt = 0: cos(t) = 0 → t = π/2, 3π/2', keywords: ['π/2', '3π/2', 'cos(t) = 0', 'horizontal'] },
        ],
        sampleAnswer: '$$\\frac{dy}{dx} = \\frac{dy/dt}{dx/dt} = \\frac{2\\cos(t)}{-3\\sin(t)} = -\\frac{2}{3}\\cot(t)$$\n\nHorizontal tangent when $\\frac{dy}{dt} = 0$ and $\\frac{dx}{dt} \\ne 0$:\n\n$2\\cos(t) = 0 \\implies t = \\frac{\\pi}{2},\\ \\frac{3\\pi}{2}$\n\nAt both values, $\\frac{dx}{dt} = -3\\sin(t) \\ne 0$, so the tangent is horizontal at $t = \\frac{\\pi}{2}$ and $t = \\frac{3\\pi}{2}$.',
      },
      {
        label: '(b)',
        prompt: 'Find the speed of the particle at time $t = \\pi/4$.',
        maxPoints: 2,
        rubric: [
          { points: 1, description: 'Sets up speed formula: √[$(dx/dt)^{2}$ + $(dy/dt)^{2}$]', keywords: ['speed', 'sqrt', '√', 'dx/dt', 'dy/dt'] },
          { points: 1, description: 'Evaluates at t = π/4: √[$9\\sin^{2}(\\pi /4)$ + $4\\cos^{2}(\\pi /4)$] = √[9/2 + 4/2] = $\\sqrt{13/2}$ ≈ 2.550', keywords: ['√(13/2)', '13/2', '2.55', 'sqrt(6.5)'] },
        ],
        sampleAnswer: '$$\\text{Speed} = \\sqrt{\\left(\\frac{dx}{dt}\\right)^2 + \\left(\\frac{dy}{dt}\\right)^2} = \\sqrt{9\\sin^2(t) + 4\\cos^2(t)}$$\n\nAt $t = \\frac{\\pi}{4}$:\n\n$$= \\sqrt{9 \\cdot \\frac{1}{2} + 4 \\cdot \\frac{1}{2}} = \\sqrt{\\frac{13}{2}} \\approx 2.550$$',
      },
      {
        label: '(c)',
        prompt: 'Set up, but do not evaluate, an integral expression for the total distance traveled by the particle for $0 \\le t \\le 2\\pi$.',
        maxPoints: 2,
        rubric: [
          { points: 1, description: 'Uses the arc length formula with correct integrand √[$(dx/dt)^{2}$ + $(dy/dt)^{2}$]', keywords: ['arc length', '∫', 'sqrt', '√'] },
          { points: 1, description: 'Writes $\\int_{0}^{2}\\pi$ $\\sqrt{9\\sin^{2}t + 4\\cos^{2}t}$ dt with correct limits', keywords: ['0', '2π', '9sin', '4cos', '2\\pi'] },
        ],
        sampleAnswer: '$$\\text{Distance} = \\int_0^{2\\pi} \\sqrt{\\left(\\frac{dx}{dt}\\right)^2 + \\left(\\frac{dy}{dt}\\right)^2}\\,dt = \\int_0^{2\\pi} \\sqrt{9\\sin^2(t) + 4\\cos^2(t)}\\,dt$$',
      },
      {
        label: '(d)',
        prompt: 'Find an equation of the tangent line to the curve at the point where $t = \\pi/6$.',
        maxPoints: 2,
        rubric: [
          { points: 1, description: 'Finds the point: x(π/6) = 3cos(π/6) = $3\\sqrt{3}/2$, y(π/6) = 2sin(π/6) = 1, and the slope dy/dx = −(2/3)cot(π/6) = $-(2/3)\\sqrt{3}$', keywords: ['3√3/2', 'y = 1', 'cot(π/6)', '-2√3/3'] },
          { points: 1, description: 'Writes the tangent line equation: y − 1 = $-(2\\sqrt{3}/3)(x - 3\\sqrt{3}/2)$', keywords: ['y - 1', 'y − 1', 'tangent line'] },
        ],
        sampleAnswer: 'At $t = \\frac{\\pi}{6}$:\n- $x = 3\\cos\\frac{\\pi}{6} = \\frac{3\\sqrt{3}}{2}$\n- $y = 2\\sin\\frac{\\pi}{6} = 1$\n- Slope $= -\\frac{2}{3}\\cot\\frac{\\pi}{6} = -\\frac{2}{3} \\cdot \\sqrt{3} = -\\frac{2\\sqrt{3}}{3}$\n\nTangent line: $y - 1 = -\\frac{2\\sqrt{3}}{3}\\left(x - \\frac{3\\sqrt{3}}{2}\\right)$',
      },
    ],
  },
  {
    id: 'calcbc-long-3',
    type: 'long',
    unit: 10,
    title: 'Power Series & Interval of Convergence',
    prompt: `Consider the power series $\\displaystyle\\sum_{n=1}^{\\infty} \\frac{(x - 3)^n}{n \\cdot 2^n}$.`,
    totalPoints: 9,
    timeRecommendation: '~15 minutes',
    calculatorAllowed: false,
    parts: [
      {
        label: '(a)',
        prompt: 'Find the radius of convergence.',
        maxPoints: 3,
        rubric: [
          { points: 1, description: 'Applies the Ratio Test: $|a_{n+1}/a_n|$ with the general term correctly', keywords: ['ratio test', 'a_{n+1}', '|a_{n+1}/a_n|'] },
          { points: 1, description: 'Simplifies the ratio to |x − 3|/2 · n/(n+1)', keywords: ['|x - 3|/2', '|x − 3|/2', 'n/(n+1)'] },
          { points: 1, description: 'Takes the limit as n → ∞ to get |x − 3|/2 < 1, so R = 2', keywords: ['R = 2', 'radius = 2', '|x - 3| < 2'] },
        ],
        sampleAnswer: 'Using the Ratio Test:\n\n$$\\lim_{n \\to \\infty} \\left|\\frac{a_{n+1}}{a_n}\\right| = \\lim_{n \\to \\infty} \\left|\\frac{(x-3)^{n+1}}{(n+1) \\cdot 2^{n+1}} \\cdot \\frac{n \\cdot 2^n}{(x-3)^n}\\right| = \\frac{|x-3|}{2} \\cdot \\lim_{n \\to \\infty} \\frac{n}{n+1} = \\frac{|x-3|}{2}$$\n\nConverges when $\\frac{|x-3|}{2} < 1$, so $|x-3| < 2$. The radius of convergence is $R = 2$.',
      },
      {
        label: '(b)',
        prompt: 'Determine the interval of convergence, including a check of the endpoints.',
        maxPoints: 3,
        rubric: [
          { points: 1, description: 'Identifies the open interval (1, 5) from |x − 3| < 2', keywords: ['(1, 5)', '1 < x < 5'] },
          { points: 1, description: 'At x = 1: series becomes $\\Sigma (-1)^{n}/n$ which converges by Alternating Series Test', keywords: ['x = 1', '(-1)^n/n', 'alternating', 'converges'] },
          { points: 1, description: 'At x = 5: series becomes Σ 1/n (harmonic) which diverges', keywords: ['x = 5', '1/n', 'harmonic', 'diverges'] },
        ],
        sampleAnswer: 'Open interval: $1 < x < 5$.\n\nAt $x = 1$: $\\sum \\frac{(-2)^n}{n \\cdot 2^n} = \\sum \\frac{(-1)^n}{n}$. This converges by the Alternating Series Test.\n\nAt $x = 5$: $\\sum \\frac{2^n}{n \\cdot 2^n} = \\sum \\frac{1}{n}$. This is the harmonic series, which diverges.\n\nInterval of convergence: $[1, 5)$.',
      },
      {
        label: '(c)',
        prompt: 'Find a closed-form expression for the function represented by this series.',
        maxPoints: 3,
        rubric: [
          { points: 1, description: 'Recognizes the series as related to −ln(1 − u) = Σ $u^{n}/n$ with u = (x−3)/2', keywords: ['ln', '-ln(1-u)', 'u = (x-3)/2'] },
          { points: 1, description: 'Writes f(x) = −ln(1 − (x−3)/2)', keywords: ['-ln', '1 - (x-3)/2'] },
          { points: 1, description: 'Simplifies to −ln((5−x)/2) or equivalently ln(2/(5−x))', keywords: ['ln(2/(5-x))', '-ln((5-x)/2)', 'simplif'] },
        ],
        sampleAnswer: 'Recall that $-\\ln(1 - u) = \\sum_{n=1}^{\\infty} \\frac{u^n}{n}$ for $|u| < 1$.\n\nLet $u = \\frac{x-3}{2}$:\n\n$$f(x) = \\sum_{n=1}^{\\infty} \\frac{\\left(\\frac{x-3}{2}\\right)^n}{n} = -\\ln\\left(1 - \\frac{x-3}{2}\\right) = -\\ln\\left(\\frac{5-x}{2}\\right) = \\ln\\left(\\frac{2}{5-x}\\right)$$',
      },
    ],
  },
]

// ─── Legacy "short" group (9 points each, ~15 minutes) ─────────────

const shortFRQs: CalcBCFRQ[] = [
  {
    id: 'calcbc-short-1',
    type: 'short',
    unit: 9,
    title: 'Polar Area',
    prompt: `The curve $r = 2 + 2\\cos(\\theta)$ is a cardioid in polar coordinates.`,
    totalPoints: 9,
    timeRecommendation: '~15 minutes',
    calculatorAllowed: true,
    parts: [
      {
        label: '(a)',
        prompt: 'Find the area enclosed by the cardioid.',
        maxPoints: 5,
        rubric: [
          { points: 1, description: 'Sets up the polar area formula: A = $\\tfrac{1}{2} \\int_{0}^{2}\\pi$ $r^{2}$ dθ', keywords: ['1/2', '∫', 'r²', 'polar area'] },
          { points: 1, description: 'Expands $r^{2}$ = $(2 + 2\\cos \\theta )^{2}$ = 4 + 8cosθ + $4\\cos^{2}\\theta$', keywords: ['4 + 8cos', '4cos²', '(2 + 2cos)²'] },
          { points: 1, description: 'Uses $\\cos^{2}\\theta$ = (1 + cos2θ)/2 to simplify', keywords: ['cos²', '(1 + cos2θ)/2', 'half-angle', 'double angle'] },
          { points: 1, description: 'Integrates: $\\tfrac{1}{2} \\int_{0}^{2}\\pi$ (6 + 8cosθ + 2cos2θ) dθ', keywords: ['6 + 8cos', '2cos2θ', 'integrate'] },
          { points: 1, description: 'Evaluates to 6π', keywords: ['6π', '6\\pi'] },
        ],
        sampleAnswer: '$$A = \\frac{1}{2}\\int_0^{2\\pi} (2 + 2\\cos\\theta)^2\\,d\\theta = \\frac{1}{2}\\int_0^{2\\pi} (4 + 8\\cos\\theta + 4\\cos^2\\theta)\\,d\\theta$$\n\nUsing $\\cos^2\\theta = \\frac{1 + \\cos 2\\theta}{2}$:\n\n$$= \\frac{1}{2}\\int_0^{2\\pi} (6 + 8\\cos\\theta + 2\\cos 2\\theta)\\,d\\theta = \\frac{1}{2}[6\\theta + 8\\sin\\theta + \\sin 2\\theta]_0^{2\\pi}$$\n\n$$= \\frac{1}{2}(12\\pi) = 6\\pi$$',
      },
      {
        label: '(b)',
        prompt: 'Find the slope of the tangent line to the cardioid at $\\theta = \\pi/3$.',
        maxPoints: 4,
        rubric: [
          { points: 1, description: 'Converts to parametric: x = rcosθ, y = rsinθ', keywords: ['x = rcos', 'y = rsin', 'parametric'] },
          { points: 1, description: 'Computes dy/dθ and dx/dθ using the product rule', keywords: ['dy/dθ', 'dx/dθ', 'product rule'] },
          { points: 1, description: 'Uses dy/dx = (dy/dθ)/(dx/dθ) = (r\'sinθ + rcosθ)/(r\'cosθ − rsinθ)', keywords: ["r'sin", "r'cos", 'dy/dx'] },
          { points: 1, description: 'Evaluates at θ = π/3 with r = 3 and r\' = −2sin(π/3) = $-\\sqrt{3}$', keywords: ['θ = π/3', 'r = 3', '-√3', 'slope'] },
        ],
        sampleAnswer: 'With $r = 2 + 2\\cos\\theta$ and $r\'= -2\\sin\\theta$:\n\n$$\\frac{dy}{dx} = \\frac{r\'\\sin\\theta + r\\cos\\theta}{r\'\\cos\\theta - r\\sin\\theta}$$\n\nAt $\\theta = \\frac{\\pi}{3}$: $r = 2 + 2\\cos\\frac{\\pi}{3} = 3$, $r\' = -2\\sin\\frac{\\pi}{3} = -\\sqrt{3}$\n\n$$\\frac{dy}{dx} = \\frac{(-\\sqrt{3})\\frac{\\sqrt{3}}{2} + 3 \\cdot \\frac{1}{2}}{(-\\sqrt{3})\\frac{1}{2} - 3 \\cdot \\frac{\\sqrt{3}}{2}} = \\frac{-\\frac{3}{2} + \\frac{3}{2}}{-\\frac{\\sqrt{3}}{2} - \\frac{3\\sqrt{3}}{2}} = \\frac{0}{-2\\sqrt{3}} = 0$$\n\nThe tangent line is horizontal at $\\theta = \\frac{\\pi}{3}$.',
      },
    ],
  },
  {
    id: 'calcbc-short-2',
    type: 'short',
    unit: 6,
    title: 'Integration by Parts & Improper Integrals',
    prompt: `Consider the integral $\\displaystyle\\int_0^{\\infty} x e^{-x}\\,dx$.`,
    totalPoints: 9,
    timeRecommendation: '~15 minutes',
    calculatorAllowed: false,
    parts: [
      {
        label: '(a)',
        prompt: 'Find $\\int x e^{-x}\\,dx$ using integration by parts.',
        maxPoints: 4,
        rubric: [
          { points: 1, description: 'Chooses u = x, dv = $e^{-x}$ dx correctly', keywords: ['u = x', 'dv = e^{-x}'] },
          { points: 1, description: 'Computes du = dx and v = $-e^{-x}$', keywords: ['du = dx', 'v = -e^{-x}'] },
          { points: 1, description: 'Applies IBP formula: uv − ∫v du = $-xe^{-x}$ + $\\int e^{-x}$ dx', keywords: ['uv', '-xe^{-x}', '∫e^{-x}'] },
          { points: 1, description: 'Obtains $-xe^{-x}$ − $e^{-x}$ + C = $-(x+1)e^{-x}$ + C', keywords: ['-xe^{-x} - e^{-x}', '-(x+1)e^{-x}', '+ C'] },
        ],
        sampleAnswer: 'Let $u = x$, $dv = e^{-x}\\,dx$. Then $du = dx$, $v = -e^{-x}$.\n\n$$\\int xe^{-x}\\,dx = -xe^{-x} - \\int (-e^{-x})\\,dx = -xe^{-x} + \\int e^{-x}\\,dx$$\n\n$$= -xe^{-x} - e^{-x} + C = -(x+1)e^{-x} + C$$',
      },
      {
        label: '(b)',
        prompt: 'Evaluate $\\displaystyle\\int_0^{\\infty} x e^{-x}\\,dx$ or show that it diverges.',
        maxPoints: 3,
        rubric: [
          { points: 1, description: 'Rewrites as a limit: lim_{b→∞} $\\int_{0}^{b}$ $xe^{-x}$ dx', keywords: ['lim', 'b → ∞', 'b→∞'] },
          { points: 1, description: 'Evaluates: [$-(x+1)e^{-x}$]$ {}_{0}^{b}$ = $-(b+1)e^{-b}$ + 1', keywords: ['-(b+1)e^{-b}', '+ 1', 'evaluate'] },
          { points: 1, description: 'Concludes: lim_{b→∞} $-(b+1)e^{-b}$ = 0 (by L\'Hôpital or dominance), so integral = 1', keywords: ['= 1', 'converges to 1', "L'Hôpital", 'e^{-b} → 0'] },
        ],
        sampleAnswer: '$$\\int_0^{\\infty} xe^{-x}\\,dx = \\lim_{b \\to \\infty} \\left[-(x+1)e^{-x}\\right]_0^{b}$$\n\n$$= \\lim_{b \\to \\infty} \\left[-(b+1)e^{-b} + (0+1)e^{0}\\right] = \\lim_{b \\to \\infty} \\left[-(b+1)e^{-b} + 1\\right]$$\n\nSince $\\lim_{b \\to \\infty} (b+1)e^{-b} = 0$ (exponential dominates polynomial), the integral converges to $\\boxed{1}$.',
      },
      {
        label: '(c)',
        prompt: 'Does $\\displaystyle\\int_0^{\\infty} x^2 e^{-x}\\,dx$ converge? If so, find its value using integration by parts and your result from part (b).',
        maxPoints: 2,
        rubric: [
          { points: 1, description: 'Applies IBP with u = $x^{2}$, dv = $e^{-x}$ dx to get $-x^{2}e^{-x}$ + $2\\int xe^{-x}$ dx', keywords: ['u = x²', '2∫xe^{-x}', 'integration by parts'] },
          { points: 1, description: 'Evaluates: [$-x^{2}e^{-x}$]$ {}_{0}^{\\infty}$ + 2(1) = 0 + 2 = 2', keywords: ['= 2', 'converges to 2'] },
        ],
        sampleAnswer: 'Let $u = x^2$, $dv = e^{-x}\\,dx$:\n\n$$\\int_0^{\\infty} x^2 e^{-x}\\,dx = \\left[-x^2 e^{-x}\\right]_0^{\\infty} + 2\\int_0^{\\infty} xe^{-x}\\,dx = 0 + 2(1) = 2$$\n\nThe integral converges to $2$.',
      },
    ],
  },
  {
    id: 'calcbc-short-3',
    type: 'short',
    unit: 7,
    title: 'Euler\'s Method & Logistic Growth',
    prompt: `A population $P$ (in thousands) satisfies the logistic differential equation $\\frac{dP}{dt} = 0.5P\\left(1 - \\frac{P}{10}\\right)$, with $P(0) = 2$.`,
    totalPoints: 9,
    timeRecommendation: '~15 minutes',
    calculatorAllowed: true,
    parts: [
      {
        label: '(a)',
        prompt: 'Use Euler\'s method with two steps of size $\\Delta t = 1$ to approximate $P(2)$.',
        maxPoints: 4,
        rubric: [
          { points: 1, description: 'Computes dP/dt at t = 0: 0.5(2)(1 − 2/10) = 0.5(2)(0.8) = 0.8', keywords: ['0.8', 'dP/dt = 0.8'] },
          { points: 1, description: 'Finds P(1) ≈ 2 + 0.8(1) = 2.8', keywords: ['P(1)', '2.8'] },
          { points: 1, description: 'Computes dP/dt at t = 1: 0.5(2.8)(1 − 2.8/10) = 0.5(2.8)(0.72) = 1.008', keywords: ['1.008', 'dP/dt'] },
          { points: 1, description: 'Finds P(2) ≈ 2.8 + 1.008(1) = 3.808', keywords: ['3.808', 'P(2)'] },
        ],
        sampleAnswer: 'Step 1 ($t = 0$ to $t = 1$):\n- $\\frac{dP}{dt}\\bigg|_{t=0} = 0.5(2)(1 - 0.2) = 0.8$\n- $P(1) \\approx 2 + 0.8(1) = 2.8$\n\nStep 2 ($t = 1$ to $t = 2$):\n- $\\frac{dP}{dt}\\bigg|_{t=1} = 0.5(2.8)(1 - 0.28) = 1.008$\n- $P(2) \\approx 2.8 + 1.008(1) = 3.808$\n\n$P(2) \\approx 3.808$ thousand.',
      },
      {
        label: '(b)',
        prompt: 'Find the carrying capacity and the value of $P$ at which the population is growing fastest.',
        maxPoints: 2,
        rubric: [
          { points: 1, description: 'Identifies carrying capacity K = 10', keywords: ['K = 10', 'carrying capacity = 10', 'carrying capacity is 10'] },
          { points: 1, description: 'Population grows fastest at P = K/2 = 5', keywords: ['P = 5', 'K/2 = 5', 'halfway', 'inflection'] },
        ],
        sampleAnswer: 'The logistic equation $\\frac{dP}{dt} = 0.5P(1 - P/10)$ has carrying capacity $K = 10$ (thousands).\n\nThe population grows fastest at $P = K/2 = 5$ thousand (the inflection point of the logistic curve).',
      },
      {
        label: '(c)',
        prompt: 'Find $\\lim_{t \\to \\infty} P(t)$. Is the graph of $P$ concave up or concave down at $t = 0$? Justify your answer.',
        maxPoints: 3,
        rubric: [
          { points: 1, description: 'Limit is 10: P(0) = 2 is between the equilibria 0 and 10, so P increases toward the carrying capacity 10', keywords: ['10', 'carrying capacity', 'approaches 10'] },
          { points: 1, description: 'Finds the second derivative: d²P/dt² = (0.5 − 0.1P) dP/dt, which is (0.5 − 0.2)(0.8) = 0.24 at t = 0', keywords: ['0.24', 'second derivative', '(0.5 - 0.1P)'] },
          { points: 1, description: 'Concludes concave up at t = 0 because d²P/dt² > 0 (equivalently P(0) = 2 < K/2 = 5 with P increasing)', keywords: ['concave up', '> 0', 'below 5'] },
        ],
        sampleAnswer: 'Since $0 < P(0) = 2 < 10$, $\\frac{dP}{dt} > 0$ and $P$ increases toward the carrying capacity, so $\\lim_{t \\to \\infty} P(t) = 10$.\n\nDifferentiate $\\frac{dP}{dt} = 0.5P - 0.05P^2$ with respect to $t$:\n\n$$\\frac{d^2P}{dt^2} = (0.5 - 0.1P)\\frac{dP}{dt}$$\n\nAt $t = 0$: $\\frac{dP}{dt} = 0.8$, so $\\frac{d^2P}{dt^2} = (0.5 - 0.2)(0.8) = 0.24 > 0$. The graph of $P$ is concave up at $t = 0$ (the population is still below $\\frac{K}{2} = 5$, where growth is fastest).',
      },
    ],
  },
  {
    id: 'calcbc-short-4',
    type: 'short',
    unit: 10,
    title: 'Convergence Tests',
    prompt: `Determine whether each of the following series converges or diverges. Justify your answer.`,
    totalPoints: 9,
    timeRecommendation: '~15 minutes',
    calculatorAllowed: false,
    parts: [
      {
        label: '(a)',
        prompt: '$\\displaystyle\\sum_{n=1}^{\\infty} \\frac{n^2}{3^n}$',
        maxPoints: 3,
        rubric: [
          { points: 1, description: 'Applies the Ratio Test', keywords: ['ratio test'] },
          { points: 1, description: 'Computes limit: |$(n+1)^{2}/3^{n+1}$ · $3^{n}/n^{2}$| = $((n+1)/n)^{2}$ · 1/3 → 1/3', keywords: ['1/3', '(n+1)²/n²', 'limit'] },
          { points: 1, description: 'Since 1/3 < 1, the series converges by the Ratio Test', keywords: ['< 1', 'converges', '1/3 < 1'] },
        ],
        sampleAnswer: 'By the Ratio Test:\n\n$$\\lim_{n \\to \\infty} \\frac{a_{n+1}}{a_n} = \\lim_{n \\to \\infty} \\frac{(n+1)^2}{3^{n+1}} \\cdot \\frac{3^n}{n^2} = \\frac{1}{3} \\lim_{n \\to \\infty} \\frac{(n+1)^2}{n^2} = \\frac{1}{3}$$\n\nSince $\\frac{1}{3} < 1$, the series **converges** by the Ratio Test.',
      },
      {
        label: '(b)',
        prompt: '$\\displaystyle\\sum_{n=1}^{\\infty} \\frac{\\ln n}{n}$',
        maxPoints: 3,
        rubric: [
          { points: 1, description: 'Uses comparison or the Integral Test', keywords: ['comparison', 'integral test', 'compare'] },
          { points: 1, description: 'Notes ln(n)/n ≥ 1/n for n ≥ 3 or evaluates the integral $\\int_{1}^{\\infty}$ (ln x)/x dx = [$\\tfrac{1}{2} (\\ln x)^{2}$]$ {}_{1}^{\\infty}$ = ∞', keywords: ['≥ 1/n', '∫ (ln x)/x', '(ln x)²/2', '→ ∞'] },
          { points: 1, description: 'Concludes the series diverges', keywords: ['diverges'] },
        ],
        sampleAnswer: 'By the Integral Test, consider $\\int_1^{\\infty} \\frac{\\ln x}{x}\\,dx$.\n\nLet $u = \\ln x$, $du = \\frac{1}{x}dx$:\n\n$$\\int_1^{\\infty} \\frac{\\ln x}{x}\\,dx = \\left[\\frac{(\\ln x)^2}{2}\\right]_1^{\\infty} = \\infty$$\n\nSince the integral diverges, the series $\\sum \\frac{\\ln n}{n}$ **diverges** by the Integral Test.',
      },
      {
        label: '(c)',
        prompt: '$\\displaystyle\\sum_{n=1}^{\\infty} \\frac{(-1)^n}{\\sqrt{n}}$',
        maxPoints: 3,
        rubric: [
          { points: 1, description: 'Applies the Alternating Series Test', keywords: ['alternating series test', 'AST', 'Leibniz'] },
          { points: 1, description: 'Verifies: $b_{n}$ = $1/\\sqrt{n}$ is decreasing and lim $b_{n}$ = 0', keywords: ['decreasing', 'lim', '= 0', '1/√n'] },
          { points: 1, description: 'Concludes the series converges (conditionally, not absolutely since $\\Sigma 1/\\sqrt{n}$ = $\\Sigma 1/n^{1/2}$ diverges as p = 1/2 ≤ 1)', keywords: ['converges', 'conditionally', 'p = 1/2'] },
        ],
        sampleAnswer: 'This is an alternating series with $b_n = \\frac{1}{\\sqrt{n}}$.\n\n1. $b_n > 0$ for all $n \\ge 1$ ✓\n2. $b_{n+1} < b_n$ (decreasing) ✓\n3. $\\lim_{n \\to \\infty} b_n = 0$ ✓\n\nBy the Alternating Series Test, the series **converges conditionally**.\n\n(It converges conditionally, not absolutely, since $\\sum \\frac{1}{\\sqrt{n}}$ is a $p$-series with $p = \\frac{1}{2} \\le 1$, which diverges.)',
      },
    ],
  },
  {
    id: 'calcbc-short-5',
    type: 'short',
    unit: 6,
    title: 'Partial Fractions',
    prompt: `Evaluate $\\displaystyle\\int \\frac{3x + 5}{(x+1)(x+2)}\\,dx$.`,
    totalPoints: 9,
    timeRecommendation: '~15 minutes',
    calculatorAllowed: false,
    parts: [
      {
        label: '(a)',
        prompt: 'Decompose $\\frac{3x + 5}{(x+1)(x+2)}$ into partial fractions.',
        maxPoints: 4,
        rubric: [
          { points: 1, description: 'Sets up A/(x+1) + B/(x+2)', keywords: ['A/(x+1)', 'B/(x+2)', 'partial fraction'] },
          { points: 1, description: 'Multiplies both sides by (x+1)(x+2): 3x + 5 = A(x+2) + B(x+1)', keywords: ['3x + 5 = A(x+2) + B(x+1)', 'multiply'] },
          { points: 1, description: 'Finds A = 2 (set x = −1: 2 = A(1))', keywords: ['A = 2', 'x = -1'] },
          { points: 1, description: 'Finds B = 1 (set x = −2: −1 = B(−1))', keywords: ['B = 1', 'x = -2'] },
        ],
        sampleAnswer: 'Set $\\frac{3x+5}{(x+1)(x+2)} = \\frac{A}{x+1} + \\frac{B}{x+2}$.\n\nMultiply by $(x+1)(x+2)$: $3x + 5 = A(x+2) + B(x+1)$.\n\n- $x = -1$: $2 = A(1) \\implies A = 2$\n- $x = -2$: $-1 = B(-1) \\implies B = 1$\n\n$$\\frac{3x+5}{(x+1)(x+2)} = \\frac{2}{x+1} + \\frac{1}{x+2}$$',
      },
      {
        label: '(b)',
        prompt: 'Evaluate the integral.',
        maxPoints: 3,
        rubric: [
          { points: 1, description: 'Integrates ∫2/(x+1) dx = 2ln|x+1|', keywords: ['2ln|x+1|', '2\\ln|x+1|'] },
          { points: 1, description: 'Integrates ∫1/(x+2) dx = ln|x+2|', keywords: ['ln|x+2|', '\\ln|x+2|'] },
          { points: 1, description: 'Combines with + C: 2ln|x+1| + ln|x+2| + C', keywords: ['+ C', '2ln|x+1| + ln|x+2|'] },
        ],
        sampleAnswer: '$$\\int \\frac{3x+5}{(x+1)(x+2)}\\,dx = \\int \\frac{2}{x+1}\\,dx + \\int \\frac{1}{x+2}\\,dx$$\n\n$$= 2\\ln|x+1| + \\ln|x+2| + C$$',
      },
      {
        label: '(c)',
        prompt: 'Evaluate $\\displaystyle\\int_0^1 \\frac{3x + 5}{(x+1)(x+2)}\\,dx$. Express your answer in exact form.',
        maxPoints: 2,
        rubric: [
          { points: 1, description: 'Substitutes bounds: [2ln|x+1| + ln|x+2|]$ {}_{0}^{1}$ = (2ln2 + ln3) − (2ln1 + ln2)', keywords: ['2ln2 + ln3', 'ln2', 'bounds'] },
          { points: 1, description: 'Simplifies to 2ln2 + ln3 − ln2 = ln2 + ln3 = ln6', keywords: ['ln6', 'ln 6', 'ln2 + ln3'] },
        ],
        sampleAnswer: '$$\\left[2\\ln|x+1| + \\ln|x+2|\\right]_0^1 = (2\\ln 2 + \\ln 3) - (0 + \\ln 2)$$\n\n$$= 2\\ln 2 + \\ln 3 - \\ln 2 = \\ln 2 + \\ln 3 = \\ln 6$$',
      },
    ],
  },
  {
    id: 'calcbc-short-6',
    type: 'short',
    unit: 10,
    title: 'Taylor Polynomial Error & Lagrange',
    prompt: `Let $f(x) = e^x$.`,
    totalPoints: 9,
    timeRecommendation: '~15 minutes',
    calculatorAllowed: false,
    parts: [
      {
        label: '(a)',
        prompt: 'Write the third-degree Taylor polynomial $P_3(x)$ for $f(x) = e^x$ centered at $x = 0$.',
        maxPoints: 2,
        rubric: [
          { points: 1, description: 'Identifies f(0) = 1, f\'(0) = 1, f\'\'(0) = 1, f\'\'\'(0) = 1', keywords: ['f(0) = 1', 'all derivatives equal 1'] },
          { points: 1, description: 'Writes $P_{3}(x)$ = 1 + x + $x^{2}/2$ + $x^{3}/6$', keywords: ['1 + x + x²/2', 'x³/6', 'x^3/6'] },
        ],
        sampleAnswer: 'Since all derivatives of $e^x$ equal $e^x$, and $e^0 = 1$:\n\n$$P_3(x) = 1 + x + \\frac{x^2}{2!} + \\frac{x^3}{3!} = 1 + x + \\frac{x^2}{2} + \\frac{x^3}{6}$$',
      },
      {
        label: '(b)',
        prompt: 'Use the Lagrange error bound to find the maximum error in approximating $e^{0.5}$ by $P_3(0.5)$.',
        maxPoints: 4,
        rubric: [
          { points: 1, description: 'States the Lagrange error bound formula: $|R_n(x)| \\le \\dfrac{M|x-c|^{n+1}}{(n+1)!}$', keywords: ['Lagrange', 'R_n', 'M|x-c|^{n+1}', '(n+1)!'] },
          { points: 1, description: 'Identifies n = 3, c = 0, x = 0.5, so need the 4th derivative bound', keywords: ['n = 3', 'x = 0.5', 'f^{(4)}'] },
          { points: 1, description: 'Finds M = max|$f^{(4)}(z)$| on [0, 0.5] = $e^{0.5}$ ≤ 2 (or uses exact $e^{0.5}$)', keywords: ['f^{(4)}', 'e^{0.5}', 'M = e^{0.5}', 'M ≤ 2'] },
          { points: 1, description: 'Computes error bound: $2(0.5)^{4}/4$! = 2(1/16)/24 = 1/192 ≈ 0.0052', keywords: ['1/192', '0.0052', '(0.5)^4/4!', '0.005'] },
        ],
        sampleAnswer: 'The Lagrange error bound:\n\n$$|R_3(0.5)| \\le \\frac{M \\cdot |0.5|^4}{4!}$$\n\nwhere $M = \\max_{0 \\le z \\le 0.5} |f^{(4)}(z)| = e^{0.5} < 2$.\n\n$$|R_3(0.5)| \\le \\frac{2 \\cdot (0.5)^4}{24} = \\frac{2 \\cdot 0.0625}{24} = \\frac{0.125}{24} \\approx 0.0052$$',
      },
      {
        label: '(c)',
        prompt: 'Compare $P_3(0.5)$ to the actual value of $e^{0.5}$. Is the actual error within the Lagrange bound?',
        maxPoints: 3,
        rubric: [
          { points: 1, description: 'Computes $P_{3}(0.5)$ = 1 + 0.5 + 0.125 + 0.0208… = 1.6458…', keywords: ['1.6458', 'P₃(0.5)', '1.625'] },
          { points: 1, description: 'States $e^{0.5}$ ≈ 1.6487', keywords: ['1.6487', 'e^{0.5}'] },
          { points: 1, description: 'Actual error ≈ |1.6487 − 1.6458| ≈ 0.0029, which is less than 0.0052', keywords: ['0.0029', 'within', 'less than', '< 0.0052'] },
        ],
        sampleAnswer: '$P_3(0.5) = 1 + 0.5 + \\frac{0.25}{2} + \\frac{0.125}{6} = 1 + 0.5 + 0.125 + 0.02083 \\approx 1.6458$\n\n$e^{0.5} \\approx 1.6487$\n\nActual error: $|1.6487 - 1.6458| \\approx 0.0029$\n\nSince $0.0029 < 0.0052$ (our Lagrange bound), yes, the actual error is well within the bound.',
      },
    ],
  },
]

// ─── 2027 bank expansion (9 points each, ~15 minutes) ──────────────
// About 60% of the BC exam is AB content and real BC Section II includes AB-type
// questions, so six of these eight are AB families in a BC-level setting (ext-1 to
// ext-6); ext-7 (vector motion) and ext-8 (series) are BC-only. Part A families are
// calculator-active. Tables are KaTeX arrays (the page has no GFM table support).
// ext-9 to ext-17 fill Units 1 to 5 (see the note above ext-9).

const extFRQs: CalcBCFRQ[] = [
  {
    id: 'calcbc-ext-1',
    type: 'long',
    unit: 8,
    title: 'Rates In and Out: Home Battery',
    prompt: `A house has rooftop solar panels and a home battery. For $0 \\le t \\le 12$, where $t$ is the number of hours after 6:00 a.m., the panels charge the battery at a rate of $S(t)$ kilowatts (kilowatt-hours per hour), where $S$ is a differentiable function that is increasing on $0 \\le t \\le 7$. Selected values of $S(t)$ are given in the table.

$$\\begin{array}{c|c|c|c|c|c|c} t \\text{ (hours)} & 0 & 2 & 5 & 7 & 10 & 12 \\\\ \\hline S(t) \\text{ (kilowatts)} & 0 & 1.6 & 2.8 & 3.0 & 1.6 & 0.2 \\end{array}$$

Over the same period the house draws energy from the battery at a rate modeled by $C(t) = 0.9 + 0.3\\sin(0.6t)$ kilowatts. At time $t = 0$ the battery holds 5 kilowatt-hours of energy.`,
    totalPoints: 9,
    timeRecommendation: '~15 minutes',
    calculatorAllowed: true,
    parts: [
      {
        label: '(a)',
        prompt: `Use a left Riemann sum with the three subintervals indicated by the table to approximate $\\displaystyle\\int_0^{7} S(t)\\,dt$. Is this approximation an overestimate or an underestimate of $\\displaystyle\\int_0^{7} S(t)\\,dt$? Give a reason for your answer.`,
        maxPoints: 2,
        rubric: [
          { points: 1, description: `Left Riemann sum: $0(2) + 1.6(3) + 2.8(2) = 10.4$ kilowatt-hours`, keywords: ['10.4'] },
          { points: 1, description: `Underestimate, because $S$ is increasing on $[0, 7]$ (each left endpoint is the smallest value on its subinterval)`, keywords: ['underestimate', 'under estimate'] },
        ],
        sampleAnswer: `$$\\int_0^7 S(t)\\,dt \\approx S(0)(2) + S(2)(3) + S(5)(2) = 0 + 4.8 + 5.6 = 10.4 \\text{ kilowatt-hours}$$

Because $S$ is increasing on $0 \\le t \\le 7$, the left endpoint of each subinterval gives the smallest value of $S$ there, so the left Riemann sum is an **underestimate**.`,
      },
      {
        label: '(b)',
        prompt: `Must there be a time $t$, for $2 < t < 10$, at which $S'(t) = 0$? Justify your answer.`,
        maxPoints: 2,
        rubric: [
          { points: 1, description: `Uses the equal values $S(2) = S(10) = 1.6$, so the average rate of change on $[2, 10]$ is $0$`, keywords: ['s(2) = s(10)', 's(2)=s(10)', '(1.6 - 1.6)', '1.6 - 1.6', '= 0/8', 'both 1.6', 'both equal 1.6'] },
          { points: 1, description: `Yes, by the Mean Value Theorem (or Rolle's Theorem), because $S$ is differentiable and therefore continuous`, keywords: ['mean value theorem', 'mvt', "rolle"] },
        ],
        sampleAnswer: `$S$ is differentiable, so it is continuous on $[2, 10]$ and differentiable on $(2, 10)$.

$$\\frac{S(10) - S(2)}{10 - 2} = \\frac{1.6 - 1.6}{8} = 0$$

**Yes.** By the Mean Value Theorem, $S'(t) = 0$ for some $t$ with $2 < t < 10$.`,
      },
      {
        label: '(c)',
        prompt: `Use a trapezoidal sum with the five subintervals indicated by the table to approximate $\\displaystyle\\int_0^{12} S(t)\\,dt$. Use this approximation and the model $C$ to approximate the amount of energy in the battery at time $t = 12$.`,
        maxPoints: 3,
        rubric: [
          { points: 1, description: `Trapezoidal sum: $\\int_0^{12} S(t)\\,dt \\approx 1.6 + 6.6 + 5.8 + 6.9 + 1.8 = 22.7$`, keywords: ['22.7'] },
          { points: 1, description: `Integral of the model: $\\int_0^{12} C(t)\\,dt \\approx 10.996$`, keywords: ['10.996', '10.995'] },
          { points: 1, description: `Answer: $5 + 22.7 - 10.996 \\approx 16.704$ kilowatt-hours`, keywords: ['16.704', '16.70'] },
        ],
        sampleAnswer: `$$\\int_0^{12} S(t)\\,dt \\approx \\frac{0 + 1.6}{2}(2) + \\frac{1.6 + 2.8}{2}(3) + \\frac{2.8 + 3.0}{2}(2) + \\frac{3.0 + 1.6}{2}(3) + \\frac{1.6 + 0.2}{2}(2) = 22.7$$

$$\\int_0^{12} C(t)\\,dt \\approx 10.996$$

Energy in the battery at $t = 12$:
$$5 + \\int_0^{12} S(t)\\,dt - \\int_0^{12} C(t)\\,dt \\approx 5 + 22.7 - 10.996 = 16.704 \\text{ kilowatt-hours}$$`,
      },
      {
        label: '(d)',
        prompt: `Find $C'(9)$. Using correct units, interpret the meaning of $C'(9)$ in the context of the problem.`,
        maxPoints: 2,
        rubric: [
          { points: 1, description: `$C'(9) = 0.18\\cos(5.4) \\approx 0.114$`, keywords: ['0.114', '0.18cos(5.4)', '0.18 cos(5.4)'] },
          { points: 1, description: `Interpretation with units: at 3:00 p.m. ($t = 9$) the rate at which the house draws energy is increasing at about 0.114 kilowatt per hour`, keywords: ['kilowatts per hour', 'kilowatt per hour', 'kw per hour', 'kw/hr', 'kw/h'] },
        ],
        sampleAnswer: `$$C'(t) = 0.3(0.6)\\cos(0.6t) = 0.18\\cos(0.6t), \\qquad C'(9) = 0.18\\cos(5.4) \\approx 0.114$$

At 3:00 p.m. ($t = 9$), the rate at which the house draws energy from the battery is increasing at about 0.114 kilowatt per hour.`,
      },
    ],
  },
  {
    id: 'calcbc-ext-2',
    type: 'long',
    unit: 8,
    title: 'Particle Motion with Integration by Parts',
    prompt: `A particle moves along the $x$-axis so that its velocity at time $t \\ge 0$ is $v(t) = (1 - t)e^{-t/2}$. At time $t = 0$, the particle is at position $x = 1$.`,
    totalPoints: 9,
    timeRecommendation: '~15 minutes',
    calculatorAllowed: false,
    parts: [
      {
        label: '(a)',
        prompt: `At $t = 2$, is the particle speeding up or slowing down? Explain your reasoning using $v(2)$ and $a(2)$.`,
        maxPoints: 2,
        rubric: [
          { points: 1, description: `Acceleration: $a(t) = v'(t) = \\tfrac{1}{2}(t - 3)e^{-t/2}$, so $a(2) = -\\tfrac{1}{2e}$; and $v(2) = -\\tfrac{1}{e}$`, keywords: ['-1/(2e)', '-1/2e', '(t - 3)', '(t-3)', '-e^{-1}/2', 'a(2) = -1/(2e)'] },
          { points: 1, description: `Increasing, because $v(2)$ and $a(2)$ are both negative`, keywords: ['increasing'] },
        ],
        sampleAnswer: `$$a(t) = v'(t) = -e^{-t/2} - \\frac{1}{2}(1 - t)e^{-t/2} = \\frac{1}{2}(t - 3)e^{-t/2}$$

$v(2) = -e^{-1} < 0$ and $a(2) = -\\frac{1}{2}e^{-1} < 0$. Since velocity and acceleration have the same sign, the speed is **increasing** at $t = 2$.`,
      },
      {
        label: '(b)',
        prompt: `Find the position $x(t)$ of the particle for $t \\ge 0$.`,
        maxPoints: 3,
        rubric: [
          { points: 1, description: `Uses the initial condition: $x(t) = 1 + \\int_0^t (1 - s)e^{-s/2}\\,ds$`, keywords: ['1 + int', '1 + ∫', 'x(0) +', '1 + \\int'] },
          { points: 1, description: `Integration by parts ($u = 1 - s$, $dv = e^{-s/2}\\,ds$) gives the antiderivative $2(s + 1)e^{-s/2}$`, keywords: ['2(t + 1)e', '2(t+1)e', '2(s + 1)e', 'by parts', 'u = 1 - t', '(2t + 2)e', '(2s + 2)e', '(2t+2)e'] },
          { points: 1, description: `Answer: $x(t) = 2(t + 1)e^{-t/2} - 1$`, keywords: ['2(t + 1)e^{-t/2} - 1', '2(t+1)e^(-t/2) - 1', '2(t+1)e^{-t/2}-1', '2(t+1)e^(-t/2)-1', '(2t + 2)e', '(2t+2)e', '2te^(-t/2) + 2e^(-t/2) - 1'] },
        ],
        sampleAnswer: `Integration by parts with $u = 1 - t$, $dv = e^{-t/2}\\,dt$, so $du = -dt$ and $v = -2e^{-t/2}$:
$$\\int (1 - t)e^{-t/2}\\,dt = -2(1 - t)e^{-t/2} - \\int 2e^{-t/2}\\,dt = -2(1 - t)e^{-t/2} + 4e^{-t/2} + C = 2(t + 1)e^{-t/2} + C$$

$$x(t) = 1 + \\Big[2(s + 1)e^{-s/2}\\Big]_0^t = 1 + 2(t + 1)e^{-t/2} - 2 = 2(t + 1)e^{-t/2} - 1$$`,
      },
      {
        label: '(c)',
        prompt: `For $t \\ge 0$, find the greatest position of the particle (its rightmost point). Justify your answer.`,
        maxPoints: 2,
        rubric: [
          { points: 1, description: `$v(t) > 0$ for $0 \\le t < 1$ and $v(t) < 0$ for $t > 1$, so the particle is farthest right at $t = 1$`, keywords: ['t = 1', 'positive to negative', 'changes sign'] },
          { points: 1, description: `Answer: $x(1) = 4e^{-1/2} - 1$`, keywords: ['4e^{-1/2} - 1', '4e^(-1/2) - 1', '4/√e - 1', '4/sqrt(e) - 1', '1.426'] },
        ],
        sampleAnswer: `$v(t) = (1 - t)e^{-t/2}$ is positive for $0 \\le t < 1$ and negative for $t > 1$. The particle moves right until $t = 1$ and moves left for all $t > 1$, so its greatest position occurs at $t = 1$:
$$x(1) = 2(2)e^{-1/2} - 1 = 4e^{-1/2} - 1$$`,
      },
      {
        label: '(d)',
        prompt: `Find the total distance the particle travels for $t \\ge 0$.`,
        maxPoints: 2,
        rubric: [
          { points: 1, description: `Improper limit: $\\lim_{t \\to \\infty} x(t) = -1$ (or $\\int_1^{\\infty} v(t)\\,dt = -4e^{-1/2}$ as a limit)`, keywords: ['lim', '→ ∞', '->∞', 'infinity', 'approaches -1'] },
          { points: 1, description: `Answer: $\\left(x(1) - x(0)\\right) + \\left(x(1) - (-1)\\right) = 8e^{-1/2} - 2$`, keywords: ['8e^{-1/2} - 2', '8e^(-1/2) - 2', '8/√e - 2', '8/sqrt(e) - 2', '2.852', '2.85'] },
        ],
        sampleAnswer: `The particle moves right on $[0, 1]$ and left for $t > 1$.

Distance on $[0, 1]$: $x(1) - x(0) = (4e^{-1/2} - 1) - 1 = 4e^{-1/2} - 2$.

For $t \\ge 1$: $\\displaystyle\\lim_{b \\to \\infty} x(b) = \\lim_{b \\to \\infty}\\left(2(b + 1)e^{-b/2} - 1\\right) = -1$, so the particle moves left a distance $x(1) - (-1) = 4e^{-1/2}$.

$$\\text{Total distance} = (4e^{-1/2} - 2) + 4e^{-1/2} = 8e^{-1/2} - 2$$`,
      },
    ],
  },
  {
    id: 'calcbc-ext-3',
    type: 'long',
    unit: 8,
    title: 'Area, Volume & an Unbounded Region',
    prompt: `Let $f(x) = 2xe^{-x^2/4}$. Let $R$ be the region in the first quadrant bounded by the graph of $f$, the $x$-axis and the vertical line $x = 2$.`,
    totalPoints: 9,
    timeRecommendation: '~15 minutes',
    calculatorAllowed: true,
    parts: [
      {
        label: '(a)',
        prompt: `Find the area of $R$.`,
        maxPoints: 2,
        rubric: [
          { points: 1, description: `Integral: $\\int_0^2 2xe^{-x^2/4}\\,dx$`, keywords: ['int_0^2', '∫_0^2', '∫₀²', 'from 0 to 2', '\\int_0^2'] },
          { points: 1, description: `Answer: $4 - 4e^{-1} \\approx 2.528$`, keywords: ['2.528', '4 - 4/e', '4 - 4e^{-1}', '4 - 4e^(-1)'] },
        ],
        sampleAnswer: `$$\\text{Area} = \\int_0^2 2xe^{-x^2/4}\\,dx = \\Big[-4e^{-x^2/4}\\Big]_0^2 = 4 - 4e^{-1} \\approx 2.528$$`,
      },
      {
        label: '(b)',
        prompt: `Region $R$ is rotated about the line $y = 2$. What is the volume of the resulting solid?`,
        maxPoints: 3,
        rubric: [
          { points: 1, description: `Constant $\\pi$ and limits $0$ to $2$`, keywords: ['pi*integral from 0 to 2', 'π∫_0^2', 'pi ∫_0^2', 'π*integral', 'pi int_0^2', '\\pi\\int_0^2', 'π ∫ from 0 to 2'] },
          { points: 1, description: `Washer integrand: $2^2 - \\left(2 - f(x)\\right)^2$ (outer radius $2$, inner radius $2 - f(x)$; $f \\le f(\\sqrt{2}) \\approx 1.716 < 2$)`, keywords: ['2 - f(x)', '(2 - f', '4 - (2 -', '2^2 - (2'] },
          { points: 1, description: `Answer: volume $\\approx 20.142$`, keywords: ['20.142', '20.14'] },
        ],
        sampleAnswer: `On $[0, 2]$, $0 \\le f(x) < 2$, so the region lies below $y = 2$. Outer radius $2 - 0 = 2$, inner radius $2 - f(x)$:

$$V = \\pi\\int_0^2 \\left[2^2 - \\left(2 - f(x)\\right)^2\\right]dx \\approx 20.142$$`,
      },
      {
        label: '(c)',
        prompt: `The region $R$ is the base of a solid. For this solid, each cross section perpendicular to the $x$-axis is an isosceles right triangle with one leg in $R$. Find the volume of the solid.`,
        maxPoints: 2,
        rubric: [
          { points: 1, description: `Integral: $\\int_0^2 \\tfrac{1}{2}\\left(f(x)\\right)^2 dx$`, keywords: ['(1/2)(f(x))^2', '1/2 f(x)^2', '(1/2)f(x)^2', '½f(x)²', '(1/2)(2xe', 'f(x)^2/2'] },
          { points: 1, description: `Answer: volume $\\approx 1.851$`, keywords: ['1.851', '1.85'] },
        ],
        sampleAnswer: `An isosceles right triangle with legs of length $f(x)$ has area $\\frac{1}{2}f(x)^2$.

$$V = \\int_0^2 \\frac{1}{2}\\left(2xe^{-x^2/4}\\right)^2 dx \\approx 1.851$$`,
      },
      {
        label: '(d)',
        prompt: `Let $S$ be the unbounded region between the graph of $f$ and the $x$-axis for $x \\ge 0$. Is the area of $S$ finite? If so, find it. Show the work that leads to your answer.`,
        maxPoints: 2,
        rubric: [
          { points: 1, description: `Writes the improper integral as a limit: $\\lim_{b \\to \\infty}\\int_0^b 2xe^{-x^2/4}\\,dx = \\lim_{b \\to \\infty}\\left(4 - 4e^{-b^2/4}\\right)$`, keywords: ['lim', 'b → ∞', 'b->∞', 'b→∞', 'infinity'] },
          { points: 1, description: `Answer: finite, area $= 4$`, keywords: ['area is 4', 'area = 4', 'area of s is 4', 'equals 4', 'converges to 4', '= 4 square'] },
        ],
        sampleAnswer: `$$\\int_0^{\\infty} 2xe^{-x^2/4}\\,dx = \\lim_{b \\to \\infty}\\Big[-4e^{-x^2/4}\\Big]_0^b = \\lim_{b \\to \\infty}\\left(4 - 4e^{-b^2/4}\\right) = 4$$

Yes, the area of $S$ is finite: it equals $4$.`,
      },
    ],
  },
  {
    id: 'calcbc-ext-4',
    type: 'long',
    unit: 5,
    title: 'Graph of f′ with an Improper Tail',
    prompt: `The function $f$ is differentiable for $x \\ge -2$, and $f(2) = 1$. On the interval $-2 \\le x \\le 6$, the graph of $f'$, the derivative of $f$, consists of three pieces:

- a line segment from $(-2, -2)$ to $(0, 2)$, which crosses the $x$-axis at $x = -1$;
- for $0 \\le x \\le 4$, the upper half of the circle $(x - 2)^2 + (y - 2)^2 = 4$, which rises from $(0, 2)$ to $(2, 4)$ and falls back to $(4, 2)$;
- a line segment from $(4, 2)$ to $(6, -2)$, which crosses the $x$-axis at $x = 5$.

For $x \\ge 6$, $f'(x) = -2e^{6 - x}$.`,
    totalPoints: 9,
    timeRecommendation: '~15 minutes',
    calculatorAllowed: false,
    parts: [
      {
        label: '(a)',
        prompt: `On the open interval $-2 < x < 6$, find the $x$-coordinate of each point at which $f$ has a relative minimum or a relative maximum. Classify each one and justify your answers.`,
        maxPoints: 2,
        rubric: [
          { points: 1, description: `Relative minimum at $x = -1$, because $f'$ changes from negative to positive there`, keywords: ['minimum at -1', 'min at -1', 'minimum at x = -1', 'min at x = -1', 'x = -1 is a relative minimum', 'x = -1 is a minimum', 'minimum at x=-1'] },
          { points: 1, description: `Relative maximum at $x = 5$, because $f'$ changes from positive to negative there`, keywords: ['maximum at 5', 'max at 5', 'maximum at x = 5', 'max at x = 5', 'x = 5 is a relative maximum', 'x = 5 is a maximum', 'maximum at x=5'] },
        ],
        sampleAnswer: `$f'(x) = 0$ only at $x = -1$ and $x = 5$ on $(-2, 6)$ (on $[0, 4]$, $f' \\ge 2$).

- $f'$ changes from negative to positive at $x = -1$, so $f$ has a **relative minimum** at $x = -1$.
- $f'$ changes from positive to negative at $x = 5$, so $f$ has a **relative maximum** at $x = 5$.`,
      },
      {
        label: '(b)',
        prompt: `Find $f(6)$ and $f(-2)$.`,
        maxPoints: 3,
        rubric: [
          { points: 1, description: `Uses $f(2) = 1$ with definite integrals of $f'$: $f(6) = 1 + \\int_2^6 f'(x)\\,dx$ and $f(-2) = 1 - \\int_{-2}^{2} f'(x)\\,dx$`, keywords: ['f(2) +', 'f(2) -', '1 + (4 + π)', '1 - (4 + π)', '1 + 4 + π', '1 + 4 + pi', '1 - (0 + 4 + π)'] },
          { points: 1, description: `$f(6) = 1 + (4 + \\pi) + 0 = 5 + \\pi$`, keywords: ['5 + π', '5 + pi', 'π + 5', 'pi + 5', '5+π', '5+pi'] },
          { points: 1, description: `$f(-2) = 1 - \\left(0 + 4 + \\pi\\right) = -3 - \\pi$`, keywords: ['-3 - π', '-3 - pi', '-π - 3', '-pi - 3', '-3-π', '-3-pi'] },
        ],
        sampleAnswer: `On $[2, 4]$ the region under the graph of $f'$ is a $2 \\times 2$ rectangle plus a quarter circle of radius 2: $\\int_2^4 f'(x)\\,dx = 4 + \\pi$. By symmetry $\\int_0^2 f'(x)\\,dx = 4 + \\pi$. The triangles on $[4, 6]$ cancel ($1 - 1 = 0$), as do those on $[-2, 0]$ ($-1 + 1 = 0$).

$$f(6) = f(2) + \\int_2^6 f'(x)\\,dx = 1 + (4 + \\pi) + 0 = 5 + \\pi$$

$$f(-2) = f(2) - \\int_{-2}^{2} f'(x)\\,dx = 1 - (0 + 4 + \\pi) = -3 - \\pi$$`,
      },
      {
        label: '(c)',
        prompt: `Where on $-2 < x < 6$ does the graph of $f$ have a point of inflection? Give each $x$-coordinate and a reason.`,
        maxPoints: 2,
        rubric: [
          { points: 1, description: `Answer: $x = 2$ only`, keywords: ['x = 2', 'only at 2', 'only x = 2'] },
          { points: 1, description: `Justification: $f'$ changes from increasing to decreasing at $x = 2$; at $x = 0$ it is increasing on both sides and at $x = 4$ decreasing on both sides ($f''$ does not exist there, since the semicircle has vertical tangents), so there is no inflection point at either`, keywords: ['increasing to decreasing', "f'' changes sign", 'changes from increasing', "f' changes sign", 'positive to negative', 'increasing on', 'decreasing on'] },
        ],
        sampleAnswer: `$f'$ is increasing on $(-2, 0)$ and on $(0, 2)$, and decreasing on $(2, 4)$ and on $(4, 6)$.

The graph of $f$ changes concavity only where $f'$ changes from increasing to decreasing, at **$x = 2$**. At $x = 0$ and $x = 4$, $f''$ does not exist (the semicircle has vertical tangents there), but $f'$ is increasing on both sides of $x = 0$ and decreasing on both sides of $x = 4$, so the concavity of $f$ does not change there.`,
      },
      {
        label: '(d)',
        prompt: `Find $\\displaystyle\\lim_{x \\to \\infty} f(x)$. Show the work that leads to your answer.`,
        maxPoints: 2,
        rubric: [
          { points: 1, description: `Improper integral as a limit: $\\int_6^{\\infty} -2e^{6 - x}\\,dx = \\lim_{b \\to \\infty}\\left(2e^{6 - b} - 2\\right) = -2$`, keywords: ['lim', 'b → ∞', 'b→∞', '2e^{6', '2e^(6'] },
          { points: 1, description: `Answer: $\\lim_{x \\to \\infty} f(x) = f(6) - 2 = 3 + \\pi$`, keywords: ['3 + π', '3 + pi', 'π + 3', 'pi + 3', '3+π', '3+pi'] },
        ],
        sampleAnswer: `For $x \\ge 6$, $f(x) = f(6) + \\int_6^x -2e^{6 - t}\\,dt = 5 + \\pi + \\Big[2e^{6 - t}\\Big]_6^x = 5 + \\pi + 2e^{6 - x} - 2$.

$$\\lim_{x \\to \\infty} f(x) = 5 + \\pi - 2 + \\lim_{x \\to \\infty} 2e^{6 - x} = 3 + \\pi$$`,
      },
    ],
  },
  {
    id: 'calcbc-ext-5',
    type: 'long',
    unit: 7,
    title: 'Differential Equation: Slope Field, Euler\'s Method & Separation',
    prompt: `The function $y = f(x)$ is a solution of $\\dfrac{dy}{dx} = 2xe^{y}$ whose graph passes through the origin, so $f(0) = 0$.`,
    totalPoints: 9,
    timeRecommendation: '~15 minutes',
    calculatorAllowed: false,
    parts: [
      {
        label: '(a)',
        prompt: `Compute the slope $\\dfrac{dy}{dx}$ at $(-1, 0)$, $(0, 0)$, $(1, 0)$, $(-1, 1)$, $(0, 1)$ and $(1, 1)$. How would the slope-field segments at these six points look?`,
        maxPoints: 2,
        rubric: [
          { points: 1, description: `Slopes: $-2, 0, 2$ at $y = 0$ and $-2e, 0, 2e$ at $y = 1$`, keywords: ['2e', '-2e'] },
          { points: 1, description: `Segments: horizontal along $x = 0$; negative slopes at $x = -1$, positive at $x = 1$; steeper at $y = 1$ than at $y = 0$`, keywords: ['horizontal', 'steeper', 'shallower', 'gentler', 'half as steep'] },
        ],
        sampleAnswer: `- At $(-1, 0), (0, 0), (1, 0)$: slopes $-2, 0, 2$.
- At $(-1, 1), (0, 1), (1, 1)$: slopes $-2e, 0, 2e$ (about $-5.4, 0, 5.4$).

The segments at $x = 0$ are horizontal; at $x = -1$ they slant down and at $x = 1$ they slant up, and in the row $y = 1$ they are steeper (by a factor of $e$) than in the row $y = 0$.`,
      },
      {
        label: '(b)',
        prompt: `Approximate $f(0.5)$ by Euler's method with two equal steps beginning at the origin. Show each step.`,
        maxPoints: 2,
        rubric: [
          { points: 1, description: `First step ($\\Delta x = 0.25$): slope $0$ at $(0, 0)$, so $f(0.25) \\approx 0$`, keywords: ['f(0.25) ≈ 0', 'f(0.25) = 0', 'y(0.25) = 0', 'slope 0', '0 + 0(0.25)'] },
          { points: 1, description: `Second step: slope $2(0.25)e^{0} = 0.5$ at $(0.25, 0)$, so $f(0.5) \\approx 0 + 0.5(0.25) = 0.125$`, keywords: ['0.125', '1/8'] },
        ],
        sampleAnswer: `Step size $\\Delta x = 0.25$.

- At $(0, 0)$: $\\frac{dy}{dx} = 0$, so $f(0.25) \\approx 0 + 0(0.25) = 0$.
- At $(0.25, 0)$: $\\frac{dy}{dx} = 2(0.25)e^0 = 0.5$, so $f(0.5) \\approx 0 + 0.5(0.25) = 0.125$.

$$f(0.5) \\approx 0.125$$`,
      },
      {
        label: '(c)',
        prompt: `Use separation of variables to find $y = f(x)$, the solution with $f(0) = 0$.`,
        maxPoints: 4,
        rubric: [
          { points: 1, description: `Separates variables: $e^{-y}\\,dy = 2x\\,dx$ (a response with no separation of variables earns none of the points in (c) and (d))`, keywords: ['e^{-y} dy', 'e^(-y) dy', 'e^-y dy', 'e^(-y)dy', 'e^-ydy', 'dy/e^y', 'e^{-y}\\,dy'] },
          { points: 1, description: `Antiderivatives: $-e^{-y} = x^2 + C$`, keywords: ['-e^{-y}', '-e^(-y)', '-e^-y'] },
          { points: 1, description: `Uses the initial condition: $-e^{0} = 0 + C$, so $C = -1$`, keywords: ['c = -1', 'C = -1', '-1 = c', '-1 = 0 + c'] },
          { points: 1, description: `Solves for $y$: $y = -\\ln(1 - x^2)$`, keywords: ['-ln(1 - x^2)', '-ln(1-x^2)', '-ln(1 - x²)', '-ln(1-x²)', 'ln(1/(1 - x^2))', '-\\ln(1 - x^2)'] },
        ],
        sampleAnswer: `Separate variables: $e^{-y}\\,dy = 2x\\,dx$.

Integrate: $-e^{-y} = x^2 + C$.

Initial condition $f(0) = 0$: $-1 = 0 + C$, so $C = -1$ and $-e^{-y} = x^2 - 1$, that is, $e^{-y} = 1 - x^2$.

$$y = f(x) = -\\ln(1 - x^2)$$`,
      },
      {
        label: '(d)',
        prompt: `State the domain of the particular solution found in part (c).`,
        maxPoints: 1,
        rubric: [
          { points: 1, description: `Domain: $-1 < x < 1$ (or the domain consistent with the solution found in (c), which must contain $x = 0$)`, keywords: ['-1 < x < 1', '(-1, 1)', '(-1,1)', '|x| < 1'] },
        ],
        sampleAnswer: `The solution requires $1 - x^2 > 0$, and it must contain the initial point $x = 0$. The domain is $-1 < x < 1$.`,
      },
    ],
  },
  {
    id: 'calcbc-ext-6',
    type: 'long',
    unit: 6,
    title: 'Table of Values: Trapezoids, Parts & the MVT',
    prompt: `The function $f$ is twice differentiable for all real numbers. Selected values of $f$ and its derivative $f'$ are given in the table.

$$\\begin{array}{c|c|c|c|c|c} x & 1 & 3 & 4 & 7 & 9 \\\\ \\hline f(x) & 2 & 6 & 5 & 11 & 14 \\\\ \\hline f'(x) & 3 & 1 & -2 & 3 & 1 \\end{array}$$`,
    totalPoints: 9,
    timeRecommendation: '~15 minutes',
    calculatorAllowed: false,
    parts: [
      {
        label: '(a)',
        prompt: `Use a trapezoidal sum with the four subintervals indicated by the table to approximate $\\displaystyle\\int_1^9 f(x)\\,dx$.`,
        maxPoints: 2,
        rubric: [
          { points: 1, description: `Trapezoidal sum set up with the unequal widths $2, 1, 3, 2$: $\\tfrac{2+6}{2}(2) + \\tfrac{6+5}{2}(1) + \\tfrac{5+11}{2}(3) + \\tfrac{11+14}{2}(2)$`, keywords: ['(2+6)/2', '(2 + 6)/2', '8 + 5.5 + 24 + 25'] },
          { points: 1, description: `Answer: $62.5$`, keywords: ['62.5', '125/2'] },
        ],
        sampleAnswer: `$$\\int_1^9 f(x)\\,dx \\approx \\frac{2 + 6}{2}(2) + \\frac{6 + 5}{2}(1) + \\frac{5 + 11}{2}(3) + \\frac{11 + 14}{2}(2) = 8 + 5.5 + 24 + 25 = 62.5$$`,
      },
      {
        label: '(b)',
        prompt: `Evaluate $\\displaystyle\\int_1^9 x\\,f''(x)\\,dx$. Show the work that leads to your answer.`,
        maxPoints: 3,
        rubric: [
          { points: 1, description: `Integration by parts with $u = x$, $dv = f''(x)\\,dx$: $\\Big[x\\,f'(x)\\Big]_1^9 - \\int_1^9 f'(x)\\,dx$`, keywords: ["xf'(x)", "x f'(x)", 'by parts', 'u = x'] },
          { points: 1, description: `Evaluates both pieces from the table: $9f'(9) - 1f'(1) = 6$ and $\\int_1^9 f'(x)\\,dx = f(9) - f(1) = 12$`, keywords: ['9(1) - 1(3)', '9 - 3', 'f(9) - f(1)', '14 - 2', '= 12'] },
          { points: 1, description: `Answer: $6 - 12 = -6$`, keywords: ['-6'] },
        ],
        sampleAnswer: `Let $u = x$ and $dv = f''(x)\\,dx$, so $du = dx$ and $v = f'(x)$:

$$\\int_1^9 x\\,f''(x)\\,dx = \\Big[x\\,f'(x)\\Big]_1^9 - \\int_1^9 f'(x)\\,dx = \\left(9f'(9) - 1\\cdot f'(1)\\right) - \\left(f(9) - f(1)\\right)$$

$$= (9 - 3) - (14 - 2) = 6 - 12 = -6$$`,
      },
      {
        label: '(c)',
        prompt: `Evaluate $\\displaystyle\\int_1^2 f'(3x - 2)\\,dx$. Show the work that leads to your answer.`,
        maxPoints: 2,
        rubric: [
          { points: 1, description: `Substitution $u = 3x - 2$, $du = 3\\,dx$, limits $u = 1$ to $u = 4$: $\\tfrac{1}{3}\\int_1^4 f'(u)\\,du$`, keywords: ['u = 3x - 2', '1/3', 'du = 3'] },
          { points: 1, description: `Answer: $\\tfrac{1}{3}\\left(f(4) - f(1)\\right) = \\tfrac{1}{3}(5 - 2) = 1$`, keywords: ['(5 - 2)/3', '1/3(5 - 2)', '(1/3)(5 - 2)', '(1/3)(3)', 'equals 1', 'integral = 1', 'integral is 1'] },
        ],
        sampleAnswer: `Let $u = 3x - 2$, so $du = 3\\,dx$; $x = 1 \\Rightarrow u = 1$ and $x = 2 \\Rightarrow u = 4$.

$$\\int_1^2 f'(3x - 2)\\,dx = \\frac{1}{3}\\int_1^4 f'(u)\\,du = \\frac{1}{3}\\left(f(4) - f(1)\\right) = \\frac{1}{3}(5 - 2) = 1$$`,
      },
      {
        label: '(d)',
        prompt: `Explain why there must be a value $c$, for $1 < c < 7$, such that $f''(c) = 0$.`,
        maxPoints: 2,
        rubric: [
          { points: 1, description: `Applies the reasoning to $f'$: $f'$ is differentiable (so continuous) because $f$ is twice differentiable, and $f'(1) = f'(7) = 3$`, keywords: ["f'(1) = f'(7)", "f'(7) = f'(1)", "f'(1)=f'(7)", '(3 - 3)', '3 - 3', 'both equal 3', 'both 3', "= f'(7)", "f'(1) = 3", "f'(7) = 3"] },
          { points: 1, description: `Concludes by the Mean Value Theorem (or Rolle's Theorem) applied to $f'$: $f''(c) = \\dfrac{f'(7) - f'(1)}{7 - 1} = 0$ for some $c$ in $(1, 7)$`, keywords: ['mean value theorem', 'mvt', 'rolle'] },
        ],
        sampleAnswer: `Because $f$ is twice differentiable, $f'$ is differentiable, and therefore continuous, on $[1, 7]$.

$$\\frac{f'(7) - f'(1)}{7 - 1} = \\frac{3 - 3}{6} = 0$$

By the Mean Value Theorem applied to $f'$, there is a value $c$ with $1 < c < 7$ such that $f''(c) = 0$.`,
      },
    ],
  },
  {
    id: 'calcbc-ext-7',
    type: 'long',
    unit: 9,
    title: 'Motion in the Plane: Least x-Coordinate',
    prompt: `A particle moves in the $xy$-plane so that, for $0 \\le t \\le 4$,
$$\\frac{dx}{dt} = \\ln(t^2 + 1) - 1 \\quad\\text{and}\\quad \\frac{dy}{dt} = 2\\sin(1.5t).$$
At time $t = 0$ the particle is at the point $(2, -1)$.`,
    totalPoints: 9,
    timeRecommendation: '~15 minutes',
    calculatorAllowed: true,
    parts: [
      {
        label: '(a)',
        prompt: `At $t = 2$, what is the slope of the tangent line to the particle's path? Also state whether the particle is heading left or right and whether it is heading up or down at that moment, with a reason for each.`,
        maxPoints: 2,
        rubric: [
          { points: 1, description: `Slope: $\\dfrac{dy/dt}{dx/dt}\\Big|_{t=2} = \\dfrac{2\\sin 3}{\\ln 5 - 1} \\approx 0.463$`, keywords: ['0.463', '0.4631', '2sin3/(ln5 - 1)', '2sin(3)/(ln(5) - 1)'] },
          { points: 1, description: `Directions with reasons: $x'(2) = \\ln 5 - 1 \\approx 0.609 > 0$, so moving right; $y'(2) = 2\\sin 3 \\approx 0.282 > 0$, so moving up`, keywords: ["x'(2) > 0", "y'(2) > 0", '0.609', '0.282', 'right and up', 'moving right and moving up'] },
        ],
        sampleAnswer: `$x'(2) = \\ln 5 - 1 \\approx 0.609$ and $y'(2) = 2\\sin 3 \\approx 0.282$.

$$\\frac{dy}{dx}\\Big|_{t=2} = \\frac{0.282}{0.609} \\approx 0.463$$

Since $x'(2) > 0$ the particle is moving to the right, and since $y'(2) > 0$ it is moving up.`,
      },
      {
        label: '(b)',
        prompt: `Find the least $x$-coordinate of the particle for $0 \\le t \\le 4$. Justify your answer.`,
        maxPoints: 3,
        rubric: [
          { points: 1, description: `Sets $x'(t) = 0$: $\\ln(t^2 + 1) = 1$, so $t = \\sqrt{e - 1} \\approx 1.311$`, keywords: ['1.311', '1.310', 'sqrt(e - 1)', '√(e - 1)', '√(e-1)'] },
          { points: 1, description: `Position there: $x(1.311) = 2 + \\int_0^{1.311} x'(t)\\,dt \\approx 1.217$ (and $x(4) \\approx 3.984$)`, keywords: ['1.217', '1.216', '2 + ∫'] },
          { points: 1, description: `Justification and answer: $x' < 0$ on $(0, 1.311)$ and $x' > 0$ on $(1.311, 4)$ (or candidates $x(0) = 2$, $x(1.311) \\approx 1.217$, $x(4) \\approx 3.984$), so the least $x$-coordinate is about $1.217$`, keywords: ['negative to positive', 'candidates', '3.984', '3.98', 'least'] },
        ],
        sampleAnswer: `$x'(t) = \\ln(t^2 + 1) - 1 = 0$ when $t^2 + 1 = e$, that is, $t = \\sqrt{e - 1} \\approx 1.311$. $x'(t) < 0$ for $0 \\le t < 1.311$ and $x'(t) > 0$ for $1.311 < t \\le 4$.

$$x(1.311) = 2 + \\int_0^{1.311}\\left(\\ln(t^2 + 1) - 1\\right)dt \\approx 1.217$$

Candidates: $x(0) = 2$, $x(1.311) \\approx 1.217$, $x(4) = 2 + \\int_0^4 x'(t)\\,dt \\approx 3.984$.

The least $x$-coordinate is about $1.217$.`,
      },
      {
        label: '(c)',
        prompt: `Compute the total distance the particle covers during $0 \\le t \\le 4$.`,
        maxPoints: 2,
        rubric: [
          { points: 1, description: `Integral of speed: $\\int_0^4 \\sqrt{\\left(x'(t)\\right)^2 + \\left(y'(t)\\right)^2}\\,dt$`, keywords: ['(ln(t^2 + 1) - 1)^2', '(ln(t^2+1) - 1)^2', '(ln(t²+1)-1)²', '(2sin(1.5t))^2', '4sin^2(1.5t)', 'sqrt((x'] },
          { points: 1, description: `Answer: approximately $6.760$ (6.759 truncated is also accepted)`, keywords: ['6.759', '6.760', '6.76'] },
        ],
        sampleAnswer: `$$\\text{Distance} = \\int_0^4 \\sqrt{\\left(\\ln(t^2 + 1) - 1\\right)^2 + \\left(2\\sin(1.5t)\\right)^2}\\,dt \\approx 6.760$$`,
      },
      {
        label: '(d)',
        prompt: `At $t = 3$, is the particle speeding up or slowing down? Explain using its velocity and acceleration vectors.`,
        maxPoints: 2,
        rubric: [
          { points: 1, description: `Velocity $\\langle 1.303, -1.955\\rangle$ and acceleration $\\langle x''(3), y''(3)\\rangle = \\langle 0.6, -0.632\\rangle$ at $t = 3$ (or the derivative of speed at $t = 3 \\approx 0.859$)`, keywords: ["x''(3)", "y''(3)", '3cos(4.5)', '-0.632', '0.859', '2.018'] },
          { points: 1, description: `Increasing, because $v(3)\\cdot a(3) \\approx 2.018 > 0$ (equivalently, the derivative of speed is positive)`, keywords: ['increasing'] },
        ],
        sampleAnswer: `At $t = 3$: velocity $\\langle x'(3), y'(3)\\rangle = \\langle \\ln 10 - 1, 2\\sin 4.5\\rangle \\approx \\langle 1.303, -1.955\\rangle$ and acceleration $\\langle x''(3), y''(3)\\rangle = \\left\\langle \\frac{6}{10}, 3\\cos 4.5\\right\\rangle \\approx \\langle 0.6, -0.632\\rangle$.

$$\\frac{d}{dt}(\\text{speed})\\Big|_{t=3} = \\frac{x'(3)x''(3) + y'(3)y''(3)}{\\text{speed}(3)} \\approx \\frac{2.018}{2.349} \\approx 0.859 > 0$$

The speed is **increasing** at $t = 3$.`,
      },
    ],
  },
  {
    id: 'calcbc-ext-8',
    type: 'long',
    unit: 10,
    title: 'Maclaurin Series from a Geometric Series',
    prompt: `The function $f$ satisfies $f(0) = 0$, and its derivative is $f'(x) = \\dfrac{3}{3 + x^2}$ for all real numbers $x$. The Maclaurin series for $f$ converges to $f(x)$ on its interval of convergence.`,
    totalPoints: 9,
    timeRecommendation: '~15 minutes',
    calculatorAllowed: false,
    parts: [
      {
        label: '(a)',
        prompt: `Give the first four nonzero terms of the Maclaurin series for $f'(x)$, together with its general term.`,
        maxPoints: 2,
        rubric: [
          { points: 1, description: `First four terms: $1 - \\dfrac{x^2}{3} + \\dfrac{x^4}{9} - \\dfrac{x^6}{27}$`, keywords: ['x^2/3', 'x^4/9', 'x^6/27', 'x²/3'] },
          { points: 1, description: `General term: $\\dfrac{(-1)^n x^{2n}}{3^n}$`, keywords: ['(-1)^n x^{2n}/3^n', '(-1)^n x^(2n)/3^n', '(-1)^n x^(2n)', '(-x^2/3)^n', '(-x²/3)^n', '(-1)^n x^{2n}'] },
        ],
        sampleAnswer: `$f'(x) = \\dfrac{3}{3 + x^2} = \\dfrac{1}{1 - \\left(-\\frac{x^2}{3}\\right)}$, a geometric series with ratio $-\\dfrac{x^2}{3}$:

$$f'(x) = 1 - \\frac{x^2}{3} + \\frac{x^4}{9} - \\frac{x^6}{27} + \\cdots + \\frac{(-1)^n x^{2n}}{3^n} + \\cdots$$`,
      },
      {
        label: '(b)',
        prompt: `Integrate your series from part (a) to give the first four nonzero terms of the Maclaurin series for $f(x)$, together with its general term.`,
        maxPoints: 2,
        rubric: [
          { points: 1, description: `First four terms (integrating term by term with $f(0) = 0$): $x - \\dfrac{x^3}{9} + \\dfrac{x^5}{45} - \\dfrac{x^7}{189}$`, keywords: ['x^3/9', 'x^5/45', 'x^7/189', 'x³/9'] },
          { points: 1, description: `General term: $\\dfrac{(-1)^n x^{2n+1}}{(2n+1)3^n}$`, keywords: ['(2n+1)3^n', '(2n + 1)3^n', '(2n+1)·3^n', '(2n+1) 3^n', 'x^{2n+1}', 'x^(2n+1)'] },
        ],
        sampleAnswer: `Integrate term by term from $0$ to $x$ (the constant is $0$ because $f(0) = 0$):

$$f(x) = x - \\frac{x^3}{9} + \\frac{x^5}{45} - \\frac{x^7}{189} + \\cdots + \\frac{(-1)^n x^{2n+1}}{(2n+1)3^n} + \\cdots$$`,
      },
      {
        label: '(c)',
        prompt: `For which values of $x$ does the Maclaurin series for $f$ converge? Determine its interval of convergence, checking both endpoints.`,
        maxPoints: 3,
        rubric: [
          { points: 1, description: `Ratio test: $\\lim_{n\\to\\infty}\\left|\\dfrac{x^{2n+3}}{(2n+3)3^{n+1}}\\cdot\\dfrac{(2n+1)3^n}{x^{2n+1}}\\right| = \\dfrac{x^2}{3} < 1$, so $|x| < \\sqrt{3}$`, keywords: ['ratio test', 'x^2/3', 'x²/3', '√3', 'sqrt(3)', 'sqrt3'] },
          { points: 1, description: `Endpoints: at $x = \\pm\\sqrt{3}$ the series is $\\pm\\sqrt{3}\\sum \\dfrac{(-1)^n}{2n+1}$, which converges by the Alternating Series Test (terms decrease to $0$)`, keywords: ['alternating series test', 'alternating series', 'ast', '1/(2n+1)'] },
          { points: 1, description: `Interval of convergence: $-\\sqrt{3} \\le x \\le \\sqrt{3}$`, keywords: ['[-√3, √3]', '[-sqrt(3), sqrt(3)]', '-√3 ≤ x ≤ √3', '-sqrt3 <= x <= sqrt3', '[-sqrt3, sqrt3]'] },
        ],
        sampleAnswer: `Ratio test:
$$\\lim_{n \\to \\infty}\\left|\\frac{x^{2n+3}}{(2n+3)3^{n+1}}\\cdot\\frac{(2n+1)3^n}{x^{2n+1}}\\right| = \\frac{x^2}{3}\\lim_{n \\to \\infty}\\frac{2n+1}{2n+3} = \\frac{x^2}{3}$$
The series converges when $\\frac{x^2}{3} < 1$, that is, $-\\sqrt{3} < x < \\sqrt{3}$.

At $x = \\sqrt{3}$: $\\dfrac{(-1)^n(\\sqrt{3})^{2n+1}}{(2n+1)3^n} = \\dfrac{(-1)^n\\sqrt{3}}{2n+1}$, so the series is $\\sqrt{3}\\sum\\frac{(-1)^n}{2n+1}$. The terms alternate in sign, decrease in absolute value and approach $0$, so it converges by the Alternating Series Test. At $x = -\\sqrt{3}$ the series is the negative of this one, so it also converges.

Interval of convergence: $-\\sqrt{3} \\le x \\le \\sqrt{3}$.`,
      },
      {
        label: '(d)',
        prompt: `Use the first two nonzero terms of the Maclaurin series for $f$ to approximate $f(1)$. Use the alternating series error bound to show that this approximation differs from $f(1)$ by less than $\\dfrac{1}{40}$.`,
        maxPoints: 2,
        rubric: [
          { points: 1, description: `Approximation: $f(1) \\approx 1 - \\tfrac{1}{9} = \\tfrac{8}{9}$`, keywords: ['8/9', '0.888', '0.889', '1 - 1/9'] },
          { points: 1, description: `Error bound: the series for $f(1)$ alternates with terms decreasing to $0$, so the error is at most the first omitted term, $\\tfrac{1}{45} < \\tfrac{1}{40}$`, keywords: ['1/45', '0.022'] },
        ],
        sampleAnswer: `$$f(1) \\approx 1 - \\frac{1}{9} = \\frac{8}{9}$$

The series $f(1) = 1 - \\frac{1}{9} + \\frac{1}{45} - \\frac{1}{189} + \\cdots$ alternates, and its terms $\\frac{1}{(2n+1)3^n}$ decrease in absolute value to $0$. By the alternating series error bound,
$$\\left|f(1) - \\frac{8}{9}\\right| \\le \\frac{1}{45} < \\frac{1}{40}$$`,
      },
    ],
  },

  // ─── Units 1 to 5 coverage (ext-9 to ext-17) ─────────────────────
  // Two FRQs each for Units 1 to 4 and a second analytical FRQ for Unit 5. None of
  // these uses integration, so each stays inside its own unit (or earlier units).
  {
    id: 'calcbc-ext-9',
    type: 'long',
    unit: 1,
    title: 'Piecewise Function: Limits, Continuity & Asymptotes',
    prompt: `Let $k$ be a constant, and let $f$ be the function defined by

$$f(x) = \\begin{cases} \\dfrac{x^2 - 4}{x^2 - x - 2} & \\text{for } x < 2,\\ x \\ne -1 \\\\[2ex] k & \\text{for } x = 2 \\\\[1ex] \\dfrac{8\\left(\\sqrt{x + 7} - 3\\right)}{x - 2} & \\text{for } x > 2 \\end{cases}$$`,
    totalPoints: 9,
    timeRecommendation: '~15 minutes',
    calculatorAllowed: false,
    parts: [
      {
        label: '(a)',
        prompt: `Find $\\displaystyle\\lim_{x \\to 2^-} f(x)$ and $\\displaystyle\\lim_{x \\to 2^+} f(x)$. Show the work that leads to your answers.`,
        maxPoints: 3,
        rubric: [
          { points: 1, description: `Left-hand limit: factors and cancels to $\\dfrac{x + 2}{x + 1}$, so $\\lim_{x \\to 2^-} f(x) = \\dfrac{4}{3}$`, keywords: ['(x + 2)/(x + 1)', '(x+2)/(x+1)', '(x - 2)(x + 2)', '(x-2)(x+2)', '(x - 2)(x + 1)'] },
          { points: 1, description: `Right-hand limit: multiplies by the conjugate $\\sqrt{x + 7} + 3$ to get $\\dfrac{8}{\\sqrt{x + 7} + 3}$`, keywords: ['conjugate', 'sqrt(x + 7) + 3', 'sqrt(x+7) + 3', '√(x + 7) + 3', '√(x+7) + 3', '8/(sqrt', '8/(√'] },
          { points: 1, description: `Both limits equal $\\dfrac{4}{3}$ (right-hand limit $\\dfrac{8}{6} = \\dfrac{4}{3}$)`, keywords: ['4/3', '8/6'] },
        ],
        sampleAnswer: `For $x < 2$, $x \\ne -1$:
$$f(x) = \\frac{(x - 2)(x + 2)}{(x - 2)(x + 1)} = \\frac{x + 2}{x + 1}, \\qquad \\lim_{x \\to 2^-} f(x) = \\frac{4}{3}$$

For $x > 2$, multiply numerator and denominator by $\\sqrt{x + 7} + 3$:
$$f(x) = \\frac{8\\left((x + 7) - 9\\right)}{(x - 2)\\left(\\sqrt{x + 7} + 3\\right)} = \\frac{8}{\\sqrt{x + 7} + 3}, \\qquad \\lim_{x \\to 2^+} f(x) = \\frac{8}{6} = \\frac{4}{3}$$`,
      },
      {
        label: '(b)',
        prompt: `Find the value of $k$ for which $f$ is continuous at $x = 2$. Justify your answer using the definition of continuity.`,
        maxPoints: 1,
        rubric: [
          { points: 1, description: `$k = \\dfrac{4}{3}$, because the one-sided limits agree, so $\\lim_{x \\to 2} f(x) = \\dfrac{4}{3}$, and continuity at $x = 2$ requires $f(2) = \\lim_{x \\to 2} f(x)$`, keywords: ['k = 4/3', 'k=4/3', 'f(2) = 4/3', 'k is 4/3'] },
        ],
        sampleAnswer: `Since $\\lim_{x \\to 2^-} f(x) = \\lim_{x \\to 2^+} f(x) = \\frac{4}{3}$, $\\lim_{x \\to 2} f(x) = \\frac{4}{3}$. For $f$ to be continuous at $x = 2$ we need $f(2) = \\lim_{x \\to 2} f(x)$, so $k = \\frac{4}{3}$.`,
      },
      {
        label: '(c)',
        prompt: `Write an equation for each vertical asymptote and each horizontal asymptote of the graph of $f$. Use limits to justify your answers.`,
        maxPoints: 3,
        rubric: [
          { points: 1, description: `Vertical asymptote $x = -1$ only, because $\\lim_{x \\to -1^-} f(x) = -\\infty$ (or $\\lim_{x \\to -1^+} f(x) = \\infty$); there is no vertical asymptote at $x = 2$, where the limit is finite`, keywords: ['x = -1', 'x=-1'] },
          { points: 1, description: `Horizontal asymptote $y = 1$, because $\\lim_{x \\to -\\infty} f(x) = \\lim_{x \\to -\\infty} \\dfrac{x + 2}{x + 1} = 1$`, keywords: ['y = 1', 'y=1'] },
          { points: 1, description: `Horizontal asymptote $y = 0$, because $\\lim_{x \\to \\infty} f(x) = \\lim_{x \\to \\infty} \\dfrac{8}{\\sqrt{x + 7} + 3} = 0$`, keywords: ['y = 0', 'y=0'] },
        ],
        sampleAnswer: `**Vertical.** For $x < 2$, $f(x) = \\frac{x + 2}{x + 1}$. As $x \\to -1$ the numerator approaches $1$ and the denominator approaches $0$:
$$\\lim_{x \\to -1^-} f(x) = -\\infty, \\qquad \\lim_{x \\to -1^+} f(x) = \\infty$$
so $x = -1$ is a vertical asymptote. At $x = 2$ the limit is the finite number $\\frac{4}{3}$, so there is no vertical asymptote there. The only vertical asymptote is $x = -1$.

**Horizontal.**
$$\\lim_{x \\to -\\infty} f(x) = \\lim_{x \\to -\\infty} \\frac{x + 2}{x + 1} = 1, \\qquad \\lim_{x \\to \\infty} f(x) = \\lim_{x \\to \\infty} \\frac{8}{\\sqrt{x + 7} + 3} = 0$$
The horizontal asymptotes are $y = 1$ and $y = 0$.`,
      },
      {
        label: '(d)',
        prompt: `Let $k$ have the value found in part (b). Must there be a value $c$, for $2 < c < 9$, such that $f(c) = \\dfrac{5}{4}$? Justify your answer.`,
        maxPoints: 2,
        rubric: [
          { points: 1, description: `States that $f$ is continuous on $[2, 9]$ and finds $f(2) = \\dfrac{4}{3}$ and $f(9) = \\dfrac{8}{7}$`, keywords: ['8/7', 'continuous on [2, 9]', 'continuous on [2,9]', 'f(9)'] },
          { points: 1, description: `Yes, by the Intermediate Value Theorem, because $\\dfrac{8}{7} < \\dfrac{5}{4} < \\dfrac{4}{3}$`, keywords: ['intermediate value theorem', 'ivt'] },
        ],
        sampleAnswer: `With $k = \\frac{4}{3}$, $f$ is continuous at $x = 2$, and for $x > 2$ it is a quotient of continuous functions with a nonzero denominator. So $f$ is continuous on $[2, 9]$.

$$f(2) = \\frac{4}{3} \\approx 1.333, \\qquad f(9) = \\frac{8(4 - 3)}{7} = \\frac{8}{7} \\approx 1.143$$

Since $\\frac{8}{7} < \\frac{5}{4} < \\frac{4}{3}$, the Intermediate Value Theorem guarantees a value $c$ with $2 < c < 9$ such that $f(c) = \\frac{5}{4}$. **Yes.**`,
      },
    ],
  },
  {
    id: 'calcbc-ext-10',
    type: 'long',
    unit: 1,
    title: 'Squeeze Theorem & Continuity',
    prompt: `The function $g$ is defined for all real numbers and satisfies $3 - x^2 \\le g(x) \\le 3 + x^2$ for all $x$. The function $h$ is defined by

$$h(x) = \\begin{cases} \\dfrac{\\sin(6x)}{2x} & \\text{for } x < 0 \\\\[2ex] g(x) & \\text{for } x \\ge 0 \\end{cases}$$`,
    totalPoints: 9,
    timeRecommendation: '~15 minutes',
    calculatorAllowed: false,
    parts: [
      {
        label: '(a)',
        prompt: `Find $\\displaystyle\\lim_{x \\to 0} g(x)$. Justify your answer.`,
        maxPoints: 2,
        rubric: [
          { points: 1, description: `Limits of the bounds: $\\lim_{x \\to 0}(3 - x^2) = 3$ and $\\lim_{x \\to 0}(3 + x^2) = 3$`, keywords: ['3 - x^2', '3 + x^2', '3 - x²', '3 + x²', 'both 3', 'both equal 3', 'both approach 3'] },
          { points: 1, description: `Concludes $\\lim_{x \\to 0} g(x) = 3$ by the Squeeze Theorem`, keywords: ['squeeze', 'sandwich'] },
        ],
        sampleAnswer: `$$\\lim_{x \\to 0}(3 - x^2) = 3 \\quad\\text{and}\\quad \\lim_{x \\to 0}(3 + x^2) = 3$$

Because $3 - x^2 \\le g(x) \\le 3 + x^2$ for all $x$ and both bounds approach $3$, the Squeeze Theorem gives $\\displaystyle\\lim_{x \\to 0} g(x) = 3$.`,
      },
      {
        label: '(b)',
        prompt: `Is $h$ continuous at $x = 0$? Justify your answer.`,
        maxPoints: 3,
        rubric: [
          { points: 1, description: `Left-hand limit: $\\lim_{x \\to 0^-} \\dfrac{\\sin(6x)}{2x} = 3\\lim_{x \\to 0^-}\\dfrac{\\sin(6x)}{6x} = 3$`, keywords: ['sin(6x)/(6x)', 'sin(6x)/6x', '3 * 1', '3(1)', '3 · 1', '6/2'] },
          { points: 1, description: `$h(0) = g(0) = 3$ (the inequality at $x = 0$ gives $3 \\le g(0) \\le 3$) and $\\lim_{x \\to 0^+} h(x) = \\lim_{x \\to 0^+} g(x) = 3$`, keywords: ['g(0) = 3', 'h(0) = 3', 'g(0)=3', 'h(0)=3'] },
          { points: 1, description: `Yes: $\\lim_{x \\to 0^-} h(x) = \\lim_{x \\to 0^+} h(x) = h(0) = 3$, so $h$ is continuous at $x = 0$`, keywords: ['continuous', 'equals h(0)', '= h(0)'] },
        ],
        sampleAnswer: `**Left-hand limit.**
$$\\lim_{x \\to 0^-} \\frac{\\sin(6x)}{2x} = \\lim_{x \\to 0^-} 3\\cdot\\frac{\\sin(6x)}{6x} = 3(1) = 3$$

**Right-hand limit.** For $x \\ge 0$, $h(x) = g(x)$, so by part (a) $\\displaystyle\\lim_{x \\to 0^+} h(x) = 3$.

**Value.** At $x = 0$ the inequality reads $3 \\le g(0) \\le 3$, so $h(0) = g(0) = 3$.

Since $\\displaystyle\\lim_{x \\to 0^-} h(x) = \\lim_{x \\to 0^+} h(x) = 3 = h(0)$, **yes**, $h$ is continuous at $x = 0$.`,
      },
      {
        label: '(c)',
        prompt: `Find $\\displaystyle\\lim_{x \\to -\\infty} h(x)$. Justify your answer.`,
        maxPoints: 2,
        rubric: [
          { points: 1, description: `Bounds for $x < 0$: since $-1 \\le \\sin(6x) \\le 1$, $\\dfrac{1}{2x} \\le \\dfrac{\\sin(6x)}{2x} \\le -\\dfrac{1}{2x}$ (equivalently $\\left|h(x)\\right| \\le \\dfrac{1}{2|x|}$)`, keywords: ['-1 <= sin', '-1 ≤ sin', '1/(2|x|)', '1/(2x)', 'bounded', 'between -1 and 1'] },
          { points: 1, description: `Answer: $\\lim_{x \\to -\\infty} h(x) = 0$, because both bounds approach $0$ (Squeeze Theorem)`, keywords: ['= 0', 'is 0', 'equals 0', 'approaches 0'] },
        ],
        sampleAnswer: `For $x < 0$, $h(x) = \\frac{\\sin(6x)}{2x}$. Since $-1 \\le \\sin(6x) \\le 1$ and $2x < 0$,
$$\\frac{1}{2x} \\le \\frac{\\sin(6x)}{2x} \\le -\\frac{1}{2x}$$

Both $\\frac{1}{2x}$ and $-\\frac{1}{2x}$ approach $0$ as $x \\to -\\infty$, so by the Squeeze Theorem
$$\\lim_{x \\to -\\infty} h(x) = 0$$`,
      },
      {
        label: '(d)',
        prompt: `Find $\\displaystyle\\lim_{x \\to 0} \\frac{g(x) - 3}{x}$. Justify your answer.`,
        maxPoints: 2,
        rubric: [
          { points: 1, description: `From $-x^2 \\le g(x) - 3 \\le x^2$, obtains $-|x| \\le \\dfrac{g(x) - 3}{x} \\le |x|$ for $x \\ne 0$ (equivalently $\\left|\\dfrac{g(x) - 3}{x}\\right| \\le |x|$)`, keywords: ['-x^2 <= g(x) - 3', '-x² ≤ g(x) - 3', '|x|', '-x <=', '-x ≤', 'divide by x', 'dividing by x'] },
          { points: 1, description: `Answer: the limit is $0$, by the Squeeze Theorem, because $\\lim_{x \\to 0} |x| = 0$`, keywords: ['= 0', 'is 0', 'equals 0', 'limit is 0'] },
        ],
        sampleAnswer: `Subtracting $3$ from the given inequality: $-x^2 \\le g(x) - 3 \\le x^2$, so $\\left|g(x) - 3\\right| \\le x^2$. For $x \\ne 0$, dividing by $|x|$ gives
$$\\left|\\frac{g(x) - 3}{x}\\right| \\le |x|, \\quad\\text{that is,}\\quad -|x| \\le \\frac{g(x) - 3}{x} \\le |x|$$

Since $\\displaystyle\\lim_{x \\to 0}\\left(-|x|\\right) = \\lim_{x \\to 0} |x| = 0$, the Squeeze Theorem gives
$$\\lim_{x \\to 0} \\frac{g(x) - 3}{x} = 0$$`,
      },
    ],
  },
  {
    id: 'calcbc-ext-11',
    type: 'long',
    unit: 2,
    title: 'Differentiability of a Piecewise Function',
    prompt: `Let $a$ and $b$ be constants, and let $g$ be the function defined by

$$g(x) = \\begin{cases} x^2 + 3x & \\text{for } x \\le 1 \\\\[1ex] a\\sqrt{x} + b & \\text{for } x > 1 \\end{cases}$$`,
    totalPoints: 9,
    timeRecommendation: '~15 minutes',
    calculatorAllowed: false,
    parts: [
      {
        label: '(a)',
        prompt: `Use the limit definition of the derivative to show that $g'(x) = 2x + 3$ for $x < 1$.`,
        maxPoints: 2,
        rubric: [
          { points: 1, description: `Difference quotient: $\\dfrac{(x + h)^2 + 3(x + h) - (x^2 + 3x)}{h}$ inside a limit as $h \\to 0$`, keywords: ['(x + h)^2', '(x+h)^2', '(x + h)²', '(x+h)²', 'lim'] },
          { points: 1, description: `Simplifies to $\\lim_{h \\to 0}(2x + h + 3) = 2x + 3$`, keywords: ['2x + h + 3', '2x+h+3', '2xh + h^2 + 3h', '2xh + h² + 3h'] },
        ],
        sampleAnswer: `For $x < 1$ (and $h$ small enough that $x + h < 1$):
$$g'(x) = \\lim_{h \\to 0} \\frac{(x + h)^2 + 3(x + h) - (x^2 + 3x)}{h} = \\lim_{h \\to 0} \\frac{2xh + h^2 + 3h}{h} = \\lim_{h \\to 0}(2x + h + 3) = 2x + 3$$`,
      },
      {
        label: '(b)',
        prompt: `Find the values of $a$ and $b$ for which $g$ is differentiable at $x = 1$. Show the work that leads to your answer.`,
        maxPoints: 3,
        rubric: [
          { points: 1, description: `Continuity at $x = 1$: $a + b = 4$`, keywords: ['a + b = 4', 'a+b=4', 'a + b = 1 + 3'] },
          { points: 1, description: `Equal one-sided derivatives at $x = 1$: $\\dfrac{a}{2\\sqrt{1}} = 2(1) + 3$, that is, $\\dfrac{a}{2} = 5$`, keywords: ['a/2 = 5', 'a/2=5', 'a/(2sqrt', 'a/(2√'] },
          { points: 1, description: `Answer: $a = 10$ and $b = -6$`, keywords: ['a = 10', 'b = -6', 'a=10', 'b=-6'] },
        ],
        sampleAnswer: `A function that is differentiable at $x = 1$ must be continuous there:
$$\\lim_{x \\to 1^-} g(x) = 1 + 3 = 4 = g(1), \\qquad \\lim_{x \\to 1^+} g(x) = a + b, \\qquad\\text{so } a + b = 4$$

The one-sided derivatives must also agree. From the left the slope is $2(1) + 3 = 5$. For $x > 1$, $g'(x) = \\dfrac{a}{2\\sqrt{x}}$, so from the right the slope is $\\dfrac{a}{2}$:
$$\\frac{a}{2} = 5 \\implies a = 10, \\qquad b = 4 - 10 = -6$$`,
      },
      {
        label: '(c)',
        prompt: `Using the values of $a$ and $b$ from part (b), write an equation for the line tangent to the graph of $g$ at $x = 4$.`,
        maxPoints: 2,
        rubric: [
          { points: 1, description: `$g(4) = 10\\sqrt{4} - 6 = 14$ and $g'(4) = \\dfrac{10}{2\\sqrt{4}} = \\dfrac{5}{2}$`, keywords: ['14', '5/2', '2.5'] },
          { points: 1, description: `Tangent line: $y - 14 = \\dfrac{5}{2}(x - 4)$ (equivalently $y = \\dfrac{5}{2}x + 4$)`, keywords: ['y - 14 = (5/2)(x - 4)', 'y - 14 = 5/2(x - 4)', 'y - 14 = 2.5(x - 4)', 'y = (5/2)x + 4', 'y = 5/2x + 4', 'y = 2.5x + 4', 'y - 14'] },
        ],
        sampleAnswer: `For $x > 1$, $g(x) = 10\\sqrt{x} - 6$ and $g'(x) = \\dfrac{5}{\\sqrt{x}}$.

$$g(4) = 10(2) - 6 = 14, \\qquad g'(4) = \\frac{5}{2}$$

Tangent line: $y - 14 = \\dfrac{5}{2}(x - 4)$, which is the same as $y = \\dfrac{5}{2}x + 4$.`,
      },
      {
        label: '(d)',
        prompt: `Using the values of $a$ and $b$ from part (b), let $h(x) = \\dfrac{g(x)}{x}$. Find $h'(4)$.`,
        maxPoints: 2,
        rubric: [
          { points: 1, description: `Quotient rule: $h'(x) = \\dfrac{x\\,g'(x) - g(x)}{x^2}$ (or differentiates $h(x) = 10x^{-1/2} - 6x^{-1}$ term by term)`, keywords: ["xg'(x) - g(x)", "x g'(x) - g(x)", "g'(x)x - g(x)", 'quotient rule', '10x^{-1/2}', '10x^(-1/2)', '-5x^(-3/2)', '-5x^{-3/2}'] },
          { points: 1, description: `Answer: $h'(4) = \\dfrac{4\\left(\\frac{5}{2}\\right) - 14}{16} = -\\dfrac{1}{4}$`, keywords: ['-1/4', '-0.25', '-4/16'] },
        ],
        sampleAnswer: `By the quotient rule,
$$h'(x) = \\frac{x\\,g'(x) - g(x)}{x^2}, \\qquad h'(4) = \\frac{4\\left(\\frac{5}{2}\\right) - 14}{16} = \\frac{10 - 14}{16} = -\\frac{1}{4}$$

Check: for $x > 1$, $h(x) = 10x^{-1/2} - 6x^{-1}$, so $h'(x) = -5x^{-3/2} + 6x^{-2}$ and $h'(4) = -\\frac{5}{8} + \\frac{6}{16} = -\\frac{1}{4}$.`,
      },
    ],
  },
  {
    id: 'calcbc-ext-12',
    type: 'long',
    unit: 2,
    title: 'Table of Values: Product Rule, Quotient Rule & a Limit',
    prompt: `The functions $f$ and $g$ are differentiable for all real numbers. Selected values of $f$, $g$ and their derivatives are given in the table.

$$\\begin{array}{c|c|c|c|c} x & f(x) & f'(x) & g(x) & g'(x) \\\\ \\hline 1 & 2 & 5 & -3 & 4 \\\\ 2 & 6 & 3 & 4 & -5 \\\\ 4 & 8 & 3 & 1 & 2 \\end{array}$$`,
    totalPoints: 9,
    timeRecommendation: '~15 minutes',
    calculatorAllowed: false,
    parts: [
      {
        label: '(a)',
        prompt: `Let $h(x) = f(x)\\,g(x)$. Find $h'(2)$.`,
        maxPoints: 2,
        rubric: [
          { points: 1, description: `Product rule: $h'(2) = f'(2)g(2) + f(2)g'(2)$`, keywords: ["f'(2)g(2) + f(2)g'(2)", "f(2)g'(2) + f'(2)g(2)", 'product rule', '3(4) + 6(-5)', '(3)(4) + (6)(-5)', '12 - 30'] },
          { points: 1, description: `Answer: $3(4) + 6(-5) = -18$`, keywords: ['-18'] },
        ],
        sampleAnswer: `$$h'(2) = f'(2)g(2) + f(2)g'(2) = (3)(4) + (6)(-5) = 12 - 30 = -18$$`,
      },
      {
        label: '(b)',
        prompt: `Let $k(x) = \\dfrac{g(x)}{f(x)}$. Find $k'(1)$.`,
        maxPoints: 2,
        rubric: [
          { points: 1, description: `Quotient rule: $k'(1) = \\dfrac{g'(1)f(1) - g(1)f'(1)}{\\left(f(1)\\right)^2}$`, keywords: ["g'(1)f(1) - g(1)f'(1)", "f(1)g'(1) - g(1)f'(1)", 'quotient rule', '4(2) - (-3)(5)', '(4)(2) - (-3)(5)', '8 + 15'] },
          { points: 1, description: `Answer: $\\dfrac{4(2) - (-3)(5)}{2^2} = \\dfrac{23}{4}$`, keywords: ['23/4', '5.75'] },
        ],
        sampleAnswer: `$$k'(1) = \\frac{g'(1)f(1) - g(1)f'(1)}{\\left(f(1)\\right)^2} = \\frac{(4)(2) - (-3)(5)}{4} = \\frac{8 + 15}{4} = \\frac{23}{4}$$`,
      },
      {
        label: '(c)',
        prompt: `Find $\\displaystyle\\lim_{x \\to 4} \\frac{\\sqrt{x}\\,f(x) - 16}{x - 4}$. Show the work that leads to your answer.`,
        maxPoints: 3,
        rubric: [
          { points: 1, description: `Recognizes the limit as $p'(4)$ for $p(x) = \\sqrt{x}\\,f(x)$, since $p(4) = 2(8) = 16$ (also accept L'Hospital's Rule applied to the form $\\dfrac{0}{0}$)`, keywords: ["p'(4)", "l'hospital", "l'hopital", 'derivative of', 'definition of the derivative', 'definition of derivative', 'derivative at x = 4', 'derivative at 4'] },
          { points: 1, description: `Product rule with the power rule: $p'(x) = \\dfrac{1}{2\\sqrt{x}}f(x) + \\sqrt{x}\\,f'(x)$`, keywords: ['1/(2sqrt(x))', '1/(2√x)', 'f(x)/(2sqrt(x))', 'f(x)/(2√x)', "sqrt(x)f'(x)", "√x f'(x)", '(1/4)(8)', '8/4 + 2(3)'] },
          { points: 1, description: `Answer: $\\dfrac{8}{4} + 2(3) = 8$`, keywords: ['= 8', 'is 8', 'equals 8', '2 + 6'] },
        ],
        sampleAnswer: `Let $p(x) = \\sqrt{x}\\,f(x)$. Then $p(4) = 2 \\cdot 8 = 16$, so the limit is the definition of the derivative of $p$ at $x = 4$:
$$\\lim_{x \\to 4} \\frac{\\sqrt{x}\\,f(x) - 16}{x - 4} = \\lim_{x \\to 4} \\frac{p(x) - p(4)}{x - 4} = p'(4)$$

By the product rule, $p'(x) = \\dfrac{1}{2\\sqrt{x}}f(x) + \\sqrt{x}\\,f'(x)$, so
$$p'(4) = \\frac{1}{4}(8) + 2(3) = 2 + 6 = 8$$`,
      },
      {
        label: '(d)',
        prompt: `Let $w(x) = \\dfrac{e^x g(x)}{x}$. Write an equation for the line tangent to the graph of $w$ at $x = 1$.`,
        maxPoints: 2,
        rubric: [
          { points: 1, description: `Slope: $w'(1) = \\dfrac{\\left(e\\,g(1) + e\\,g'(1)\\right)(1) - e\\,g(1)}{1^2} = e(-3 + 4) + 3e = 4e$`, keywords: ['4e'] },
          { points: 1, description: `Tangent line through $(1, -3e)$: $y + 3e = 4e(x - 1)$ (equivalently $y = 4ex - 7e$)`, keywords: ['y + 3e = 4e(x - 1)', 'y - (-3e) = 4e(x - 1)', 'y = 4ex - 7e', 'y = 4e(x - 1) - 3e', '-3e', '7e'] },
        ],
        sampleAnswer: `The numerator $e^x g(x)$ has derivative $e^x g(x) + e^x g'(x)$ by the product rule. By the quotient rule,
$$w'(x) = \\frac{\\left(e^x g(x) + e^x g'(x)\\right)x - e^x g(x)}{x^2}$$

$$w'(1) = \\left(e(-3) + e(4)\\right)(1) - e(-3) = e + 3e = 4e, \\qquad w(1) = \\frac{e(-3)}{1} = -3e$$

Tangent line: $y + 3e = 4e(x - 1)$.`,
      },
    ],
  },
  {
    id: 'calcbc-ext-13',
    type: 'long',
    unit: 3,
    title: 'Implicit Differentiation on a Curve',
    prompt: `Consider the curve defined by the equation $xy^2 - x^3y = 6$. The points $(1, -2)$ and $(1, 3)$ are on the curve.`,
    totalPoints: 9,
    timeRecommendation: '~15 minutes',
    calculatorAllowed: false,
    parts: [
      {
        label: '(a)',
        prompt: `Show that $\\dfrac{dy}{dx} = \\dfrac{3x^2y - y^2}{2xy - x^3}$.`,
        maxPoints: 2,
        rubric: [
          { points: 1, description: `Implicit differentiation with the product rule on both terms: $y^2 + 2xy\\dfrac{dy}{dx} - 3x^2y - x^3\\dfrac{dy}{dx} = 0$`, keywords: ['y^2 + 2xy', 'y² + 2xy', '2xy dy/dx', "2xyy'", "2xy y'", '- 3x^2y - x^3', "x^3 dy/dx", "x^3y'"] },
          { points: 1, description: `Solves for $\\dfrac{dy}{dx}$: $\\dfrac{dy}{dx}\\left(2xy - x^3\\right) = 3x^2y - y^2$`, keywords: ['(2xy - x^3)', '(2xy - x³)', '3x^2y - y^2', '3x²y - y²'] },
        ],
        sampleAnswer: `Differentiate both sides with respect to $x$, using the product rule on each term:
$$y^2 + 2xy\\frac{dy}{dx} - 3x^2y - x^3\\frac{dy}{dx} = 0$$

$$\\frac{dy}{dx}\\left(2xy - x^3\\right) = 3x^2y - y^2 \\implies \\frac{dy}{dx} = \\frac{3x^2y - y^2}{2xy - x^3}$$`,
      },
      {
        label: '(b)',
        prompt: `Write an equation for the line tangent to the curve at the point $(1, -2)$.`,
        maxPoints: 2,
        rubric: [
          { points: 1, description: `Slope at $(1, -2)$: $\\dfrac{3(1)(-2) - (-2)^2}{2(1)(-2) - 1} = \\dfrac{-10}{-5} = 2$`, keywords: ['-10/-5', '(-10)/(-5)', 'slope = 2', 'slope is 2', 'dy/dx = 2', 'm = 2'] },
          { points: 1, description: `Tangent line: $y + 2 = 2(x - 1)$ (equivalently $y = 2x - 4$)`, keywords: ['y + 2 = 2(x - 1)', 'y - (-2) = 2(x - 1)', 'y = 2x - 4', 'y+2=2(x-1)', 'y=2x-4'] },
        ],
        sampleAnswer: `$$\\frac{dy}{dx}\\bigg|_{(1, -2)} = \\frac{3(1)^2(-2) - (-2)^2}{2(1)(-2) - (1)^3} = \\frac{-6 - 4}{-4 - 1} = \\frac{-10}{-5} = 2$$

Tangent line: $y + 2 = 2(x - 1)$, which is the same as $y = 2x - 4$.`,
      },
      {
        label: '(c)',
        prompt: `Find the coordinates of each point on the curve at which the line tangent to the curve is horizontal. Show the work that leads to your answer.`,
        maxPoints: 2,
        rubric: [
          { points: 1, description: `Sets the numerator equal to $0$: $y(3x^2 - y) = 0$, and rejects $y = 0$ (no point of the curve has $y = 0$, since that would give $0 = 6$), leaving $y = 3x^2$`, keywords: ['y = 3x^2', 'y = 3x²', 'y=3x^2', '3x^2 - y = 0', '3x^2y - y^2 = 0', 'y(3x^2 - y)'] },
          { points: 1, description: `Substitutes into the curve: $9x^5 - 3x^5 = 6$, so $x = 1$ and the only such point is $(1, 3)$ (where $2xy - x^3 = 5 \\ne 0$)`, keywords: ['(1, 3)', '(1,3)', '6x^5 = 6', 'x^5 = 1', 'x = 1 and y = 3'] },
        ],
        sampleAnswer: `The tangent line is horizontal where $3x^2y - y^2 = y(3x^2 - y) = 0$ and $2xy - x^3 \\ne 0$.

No point on the curve has $y = 0$, because that would give $0 = 6$. So $y = 3x^2$. Substituting into the equation of the curve:
$$x(3x^2)^2 - x^3(3x^2) = 9x^5 - 3x^5 = 6x^5 = 6 \\implies x = 1,\\ y = 3$$

At $(1, 3)$ the denominator is $2(1)(3) - 1 = 5 \\ne 0$. The tangent line is horizontal only at the point $(1, 3)$.`,
      },
      {
        label: '(d)',
        prompt: `Find the value of $\\dfrac{d^2y}{dx^2}$ at the point $(1, 3)$. Show the work that leads to your answer.`,
        maxPoints: 3,
        rubric: [
          { points: 1, description: `Differentiates a second time, with the product and chain rules (either the quotient for $\\dfrac{dy}{dx}$ or the relation $y^2 + 2xy\\dfrac{dy}{dx} - 3x^2y - x^3\\dfrac{dy}{dx} = 0$)`, keywords: ['6xy', "d^2y/dx^2", "y''", 'quotient rule', 'differentiate again', 'second derivative'] },
          { points: 1, description: `Uses $\\dfrac{dy}{dx} = 0$ at $(1, 3)$ in the second-derivative expression`, keywords: ['dy/dx = 0', "y' = 0", 'dy/dx=0', "y'=0"] },
          { points: 1, description: `Answer: $\\dfrac{d^2y}{dx^2} = \\dfrac{6(1)(3)}{5} = \\dfrac{18}{5}$`, keywords: ['18/5', '3.6'] },
        ],
        sampleAnswer: `From part (c), $\\dfrac{dy}{dx} = 0$ at $(1, 3)$. Differentiate the quotient from part (a):
$$\\frac{d^2y}{dx^2} = \\frac{\\left(6xy + 3x^2\\frac{dy}{dx} - 2y\\frac{dy}{dx}\\right)\\left(2xy - x^3\\right) - \\left(3x^2y - y^2\\right)\\left(2y + 2x\\frac{dy}{dx} - 3x^2\\right)}{\\left(2xy - x^3\\right)^2}$$

At $(1, 3)$, $\\dfrac{dy}{dx} = 0$ and $3x^2y - y^2 = 0$, so the second product is $0$:
$$\\frac{d^2y}{dx^2}\\bigg|_{(1, 3)} = \\frac{\\left(6(1)(3)\\right)(5) - 0}{5^2} = \\frac{90}{25} = \\frac{18}{5}$$

Check: differentiating $y^2 + 2xy\\,y' - 3x^2y - x^3y' = 0$ once more and setting $y' = 0$ at $(1, 3)$ gives $2xy\\,y'' - 6xy - x^3y'' = 0$, that is, $6y'' - 18 - y'' = 0$, so $y'' = \\frac{18}{5}$.`,
      },
    ],
  },
  {
    id: 'calcbc-ext-14',
    type: 'long',
    unit: 3,
    title: 'Table of Values: Chain Rule & Inverse Functions',
    prompt: `The function $f$ is differentiable and strictly increasing for all real numbers. Selected values of $f$ and its derivative $f'$ are given in the table. The function $g$ is the inverse of $f$, so $g(f(x)) = x$ for all $x$.

$$\\begin{array}{c|c|c|c|c} x & 1 & 2 & 3 & 6 \\\\ \\hline f(x) & 2 & 3 & 6 & 10 \\\\ \\hline f'(x) & 4 & \\frac{1}{2} & 5 & 2 \\end{array}$$`,
    totalPoints: 9,
    timeRecommendation: '~15 minutes',
    calculatorAllowed: false,
    parts: [
      {
        label: '(a)',
        prompt: `Write an equation for the line tangent to the graph of $g$ at $x = 3$.`,
        maxPoints: 2,
        rubric: [
          { points: 1, description: `$g(3) = 2$ and $g'(3) = \\dfrac{1}{f'(g(3))} = \\dfrac{1}{f'(2)} = 2$`, keywords: ["1/f'(2)", "1/f'(g(3))", "g'(3) = 2", '1/(1/2)'] },
          { points: 1, description: `Tangent line: $y - 2 = 2(x - 3)$ (equivalently $y = 2x - 4$)`, keywords: ['y - 2 = 2(x - 3)', 'y-2=2(x-3)', 'y = 2x - 4', 'y=2x-4'] },
        ],
        sampleAnswer: `Since $f(2) = 3$, $g(3) = 2$.

$$g'(3) = \\frac{1}{f'(g(3))} = \\frac{1}{f'(2)} = \\frac{1}{1/2} = 2$$

Tangent line: $y - 2 = 2(x - 3)$.`,
      },
      {
        label: '(b)',
        prompt: `Let $h(x) = f(f(x))$. Find $h'(1)$.`,
        maxPoints: 2,
        rubric: [
          { points: 1, description: `Chain rule: $h'(1) = f'(f(1))\\cdot f'(1) = f'(2)\\cdot f'(1)$`, keywords: ["f'(f(1))", "f'(2)f'(1)", "f'(2) * f'(1)", "f'(2)·f'(1)", "f'(f(x))f'(x)", "f'(f(x)) f'(x)", '(1/2)(4)', 'chain rule'] },
          { points: 1, description: `Answer: $\\dfrac{1}{2}(4) = 2$`, keywords: ["h'(1) = 2", '= 2', 'is 2', 'equals 2'] },
        ],
        sampleAnswer: `$$h'(x) = f'(f(x))\\cdot f'(x), \\qquad h'(1) = f'(f(1))\\cdot f'(1) = f'(2)\\cdot f'(1) = \\frac{1}{2}(4) = 2$$`,
      },
      {
        label: '(c)',
        prompt: `Let $k(x) = \\arctan(f(x))$. Find $k'(1)$.`,
        maxPoints: 2,
        rubric: [
          { points: 1, description: `Derivative: $k'(x) = \\dfrac{f'(x)}{1 + \\left(f(x)\\right)^2}$`, keywords: ["f'(x)/(1 + (f(x))^2)", "f'(x)/(1 + f(x)^2)", "f'(1)/(1 + f(1)^2)", '1/(1 + (f(x))^2)', '1/(1 + f(x)^2)', '4/(1 + 4)', '4/(1 + 2^2)'] },
          { points: 1, description: `Answer: $k'(1) = \\dfrac{4}{1 + 2^2} = \\dfrac{4}{5}$`, keywords: ['4/5', '0.8'] },
        ],
        sampleAnswer: `$$k'(x) = \\frac{1}{1 + \\left(f(x)\\right)^2}\\cdot f'(x), \\qquad k'(1) = \\frac{f'(1)}{1 + \\left(f(1)\\right)^2} = \\frac{4}{1 + 4} = \\frac{4}{5}$$`,
      },
      {
        label: '(d)',
        prompt: `Let $m(x) = x^2 g(2x)$. Find $m'(3)$. Show the work that leads to your answer.`,
        maxPoints: 3,
        rubric: [
          { points: 1, description: `Product rule with the chain rule: $m'(x) = 2x\\,g(2x) + 2x^2 g'(2x)$`, keywords: ["2xg(2x) + 2x^2g'(2x)", "2x g(2x) + 2x^2 g'(2x)", "2x^2g'(2x)", "2x^2 g'(2x)", "x^2 * 2g'(2x)", "2x²g'(2x)", "18g'(6)", "6g(6)"] },
          { points: 1, description: `Inverse values: $g(6) = 3$ and $g'(6) = \\dfrac{1}{f'(3)} = \\dfrac{1}{5}$`, keywords: ["g'(6) = 1/5", "1/f'(3)", 'g(6) = 3', "g'(6)=1/5"] },
          { points: 1, description: `Answer: $m'(3) = 6(3) + 18\\left(\\dfrac{1}{5}\\right) = \\dfrac{108}{5}$`, keywords: ['108/5', '21.6'] },
        ],
        sampleAnswer: `$$m'(x) = 2x\\,g(2x) + x^2\\cdot g'(2x)\\cdot 2 = 2x\\,g(2x) + 2x^2 g'(2x)$$

Since $f(3) = 6$, $g(6) = 3$ and $g'(6) = \\dfrac{1}{f'(3)} = \\dfrac{1}{5}$.

$$m'(3) = 2(3)g(6) + 2(9)g'(6) = 6(3) + 18\\left(\\frac{1}{5}\\right) = 18 + \\frac{18}{5} = \\frac{108}{5}$$`,
      },
    ],
  },
  {
    id: 'calcbc-ext-15',
    type: 'long',
    unit: 4,
    title: 'Related Rates: Tracking a Drone',
    prompt: `A drone flies in a straight line at a constant height of 60 meters above level ground, moving directly away from a camera that sits on the ground at point $C$. Let $x$ be the horizontal distance, in meters, from $C$ to the point on the ground directly below the drone, let $z$ be the straight-line distance, in meters, from the camera to the drone, and let $\\theta$ be the angle of elevation, in radians, from the camera to the drone. The drone moves so that $\\dfrac{dx}{dt} = 9$ meters per second at all times, where $t$ is time in seconds.`,
    totalPoints: 9,
    timeRecommendation: '~15 minutes',
    calculatorAllowed: false,
    parts: [
      {
        label: '(a)',
        prompt: `Find the rate of change of $z$ with respect to time, in meters per second, at the instant when $x = 80$.`,
        maxPoints: 2,
        rubric: [
          { points: 1, description: `Differentiates $z^2 = x^2 + 60^2$ with respect to $t$: $2z\\dfrac{dz}{dt} = 2x\\dfrac{dx}{dt}$`, keywords: ['2z dz/dt = 2x dx/dt', 'z dz/dt = x dx/dt', '2z(dz/dt) = 2x(dx/dt)', 'z^2 = x^2 + 3600', 'z^2 = x^2 + 60^2', 'z² = x² + 3600'] },
          { points: 1, description: `Answer: with $z = 100$, $\\dfrac{dz}{dt} = \\dfrac{80(9)}{100} = 7.2$ meters per second`, keywords: ['7.2', '36/5', '720/100'] },
        ],
        sampleAnswer: `$z^2 = x^2 + 60^2$. Differentiating with respect to $t$:
$$2z\\frac{dz}{dt} = 2x\\frac{dx}{dt} \\implies \\frac{dz}{dt} = \\frac{x}{z}\\cdot\\frac{dx}{dt}$$

When $x = 80$, $z = \\sqrt{80^2 + 60^2} = 100$, so
$$\\frac{dz}{dt} = \\frac{80}{100}(9) = 7.2 \\text{ meters per second}$$`,
      },
      {
        label: '(b)',
        prompt: `Find the rate of change of $\\theta$ with respect to time, in radians per second, at the instant when $x = 80$.`,
        maxPoints: 3,
        rubric: [
          { points: 1, description: `Relates $\\theta$ and $x$: $\\tan\\theta = \\dfrac{60}{x}$ (or an equivalent equation such as $\\theta = \\arctan\\dfrac{60}{x}$)`, keywords: ['tan(theta) = 60/x', 'tanθ = 60/x', 'tan θ = 60/x', 'arctan(60/x)', 'cot', 'sin(theta) = 60/z', 'sinθ = 60/z'] },
          { points: 1, description: `Differentiates with respect to $t$: $\\sec^2\\theta\\,\\dfrac{d\\theta}{dt} = -\\dfrac{60}{x^2}\\dfrac{dx}{dt}$`, keywords: ['sec^2', 'sec²', '-60/x^2', '-60/x²', '-60/(x^2 + 3600)', '-60/(x² + 3600)'] },
          { points: 1, description: `Answer: $\\dfrac{d\\theta}{dt} = -\\dfrac{60(9)}{80^2 + 60^2} = -0.054$ radian per second`, keywords: ['-0.054', '-27/500', '-540/10000'] },
        ],
        sampleAnswer: `$\\tan\\theta = \\dfrac{60}{x}$. Differentiating with respect to $t$:
$$\\sec^2\\theta\\,\\frac{d\\theta}{dt} = -\\frac{60}{x^2}\\cdot\\frac{dx}{dt}$$

When $x = 80$, $z = 100$ and $\\sec^2\\theta = \\dfrac{z^2}{x^2} = \\dfrac{10000}{6400}$, so
$$\\frac{d\\theta}{dt} = -\\frac{60(9)}{6400}\\cdot\\frac{6400}{10000} = -\\frac{540}{10000} = -0.054 \\text{ radian per second}$$

The angle of elevation is decreasing at $0.054$ radian per second.`,
      },
      {
        label: '(c)',
        prompt: `Consider $z$ as a function of $x$. Use the line tangent to the graph of $z$ at $x = 80$ to approximate the value of $z$ when $x = 83$.`,
        maxPoints: 2,
        rubric: [
          { points: 1, description: `Slope: $\\dfrac{dz}{dx} = \\dfrac{x}{\\sqrt{x^2 + 3600}} = \\dfrac{x}{z}$, which is $\\dfrac{80}{100} = 0.8$ at $x = 80$`, keywords: ['0.8', '4/5', '80/100', 'x/z', 'x/sqrt(x^2 + 3600)', 'x/√(x² + 3600)'] },
          { points: 1, description: `Approximation: $z \\approx 100 + 0.8(83 - 80) = 102.4$ meters`, keywords: ['102.4'] },
        ],
        sampleAnswer: `$z = \\sqrt{x^2 + 3600}$, so $\\dfrac{dz}{dx} = \\dfrac{x}{\\sqrt{x^2 + 3600}}$, which equals $\\dfrac{80}{100} = 0.8$ at $x = 80$.

Tangent line: $z \\approx 100 + 0.8(x - 80)$. At $x = 83$:
$$z \\approx 100 + 0.8(3) = 102.4 \\text{ meters}$$`,
      },
      {
        label: '(d)',
        prompt: `Find $\\dfrac{d^2z}{dt^2}$ at the instant when $x = 80$. Show the work that leads to your answer.`,
        maxPoints: 2,
        rubric: [
          { points: 1, description: `Differentiates $z\\dfrac{dz}{dt} = x\\dfrac{dx}{dt}$ with respect to $t$, using $\\dfrac{d^2x}{dt^2} = 0$: $\\left(\\dfrac{dz}{dt}\\right)^2 + z\\dfrac{d^2z}{dt^2} = \\left(\\dfrac{dx}{dt}\\right)^2$ (or an equivalent second derivative)`, keywords: ['(dz/dt)^2 + z', '(dz/dt)² + z', '(dx/dt)^2', '(dx/dt)²', '81 - 51.84', '3600/z^3', '3600/z³', '7.2^2', '51.84'] },
          { points: 1, description: `Answer: $\\dfrac{d^2z}{dt^2} = \\dfrac{81 - 7.2^2}{100} = 0.2916$ meter per second per second`, keywords: ['0.2916', '0.292', '729/2500', '29.16/100'] },
        ],
        sampleAnswer: `From part (a), $z\\dfrac{dz}{dt} = x\\dfrac{dx}{dt}$. Differentiate with respect to $t$. Because $\\dfrac{dx}{dt} = 9$ is constant, $\\dfrac{d^2x}{dt^2} = 0$:
$$\\left(\\frac{dz}{dt}\\right)^2 + z\\frac{d^2z}{dt^2} = \\left(\\frac{dx}{dt}\\right)^2 + x\\frac{d^2x}{dt^2} = 81$$

When $x = 80$: $z = 100$ and $\\dfrac{dz}{dt} = 7.2$, so
$$\\frac{d^2z}{dt^2} = \\frac{81 - (7.2)^2}{100} = \\frac{81 - 51.84}{100} = 0.2916 \\text{ meter per second per second}$$`,
      },
    ],
  },
  {
    id: 'calcbc-ext-16',
    type: 'long',
    unit: 4,
    title: 'Particle Motion from a Position Function',
    prompt: `A particle moves along the $x$-axis so that its position at time $t$, for $0 \\le t \\le 6$, is given by $x(t) = 4te^{-0.5t} - t$, where $x(t)$ is measured in meters and $t$ is measured in seconds.`,
    totalPoints: 9,
    timeRecommendation: '~15 minutes',
    calculatorAllowed: true,
    parts: [
      {
        label: '(a)',
        prompt: `Find the velocity and the acceleration of the particle at time $t = 3$. Is the speed of the particle increasing or decreasing at time $t = 3$? Give a reason for your answer.`,
        maxPoints: 2,
        rubric: [
          { points: 1, description: `$v(3) = x'(3) \\approx -1.446$ and $a(3) = x''(3) \\approx -0.223$`, keywords: ['-1.446', '-1.45', '-0.223', '-2e^{-1.5} - 1', '-e^{-1.5}', '-e^(-1.5)'] },
          { points: 1, description: `Increasing, because $v(3)$ and $a(3)$ have the same sign (both negative)`, keywords: ['increasing', 'speeding up'] },
        ],
        sampleAnswer: `$$v(t) = x'(t) = 4e^{-0.5t}(1 - 0.5t) - 1, \\qquad a(t) = v'(t) = (t - 4)e^{-0.5t}$$

$$v(3) = -2e^{-1.5} - 1 \\approx -1.446 \\text{ meters per second}, \\qquad a(3) = -e^{-1.5} \\approx -0.223 \\text{ meter per second per second}$$

Since $v(3) < 0$ and $a(3) < 0$ have the same sign, the speed of the particle is **increasing** at $t = 3$.`,
      },
      {
        label: '(b)',
        prompt: `Find the time $t$, for $0 < t < 6$, at which the particle is at rest. Find the total distance traveled by the particle over the time interval $0 \\le t \\le 6$.`,
        maxPoints: 3,
        rubric: [
          { points: 1, description: `Solves $v(t) = 0$: $t \\approx 1.123$`, keywords: ['1.123', '1.12'] },
          { points: 1, description: `Positions: $x(0) = 0$, $x(1.123) \\approx 1.439$ and $x(6) = 24e^{-3} - 6 \\approx -4.805$ (or sets up $\\int_0^6 \\left|v(t)\\right|\\,dt$, which uses a later unit but is also correct)`, keywords: ['|v(t)|', 'abs(v', 'integral of |v', '1.439', '1.44', '-4.805', '-4.81', '24e^{-3} - 6', '24e^(-3) - 6'] },
          { points: 1, description: `Total distance: $\\left|x(1.123) - x(0)\\right| + \\left|x(6) - x(1.123)\\right| \\approx 1.439 + 6.244 = 7.683$ meters`, keywords: ['7.683', '7.68'] },
        ],
        sampleAnswer: `$v(t) = 4e^{-0.5t}(1 - 0.5t) - 1 = 0$ at $t \\approx 1.123$, the only such time in $0 < t < 6$. The particle moves right for $0 \\le t < 1.123$ and left for $1.123 < t \\le 6$.

$$x(0) = 0, \\qquad x(1.123) \\approx 1.439, \\qquad x(6) = 24e^{-3} - 6 \\approx -4.805$$

$$\\text{Total distance} = \\left|x(1.123) - x(0)\\right| + \\left|x(6) - x(1.123)\\right| \\approx 1.439 + 6.244 = 7.683 \\text{ meters}$$`,
      },
      {
        label: '(c)',
        prompt: `Find all times $t$, for $0 < t < 6$, at which the speed of the particle is 1 meter per second.`,
        maxPoints: 2,
        rubric: [
          { points: 1, description: `$v(t) = 1$ at $t \\approx 0.630$`, keywords: ['0.630', '0.63', '0.629'] },
          { points: 1, description: `$v(t) = -1$ at $t = 2$ (since $4e^{-0.5t}(1 - 0.5t) = 0$ only when $t = 2$)`, keywords: ['t = 2', 't=2', 'v(2) = -1', '2 seconds'] },
        ],
        sampleAnswer: `Speed is $\\left|v(t)\\right|$, so the speed is $1$ when $v(t) = 1$ or $v(t) = -1$.

- $v(t) = 1$: $4e^{-0.5t}(1 - 0.5t) = 2$, which gives $t \\approx 0.630$.
- $v(t) = -1$: $4e^{-0.5t}(1 - 0.5t) = 0$, which gives $t = 2$.

The speed is 1 meter per second at $t \\approx 0.630$ and at $t = 2$.`,
      },
      {
        label: '(d)',
        prompt: `Find $\\displaystyle\\lim_{t \\to 0^+} \\frac{x(t)}{\\ln(1 + 2t)}$. Show the work that leads to your answer.`,
        maxPoints: 2,
        rubric: [
          { points: 1, description: `Shows the form $\\dfrac{0}{0}$ ($\\lim_{t \\to 0^+} x(t) = 0$ and $\\lim_{t \\to 0^+} \\ln(1 + 2t) = 0$) and applies L'Hospital's Rule: $\\lim_{t \\to 0^+} \\dfrac{x'(t)}{2/(1 + 2t)}$`, keywords: ["l'hospital", "l'hopital", "l'hôpital", '0/0', 'lhopital', 'lhospital'] },
          { points: 1, description: `Answer: $\\dfrac{x'(0)}{2} = \\dfrac{3}{2}$`, keywords: ['3/2', '1.5'] },
        ],
        sampleAnswer: `$\\displaystyle\\lim_{t \\to 0^+} x(t) = 0$ and $\\displaystyle\\lim_{t \\to 0^+} \\ln(1 + 2t) = 0$, so the limit has the indeterminate form $\\frac{0}{0}$. By L'Hospital's Rule,
$$\\lim_{t \\to 0^+} \\frac{x(t)}{\\ln(1 + 2t)} = \\lim_{t \\to 0^+} \\frac{4e^{-0.5t}(1 - 0.5t) - 1}{\\dfrac{2}{1 + 2t}} = \\frac{4(1)(1) - 1}{2} = \\frac{3}{2}$$`,
      },
    ],
  },
  {
    id: 'calcbc-ext-17',
    type: 'long',
    unit: 5,
    title: 'Analysis of a Logarithmic Function',
    prompt: `Let $f$ be the function defined by $f(x) = \\dfrac{\\ln x}{x^2}$ for $x > 0$.`,
    totalPoints: 9,
    timeRecommendation: '~15 minutes',
    calculatorAllowed: false,
    parts: [
      {
        label: '(a)',
        prompt: `Find $f'(x)$. Find the $x$-coordinate of the critical point of $f$, and determine whether $f$ has a relative minimum, a relative maximum, or neither at this point. Justify your answer.`,
        maxPoints: 3,
        rubric: [
          { points: 1, description: `$f'(x) = \\dfrac{x - 2x\\ln x}{x^4} = \\dfrac{1 - 2\\ln x}{x^3}$`, keywords: ['(1 - 2ln x)/x^3', '(1 - 2lnx)/x^3', '(1 - 2ln(x))/x^3', '(x - 2xlnx)/x^4', '(x - 2x ln x)/x^4', '1 - 2ln'] },
          { points: 1, description: `Critical point: $1 - 2\\ln x = 0$, so $x = e^{1/2} = \\sqrt{e}$`, keywords: ['e^{1/2}', 'e^(1/2)', 'sqrt(e)', '√e', 'e^0.5', 'ln x = 1/2'] },
          { points: 1, description: `Relative maximum, because $f'$ changes from positive to negative at $x = \\sqrt{e}$`, keywords: ['positive to negative', 'changes sign from positive', 'relative maximum', 'relative max', 'local maximum'] },
        ],
        sampleAnswer: `By the quotient rule,
$$f'(x) = \\frac{\\frac{1}{x}\\cdot x^2 - (\\ln x)(2x)}{x^4} = \\frac{x - 2x\\ln x}{x^4} = \\frac{1 - 2\\ln x}{x^3}$$

$f'(x) = 0$ when $\\ln x = \\frac{1}{2}$, that is, $x = e^{1/2} = \\sqrt{e}$ ($f'$ exists for all $x > 0$, so this is the only critical point).

For $0 < x < \\sqrt{e}$, $1 - 2\\ln x > 0$, so $f'(x) > 0$; for $x > \\sqrt{e}$, $f'(x) < 0$. Because $f'$ changes from positive to negative at $x = \\sqrt{e}$, $f$ has a **relative maximum** there.`,
      },
      {
        label: '(b)',
        prompt: `Find the absolute minimum value and the absolute maximum value of $f$ on the closed interval $1 \\le x \\le e^2$. Justify your answer.`,
        maxPoints: 2,
        rubric: [
          { points: 1, description: `Evaluates the candidates: $f(1) = 0$, $f(\\sqrt{e}) = \\dfrac{1}{2e}$ and $f(e^2) = \\dfrac{2}{e^4}$`, keywords: ['f(1) = 0', '1/(2e)', '1/2e', '2/e^4', '2e^{-4}', '2e^(-4)'] },
          { points: 1, description: `Answer: absolute minimum value $0$ (at $x = 1$) and absolute maximum value $\\dfrac{1}{2e}$ (at $x = \\sqrt{e}$)`, keywords: ['minimum value is 0', 'minimum is 0', 'min is 0', 'minimum of 0', 'minimum value of 0', 'maximum value is 1/(2e)', 'maximum is 1/(2e)', 'max is 1/(2e)', 'maximum of 1/(2e)'] },
        ],
        sampleAnswer: `$f$ is continuous on $[1, e^2]$, so by the Extreme Value Theorem its absolute extrema occur at the endpoints or at the critical point $x = \\sqrt{e}$.

$$f(1) = \\frac{0}{1} = 0, \\qquad f(\\sqrt{e}) = \\frac{1/2}{e} = \\frac{1}{2e} \\approx 0.184, \\qquad f(e^2) = \\frac{2}{e^4} \\approx 0.037$$

The absolute minimum value is $0$ (at $x = 1$) and the absolute maximum value is $\\dfrac{1}{2e}$ (at $x = \\sqrt{e}$).`,
      },
      {
        label: '(c)',
        prompt: `Find the $x$-coordinate of the point of inflection of the graph of $f$. Justify your answer.`,
        maxPoints: 2,
        rubric: [
          { points: 1, description: `$f''(x) = \\dfrac{6\\ln x - 5}{x^4}$`, keywords: ['(6ln x - 5)/x^4', '(6lnx - 5)/x^4', '(6ln(x) - 5)/x^4', '6ln x - 5', '6lnx - 5', '6ln(x) - 5', '-5 + 6ln'] },
          { points: 1, description: `$x = e^{5/6}$, because $f''$ changes sign there (from negative to positive)`, keywords: ['e^{5/6}', 'e^(5/6)', 'ln x = 5/6'] },
        ],
        sampleAnswer: `$$f''(x) = \\frac{\\left(-\\frac{2}{x}\\right)x^3 - (1 - 2\\ln x)(3x^2)}{x^6} = \\frac{-2 - 3 + 6\\ln x}{x^4} = \\frac{6\\ln x - 5}{x^4}$$

$f''(x) = 0$ when $\\ln x = \\frac{5}{6}$, that is, $x = e^{5/6}$. For $0 < x < e^{5/6}$, $f''(x) < 0$; for $x > e^{5/6}$, $f''(x) > 0$. Because $f''$ changes sign (from negative to positive) at $x = e^{5/6}$, the graph of $f$ has a point of inflection at $x = e^{5/6}$.`,
      },
      {
        label: '(d)',
        prompt: `Explain why there must be a value $c$, for $1 < c < e$, such that $f'(c) = \\dfrac{1}{e^3 - e^2}$.`,
        maxPoints: 2,
        rubric: [
          { points: 1, description: `Average rate of change on $[1, e]$: $\\dfrac{f(e) - f(1)}{e - 1} = \\dfrac{\\frac{1}{e^2} - 0}{e - 1} = \\dfrac{1}{e^3 - e^2}$`, keywords: ['f(e) - f(1)', '(1/e^2 - 0)/(e - 1)', '1/(e^2(e - 1))', '(1/e^2)/(e - 1)', 'f(e) = 1/e^2', 'average rate of change'] },
          { points: 1, description: `Mean Value Theorem, with its conditions: $f$ is continuous on $[1, e]$ and differentiable on $(1, e)$ (also accept the Intermediate Value Theorem applied to the continuous function $f'$ on $[1, e]$, since $f'(e) < \\dfrac{1}{e^3 - e^2} < f'(1)$)`, keywords: ['mean value theorem', 'mvt', 'intermediate value theorem', 'ivt'] },
        ],
        sampleAnswer: `$f$ is differentiable for all $x > 0$, so it is continuous on $[1, e]$ and differentiable on $(1, e)$.

$$\\frac{f(e) - f(1)}{e - 1} = \\frac{\\frac{1}{e^2} - 0}{e - 1} = \\frac{1}{e^2(e - 1)} = \\frac{1}{e^3 - e^2}$$

By the Mean Value Theorem, there is a value $c$ with $1 < c < e$ such that $f'(c) = \\dfrac{1}{e^3 - e^2}$.`,
      },
    ],
  },
]

// ─── Combined export ───────────────────────────────────────────────

export const apCalcBCFRQs: CalcBCFRQ[] = [...longFRQs, ...shortFRQs, ...extFRQs]

export function getCalcBCFRQs(): CalcBCFRQ[] {
  return apCalcBCFRQs
}

export function getLongFRQs(): CalcBCFRQ[] {
  return longFRQs
}

export function getShortFRQs(): CalcBCFRQ[] {
  return shortFRQs
}

export function getCalculatorFRQs(pool: CalcBCFRQ[] = apCalcBCFRQs): CalcBCFRQ[] {
  return pool.filter((q) => q.calculatorAllowed)
}

export function getNoCalculatorFRQs(pool: CalcBCFRQ[] = apCalcBCFRQs): CalcBCFRQ[] {
  return pool.filter((q) => !q.calculatorAllowed)
}

/**
 * Timed simulation that respects the calculator split: Part A is 2 calculator-active
 * FRQs (30 min), Part B is 4 no-calculator FRQs (60 min). 54 points in 90 minutes.
 */
export function generateFullExamFRQs(pool: CalcBCFRQ[] = apCalcBCFRQs): {
  partA: CalcBCFRQ[]
  partB: CalcBCFRQ[]
  totalPoints: number
  totalMinutes: number
} {
  const shuffle = <U,>(arr: U[]): U[] => {
    const copy = [...arr]
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[copy[i], copy[j]] = [copy[j], copy[i]]
    }
    return copy
  }

  const partA = shuffle(getCalculatorFRQs(pool)).slice(0, 2)
  const partB = shuffle(getNoCalculatorFRQs(pool)).slice(0, 4)
  const totalPoints = [...partA, ...partB].reduce((s, q) => s + q.totalPoints, 0)

  return { partA, partB, totalPoints, totalMinutes: 90 }
}
