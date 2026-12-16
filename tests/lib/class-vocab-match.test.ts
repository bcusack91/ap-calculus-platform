/**
 * Head-to-head vocabulary (owner, 2026-12-16): class matches on the words a
 * class has been given, and late joiners brought level with the class.
 */
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { SAT_VOCABULARY } from '@/data/flashcards/sat-vocabulary'
import { SAT_VOCAB_WRONG } from '@/data/flashcards/sat-vocabulary-wrong'
import { ASVAB_VOCABULARY, asvabVocabCard, asvabVocabCardId } from '@/data/flashcards/asvab-vocabulary'

const db = vi.hoisted(() => ({ members: [] as { userId: string }[], rows: [] as { userId: string; flashcardId: string; context?: string }[], subject: 'ASVAB' as string | null }))
vi.mock('@/lib/prisma', () => ({
  prisma: {
    flashcard: {
      findMany: vi.fn(async ({ where }: { where: { topic: { slug: { in: string[] } } } }) =>
        where.topic.slug.in.includes('asvab-wk-vocabulary-in-context')
          ? ASVAB_VOCABULARY.map((w) => ({ id: asvabVocabCardId(w.word), front: asvabVocabCard(w).front }))
          : [],
      ),
    },
    classroom: { findMany: vi.fn(async () => [{ id: 'c1', subject: db.subject, courses: [], liveSessions: [] }]) },
    classroomMember: { findMany: vi.fn(async ({ where }: { where: { userId?: { notIn: string[] } } }) => db.members.filter((m) => !where.userId?.notIn.includes(m.userId))) },
    flashcardProgress: {
      findMany: vi.fn(async ({ where }: { where: { userId: { in: string[] }; flashcardId: { in: string[] }; context?: string } }) =>
        db.rows.filter((r) => (!where.context || r.context === where.context) && where.userId.in.includes(r.userId) && where.flashcardId.in.includes(r.flashcardId)),
      ),
      createMany: vi.fn(async ({ data }: { data: typeof db.rows }) => { db.rows.push(...data); return { count: data.length } }),
    },
    user: { findUnique: vi.fn(async () => ({ flashcardNewPerDay: 100 })) },
  },
}))
vi.mock('@/lib/study-context', async (orig) => ({
  ...(await orig<typeof import('@/lib/study-context')>()),
  resolveUnlockContexts: vi.fn(async () => ({ contexts: ['personal', 'course:asvab'], activeContext: 'personal' })),
}))

import { classVocabItems, vocabMatchQuestions } from '@/lib/class-vocab-match'
import { classVocabSlug, classVocabSlugTitle, parseClassVocabSlug } from '@/lib/class-vocab-slug'
import { catchUpClassVocab, wordsClassWasGiven } from '@/lib/vocab-release'
import { ladderForTopic } from '@/lib/ladders'
import { courseKeyForTopic } from '@/lib/bot-pacing'

const id = (i: number) => asvabVocabCardId(ASVAB_VOCABULARY[i].word)
const give = (userId: string, from: number, to: number, context = 'class:c1') => { for (let i = from; i < to; i++) db.rows.push({ userId, flashcardId: id(i), context }) }

beforeEach(() => { db.members = ['a', 'b', 'c', 'd'].map((userId) => ({ userId })); db.rows = []; db.subject = 'ASVAB' })

describe('SAT wrong answers', () => {
  it('every deck word has three, all different from its synonym', () => {
    expect(Object.keys(SAT_VOCAB_WRONG).sort()).toEqual(SAT_VOCABULARY.map((w) => w.word).sort())
    for (const w of SAT_VOCABULARY) expect(new Set([w.synonym, ...SAT_VOCAB_WRONG[w.word]]).size, w.word).toBe(4)
  })
})

