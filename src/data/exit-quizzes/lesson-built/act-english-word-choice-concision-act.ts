/**
 * Exit-quiz pool for the ACT English Word Choice & Concision lesson (redundancy,
 * wordiness and the DELETE choice, commonly confused words, idiomatic prepositions,
 * precise and specific wording, tone and connotation, combining sentences), written
 * from the 3-part lesson and tagged by exam-yield tier (see ../lesson-built.ts).
 * Every item carries its own excerpt.
 */
import { makeLessonExitQuiz, type LessonExitItem } from '../lesson-built'

export const EXIT_POOL: LessonExitItem[] = [
  // ───────────── Part 1 — Concision: redundancy and wordiness ─────────────
  {
    question: `Last spring, the two hardware companies decided to [join together into a single combined firm].

Which choice is the most concise and effective?`,
    options: [
      `NO CHANGE`,
      `combine and merge together`,
      `merge`,
      `join as one single company`,
    ],
    correctAnswer: 2,
    explanation: `"Merge" already means to join into one, so it says everything the longer phrases say. The original wording piles up "join together," "single," and "combined," and "combine and merge together" doubles the verb. "Join as one single company" still repeats itself with "one single."`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `[In order to make a decision about] which route to take, the drivers checked the weather report.

Which choice is the most concise?`,
    options: [
      `NO CHANGE`,
      `For the purpose of deciding`,
      `In order to come to a decision on`,
      `To decide`,
    ],
    correctAnswer: 3,
    explanation: `"In order to" reduces to "to," and "make a decision" reduces to "decide," so "To decide" keeps the full meaning in two words. The original wording, "for the purpose of deciding," and "come to a decision on" all pad the same idea with extra words.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `To confirm their surprising results, the scientists repeated the experiment [again].

Which choice is the most effective?`,
    options: [
      `NO CHANGE`,
      `once more again`,
      `over again`,
      `DELETE the bracketed portion`,
    ],
    correctAnswer: 3,
    explanation: `"Repeated" already means "did again," so any word meaning "again" is redundant, and the sentence is complete without it. The original word, "once more again," and "over again" all restate the idea of repetition that the verb already carries.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `The museum offers [free admission at no cost] on the first Sunday of each month.

Which choice is correct?`,
    options: [
      `NO CHANGE`,
      `free admission`,
      `free admission without charge`,
      `admission at no cost for free`,
    ],
    correctAnswer: 1,
    explanation: `"Free" already means "at no cost," so the idea needs to be stated only once. The original, "free admission without charge," and "admission at no cost for free" each say it twice. "Free admission" is the shortest choice that keeps the meaning.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `The reason the concert started an hour late [is because] the sound system failed during rehearsal.

Which choice is correct?`,
    options: [
      `NO CHANGE`,
      `is due to the fact that`,
      `is that`,
      `is on account of`,
    ],
    correctAnswer: 2,
    explanation: `"The reason" already carries the idea of "because," so "the reason ... is because" says it twice; "is that" completes the sentence without the repeat. "Is due to the fact that" repeats the idea in even more words. "Is on account of" cannot be followed by the full clause "the sound system failed."`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `The exhibit's photographs are arranged [chronologically in order of date], beginning with a street scene from the 1880s.

Which choice is correct?`,
    options: [
      `NO CHANGE`,
      `in chronological order by time`,
      `in order of date chronologically`,
      `chronologically`,
    ],
    correctAnswer: 3,
    explanation: `"Chronologically" means "in order of date," so the original says the same thing twice. "In chronological order by time" and "in order of date chronologically" repeat it in the same way. The single word keeps the full meaning.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `[It was in 1998 that the decision was made by the city to plant] 500 maple trees along the river.

Which choice is correct?`,
    options: [
      `NO CHANGE`,
      `In 1998, the city decided to plant`,
      `In 1998, the decision was reached by the city of planting`,
      `The city, in 1998, came to the decision that it would plant`,
    ],
    correctAnswer: 1,
    explanation: `"The city decided" names who acted and what they did in three words. The original buries that under "It was ... that the decision was made by," and "the decision was reached by the city of planting" is just as roundabout and awkward. "Came to the decision that it would" stretches the one word "decided" into seven.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `Biologists estimate that the island's tortoise population has [tripled since 1990].

Which choice is correct?`,
    options: [
      `NO CHANGE`,
      `tripled threefold since 1990`,
      `grown`,
      `increased to three times its earlier size since the year 1990`,
    ],
    correctAnswer: 0,
    explanation: `The original states how much the population grew and over what period in three words, with nothing repeated. "Grown" is shorter, but it drops both of those facts, so it does not keep the meaning. "Tripled threefold" says the same thing twice, and the longest choice stretches "tripled" into six words and adds the needless "the year."`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `The lighthouse on Gull Point was built in 1871. [Having been constructed more than 150 years ago, the] tower still guides ships through the narrow channel.

Which choice is the most effective?`,
    options: [
      `NO CHANGE`,
      `Built in the nineteenth century, the`,
      `The`,
      `Old and historic, the`,
    ],
    correctAnswer: 2,
    explanation: `The previous sentence already gives the construction date, so any phrase about the tower's age repeats it. The original wording and "Built in the nineteenth century" restate the date in different words, and "Old and historic" is also redundant. Starting simply with "The" keeps the full meaning.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `Kestrels hunt by hovering in place, [which lets them spot] mice in the grass below.

Which choice is correct?`,
    options: [
      `NO CHANGE`,
      `which is something that lets them spot`,
      `spot`,
      `a behavior that provides them with the ability of spotting`,
    ],
    correctAnswer: 0,
    explanation: `The shortest choice fails here: "hunt by hovering in place, spot mice" leaves the verb "spot" with no grammatical link to the rest of the sentence. Of the choices that are grammatical, the original is the shortest. "Which is something that" and "provides them with the ability of" pad the same idea with empty words.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `A self-taught astronomer who never took a science class, Lorenzo Abbiati built his first telescope at fourteen [without any formal training in the field].

Which choice is correct?`,
    options: [
      `NO CHANGE`,
      `despite having no schooling in astronomy`,
      `after teaching himself the subject`,
      `DELETE the bracketed portion`,
    ],
    correctAnswer: 3,
    explanation: `The opening phrase already says that Abbiati was self-taught and never took a science class, so the end of the sentence has nothing new to add. The original, "despite having no schooling in astronomy," and "after teaching himself the subject" each restate that opening in different words. With the bracketed words deleted, the sentence is complete and loses no information.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `Nomvula checks her beehives every morning at dawn. [Daily, she] lifts each lid and listens for the steady hum that tells her the colony is healthy.

Which choice is correct?`,
    options: [
      `NO CHANGE`,
      `She`,
      `Each and every morning, she`,
      `As the sun rises, she`,
    ],
    correctAnswer: 1,
    explanation: `The first sentence already says when and how often Nomvula checks the hives. "Daily" and "Each and every morning" repeat "every morning," and "As the sun rises" repeats "at dawn." Beginning with "She" alone keeps everything the reader needs.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 1,
  },

  // ───────────── Part 2 — The right word: confused pairs, idioms, precision ─────────────
  {
    question: `Which choice is correct for the bracketed portion?\n\nResearchers wanted to learn how screen time before bed would [effect] the quality of children's sleep.`,
    options: [`NO CHANGE`, `affect`, `have an affect on`, `effecting`],
    correctAnswer: 1,
    explanation: `After "would," the sentence needs a verb meaning "to influence," which is "affect." "Effect" is usually a noun meaning the result, and as a verb it means "to bring about," which does not fit. "Have an affect on" uses the verb where the noun belongs, and "effecting" cannot follow "would."`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `During the trial, the jury [looked at] the evidence for nine hours before reaching a verdict.

Which choice most precisely describes the jury's action?`,
    options: [
      `NO CHANGE`,
      `weighed`,
      `checked out`,
      `glanced at`,
    ],
    correctAnswer: 1,
    explanation: `"Weighed" captures the careful judgment a jury applies over nine hours of deliberation. "Looked at" is vague, "checked out" is too informal for the passage, and "glanced at" contradicts the nine hours spent on the evidence.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `My grandmother's biscuit recipe calls for far more butter [then] the one printed on the flour bag.

Which choice is correct?`,
    options: [
      `NO CHANGE`,
      `then does`,
      `as`,
      `than`,
    ],
    correctAnswer: 3,
    explanation: `The sentence compares two recipes, and "more" is completed by "than." "Then" refers to time, so the original and "then does" both use the wrong word. "More butter as" is not a standard way to finish a comparison.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Because of the rain, [less] people came to the outdoor concert than the band had hoped.

Which choice is correct?`,
    options: [
      `NO CHANGE`,
      `lesser`,
      `fewer`,
      `least`,
    ],
    correctAnswer: 2,
    explanation: `People can be counted one by one, so the word is "fewer." "Less" is for amounts that cannot be counted, such as rain or noise. "Lesser" means lower in importance, and "least" cannot be followed by "than."`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Unlike her brother, Priya has always been interested [on] astronomy.

Which choice is correct?`,
    options: [
      `NO CHANGE`,
      `in`,
      `at`,
      `for`,
    ],
    correctAnswer: 1,
    explanation: `The adjective "interested" takes the preposition "in": a person is interested in a subject. "Interested on," "interested at" and "interested for" are not standard English. The word just before the brackets decides the preposition.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `The storm's winds [messed with] several old oaks along Harbor Road, and the fallen trunks blocked traffic until morning.

Which choice is most precise?`,
    options: [
      `NO CHANGE`,
      `affected`,
      `toppled`,
      `moved`,
    ],
    correctAnswer: 2,
    explanation: `The fallen trunks in the second half of the sentence show that the wind knocked the trees over, and "toppled" names that action exactly. "Messed with" and "affected" are vague, since neither says what happened to the oaks. "Moved" does not say that the trees fell.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Even longtime residents are often unaware [of] the tunnels that run beneath the old fort.

Which choice is correct?`,
    options: [
      `NO CHANGE`,
      `about`,
      `with`,
      `to`,
    ],
    correctAnswer: 0,
    explanation: `"Unaware" takes the preposition "of," just as "aware" does, so the sentence is correct as written. "Unaware about," "unaware with" and "unaware to" are not standard English. A preposition question is decided by the word in front of it, and here that word already has its match.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `The committee insisted [to see] the full budget before it would vote on the new gym.

Which choice is correct?`,
    options: [
      `NO CHANGE`,
      `in seeing`,
      `for seeing`,
      `on seeing`,
    ],
    correctAnswer: 3,
    explanation: `The verb "insist" takes "on" followed by an -ing word: the committee insisted on seeing the budget. "Insisted to see" borrows the pattern of verbs such as "wanted" or "asked." "Insisted in" and "insisted for" use prepositions that do not go with this verb.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `The new stadium holds a greater [amount of fans then] the old one did.

Which choice is correct?`,
    options: [
      `NO CHANGE`,
      `number of fans then`,
      `number of fans than`,
      `amount of fans than`,
    ],
    correctAnswer: 2,
    explanation: `Fans can be counted, so the word is "number," and "greater" sets up a comparison, which needs "than." "Number of fans then" fixes only the first word and "amount of fans than" fixes only the second. The original has both words wrong.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Over three centuries, wind and rain have [decayed] the inscription on the monument until only a few letters can still be read.

Which choice is correct?`,
    options: [
      `NO CHANGE`,
      `worn away`,
      `demolished`,
      `rotted`,
    ],
    correctAnswer: 1,
    explanation: `Wind and rain remove stone a little at a time, which is exactly what "worn away" means. "Decayed" and "rotted" describe something that breaks down by itself, as wood or fruit does; weather does not "decay" or "rot" a carving. "Demolished" means destroyed completely and suddenly, which does not fit three centuries or the letters that remain.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Scientists are still studying how the dam will [effect the river's fish and what affect] it will have on farms downstream.

Which choice is correct?`,
    options: [
      `NO CHANGE`,
      `affect the river's fish and what affect`,
      `effect the river's fish and what effect`,
      `affect the river's fish and what effect`,
    ],
    correctAnswer: 3,
    explanation: `After "will," the sentence needs the verb meaning "to influence," which is "affect." In "what ___ it will have," the blank is a thing the dam has, so it is the noun "effect." The original reverses both words, and each of the other two choices corrects only one of them.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `The architect's design [reconciles] the client's wish for huge windows with the city's strict limits on energy use.

Which choice is correct?`,
    options: [
      `NO CHANGE`,
      `reunites`,
      `pacifies`,
      `appeases`,
    ],
    correctAnswer: 0,
    explanation: `To reconcile one thing with another is to make two demands that pull against each other fit together, which is what the design does. "Reunites" means bringing back together things that were once joined, and the wish and the limits never were. "Pacifies" and "appeases" mean calming an angry person, so they cannot take "a wish ... with ... limits" as their object.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `The historian's account of the strike differs sharply [than those of] earlier scholars, who relied on a single diary.

Which choice is correct?`,
    options: [
      `NO CHANGE`,
      `from`,
      `from those of`,
      `with that of`,
    ],
    correctAnswer: 2,
    explanation: `The verb "differ" takes "from," and the account must be set against other accounts, so "from those of" is correct. "Than" follows comparison words such as "more," not "differs." "From" alone compares an account with scholars instead of with their accounts, and "with that of" uses the wrong preposition and a singular "that" for several scholars' accounts.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },

  // ───────────── Part 3 — Style, tone and combining sentences ─────────────
  {
    question: `The exhibit's curators spent two years gathering artifacts from museums in eleven countries, and the result [is pretty awesome].

Which choice best maintains the formal tone of the passage?`,
    options: [
      `NO CHANGE`,
      `is really something else`,
      `is a show that's hard to beat`,
      `is a remarkably thorough survey`,
    ],
    correctAnswer: 3,
    explanation: `The passage uses a formal, informative register, and "a remarkably thorough survey" matches it while staying precise. The original wording is slang, "really something else" is a casual expression, and "hard to beat" adds a contraction and a conversational cliché.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `Despite years of rejection letters, the novelist remained [persistent], sending her manuscript to one publisher after another until it was finally accepted.

Which choice best conveys the writer's admiration for the novelist?`,
    options: [
      `NO CHANGE`,
      `stubborn`,
      `obstinate`,
      `headstrong`,
    ],
    correctAnswer: 0,
    explanation: `"Persistent" means continuing despite obstacles and carries a positive connotation, which fits a writer who admires the novelist's refusal to give up. "Stubborn," "obstinate," and "headstrong" describe similar behavior but with a negative connotation of unreasonable inflexibility.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `The Atacama Desert is in northern Chile. It is one of the driest places on Earth. Astronomers build telescopes there because its skies are so clear.

Which choice most effectively combines the three sentences?`,
    options: [
      `The Atacama Desert is in northern Chile, and it is one of the driest places on Earth, and astronomers build telescopes there.`,
      `Astronomers build telescopes in northern Chile's Atacama Desert, one of the driest places on Earth, because its skies are so clear.`,
      `Being one of the driest places on Earth in northern Chile, astronomers build telescopes in the Atacama Desert for clear skies.`,
      `The Atacama Desert, it is in northern Chile and one of the driest places, astronomers build telescopes there for the skies.`,
    ],
    correctAnswer: 1,
    explanation: `The best combination keeps the main idea in the main clause and folds the supporting facts into an appositive ("one of the driest places on Earth") and a "because" clause. The chain of "and" clauses is choppy and drops the reason. The "Being..." version is a dangling modifier that makes the astronomers sound like a desert, and the last version repeats the subject and splices two clauses with a comma.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `The orchestra rehearsed the symphony for six weeks. The orchestra performed it for a sold-out hall in March.

