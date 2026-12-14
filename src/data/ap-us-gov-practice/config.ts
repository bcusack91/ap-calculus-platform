import type { FullLengthExamConfig } from '@/components/FullLengthPracticeExam'
import { MCQS } from './mcqs'
import { SAQS, ARGUMENT_ESSAY } from './frqs'

export const config: FullLengthExamConfig = {
  subject: 'AP US Government & Politics',
  description:
    'Full-length practice exam modeled on the official College Board AP US Government & Politics exam. 55 stimulus-based MCQs and 4 free-response questions: Concept Application, Quantitative Analysis, SCOTUS Comparison, and an Argument Essay that draws on the required foundational documents. Self-grading rubric checklist after each FRQ.',
  backLink: { href: '/ap-us-government', label: 'AP US Government & Politics' },
  ctaLinks: [
    { href: '/ap-us-gov-diagnostic', label: 'Diagnostic Test' },
    { href: '/ap-us-gov-unit-tests', label: 'Unit Tests' },
    { href: '/ap-us-gov-daily-question', label: 'Daily Question' },
  ],
  accent: 'blue',
  totalTimeMinutes: 180, // 80 + 100, matches official exam
  sections: [
    {
      id: 'mcq',
      name: 'Section I',
      shortName: 'Multiple Choice',
      description:
        '55 stimulus-based multiple-choice questions across all 5 units, with quotes from foundational documents, scenarios, and quantitative stimuli.',
      timeLimitMinutes: 80,
      weight: 50, // May 2027: Section I is 50% of the AP score
      items: MCQS,
    },
    {
      id: 'frq-short',
      name: 'Section II — Free Response (Concept App, Quant, SCOTUS)',
      shortName: 'Short FRQs',
      description:
        '3 free-response questions: Concept Application (3 points), Quantitative Analysis (4 points), and SCOTUS Comparison (4 points, with part B worth 2). You check off each rubric point yourself after submitting.',
      timeLimitMinutes: 60,
      weight: 37.5, // May 2027: Section II is 50% and the College Board weights its 4 FRQs equally at 12.5% each, so this part (3 of the 4 FRQs) is split by question count: 3 × 12.5
      items: SAQS,
    },
    {
      id: 'argument-essay',
      name: 'Section II — Argument Essay',
      shortName: 'Argument Essay',
      description:
        '1 argument essay prompt. Develop a defensible claim supported by evidence from one of the foundational documents listed in the prompt and a second piece of evidence, with reasoning and a response to an opposing perspective. Self-grading rubric checklist (6 points).',
      timeLimitMinutes: 40,
      weight: 12.5, // May 2027: the Argument Essay is 1 of the 4 equally weighted FRQs: 12.5% (split by question count)
      items: ARGUMENT_ESSAY,
    },
  ],
  aboutInfo: {
    title: 'About the AP US Government & Politics Exam',
    columns: [
      {
        heading: 'Exam Structure',
        items: [
          'Section I: 55 MCQs (80 min, 50%)',
          'Section II: 4 FRQs (100 min, 50%)',
          '   • Concept Application (3 pts)',
          '   • Quantitative Analysis (4 pts)',
          '   • SCOTUS Comparison (4 pts)',
          '   • Argument Essay (6 pts)',
        ],
      },
      {
        heading: 'Required Foundational Documents (May 2027)',
        items: [
          'Federalist Nos. 10, 39, 51, 70, 78',
          'Brutus No. 1',
          'Declaration of Independence',
          'Articles of Confederation',
          'U.S. Constitution',
          'Letter from a Birmingham Jail',
          'Added for 2026–27: Emancipation Proclamation, Gettysburg Address, Adam Smith\'s The Wealth of Nations, and Federalist No. 39',
        ],
      },
    ],
  },
}
