import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-reading-comprehension-advanced`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`A text reports what people commonly say, then gives a very short sentence of the author's own, such as "The legend is convenient." What is that sentence's function?`]: {
    question: r`Residents of Tolven have long said that the iron gates of their park were forged from a wrecked ship's anchor. The story is too good. Foundry ledgers show the gates were ordered from a catalog in 1902, and no ship has ever been lost near Tolven. Which choice best describes the function of the second sentence in the text as a whole?`,
    options: [r`It introduces the foundry ledgers that record the catalog order.`, r`It praises the residents for preserving a piece of local history.`, r`It shifts from reporting the residents' story to casting doubt on it.`, r`It concedes that the story is accurate before adding a detail.`],
    correctAnswer: 2,
    explanation: r`Sentence 1 reports the story, and the short second sentence withdraws the author's support; the ledgers then make the case against it. The ledgers arrive a sentence later, so the sentence does not introduce them. Nothing is praised, and 'too good' signals doubt, not a concession.`,
  },
  [r`A text says biographers have long mocked a painter's first critics, then adds "The mockery is unearned." An option reads "It criticizes the first critics for misjudging the painter." What is wrong with it?`]: {
    question: r`Critics have long sneered at the engineers who rejected the 1890 tunnel plan as timid. The sneer comes easily from a century away. The engineers had no pump able to keep such a tunnel dry, and the first one that could was built in 1911. Which choice best describes the function of the second sentence in the text as a whole?`,
    options: [r`It suggests that the critics' judgment of the engineers is unfair.`, r`It suggests that the engineers' rejection of the plan was timid.`, r`It explains which pumps the engineers used to keep tunnels dry.`, r`It concedes that the critics know more than the engineers did.`],
    correctAnswer: 0,
    explanation: r`The sentence is aimed at the critics' sneer: 'comes easily' belittles it, and the next sentence defends the engineers. The 'timid' option joins a criticism to the engineers, the wrong target. The sentence says nothing about which pumps were used, and it grants the critics nothing.`,
  },
  [r`A text opens "Every gardener knows that tomatoes ripen faster on a sunny sill," gives the usual reason (the light), then shows that warmth, not light, does the work. What is the first sentence's function, and which option is the trap?`]: {
    question: r`Hikers know that the last mile of a trail feels longer than the first. Most blame tired legs. But in one study, rested walkers on a short flat loop still judged its final stretch the longest: with the end in view, people check their progress more often, and time drags. Which choice best describes the function of the first sentence in the text as a whole?`,
    options: [r`It states a mistaken belief about hiking that the text then goes on to refute.`, r`It reports the finding of the study that the text then describes in detail.`, r`It gives the author's own explanation, which the study later confirms.`, r`It presents a familiar experience whose usual explanation the text then replaces.`],
    correctAnswer: 3,
    explanation: r`The experience (the last mile feels longer) is kept; the study replaces only the reason for it, tired legs. So the sentence is a setup, not a misconception to be refuted. The study's finding comes in the third sentence, and the first sentence offers no explanation at all.`,
  },
  [r`Mid-argument, the author grants the other side a point: "The savings are real." "The figure is not in dispute." What is the sentence's function, and what does the next sentence do?`]: {
    question: r`A shop reports that its new loyalty card raised the average purchase by 12 percent. The receipts are not in dispute. Cardholders, however, were the shop's biggest spenders before the card existed, so the comparison with other customers shows little. Which choice best describes the function of the second sentence in the text as a whole?`,
    options: [r`It endorses the shop's view that the card made customers spend more.`, r`It accepts the shop's figure so that the objection can target the comparison.`, r`It withdraws the doubt about the figure raised in the first sentence.`, r`It describes how the shop's receipts record each customer's purchase.`],
    correctAnswer: 1,
    explanation: r`The author grants the number and then, after 'however,' attacks what it is compared with. Agreement covers the figure only, so the sentence does not endorse the shop's conclusion. The first sentence raised no doubt to withdraw, and nothing describes how receipts work.`,
  },
  [r`A text describes an odd choice by a designer, then says "The omission is not carelessness" and gives the designer's reason. No one in the text called it careless. What is the sentence's function?`]: {
    question: r`The novelist Dara Okoye gives the narrator of her latest book no name. The gap is not a lapse. A person with no name, she has said, can be mistaken for anyone, and the plot depends on such mistakes. Which choice best describes the function of the second sentence in the text as a whole?`,
    options: [r`It concedes a weakness in the book before defending the novelist.`, r`It rules out a likely misreading before giving the choice's purpose.`, r`It rejects a reviewer's complaint that the text has just reported.`, r`It explains how the plot depends on cases of mistaken identity.`],
    correctAnswer: 1,
    explanation: r`No one in the text has called the missing name a lapse; the author denies that reading in advance and then gives Okoye's reason. A sentence that denies a flaw cannot be conceding one. No reviewer is mentioned, and the plot's dependence on mistakes is explained in the third sentence.`,
  },
  [r`Options offer three roles for one short sentence: it rejects a stated view, it grants part of a view, or it rules out a misreading. How do you tell the turn, the concession and the headed-off objection apart?`]: {
    question: r`A text reads: 'The mayor says the new market doubled weekend visitors. The gate counts support her. They do not show that the visitors spent anything.' Which role does the second sentence play?`,
    options: [r`A turn: it rejects a view held in the text, and the case against it follows.`, r`A headed-off objection: it denies a view no one in the text has stated.`, r`A setup: it gives a familiar fact whose usual explanation is replaced.`, r`A concession: it accepts part of a view, and an attack on the rest follows.`],
    correctAnswer: 3,
    explanation: r`The second sentence agrees with the mayor about the counts, and the next sentence says what the counts leave unshown. A turn or a headed-off objection would reject something, and this sentence accepts. No explanation of a familiar fact is replaced, so it is not a setup.`,
  },
  [r`A text reports a puzzling result (a fix was made and the numbers did not move), gives two facts, and ends with a sentence that adds no fact but joins the two into a cause. What is the last sentence's function?`]: {
    question: r`A school lengthened its lunch break to cut afternoon lateness, and lateness did not change. Teachers called the change pointless. But the late students nearly all ride one bus that returns from the sports field at 1:20, and the longer break still ends at 1:15. A break that ends before the bus arrives cannot help the students who ride it. Which choice best describes the function of the last sentence in the text as a whole?`,
    options: [r`It accounts for the unchanged lateness by linking the break's end to the bus's return.`, r`It agrees with the teachers that lengthening the lunch break was a pointless change.`, r`It adds a new problem with the lunch break that the text had not yet mentioned.`, r`It repeats the teachers' complaint about the break in somewhat stronger language.`],
    correctAnswer: 0,
    explanation: r`The third sentence gives two facts (when the bus returns, when the break ends), and the last sentence joins them into a cause for the null result. The teachers say the change was pointless; the author says why it missed, which is a different claim. No new problem is added, because both facts were already stated.`,
  },
  [r`A text describes a travel book famous for its maps, then says bluntly "The maps are a pretext," and the next sentence names what the book is really about. What is the short sentence's function?`]: {
    question: r`Hana Sato's memoir is sold as a book about long-distance swimming, and half its pages describe races. The swimming is a frame. Each race is told so that Sato can return to the sister who taught her to swim, and the final chapter leaves the water altogether. Which choice best describes the function of the second sentence in the text as a whole?`,
    options: [r`It concedes that the memoir's accounts of the races are inaccurate.`, r`It explains why the memoir is sold as a book about swimming.`, r`It signals that the races serve the memoir's real subject, the sister.`, r`It criticizes Sato for writing too little about her sister.`],
    correctAnswer: 2,
    explanation: r`The next sentence says each race is told 'so that' Sato can return to her sister, so the short sentence marks the swimming as a means. Calling the swimming a frame admits no inaccuracy. Why the book is sold as a swimming book is explained by the first sentence, and Sato is not criticized.`,
  },
  [r`A text ends: "The cottage may rest on a medieval foundation. Its walls are Victorian." What do these final sentences do, and which two kinds of option overshoot?`]: {
    question: r`A family letter says the violin was made by the master Lorenzo Vati, and its varnish matches his recipe. The wood of its top, however, was cut from a tree felled twelve years after his death. Vati may have drawn the pattern it follows. He did not make this instrument. Which choice best describes the function of the last two sentences in the text as a whole?`,
    options: [r`They prove that Vati had nothing to do with the violin or with its design.`, r`They urge the family to stop describing the violin as a work by Vati.`, r`They restate the letter's claim about the violin in more cautious terms.`, r`They state what the wood shows while allowing that the design may be Vati's.`],
    correctAnswer: 3,
    explanation: r`The last sentence draws the firm result (Vati did not build it), and the sentence before leaves open that the pattern is his. The 'nothing to do with' option erases the 'may.' The text gives the family no advice, and the letter's claim is contradicted, not restated.`,
  },
  [r`A text gives the received account ("the factory's closing in 1970 emptied the village"), then a fact flagged by "though": "The school's enrollment, though, kept rising until 1985." What is that sentence's function?`]: {
    question: r`The canal's opening in 1825 is said to have ruined the coaching inns along the old road, and local histories date the inns' decline from that year. The largest inn, though, added a second stable in 1841. Whatever the canal did, it did not empty the road at once. Which choice best describes the function of the second sentence in the text as a whole?`,
    options: [r`It shows that the canal's opening brought new business to the inns.`, r`It supplies a fact that unsettles the histories' account of the decline.`, r`It corrects the date of the canal's opening from 1825 to 1841.`, r`It explains why local histories date the decline from 1825.`],
    correctAnswer: 1,
    explanation: r`An inn that was expanding in 1841 does not fit a decline dated from 1825, and the last sentence draws that consequence. The text never says the canal helped the inns; the fact is used only to break the received account. The canal's date is not disputed, and the sentence undercuts the histories' dating instead of explaining it.`,
  },
  [r`You need to predict Text 2's response fast on a paired-passage item`]: {
    question: r`Text 1: A language app reports that its users now complete twice as many lessons a week and concludes that they are learning faster. Text 2: Last spring the app cut each lesson from twenty exercises to eight. Users do finish more lessons. Whether they learn more in a week is not something a lesson count shows. Based on the texts, how would the author of Text 2 most likely respond to the conclusion in Text 1?`,
    options: [r`By denying that users complete more lessons each week than they did before.`, r`By arguing that users now learn more slowly than they did before the change.`, r`By accepting the lesson count while doubting that it measures how fast users learn.`, r`By urging the app to restore its longer lessons until learning is measured.`],
    correctAnswer: 2,
    explanation: r`Text 2's last sentence states the limit, and 'Users do finish more lessons' is what it grants: true as measured, but the measure is not the thing claimed. The denying option contradicts the grant. Text 2 does not say learning slowed, only that the count cannot tell, and it recommends nothing.`,
  },
  [r`A cross-text choice begins "By denying that...", "By disputing the reported...", or "By arguing that no..."`]: {
    question: r`Text 1: After a firm let its staff work from home, sick days fell by a quarter, and the firm concludes that its staff are healthier. Text 2: Sick days did fall. A worker with a cold who once stayed home now logs in from the sofa, and no sick day is recorded. Which response can be eliminated because Text 2 explicitly grants the point it denies?`,
    options: [r`By disputing that sick days fell after staff began working from home.`, r`By suggesting that staff with minor illnesses now work instead of resting.`, r`By questioning whether fewer sick days show that the staff are healthier.`, r`By observing that a recorded sick day and an illness are different things.`],
    correctAnswer: 0,
    explanation: r`Text 2 says 'Sick days did fall,' so a response that disputes the fall dies on that one sentence. The other three all describe what Text 2 does: it accepts the count and questions whether the count shows better health, using the worker with a cold as its example.`,
  },
  [r`Text 2 criticizes what Text 1's figure measures, and an option has Text 2 recommend ending, banning or postponing the program`]: {
    question: r`Text 1: Since a district gave every student a tablet, homework completion has risen from 70 to 85 percent, so the tablets are improving learning. Text 2: The tablet marks an assignment complete when it is submitted, blank or not. Completion rose. What the students learned is not in that number. Which response goes wrong by adding a recommendation that Text 2 never makes?`,
    options: [r`By proposing that the district take the tablets back from its students.`, r`By pointing out that the completion figure counts submissions, not learning.`, r`By denying that homework completion rose after the tablets were handed out.`, r`By arguing that students learned less once they were given the tablets.`],
    correctAnswer: 0,
    explanation: r`Text 2 makes a point about what the figure measures and proposes no action, so taking the tablets back is a policy leap. The counts-submissions option is Text 2's actual response. The denying option is wrong for a different reason (Text 2 grants the rise), and the learned-less option overcommits.`,
  },
  [r`Text 1: a tutoring program raised scores by 6 points on average, so it helps students. Text 2: nearly all of the gain came from students who began in the lowest quarter. What is Text 2's response, and what is the trap?`]: {
    question: r`Text 1: Free bus passes raised seniors' ridership by an average of four trips a month, so the passes are getting the city's seniors out of the house. Text 2: The average is built from two groups. Seniors living within a block of a stop rode far more; those living farther away rode exactly as before. Based on the texts, how would the author of Text 2 most likely respond to Text 1?`,
    options: [r`By concluding that the pass had no effect on how often seniors rode the bus.`, r`By denying that seniors' average ridership rose by four trips each month.`, r`By granting the pass some value while noting that its effect fell on one group.`, r`By proposing that the city move its bus stops closer to seniors' homes.`],
    correctAnswer: 2,
    explanation: r`Text 2 accepts the average and shows that the gain sits with seniors near a stop, so the pass helps but not evenly. 'No effect' ignores the group that rode far more. Text 2 explains the average instead of denying it, and it proposes nothing about bus stops.`,
  },
  [r`Text 1 dates a mural to 1520 because it lies under plaster applied in 1520. Text 2 points out that the plaster shows only that the mural came first. What is Text 2's response, and what is the trap?`]: {
    question: r`Text 1: A coin struck in 310 CE was found beneath the floor of the Dessa bathhouse, so archaeologists date the bathhouse to 310. Text 2: A coin under a floor shows that the floor was laid after the coin was struck. It does not show how long after; coins stayed in use for generations. Based on the texts, how would the author of Text 2 most likely respond to the archaeologists' dating?`,
    options: [r`By arguing that the bathhouse was built in about 400, long after the coin was struck.`, r`By objecting that the coin sets an earliest date for the floor, not the date itself.`, r`By disputing that the coin found beneath the bathhouse floor was struck in 310.`, r`By agreeing that the coin shows the bathhouse was built in the year 310.`],
    correctAnswer: 1,
    explanation: r`The coin fixes an order (coin, then floor) and so gives only the earliest possible date. The about-400 option hands Text 2 a rival date; it says the gap is unknown, not that it knows the gap. Text 2 accepts the coin's date, and it rejects the step from coin to building date.`,
  },
  [r`Text 2 grants that the result happened, names two other changes made in the same year, and says the record "cannot separate" them. An option has Text 2 argue that one of those other changes was the real cause. Why is it wrong?`]: {
    question: r`Text 1: After a café switched to a new roaster, weekly sales rose 20 percent, and the owner credits the coffee. Text 2: That month the café also extended its hours, and a rival across the street closed. Sales rose. The till cannot say which of the three brought the customers. Based on the texts, how would the author of Text 2 most likely respond to the owner's explanation?`,
    options: [r`By arguing that the rival's closing, not the coffee, brought in the new customers.`, r`By doubting that the café's weekly sales really rose by as much as 20 percent.`, r`By claiming that the new roaster's coffee had no effect on the café's sales.`, r`By noting that other changes coincided, so the coffee cannot be given sole credit.`],
    correctAnswer: 3,
    explanation: r`Text 2 grants the rise and names three candidates that the till 'cannot say' among. The rival's-closing option picks a winner, which is the choice Text 2 declines to make. The doubting option contradicts 'Sales rose,' and 'no effect' turns 'cannot be credited alone' into a denial.`,
  },
  [r`Text 1 reports that a reading scheme worked in a ten-week trial and says every district should adopt it. Text 2 notes that the trial's teachers volunteered and each had a full-time aide. What is Text 2's response, and which two options are traps?`]: {
    question: r`Text 1: In a two-year trial on a research farm, planting clover between rows of maize cut fertilizer use by a third, and any farm could do the same. Text 2: The research farm had agronomists who checked the clover weekly and reseeded bare patches by hand. Fertilizer use fell. A working farm has no such staff. Based on the texts, how would the author of Text 2 most likely respond to the claim in Text 1 about other farms?`,
    options: [r`By objecting that a single research farm is too small a sample to show anything.`, r`By holding that the result reflects the trial's staffing and may not carry over.`, r`By predicting that clover will certainly raise fertilizer use on working farms.`, r`By denying that the research farm used less fertilizer during the two-year trial.`],
    correctAnswer: 1,
    explanation: r`Text 2 grants the result and names a condition of the trial, dedicated agronomists, that working farms lack. Its objection is to that condition, not to the number of farms, so the sample-size option is not Text 2's point. It predicts nothing 'certainly,' and it says outright that fertilizer use fell.`,
  },
  [r`Text 1: a free online library has opened university lectures to everyone. Text 2: the lectures reached people who already had fast internet and free evenings. What response fits Text 2, and what are the two planted options?`]: {
    question: r`Text 1: A city's rooftop-solar rebate has brought cheap power to its residents: 9,000 homes installed panels in two years. Text 2: A rebate for a roof helps those who own one. The panels went up on owners' houses; the city's renters, half its residents, pay what they paid before. Based on the texts, how would the author of Text 2 most likely respond to Text 1?`,
    options: [r`By agreeing that panels spread while noting that renters could not benefit.`, r`By agreeing that the rebate brought cheap power to the city's residents.`, r`By denying that many homes installed panels in the rebate's two years.`, r`By arguing that the rebate should be ended until renters are included.`],
    correctAnswer: 0,
    explanation: r`Text 2 accepts that the panels went up and adds who was left out: renters, who have no roof to put them on. Full agreement drops that second half, and the denying option drops the first. Text 2 says nothing about ending the rebate.`,
  },
  [r`Text 2 opens by granting Text 1's data, and an option has Text 2 agree with Text 1's conclusion or recommendation "because the results are so consistent"`]: {
    question: r`Text 1: Across nine trials, players who warmed up with a weighted bat swung faster in their next at-bat, so coaches should make the weighted bat part of every warm-up. Text 2: The nine trials agree, and the effect is real. Each measured one swing taken within a minute; none measured a swing in the sixth inning. Based on the texts, how would the author of Text 2 most likely respond to the recommendation in Text 1?`,
    options: [r`By endorsing the rule for every warm-up, since the nine trials agree so closely.`, r`By rejecting the trials' result, since each one measured only a single swing.`, r`By proposing that weighted bats be banned until full games have been studied.`, r`By accepting the trials' result while doubting that it supports a rule for whole games.`],
    correctAnswer: 3,
    explanation: r`Text 2 grants the data ('the effect is real') in order to question the step to a rule for every warm-up: no trial looked beyond the first minute. The endorsing option mistakes that concession for agreement with the advice. Text 2 does not reject the result, and it proposes no ban.`,
  },
  [r`An overall-structure question, with choices whose verbs are advocates, urges, proves, predicts`]: {
    question: r`For decades the Varga archive filed its photographs by donor. A 2010 audit found that a third of the prints could not be located under that system. The archive has since refiled the collection by date and place, a scheme a few donors dislike. Which choice best describes the overall structure of the text?`,
    options: [r`It reports donors' objections to a filing scheme and then defends the scheme against them.`, r`It describes a filing system, recommends a better one, and predicts that donors will agree.`, r`It describes a filing system, reports a problem found in it, and notes the change made.`, r`It compares two filing systems and argues that the older of the two served the archive better.`],
    correctAnswer: 2,
    explanation: r`The moves in order are a system, a flaw the audit found, and the refiling. The donors' dislike sits in a trailing clause and is never answered, so no defense takes place. The author recommends and predicts nothing, and nothing argues that filing by donor worked better.`,
  },
}
