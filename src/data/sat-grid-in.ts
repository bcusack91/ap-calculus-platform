/**
 * SAT Grid-In (Student-Produced Response) Problem Bank
 *
 * On the Digital SAT, ~25% of Math questions are student-produced response
 * (SPR) — students type a numeric answer instead of choosing from options.
 * This module provides a bank of SPR problems with procedural generation.
 */

import { shuffleArray } from '@/lib/shuffle-options'

export interface GridInProblem {
  id: string
  question: string
  /** The exact correct answer (numeric). For fractions, also accept decimal equivalents. */
  correctAnswer: number
  /** Alternative acceptable answers (e.g., equivalent fractions/decimals) */
  acceptableAnswers: number[]
  /** Tolerance for floating-point comparison (default 0) */
  tolerance: number
  explanation: string
  category: string
  difficulty: 'easy' | 'medium' | 'hard'
  /**
   * The wording this same problem had before the December 2026 notation fix
   * ("0x + -5", "1x + 1y"), present only when it differs. Seen-tracking and
   * the question bank keep keying on it, so a student who met the old wording
   * is not served the problem again as new.
   */
  legacyQuestion?: string
}

export interface GridInOptions {
  /**
   * The templates exactly as practice-test forms v1-v4 were built with them
   * (notation faults, degenerate systems and all). Only the form builder asks
   * for this: stored attempts are graded by replaying the draw.
   */
  frozenForms?: boolean
}

type Generated = Omit<GridInProblem, 'id'>

