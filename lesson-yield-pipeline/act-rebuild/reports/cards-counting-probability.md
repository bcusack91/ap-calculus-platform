# Cards: act-counting-probability-act

Files: `prisma/card-seeds/cards-act-counting-probability.json` (16 cards, loaded locally: created 16),
`src/data/flashcard-checks/topics/act-counting-probability-act.ts` (16 first checks),
`src/data/flashcard-checks/variants/act-counting-probability-act.p1.ts` (92 further questions).
Total check questions: 108 (15 calc x 7 + 1 concept x 3).

## Cards (lesson order)
1. calc: A locker code is 2 letters from A through E (repeats allowed) followed by 2 different digits. How many codes are possible, and how do you count them?
2. calc: Five runners are assigned to 5 lanes, and Maya must take one of the two outside lanes. How many lineups are possible, and which slot do you fill first?
3. calc: How many 3-digit codes that use the digits 1 through 5, with repeats allowed, have at least one repeated digit?
4. concept: Choosing a president and a treasurer from a club, or choosing a 2-person committee from it: which is a permutation, which is a combination, and what test decides?
5. calc: A coach picks 3 of 10 players to carry equipment. How many groups are possible, and why is the answer not $10 \times 9 \times 8$?
6. calc: A panel needs 2 of 4 teachers and 3 of 6 students. How many panels are possible?
7. calc: A jar holds 6 red, 9 blue, and 5 yellow chips. One chip is drawn at random. What is the probability that it is not blue, and what rule gives a shortcut?
8. calc: Two fair dice are rolled. What is the probability that the sum is 5, and what counting mistake must you avoid?
9. calc: An integer from 1 to 20 is chosen at random. What is the probability that it is a multiple of 2 or a multiple of 5?
10. calc: A bag holds 3 green and 7 white tiles, and two tiles are drawn. What is the probability that both are green with replacement, and without replacement?
11. calc: Two tiles are drawn without replacement from a bag of 3 green and 7 white tiles. What is the probability that exactly one is green?
12. calc: A player makes 80% of their free throws, and the shots are independent. What is the probability that the player makes at least one of 3 shots?
13. calc: In a two-way table, 48 students ride the bus, 18 of them are in Grade 10, and Grade 10 has 50 students. A bus rider is chosen at random. What is the probability that the student is in Grade 10?
14. calc: At a clinic, 40% of the patients are children; 50% of the children and 25% of the adults got a flu shot. A patient who got a shot is chosen at random. What is the probability that the patient is a child?
15. calc: A team scores 0, 1, 2 or 3 goals with probabilities 0.2, 0.4, $p$ and 0.1. What is the expected number of goals?
16. calc: A circular target has a radius of 10 inches and a bullseye of radius 2 inches with the same center. What is the probability that a dart landing at a random point on the target hits the bullseye?

## Validators (final lines)
- `validate.ts`: `act-counting-probability-act: 16 checks for 16 cards | key positions 4/4/4/4` / `OK` (no warns; two first-draft stems that were TOO CLOSE to exit items, a dice sum and a shape-in-a-board area, were reworded).
- `validate-variants.ts`: `act-counting-probability-act.p1: 92 further questions for 16 of 16 cards (calc 15, concept 1) | key positions 21/25/23/23` / `OK` (8 warns, all different questions that share stock words such as "drawn at random without replacement" or "shakes hands"). Four first-draft errors were fixed: three stems too close to the 30+ track, entrance and exit items, and one explanation flagged for an option-letter reference (it used $P(A \text{ or } B)$).
- Context: 84 existing questions (exit pool, lesson practice, entrance quiz, and the foundations and thirty-plus tracks). Drafts that kept an existing item's form with new numbers were replaced before writing (two-ends seating, 2-of-each groups, multiples "or", a neither-from-Venn probability, the raffle, the missing-payout wheel, the pets distribution, the two-machine defect question).
- KaTeX check over all 648 question, option and explanation strings: 0 errors. No em dashes or exclamation marks (the only "!" are factorials).

## Unsure
- Card 15 holds expected value, the game net-gain rule and expected counts ($np$) in one back, so the lesson's "Games and expected counts" subsection has no card of its own. Its variants cover all three.
- Card 5's back adds the choose-2 (handshake) case to the divide-by-$r!$ card, and card 9's back adds the Venn "neither" rule to the "or" rule, to keep the deck at 16.
- The "percents of percents" (card 14) and "exactly one" (card 11) checks keep the lesson's method by necessity. Contexts and asks vary (forward percent, reverse condition, the not-attended group, a solve-back for a missing rate), but they share structure with the lesson's bolts item and the exit "same color" item.
- Card 6, variant 3 solves for an unknown group size ($n$ teachers from 90 panels); the distractors 5 and 8 are checked values, not named mistakes.
- Card 10, variant 4 (red marbles from $P = \frac{3}{14}$) likewise has checked-value distractors.
