import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-central-ideas-details-advanced`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`'X is usually explained by Y. A researcher notes a complication.' What are the three moves for this shape?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Grain found at a hilltop site is usually taken as proof that the site's people farmed the valley below. Duarte notes that the grain belongs to a variety grown only on the coast, three days' walk away. She does not dispute that the valley was farmed; she argues that the hilltop grain ______

Which choice most logically completes the text?`,
        options: [
          r`proves that no one ever farmed the valley below the hilltop site.`,
          r`may have arrived through trade rather than from the valley's fields.`,
          r`shows that the coast fed every settlement in the whole region.`,
          r`was grown in the valley from seed carried up from the coast.`,
        ],
        correctAnswer: 1,
        explanation: r`The usual account ties the grain to the valley, the complication is that the variety grew only on the coast, and "does not dispute" keeps the claim small: the grain may have been traded. "Proves that no one ever farmed" turns a doubt into a denial Duarte rejects. "Every settlement" inflates one site, and growing the grain in the valley contradicts "grown only on the coast".`,
      },
      {
        question: r`Rising test scores in a district are usually credited to its new reading program. Okafor notes that the district changed its test that same year, to one on which students elsewhere also scored higher. She argues that part of the rise may reflect the easier test.

Which choice correctly gives the standard account, the complication, and the strength of Okafor's claim?`,
        options: [
          r`Program raised scores; the test changed; none of the rise was the program.`,
          r`Test raised scores; the program changed; part of the rise may be the program.`,
          r`Program raised scores; others did better; the program has failed entirely.`,
          r`Program raised scores; the test changed; part of the rise may be the test.`,
        ],
        correctAnswer: 3,
        explanation: r`The standard account credits the program, the complication is the new test, and "part" and "may" fix the claim's size. "None of the rise was the program" turns a partial doubt into a denial. The version that swaps the program and the test reverses the account, and "failed entirely" inflates the claim and misstates the complication.`,
      },
    ],
  },
  [r`The text says 'in seven of nine trials' or 'most'. How must the answer state the count?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Of the twelve bridges inspected after a storm, four needed repairs.

Which choice most accurately reflects the inspection results?`,
        options: [
          r`Some of the inspected bridges needed repairs after the storm.`,
          r`Most of the inspected bridges needed repairs after the storm.`,
          r`Every inspected bridge needed some repairs after the storm.`,
          r`No inspected bridge needed any repairs after the storm.`,
        ],
        correctAnswer: 0,
        explanation: r`Four of twelve is a third, which the answer states as "some". "Most" would need more than six of twelve, and "every" inflates four into all twelve. "No inspected bridge" denies the four repairs the text reports.`,
      },
      {
        question: r`A text says: "In eight of ten trials, the treated plants may have grown faster."

Which option inflates both the count and the verb?`,
        options: [
          r`The treated plants may have grown faster in most of the trials.`,
          r`The treated plants were proven to grow faster in most trials.`,
          r`The treated plants were proven to grow faster in every trial.`,
          r`The treated plants may have grown faster in every one of the trials.`,
        ],
        correctAnswer: 2,
        explanation: r`Eight of ten becomes "every" and "may have" becomes "were proven" in only one option, so it inflates both. The "may have ... most" option is faithful to the text. The proven-in-most option inflates only the verb, and the may-in-every option inflates only the count.`,
      },
    ],
  },
  [r`A control group or a closer look shows that something else produces part of a result. How does the right answer treat the usual cause?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A city's new street lighting is credited with cutting night crashes. Crashes fell on all twelve newly lit streets, but records show that eight of them also got lower speed limits that month, and crashes fell most on those eight.

Which choice best states the main idea of the text?`,
        options: [
          r`Lighting had no effect, since lower speed limits explain the whole fall.`,
          r`Lighting alone explains the fall, since crashes dropped on all twelve streets.`,
          r`The city should lower the speed limit on every street that it lights at night.`,
          r`Lighting alone does not explain the fall, since speed limits also changed.`,
        ],
        correctAnswer: 3,
        explanation: r`A rival cause, the speed limits, arrived on eight streets and decides where crashes fell most, so lighting alone does not explain the result. Crashes still fell on the four streets without new limits, so "no effect" throws away that remainder. "Lighting alone" ignores the speed limits, and saying the city should lower speed limits adds advice.`,
      },
      {
        question: r`A farm credits a new fertilizer for a larger harvest.

Which finding would most directly show that something else produced part of the gain?`,
        options: [
          r`Unfertilized fields on the farm also grew more that year, but less.`,
          r`Fertilized fields on the farm grew more than the unfertilized ones.`,
          r`The farm put the fertilizer on every one of its fields that year.`,
          r`The fertilizer cost the farm more than its usual brand that year.`,
        ],
        correctAnswer: 0,
        explanation: r`Unfertilized fields act as a control: if they also grew more, something besides the fertilizer (weather, say) produced part of the gain, and "but less" leaves a share for the fertilizer. Fertilized fields beating unfertilized ones supports the fertilizer. Using it everywhere removes any comparison, and its cost says nothing about the cause.`,
      },
    ],
  },
  [r`Critics argue over which of two things is better or truer, and the text says 'the labels mislead' or 'not which is right but...'. What does the right answer do?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Historians argue over which of a city's two founding legends is true, one about a river crossing and one about a market. Pereira finds that the river story is told in the old quarter and the market story in the port, and that each explains the origin of the neighborhood that tells it. The question, she suggests, is not which legend is true but ______

Which choice most logically completes the text?`,
        options: [
          r`which of the two legends was the first to be written down.`,
          r`why historians have not yet proved the river legend true.`,
          r`what each legend tells about the place that keeps telling it.`,
          r`whether either legend should still be taught in schools.`,
        ],
        correctAnswer: 2,
        explanation: r`"Not which legend is true but" cancels the ranking, and her evidence ties each story to its own neighborhood, so the new question is what each legend says about its tellers. Asking which came first is just another ranking. The proved-true option takes the river legend's side, and the teaching option adds advice.`,
      },
      {
        question: r`A text concludes: "Asking whether the hand-drawn map or the satellite map is more accurate misses the point: one records the paths people use, the other the ground they cross."

Which option takes a side in the contest the text has cancelled?`,
        options: [
          r`Each map records something different, so neither is simply better.`,
          r`The satellite map is more accurate, since it records the ground.`,
          r`The hand-drawn map shows the paths that people actually use.`,
          r`The satellite map shows the ground that people cross on foot.`,
        ],
        correctAnswer: 1,
        explanation: r`Calling the satellite map more accurate crowns one of the two, which the text says "misses the point". The each-records-something-different option is the text's own conclusion. The two options describing what each map shows restate details without ranking the maps.`,
      },
    ],
  },
  [r`A result holds in one setting and vanishes in another ('steady where..., falling where not'). What is the main idea, and what do wrong answers do?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Shared office desks saved floor space at every company studied. A follow-up found staff satisfaction steady where workers could book a desk in advance and falling where they could not, mostly among part-time staff.

Which choice best states the main idea of the text?`,
        options: [
          r`Staff satisfaction with shared desks depends on whether desks can be booked.`,
          r`Shared desks save companies floor space while keeping their staff satisfied.`,
          r`Part-time staff are harder to satisfy than staff who work full time.`,
          r`Companies should end shared desks, since they lower staff satisfaction.`,
        ],
        correctAnswer: 0,
        explanation: r`The follow-up finds satisfaction held under one arrangement and fell under another, so the main idea is the condition. The save-space-and-satisfied option drops the condition. The part-time option blames a group for a difference the text ties to booking, and the end-shared-desks option adds advice and ignores the companies where satisfaction held.`,
      },
      {
        question: r`A tutoring program raised grades in schools that held its sessions during the school day and did not raise them in schools that held them after school. A new school plans to hold its sessions after school.

Based only on the text, what is the most reasonable expectation?`,
        options: [
          r`Grades at the new school will rise as much as at the other schools.`,
          r`Grades at the new school will fall as a result of the tutoring.`,
          r`Grades at the new school will rise once its students enjoy it.`,
          r`Grades at the new school may not rise as a result of the program.`,
        ],
        correctAnswer: 3,
        explanation: r`The text ties the program's effect to a condition, sessions during the day, and the new school lacks it, so the cautious expectation is that grades may not rise. Expecting the same rise drops the condition. Nothing in the text shows tutoring lowering grades, and enjoyment is a factor the text never mentions.`,
      },
    ],
  },
  [r`A test or a trained model scores well at home and worse elsewhere, because it was reading a cue beside the thing it was meant to read. What does the right main-idea answer report?`]: {
    kind: 'concept',
    more: [
      {
        question: r`An essay-grading program matched teachers' grades closely on essays from its training schools and poorly on essays from other schools. Its developers found it had been rewarding length, and essays at the training schools happened to be longer for reasons unrelated to quality. With length hidden, agreement fell slightly at the training schools and rose at the others.

Which choice best states the main idea of the text?`,
        options: [
          r`The program cannot judge essays at all, since its grades depended only on length.`,
          r`The program's first results came partly from length, and hiding it helped elsewhere.`,
          r`Longer essays are of higher quality than shorter essays at every one of the schools.`,
          r`Schools should stop using grading programs until such programs learn to ignore length.`,
        ],
        correctAnswer: 1,
        explanation: r`The program was reading a cue beside the thing it was meant to read, and the answer reports both measurements: the high first agreement, and what hiding the cue showed. "Cannot judge essays at all" ignores that agreement only fell slightly at home. The text says length was unrelated to quality, and it gives no advice.`,
      },
      {
        question: r`A phone app estimated room temperature well in its makers' offices and poorly in homes. It turned out to be reading the phone's battery warmth, which happened to track the office heating.

If the app is changed to ignore battery warmth, what does this pattern predict?`,
        options: [
          r`Higher accuracy in the offices and lower accuracy in the homes.`,
          r`No accuracy anywhere, since the app read only the battery warmth.`,
          r`Somewhat lower accuracy in the offices and better accuracy in homes.`,
          r`Equal accuracy in both places, since the misleading cue is gone.`,
        ],
        correctAnswer: 2,
        explanation: r`Removing the cue takes away the help it gave at home, so office accuracy should drop somewhat, while estimates elsewhere improve because the cue no longer misleads. The higher-in-offices option reverses the pattern. The text never says the app read only the battery, and nothing predicts the two places will end up exactly equal.`,
      },
    ],
  },
  [r`A curve flattens, but a second quantity keeps changing. What is the main idea?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A runner's race times stopped improving after her second year of training. Her coach's logs show that her heart rate at race pace kept falling for three more years. The logs suggest that after her second year the runner ______

Which choice most logically completes the text?`,
        options: [
          r`stopped improving at all and gained nothing from training.`,
          r`grew slower in races as her heart rate continued to fall.`,
          r`should have stopped training once her times leveled off.`,
          r`kept getting fitter in a way her race times did not show.`,
        ],
        correctAnswer: 3,
        explanation: r`Race times flattened while a second measure, heart rate at race pace, kept improving, so the plateau hides continued gains in fitness. "Gained nothing" keeps only the first measurement. The times leveled off rather than slowing, and the stop-training option adds advice.`,
      },
      {
        question: r`A violin student's score on a sight-reading test stops rising after a year of lessons.

Which finding would show that the plateau is a change of kind rather than an end?`,
        options: [
          r`Her tone and timing, scored separately, keep improving for years.`,
          r`Her sight-reading score stays exactly the same for years after.`,
          r`Her teacher reports that she now practices fewer hours a week.`,
          r`Other students' sight-reading scores also level off after a year.`,
        ],
        correctAnswer: 0,
        explanation: r`A plateau is a change of kind only if a second quantity keeps changing, and tone and timing improving is that second quantity. A flat sight-reading score repeats the plateau. Fewer practice hours and other students' plateaus show nothing about whether she is still improving in another way.`,
      },
    ],
  },
  [r`'Which choice does the text most strongly suggest?' What kind of statement is the answer, and how do you reach it?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Fish in a lake began dying in early June. The only factory upstream changed its cleaning chemical on May 30, and the lake's other inflowing streams showed no change in water quality.

Which choice does the text most strongly suggest?`,
        options: [
          r`The factory released poison on purpose to kill the lake's fish.`,
          r`All of the lake's fish will have died by the end of the summer.`,
          r`The factory's change may be linked to the deaths of the lake's fish.`,
          r`The factory's new chemical is banned in most other countries.`,
        ],
        correctAnswer: 2,
        explanation: r`Joining two details, the timing of the change and the clean state of the other streams, gives the one-step inference that the change may be linked to the deaths. "On purpose" invents an intent. The end-of-summer option predicts a future the text never mentions, and the banned-chemical option changes the subject.`,
      },
      {
        question: r`A letter in an archive is signed with a writer's name. Its handwriting matches three letters signed by the writer's sister and none of the writer's own letters.

Which choice does the text most strongly suggest?`,
        options: [
          r`The writer and the sister quarreled over who wrote the letter.`,
          r`The sister may have written the letter that bears the writer's name.`,
          r`The letter is the most important document in the whole archive.`,
          r`The sister forged the letter in order to deceive its recipient.`,
        ],
        correctAnswer: 1,
        explanation: r`The handwriting evidence supports one modest step: the sister may have written it. A quarrel and an intent to deceive are stories the text never tells. The letter's importance is a different subject, which the handwriting does not address.`,
      },
    ],
  },
  [r`A text lists evidence that a thing existed or happened (descriptions, announcements), then what is missing (no copy, no witness). What is the inference?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Newspapers of 1890 announced that a famous ship had been launched at a city's yard and described its paint. No yard record lists the ship, no photograph of it survives, and the workers' union, which noted every launch, recorded none that year.

Which choice does the text most strongly suggest?`,
        options: [
          r`The newspapers invented the ship in order to sell more copies.`,
          r`The surviving records do not confirm that the ship was ever built.`,
          r`The ship was built but sank before anyone could photograph it.`,
          r`The ship was never built at the yard or anywhere else at all.`,
        ],
        correctAnswer: 1,
        explanation: r`Announcements exist, and every independent check (yard record, photograph, union notes) is missing, so the cautious inference is that the record does not confirm the ship. Inventing it to sell copies, sinking it, and denying it ever existed each tell a story the text does not report.`,
      },
      {
        question: r`A painter's diary describes a large mural and names the hall where she painted it. No photograph shows the mural, and the hall's repair records mention no painting.

Which new finding would most change what the record can establish?`,
        options: [
          r`A second diary entry in which she describes the mural.`,
          r`A letter from a friend repeating what the diary said.`,
          r`A modern guidebook stating that the mural once existed.`,
          r`A dated photograph showing the mural on the hall's wall.`,
        ],
        correctAnswer: 3,
        explanation: r`The record lacks any independent confirmation, and only a dated photograph supplies one. A second diary entry is more of the same source. A friend's letter that repeats the diary and a modern guidebook both rest on that same claim rather than on separate evidence.`,
      },
    ],
  },
  [r`In a fiction excerpt a character says one thing and does another, or acts without comment. What do you infer?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The following is adapted from a short story.

At dinner Mr. Hale said he had no interest in his neighbor's new telescope. After everyone was asleep, his daughter saw him standing at the dark window, looking toward the neighbor's roof, where the telescope stood.

Which choice does the text most strongly suggest about Mr. Hale?`,
        options: [
          r`He is more curious about the telescope than he admits.`,
          r`He plans to buy a telescope larger than his neighbor's.`,
          r`He suspects that his neighbor is spying on the family.`,
          r`He has no interest at all in his neighbor's telescope.`,
        ],
        correctAnswer: 0,
        explanation: r`His words deny interest, but his action, watching the telescope late at night, is the evidence, and it requires curiosity. Taking his words over his action misses that. Buying a bigger telescope adds a plan, and suspicion of spying adds a motive the text never gives.`,
      },
      {
        question: r`The following is adapted from a short story.

The coach told the other staff that the new player was too slow for the team. That week she stayed late every evening to run extra sprint drills with him, calling out his times and nodding at each one.

Which inference goes no further than her actions require?`,
        options: [
          r`She has decided that he is the fastest player on the team.`,
          r`She plans to make the new player captain next season.`,
          r`She is more invested in the player than her words let on.`,
          r`She regrets ever calling the player too slow to others.`,
        ],
        correctAnswer: 2,
        explanation: r`Staying late every evening to drill one player requires investment in him, which her words to the staff do not show; the inference stops there. Calling him the fastest overreaches from drills to a ranking. A captaincy is a future plan, and regret is a feeling the text never states.`,
      },
    ],
  },
}
