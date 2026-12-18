/**
 * Grade 8 Math - Question of the Day
 *
 * Uses Grade 8 exit quiz topics for broader, rotating daily practice.
 */

import { generateExitQuiz } from '@/data/exit-quizzes'
import { pacedTopics } from '@/lib/daily-question-pacing'

const TOPIC_SLUGS = [
  'rational-irrational-numbers',
  'approximating-irrationals',
  'comparing-real-numbers',
  'integer-exponents',
  'solving-linear-equations',
  'unit-rates',
  'proportional-relationships-grade8',
  'slope-as-rate-of-change',
  'defining-functions',
  'linear-functions-grade8',
  'comparing-functions',
  'pythagorean-theorem-grade8',
  'volume-cylinders-cones-spheres',
  'transformations-grade8',
  'scatter-plots',
  'two-way-tables',
  'line-of-best-fit',
]

function dayOfYear(): number {
  const now = new Date()
  const start = new Date(now.getFullYear(), 0, 0)
  const diff = now.getTime() - start.getTime()
  return Math.floor(diff / (1000 * 60 * 60 * 24))
}

export interface Grade8MathDailyQuestion {
  topicSlug: string
  question: {
    question: string
    options: string[]
    correctAnswer: number
    explanation: string
    category: string
  }
  dayNumber: number
}

export async function getDailyQuestions(): Promise<Grade8MathDailyQuestion[]> {
  const day = dayOfYear()
  // Only topics a class has probably covered by now (daily-question-pacing.ts).
  const covered = pacedTopics(TOPIC_SLUGS, 'school')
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
        category: q.category ?? slug,
      },
      dayNumber: day,
    },
  ]
}