function rand(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

/** A linear term with its sign, as the first or a later term: 1 is not written, 0 drops out. */
function signed(coef: number, symbol: string, first = false): string {
  if (coef === 0) return ''
  const size = Math.abs(coef)
  const body = symbol ? `${size === 1 ? '' : size}${symbol}` : String(size)
  if (first) return coef < 0 ? `-${body}` : body
  return coef < 0 ? ` - ${body}` : ` + ${body}`
}
/** A number to subtract or add to, in parentheses when negative. */
const paren = (n: number) => (n < 0 ? `(${n})` : String(n))

/**
 * Generate a pool of grid-in problems with randomized values. The random draws
 * are the same with and without `frozenForms`; only the wording, and the few
 * problems that had no single answer, differ.
 */
export function generateGridInProblems(count = 10, opts?: GridInOptions): GridInProblem[] {
  const frozen = opts?.frozenForms === true
  const allGenerators: ((frozen: boolean) => Generated)[] = [
    genLinearSolve,
    genPercentChange,
    genMeanCalculation,
    genQuadraticRoot,
    genSystemsSolve,
    genRatioProblems,
    genExponentSimplify,
    genAreaProblems,
    genSlopeCalculation,
    genProportion,
    genDistanceRate,
    genAbsoluteValue,
    genTriangleAngle,
    genCircleArea,
    genScientificNotation,
    genUnitConversion,
    genProbability,
    genSequenceNthTerm,
    genFactoring,
    genWorkRate,
    genMedianCalculation,
    genCompoundInterest,
    genVolumeBox,
    genPercentOfTotal,
    genMidpointFormula,
    genSimplifyRadical,
    genArithmeticSeries,
    genQuadraticVertex,
    genRemainder,
    genRightTriangleSide,
  ]

  // Shuffle and pick
  const shuffled = shuffleArray(allGenerators)
  return shuffled.slice(0, Math.min(count, shuffled.length)).map((gen, i) => ({
    id: `gridin-${i + 1}`,
    ...gen(frozen),
  }))
}

// ──────────────────────────────────────────────────────────
//  Problem Generators
// ──────────────────────────────────────────────────────────

function genLinearSolve(): Omit<GridInProblem, 'id'> {
  const a = rand(2, 9)
  const x = rand(-10, 10)
  const b = rand(1, 20)
  const c = a * x + b
  return {
    question: `If $${a}x + ${b} = ${c}$, what is the value of $x$?`,
    correctAnswer: x,
    acceptableAnswers: [x],
    tolerance: 0,
    explanation: `Subtract ${b} from both sides: $${a}x = ${c - b}$. Divide by ${a}: $x = ${x}$.`,
    category: 'Algebra',
    difficulty: 'easy',
  }
}

function genPercentChange(frozen: boolean): Generated {
  const original = rand(40, 200) * 5
  const pct = rand(10, 50)
  const increase = Math.round(original * pct / 100)
  const newVal = original + increase
  const question = `A shirt's price increased from $${original} to $${newVal}. What is the percent increase?`
  // The increase is rounded to a whole dollar, so the percent is not always a whole number.
  if (!frozen && increase * 100 !== original * pct) {
    return {
      question: `${question} (Round to the nearest whole percent.)`,
      legacyQuestion: question,
      correctAnswer: pct,
      acceptableAnswers: [pct],
      tolerance: 0.01,
      explanation: `The price rose by ${newVal} - ${original} = ${increase} dollars. Divide by the original price: $\\frac{${increase}}{${original}} \\approx ${(increase / original).toFixed(3)}$, which is ${pct}% to the nearest whole percent.`,
      category: 'Problem Solving',
      difficulty: 'easy',
    }
  }
  return {
    question,
    correctAnswer: pct,
    acceptableAnswers: [pct],
    tolerance: 0.01,
    explanation: `Percent increase $= ((${newVal} - ${original}) / ${original}) \\times 100 = (${increase} / ${original}) \\times 100 = ${pct}$%.`,
    category: 'Problem Solving',
    difficulty: 'easy',
  }
}

function genMeanCalculation(): Omit<GridInProblem, 'id'> {
  const n = 5
  const values = Array.from({ length: n }, () => rand(60, 100))
  const sum = values.reduce((a, b) => a + b, 0)
  const mean = sum / n
  return {
    question: `The test scores of ${n} students are ${values.join(', ')}. What is the mean score?`,
    correctAnswer: mean,
    acceptableAnswers: [mean],
    tolerance: 0.1,
    explanation: `Mean $= (${values.join(' + ')}) / ${n} = ${sum} / ${n} = ${mean}$.`,
    category: 'Statistics',
    difficulty: 'easy',
  }
}

function genQuadraticRoot(frozen: boolean): Generated {
  const r1 = rand(1, 8)
  const r2 = rand(r1 + 1, 12)
  // (x - r1)(x - r2) = x² - (r1+r2)x + r1*r2
  const b = -(r1 + r2)
  const c = r1 * r2
  return {
    question: `If $x^2 ${b >= 0 ? '+ ' + b : '- ' + Math.abs(b)}x + ${c} = 0$ and $x > 0$, what is the larger value of $x$?`,
    correctAnswer: r2,
    // The frozen forms also accept the smaller solution; the question asks for the larger.
    acceptableAnswers: frozen ? [r1, r2] : [r2],
    tolerance: 0,
    explanation: `Factor: $(x - ${r1})(x - ${r2}) = 0$, so $x = ${r1}$ or $x = ${r2}$. The larger value is ${r2}.`,
    category: 'Advanced Math',
    difficulty: 'medium',
  }
}

function genSystemsSolve(frozen: boolean): Generated {
  const x = rand(1, 8)
  const y = rand(1, 8)
  const a1 = rand(1, 4)
  const b1 = rand(1, 4)
  const c1 = a1 * x + b1 * y
  const a2 = rand(1, 4)
  const drawnB2 = rand(1, 4)
  // Proportional left sides describe one line, so x + y has no single value.
  const oneLine = a1 * drawnB2 === a2 * b1
  const b2 = !frozen && oneLine ? drawnB2 + 1 : drawnB2
  const c2 = a2 * x + b2 * y
  const legacyQuestion = `In the system of equations $${a1}x + ${b1}y = ${c1}$ and $${a2}x + ${b2}y = ${c2}$, what is the value of $x + y$?`
  const question = `In the system of equations $${signed(a1, 'x', true)}${signed(b1, 'y')} = ${c1}$ and $${signed(a2, 'x', true)}${signed(b2, 'y')} = ${c2}$, what is the value of $x + y$?`
  return {
    question: frozen ? legacyQuestion : question,
    ...(!frozen && !oneLine && question !== legacyQuestion ? { legacyQuestion } : {}),
    correctAnswer: x + y,
    acceptableAnswers: [x + y],
    tolerance: 0,
    explanation: `Solving the system: $x = ${x}$, $y = ${y}$. Therefore $x + y = ${x + y}$.`,
    category: 'Algebra',
    difficulty: 'medium',
  }
}

function genRatioProblems(frozen: boolean): Generated {
  const a = rand(2, 5)
  const drawnB = rand(2, 5)
  // Equal parts have no "smaller number".
  const b = !frozen && drawnB === a ? a + 1 : drawnB
  const total = (a + b) * rand(3, 8)
  const partA = (a / (a + b)) * total
  return {
    question: `Two numbers are in the ratio $${a}:${b}$ and their sum is ${total}. What is the smaller number?`,
    correctAnswer: Math.min(partA, total - partA),
    acceptableAnswers: [Math.min(partA, total - partA)],
    tolerance: 0,
    explanation: `Sum of ratio parts $= ${a + b}$. Each part $= ${total} / ${a + b} = ${total / (a + b)}$. Smaller number $= ${Math.min(a, b)} \\times ${total / (a + b)} = ${Math.min(partA, total - partA)}$.`,
    category: 'Problem Solving',
    difficulty: 'easy',
  }
}

function genExponentSimplify(): Omit<GridInProblem, 'id'> {
  const base = rand(2, 5)
  const exp1 = rand(2, 4)
  const exp2 = rand(1, 3)
  const result = Math.pow(base, exp1 + exp2)
  return {
    question: `What is $${base}^{${exp1}} \\times ${base}^{${exp2}}$?`,
    correctAnswer: result,
    acceptableAnswers: [result],
    tolerance: 0,
    explanation: `When multiplying powers with the same base, add exponents: $${base}^{${exp1}+${exp2}} = ${base}^{${exp1 + exp2}} = ${result}$.`,
    category: 'Advanced Math',
    difficulty: 'easy',
  }
}

function genAreaProblems(): Omit<GridInProblem, 'id'> {
  const base = rand(5, 15)
  const height = rand(4, 12)
  const area = 0.5 * base * height
  return {
    question: `A triangle has a base of ${base} cm and a height of ${height} cm. What is its area in square centimeters?`,
    correctAnswer: area,
    acceptableAnswers: [area],
    tolerance: 0,
    explanation: `Area $= \\frac{1}{2} \\times \\text{base} \\times \\text{height} = \\frac{1}{2} \\times ${base} \\times ${height} = ${area}\\ \\text{cm}^2$.`,
    category: 'Geometry',
    difficulty: 'easy',
  }
}

function genSlopeCalculation(frozen: boolean): Generated {
  const x1 = rand(-5, 0)
  const y1 = rand(-5, 5)
  const x2 = rand(1, 6)
  const rise = rand(-8, 8)
  const y2 = y1 + rise
  const run = x2 - x1
  const slope = rise / run
  return {
    question: `What is the slope of the line passing through $(${x1}, ${y1})$ and $(${x2}, ${y2})$?`,
    correctAnswer: slope,
    acceptableAnswers: [slope],
    tolerance: 0.001,
    explanation: `Slope $= (y_2 - y_1) / (x_2 - x_1) = ${frozen ? `(${y2} - ${y1}) / (${x2} - ${x1})` : `(${y2} - ${paren(y1)}) / (${x2} - ${paren(x1)})`} = ${rise} / ${run} = ${Number(slope.toFixed(3))}$.`,
    category: 'Algebra',
    difficulty: 'easy',
  }
}

function genProportion(): Omit<GridInProblem, 'id'> {
  const a = rand(3, 10)
  const b = rand(2, 8)
  const c = rand(2, 6) * a
  const answer = (b * c) / a
  return {
    question: `If $${a}/${b} = ${c}/x$, what is the value of $x$?`,
    correctAnswer: answer,
    acceptableAnswers: [answer],
    tolerance: 0.01,
    explanation: `Cross multiply: $${a}x = ${b} \\times ${c} = ${b * c}$. So $x = ${b * c}/${a} = ${answer}$.`,
    category: 'Problem Solving',
    difficulty: 'easy',
  }
}

function genDistanceRate(): Omit<GridInProblem, 'id'> {
  const rate = rand(30, 65) // mph
  const time = rand(2, 5) // hours
  const distance = rate * time
  return {
    question: `A car travels at ${rate} miles per hour for ${time} hours. How many miles does it travel?`,
    correctAnswer: distance,
    acceptableAnswers: [distance],
    tolerance: 0,
    explanation: `Distance $= \\text{rate} \\times \\text{time} = ${rate} \\times ${time} = ${distance}$ miles.`,
    category: 'Problem Solving',
    difficulty: 'easy',
  }
}

function genAbsoluteValue(): Omit<GridInProblem, 'id'> {
  const a = rand(2, 8)
  const b = rand(1, 15)
  const sol1 = b / a
  const sol2 = -b / a
  const sum = sol1 + sol2
  return {
    question: `If $|${a}x| = ${b}$, what is the sum of all possible values of $x$?`,
    correctAnswer: sum,
    acceptableAnswers: [sum, 0],
    tolerance: 0.001,
    explanation: `$|${a}x| = ${b}$ gives $${a}x = ${b}$ or $${a}x = -${b}$. So $x = ${Number(sol1.toFixed(3))}$ or $x = ${Number(sol2.toFixed(3))}$. Sum $= ${sum}$.`,
    category: 'Algebra',
    difficulty: 'medium',
  }
}

function genTriangleAngle(): Omit<GridInProblem, 'id'> {
  const a1 = rand(30, 80)
  const a2 = rand(20, 90 - a1 + 40)
  const a3 = 180 - a1 - a2
  return {
    question: `In a triangle, two angles measure $${a1}^\\circ$ and $${a2}^\\circ$. What is the measure of the third angle in degrees?`,
    correctAnswer: a3,
    acceptableAnswers: [a3],
    tolerance: 0,
    explanation: `The sum of angles in a triangle is $180^\\circ$. Third angle $= 180 - ${a1} - ${a2} = ${a3}^\\circ$.`,
    category: 'Geometry',
    difficulty: 'easy',
  }
}

function genCircleArea(): Omit<GridInProblem, 'id'> {
  const r = rand(3, 10)
  const area = Math.round(Math.PI * r * r * 100) / 100
  return {
    question: `What is the area of a circle with radius ${r}? (Round to the nearest hundredth.)`,
    correctAnswer: area,
    acceptableAnswers: [area],
    tolerance: 0.02,
    explanation: `Area $= \\pi r^2 = \\pi \\times ${r}^2 = \\pi \\times ${r * r} \\approx ${area}$.`,
    category: 'Geometry',
    difficulty: 'medium',
  }
}

function genScientificNotation(): Omit<GridInProblem, 'id'> {
  const coeff = rand(2, 9)
  const exp = rand(3, 6)
  const answer = coeff * Math.pow(10, exp)
  return {
    question: `What is $${coeff} \\times 10^{${exp}}$ written as a standard number?`,
    correctAnswer: answer,
    acceptableAnswers: [answer],
    tolerance: 0,
    explanation: `$${coeff} \\times 10^{${exp}} = ${answer.toLocaleString()}$.`,
    category: 'Problem Solving',
    difficulty: 'easy',
  }
}

function genUnitConversion(): Omit<GridInProblem, 'id'> {
  const feet = rand(3, 20)
  const inches = feet * 12
  return {
    question: `How many inches are in ${feet} feet?`,
    correctAnswer: inches,
    acceptableAnswers: [inches],
    tolerance: 0,
    explanation: `1 foot = 12 inches. ${feet} feet $= ${feet} \\times 12 = ${inches}$ inches.`,
    category: 'Problem Solving',
    difficulty: 'easy',
  }
}

function genProbability(): Omit<GridInProblem, 'id'> {
  const red = rand(3, 8)
  const blue = rand(2, 6)
  const green = rand(1, 4)
  const total = red + blue + green
  const answer = Math.round((red / total) * 1000) / 1000
  return {
    question: `A bag contains ${red} red, ${blue} blue, and ${green} green marbles. If one marble is drawn at random, what is the probability it is red? (Give as a decimal, rounded to the nearest thousandth.)`,
    correctAnswer: answer,
    acceptableAnswers: [answer, red / total],
    tolerance: 0.002,
    explanation: `$P(\\text{red}) = ${red}/${total} \\approx ${answer}$.`,
    category: 'Statistics',
    difficulty: 'medium',
  }
}

function genSequenceNthTerm(): Omit<GridInProblem, 'id'> {
  const a1 = rand(2, 10)
  const d = rand(2, 7)
  const n = rand(8, 15)
  const an = a1 + (n - 1) * d
  return {
    question: `In an arithmetic sequence, the first term is ${a1} and the common difference is ${d}. What is the ${n}th term?`,
    correctAnswer: an,
    acceptableAnswers: [an],
    tolerance: 0,
    explanation: `$a_n = a_1 + (n-1)d = ${a1} + (${n}-1)(${d}) = ${a1} + ${(n - 1) * d} = ${an}$.`,
    category: 'Advanced Math',
    difficulty: 'medium',
  }
}

function genFactoring(): Omit<GridInProblem, 'id'> {
  const a = rand(2, 6)
  const b = rand(1, 9)
  const product = a * b
  const sum = a + b
  return {
    question: `If two positive integers have a product of ${product} and a sum of ${sum}, what is the larger integer?`,
    correctAnswer: Math.max(a, b),
    acceptableAnswers: [Math.max(a, b)],
    tolerance: 0,
    explanation: `The two numbers are ${a} and ${b} since $${a} \\times ${b} = ${product}$ and $${a} + ${b} = ${sum}$. The larger is ${Math.max(a, b)}.`,
    category: 'Problem Solving',
    difficulty: 'easy',
  }
}

function genWorkRate(): Omit<GridInProblem, 'id'> {
  const t1 = rand(3, 8)
  const t2 = rand(3, 8)
  const combined = (t1 * t2) / (t1 + t2)
  const answer = Math.round(combined * 100) / 100
  return {
    question: `Machine A can complete a job in ${t1} hours. Machine B can complete the same job in ${t2} hours. Working together, how many hours will it take? (Round to nearest hundredth.)`,
    correctAnswer: answer,
    acceptableAnswers: [answer, combined],
    tolerance: 0.02,
    explanation: `Combined rate $= 1/${t1} + 1/${t2} = (${t2} + ${t1}) / ${t1 * t2} = ${t1 + t2}/${t1 * t2}$. Time $= ${t1 * t2}/${t1 + t2} \\approx ${answer}$ hours.`,
    category: 'Problem Solving',
    difficulty: 'hard',
  }
}

function genMedianCalculation(): Omit<GridInProblem, 'id'> {
  const values = Array.from({ length: 5 }, () => rand(1, 30)).sort((a, b) => a - b)
  const median = values[2]
  return {
    question: `What is the median of the data set: ${values.join(', ')}?`,
    correctAnswer: median,
    acceptableAnswers: [median],
    tolerance: 0,
    explanation: `Sort the values: ${values.join(', ')}. The middle (3rd) value is ${median}.`,
    category: 'Statistics',
    difficulty: 'easy',
  }
}

function genCompoundInterest(): Omit<GridInProblem, 'id'> {
  const principal = rand(1, 5) * 1000
  const rate = rand(2, 8)
  const years = rand(2, 4)
  const amount = Math.round(principal * Math.pow(1 + rate / 100, years) * 100) / 100
  return {
    question: `$${principal} is invested at ${rate}% annual interest compounded yearly. What is the value after ${years} years? (Round to nearest cent.)`,
    correctAnswer: amount,
    acceptableAnswers: [amount, Math.round(amount)],
    tolerance: 0.01,
    explanation: `A $= ${principal}(1 + ${rate / 100})^{${years}} = ${principal} \\times ${Math.pow(1 + rate / 100, years).toFixed(4)} \\approx$ $${amount}.`,
    category: 'Problem Solving',
    difficulty: 'hard',
  }
}

function genVolumeBox(): Omit<GridInProblem, 'id'> {
  const l = rand(2, 10)
  const w = rand(2, 10)
  const h = rand(2, 10)
  const volume = l * w * h
  return {
    question: `A rectangular box has dimensions $${l} \\times ${w} \\times ${h}$. What is its volume?`,
    correctAnswer: volume,
    acceptableAnswers: [volume],
    tolerance: 0,
    explanation: `Volume $= \\text{length} \\times \\text{width} \\times \\text{height} = ${l} \\times ${w} \\times ${h} = ${volume}$.`,
    category: 'Geometry',
    difficulty: 'easy',
  }
}

function genPercentOfTotal(): Omit<GridInProblem, 'id'> {
  const total = rand(4, 10) * 50
  const percent = rand(1, 9) * 10
  const answer = total * percent / 100
  return {
    question: `What is ${percent}% of ${total}?`,
    correctAnswer: answer,
    acceptableAnswers: [answer],
    tolerance: 0,
    explanation: `${percent}% of ${total} $= (${percent}/100) \\times ${total} = ${answer}$.`,
    category: 'Algebra',
    difficulty: 'easy',
  }
}

function genMidpointFormula(frozen: boolean): Generated {
  const x1 = rand(-8, 8) * 2
  const x2 = rand(-8, 8) * 2
  const midX = (x1 + x2) / 2
  return {
    question: `What is the x-coordinate of the midpoint between (${x1}, 0) and (${x2}, 0)?`,
    correctAnswer: midX,
    acceptableAnswers: [midX],
    tolerance: 0,
    explanation: `Midpoint $x = (${x1} + ${frozen ? x2 : paren(x2)}) / 2 = ${x1 + x2} / 2 = ${midX}$.`,
    category: 'Geometry',
    difficulty: 'medium',
  }
}

function genSimplifyRadical(frozen: boolean): Generated {
  const base = rand(2, 6)
  const inside = rand(1, 4)
  const radicand = base * base * inside
  const outsideRoot = base
  if (!frozen && (inside === 1 || inside === 4)) {
    // A perfect square leaves no radical, so there is no "coefficient outside" it.
    const root = inside === 4 ? base * 2 : base
    return {
      question: `What is the value of $\\sqrt{${radicand}}$?`,
      correctAnswer: root,
      acceptableAnswers: [root],
      tolerance: 0,
      explanation: `Since $${root}^2 = ${radicand}$, $\\sqrt{${radicand}} = ${root}$.`,
      category: 'Algebra',
      difficulty: 'medium',
    }
  }
  return {
    question: `Simplify $\\sqrt{${radicand}}$. What is the coefficient outside the radical? (If $\\sqrt{${radicand}} = a\\sqrt{b}$, what is $a$?)`,
    correctAnswer: outsideRoot,
    acceptableAnswers: [outsideRoot],
    tolerance: 0,
    explanation: `$\\sqrt{${radicand}} = \\sqrt{${base}^2 \\times ${radicand / (base * base)}} = ${base}\\sqrt{${radicand / (base * base)}}$. The coefficient is ${base}.`,
    category: 'Algebra',
    difficulty: 'medium',
  }
}

function genArithmeticSeries(): Omit<GridInProblem, 'id'> {
  const a1 = rand(1, 10)
  const d = rand(2, 5)
  const n = rand(5, 15)
  const an = a1 + (n - 1) * d
  const sum = n * (a1 + an) / 2
  return {
    question: `Find the sum of the first ${n} terms of the arithmetic sequence with first term ${a1} and common difference ${d}.`,
    correctAnswer: sum,
    acceptableAnswers: [sum],
    tolerance: 0,
    explanation: `Last term $a_{${n}} = ${a1} + ${n - 1}(${d}) = ${an}$. Sum $= ${n}(${a1} + ${an})/2 = ${sum}$.`,
    category: 'Algebra',
    difficulty: 'hard',
  }
}

function genQuadraticVertex(frozen: boolean): Generated {
  const h = rand(-5, 5)
  const a = rand(1, 3)
  const b = -2 * a * h
  const c = rand(-10, 10)
  const legacyQuestion = `For the parabola $y = ${a}x^2 ${b >= 0 ? '+' : '-'} ${Math.abs(b)}x + ${c}$, what is the x-coordinate of the vertex?`
  const question = `For the parabola $y = ${signed(a, 'x^2', true)}${signed(b, 'x')}${signed(c, '')}$, what is the x-coordinate of the vertex?`
  return {
    question: frozen ? legacyQuestion : question,
    ...(!frozen && question !== legacyQuestion ? { legacyQuestion } : {}),
    correctAnswer: h,
    acceptableAnswers: [h],
    tolerance: 0,
    explanation: frozen
      ? `x-vertex $= -b/(2a) = -(${b})/(2\\cdot${a}) = ${-b}/${2 * a} = ${h}$.`
      : `The vertex is at $x = -\\frac{b}{2a}$. Here $a = ${a}$ and $b = ${b === 0 ? 0 : b}$, so $x = ${h}$.`,
    category: 'Algebra',
    difficulty: 'medium',
  }
}

function genRemainder(): Omit<GridInProblem, 'id'> {
  const divisor = rand(3, 12)
  const quotient = rand(5, 20)
  const remainder = rand(1, divisor - 1)
  const dividend = divisor * quotient + remainder
  return {
    question: `What is the remainder when ${dividend} is divided by ${divisor}?`,
    correctAnswer: remainder,
    acceptableAnswers: [remainder],
    tolerance: 0,
    explanation: `$${dividend} \\div ${divisor} = ${quotient}$ remainder ${remainder}, since $${divisor} \\times ${quotient} = ${divisor * quotient}$ and $${dividend} - ${divisor * quotient} = ${remainder}$.`,
    category: 'Problem Solving',
    difficulty: 'easy',
  }
}

function genRightTriangleSide(): Omit<GridInProblem, 'id'> {
  // Use Pythagorean triples
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]]
  const [a, b, c] = triples[rand(0, triples.length - 1)]
  const scale = rand(1, 3)
  const sa = a * scale
  const sb = b * scale
  const sc = c * scale
  return {
    question: `A right triangle has legs of length ${sa} and ${sb}. What is the length of the hypotenuse?`,
    correctAnswer: sc,
    acceptableAnswers: [sc],
    tolerance: 0,
    explanation: `By the Pythagorean theorem: $c = \\sqrt{${sa}^2 + ${sb}^2} = \\sqrt{${sa * sa} + ${sb * sb}} = \\sqrt{${sc * sc}} = ${sc}$.`,
    category: 'Geometry',
    difficulty: 'medium',
  }
}