Which choice most effectively combines the two sentences?`,
    options: [
      `After rehearsing the symphony for six weeks, the orchestra performed it for a sold-out hall in March.`,
      `The orchestra rehearsed the symphony for six weeks, the orchestra performed it for a sold-out hall in March.`,
      `Having rehearsed the symphony for six weeks, a sold-out hall heard the orchestra perform it in March.`,
      `The orchestra rehearsed the symphony for six weeks, and then in March the orchestra performed it for a sold-out hall.`,
    ],
    correctAnswer: 0,
    explanation: `Turning the first sentence into the phrase "After rehearsing..." lets the shared subject appear once, right after the phrase it belongs to. Joining the two full sentences with only a comma is a comma splice. The "Having rehearsed..." version makes the hall the one that rehearsed, a dangling modifier, and the "and then" version is grammatical but repeats "the orchestra" and is wordier.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `The Fifth Street Bridge was closed for repairs. Commuters had to take a ferry across the river.

Which choice combines the sentences while keeping the relationship between the two ideas clear?`,
    options: [
      `Although the bridge was closed for repairs, commuters had to take a ferry across the river.`,
      `The bridge was closed for repairs, commuters had to take a ferry across the river.`,
      `The bridge, closed for repairs, and commuters had to take a ferry across the river.`,
      `Because the bridge was closed for repairs, commuters had to take a ferry across the river.`,
    ],
    correctAnswer: 3,
    explanation: `The closure caused the ferry trips, and the subordinating word "Because" shows that cause-effect relationship. "Although" signals contrast, which misstates the relationship. Joining the two clauses with only a comma creates a comma splice, and the version that pairs "the bridge" with "commuters" as one subject makes the bridge take a ferry.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `Monarch butterflies travel up to 3,000 miles each autumn, a migration that scientists [think is way cool].

