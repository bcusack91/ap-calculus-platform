/** 30+ exit quizzes lead with the items an independent solver also rated hard. */
import { describe, expect, it, vi } from 'vitest'
import { lessonTierQuizModule, type LessonExitItem } from '@/data/exit-quizzes/lesson-built'
import { EXIT_POOL } from '@/data/exit-quizzes/lesson-built/act-science-math-units-act'

const item = (i: number, top: boolean): LessonExitItem => ({ question: `${top ? 'top' : 'other'} ${i}`, options: ['a', 'b', 'c', 'd'], correctAnswer: 0, explanation: '', difficulty: 'hard', yield: 'HIGH', part: 1, ...(top ? { top: true as const } : {}) })
const tops = (qs: { question: string }[]) => qs.filter((q) => q.question.startsWith('top')).length

describe('a 30+ draw', () => {
  it('takes seven confirmed items when it can, never repeats one, and always fills the quiz', () => {
    const pool = [...Array(9)].map((_, i) => item(i, true)).concat([...Array(6)].map((_, i) => item(i, false)))
    const seen = new Set<string>()
    for (let n = 0; n < 40; n++) {
      const qs = lessonTierQuizModule(pool, 'hard', 't').generateExitQuiz(10)
      expect(qs).toHaveLength(10)
      expect(new Set(qs.map((q) => q.question)).size).toBe(10)
      expect(tops(qs)).toBe(7)
      qs.forEach((q) => seen.add(q.question))
    }
    expect(seen.size).toBe(15)
  })
  it('uses what there is when few are confirmed, and more of them when the rest run out', () => {
    expect(tops(lessonTierQuizModule([item(0, true), ...[...Array(12)].map((_, i) => item(i, false))], 'hard', 't').generateExitQuiz(10))).toBe(1)
    expect(lessonTierQuizModule([...Array(10)].map((_, i) => item(i, i < 9)), 'hard', 't').generateExitQuiz(10)).toHaveLength(10)
  })
  it('real pools carry the mark only on hard items', () => {
    expect(EXIT_POOL.filter((q) => q.top).length).toBeGreaterThanOrEqual(7)
    expect(EXIT_POOL.every((q) => !q.top || q.difficulty === 'hard')).toBe(true)
  })
})

const items = vi.hoisted(() => ({ list: [] as unknown[] }))
vi.mock('@/lib/exit-quiz-regrade', () => ({ resolveExitQuizItems: async () => items.list }))

describe('reviewing an attempt whose pool was edited since', () => {
  const shown = (correctIndex: number) => ({ question: 'Q', options: ['a', 'b'], correctIndex, explanation: '', questionKey: 'k' })
  const review = async (id: string, correct: boolean) => {
    const { exitReviewItems } = await import('@/lib/question-sources/exit')
    items.list = [shown(0), shown(1)]
    return exitReviewItems({ topicSlug: 'act-x-act', totalQuestions: 2, answers: [{ questionId: `${id}0`, selectedAnswer: 0, correct: true }, { questionId: `${id}1`, selectedAnswer: 1, correct }] } as never)
  }
  it('shows nothing rather than other questions when a stored verdict disagrees', async () => {
    expect(await review('act-x-act-', false)).toEqual([null, null])
    expect((await review('act-x-act-', true)).every(Boolean)).toBe(true)
  })
  it('keeps questions with their own ids even when a key was corrected', async () => {
    expect((await review('gu-q', false)).every(Boolean)).toBe(true)
  })
})
