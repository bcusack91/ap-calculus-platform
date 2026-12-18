/**
 * AP Physics C: E&M — Question of the Day
 *
 * Uses proven AP Physics 2/E&M-aligned topic pools from exit quizzes.
 */

import { generateExitQuiz } from '@/data/exit-quizzes'
import { pacedTopics } from '@/lib/daily-question-pacing'

const TOPIC_SLUGS = [
  'physics-c-electric-field-coulomb',
  'physics-c-gauss-law',
  'physics-c-electric-potential',
  'physics-c-capacitors-dielectrics',
  'physics-c-dc-circuits',
  'physics-c-rc-circuits',
  'physics-c-magnetic-forces',
  'physics-c-magnetic-field-sources',
  'physics-c-faraday-induction', // pool slug for production topic physics-c-faraday-lenz
  'physics-c-inductance-rl-circuits',
  'physics-c-maxwell-equations',
]

function dayOfYear(): number {
  const now = new Date()
  const start = new Date(now.getFullYear(), 0, 0)
  const diff = now.getTime() - start.getTime()
  return Math.floor(diff / (1000 * 60 * 60 * 24))
}

export interface PhysicsCEMDailyQuestion {
  topicSlug: string
  question: {
    question: string
    options: string[]
    correctAnswer: number
    explanation: string
  }
  dayNumber: number
}

export async function getDailyQuestions(): Promise<PhysicsCEMDailyQuestion[]> {
  const day = dayOfYear()
  // Only topics a class has probably covered by now (daily-question-pacing.ts).
  const covered = pacedTopics(TOPIC_SLUGS, 'ap')
  const slug = covered[day % covered.length]
  const pool = await generateExitQuiz(slug, 5)
  const q = pool[day % pool.length]

  return [
    {
      topicSlug: slug,
      question: {
        question: q.question,
        options: q.options,
        correctAnswer: q.correctIndex ?? 0,
        explanation: q.explanation,
      },
      dayNumber: day,
    },
  ]
}