Which choice best maintains the tone of the passage?`,
    options: [
      `NO CHANGE`,
      `are pretty psyched about`,
      `find remarkable`,
      `go nuts over`,
    ],
    correctAnswer: 2,
    explanation: `The sentence states a scientific fact in a plain, formal voice, and "find remarkable" keeps that voice. "Think is way cool," "are pretty psyched about" and "go nuts over" are slang that would fit a chat with a friend, not an informative passage.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `The bakery sells sourdough bread. The bakery also sells rye bread.

Which choice most effectively combines the two sentences?`,
    options: [
      `The bakery sells sourdough bread, it also sells rye bread.`,
      `The bakery sells sourdough bread, and the bakery also sells rye bread as well.`,
      `The bakery sells sourdough and rye bread.`,
      `Selling sourdough bread, rye bread is also sold by the bakery.`,
    ],
    correctAnswer: 2,
    explanation: `Both sentences share a subject, a verb and the word "bread," so each needs to appear only once: "sells sourdough and rye bread." Two full sentences joined by only a comma make a comma splice. The "and the bakery also ... as well" version repeats the subject and says "also" twice, and "Selling sourdough bread, rye bread" makes the rye bread the seller.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `Honeybees tell one another where flowers are through a pattern of movements known as the waggle dance. The researchers who decoded it [thought it was nuts that] an insect could give such exact directions.

