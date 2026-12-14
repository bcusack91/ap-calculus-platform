import type { FullLengthExamConfig } from '@/components/FullLengthPracticeExam'
import { MCQS } from './mcqs'
import { FRQS } from './frqs'

export const config: FullLengthExamConfig = {
  subject: 'AP Calculus AB',
  description:
    'Full-length practice exam, form 2, modeled on the May 2027 AP Calculus AB exam. 42 multiple-choice questions across all 8 units (Part A no calculator, Part B graphing calculator), including graph, table and context sets, plus 6 free-response questions: rate in and out (parking garage) and particle motion with a calculator; an accumulation function from a graph, a separable differential equation, an implicitly defined curve and a piecewise-defined function without one.',
  backLink: { href: '/ap-calculus-ab', label: 'AP Calculus AB' },
  ctaLinks: [
    { href: '/calcab-diagnostic', label: 'Diagnostic Test' },
    { href: '/ap-calcab-unit-tests', label: 'Unit Tests' },
    { href: '/ap-calcab-daily-question', label: 'Daily Question' },
  ],
  accent: 'amber',
  totalTimeMinutes: 190, // 100 + 90
  sections: [
    {
      id: 'mcq',
      name: 'Section I',
      shortName: 'Multiple Choice',
      description:
        '42 multiple-choice questions across all 8 units. Part A (Q1–Q29): NO calculator (62 min). Part B (Q30–Q42): graphing calculator allowed/required (38 min). Equal weight per question.',
      timeLimitMinutes: 100,
      weight: 50, // May 2027: Section I (Parts A and B together) is 50% of the AP score
      items: MCQS,
    },
    {
      id: 'frq',
      name: 'Section II',
      shortName: 'Free Response',
      description:
        '6 free-response questions. Part A (Q1, Q2): graphing calculator REQUIRED (~30 min). Part B (Q3–Q6): NO calculator (~60 min). 9 points each. Self-graded rubric checklist after each part.',
      timeLimitMinutes: 90,
      weight: 50, // May 2027: Section II (Parts A and B together) is 50%
      items: FRQS,
    },
  ],
  aboutInfo: {
    title: 'About the AP Calculus AB Exam',
    columns: [
      {
        heading: 'Exam Structure',
        items: [
          'Section I: 42 MCQs (100 min, 50%)',
          '   • Part A: 29 questions, no calculator (62 min)',
          '   • Part B: 13 questions, graphing calculator (38 min)',
          'Section II: 6 FRQs (90 min, 50%)',
          '   • Part A: 2 questions, calculator (30 min)',
          '   • Part B: 4 questions, no calculator (60 min)',
          'Total: 3 hours 10 minutes',
        ],
      },
      {
        heading: 'Unit Weighting (multiple choice, May 2027)',
        items: [
          'U1 Limits & Continuity (10–15%)',
          'U2 Differentiation: Definition & Properties (10–15%)',
          'U3 Differentiation: Composite/Implicit/Inverse (5–10%)',
          'U4 Contextual Apps of Differentiation (10–15%)',
          'U5 Analytical Apps of Differentiation (15–20%)',
          'U6 Integration & Accumulation (15–20%)',
          'U7 Differential Equations (5–10%)',
          'U8 Applications of Integration (10–15%)',
        ],
      },
    ],
  },
}
