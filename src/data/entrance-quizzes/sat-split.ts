/**
 * Entrance quizzes of the SAT topics cut to one-hour lessons
 * (src/lib/sat-topic-split.ts): the questions of the old seven-part quiz for
 * the parts the new lesson keeps, renumbered to the new lesson's parts. A part
 * written for a Reading and Writing topic has two questions written for it
 * (sat-rw-authored/<slug>.json).
 */
import type { EntranceQuizQuestion } from './moles-molar-mass'
import { shuffleArray } from '@/lib/shuffle-options'

type EntranceModule = {
  generateEntranceQuiz(): EntranceQuizQuestion[]
  getEntranceQuizParts(): { partNumber: number; partTitle: string }[]
}

/** `oldParts[i]` of the old quiz becomes part i + 1, titled `titles[i]`. */
export async function pickParts(load: () => Promise<EntranceModule>, oldParts: number[], titles: string[]): Promise<EntranceModule> {
  const mod = await load()
  const newPart = new Map(oldParts.map((p, i) => [p, i + 1]))
  return {
    generateEntranceQuiz: () =>
      mod.generateEntranceQuiz()
        .filter((q) => newPart.has(q.partNumber))
        .map((q) => ({ ...q, partNumber: newPart.get(q.partNumber)!, partTitle: titles[newPart.get(q.partNumber)! - 1] })),
    getEntranceQuizParts: () => titles.map((partTitle, i) => ({ partNumber: i + 1, partTitle })),
  }
}

/** The same for a lesson built from the parts of several old lessons: `picks[i]` becomes part i + 1. */
export async function pickFrom(picks: { load: () => Promise<EntranceModule>; part: number }[], titles: string[]): Promise<EntranceModule> {
  const mods = await Promise.all(picks.map((p) => p.load()))
  return {
    generateEntranceQuiz: () =>
      picks.flatMap((p, i) =>
        mods[i].generateEntranceQuiz()
          .filter((q) => q.partNumber === p.part)
          .map((q) => ({ ...q, partNumber: i + 1, partTitle: titles[i] }))),
    getEntranceQuizParts: () => titles.map((partTitle, i) => ({ partNumber: i + 1, partTitle })),
  }
}

/** A question written for a new part: `part` is the NEW lesson's part number. */
export type AuthoredEntranceItem = { part: number; question: string; options: string[]; correctAnswer: number; explanation: string }

function authoredQuestions(slug: string, items: AuthoredEntranceItem[], titles: string[]): EntranceQuizQuestion[] {
  const seen = new Map<number, number>()
  return items.map((q) => {
    const n = seen.get(q.part) ?? 0
    seen.set(q.part, n + 1)
    return {
      id: `${slug}-ent-${q.part}${String.fromCharCode(97 + n)}`,
      question: q.question,
      options: [...q.options],
      correctIndex: q.correctAnswer,
      explanation: q.explanation,
      partNumber: q.part,
      partTitle: titles[q.part - 1],
    }
  })
}

/** The quiz of a lesson written for its topic: every question is in the topic's own file. */
export async function authoredQuiz(slug: string, load: () => Promise<{ default: AuthoredEntranceItem[] }>, titles: string[]): Promise<EntranceModule> {
  const questions = authoredQuestions(slug, (await load()).default, titles)
  return {
    generateEntranceQuiz: () => shuffleArray(questions),
    getEntranceQuizParts: () => titles.map((partTitle, i) => ({ partNumber: i + 1, partTitle })),
  }
}

/** Picked parts first (`picks[i]` becomes part i + 1), then the questions written for the parts after them. */
export async function pickFromAndAuthored(
  slug: string,
  picks: { load: () => Promise<EntranceModule>; part: number }[],
  load: () => Promise<{ default: AuthoredEntranceItem[] }>,
  titles: string[],
): Promise<EntranceModule> {
  const [picked, written] = await Promise.all([pickFrom(picks, titles), load()])
  const questions = authoredQuestions(slug, written.default, titles)
  return {
    generateEntranceQuiz: () => shuffleArray([...picked.generateEntranceQuiz(), ...questions]),
    getEntranceQuizParts: picked.getEntranceQuizParts,
  }
}
