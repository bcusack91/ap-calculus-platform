/**
 * Entrance Quiz — Paired Passages & Arguments (ACT Reading)
 * 6 questions · 3 parts (2 per part)
 */

import type { EntranceQuizQuestion } from './moles-molar-mass'
import { shuffleArray } from '@/lib/shuffle-options'

const questions: EntranceQuizQuestion[] = [
  {
    id: 'rpa-ent-1a',
    question: `Passage A: School lunch should last at least forty minutes. At Garza Middle School, students get twenty, and after waiting in line many have under ten minutes to eat. Teachers there report that afternoon classes are restless and that trays come back half full. The school nurse sees a line of headaches by two o'clock. A longer lunch would mean fed students and calmer afternoons.

Passage B: A longer lunch sounds kind, but the minutes must come from somewhere. Garza's day is fixed by its bus schedule, so twenty more minutes at lunch means twenty fewer in class each day, or about sixty hours a year. The real problem is the line. Open a second serving line, and students will have time to eat within the lunch period they already have.

According to Passage B, the real cause of the students' short eating time is:`,
    options: ['the fixed schedule of the buses', 'the wait in the serving line', 'the restless afternoon classes', 'the small size of the lunchroom'],
    correctIndex: 1,
    explanation: 'Passage B says "The real problem is the line" and proposes a second serving line. The bus schedule is B\'s reason the day cannot be lengthened, not the cause of short eating time. Restless afternoon classes come from Passage A (wrong passage), and neither passage mentions the size of the lunchroom.',
    partNumber: 1,
    partTitle: 'One Passage at a Time, Then Compare',
  },
  {
    id: 'rpa-ent-1b',
    question: `Passage A: Zoos and aquariums should stop keeping octopuses. These animals solve puzzles, recognize individual keepers and escape from sealed tanks, all signs of a mind that needs more than a glass box can offer. An octopus in the sea ranges over a wide territory every night. No tank can match that, and keepers admit that a bored octopus will take its tank apart.

Passage B: Octopuses are clever, as anyone who has watched one unscrew a jar can see, and that is exactly why a good aquarium is worth having. Keepers now give them puzzles, changing scenery and live prey to hunt. Visitors who watch an octopus think its way into a locked box leave caring about an animal they once thought of as food. A bare tank is cruel; a rich one teaches.

Both authors would most likely agree that octopuses:`,
    options: ['show clear signs of intelligence', 'should never be kept in a tank', 'teach visitors to care about them', 'range widely each night in the sea'],
    correctIndex: 0,
    explanation: 'Passage A says octopuses solve puzzles and escape from tanks, and Passage B calls them "clever," so both passages support their intelligence. Ending captivity is only A\'s view, and B argues against it. Teaching visitors appears only in B, and ranging over a wide territory appears only in A; a choice backed by one passage fails an agreement question.',
    partNumber: 1,
    partTitle: 'One Passage at a Time, Then Compare',
  },
  {
    id: 'rpa-ent-2a',
    question: `Passage A: The ancient city of Tavra was abandoned around the year 900, and the cause was war. Its outer wall was rebuilt three times in its last century, each time thicker, and archaeologists have found burned houses and piles of sling stones near the gates. A city does not thicken its walls against nothing. The people of Tavra spent their final years preparing for attack.

Passage B: Tavra did fight wars, as its walls show. But cities survive wars. Mud cores drilled from the nearby lake bed show that rainfall dropped by half in the decades before 900 and stayed low for a century. The canals that fed Tavra's fields are filled with wind-blown sand, not ash. Its people were not driven out by armies. They left because nothing would grow.

Which choice best describes the relationship between the passages?`,
    options: ['B denies that Tavra was ever attacked', 'B adds new proof that war emptied the city', 'B argues that Tavra was never abandoned', 'B accepts the signs of war but names another cause'],
    correctIndex: 3,
    explanation: 'Passage B grants A\'s evidence ("Tavra did fight wars, as its walls show") and then argues that drought, not war, emptied the city, which is offering another explanation. "Denies" contradicts that opening concession. B\'s evidence points away from war, so "new proof" is reversed, and B agrees the people left.',
    partNumber: 2,
    partTitle: 'How One Author Answers the Other',
  },
  {
    id: 'rpa-ent-2b',
    question: `Passage A: Every high school student should take a class in personal finance. Graduates sign leases, take loans and open credit cards within months of leaving school, and many have never seen an interest rate explained. A single semester on budgets, debt and saving would spare them years of costly mistakes. No other course is so sure to be used.

Passage B: Students do leave school knowing too little about money. But a class taken at sixteen, years before the first loan, is mostly forgotten by the time it is needed; follow-up studies find that graduates of finance classes manage debt no better than their peers. What helps is advice at the moment of decision: a short lesson when a student actually applies for a loan or a first card.

The author of Passage B would most likely respond to Passage A's proposal by saying that the class:`,
    options: ['addresses a problem that does not exist', 'should last a full year, not a semester', 'teaches useful things at the wrong time', 'matters more than any other course'],
    correctIndex: 2,
    explanation: 'Passage B agrees students know too little about money but says a class at sixteen "is mostly forgotten by the time it is needed," and prefers a lesson at the moment of decision. So the content is right and the timing is wrong. B concedes the problem exists, never suggests a longer class, and "no other course" is Passage A\'s own claim.',
    partNumber: 2,
    partTitle: 'How One Author Answers the Other',
  },
  {
    id: 'rpa-ent-3a',
    question: `The town's new skate park opened in June and cost 310,000 dollars, most of it raised by a group of parents. It has two bowls, a row of rails and lights for evening use. It is easily the best thing the town council has done in years. On a typical Saturday about 150 skaters use it, and the police say complaints about skating downtown have dropped. Any town that cares about its young people ought to build one.

Which statement from the passage is an opinion rather than a fact?`,
    options: ['The park cost 310,000 dollars to build.', 'About 150 skaters use the park on a Saturday.', 'The park has lights for use in the evening.', 'The park is the best thing the council has done.'],
    correctIndex: 3,
    explanation: '"Best" is a judgment that no record could settle, so that statement is an opinion. The cost, the Saturday count and the lights can each be checked against a budget, a head count or a visit to the park. Picking one of those confuses a statement that might be inexact with a statement that cannot be checked at all.',
    partNumber: 3,
    partTitle: 'Arguments, Facts and Figures',
  },
  {
    id: 'rpa-ent-3b',
    question: `A basketball coach claims that the players on her team who attend more of the optional morning practices make a higher share of their free throws in games. She kept a record for four players over one season.

| Player | Morning practices attended | Free throws made in games |
|---|---|---|
| Ada | 2 | 55% |
| Bo | 9 | 64% |
| Cy | 15 | 71% |
| Di | 20 | 78% |

Do the data in the table support the coach's claim?`,
    options: ['Yes, because every player made more than half the shots', 'Yes, because the percentage rises as attendance rises', 'No, because Ada attended only two of the practices', 'No, because the table does not show how many games were won'],
    correctIndex: 1,
    explanation: 'The claim links attendance to free-throw percentage, and the table shows the two rising together: 2, 9, 15, 20 practices against 55%, 64%, 71%, 78%. Every player being above half is true but is not the comparison the claim makes. Ada\'s low attendance and low percentage fit the claim, and games won is not part of the claim at all.',
    partNumber: 3,
    partTitle: 'Arguments, Facts and Figures',
  },
]

export function generateEntranceQuiz(): EntranceQuizQuestion[] {
  return shuffleArray(questions)
}

export function getEntranceQuizParts(): { partNumber: number; partTitle: string }[] {
  return [
    { partNumber: 1, partTitle: 'One Passage at a Time, Then Compare' },
    { partNumber: 2, partTitle: 'How One Author Answers the Other' },
    { partNumber: 3, partTitle: 'Arguments, Facts and Figures' },
  ]
}
