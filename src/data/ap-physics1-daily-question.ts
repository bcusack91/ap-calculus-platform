/**
 * AP Physics 1 — Question of the Day
 *
 * Uses the exit-quiz registry for rich, randomized question pools.
 * Deterministic per calendar day so every visitor sees the same question.
 */

import { generateExitQuiz } from '@/data/exit-quizzes'
import { pacedTopics } from '@/lib/daily-question-pacing'

const TOPIC_SLUGS = [
  // Kinematics
  'one-dimensional-motion',
  'motion-graphs',
  'two-dimensional-motion',
  'projectile-motion',
  // Dynamics
  'newtons-first-second-laws',
  'newtons-third-law',
  'friction',
  'inclined-planes',
  // Energy
  'work-and-kinetic-energy',
  'gravitational-potential-energy',
  'elastic-potential-energy',
  'conservation-of-energy',
  // Momentum
  'momentum-and-impulse',
  'conservation-of-momentum',
  'collisions',
  // Circular Motion & Gravitation
  'uniform-circular-motion',
  'centripetal-force',
  'universal-gravitation',
  // Torque & Rotation
  'torque-and-equilibrium',
  'rotational-kinematics',
  'angular-momentum',
  // Simple Harmonic Motion
  'introduction-to-shm',
  'energy-in-shm',
]

function dayOfYear(): number {
  const now = new Date()
  const start = new Date(now.getFullYear(), 0, 0)
  const diff = now.getTime() - start.getTime()
  return Math.floor(diff / (1000 * 60 * 60 * 24))
}

export interface PhysicsDailyQuestion {
  topicSlug: string
  question: {
    question: string
    options: string[]
    correctAnswer: number
    explanation: string
  }
  dayNumber: number
}

export async function getDailyQuestions(): Promise<PhysicsDailyQuestion[]> {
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
