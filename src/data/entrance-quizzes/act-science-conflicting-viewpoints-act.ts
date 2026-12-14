/**
 * Entrance Quiz: Conflicting Viewpoints (ACT Science)
 * 6 questions · 3 parts (2 per part)
 */

import type { EntranceQuizQuestion } from './moles-molar-mass'
import { shuffleArray } from '@/lib/shuffle-options'

const BALLOON = `A helium balloon tied with a tight knot floats against the ceiling in the evening. By the next morning it is smaller and lies on the floor.

Student 1: Helium atoms are tiny, and they slowly slip out through the thin rubber even though the knot is tight. With less helium inside, the balloon shrinks. A smaller balloon gives less lift, and by morning the lift is too small to hold up the rubber and string.

Student 2: No helium escapes. The room cooled overnight, and a gas takes up less space when it is cold, so the balloon shrank. A smaller balloon gives less lift, and by morning the lift is too small. Warming the room would send the balloon back to the ceiling.`

const ANTS = `Ants of one species walk in a narrow line between their nest and a food source.

Student 1: The first ants to find the food lay a trail of scent on the ground as they return to the nest. Every later ant follows the scent with its antennae and adds to it. The ants do not need to see one another, and they would keep to the line in total darkness.

Student 2: There is no scent trail. Each ant watches the ant in front of it and walks where that ant walks, so the line holds together by sight. In total darkness, or with a wide gap between ants, the line would break up.`

const MOLD = `Slices of the same loaf of bread grow mold sooner in a kitchen cupboard than on the kitchen table.

Student 1: Darkness is the cause. Mold grows faster where no light falls on it, and light slows it down. The cupboard is dark and the table is lit for most of the day. The dampness of the air makes no difference to how soon the mold appears.

Student 2: Dampness is the cause. The air in the closed cupboard is more humid than the air in the open kitchen, and mold grows faster the damper the bread stays. Light makes no difference: damp bread would grow mold just as soon in bright light.`

const questions: EntranceQuizQuestion[] = [
  { id: 'scv-ent-1a', question: `${BALLOON}

According to Student 1, the balloon is smaller the next morning because:`, options: ['the helium inside it cooled and took up less space', 'helium slipped out through the rubber', 'the knot came loose and let the gas out', 'the rubber tightened in the colder room'], correctIndex: 1, explanation: 'Student 1 says helium atoms slowly slip out through the thin rubber, leaving less gas inside. Helium cooling and taking up less space is Student 2\'s cause, a correct statement of the wrong view. Both students describe a tight knot, and neither says the rubber itself tightened.', partNumber: 1, partTitle: 'Mapping Each Viewpoint' },
  { id: 'scv-ent-1b', question: `${BALLOON}

Both students would most likely agree that:`, options: ['helium leaked out of the balloon overnight', 'the room became colder during the night', 'warming the room would lift the balloon again', 'a smaller balloon gives less lift'], correctIndex: 3, explanation: 'Both paragraphs contain the same step: the balloon shrank, and a smaller balloon gives less lift. Leaking helium is Student 1\'s cause, which Student 2 denies. The colder room and the balloon rising again when warmed belong to Student 2 alone, and Student 1 never mentions them.', partNumber: 1, partTitle: 'Mapping Each Viewpoint' },
  { id: 'scv-ent-2a', question: `${ANTS}

A researcher wipes a strip of ground across the line with alcohol, which removes scents. Ants reaching the strip stop and wander, although other ants are in plain view just beyond it. This finding:`, options: ['supports Student 1 and weakens Student 2', 'supports Student 2 and weakens Student 1', 'supports both students equally', 'is irrelevant to both students'], correctIndex: 0, explanation: 'Student 1 expects the ants to lose the line where the scent is gone, which is what happened. Student 2 expects ants to follow the ants they can see, yet they wandered with other ants in plain view, so that view is contradicted. Because the finding fits one view and contradicts the other, it is neither equal support nor irrelevant.', partNumber: 2, partTitle: 'Testing Views Against New Evidence' },
  { id: 'scv-ent-2b', question: `${ANTS}

Which finding would support Student 2's view but not Student 1's view?`, options: ['Ants walk in a line between the nest and the food.', 'Ants follow a line of ant scent painted on paper.', 'Ants placed in total darkness wander off the line.', 'Ants in the line carry bits of food to the nest.'], correctIndex: 2, explanation: 'Student 2 says the line would break up in darkness, and Student 1 says the ants would keep to it, so ants wandering in the dark fit Student 2 and contradict Student 1. Ants walking in a line is the shared observation. Following painted scent supports Student 1 instead, and carrying food is something neither view mentions.', partNumber: 2, partTitle: 'Testing Views Against New Evidence' },
  { id: 'scv-ent-3a', question: `${MOLD}

A slice is kept on the table, in the light, inside a clear box that holds air as humid as the air in the cupboard. Based on Student 2's explanation, mold would most likely appear on this slice:`, options: ['later than in the cupboard, since the slice is in the light', 'about as soon as in the cupboard, since the air is as humid', 'later than in the cupboard, since the box is on the table', 'sooner than in the cupboard, since light speeds up mold'], correctIndex: 1, explanation: 'Student 2\'s cause is damp air, and the box is as humid as the cupboard, so the cause is unchanged and the mold should appear about as soon. Later mold because of the light is Student 1\'s prediction. The table matters to Student 2 only through its drier air, and no one says light speeds mold up.', partNumber: 3, partTitle: 'Predictions and Assumptions' },
  { id: 'scv-ent-3b', question: `${MOLD}

A slice kept in a dark box of very dry air grows no mold for three weeks, while a slice from the same loaf left on the lit kitchen table grows mold within one week. Does this finding weaken Student 1's view?`, options: ['No, because Student 1 says light slows the growth of mold.', 'No, because Student 1 says dampness makes no difference.', 'Yes, because Student 1 says damp air is what speeds up mold.', 'Yes, because Student 1 says darkness is what speeds up mold.'], correctIndex: 3, explanation: 'Student 1 says darkness alone makes mold grow sooner, so a slice in the dark that stays clean for three weeks while a slice in the light molds within one week contradicts the view: yes. The other Yes gives Student 2\'s cause, damp air, as if it were Student 1\'s. Both No reasons are things Student 1 says, but if light slowed mold and dampness made no difference, the dark slice should have molded before the lit one, so they do not rescue the view.', partNumber: 3, partTitle: 'Predictions and Assumptions' },
]

export function generateEntranceQuiz(): EntranceQuizQuestion[] {
  return shuffleArray(questions)
}

export function getEntranceQuizParts(): { partNumber: number; partTitle: string }[] {
  return [
    { partNumber: 1, partTitle: 'Mapping Each Viewpoint' },
    { partNumber: 2, partTitle: 'Testing Views Against New Evidence' },
    { partNumber: 3, partTitle: 'Predictions and Assumptions' },
  ]
}
