/**
 * Vocabulary decks that arrive in batches. SAT (owner decision 2026-12-14): the Words in Context
 * topic unlocks only its strategy cards; word cards arrive 30 for finishing
 * Words in Context + 15 per other SAT topic, or by teacher release.
 */
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { SAT_VOCABULARY, satVocabCard } from '@/data/flashcards/sat-vocabulary'
import { ASVAB_VOCABULARY, asvabVocabCard, asvabVocabCardId } from '@/data/flashcards/asvab-vocabulary'

const mockTopicFindUnique = vi.fn()
const mockCreateMany = vi.fn()
const mockTrickle = vi.fn()

vi.mock('@/lib/prisma', () => ({
  prisma: {
    topic: { findUnique: (...a: unknown[]) => mockTopicFindUnique(...a) },
    topicProgress: { findUnique: vi.fn().mockResolvedValue({ status: 'COMPLETED', masteryLevel: 1, masteredParts: null }) },
    exitQuizAttempt: { findFirst: vi.fn().mockResolvedValue({ id: 'attempt-1' }) },
    slideDeck: { findFirst: vi.fn().mockResolvedValue(null) },
    user: { findUnique: vi.fn().mockResolvedValue({ flashcardNewPerDay: 100 }) },
    flashcardProgress: {
      createMany: (...a: unknown[]) => mockCreateMany(...a),
      count: vi.fn().mockResolvedValue(2),
    },
    flashcard: { createMany: vi.fn(), findMany: vi.fn() },
  },
}))
vi.mock('@/lib/study-context', () => ({
  PERSONAL_CONTEXT: 'personal',
  resolveUnlockContexts: vi.fn().mockResolvedValue({ contexts: ['personal'], activeContext: 'personal' }),
}))
vi.mock('@/data/exit-quizzes', () => ({ hasExitQuiz: () => true }))
vi.mock('@/lib/vocab-release', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/lib/vocab-release')>()),
  trickleVocabForSelfStudy: (...a: unknown[]) => mockTrickle(...a),
}))

import {
  isVocabWordFront,
  nextVocabBatch,
  selfStudyVocabTarget,
  splitVocabDeck,
  withoutVocabWords,
} from '@/lib/vocab-release'

const word = (i: number) => ({ id: `w-${SAT_VOCABULARY[i].word}`, front: satVocabCard(SAT_VOCABULARY[i]).front })
const STRATEGY = [
  { id: 's-steps', front: "What are the four steps for a 'Which choice completes the text' question with a blank?" },
  { id: 's-colon', front: "A blank is followed by a colon, a dash, 'that is' or 'in other words'. Where is the clue?" },
]

describe('telling word cards from strategy cards', () => {
  it('a word card starts with one word; a strategy card is a sentence', () => {
    for (const w of SAT_VOCABULARY) expect(isVocabWordFront(satVocabCard(w).front)).toBe(true)
    expect(isVocabWordFront('Fervent')).toBe(true)
    for (const s of STRATEGY) expect(isVocabWordFront(s.front)).toBe(false)
    expect(isVocabWordFront("'The effect was anything but ______.' The evidence shows the effect was good.")).toBe(false)
  })

  it('orders words as authored, then older single-word cards, and keeps strategy cards apart', () => {
    const deck = splitVocabDeck([{ id: 'legacy-g', front: 'Galvanize' }, word(5), STRATEGY[0], { id: 'legacy-a', front: 'Aberration' }, word(0), word(2), STRATEGY[1]])
    expect(deck.wordIds).toEqual([word(0).id, word(2).id, word(5).id, 'legacy-a', 'legacy-g'])
    expect(deck.strategyIds).toEqual(['s-steps', 's-colon'])
  })
})

describe('how many words a student has earned', () => {
  it('30 for Words in Context, 15 per other SAT topic', () => {
    expect(selfStudyVocabTarget({ finishedVocabTopic: false, otherTopics: 0 })).toBe(0)
    expect(selfStudyVocabTarget({ finishedVocabTopic: true, otherTopics: 0 })).toBe(30)
    expect(selfStudyVocabTarget({ finishedVocabTopic: false, otherTopics: 2 })).toBe(30)
    expect(selfStudyVocabTarget({ finishedVocabTopic: true, otherTopics: 4 })).toBe(90)
  })

  it('the next batch skips words already held and stops at the count', () => {
    const ids = ['a', 'b', 'c', 'd', 'e']
    expect(nextVocabBatch(ids, new Set(['a', 'c']), 2)).toEqual(['b', 'd'])
    expect(nextVocabBatch(ids, new Set(ids), 3)).toEqual([])
    expect(nextVocabBatch(ids, new Set(), 0)).toEqual([])
  })
})

