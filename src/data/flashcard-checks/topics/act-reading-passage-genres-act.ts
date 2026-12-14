import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `act-reading-passage-genres-act`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Every passage is original. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`In a literary narrative, characters rarely name their feelings. What counts as evidence for what a person feels or wants?`]: {
    question: r`The letter from the conservatory lay unopened on the kitchen table all afternoon. Priya washed the same plate three times. When her father came in and asked about it, she said she would get to it after dinner, and she set the table with the letter's corner tucked under the salt shaker, where she could see it.

Which detail from the passage provides the best evidence that Priya is anxious about the letter?`,
    options: [
      r`The letter comes from a conservatory.`,
      r`Her father asks her about the letter.`,
      r`She washes the same plate three times.`,
      r`The letter lies on the kitchen table.`,
    ],
    correctAnswer: 2,
    explanation: r`Priya never names her feeling, so the evidence is what she does: washing one plate three times is a gesture of someone too preoccupied to notice her own hands. Where the letter came from and where it lies are facts about the letter, not about her. The father's question is another person's action, not a sign of what Priya feels.`,
  },
  [r`A character says he is done with the family orchard, then is out before sunrise wrapping the young trees against frost. What does the gap tell you?`]: {
    question: r`"Go, it's a great job," Lena told her roommate, and she tried hard to mean it. She helped tape the boxes and carried the heaviest one down three flights. When the truck had gone, she went back up and sat for a long while on the bare floor where the second desk had been, turning the roll of tape over in her hands.

The contrast between what Lena says and what she does most strongly suggests that she:`,
    options: [
      r`is sadder about the move than she lets on.`,
      r`resents her roommate for taking the job.`,
      r`is relieved to have the room to herself.`,
      r`regrets helping to carry the heavy boxes.`,
    ],
    correctAnswer: 0,
    explanation: r`Lena's words are cheerful, but sitting a long while on the bare floor where the desk stood shows a loss she does not voice. That gap between speech and action points to sadness she hides. Resentment is contradicted by her generous help with the move, relief is contradicted by her lingering in the empty space, and nothing suggests she regrets carrying the boxes.`,
  },
  [r`An inference question on a story offers a plan for the future, a feeling nobody showed, and another character's feeling. What do these wrong choices have in common?`]: {
    question: r`At the bus stop, Mr. Ostrowski counted out exact change twice before the bus arrived. His granddaughter, Elsie, rolled her eyes and checked her phone. When the doors opened he let three strangers board ahead of him, then climbed the steps slowly, one hand on the rail, and paid the driver with the coins he had warmed in his fist the whole time.

Which statement about Mr. Ostrowski is best supported by the passage?`,
    options: [
      r`He plans to start driving himself again soon.`,
      r`He feels embarrassed by his granddaughter.`,
      r`He is as impatient as his granddaughter is.`,
      r`He takes care to be ready and to be polite.`,
    ],
    correctAnswer: 3,
    explanation: r`Counting his change twice shows he wants to be ready, and letting three strangers board first shows courtesy; both are on the page. A plan to drive again looks into a future the scene never mentions. Embarrassment is a feeling he never shows. Impatience belongs to Elsie, whose eye-rolling is another character's feeling, not his.`,
  },
  [r`A story told as 'I' includes signals such as 'years later' or 'I think now'. What kind of narrator is this, and what does it mean for the questions?`]: {
    question: r`At sixteen I took the summer job at my uncle's hardware store only because the pool had stopped hiring. I counted the hours, sulked through every inventory, and told my friends it was the worst summer of my life. I think now that it was the summer I learned to talk to strangers, to fix a screen door, and to stop counting hours.

At the time, when the narrator was sixteen, the narrator's attitude toward the job was mainly one of:`,
    options: [
      r`quiet gratitude for the skills it taught`,
      r`sullen reluctance to be there at all`,
      r`eager pride in having a first real job`,
      r`nervous worry about the new duties`,
    ],
    correctAnswer: 1,
    explanation: r`The question asks about the sixteen-year-old, so it wants the "then" attitude: counting hours, sulking and calling it the worst summer show sullen reluctance. Gratitude is the adult's "now" attitude, signaled by "I think now," so it answers the wrong half of the question. Pride is contradicted by the sulking, and worry about the duties never appears.`,
  },
  [r`'Over the course of the passage, the narrator's attitude shifts from...' What three things do you find, and how do you catch a reversed shift?`]: {
    question: r`The first time I saw my neighbor's dog, a gray mastiff the size of a pony, I crossed the street and stayed on the far side for a month. Then one February morning my bike chain snapped outside his gate, and the dog walked over, sat on my foot, and waited with me in the cold until help came. I bring him a biscuit every Saturday now.

Over the course of the passage, the narrator's feelings toward the dog shift from:`,
    options: [
      r`fondness to fear.`,
      r`fear to fondness.`,
      r`curiosity to fear.`,
      r`fear to indifference.`,
    ],
    correctAnswer: 1,
    explanation: r`Before: the narrator crosses the street for a month, which is fear. Turn: the morning the bike chain snaps. After: a biscuit every Saturday, which is fondness. Fondness to fear has the right feelings in reverse order, curiosity fails at the first word, and indifference is contradicted by the weekly biscuit.`,
  },
  [r`A tone question offers two-word pairs such as 'wry and fond' or 'playful and carefree'. How do you judge a pair?`]: {
    question: r`My grandfather has fixed the same lawn mower every spring for twenty-two years. He will not buy a new one. He names each part as he lays it on the newspaper, as if introducing old friends, and he blames every failure on "the humidity." This year it started on the first pull. He looked almost disappointed, and I loved him for it.

The narrator's tone in the passage is best described as:`,
    options: [
      r`bitter and impatient.`,
      r`teasing and worried.`,
      r`solemn and tender.`,
      r`teasing and tender.`,
    ],
    correctAnswer: 3,
    explanation: r`The narrator pokes gentle fun at the grandfather (parts named like old friends, every failure blamed on "the humidity") and ends with "I loved him for it," so both words of teasing and tender fit. Teasing and worried fails on its second word, since nothing in the passage is anxious. Solemn and tender fails on its first word, because the narrator is joking. Bitter and impatient fits neither half.`,
  },
  [r`What is the usual shape of an ACT social science passage, and what do you note for each sentence?`]: {
    question: r`Many parents believe that children who read on screens understand less than those who read on paper. Education researcher Kofi Mensah tested 600 fourth graders and found almost no difference when the texts were short. On long texts, the paper readers scored 9 percent higher. A school board member, Dana Ruiz, argues that this gap is too small to matter. Mensah disagrees: over a year of reading, he says, it adds up.

In the passage, the claim that the 9 percent gap is too small to matter is presented as:`,
    options: [
      r`another person's view, which Mensah rejects`,
      r`Mensah's own conclusion from his testing`,
      r`the older belief held by many parents`,
      r`evidence that supports Mensah's claim`,
    ],
    correctAnswer: 0,
    explanation: r`The claim belongs to Dana Ruiz, a critic's reply, and the next sentence begins "Mensah disagrees." Tagging the owner rules out calling it Mensah's own conclusion. The parents' older belief is about screens versus paper, not about the size of the gap. The 9 percent figure is evidence, but the judgment that it is too small is an objection to Mensah, not support for him.`,
  },
  [r`A researcher 'grants' or 'admits' a point, and the next sentence begins with 'But' or 'Still'. Has the researcher changed their mind?`]: {
    question: r`Historian Ruth Akande argues that the bicycle craze of the 1890s did more than cars to get American roads paved. Cyclists, she shows, formed clubs that lobbied states for smooth roads a decade before cars were common. Akande admits that car owners later paid for most of the paving. Still, she maintains, the cyclists made the case first, and the money followed an argument they had already won.

At the end of the passage, Akande's position is best described as:`,
    options: [
      r`abandoned, now that she admits car owners paid`,
      r`unchanged, with no ground given to anyone else`,
      r`intact, though she grants car owners a role`,
      r`reversed, since cars mattered more after all`,
    ],
    correctAnswer: 2,
    explanation: r`"Admits" gives the other side some ground (car owners paid for most of the paving), and "Still" takes it back: her claim that cyclists mattered more stands. Abandoned and reversed both treat the concession as a change of mind. "No ground given" ignores that she does admit a point.`,
  },
  [r`'The researcher would most likely agree with which statement?' How do you pick the answer?`]: {
    question: r`Nutrition scientist Elena Petrov compared 300 office workers who ate lunch at their desks with 300 who ate away from them. Those who left their desks reported feeling less tired in the afternoon, though their work output was about the same. Some managers argue that desk lunches save time. Petrov answers that the time saved is small, and that a break may help workers feel better even if it does not make them faster.

Petrov would most likely agree with which statement?`,
    options: [
      r`Leaving the desk at lunch has some real value.`,
      r`A lunch break makes workers far more productive.`,
      r`Desk lunches save managers a great deal of time.`,
      r`Every office should ban eating lunch at desks.`,
    ],
    correctAnswer: 0,
    explanation: r`Petrov's own words are modest: a break "may help workers feel better," and the time saved by desk lunches is small. A statement that leaving the desk has some real value is no stronger than that. Far more productive is contradicted by the equal work output. A great deal of time saved is the managers' view, which she disputes, and banning desk lunches goes well beyond anything she says.`,
  },
  [r`What are the five stages of a natural science research passage, with a signal word or two for each?`]: {
    question: r`Why do some bats hunt around streetlights while others avoid them? Ecologist Amara Diallo proposed that the difference lies in flight speed. To test the idea, she compared twelve species at lit and unlit sites. The fast fliers fed under the lights four times as often as the slow fliers did. Diallo cautions that all of her sites were in one region.

In the passage, the sentence "Diallo cautions that all of her sites were in one region" serves as the study's:`,
    options: [
      r`question, the puzzle the study begins with`,
      r`method, the way the idea was tested`,
      r`limitation, a reason for some caution`,
      r`result, what the comparison showed`,
    ],
    correctAnswer: 2,
    explanation: r`"Cautions" is a limitation signal: the sentence warns that the finding may not hold beyond one region. The question is the opening "Why" sentence, the method is the comparison of twelve species at lit and unlit sites, and the result is the "four times as often" figure. Each of those is a different sentence of the passage.`,
  },
  [r`A researcher raises two groups the same way in every respect but one (same eggs, food and temperature; different day length). Why?`]: {
    question: r`Plant biologist Tomas Reyna suspected that tomato plants grow sturdier stems when they are brushed daily, bending as they would in wind. He planted forty seedlings of one variety in the same soil and greenhouse. Every morning he ran a hand across the tops of twenty of them; the other twenty were left alone. After six weeks, the brushed plants had stems 30 percent thicker.

Suppose Reyna had kept the brushed plants in a sunnier part of the greenhouse. Why would that have weakened his test?`,
    options: [
      r`The brushed plants would have needed more water each day.`,
      r`The thicker stems might be due to the sun, not the brushing.`,
      r`Extra sunlight would have stopped the brushed stems bending.`,
      r`The unbrushed plants would then have grown thicker stems.`,
    ],
    correctAnswer: 1,
    explanation: r`The test works only because brushing is the one difference between the groups. Add extra sun to the brushed group and there are two differences, so the 30 percent gap could come from either. Watering needs and stems refusing to bend are guesses the passage gives no basis for, and the unbrushed plants would not have received the extra sun, so nothing suggests their stems would thicken.`,
  },
  [r`A natural science passage introduces a new term such as 'torpor'. Where do you find what it means?`]: {
    question: r`Every few years, the oak trees across an entire region drop far more acorns than usual, all in the same autumn, a pattern known as a mast year. In between, they produce almost none. Ecologist Fern Adler found that mouse numbers crash in the lean years, so that when a mast year comes, there are too few mice to eat the crop, and many acorns survive to sprout.

As it is used in the passage, "a mast year" refers to a year in which:`,
    options: [
      r`mouse numbers crash for lack of any acorns.`,
      r`many acorns survive to sprout into new oaks.`,
      r`oak trees produce almost no acorns at all.`,
      r`oaks across a region all drop a huge crop.`,
    ],
    correctAnswer: 3,
    explanation: r`The term is defined where it first appears: oaks across a region drop far more acorns than usual in the same autumn, "a pattern known as a mast year." Mouse numbers crash in the lean years between, which is the opposite kind of year. Acorns surviving to sprout is a consequence of a mast year, not its meaning. Producing almost none describes the in-between years.`,
  },
  [r`'Which finding most directly supports the hypothesis?' The choices include the starting puzzle, a background fact, a limitation and a test result. What is the trap?`]: {
    question: r`Why are city crows so good at avoiding traffic? Biologist Leo Park proposed that young crows learn by watching older ones. Crows are known to live in family groups. Park released young crows near a road, some with an adult and some alone. Those with an adult hopped clear of approaching cars a full second sooner than those alone. Park notes that he studied only one city.

Which statement from the passage most directly supports Park's hypothesis?`,
    options: [
      r`City crows are unusually good at avoiding traffic.`,
      r`Crows are known to live together in family groups.`,
      r`Park studied the crows of only a single city.`,
      r`Young crows with an adult cleared the road sooner.`,
    ],
    correctAnswer: 3,
    explanation: r`Support for "young crows learn by watching older ones" must come from the result of the test, where the only difference was an adult's presence. Skill at avoiding traffic is the puzzle the study starts from. Living in family groups is background. Studying one city is a limitation. All are true, but each comes from a different stage.`,
  },
  [r`A humanities passage quotes reviewers calling an artist's work 'pleasant', then the author writes 'I stood in front of one last winter'. Where is the author's attitude?`]: {
    question: r`My teacher at the conservatory called the composer Hal Wexler "a tunesmith, not a serious artist," and for years I repeated the phrase at parties. Then I had to accompany a singer through his song cycle about a flooded valley. By the third song my hands were shaking. I still hear the phrase sometimes. I no longer say it.

The author's present view of Wexler's music is best described as:`,
    options: [
      r`agreement that his work is light and tuneful`,
      r`respect for music that moved the author deeply`,
      r`doubt about whether singers should perform it`,
      r`embarrassment at ever having played his songs`,
    ],
    correctAnswer: 1,
    explanation: r`The quotable dismissal belongs to the teacher. The author's own view arrives late, in "I": shaking hands by the third song and "I no longer say it" show respect for music that moved them. Agreeing that the work is light is the teacher's view, which the author has dropped. Doubt about singers and embarrassment at playing the songs have no words behind them.`,
  },
  [r`A personal essay tells a short story from the author's life (an editor's note, a lesson from a teacher). How should you read that anecdote?`]: {
    question: r`I used to think a good photograph needed a good camera. Then, on a trip with my aunt, I watched her take a picture of a fisherman mending a net with a cheap disposable camera, after waiting nearly twenty minutes for him to look up. That picture hangs in a gallery now. I have since bought less equipment and spent more time waiting.

The anecdote about the aunt's photograph mainly serves to:`,
    options: [
      r`show that disposable cameras take sharper photos`,
      r`explain how the aunt came to be a gallery artist`,
      r`illustrate that patience matters more than gear`,
      r`describe the daily life of a fisherman at work`,
    ],
    correctAnswer: 2,
    explanation: r`The anecdote has a point: a cheap camera and twenty minutes of waiting produced a gallery picture, and the author now buys less equipment and waits more. So it shows that patience matters more than gear. Sharper photos from disposable cameras claims too much from one picture. The aunt's career and the fisherman's daily life are details the passage never develops.`,
  },
  [r`'The passage is best described as...' How do you answer this question for any of the four passage types?`]: {
    question: r`It is widely assumed that teenagers who hold part-time jobs do worse in school. Sociologist Ines Moreau followed 1,500 students for three years and found that those working under ten hours a week earned grades as high as those who did not work. Only students working more than twenty hours fell behind. Moreau grants that her sample came from suburban schools.

The passage is best described as:`,
    options: [
      r`a report on research that challenges a common belief`,
      r`a personal memory of the author's own school days`,
      r`a story about a family coping with a hard decision`,
      r`an explanation of how a natural process works`,
    ],
    correctAnswer: 0,
    explanation: r`The opening "widely assumed," a named researcher, survey figures and a concession mark the social science shape, so the passage is a report on research that challenges a common belief. There is no "I," so it is not a personal memory. No characters or feelings appear, so it is not a story, and its subject is students and grades, not a natural process.`,
  },
}
