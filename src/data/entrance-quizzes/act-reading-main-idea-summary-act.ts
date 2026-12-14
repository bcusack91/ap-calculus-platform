/**
 * Entrance Quiz — Main Ideas & Summaries (ACT Reading)
 * 6 questions · 3 parts (2 per part)
 */

import type { EntranceQuizQuestion } from './moles-molar-mass'
import { shuffleArray } from '@/lib/shuffle-options'

const questions: EntranceQuizQuestion[] = [
  {
    id: 'rmi-ent-1a',
    question: `Agave plants in the deserts of Mexico open their flowers at night, when few insects are flying. Long-nosed bats visit the flowers to drink nectar and carry pollen from plant to plant on their fur. Without the bats, most wild agaves would set very little seed. Farmers who harvest agave before it flowers leave the bats with less to eat, and bat numbers have dropped where such farms are common.

The main idea of the passage is that:`,
    options: [
      `agave farmers harvest their plants before the flowers can open.`,
      `wild agaves and long-nosed bats depend closely on each other.`,
      `desert plants survive by opening their flowers only at night.`,
      `bats are the most important pollinators of the world's crops.`,
    ],
    correctIndex: 1,
    explanation: `The passage shows both directions: agaves need the bats to set seed, and the bats lose food when agaves are cut before flowering. The harvest timing is one detail (too narrow). The claims about desert plants in general and about the world's crops are too broad for a passage about one plant and one kind of bat.`,
    partNumber: 1,
    partTitle: 'The Main Idea of a Passage',
  },
  {
    id: 'rmi-ent-1b',
    question: `It is often said that a goldfish forgets everything within three seconds. The claim is repeated in jokes and cartoons, but it does not survive testing. In one classroom experiment, goldfish learned to swim to a corner of the tank when a light came on, because food arrived there. After a month with no lessons, the light came on again, and the fish went straight to the corner.

The main point of the passage is that goldfish:`,
    options: [
      `forget whatever they have learned within about three seconds.`,
      `can be taught to swim toward a light in a classroom tank.`,
      `are more intelligent than most other animals kept as pets.`,
      `remember what they learn far longer than people assume.`,
    ],
    correctIndex: 3,
    explanation: `The passage states the common belief and turns on "but it does not survive testing"; the experiment then shows a memory lasting a month. The three-second claim is reversed, since it is the belief being corrected. Learning to swim toward a light is one step of the experiment (too narrow), and no other pets are mentioned.`,
    partNumber: 1,
    partTitle: 'The Main Idea of a Passage',
  },
  {
    id: 'rmi-ent-2a',
    question: `For a century, the lamp at Gull Point was tended by a keeper who climbed ninety steps each evening to light it and each dawn to put it out.

In 1978 an automatic lamp replaced the keeper. It switches itself on at dusk and reports its own faults by radio. No one has lived at the station since, and the keeper's house is now a small museum.

The main idea of the second paragraph is that:`,
    options: [
      `an automatic lamp ended the need for a keeper at the station.`,
      `a keeper once climbed ninety steps twice a day to tend the lamp.`,
      `the automatic lamp reports its own faults to the shore by radio.`,
      `modern ships no longer need lighthouses in order to find a harbor.`,
    ],
    correctIndex: 0,
    explanation: `The second paragraph is about what automation changed: the lamp runs itself, so nobody lives there. The keeper's climb is true but belongs to the first paragraph, so it was not asked. The radio reports are one detail (too narrow), and the passage never says ships have stopped needing the light.`,
    partNumber: 2,
    partTitle: 'Paragraphs and Summaries',
  },
  {
    id: 'rmi-ent-2b',
    question: `In 2015 a librarian in Harlow set a shoebox of seed packets on the front desk and invited patrons to take some. The only rule was to bring back seeds from whatever grew. By the third year the collection filled an old card catalog, and gardeners were returning varieties the library had never stocked. Today four neighboring towns run seed collections modeled on Harlow's.

Which of the following best summarizes the passage?`,
    options: [
      `A librarian in Harlow set out a shoebox of seed packets for patrons.`,
      `Gardeners returned seed varieties that the library had never stocked.`,
      `A small seed-lending experiment grew and spread to other towns.`,
      `Every public library should lend seeds and tools as well as books.`,
    ],
    correctIndex: 2,
    explanation: `A summary carries the beginning, middle and end: a shoebox of seeds, a collection that outgrew it, and four towns copying the idea. The shoebox alone is only the start (incomplete), the returned varieties are one detail, and the recommendation about every library is added; the passage gives no advice.`,
    partNumber: 2,
    partTitle: 'Paragraphs and Summaries',
  },
  {
    id: 'rmi-ent-3a',
    question: `Grandpa held the phone at arm's length, as he would a fish he was unsure of. "Press the green one," Lucy said, for the fourth time, and kept her voice level. He pressed it. Her aunt's face filled the screen, and he nearly dropped the thing. Lucy remembered him running beside her bicycle, one hand on the seat, saying "again" as many times as it took. "Again," she said, and showed him how to hang up.

The passage mainly focuses on:`,
    options: [
      `the difficulty of placing a call on a phone with a small screen.`,
      `Lucy's embarrassment at her grandfather's repeated mistakes.`,
      `an aunt's surprise at receiving a call from her own father.`,
      `Lucy's patience in teaching the man who once taught her.`,
    ],
    correctIndex: 3,
    explanation: `Lucy keeps her voice level on the fourth try, remembers her grandfather's patience with the bicycle, and repeats his word "again." Those details point to her patience and to the reversal of who teaches whom. She shows no embarrassment (contradicted), the aunt's reaction is never described, and the phone is the surface topic.`,
    partNumber: 3,
    partTitle: 'Focus and Theme in Literary Narrative',
  },
  {
    id: 'rmi-ent-3b',
    question: `Marcus was sent to weed Mrs. Adeyemi's garden as payment for the window his baseball had broken. The first week he pulled weeds as slowly as he dared. The second week he noticed that the beans he had cleared were climbing their poles. By the fourth week the window was paid for, and nobody had asked him to come back. He was there on Saturday anyway, tying up the tomatoes.

Which of the following best states a central theme of the passage?`,
    options: [
      `Children should always pay for any damage that they cause.`,
      `Work begun unwillingly can turn into a source of pride.`,
      `Gardens need to be weeded every week through the summer.`,
      `Good neighbors forgive one another's mistakes quickly.`,
    ],
    correctIndex: 1,
    explanation: `Marcus starts by working as slowly as he can and ends by returning when no one requires it, because he has come to care about what he tended. Stated without the names, that is reluctant work becoming something valued. The rule about paying for damage is a sweeping moral the ending goes beyond, weekly weeding is a plot detail, and the story does not show anyone forgiving anyone.`,
    partNumber: 3,
    partTitle: 'Focus and Theme in Literary Narrative',
  },
]

export function generateEntranceQuiz(): EntranceQuizQuestion[] {
  return shuffleArray(questions)
}

export function getEntranceQuizParts(): { partNumber: number; partTitle: string }[] {
  return [
    { partNumber: 1, partTitle: 'The Main Idea of a Passage' },
    { partNumber: 2, partTitle: 'Paragraphs and Summaries' },
    { partNumber: 3, partTitle: 'Focus and Theme in Literary Narrative' },
  ]
}
