import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-reading-comprehension-advanced`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`A text reports what people commonly say, then gives a very short sentence of the author's own, such as "The legend is convenient." What is that sentence's function?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Field guides have long described the marsh wren as a shy bird that avoids people. The description rests on habit, not observation. In three seasons of counts, wrens nested within a few meters of a busy boardwalk as often as in the closed part of the marsh. Which choice best describes the function of the second sentence in the text as a whole?`,
        options: [r`It moves from stating the guides' description to challenging its basis.`, r`It reports the counts that were made beside the busy boardwalk.`, r`It faults the people who counted wrens for disturbing the nests.`, r`It supports the guides' description with a further observation.`],
        correctAnswer: 0,
        explanation: r`The first sentence states what the guides say; the second says that claim has no good basis, and the counts follow as the case against it. The counts are in the third sentence. The criticism is aimed at the guides' description, not at the counters, and the sentence opposes the description instead of supporting it.`,
      },
      {
        question: r`A text begins: 'Coaches have long told runners that stretching before a race prevents injury. The advice has outlived its evidence.' Given the function of the second sentence, what will the rest of the text most likely do?`,
        options: [r`Describe the stretches that coaches most often recommend`, r`Explain how the coaches' advice has prevented injuries`, r`Urge race officials to ban stretching before each race`, r`Present findings that fail to support the coaches' advice`],
        correctAnswer: 3,
        explanation: r`The second sentence is a turn: it withdraws support from the view just reported, so the case against that view should follow. Describing the stretches or explaining how the advice works would continue the report, not dispute it. A ban is a recommendation that a turn does not promise.`,
      },
    ],
  },
  [r`A text says biographers have long mocked a painter's first critics, then adds "The mockery is unearned." An option reads "It criticizes the first critics for misjudging the painter." What is wrong with it?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A text reads: 'Reviewers praised the film's director for cutting the novel's long final chapter. The praise overlooks what the chapter did. Without it, the heroine's last decision has no motive.' At what is the second sentence's criticism aimed?`,
        options: [r`The novelist's long final chapter`, r`The heroine's unmotivated decision`, r`The reviewers' praise of the cut`, r`The director's earlier film work`],
        correctAnswer: 2,
        explanation: r`The subject of the sentence is 'the praise,' so the target is the reviewers' judgment. The chapter is being defended, since the text says it gave the heroine her motive. The decision lacks a motive only in the film, as a result of the cut, and no earlier films are mentioned.`,
      },
      {
        question: r`A text reads: 'Later botanists laughed at Mara Venn for classing a fungus as a plant. The laughter ignores her tools. No microscope of her day could show the cell walls that separate the two.' A student picks the option 'It criticizes Venn for a mistake in classification.' Which statement best explains the student's error?`,
        options: [r`The sentence is aimed at the microscopes of the day, not at Venn.`, r`The sentence is aimed at the later botanists' laughter, not at Venn.`, r`The sentence makes no criticism and only describes Venn's tools.`, r`The sentence is aimed at Venn's tools, which she chose carelessly.`],
        correctAnswer: 1,
        explanation: r`The sentence criticizes the laughter for ignoring something, and the next sentence defends Venn. The student joined the criticism to a person the text mentions but does not fault. The microscopes are the reason the laughter is unfair, not the target, and nothing says Venn chose her tools carelessly.`,
      },
    ],
  },
  [r`A text opens "Every gardener knows that tomatoes ripen faster on a sunny sill," gives the usual reason (the light), then shows that warmth, not light, does the work. What is the first sentence's function, and which option is the trap?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A text reads: 'Cooks know that onions cut with a sharp knife sting the eyes less. The reason usually given is speed. In fact a sharp blade crushes fewer cells, so less irritant is released.' Which statement about the text is accurate?`,
        options: [r`It rejects the cooks' observation and the reason given for it.`, r`It keeps the cooks' observation and confirms the reason given for it.`, r`It rejects the cooks' observation but keeps the reason given for it.`, r`It keeps the cooks' observation and replaces the reason given for it.`],
        correctAnswer: 3,
        explanation: r`The text never doubts that sharp knives cause less stinging; 'In fact' replaces speed with crushed cells as the reason. Any option that says the observation is rejected treats a setup as a misconception. The usual reason is replaced, not confirmed.`,
      },
      {
        question: r`Parents have long noticed that children are livelier at parties. The usual culprit is sugar. Yet in trials where the party food was secretly sugar-free, parents still rated their children as livelier: the party, not the cake, does it. Which choice best describes the function of the first sentence in the text as a whole?`,
        options: [r`It introduces a common observation that the text goes on to explain differently.`, r`It introduces a false belief about parties that the trials go on to disprove.`, r`It summarizes the trials in which children were given sugar-free party food.`, r`It offers the author's conclusion, which the next sentence then restates.`],
        correctAnswer: 0,
        explanation: r`Children's liveliness at parties is accepted throughout; what changes is the explanation, from sugar to the party itself. The 'false belief' option mistakes the surviving observation for the rejected explanation. The trials appear in the third sentence, and the next sentence gives the usual culprit, not a restatement.`,
      },
    ],
  },
  [r`Mid-argument, the author grants the other side a point: "The savings are real." "The figure is not in dispute." What is the sentence's function, and what does the next sentence do?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A text reads: 'The school reports that suspensions fell by half after it hired a counselor. The count is correct.' Given the function of the second sentence, which sentence would most logically come next?`,
        options: [r`The counselor therefore deserves the credit the school has given her.`, r`That year, however, the school also narrowed what counts as a suspension.`, r`The school's records, however, were found to contain many errors.`, r`Counselors usually train for two years before working in a school.`],
        correctAnswer: 1,
        explanation: r`A concession grants the data and is followed by what remains wrong, here a reason the count may not mean what the school thinks. Giving the counselor full credit would make the concession pointless. Saying the records contain errors takes back the point just granted, and the training fact does not bear on the argument.`,
      },
      {
        question: r`A text reads: 'Supporters say the new bridge cut the average commute by nine minutes. The stopwatch does not lie. But the nine minutes were saved by drivers; bus riders, rerouted around the bridge, now travel longer.' Which choice best states what the author accepts and what the author questions?`,
        options: [r`Accepts the bridge's value; questions the measured saving.`, r`Accepts that riders gained; questions whether drivers did.`, r`Accepts the measured saving; questions who received it.`, r`Accepts nothing; questions the supporters' honesty.`],
        correctAnswer: 2,
        explanation: r`'The stopwatch does not lie' grants the nine minutes, and the sentence after 'But' narrows the dispute to who got them. The author never questions the measurement itself. The text says drivers gained and riders lost, the reverse of the riders-gained option, and no one's honesty is questioned.`,
      },
    ],
  },
  [r`A text describes an odd choice by a designer, then says "The omission is not carelessness" and gives the designer's reason. No one in the text called it careless. What is the sentence's function?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The footpath across Hale Common bends sharply around an empty patch of grass. The bend is no surveyor's error. An oak stood there when the path was laid, and the walkers who wore the route kept clear of its roots. Which choice best describes the function of the second sentence in the text as a whole?`,
        options: [r`It admits that the path was badly laid and then excuses those who laid it.`, r`It dismisses an explanation a reader might assume and prepares for the true one.`, r`It disputes the account of the path that local walkers have long given.`, r`It reports that an oak once stood on the common where the path bends.`],
        correctAnswer: 1,
        explanation: r`A reader seeing a pointless bend might assume a mistake; the sentence rules that out, and the oak follows as the real reason. It denies an error, so it admits nothing. The text reports no account by local walkers to dispute, and the oak is in the third sentence.`,
      },
      {
        question: r`A text reads: 'The composer ends the symphony in the middle of a phrase. This is not a failure of nerve. She wanted listeners to finish the melody themselves.' Why is the second sentence a headed-off objection and not a turn?`,
        options: [r`The author goes on to agree that the ending is a failure of nerve.`, r`Critics in the text have said the ending shows a failure of nerve.`, r`The sentence grants part of a view and then attacks the rest of it.`, r`No one in the text has said the ending shows a failure of nerve.`],
        correctAnswer: 3,
        explanation: r`A turn rejects a view that someone in the text holds; here nobody has voiced the 'failure of nerve' reading, so the author is ruling out a reading the reader might adopt. If critics had said it, the sentence would be a turn. The author does not agree with the reading, and nothing is granted, so it is not a concession.`,
      },
    ],
  },
  [r`Options offer three roles for one short sentence: it rejects a stated view, it grants part of a view, or it rules out a misreading. How do you tell the turn, the concession and the headed-off objection apart?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A text reads: 'Guidebooks call the Arle fountain a gift from a grateful duke. The gratitude is invented. Town accounts show the council paid for every stone and billed the duke, who never settled.' Which role does the second sentence play?`,
        options: [r`A turn, since it rejects a view that the guidebooks hold.`, r`A concession, since it accepts part of the guidebooks' view.`, r`A headed-off objection, since no one has stated the view.`, r`A relabel, since it names the fountain's actual subject.`],
        correctAnswer: 0,
        explanation: r`The guidebooks state the view in the first sentence, the second sentence rejects it, and the accounts follow as the case against it. Nothing is accepted, so it is not a concession. The view has been stated by someone in the text, which rules out a headed-off objection, and a fountain has no 'actual subject' to relabel.`,
      },
      {
        question: r`A text reads: 'The potter left one side of every bowl unglazed. The bare side is not thrift. Unglazed clay grips a wet hand, and these bowls were made for a ship's galley.' Which role does the second sentence play?`,
        options: [r`A turn: it rejects a reading that a group named in the text has proposed.`, r`A concession: it grants a point so that a narrower objection can follow.`, r`A headed-off objection: it denies a reading that nobody in the text proposed.`, r`A measured conclusion: it states only what the evidence can establish.`],
        correctAnswer: 2,
        explanation: r`No one in the text has called the bare side thrift, and the author's own reading (grip for wet hands) follows, which is the mark of a headed-off objection. A turn needs a stated view to reject, and no group has proposed one. The sentence grants nothing, and it comes before the evidence, not after it.`,
      },
    ],
  },
  [r`A text reports a puzzling result (a fix was made and the numbers did not move), gives two facts, and ends with a sentence that adds no fact but joins the two into a cause. What is the last sentence's function?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A text reads: 'A farm added a second well to raise its wheat yield, and the yield stayed flat. Neighbors said the well was money thrown away. But the wheat fields lie uphill, and the new well's pump reaches only the lower pasture. Water that cannot climb to the wheat cannot raise its yield.' How does the author's position differ from the neighbors'?`,
        options: [r`The neighbors judge the well a waste; the author argues that the yield in fact rose.`, r`The neighbors explain why the yield stayed flat; the author judges the well a waste.`, r`The neighbors judge the well a waste; the author explains why the yield stayed flat.`, r`The neighbors defend the well's cost; the author explains why the yield stayed flat.`],
        correctAnswer: 2,
        explanation: r`The neighbors give a verdict (money thrown away), and the author gives a cause (the pump does not reach the wheat). Explaining a failure is not the same as siding with the critics. The author accepts that the yield stayed flat, and the neighbors neither explain the result nor defend the cost.`,
      },
      {
        question: r`A text reads: 'A gym extended its hours to midnight to attract new members, and membership did not grow. The owner blamed the weather. But the last bus from the district leaves at 9:40, and few residents own cars. Later hours offer nothing to people who cannot get home.' How does the third sentence relate to the last sentence?`,
        options: [r`It supplies the facts that the last sentence joins into an explanation.`, r`It supplies the owner's view, which the last sentence then rejects.`, r`It supplies a new puzzle, which the last sentence leaves unsolved.`, r`It supplies an explanation that the last sentence simply repeats.`],
        correctAnswer: 0,
        explanation: r`The third sentence gives two facts, the bus time and the lack of cars; the last sentence adds no fact and ties them to the flat membership. The owner's view is the second sentence. The facts resolve the puzzle instead of adding one, and the third sentence states facts without yet drawing the causal link.`,
      },
    ],
  },
  [r`A text describes a travel book famous for its maps, then says bluntly "The maps are a pretext," and the next sentence names what the book is really about. What is the short sentence's function?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A text reads: 'Viewers remember the Oram documentary for its footage of glaciers. The ice is a backdrop. The film follows one family of mountain guides through four seasons, and its last half hour never leaves their kitchen.' Based on the text, what is the documentary's actual subject?`,
        options: [r`The glaciers that the footage records`, r`The retreat of the ice over four seasons`, r`The viewers who remember the footage`, r`A family of guides over the course of a year`],
        correctAnswer: 3,
        explanation: r`'The ice is a backdrop' relabels the glaciers as the setting, and the next sentence names what the film follows: one family through four seasons. The glaciers are the feature everyone notices, not the subject. The text says nothing about the ice retreating, and the viewers are only the people who remember the footage.`,
      },
      {
        question: r`A text reads: 'The exhibition is advertised as a history of the bicycle. The bicycles are an excuse. Each room uses one machine to show how a city's streets were rebuilt around it.' A student says the second sentence admits that the bicycles were poorly chosen. Which choice best corrects the student?`,
        options: [r`The sentence marks the bicycles as the exhibition's central subject.`, r`The sentence marks the bicycles as a means of presenting the streets.`, r`The sentence admits that the advertising describes the rooms well.`, r`The sentence faults the curators for neglecting the city's streets.`],
        correctAnswer: 1,
        explanation: r`The next sentence shows each machine being used to present how streets were rebuilt, so 'an excuse' relabels the bicycles as a vehicle for the real subject. That is not an admission of a defect. The sentence pushes against the advertising, and the streets are what the rooms present, so the curators have not neglected them.`,
      },
    ],
  },
  [r`A text ends: "The cottage may rest on a medieval foundation. Its walls are Victorian." What do these final sentences do, and which two kinds of option overshoot?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A text reads: 'Divers found a wreck off Cape Renn whose cargo included bottles stamped 1840. The bottles show that the ship sank no earlier than 1840. How much later it sank, they cannot say.' Which statement is best supported by the text?`,
        options: [r`The ship sank in 1840, the year on the bottles.`, r`The ship sank long after 1840, not during it.`, r`The ship sank in 1840 or at some later time.`, r`The ship sank before the bottles were stamped.`],
        correctAnswer: 2,
        explanation: r`The text claims exactly as much as the bottles allow: not before 1840, with the later limit unknown. Fixing the year at 1840 or placing it 'long after' both claim more than 'cannot say' permits. A ship cannot carry bottles that had not yet been stamped.`,
      },
      {
        question: r`Records credit the 1750 seawall with ending the floods at Port Ansel. Floods did stop after 1750. The harbor was also dredged that decade. The wall may have helped. The records cannot show that it worked alone. Which choice best describes the function of the last two sentences in the text as a whole?`,
        options: [r`They show that the dredging, not the wall, ended the floods at Port Ansel.`, r`They advise the port to rely on dredging instead of repairing the seawall.`, r`They confirm the records' claim that the seawall ended the port's floods.`, r`They allow the wall a possible role while denying that the records isolate it.`],
        correctAnswer: 3,
        explanation: r`'May have helped' keeps the wall's role open, and the last sentence limits what the records can establish. Crediting the dredging claims more than the text does, which never picks a cause. No advice is given, and the records' claim of sole credit is the thing being limited.`,
      },
    ],
  },
  [r`A text gives the received account ("the factory's closing in 1970 emptied the village"), then a fact flagged by "though": "The school's enrollment, though, kept rising until 1985." What is that sentence's function?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A text reads: 'Histories of Brake Island say that the end of its ferry in 1960 finished the fishing fleet. The fleet's largest catch, though, was landed in 1972.' Which conclusion does the second sentence support?`,
        options: [r`The fleet did not end when the ferry did.`, r`The ferry's end made the fleet's catch grow.`, r`The ferry in fact ended in 1972, not 1960.`, r`The fleet ended because its catch was too big.`],
        correctAnswer: 0,
        explanation: r`A record catch twelve years after the ferry ended shows the fleet was still working, which unsettles the histories' account. It does not show that losing the ferry caused the catch, a causal claim the text never makes. The ferry's date is not in question, and nothing links the size of the catch to the fleet's end.`,
      },
      {
        question: r`The 1890 fire is remembered as the end of the Marrow Street theaters. Ticket ledgers, though, show three of them selling out through 1904. ______ Which choice most logically completes the text?`,
        options: [r`The fire therefore drew larger audiences to the theaters.`, r`The fire may have scarred the street, but it did not close it.`, r`The fire must in fact have taken place after the year 1904.`, r`The fire closed every theater on the street within a year.`],
        correctAnswer: 1,
        explanation: r`The ledgers cut against the remembered account, so the conclusion is that the theaters outlived the fire. Saying the fire drew audiences turns the fact into a causal claim with no support. Nothing disputes the date of the fire, and theaters selling out through 1904 were not closed within a year.`,
      },
    ],
  },
}
