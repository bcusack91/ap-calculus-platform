/**
 * Entrance Quiz — Purpose, Tone & Point of View (ACT Reading)
 * 6 questions · 3 parts (2 per part)
 */

import type { EntranceQuizQuestion } from './moles-molar-mass'
import { shuffleArray } from '@/lib/shuffle-options'

const questions: EntranceQuizQuestion[] = [
  {
    id: 'rpt-ent-1a',
    question: `Sourdough bread rises without packaged yeast. A baker mixes flour and water and leaves the jar loosely covered for several days. Wild yeast and bacteria, which live on the grain and in the air, settle in and begin to feed on the flour. The yeast gives off the gas that makes the dough rise, and the bacteria produce the acids that give the bread its sour taste.

The main purpose of the passage is to:`,
    options: [
      `persuade readers to start baking their own bread.`,
      `explain what makes sourdough rise and taste sour.`,
      `recount the story of one baker's first sourdough.`,
      `compare sourdough with breads from other regions.`,
    ],
    correctIndex: 1,
    explanation: `The passage describes a process in neutral language and ends on its two results, the rise and the sour taste, so it explains. Nothing urges the reader to bake, so "persuade" is the wrong verb. No particular baker's story is told and no other breads appear, so those two choices are unsupported.`,
    partNumber: 1,
    partTitle: 'Why the Author Wrote It',
  },
  {
    id: 'rpt-ent-1b',
    question: `Old maps were often wrong in ways that lasted. In 1640 a mapmaker drew the Sorrel Peninsula as an island. Travelers walked overland to it and reported the error, yet the island kept appearing on new maps for more than a century. Mapmakers, it seems, copied one another far more often than they checked the coast.

The author most likely mentions the Sorrel Peninsula in order to:`,
    options: [
      `prove that early travelers were careless observers.`,
      `explain how maps were printed in the 1600s.`,
      `give an example of a map error that lasted.`,
      `show that the coastline has changed since 1640.`,
    ],
    correctIndex: 2,
    explanation: `The first sentence makes the claim (maps were "wrong in ways that lasted") and the peninsula is the concrete case that backs it up. The travelers reported the error correctly, so calling them careless is contradicted. Printing methods and a changing coastline are never mentioned.`,
    partNumber: 1,
    partTitle: 'Why the Author Wrote It',
  },
  {
    id: 'rpt-ent-2a',
    question: `The so-called express train from Dunmore covers forty miles in just under three hours, pausing at every station and, it sometimes seems, at several places where no station exists. Passengers are advised to bring a book. A long one.

The author's tone toward the train is best described as:`,
    options: [
      `enthusiastic praise`,
      `serious alarm`,
      `plain neutrality`,
      `dry mockery`,
    ],
    correctIndex: 3,
    explanation: `"So-called express" and the advice to bring a long book make fun of the train's slowness in an understated way, so the tone is dry mockery. Praise has the wrong direction. Nothing suggests danger, so alarm is too strong, and "so-called" is a charged word that a neutral report would not use.`,
    partNumber: 2,
    partTitle: 'Tone and Attitude',
  },
  {
    id: 'rpt-ent-2b',
    question: `The new library is handsome, and its reading room, with a window the height of three floors, is the best public space the town has built in fifty years. I only wish the architects had remembered the books. The shelves hold a third of what the old building did, and the rest of the collection now sits in a warehouse across the river.

The author's attitude toward the new library is best described as:`,
    options: [
      `admiring, with one serious reservation`,
      `hostile, with no praise for any part`,
      `delighted, with nothing to criticize`,
      `uninterested in how the building works`,
    ],
    correctIndex: 0,
    explanation: `The author praises the building ("handsome," "the best public space") and then turns at "I only wish" to one complaint, the lack of shelf space, so both halves of "admiring, with one serious reservation" fit. "Hostile" ignores the praise and "delighted" ignores the complaint. An author who counts the shelves is not uninterested.`,
    partNumber: 2,
    partTitle: 'Tone and Attitude',
  },
  {
    id: 'rpt-ent-3a',
    question: `When I was seven, my aunt Odile's garden seemed to me a jungle, and I was sure that tigers lived behind the bean poles. I went back last spring. The garden is the size of a parking space, and the bean poles come up to my shoulder. I stood there a long time anyway.

As a child, the narrator regarded the garden as:`,
    options: [
      `a small and ordinary yard.`,
      `a chore to be avoided.`,
      `a vast and thrilling place.`,
      `a sad reminder of the past.`,
    ],
    correctIndex: 2,
    explanation: `The question names the narrator as a child, and "a jungle" with tigers behind the bean poles shows a place that felt huge and exciting. "Small and ordinary" is closer to what the adult narrator sees, so it answers for the wrong time. Nothing mentions chores, and a seven-year-old has no past garden to be reminded of.`,
    partNumber: 3,
    partTitle: 'Whose View Is It?',
  },
  {
    id: 'rpt-ent-3b',
    question: `Many coaches insist that young athletes should choose one sport early and train at it all year. Studies of professional players tell a different story: most played several sports as children and specialized late. Early specialists were also injured more often. Variety, not an early start, seems to build lasting skill.

Which statement best expresses the author's own view?`,
    options: [
      `Young athletes should pick one sport early.`,
      `Playing several sports builds lasting skill.`,
      `Professional players train far too much.`,
      `Coaches know little about injuries.`,
    ],
    correctIndex: 1,
    explanation: `"Many coaches insist" tags the first sentence as a reported view, and "tell a different story" turns to the author, whose last sentence favors variety. Picking one sport early is the coaches' view, not the author's. The passage says nothing about professionals training too much, and it never judges what coaches know about injuries.`,
    partNumber: 3,
    partTitle: 'Whose View Is It?',
  },
]

export function generateEntranceQuiz(): EntranceQuizQuestion[] {
  return shuffleArray(questions)
}

export function getEntranceQuizParts(): { partNumber: number; partTitle: string }[] {
  return [
    { partNumber: 1, partTitle: 'Why the Author Wrote It' },
    { partNumber: 2, partTitle: 'Tone and Attitude' },
    { partNumber: 3, partTitle: 'Whose View Is It?' },
  ]
}
