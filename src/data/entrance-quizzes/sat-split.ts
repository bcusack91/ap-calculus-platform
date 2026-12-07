/**
 * Entrance quizzes of the SAT Advanced Math topics cut to one-hour lessons
 * (src/lib/sat-topic-split.ts): the questions of the old seven-part quiz for
 * the parts the new lesson keeps, renumbered to the new lesson's parts.
 */
import type { EntranceQuizQuestion } from './moles-molar-mass'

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