describe('the words a class has been given', () => {
  const order = ['w1', 'w2', 'w3']
  const cls = (...sets: string[][]) => new Map(sets.map((s, i) => [`s${i}`, new Set(s)]))
  it('leaves out extra words one student was given, and students with none do not matter', () => {
    expect(wordsClassWasGiven(order, cls(['w1', 'w2', 'w3'], ['w1'], ['w1'], [], [], []))).toEqual(['w1'])
  })
  it('two holders: only the words both were given', () => {
    expect(wordsClassWasGiven(order, cls(['w1', 'w2', 'w3'], ['w1']))).toEqual(['w1'])
  })
  it('a class of one counts', () => {
    expect(wordsClassWasGiven(order, cls(['w1', 'w2']))).toEqual(['w1', 'w2'])
  })
  it('a second batch for the four of ten who came still counts; words one of ten has do not', () => {
    const ten = [...Array(4).fill(['w1', 'w2']), ...Array(6).fill(['w1'])] as string[][]
    expect(wordsClassWasGiven(order, cls(...ten))).toEqual(['w1', 'w2'])
    expect(wordsClassWasGiven(order, cls(['w1'], ...Array(9).fill([])))).toEqual([])
  })
  it('nothing held, nothing given', () => {
    expect(wordsClassWasGiven(order, new Map([['a', new Set<string>()]]))).toEqual([])
  })
})

describe('a late joiner', () => {
  it('gets exactly the words the class has, in the class deck too', async () => {
    for (const u of ['a', 'b', 'c', 'd']) give(u, 0, 30)
    give('a', 30, 50, 'personal') // studied ahead alone
    db.members.push({ userId: 'late' })
    expect((await catchUpClassVocab('c1', ['late'], { arriving: true })).get('late')).toBe(30)
    const mine = db.rows.filter((r) => r.userId === 'late')
    expect(new Set(mine.map((r) => r.context))).toEqual(new Set(['personal', 'course:asvab', 'class:c1']))
    expect(new Set(mine.map((r) => r.flashcardId))).toEqual(new Set(Array.from({ length: 30 }, (_, i) => id(i))))
    // Running it again adds nothing.
    expect((await catchUpClassVocab('c1', ['late'], { arriving: true })).get('late')).toBe(0)
  })

  it('keeps words they already had and gets only the missing ones', async () => {
    for (const u of ['a', 'b']) give(u, 0, 15)
    give('late', 0, 5, 'personal')
    expect((await catchUpClassVocab('c1', ['late'], { arriving: true })).get('late')).toBe(10)
  })

  it('gets nothing when classmates only studied ahead on their own', async () => {
    give('a', 0, 300, 'personal')
    expect((await catchUpClassVocab('c1', ['late'], { arriving: true })).get('late')).toBe(0)
  })

  it('gets nothing in a class that teaches neither exam', async () => {
    db.subject = 'Biology'
    for (const u of ['a', 'b']) give(u, 0, 15)
    expect((await catchUpClassVocab('c1', ['late'], { arriving: true })).get('late')).toBe(0)
  })
})

describe('match questions', () => {
  it('come only from the released words, each word once before any repeats', async () => {
    for (const u of ['a', 'b', 'c', 'd']) give(u, 0, 15)
    const items = await classVocabItems(classVocabSlug('c1', 'all'))
    expect(items.map((i) => i.word).sort()).toEqual(ASVAB_VOCABULARY.slice(0, 15).map((w) => w.word).sort())
    const qs = vocabMatchQuestions(items, 40)
    expect(qs).toHaveLength(30) // two ways to ask each of 15 words
    expect(new Set(qs.slice(0, 15).map((q) => q.explanation)).size).toBe(15)
    for (const q of qs) {
      expect(q.options).toHaveLength(4)
      expect(q.explanation).toContain(`"${(q.options as string[])[q.correctAnswer as number]}."`)
    }
  })

  it('a deck the class does not teach has no questions', async () => {
    expect(await classVocabItems(classVocabSlug('c1', 'sat'))).toEqual([])
    expect(await classVocabItems('chain-rule')).toEqual([])
  })
})

describe('the vocabulary topic slug', () => {
  it('round-trips, reads well, and rates on the right ladder', () => {
    expect(parseClassVocabSlug(classVocabSlug('cm1calc', 'sat'))).toEqual({ classroomId: 'cm1calc', deck: 'sat' })
    expect(parseClassVocabSlug('class-vocab:x:mcat')).toBeNull()
    expect(classVocabSlugTitle(classVocabSlug('c1', 'asvab'))).toBe('ASVAB vocabulary')
    expect(courseKeyForTopic(classVocabSlug('cm1calc', 'sat'))).toBe('sat-rw')
    expect(ladderForTopic(classVocabSlug('cm1calc', 'asvab')).id).toBe('asvab')
    expect(ladderForTopic(classVocabSlug('cm1calc', 'all')).id).toBe('asvab')
  })
})
