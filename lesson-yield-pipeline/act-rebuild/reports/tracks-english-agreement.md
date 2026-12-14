# Tracks report: english-agreement (Subject-Verb & Pronoun Agreement), section english, n = 4

Regular slug `act-english-agreement-act`; twins `act-english-agreement-foundations-act` and `act-english-agreement-thirty-plus-act`. Id prefix `eag`.

Files:
- src/data/interactive-lessons/act-act-english-agreement-foundations-act-part1.ts
- src/data/interactive-lessons/act-act-english-agreement-foundations-act-part2.ts
- src/data/interactive-lessons/act-act-english-agreement-thirty-plus-act-part1.ts
- src/data/interactive-lessons/act-act-english-agreement-thirty-plus-act-part2.ts
- src/data/interactive-lessons/act-act-english-agreement-thirty-plus-act-part3.ts

Gate: `npx tsx scripts/act-rebuild/check-tracks.ts english 4` → `ok english 4 english-agreement: 20 practice questions`, no ✗.

## Foundations (2 parts)

| Part | Title | Teaching section | Chars |
|---|---|---|---|
| 1 | Matching the Verb to Its Subject | eagf1-teach | 2,542 |
| 2 | Matching Pronouns | eagf2-teach | 2,262 |

Pool EASY item types covered (12 easy items in the pool):
- Part 1 (subject-verb): prepositional phrase in the way, singular subject (pool "stack of ... books [are]") and plural subject with NO CHANGE (pool "players on the junior hockey team [practice]"); compound subject with "and" (pool "coach and her assistant [plans]"); "there" is never the subject (pool "There [was] only two trains"); collective noun is singular (pool "marching band [perform]"); -one/-body words are singular (pool "No one in the three hiking groups [know]"). Worked examples: phrase in the way, "and"; trap: nearest noun is not the subject.
- Part 2 (pronouns): it/its for one thing (pool "oak tree ... [their] leaves"); they/them for more than one (pool "runners ... told [it]"); object form after a verb or preposition, drop test (pool "to Malik and [I]"); subject form in a compound subject (pool "[Her and her brother]"); who for people (pool "neighbor [which] waters"); consistent "you" (pool "If you want ... [you]"). Worked examples: its, drop test (me), plus a short who example; trap: "myself"/"I" chosen to sound polite.

Practice questions (all easy):

| Id | Correct option text | Type |
|---|---|---|
| eagf1-q1 | is | phrase in the way ("jar of cookies") |
| eagf1-q2 | walk | compound subject with "and" |
| eagf1-q3 | are | "There" + plural subject |
| eagf1-q4 | NO CHANGE (has) | -body word singular ("Nobody on the two buses") |
| eagf2-q1 | its | singular antecedent (bakery) |
| eagf2-q2 | NO CHANGE (them) | plural antecedent (puppies) |
| eagf2-q3 | He and his dad | subject case, drop test |
| eagf2-q4 | you | consistent second person |

Correct positions: 1, 3, 2, 0, 3, 0, 2, 1 (NO CHANGE right 2 of 8).

Not practiced (taught only): collective noun + verb (part 1, taught with the "it" swap test), who/which (part 2, taught with a worked line). Eight question slots for twelve easy item types.

## 30+ (3 parts)

| Part | Title | Teaching sections (chars) |
|---|---|---|
| 1 | Long Subjects and Far Verbs | eagt1-long 1,737; eagt1-order 1,575 |
| 2 | Indefinite Pronouns and Distant Antecedents | eagt2-indefinite 1,754; eagt2-reference 1,590 |
| 3 | Hard Who/Whom, Unclear Pronouns and Consistent Person | eagt3-case 1,634; eagt3-reference 1,536 |

Total teaching text: 9,826 characters.

Pool HARD item types covered (13 hard items in the pool):
- Part 1: add-on phrase plus long prepositional phrase (pool "collection of letters ..., along with ... maps, [is]"); hidden compound "and" in a long subject (pool "height of the waves and the speed of the wind [makes]"); second verb of a compound predicate (pool "row ... blocks the wind and [give]"); inverted order after a long place phrase (pool "Among the papers ... [was] three letters"); either/or with a clause on the nearer subject (pool "Either the park rangers or the volunteer who leads ... [are]").
- Part 2: indefinite pronoun with a clause holding its own correct verb (pool "Each of the essays that the editors have chosen ... [deal]"); plural indefinite with a singular interrupter (pool "Both of the committee's reports, each of which runs ..., [recommend]"); pronoun + verb pair with antecedent in the previous sentence, outside-bracket clues (pool "coral reef ... [they lose] much of its color").
- Part 3: object "whom" with a long subject in the clause (pool "archaeologist [who] the museum hired"); inserted clause keeps "who" (pool "student [who] the judges believe wrote"); "of whom" vs the comma-splice "them" (pool "many of [who]"); ambiguous pronoun where only one name fits the action (pool "Rosa lent her cousin Inez ... [she] returned it"); consistent "one" (pool "One cannot master the cello ... [they]").

Practice questions (all hard):

| Id | Correct option text | Type |
|---|---|---|
| eagt1-q1 | convince | hidden compound "and" under two "of" phrases |
| eagt1-q2 | shapes | add-on phrase + third verb of a compound predicate |
| eagt1-q3 | NO CHANGE (live) | inverted order after a long place phrase |
| eagt1-q4 | walks | either/or, clause on the nearer subject |
| eagt2-q1 | crosses | "Neither of" + clause with its own plural verb |
| eagt2-q2 | survive | "Few of" + singular interrupter ("one of which") |
| eagt2-q3 | it moves | collective antecedent a sentence back; outside "its" belongs to another noun |
| eagt2-q4 | they have | compound antecedent a sentence back, pronoun + verb pair |
| eagt3-q1 | whom | "two of whom" vs comma-splice "them" |
| eagt3-q2 | NO CHANGE (whom) | object whom with a long subject in the clause |
| eagt3-q3 | Dana Ruiz | ambiguous "she", both names offered, logic decides |
| eagt3-q4 | one learns | consistent "one" with "one's" clue; "they" wrong number |

Correct positions: 1, 2, 0, 3, 2, 1, 2, 3, 3, 0, 1, 2 (NO CHANGE right 2 of 12).

Worked hard examples in teaching: hidden "and" (worry), inverted compound (were), neither/nor past a clause (want), "One of ... that ... have tested" (calls), cross-sentence plural antecedent (they begin), inserted "neighbors say" (who), ambiguous name by logic (Omar), consistent "one".
