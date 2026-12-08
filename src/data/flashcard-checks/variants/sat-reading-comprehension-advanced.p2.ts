import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-reading-comprehension-advanced`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`You need to predict Text 2's response fast on a paired-passage item`]: {
    kind: 'concept',
    more: [
      {
        question: r`Text 1: A factory's injury reports fell 60 percent after it began paying a bonus to teams with no injuries, and managers say the floor is safer. Text 2: A bonus that is lost when an injury is reported gives a team a reason to stay quiet. Fewer injuries were reported. Whether fewer occurred is a separate question. Which choice best states what Text 2 grants and what it limits?`,
        options: [r`Grants that reports fell; limits what the reports show about injuries.`, r`Grants that the floor is safer; limits how long the bonus should last.`, r`Grants that injuries fell; limits the claim that a bonus was paid.`, r`Grants nothing; holds that the managers falsified the reports.`],
        correctAnswer: 0,
        explanation: r`'Fewer injuries were reported' is the grant, and the last sentence separates reports from injuries. Text 2 does not grant that the floor is safer or that injuries fell; those are the claims it leaves open. It does grant something, and it accuses the managers of nothing.`,
      },
      {
        question: r`Text 1: A survey shows that shoppers' interest in local produce has grown, so shoppers are now buying more of it. Text 2: The survey asked shoppers whether they intended to buy local produce. Intentions rose. What the survey never recorded is what went into the baskets. Based on the texts, how would the author of Text 2 most likely respond to Text 1?`,
        options: [r`By noting that the survey's shoppers did not intend to buy local produce.`, r`By showing that shoppers bought less local produce than they had before.`, r`By advising stores to stop surveying shoppers about their intentions.`, r`By noting that the survey tracked stated intentions and not actual purchases.`],
        correctAnswer: 3,
        explanation: r`Text 2's last sentence gives the limit: the survey did not record purchases. It grants that intentions rose, so the did-not-intend option contradicts it. Text 2 has no purchase data in either direction, so it cannot show that shoppers bought less, and it gives stores no advice.`,
      },
    ],
  },
  [r`A cross-text choice begins "By denying that...", "By disputing the reported...", or "By arguing that no..."`]: {
    kind: 'concept',
    more: [
      {
        question: r`Text 1: Satellite images show that the front of the Kell glacier has advanced 200 meters in a decade, so the glacier is growing. Text 2: The front has advanced. A glacier can push forward while it thins, as ice spreads downhill, and the images show its edge and not its depth. Based on the texts, how would the author of Text 2 most likely respond to the conclusion in Text 1?`,
        options: [r`By denying that the glacier's front advanced as far as the images seem to show.`, r`By arguing that no glacier in the region has grown at all in the last decade.`, r`By accepting the advance but noting that the images do not show the ice's volume.`, r`By claiming that the glacier has thinned by more than its front has advanced.`],
        correctAnswer: 2,
        explanation: r`'The front has advanced' grants the data, and the rest limits what an image of the edge can show. The denying option contradicts that grant, and the 'no glacier' option is a sweeping denial Text 2 never makes. Text 2 says a glacier can thin while advancing, not that this one has.`,
      },
      {
        question: r`Text 2 of a pair includes the sentence 'The rise in test scores is genuine.' Text 1 had credited the rise to a new textbook. Which response does that one sentence allow you to strike before reading further?`,
        options: [r`By questioning what caused the rise in scores`, r`By disputing the reported rise in scores`, r`By doubting that the rise will last for long`, r`By asking which students the rise left out`],
        correctAnswer: 1,
        explanation: r`A text that calls the rise genuine cannot be disputing it, so the denial shape goes first. Questions about cause, duration or who was left out are all compatible with granting the rise, so that sentence alone cannot remove them.`,
      },
    ],
  },
  [r`Text 2 criticizes what Text 1's figure measures, and an option has Text 2 recommend ending, banning or postponing the program`]: {
    kind: 'concept',
    more: [
      {
        question: r`Text 1 cites a clinic's high satisfaction score as proof that its patients are well served. Text 2 says only: 'The score counts the patients who returned the form, and unhappy patients rarely return forms.' An option reads 'By arguing that the clinic should stop surveying its patients.' What is the best reason to reject it?`,
        options: [r`Text 2 denies that the clinic's patients returned any forms.`, r`Text 2 proposes a different action, a survey by telephone.`, r`Text 2 agrees that the score shows patients are satisfied.`, r`Text 2 limits what the score shows and proposes no action.`],
        correctAnswer: 3,
        explanation: r`Text 2 says who the score counts and stops there; a point about measurement is not a verdict on the survey. It does not deny that forms came back, since it describes who returned them. It suggests no telephone survey, and it doubts that the score shows satisfaction.`,
      },
      {
        question: r`Text 1: A ban on phones in class at Rowe School was followed by a 15 percent rise in quiz scores, proving that the ban helps students learn. Text 2: Quiz scores rose. The quizzes test the week's vocabulary list, a narrow slice of what a class teaches. Based on the texts, how would the author of Text 2 most likely respond to Text 1?`,
        options: [r`By observing that the quizzes capture only a small part of what is learned.`, r`By demanding that the ban be lifted until broader tests are available.`, r`By insisting that the ban be extended to every school in the district.`, r`By denying that quiz scores at Rowe School rose by 15 percent.`],
        correctAnswer: 0,
        explanation: r`Text 2 grants the rise and limits what a vocabulary quiz can show about learning. Lifting the ban and extending it are both policy leaps: Text 2 recommends nothing in either direction. The denying option contradicts 'Quiz scores rose.'`,
      },
    ],
  },
  [r`Text 1: a tutoring program raised scores by 6 points on average, so it helps students. Text 2: nearly all of the gain came from students who began in the lowest quarter. What is Text 2's response, and what is the trap?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A workshop raised employees' typing speed by an average of 10 words per minute. A closer look shows that beginners gained about 30 words per minute and experienced typists gained almost nothing. Which statement is best supported by this information?`,
        options: [r`The workshop failed, since most typists gained almost nothing.`, r`The workshop helped, but mainly those who began as beginners.`, r`The workshop helped every employee by about the same amount.`, r`The workshop helped, but mainly those with long experience.`],
        correctAnswer: 1,
        explanation: r`The average hides a split: the gain is real and sits with the beginners. Calling the workshop a failure ignores a 30-word gain, and nothing says the experienced typists were the majority. An even gain is what the average wrongly suggests, and the long-experience option reverses the two groups.`,
      },
      {
        question: r`Text 1 says a new fertilizer raised yields by an average of 8 percent across 50 farms and will therefore benefit every farm. Text 2 reads: 'Forty of those farms saw no change. The whole gain came from ten farms with sandy soil. ______' Which choice most logically completes Text 2?`,
        options: [r`The fertilizer therefore does nothing for any farm's yield.`, r`The average gain was therefore not really 8 percent at all.`, r`The fertilizer works, but not everywhere the average implies.`, r`The fertilizer should be banned from farms with clay soil.`],
        correctAnswer: 2,
        explanation: r`Ten farms gained a great deal and forty gained nothing, so the fertilizer has value in one setting and the average overstates its reach. 'Does nothing' ignores the ten sandy farms. The 8 percent average is still correct arithmetic, and Text 2 recommends no ban.`,
      },
    ],
  },
  [r`Text 1 dates a mural to 1520 because it lies under plaster applied in 1520. Text 2 points out that the plaster shows only that the mural came first. What is Text 2's response, and what is the trap?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A carved initial on a roof beam lies partly under a coat of paint that the building's records date to 1790. Which conclusion does this evidence support?`,
        options: [r`The initial was carved in 1790, the year the beam was painted.`, r`The initial was carved at some time before the paint of 1790.`, r`The initial was carved at some time after the paint of 1790.`, r`The initial was carved by the worker who painted the beam.`],
        correctAnswer: 1,
        explanation: r`Paint lying over the carving shows the carving came first, and nothing more: the evidence fixes a sequence, not a year. Dating the initial to 1790 treats order as date. A carving made after the paint would cut through it, and nothing identifies who carved it.`,
      },
      {
        question: r`Text 1: A tune appears in a songbook printed in 1731 under the name of the fiddler Tam Reoch, so historians say Reoch composed it in 1731. Text 2: A songbook prints what people are already singing. The entry shows that the tune existed by 1731. Based on the texts, how would the author of Text 2 most likely respond to the historians?`,
        options: [r`By claiming that the tune was composed in about 1700 by an earlier fiddler.`, r`By denying that the tune appears in the songbook that was printed in 1731.`, r`By accepting that the songbook fixes the tune's composition in the year 1731.`, r`By noting that the songbook shows the tune existed by 1731, not when it began.`],
        correctAnswer: 3,
        explanation: r`Text 2 accepts the entry and limits it: printing follows singing, so 1731 is a latest date for the tune's origin, not the date itself. The about-1700 option gives Text 2 a rival date and a rival maker it never names. Text 2 relies on the entry, so it does not deny it, and it rejects the historians' step.`,
      },
    ],
  },
  [r`Text 2 grants that the result happened, names two other changes made in the same year, and says the record "cannot separate" them. An option has Text 2 argue that one of those other changes was the real cause. Why is it wrong?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Text 2 of a pair reads: 'The year the reading scores rose, the school also hired an aide and shortened its classes. The scores cannot tell these apart.' Which statement overcommits Text 2 to a claim it does not make?`,
        options: [r`Text 2 holds that the aide was what raised the scores.`, r`Text 2 holds that the scores cannot isolate one cause.`, r`Text 2 holds that several changes came in a single year.`, r`Text 2 holds that the rise in scores has rival explanations.`],
        correctAnswer: 0,
        explanation: r`Text 2 names the aide as one candidate and then says the scores cannot tell the candidates apart, so crediting the aide picks a winner. The other three statements say what Text 2 does say: several changes coincided, they are rival explanations, and the scores cannot separate them.`,
      },
      {
        question: r`A town's burglaries fell in the year it installed street cameras. That year it also hired six officers, and a large employer reopened. A report says: 'The fall is real. Its cause is not something these figures identify.' Which statement would the report's author most likely accept?`,
        options: [r`The new officers contributed more to the fall than the cameras did.`, r`The cameras contributed nothing, since other changes explain the fall.`, r`The cameras may have contributed, but the figures do not show how much.`, r`The fall in burglaries was probably smaller than the town reported.`],
        correctAnswer: 2,
        explanation: r`The report grants the fall and refuses to assign it to any one change, so only the statement that leaves the cameras' share open fits. Ranking the officers above the cameras picks a winner, and 'contributed nothing' does the same in reverse. Doubting the size of the fall contradicts 'The fall is real.'`,
      },
    ],
  },
  [r`Text 1 reports that a reading scheme worked in a ten-week trial and says every district should adopt it. Text 2 notes that the trial's teachers volunteered and each had a full-time aide. What is Text 2's response, and which two options are traps?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Text 1 argues from a trial that all of a firm's drivers should use a new route-planning tool. Text 2 reads: 'The forty drivers in the trial had asked to join it, and they knew it would last a month.' An option reads 'By objecting that forty drivers are too few.' What is the best reason to reject it?`,
        options: [r`Text 2 objects to how many drivers there were, not to who they were.`, r`Text 2 accepts that the tool will work for all of the firm's drivers.`, r`Text 2 objects to who the drivers were, not to how many there were.`, r`Text 2 denies that the forty drivers improved during the trial month.`],
        correctAnswer: 2,
        explanation: r`Text 2 stresses that the drivers volunteered and knew the trial was short; it never says forty is too few. An attack on sample size is the reader's own objection, not Text 2's. Text 2 does not accept the firm-wide claim, and it says nothing against the trial's result.`,
      },
      {
        question: r`A sleep clinic reports that patients in its eight-week program fell asleep faster. All of them had enrolled voluntarily, and each met a coach every week. Which claim goes beyond what this design can support?`,
        options: [r`The program would work as well for people assigned to it without a coach.`, r`The program's volunteers fell asleep faster by the end of the eight weeks.`, r`The program's results were obtained with weekly coaching for each patient.`, r`The program's effect on unwilling patients is not shown by these results.`],
        correctAnswer: 0,
        explanation: r`The result holds under the trial's conditions: willing patients with weekly coaching. Extending it to people who did not choose the program and have no coach reaches a setting the design never observed. The other three statements stay inside what was observed or state the limit itself.`,
      },
    ],
  },
  [r`Text 1: a free online library has opened university lectures to everyone. Text 2: the lectures reached people who already had fast internet and free evenings. What response fits Text 2, and what are the two planted options?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Text 1 claims that a museum's free Sundays have opened it to everyone. Text 2 reads: 'Free Sundays filled the galleries. They filled them with people who do not work on Sundays.' Which choice names the group that Text 2 says was left out?`,
        options: [r`People who visited the galleries on free Sundays`, r`People who could afford the museum's usual price`, r`People who live far from the museum's galleries`, r`People whose jobs keep them at work on Sundays`],
        correctAnswer: 3,
        explanation: r`Text 2 grants that the galleries filled and then says who filled them, which points to the people who could not come: those working on Sundays. The Sunday visitors are the ones who benefited. Text 2 says nothing about the usual price or about distance.`,
      },
      {
        question: r`Text 1 claims that a town's new night classes opened education to all adults. Text 2 reads: 'Enrollment was strong. Every class met at six, when shift workers were on the floor.' Which choice gives both halves of Text 2's response?`,
        options: [r`Adults did enroll; the classes therefore reached all adults.`, r`Adults did enroll; those on evening shifts could not attend.`, r`Few adults enrolled; those on evening shifts stayed away.`, r`Adults did enroll; the classes were poorly taught at night.`],
        correctAnswer: 1,
        explanation: r`'Enrollment was strong' is the agreement, and the timing of the classes names the party left out, shift workers. The reached-all-adults option is full agreement and drops the limit. 'Few adults enrolled' contradicts the first sentence, and Text 2 says nothing about the teaching.`,
      },
    ],
  },
  [r`Text 2 opens by granting Text 1's data, and an option has Text 2 agree with Text 1's conclusion or recommendation "because the results are so consistent"`]: {
    kind: 'concept',
    more: [
      {
        question: r`Text 1 uses a survey to recommend a permanent change to a park's opening hours. Text 2 reads: 'The survey's numbers are sound. They describe one summer.' A student chooses 'Text 2 agrees with the recommendation, since it calls the numbers sound.' What has the student confused?`,
        options: [r`Rejecting the data with rejecting the advice drawn from it`, r`Accepting the advice with accepting a rival recommendation`, r`Accepting the data with accepting the advice drawn from it`, r`Questioning the data with questioning the survey's authors`],
        correctAnswer: 2,
        explanation: r`Text 2 accepts the numbers and then limits them to one summer, which undercuts a permanent change. The student read the concession about the data as agreement with the recommendation. Text 2 rejects no data, offers no rival recommendation, and says nothing about the survey's authors.`,
      },
      {
        question: r`Text 1: Three studies found that shoppers given smaller carts bought less junk food, so stores should shrink their carts. Text 2: The three studies are careful, and their finding stands. All three ran in stores where shoppers walked home. With which statement would the author of Text 2 most likely agree?`,
        options: [r`The finding is sound, so stores everywhere should shrink carts.`, r`The finding is unsound, because the three studies were careless.`, r`The finding is sound, and it shows that shoppers prefer to walk.`, r`The finding is sound, but it may not hold where shoppers drive.`],
        correctAnswer: 3,
        explanation: r`Text 2 grants the finding and then names what all three studies shared, shoppers on foot, which limits how far the advice reaches. Agreeing that stores everywhere should shrink carts treats the concession as agreement with the recommendation. Text 2 calls the studies careful, and it makes no claim about what shoppers prefer.`,
      },
    ],
  },
  [r`An overall-structure question, with choices whose verbs are advocates, urges, proves, predicts`]: {
    kind: 'concept',
    more: [
      {
        question: r`A text reads: 'Sea otters were hunted out of Corvin Bay by 1900. After their return in 1985, the urchins they eat declined, and the kelp that urchins graze recovered.' An option says the text 'recommends reintroducing otters to other bays.' Why does the option fail?`,
        options: [r`No sentence makes a recommendation; the text only reports events.`, r`No sentence mentions otters; the text only reports on the kelp.`, r`The text recommends removing otters, not reintroducing them.`, r`The text predicts the kelp's decline, not the otters' return.`],
        correctAnswer: 0,
        explanation: r`'Recommends' needs the author to recommend something on the page, and both sentences only report what happened. The text does mention otters, in both sentences. It recommends nothing in either direction, and it reports the kelp's recovery as a past event, not a prediction.`,
      },
      {
        question: r`In 1998 the town of Ostra replaced its traffic lights with roundabouts. Collisions at the junctions fell by half within two years. Journey times, drivers were surprised to find, fell as well. Which choice best describes the overall structure of the text?`,
        options: [r`It reports a change and then argues that other towns should copy it.`, r`It reports a change and then two results that followed from it.`, r`It reports two results and then predicts a change that will follow.`, r`It reports a change and then defends it against drivers' objections.`],
        correctAnswer: 1,
        explanation: r`The moves are a change (roundabouts) and two outcomes (fewer collisions, shorter journeys). No sentence argues that other towns should follow. The change comes first and nothing is predicted, and the drivers are surprised, not objecting, so there is nothing to defend against.`,
      },
    ],
  },
}