/**
 * Check if a student's answer matches the correct answer within tolerance.
 */
export function checkGridInAnswer(
  problem: GridInProblem,
  studentAnswer: number,
): boolean {
  const tol = problem.tolerance
  if (Math.abs(studentAnswer - problem.correctAnswer) <= tol) return true
  return problem.acceptableAnswers.some(
    ans => Math.abs(studentAnswer - ans) <= tol,
  )
}

/** The gradeable core of a grid-in problem, decoupled from generation. */
export type GridInKey = Pick<GridInProblem, 'correctAnswer' | 'acceptableAnswers' | 'tolerance'>

/**
 * Parse a student-entered grid-in response into a number.
 * Accepts integers, decimals, and simple fractions ("3/4"); tolerates a
 * trailing "%" and surrounding whitespace. Returns null if unparseable
 * (which the grader treats as incorrect).
 */
export function parseGridInInput(raw: string): number | null {
  const s = raw.trim()
  if (!s) return null
  // Simple fraction a/b (either part may be negative).
  const frac = s.match(/^(-?\d+(?:\.\d+)?)\s*\/\s*(-?\d+(?:\.\d+)?)$/)
  if (frac) {
    const num = Number(frac[1])
    const den = Number(frac[2])
    if (!Number.isFinite(num) || !Number.isFinite(den) || den === 0) return null
    return num / den
  }
  const cleaned = s.replace(/%$/, '').trim()
  if (!/^-?\d*\.?\d+$/.test(cleaned)) return null
  const n = Number(cleaned)
  return Number.isFinite(n) ? n : null
}

/**
 * Grade a raw student grid-in response string against a problem's accepted
 * answers and tolerance. Pure and headless-testable; used by the full-test
 * runner so SPR items grade the same way as the standalone grid-in page.
 */
export function gradeGridIn(key: GridInKey, raw: string): boolean {
  const val = parseGridInInput(raw)
  if (val === null) return false
  const tol = (key.tolerance ?? 0) + 1e-9
  const candidates = [key.correctAnswer, ...(key.acceptableAnswers ?? [])]
  return candidates.some(c => Math.abs(val - c) <= tol)
}