describe('maybeUnlockFlashcards on SAT topics', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    mockCreateMany.mockResolvedValue({ count: 2 })
    mockTrickle.mockResolvedValue(30)
  })

  it('Words in Context unlocks its strategy cards only, then trickles words', async () => {
    const t = new Date('2026-01-01')
    mockTopicFindUnique.mockResolvedValue({
      id: 'topic-wic', title: 'Words in Context: Completing the Text', textContent: '', exampleProblems: [],
      flashcards: [...[0, 1, 2].map(word), ...STRATEGY].map((c) => ({ ...c, examYield: null, createdAt: t })),
      category: { course: { slug: 'sat-prep' } },
    })
    const { maybeUnlockFlashcards } = await import('@/lib/flashcard-unlock')
    const result = await maybeUnlockFlashcards('user-1', 'sat-words-in-context-blanks')
    const handed = (mockCreateMany.mock.calls[0][0].data as { flashcardId: string }[]).map((r) => r.flashcardId).sort()
    expect(handed).toEqual(['s-colon', 's-steps'])
    expect(result.totalCards).toBe(2)
    expect(mockTrickle).toHaveBeenCalledWith('user-1', 'sat')
    expect(result.newVocabWords).toBe(30)
  })

  it('any other SAT topic unlocks all its cards and trickles words', async () => {
    mockTopicFindUnique.mockResolvedValue({
      id: 'topic-lin', title: 'Linear Equations', textContent: '', exampleProblems: [],
      flashcards: [{ id: 'c1', front: 'Slope?', examYield: null, createdAt: new Date() }],
      category: { course: { slug: 'sat-prep' } },
    })
    const { maybeUnlockFlashcards } = await import('@/lib/flashcard-unlock')
    await maybeUnlockFlashcards('user-1', 'sat-linear-equations-one-variable')
    expect(mockCreateMany.mock.calls[0][0].data).toHaveLength(1)
    expect(mockTrickle).toHaveBeenCalledTimes(1)
  })

  it('a non-SAT topic never touches vocabulary', async () => {
    mockTopicFindUnique.mockResolvedValue({
      id: 'topic-renal', title: 'Renal', textContent: '', exampleProblems: [],
      flashcards: [{ id: 'c1', front: 'Nephron?', examYield: null, createdAt: new Date() }],
      category: { course: { slug: 'mcat-prep' } },
    })
    const { maybeUnlockFlashcards } = await import('@/lib/flashcard-unlock')
    const result = await maybeUnlockFlashcards('user-1', 'mcat-renal')
    expect(mockTrickle).not.toHaveBeenCalled()
    expect(result.newVocabWords).toBeUndefined()
  })

  it('an ASVAB topic trickles ASVAB words, and the deck topic keeps its strategy cards', async () => {
    const t = new Date('2026-01-01')
    const asvab = (i: number) => ({ id: asvabVocabCardId(ASVAB_VOCABULARY[i].word), front: asvabVocabCard(ASVAB_VOCABULARY[i]).front })
    mockTopicFindUnique.mockResolvedValue({
      id: 'topic-wk', title: 'Vocabulary in Context', textContent: '', exampleProblems: [],
      flashcards: [asvab(0), { id: 's-brief', front: 'Brief (as a verb)' }, asvab(1)].map((c) => ({ ...c, examYield: null, createdAt: t })),
      category: { course: { slug: 'asvab' } },
    })
    const { maybeUnlockFlashcards } = await import('@/lib/flashcard-unlock')
    await maybeUnlockFlashcards('user-1', 'asvab-wk-vocabulary-in-context')
    expect((mockCreateMany.mock.calls[0][0].data as { flashcardId: string }[]).map((r) => r.flashcardId)).toEqual(['s-brief'])
    expect(mockTrickle).toHaveBeenCalledWith('user-1', 'asvab')
  })
})

describe('the ASVAB deck', () => {
  const asvab = (i: number) => ({ id: asvabVocabCardId(ASVAB_VOCABULARY[i].word), front: asvabVocabCard(ASVAB_VOCABULARY[i]).front })
  it('releases words in authored order and leaves one-word strategy cards alone', () => {
    const deck = splitVocabDeck([asvab(7), { id: 'cuid1', front: 'Brief (as a verb)' }, asvab(0)], 'asvab')
    expect(deck.wordIds).toEqual([asvab(0).id, asvab(7).id])
    expect(deck.strategyIds).toEqual(['cuid1'])
  })
  it('gives 30 words for the topic and 10 per other ASVAB topic', () => {
    expect(selfStudyVocabTarget({ finishedVocabTopic: true, otherTopics: 3 }, 'asvab')).toBe(60)
  })
  it('a topic without a word deck keeps every card', () => {
    expect(withoutVocabWords('asvab-wk-word-parts', [asvab(0)])).toHaveLength(1)
    expect(withoutVocabWords('asvab-wk-vocabulary-in-context', [asvab(0)])).toHaveLength(0)
  })
})