Which choice best maintains the tone of the passage?`,
    options: [
      `NO CHANGE`,
      `were astonished that`,
      `totally flipped when`,
      `freaked out that`,
    ],
    correctAnswer: 1,
    explanation: `The passage explains a scientific finding in a formal voice, and "were astonished that" fits it. "Thought it was nuts," "totally flipped" and "freaked out" are all slang, so each breaks the tone the first sentence sets.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `The ferry was built to carry forty cars. It now carries only bicycles and foot passengers.

Which choice most effectively combines the two sentences?`,
    options: [
      `Built to carry forty cars, only bicycles and foot passengers now ride the ferry.`,
      `The ferry was built to carry forty cars, so it now carries only bicycles and foot passengers.`,
      `Built to carry forty cars, the ferry now carries only bicycles and foot passengers.`,
      `The ferry was built to carry forty cars, it now carries only bicycles and foot passengers.`,
    ],
    correctAnswer: 2,
    explanation: `"Built to carry forty cars" must sit beside the thing that was built, and "the ferry" follows it directly in the correct version. When "only bicycles and foot passengers" follows the opener, the sentence says the bicycles were built to carry cars. "So" claims that being built for cars is the reason the ferry carries none, and a comma alone between two full sentences is a comma splice.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `Faced with flood warnings, the mayor was [careful], waiting three days to order an evacuation. That delay, residents later argued, put hundreds of families in danger.

