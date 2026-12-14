/**
 * Entrance Quiz — Subject-Verb & Pronoun Agreement (ACT English)
 * 6 questions · 3 parts (2 per part)
 */
import type { EntranceQuizQuestion } from './moles-molar-mass'
import { shuffleArray } from '@/lib/shuffle-options'
const questions: EntranceQuizQuestion[] = [
  { id: 'eag-ent-1a', question: 'The boxes of old photographs in the attic [needs] to be sorted before the move.\n\nWhich choice is correct?', options: ['NO CHANGE', 'need', 'has needed', 'is needing'], correctIndex: 1, explanation: 'Cross out "of old photographs in the attic" and the subject is "boxes," which is plural, so the verb is "need." "Needs," "has needed" and "is needing" are singular forms that agree with "attic," the noun next to the verb, instead of the subject.', partNumber: 1, partTitle: 'Finding the Subject' },
  { id: 'eag-ent-1b', question: 'Here [are] the keys to the storage room and the list of supplies you asked for.\n\nWhich choice is correct?', options: ['NO CHANGE', 'is', 'was', 'has been'], correctIndex: 0, explanation: '"Here" is not the subject. The subject comes after the verb: "the keys ... and the list," two things joined by "and," so the plural "are" is already correct. "Is," "was" and "has been" are singular; they come from treating "Here" as the subject or from looking only at "room."', partNumber: 1, partTitle: 'Finding the Subject' },
  { id: 'eag-ent-2a', question: 'Everyone on the two debate teams [were] given a copy of the rules.\n\nWhich choice is correct?', options: ['NO CHANGE', 'are', 'was', 'have been'], correctIndex: 2, explanation: '"Everyone" ends in -one and is always singular, so the verb is "was." "On the two debate teams" is a phrase in the way. "Were," "are" and "have been" are plural forms that agree with "teams" or with the feeling that "everyone" means many people.', partNumber: 2, partTitle: 'Group Words, Indefinite Pronouns and Pronoun Agreement' },
  { id: 'eag-ent-2b', question: 'The city council will hold [their] final meeting of the year on Thursday.\n\nWhich choice is correct?', options: ['NO CHANGE', 'those', 'our', 'its'], correctIndex: 3, explanation: '"Council" is a collective noun, one group, so the pronoun that stands for it is the singular "its." "Their" and "those" are plural, the usual slip with a group word. "Our" shifts to first person, though the sentence is not about the writer.', partNumber: 2, partTitle: 'Group Words, Indefinite Pronouns and Pronoun Agreement' },
  { id: 'eag-ent-3a', question: 'My aunt taught my brother and [I] how to bake bread.\n\nWhich choice is correct?', options: ['NO CHANGE', 'we', 'me', 'myself'], correctIndex: 2, explanation: 'Drop "my brother and": "My aunt taught me" is right and "My aunt taught I" is wrong, so the object form "me" is needed. "I" and "we" are subject forms. "Myself" can only point back to a subject "I," and the subject here is "My aunt."', partNumber: 3, partTitle: 'Clear Pronouns, Consistent Person and Pronoun Case' },
  { id: 'eag-ent-3b', question: 'When students finish the exam early, [you] may read quietly at their desks.\n\nWhich choice is correct?', options: ['NO CHANGE', 'one', 'we', 'they'], correctIndex: 3, explanation: 'The sentence is about "students" and ends with "their desks," so the pronoun must be third person plural: "they." "You" and "we" shift the sentence to second or first person, and "one" is singular and does not match "their."', partNumber: 3, partTitle: 'Clear Pronouns, Consistent Person and Pronoun Case' },
]
export function generateEntranceQuiz(): EntranceQuizQuestion[] {
  return shuffleArray(questions)
}
export function getEntranceQuizParts(): { partNumber: number; partTitle: string }[] {
  return [
    { partNumber: 1, partTitle: 'Finding the Subject' },
    { partNumber: 2, partTitle: 'Group Words, Indefinite Pronouns and Pronoun Agreement' },
    { partNumber: 3, partTitle: 'Clear Pronouns, Consistent Person and Pronoun Case' },
  ]
}
