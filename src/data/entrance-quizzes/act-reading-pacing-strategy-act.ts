/**
 * Entrance Quiz — Reading Strategy & Pacing (ACT)
 * 6 questions · 3 parts (2 per part)
 */

import type { EntranceQuizQuestion } from './moles-molar-mass'
import { shuffleArray } from '@/lib/shuffle-options'

const questions: EntranceQuizQuestion[] = [
  {
    id: 'rps-ent-1a',
    question: `Every spring, the river Asker floods the fields around the village of Dunmere.

Farmers there once saw the flood as a disaster and built walls of earth to hold it back.

Their grandchildren have taken the walls down. The flood leaves a layer of rich mud, and the fields that receive it need far less fertilizer.

The main idea of the passage is that the people of Dunmere:`,
    options: [
      `built earth walls to hold back the river in spring.`,
      `have come to see the yearly flood as a benefit.`,
      `use less fertilizer than farmers in other villages.`,
      `suffer a disaster each time the river floods.`,
    ],
    correctIndex: 1,
    explanation: `Note each paragraph's job: the flood comes, farmers once fought it, their grandchildren welcome it. The answer must cover that change of view. The earth walls are one detail from the middle paragraph (too narrow). Other villages are never mentioned (unsupported), and the last paragraph contradicts the idea that the flood is still a disaster.`,
    partNumber: 1,
    partTitle: 'Plan the Forty Minutes',
  },
  {
    id: 'rps-ent-1b',
    question: `Coach Brandt read the lineup aloud. When she reached the last name and it was not his, Eli bent down and retied a shoe that was already tied. "Good," he said to the floor. "I wanted a rest anyway." He did not look up until the others had jogged onto the field.

Eli's statement "I wanted a rest anyway" most strongly suggests that he is:`,
    options: [
      `relieved to be left out of the game.`,
      `tired after the last hard practice.`,
      `angry at the players who were chosen.`,
      `hiding how disappointed he feels.`,
    ],
    correctIndex: 3,
    explanation: `Read the sentences around the quote. He reties a shoe that is already tied, speaks to the floor, and will not look up: these are the actions of someone covering a hurt. Relief and tiredness fit the quoted words alone but are contradicted by those actions. Nothing in the passage shows anger at his teammates (unsupported).`,
    partNumber: 1,
    partTitle: 'Plan the Forty Minutes',
  },
  {
    id: 'rps-ent-2a',
    question: `The town of Vesper built its clock tower in 1880. For years the clock kept poor time because the tower swayed slightly in the wind, which disturbed the pendulum. In 1902 a local watchmaker, Hugo Lind, hung the works from springs, and the clock has needed only small corrections since.

According to the passage, the clock at first kept poor time because:`,
    options: [
      `the tower moved in the wind.`,
      `the works hung from springs.`,
      `the town lacked a watchmaker.`,
      `it needed small corrections.`,
    ],
    correctIndex: 0,
    explanation: `Go back to "kept poor time" and read the whole sentence: "because the tower swayed slightly in the wind." The springs were the cure, added in 1902, and the small corrections describe the clock after the cure; both are true but not asked. The passage names a local watchmaker, so a lack of one is contradicted.`,
    partNumber: 2,
    partTitle: 'Go Back to the Text',
  },
  {
    id: 'rps-ent-2b',
    question: `A cork oak is not cut down to harvest its cork. Workers strip the outer bark by hand with a short axe, taking care not to cut the living layer beneath. The bark grows back, and the same tree can be stripped again about every nine years. A cork oak may live for two centuries.

The passage states all of the following about cork oaks EXCEPT that they:`,
    options: [
      `can be harvested more than once.`,
      `are stripped of their bark by hand.`,
      `grow mainly in warm, dry regions.`,
      `may live for about two hundred years.`,
    ],
    correctIndex: 2,
    explanation: `Check each choice against the passage. Harvested more than once: yes, "stripped again about every nine years." By hand: yes. Two hundred years: yes, "two centuries." Where cork oaks grow is never stated. It may be true in real life, but the answer to an EXCEPT question is the one choice the passage does not give.`,
    partNumber: 2,
    partTitle: 'Go Back to the Text',
  },
  {
    id: 'rps-ent-3a',
    question: `A survey of 300 riders on the Harlow bus line found that about half would ride more often if buses came every ten minutes instead of every twenty. A smaller group, about one in five, said that lower fares mattered more to them than shorter waits.

Which statement is supported by the passage?`,
    options: [
      `Most riders care more about fares than about waits.`,
      `All riders want the buses to come twice as often.`,
      `Shorter waits would double the number of riders.`,
      `About half of riders would ride more with shorter waits.`,
    ],
    correctIndex: 3,
    explanation: `Test one word in each choice. "Most" fails: only one in five put fares first. "All" fails: about half wanted more frequent buses. "Double" fails: the survey reports who would ride more often, not how many riders there would be. Those three are extreme or unsupported on a single word, and "about half" matches the passage exactly.`,
    partNumber: 3,
    partTitle: 'Eliminate, Then Finish',
  },
  {
    id: 'rps-ent-3b',
    question: `The Ostrand Prize for bridge design was first given in 1934. Its youngest winner, Petra Havel, was 26 when she won in 1958 for a footbridge only 40 meters long. The longest winning bridge, at 1,900 meters, took the prize in 1987. The prize was last given in 2003.

According to the passage, Petra Havel won the prize in:`,
    options: [`1934`, `1958`, `1987`, `2003`],
    correctIndex: 1,
    explanation: `Scan for the name "Petra Havel" and read that sentence: she "won in 1958." 1934 is the first year the prize was given, the first year a rushed eye meets. 1987 belongs to the longest bridge and 2003 to the final award. All three are in the passage but answer other questions (true but not asked).`,
    partNumber: 3,
    partTitle: 'Eliminate, Then Finish',
  },
]

export function generateEntranceQuiz(): EntranceQuizQuestion[] {
  return shuffleArray(questions)
}

export function getEntranceQuizParts(): { partNumber: number; partTitle: string }[] {
  return [
    { partNumber: 1, partTitle: 'Plan the Forty Minutes' },
    { partNumber: 2, partTitle: 'Go Back to the Text' },
    { partNumber: 3, partTitle: 'Eliminate, Then Finish' },
  ]
}