Which choice best fits the critical view of the mayor that the passage reports?`,
    options: [
      `NO CHANGE`,
      `prudent`,
      `deliberate`,
      `hesitant`,
    ],
    correctAnswer: 3,
    explanation: `The second sentence blames the mayor's delay for putting families in danger, so the word must criticize. "Hesitant" suggests someone who holds back when action is needed. "Careful" and "prudent" praise the same behavior as wise, and "deliberate" presents it as thoughtful and unhurried, so none of the three matches the residents' complaint.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `Glassblowers in the village once numbered in the hundreds. Only four workshops remain today. Each of the four trains two apprentices a year.

Which choice most effectively combines the three sentences?`,
    options: [
      `Glassblowers in the village once numbered in the hundreds, only four workshops remain today, each training two apprentices a year.`,
      `Although glassblowers in the village once numbered in the hundreds, only four workshops remain today, each training two apprentices a year.`,
      `Because glassblowers in the village once numbered in the hundreds, only four workshops remain today, and each trains two apprentices a year.`,
      `Once numbering in the hundreds, only four workshops of glassblowers remain in the village today, each training two apprentices a year.`,
    ],
    correctAnswer: 1,
    explanation: `The first two sentences contrast a large past with a small present, and "Although" states that contrast while "each training" attaches the last fact to the workshops. The version with no linking word splices two full sentences with a comma. "Because" turns the contrast into a cause that makes no sense, and "Once numbering in the hundreds, only four workshops" says the workshops, not the glassblowers, numbered in the hundreds.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `The comet was discovered by Ayla Novak. She is an amateur astronomer. She found it with a telescope she built herself.

