# English 9: English Strategy & Pacing (act-english-pacing-strategy-act)

## Files written
- src/data/interactive-lessons/act-act-english-pacing-strategy-act-part1.ts, -part2.ts, -part3.ts
- src/data/entrance-quizzes/act-english-pacing-strategy-act.ts
- src/data/exit-quizzes/lesson-built/act-english-pacing-strategy-act.ts

## Parts
1. Read in Context, Read the Choices
2. NO CHANGE and the Shortest Answer
3. Pacing and Common Traps

## Teaching sections (characters)
- eps1-context: 1626
- eps1-scan: 1610
- eps2-nochange: 1696
- eps2-shortest: 1729
- eps3-pacing: 1669
- eps3-traps: 1663
- eps3-recap: 367 (short closing recap, not counted, no questions)
- Total teaching text: 9993

## Practice questions (12)
- eps1-q1 | practice | they have
- eps1-q2 | practice | However,
- eps1-q3 | practice | finish; she
- eps1-q4 | practice | judges' decision was
- eps2-q1 | practice | NO CHANGE
- eps2-q2 | practice | was
- eps2-q3 | practice | each year
- eps2-q4 | practice | hours, so many
- eps3-q1 | practice | By six, the line reaches the corner.
- eps3-q2 | practice | drew nearly four thousand listeners
- eps3-q3 | practice | me
- eps3-q4 | practice | neighbor's dog barks

## Entrance questions (6)
- eps-ent-1a | part 1 | easy-medium | arrived
- eps-ent-1b | part 1 | easy-medium | stopped, the
- eps-ent-2a | part 2 | easy-medium | NO CHANGE
- eps-ent-2b | part 2 | easy-medium | DELETE the bracketed portion
- eps-ent-3a | part 3 | easy-medium | The valley lay far below them.
- eps-ent-3b | part 3 | easy-medium | should have

## Exit pool (41)
- eps-pool-1 | part 1 | easy | copied | They
- eps-pool-2 | part 1 | easy | copied | gathered
- eps-pool-3 | part 1 | medium | copied | As a result,
- eps-pool-4 | part 1 | medium | copied | NO CHANGE
- eps-pool-5 | part 1 | easy | copied | was
- eps-pool-6 | part 1 | medium | copied | early were
- eps-pool-7 | part 1 | medium | copied | county; crews
- eps-pool-8 | part 1 | easy | copied | its
- eps-pool-9 | part 1 | hard | copied | Having trained for months, Priya found the marathon less daunting than she had expected.
- eps-pool-10 | part 1 | medium | copied | supplies: rope,
- eps-pool-11 | part 1 | medium | copied | May, after
- eps-pool-12 | part 1 | hard | new | the student
- eps-pool-13 | part 1 | medium | new | had climbed
- eps-pool-14 | part 1 | hard | new | museum's guides carries
- eps-pool-15 | part 1 | hard | new | Yet
- eps-pool-16 | part 2 | easy | copied | NO CHANGE
- eps-pool-17 | part 2 | medium | copied | NO CHANGE
- eps-pool-18 | part 2 | easy | copied | NO CHANGE
- eps-pool-19 | part 2 | easy | copied | if
- eps-pool-20 | part 2 | easy | copied | cooperate
- eps-pool-21 | part 2 | easy | copied | DELETE the bracketed portion
- eps-pool-22 | part 2 | medium | copied | NO CHANGE
- eps-pool-23 | part 2 | hard | copied | for about six weeks
- eps-pool-24 | part 2 | hard | new | NO CHANGE
- eps-pool-25 | part 2 | hard | new | NO CHANGE
- eps-pool-26 | part 2 | medium | new | DELETE the bracketed portion
- eps-pool-27 | part 2 | medium | new | visible
- eps-pool-28 | part 2 | medium | new | and brighter than
- eps-pool-29 | part 3 | medium | copied | draws visitors from as far away as Japan and Brazil
- eps-pool-30 | part 3 | medium | copied | spanned a strait nearly a mile wide that is swept by strong currents and fog
- eps-pool-31 | part 3 | easy | copied | severely compromised
- eps-pool-32 | part 3 | medium | copied | No, because it adds a historical fact unrelated to the paragraph's focus
- eps-pool-33 | part 3 | medium | copied | No, because it gives a specific example of the garden connecting neighbors
- eps-pool-34 | part 3 | hard | copied | No, because it centers on one beekeeper's move rather than on bee signaling
- eps-pool-35 | part 3 | hard | copied | after Sentence 1
- eps-pool-36 | part 3 | medium | copied | Where boats once unloaded their catch, villagers now crew research vessels.
- eps-pool-37 | part 3 | easy | copied | My brother and I
- eps-pool-38 | part 3 | hard | new | The bell still hangs at the dock, with no ferry to ring for.
- eps-pool-39 | part 3 | hard | new | is that
- eps-pool-40 | part 3 | medium | new | No, because it breaks into this building's story with a general fact
- eps-pool-41 | part 3 | medium | new | invented

## Pool counts
- By difficulty: easy 11, medium 19, hard 11
- Part 1: 15 items (easy 4, medium 7, hard 4)
- Part 2: 13 items (easy 5, medium 5, hard 3)
- Part 3: 13 items (easy 2, medium 7, hard 4)
- Copied 28 (from old act-english-strategy-act pool, old parts 1-6), new 13
- Correct positions (pool): 8/11/11/11; NO CHANGE offered on 35 items and correct on 7

## Notes on the copied items
- Wording of sentences, options and explanations kept. Stem-first items were reordered to sentence, blank line, stem (the format in ACT-SECTION-NOTES); "The following sentence appears" became "This sentence appears"; "DELETE the underlined portion." became "DELETE the bracketed portion".
- Difficulty re-judged: old They item medium to easy; formal-tone item medium to easy; harbor-festival goal item hard to medium. Two items tagged MEDIUM yield (beekeeper essay goal, cannery conclusion) set to HIGH, since the brief allows only ULTRA_HIGH or HIGH.
- Left out from old parts 1-6: either/or NO CHANGE and In contrast NO CHANGE (to keep NO CHANGE near one in five), tour guide agreement (duplicate skill). Old part 7 was not in src and was not used.

## Verified by running code
- npx tsx scripts/act-rebuild/check-topic.ts english 9: ok, no problems and no warnings (text 9993 chars, 12 practice, 6 entrance, 41 pool).
- All five files import under tsx; generateExitQuiz() returns 10 items.
- The pool file was assembled by a one-off script that imported the old pool, so copied wording is exact.

## Unsure
- Lesson states NO CHANGE is right "roughly one time in four or five" and gives a 25-questions-at-17-minutes checkpoint; both are teaching guidance, not official ACT figures.
- Part 3 pool has only 2 easy items (11 easy overall).
- The lesson does not state how many passages the section has.
