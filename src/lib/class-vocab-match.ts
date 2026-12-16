import { ASVAB_VOCABULARY, asvabVocabCardId } from '@/data/flashcards/asvab-vocabulary'
import { SAT_VOCABULARY } from '@/data/flashcards/sat-vocabulary'
import { SAT_VOCAB_WRONG } from '@/data/flashcards/sat-vocabulary-wrong'
import type { MatchQuestion } from '@/lib/competitive-utils'
import { parseClassVocabSlug, type ClassVocabDeck } from '@/lib/class-vocab-slug'
import { classVocabWordIds, loadVocabDeck, VOCAB_DECK_KEYS, vocabClassroomIds, type VocabDeckKey } from '@/lib/vocab-release'

/**
 * Head-to-head vocabulary (owner, 2026-12-16): classmates race on the words
 * their class has been given, SAT and ASVAB. It is an ordinary class match
 * pool (class-pool-server.ts) whose questions are drawn here instead of from
 * the competitive banks.
 *
 * Each question asks for the synonym on the word's flashcard. ASVAB words are
 * asked two ways, alone and in their sentence, as on the test. SAT words are
 * always asked in their sentence: many are tested in a second sense ("arrest",
 * "novel") that the word alone doesn't settle.
 */
interface WordItem {
  word: string
  /** One or two ways to ask it. */
  stems: string[]
  synonym: string
  wrong: readonly [string, string, string]
  explanation: string
}

const cap = (s: string) => s[0].toUpperCase() + s.slice(1)
/** The sentence, then the question. Asks about the whole bolded phrase when there is one ("bear out"). */
const inSentence = (word: string, sentence: string) => {
  const bold = /\*\*([^*]+)\*\*/.exec(sentence)?.[1] ?? word
  return `${sentence}\n\nIn this sentence, **${bold.includes(' ') ? bold : word}** most nearly means`
}
const explain = (word: string, definition: string, synonym: string) =>
  `${cap(word)}: ${definition[0].toLowerCase()}${definition.slice(1)} The closest word here is "${synonym}."`

const SAT_ITEMS = new Map<string, WordItem>(
  SAT_VOCABULARY.map((w) => [
    w.word,
    { word: w.word, stems: [inSentence(w.word, w.sentence)], synonym: w.synonym, wrong: SAT_VOCAB_WRONG[w.word], explanation: explain(w.word, w.definition, w.synonym) },
  ]),
)
const ASVAB_ITEMS = new Map<string, WordItem>(
  ASVAB_VOCABULARY.map((w) => [
    asvabVocabCardId(w.word),
    {
      word: w.word,
      stems: [`**${cap(w.word)}** most nearly means`, inSentence(w.word, w.sentence)],
      synonym: w.synonym,
      wrong: w.wrong,
      explanation: explain(w.word, w.definition, w.synonym),
    },
  ]),
)

function shuffled<T>(list: readonly T[], rand: () => number): T[] {
  const out = [...list]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

/**
 * Up to `count` questions: every word once before any word is asked its
 * second way. A match cycles through the list if it runs longer.
 */
export function vocabMatchQuestions(items: readonly WordItem[], count: number, rand: () => number = Math.random): MatchQuestion[] {
  const first: [WordItem, string][] = []
  const second: [WordItem, string][] = []
  for (const it of shuffled(items, rand)) {
    const [a, b] = shuffled(it.stems, rand)
    first.push([it, a])
    if (b) second.push([it, b])
  }
  return [...first, ...shuffled(second, rand)].slice(0, count).map(([it, question], id) => {
    const options = shuffled([it.synonym, ...it.wrong], rand)
    const answer = options.indexOf(it.synonym)
    return { id, question, options, correctAnswer: answer, answerIndex: answer, explanation: it.explanation, difficulty: 'medium', type: 'multiple-choice' } as MatchQuestion
  })
}

/** The words of one deck this class has been given, as askable items. */
async function releasedItems(classroomId: string, key: VocabDeckKey): Promise<WordItem[]> {
  const ids = await classVocabWordIds(classroomId, key)
  if (ids.length === 0) return []
  const { headwords } = await loadVocabDeck(key)
  return ids.flatMap((id) => (key === 'asvab' ? ASVAB_ITEMS.get(id) : SAT_ITEMS.get(headwords.get(id) ?? '')) ?? [])
}

/** How many askable words the class has, per deck it teaches. */
export async function classVocabCounts(classroomId: string): Promise<Partial<Record<VocabDeckKey, number>>> {
  const out: Partial<Record<VocabDeckKey, number>> = {}
  for (const key of VOCAB_DECK_KEYS) {
    if ((await vocabClassroomIds([classroomId], key)).has(classroomId)) out[key] = (await releasedItems(classroomId, key)).length
  }
  return out
}

/** Every askable word behind a `class-vocab:` slug (decks the class doesn't teach are left out). */
export async function classVocabItems(slug: string): Promise<WordItem[]> {
  const ref = parseClassVocabSlug(slug)
  if (!ref) return []
  const keys: VocabDeckKey[] = ref.deck === 'all' ? VOCAB_DECK_KEYS : [ref.deck as Exclude<ClassVocabDeck, 'all'>]
  const out: WordItem[] = []
  for (const key of keys) {
    if ((await vocabClassroomIds([ref.classroomId], key)).has(ref.classroomId)) out.push(...(await releasedItems(ref.classroomId, key)))
  }
  return out
}