Which choice most effectively combines the three sentences?`,
    options: [
      `An amateur astronomer discovered the comet, and Ayla Novak found it with a telescope she built herself.`,
      `The comet was discovered by Ayla Novak, an amateur astronomer, who found it with a telescope she built herself.`,
      `Ayla Novak discovered the comet with a telescope built by an amateur astronomer herself.`,
      `Ayla Novak, an amateur astronomer, discovered the comet with a telescope she built herself.`,
    ],
    correctAnswer: 3,
    explanation: `The correct version names Novak once, places "an amateur astronomer" beside her name, and states the discovery once. The version that begins "An amateur astronomer discovered" reads as if the astronomer and Novak were two different people. "Discovered by ... who found it" is grammatical but says the discovery twice, and "built by an amateur astronomer herself" no longer makes clear that Novak is the astronomer or the builder.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `My first attempt at baking bread produced something closer to a doorstop than a loaf. My brother, never one to spare my feelings, [suggested we use it to prop open the garage].

Which choice best maintains the tone of the passage?`,
    options: [
      `NO CHANGE`,
      `stated that the loaf failed to meet acceptable standards of quality`,
      `indicated that the bread was of insufficient culinary merit`,
      `observed that the product was, in his estimation, suboptimal`,
    ],
    correctAnswer: 0,
    explanation: `The passage is a light, joking first-person story, and the original keeps the doorstop joke going in the same voice. The other three choices switch to stiff, official wording ("acceptable standards of quality," "insufficient culinary merit," "suboptimal") that belongs in a report. Matching the tone means matching this passage, not making it more formal.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  // ───────────────────────── Last-ten-questions items (Dec 2026): the hardest of the section ─────────────────────────
  {
    question: `The senator's reply was so [discrete] that only the two people who had asked the question understood that she had refused.

Which choice is correct?`,
    options: [`NO CHANGE`, `discreet`, `distinct`, `indiscreet`],
    correctAnswer: 1,
    explanation: `"Discreet" means careful not to reveal something, which fits a refusal that only two people noticed. "Discrete" means separate or in distinct parts, and it sounds exactly the same. "Distinct" would make the refusal easy to notice, and "indiscreet" means careless about what is revealed, the opposite of the sentence.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `The glaciologist's measurements were accurate [to within a millimeter], a precision that older instruments could not approach.

Which choice is correct?`,
    options: [`NO CHANGE`, `and exact`, `to a certain extent`, `DELETE the bracketed portion`],
    correctAnswer: 0,
    explanation: `The words after the comma, "a precision that older instruments could not approach," point back to a particular degree of precision, so the sentence needs the figure. Deleting it makes the sentence shorter, but then "a precision" has nothing to refer to. "And exact" only repeats "accurate," and "to a certain extent" weakens a claim that the rest of the sentence strengthens. The shortest choice wins only when nothing needed is lost.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `For thirty years the lighthouse keeper recorded the weather every hour. He left no diary, no letters and no account of his own life. [The logbooks contain a great deal of weather information.]

Given that all the choices are true, which one best concludes the passage by suggesting what the logbooks reveal about the keeper while keeping the style of the passage?`,
    options: [`NO CHANGE`, `In the logbooks, though, he never once missed an hour.`, `Talk about a guy who was seriously into his job.`, `The logbooks are now stored in a climate-controlled room.`],
    correctAnswer: 1,
    explanation: `The passage says that the keeper left nothing about himself, so an ending that reveals him must come through the records: never missing an hour in thirty years shows how steady he was. The original describes the books, not the man. The line about "a guy who was seriously into his job" reveals something but breaks the plain, serious style, and the storage room says nothing about him.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
]

export const generateExitQuiz = makeLessonExitQuiz(EXIT_POOL, 'act-english-word-choice-concision-act')
