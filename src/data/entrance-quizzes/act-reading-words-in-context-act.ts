/**
 * Entrance Quiz — Words & Phrases in Context (ACT)
 * 6 questions · 3 parts (2 per part)
 */

import type { EntranceQuizQuestion } from './moles-molar-mass'
import { shuffleArray } from '@/lib/shuffle-options'

const questions: EntranceQuizQuestion[] = [
  { id: 'rwc-ent-1a', question: `The sand on the north beach is so fine that it slips through a closed fist, and on windy days it hangs in the air like smoke.

As it is used in the sentence, the word "fine" most nearly means:`, options: [`excellent`, `powdery`, `acceptable`, `costly`], correctIndex: 1, explanation: `Sand that slips through a closed fist and hangs in the air is made of very small grains, so "fine" means powdery. "Excellent" and "acceptable" are the familiar senses (a fine meal, "that is fine"), but neither explains why the sand slips away. "Costly" comes from the noun, a fine that someone pays.`, partNumber: 1, partTitle: 'Common Words, Uncommon Meanings' },
  { id: 'rwc-ent-1b', question: `Her opponents expected a heated reply. Instead, the mayor's answer was measured: she spoke slowly and took up each concern in turn.

As it is used in the passage, the word "measured" most nearly means:`, options: [`sized up`, `heated`, `lengthy`, `controlled`], correctIndex: 3, explanation: `"Instead" sets the answer against a heated reply, and the colon restates the word as slow and orderly, so "measured" means controlled. "Sized up" is the familiar ruler sense, which cannot describe an answer. "Heated" is the very thing the answer is contrasted with, and nothing says the answer was long.`, partNumber: 1, partTitle: 'Common Words, Uncommon Meanings' },
  { id: 'rwc-ent-2a', question: `The bakery had lost money for three years. When the owner's daughter suggested selling bread to restaurants, he said he was ready to try anything that might turn the tide.

As it is used in the passage, the phrase "turn the tide" most nearly means:`, options: [`reverse the bakery's run of losses`, `change the direction of the sea`, `bring in visitors from the coast`, `slow down the pace of his work`], correctIndex: 0, explanation: `The phrase follows three years of losses and a new plan, so the "tide" is the bakery's bad fortune and turning it means reversing the losses. Changing the direction of the sea is the literal reading, and the coast choice borrows the same image. Nothing in the passage is about how fast the owner works.`, partNumber: 2, partTitle: 'Phrases and Figurative Language' },
  { id: 'rwc-ent-2b', question: `Jonah's explanation of the broken window was a house of cards. His mother asked one question about where he had been at four o'clock, and the whole thing came down.

The description of Jonah's explanation as "a house of cards" most nearly means that the explanation:`, options: [`involved a card game he had played`, `had been built with care to last`, `fell apart at the slightest test`, `was too complicated to follow`], correctIndex: 2, explanation: `A house of cards collapses at a touch, and the next sentence shows the explanation collapsing after one question, so the image means it fell apart easily. A card game is the literal reading. "Built to last" is reversed, and the passage says the story was weak, not hard to follow.`, partNumber: 2, partTitle: 'Phrases and Figurative Language' },
  { id: 'rwc-ent-3a', question: `The developer described the old theater as "tired". The neighbors who had gathered to save it preferred the word "historic".

The neighbors' choice of the word "historic" in place of "tired" most strongly suggests that they saw the theater as:`, options: [`too old to be made safe`, `ready to be torn down`, `in need of a long rest`, `valuable for its age`], correctIndex: 3, explanation: `Both words admit that the theater is old, but "historic" makes age a reason for respect, and these neighbors want to save the building. Ready to be torn down and too old to be safe are what "tired" suggests, the developer's view. A long rest is the literal sense of "tired", which applies to people.`, partNumber: 3, partTitle: 'How Word Choice Shapes Meaning' },
  { id: 'rwc-ent-3b', question: `By the third week of the drought, the creek no longer ran through the pasture. It crept, a thin brown thread that the cattle could step across without wetting a hoof.

The author's use of the word "crept" in place of "ran" mainly emphasizes that the creek:`, options: [`had become slow and weak`, `was moving out of sight`, `had dried up altogether`, `was spreading over the field`], correctIndex: 0, explanation: `Swap "crept" for "flowed" and what is lost is the sense of slow, feeble movement, which the "thin brown thread" confirms. Dried up altogether is too strong, since a thread of water remains. Moving out of sight borrows the sneaking sense of "crept", and spreading over the field is reversed.`, partNumber: 3, partTitle: 'How Word Choice Shapes Meaning' },
]

export function generateEntranceQuiz(): EntranceQuizQuestion[] {
  return shuffleArray(questions)
}

export function getEntranceQuizParts(): { partNumber: number; partTitle: string }[] {
  return [
    { partNumber: 1, partTitle: 'Common Words, Uncommon Meanings' },
    { partNumber: 2, partTitle: 'Phrases and Figurative Language' },
    { partNumber: 3, partTitle: 'How Word Choice Shapes Meaning' },
  ]
}
