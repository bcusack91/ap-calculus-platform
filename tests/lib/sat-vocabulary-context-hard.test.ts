/**
 * The second, SAT-level passage for each SAT vocabulary word: coverage, length,
 * four fair options, and that the daily card check keeps it back until the
 * student has had a check on the word.
 */
import { describe, it, expect } from 'vitest'
import { cardChecksFor } from '@/data/flashcard-checks'
import { SAT_VOCAB_CONTEXT } from '@/data/flashcard-checks/sat-vocabulary-context'
import { SAT_VOCAB_CONTEXT_HARD } from '@/data/flashcard-checks/sat-vocabulary-context-hard'
import { SAT_VOCABULARY, SAT_VOCAB_TOPIC_SLUG, satVocabCard } from '@/data/flashcards/sat-vocabulary'
import { pickVariant } from '@/lib/flashcard-check-core'

const words = (s: string) => s.split(/\s+/).filter(Boolean).length
const BLANK = '______'

/** Keys that don't share the headword's first four letters. */
const IRREGULAR: Record<string, string> = { bear: 'borne out', uphold: 'upheld' }

describe('SAT-level vocabulary passages', () => {
  it('has exactly one for every word in the deck, in deck order', () => {
    expect(SAT_VOCAB_CONTEXT_HARD).toHaveLength(290)
    expect(SAT_VOCAB_CONTEXT_HARD.map((q) => q.word)).toEqual(SAT_VOCABULARY.map((w) => w.word))
  })

  it('runs 50 to 85 words with one blank, and is longer than the first passage', () => {
    const easy = new Map(SAT_VOCAB_CONTEXT.map((q) => [q.word, q]))
    for (const q of SAT_VOCAB_CONTEXT_HARD) {
      expect(words(q.text), q.word).toBeGreaterThanOrEqual(50)
      expect(words(q.text), q.word).toBeLessThanOrEqual(85)
      expect(q.text.split(BLANK), q.word).toHaveLength(2)
      expect(words(q.text), q.word).toBeGreaterThan(words(easy.get(q.word)!.text))
    }
    expect(new Set(SAT_VOCAB_CONTEXT_HARD.map((q) => q.text)).size).toBe(290)
  })

  it('offers four different choices, keyed to a form of the word, none of them given away in the text', () => {
    for (const q of SAT_VOCAB_CONTEXT_HARD) {
      const options = [q.answer, ...q.wrong]
      expect(new Set(options.map((o) => o.toLowerCase())).size, q.word).toBe(4)
      expect(IRREGULAR[q.word] ?? q.answer.slice(0, 4), q.word).toBe(IRREGULAR[q.word] ? q.answer : q.word.slice(0, 4))
      const text = ` ${q.text.toLowerCase().replace(/[^a-z]+/g, ' ')} `
      for (const o of options) expect(text.includes(` ${o.toLowerCase()} `), `${q.word}: "${o}" is in the passage`).toBe(false)
      // "a ______" / "an ______" must not settle it.
      const article = /\b(an?) ______/i.exec(q.text)?.[1]?.toLowerCase()
      if (article) for (const o of options) expect(/^[aeiou]/.test(o) === (article === 'an'), `${q.word}: ${article} ${o}`).toBe(true)
    }
  })

  it('does not give the key away by length', () => {
    const longest = SAT_VOCAB_CONTEXT_HARD.filter((q) => q.wrong.every((o) => o.length < q.answer.length)).length
    expect(longest / 290).toBeLessThan(0.5)
    for (const q of SAT_VOCAB_CONTEXT_HARD) expect(q.answer.length, q.word).toBeLessThanOrEqual(Math.max(...q.wrong.map((o) => o.length)) + 4)
  })

  it('explains in plain text, without option letters or em dashes', () => {
    for (const q of SAT_VOCAB_CONTEXT_HARD) {
      expect(q.why.length, q.word).toBeGreaterThanOrEqual(80)
      expect(q.why + q.text, q.word).not.toMatch(/—|\b(option|choice) [A-D]\b/)
      // It says why at least one tempting wrong answer fails.
      expect(q.wrong.some((o) => q.why.toLowerCase().includes(o.toLowerCase())), q.word).toBe(true)
    }
  })
})

describe('when the card check asks it', () => {
  const cards = SAT_VOCABULARY.map((w) => cardChecksFor(SAT_VOCAB_TOPIC_SLUG, satVocabCard(w).front))

  it('is the last of three questions on every word card, with the key spread over the four places', () => {
    const at = [0, 0, 0, 0]
    cards.forEach((qs, i) => {
      expect(qs.map((q) => q.harder === true), SAT_VOCABULARY[i].word).toEqual([false, false, true])
      expect(qs[2].options[qs[2].correctAnswer]).toBe(SAT_VOCAB_CONTEXT_HARD[i].answer)
      at[qs[2].correctAnswer]++
    })
    for (const n of at) expect(n).toBeGreaterThanOrEqual(72)
  })

  it('first check: the easy passage; next check: the harder one; then the rest, then the oldest', () => {
    const harder = cards[0].map((q) => q.harder === true)
    for (const r of [0, 0.5, 0.99]) {
      expect(pickVariant(3, [], () => r, harder)).toBe(0)
      expect(pickVariant(3, [10], () => r, harder)).toBe(2)
      // A student whose first check, before the harder passages, was the meaning question.
      expect(pickVariant(3, [undefined, 10], () => r, harder)).toBe(2)
      expect(pickVariant(3, [10, undefined, 20], () => r, harder)).toBe(1)
      expect(pickVariant(3, [10, 30, 20], () => r, harder)).toBe(0)
    }
  })
})
