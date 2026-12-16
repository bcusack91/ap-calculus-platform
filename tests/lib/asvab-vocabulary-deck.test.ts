/**
 * ASVAB word deck (owner request 2026-12-16): unique words, sound cards, no
 * overlap with the SAT deck or with words our own ASVAB tests score.
 */
import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import { ASVAB_VOCABULARY, ASVAB_VOCAB_CARDS, ASVAB_VOCAB_TOPIC_SLUG, asvabVocabCardId } from '@/data/flashcards/asvab-vocabulary'
import { SAT_VOCABULARY, vocabHeadword } from '@/data/flashcards/sat-vocabulary'
import { cardCheckFor } from '@/data/flashcard-checks'
import { ASVAB_TOPIC_SLUGS } from '@/lib/course-includes'
import { hasExitQuiz } from '@/data/exit-quizzes'

const words = ASVAB_VOCABULARY.map((w) => w.word)

describe('ASVAB vocabulary deck', () => {
  it('has 300+ unique words on a real ASVAB topic with an exit quiz', () => {
    expect(words.length).toBeGreaterThanOrEqual(300)
    expect(new Set(words).size).toBe(words.length)
    expect(new Set(words.map(asvabVocabCardId)).size).toBe(words.length)
    expect(ASVAB_TOPIC_SLUGS).toContain(ASVAB_VOCAB_TOPIC_SLUG)
    expect(hasExitQuiz(ASVAB_VOCAB_TOPIC_SLUG)).toBe(true)
  })

  it('repeats no SAT deck word, and no word our ASVAB tests score', () => {
    const sat = new Set(SAT_VOCABULARY.map((w) => w.word))
    expect(words.filter((w) => sat.has(w))).toEqual([])
    const tested = new Set(
      ['asvab-practice/form-1/wk.ts', 'asvab-diagnostic.ts', 'exit-quizzes/asvab/word-knowledge.ts'].flatMap((f) =>
        [...readFileSync(`src/data/${f}`, 'utf8').matchAll(/\*\*([A-Za-z-]+)\*\*/g)].map((m) => m[1].toLowerCase()),
      ),
    )
    expect(tested.size).toBeGreaterThan(50)
    expect(words.filter((w) => tested.has(w))).toEqual([])
  })

  it('each card is sound: bolded word, card-sized text, four different options', () => {
    ASVAB_VOCABULARY.forEach((w, i) => {
      expect(w.word).toMatch(/^[a-z]+$/)
      const bold = w.sentence.match(/\*\*([^*]+)\*\*/)
      expect(bold?.[1].toLowerCase().slice(0, 3), w.word).toBe(w.word.slice(0, 3))
      expect(w.sentence.length, w.word).toBeLessThanOrEqual(160)
      expect(w.definition.length, w.word).toBeLessThanOrEqual(90)
      expect(new Set([w.synonym, ...w.wrong]).size, w.word).toBe(4)
      expect(w.definition.toLowerCase().split(/\W+/), w.word).not.toContain(w.word)
      const c = ASVAB_VOCAB_CARDS[i]
      expect(vocabHeadword(c.front)).toBe(w.word)
      expect(c.front + c.back).not.toMatch(/[$=\\—]/)
    })
  })

  it('every word has its daily-check question, keyed to the synonym', () => {
    ASVAB_VOCABULARY.forEach((w, i) => {
      const q = cardCheckFor(ASVAB_VOCAB_TOPIC_SLUG, ASVAB_VOCAB_CARDS[i].front)
      expect(q?.options[q.correctAnswer], w.word).toBe(w.synonym)
    })
  })
})
