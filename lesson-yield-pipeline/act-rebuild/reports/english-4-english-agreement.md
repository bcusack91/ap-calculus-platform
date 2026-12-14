# English 4 — Subject-Verb & Pronoun Agreement (act-english-agreement-act)

## Files written
- src/data/interactive-lessons/act-act-english-agreement-act-part1.ts (actEngAgreePart1Data, ids eag1-)
- src/data/interactive-lessons/act-act-english-agreement-act-part2.ts (actEngAgreePart2Data, ids eag2-)
- src/data/interactive-lessons/act-act-english-agreement-act-part3.ts (actEngAgreePart3Data, ids eag3-)
- src/data/entrance-quizzes/act-english-agreement-act.ts (6 questions, ids eag-ent-1a..3b)
- src/data/exit-quizzes/lesson-built/act-english-agreement-act.ts (40 items)

## Parts
1. Finding the Subject (intervening phrases; inverted order and compound subjects)
2. Group Words, Indefinite Pronouns and Pronoun Agreement (collective nouns and indefinite pronouns; pronoun-antecedent agreement, pronoun + verb pairs)
3. Clear Pronouns, Consistent Person and Pronoun Case (ambiguous/missing antecedents and person shifts; I/me, myself, who/whom)

## Teaching sections (characters)
- eag1-between 1575
- eag1-order 1672
- eag2-special 1610
- eag2-pronoun 1696
- eag3-clear 1719
- eag3-case 1727
- Total: text 9999 chars

No short opening/closing sections; each teaching section is followed by exactly two practice questions.

## Practice and pool questions (id, part, difficulty: correct option)
- eag1-q1 (part 1, practice): keeps
- eag1-q2 (part 1, practice): was
- eag1-q3 (part 1, practice): are
- eag1-q4 (part 1, practice): NO CHANGE
- eag2-q1 (part 2, practice): has
- eag2-q2 (part 2, practice): has been
- eag2-q3 (part 2, practice): it
- eag2-q4 (part 2, practice): they do
- eag3-q1 (part 3, practice): her sister
- eag3-q2 (part 3, practice): you
- eag3-q3 (part 3, practice): Jun and I
- eag3-q4 (part 3, practice): whom
- eag-pool-1 (part 1, easy): is starting
- eag-pool-2 (part 1, easy): plan to review
- eag-pool-3 (part 1, easy): NO CHANGE
- eag-pool-4 (part 1, easy): were
- eag-pool-5 (part 1, medium): suggest
- eag-pool-6 (part 1, medium): NO CHANGE
- eag-pool-7 (part 1, medium): sit
- eag-pool-8 (part 1, medium): has memorized
- eag-pool-9 (part 1, hard): NO CHANGE
- eag-pool-10 (part 1, hard): make
- eag-pool-11 (part 1, hard): were
- eag-pool-12 (part 1, hard): gives
- eag-pool-13 (part 1, hard): is
- eag-pool-14 (part 2, medium): has received
- eag-pool-15 (part 2, easy): performs
- eag-pool-16 (part 2, easy): knows
- eag-pool-17 (part 2, easy): its
- eag-pool-18 (part 2, easy): them
- eag-pool-19 (part 2, medium): they pay for themselves
- eag-pool-20 (part 2, medium): its
- eag-pool-21 (part 2, medium): NO CHANGE
- eag-pool-22 (part 2, medium): its
- eag-pool-23 (part 2, hard): it loses
- eag-pool-24 (part 2, hard): deals
- eag-pool-25 (part 2, hard): NO CHANGE
- eag-pool-26 (part 3, easy): me
- eag-pool-27 (part 3, easy): She and her brother
- eag-pool-28 (part 3, easy): who
- eag-pool-29 (part 3, easy): NO CHANGE
- eag-pool-30 (part 3, medium): the lawyer
- eag-pool-31 (part 3, medium): the clerks
- eag-pool-32 (part 3, medium): me
- eag-pool-33 (part 3, medium): NO CHANGE
- eag-pool-34 (part 3, medium): they press
- eag-pool-35 (part 3, medium): I
- eag-pool-36 (part 3, hard): whom
- eag-pool-37 (part 3, hard): NO CHANGE
- eag-pool-38 (part 3, hard): whom
- eag-pool-39 (part 3, hard): Inez
- eag-pool-40 (part 3, hard): one

## Entrance questions
- eag-ent-1a (part 1, entrance): need
- eag-ent-1b (part 1, entrance): NO CHANGE
- eag-ent-2a (part 2, entrance): was
- eag-ent-2b (part 2, entrance): its
- eag-ent-3a (part 3, entrance): me
- eag-ent-3b (part 3, entrance): they

## Pool counts
- 40 items: easy 12, medium 15, hard 13.
- By part (easy/medium/hard): part 1 = 13 (4/4/5); part 2 = 12 (4/5/3); part 3 = 15 (4/6/5).
- NO CHANGE correct: 8 of 40 pool items (1 in 5), plus 1 of 12 practice. Correct positions over practice + pool: 9 / 13 / 15 / 15.
- Copied from the old pool (act-english-grammar-act, parts 1-2): 11 items = old indices 0, 1, 2, 3, 4, 5, 7, 8, 9, 10, 11 (new pool items 1, 5, 6, 14, 9, 2, 26, 27, 36, 19, 37). New: 29.
- Changes to copied items: the old pool put the stem before the sentence ("Which choice is correct for the bracketed portion?"); these were put in the section-notes format (sentence, blank line, "Which choice is correct?"). Sentences, options, answers and explanations are unchanged. The two who/whom items had yield MEDIUM, set to HIGH (the brief allows only ULTRA_HIGH/HIGH). "Her and her brother" re-judged medium -> easy (one-step drop test). Old "Each of the volunteers" moved to part 2 (indefinite pronouns).
- Left out: old index 6 (orchestra ... [their] season), because its distractors are "it's" and "there", which belong to topic 3; a new collective-noun pronoun item (committee ... its report) replaces it.

## Scope notes
- Not taught: verb tense (topic 5), its/it's (topic 3). No distractor relies on an apostrophe form. Where verb options differ in tense as well as number (as on the real test), number alone decides.
- Singular "they" for a person is never tested either way; every pronoun-agreement item uses a thing, a group, or a clearly plural noun.
- Pool item 38 ("many of [who]") uses a comma splice silently to rule out "them"; the explanation says so in one clause.

## Verified by running code
- `npx tsx scripts/act-rebuild/check-topic.ts english 4`: ok, no ✗ and no warnings.
- Script import of all five files: section character counts, answer positions, difficulty by part, longest-correct-answer check (only 3 flagged, all NO CHANGE items against one-word options), no em dashes or exclamation marks in questions.
- generateEntranceQuiz() returns 6; generateExitQuiz() runs.
- No full tsc run (per brief).
