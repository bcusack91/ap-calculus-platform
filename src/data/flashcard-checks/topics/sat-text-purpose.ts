import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-text-purpose`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`"Ten years ago the lake held 40 kinds of fish." The next sentence says it now holds 12. What does the first sentence DO?`]: {
    question: r`A text reads: 'In 2005, the village of Orrin had one bus a day to the city. Today it has fourteen, and half of its workers ride them to city jobs.' A student says the first sentence is there 'to state how many buses Orrin had in 2005.' What is wrong with that as a statement of what the sentence does?`,
    options: [r`It is too strong; the sentence only suggests how many buses there were`, r`It is too broad; the sentence covers one village and not a whole region`, r`It repeats the fact; the job is to set a starting point for a change`, r`It names the wrong year; the job is to describe bus service in Orrin today`],
    correctAnswer: 2,
    explanation: r`The student has restated what the sentence says. What it does is give the starting point (one bus) that makes the jump to fourteen visible. The sentence states its number plainly, so 'too strong' does not apply, the statement is not broad, and the sentence is about 2005, not today.`,
  },
  [r`Describe, explain, argue: what is the author doing in each case?`]: {
    question: r`Geckos can walk across ceilings. Each toe is covered in millions of tiny hairs, and the weak pull between those hairs and a surface adds up to a grip strong enough to hold the animal's weight. Which choice best states the main purpose of the text?`,
    options: [r`To argue that geckos are the most skilled climbers among lizards`, r`To explain how geckos are able to cling to smooth surfaces`, r`To describe the places where geckos are most often found living`, r`To question a common belief about how geckos grip a surface`],
    correctAnswer: 1,
    explanation: r`The text gives a mechanism (tiny hairs and the pull they create), so the verb is 'explain'. It takes no side and ranks no lizards, so 'argue' is too strong. It never says where geckos live, and it mentions no common belief to question.`,
  },
  [r`A text says a finding "may" explain a pattern and that results "suggest" a cause. Which purpose verbs fit, and which do not?`]: {
    question: r`Some whales sing at a lower pitch each decade. Biologist Ines Roca suggests the drop may reflect growing populations: with more whales nearby, a singer might not need a high, far-carrying call. Which choice best states the main purpose of the text?`,
    options: [r`To present a possible explanation for a change in whale song`, r`To prove that whale populations have grown in every ocean`, r`To demonstrate that crowding causes whales to sing lower`, r`To describe the equipment that biologists use to record whales`],
    correctAnswer: 0,
    explanation: r`'Suggests', 'may' and 'might' mark the explanation as a possibility, so the answer must keep that caution. 'Prove' and 'demonstrate' are both stronger than the text. Recording equipment is never mentioned.`,
  },
  [r`A text opens "Many people assume..." and then turns with "but." Which purpose verbs fit?`]: {
    question: r`Many people assume that deserts are always hot. But the Gobi regularly drops far below freezing in winter, and snow sometimes covers its dunes. Which choice best states the main purpose of the text?`,
    options: [r`To explain why most people believe that deserts are hot`, r`To correct a common belief about the climate of deserts`, r`To describe how snow forms on the dunes of the Gobi`, r`To support a common belief about deserts with an example`],
    correctAnswer: 1,
    explanation: r`The belief is the setup and the Gobi is the answer to it, so the text corrects the belief. It never says why people hold the belief or how the snow forms. The example goes against the belief, so 'support' has the relationship backward.`,
  },
  [r`What three steps do you take before reading the choices of a main purpose question?`]: {
    question: r`A text reads: '(1) Sailors once blamed scurvy on bad air. (2) But a ship's doctor gave some sick sailors citrus fruit and others cider. (3) Only the citrus group recovered.' Which set of labels fits sentences 1, 2 and 3, in order?`,
    options: [r`Result; old belief; a test (pivot)`, r`Old belief; a test (pivot); result`, r`Old belief; an example of it; a limit`, r`Background; old belief (pivot); result`],
    correctAnswer: 1,
    explanation: r`Sentence 1 states what sailors used to believe, sentence 2 turns with 'But' to a test, and sentence 3 gives the outcome. Putting the result first scrambles the order. Sentence 2 goes against the belief, so it is not an example of it, and the belief is in sentence 1, not sentence 2.`,
  },
  [r`Where is the center of a short text usually found?`]: {
    question: r`A text reads: 'Paper maps seem outdated. Hikers, however, still carry them, since a map needs no battery and no signal.' Which part of the text holds its center?`,
    options: [r`The part after 'however': hikers still rely on paper maps`, r`The first sentence: paper maps now seem to be outdated`, r`The phrase 'no battery': phones often fail on long hikes`, r`The word 'Hikers': the text is about people who hike`],
    correctAnswer: 0,
    explanation: r`'However' is the pivot, and the author's real point follows it: paper maps are still in use. The first sentence is the setup the pivot turns away from. 'No battery' is one supporting reason, and hikers are the people in the example, not the point.`,
  },
  [r`A main purpose answer has two parts. What are they, and what must be true of them?`]: {
    question: r`A text reads: 'Leaves are green because of chlorophyll. In autumn, trees stop making it, and yellow and orange pigments that were present all along become visible.' One choice reads 'To explain how trees make chlorophyll in spring.' What is wrong with it?`,
    options: [r`The object fits, but the verb is stronger than the text allows`, r`The verb and the object both fit, but the choice is too short`, r`The verb fits, but the object is not what the text is about`, r`The object fits, but the verb is weaker than the text requires`],
    correctAnswer: 2,
    explanation: r`The text does explain something, so the verb is fine, but what it explains is why leaves change color in autumn, not how chlorophyll is made in spring. Because the object is wrong, the choice is wrong. The two choices that accept the object miss this, and length has nothing to do with it.`,
  },
  [r`A text reports another person's study or argument without judging it. What is its purpose usually?`]: {
    question: r`Economist Lin Zhao argues that cities should charge drivers to enter crowded centers. In her model, a small daily fee cuts traffic by a fifth. Which choice best states the main purpose of the text?`,
    options: [r`To argue that cities must charge drivers a fee at once`, r`To refute an economist's case for charging drivers a fee`, r`To present an economist's case for charging drivers a fee`, r`To explain how cities collect the fees that drivers pay`],
    correctAnswer: 2,
    explanation: r`Zhao is the one arguing; the author only reports her view and her model, so the purpose is to present her case. 'To argue' hands Zhao's position to the author. Nothing in the text pushes back on her, and collecting fees is never discussed.`,
  },
  [r`Too narrow or too broad: how do you tell these two wrong choices apart?`]: {
    question: r`A text reads: 'The Dutch city of Utrecht built a garage for 12,500 bicycles under its train station. Riders roll in, sensors show which racks are free, and the first day costs nothing.' One choice reads 'To survey how European cities manage bicycle traffic.' How should this choice be labeled?`,
    options: [r`Too narrow: the text covers more than just how sensors work`, r`Too strong: the text only suggests that the garage exists`, r`Correct: the text is about bicycles in a European city`, r`Too broad: the text covers one city's garage, not a continent`],
    correctAnswer: 3,
    explanation: r`The choice names a much bigger subject (European cities in general) than the one garage the text covers, so it is too broad. It does not single out a detail, so it is not too narrow. The text states its facts plainly, and being loosely on topic does not make a choice correct.`,
  },
  [r`"Wrong object" and "off the page": what does each trap do?`]: {
    question: r`A text reads: 'Using a drone, ranger Kofi Mensah counted seal pups on a remote beach. He found twice as many as a count on foot had found the year before.' One choice reads 'To describe how drones are built and flown.' Which trap is this?`,
    options: [r`Wrong object: the drone is a tool named only in passing`, r`Too strong: the text only hints that a drone was used`, r`Too narrow: the drone is the main subject of the text`, r`Too cautious: the text proves that drones count best`],
    correctAnswer: 0,
    explanation: r`The text is about the seal count; the drone is just the tool, and how drones are built or flown is never described. The text says outright that a drone was used. The drone is not the main subject, and the text proves nothing about drones in general.`,
  },
  [r`Portray, convey, reveal, establish: what does each literary purpose verb mean?`]: {
    question: r`The following text is from a novel.

Fog sat on the harbor. The boats were shapes, then nothing. Somewhere a bell rang twice and was not answered.

Which choice best states the main purpose of the text?`,
    options: [r`To reveal why a character distrusts the harbor's sailors`, r`To convey a character's joy at returning to the harbor`, r`To portray a busy morning of work on the harbor's boats`, r`To establish the quiet, uneasy mood of a harbor setting`],
    correctAnswer: 3,
    explanation: r`No character appears; the fog, the vanishing boats and the unanswered bell set up a place and its mood, which is what 'establish' means. There is no character to distrust anyone or feel joy, and nothing busy happens in the scene.`,
  },
  [r`A story shows a character writing the first line of a letter, crossing it out, and starting again four times. No feeling is named. How do you find the purpose?`]: {
    question: r`The following text is from a short story. Dele is waiting for his exam results to be posted.

Dele refreshed the page. He stood, filled a glass of water he did not drink, sat down, and refreshed the page again.

Which choice best states the main purpose of the text?`,
    options: [r`To describe the website on which a school posts its exam results`, r`To convey a character's anxious impatience as he waits for news`, r`To portray a character's despair after failing an important exam`, r`To explain why a character forgot to drink a glass of water`],
    correctAnswer: 1,
    explanation: r`Refreshing the page twice, standing, sitting, and pouring water he does not drink add up to restless waiting. The website is never described. The results are not out yet, so failing is invented, and the text gives no reason for the untouched glass.`,
  },
  [r`What are the three ways a wrong choice over-reads a story or poem?`]: {
    question: r`The following text is from a short story.

Lena read the email, closed the laptop, and went to water the plants. She watered the fern twice.

One choice reads 'To show a character's grief at losing her job.' Why is it wrong?`,
    options: [r`It supplies a cause and an emotion that the text never states`, r`It leaves out the fern, which is the center of the passage`, r`It uses a verb too weak for a passage that argues a point`, r`It covers only the first half of the passage's two feelings`],
    correctAnswer: 0,
    explanation: r`The text shows Lena distracted after an email. It never says what the email said, so a lost job is an unstated cause, and 'grief' is stronger than anything shown. The fern is a detail, a story does not argue a point, and the passage does not show two opposed feelings.`,
  },
  [r`"Sam called the new puppy a nuisance, and carried it upstairs to sleep at the foot of his bed." Why is "To show a character's annoyance with a pet" wrong?`]: {
    question: r`The following text is from a short story.

Grandpa said the new phone was a waste of money. By evening he had sent nine photos of the garden to everyone he knew.

Which choice best states the main purpose of the text?`,
    options: [r`To show that a character thinks a new phone is a waste of money`, r`To show that a character loves his new phone and says so openly`, r`To explain why a character decided to buy an expensive phone`, r`To suggest that a character enjoys something more than he admits`],
    correctAnswer: 3,
    explanation: r`His words dismiss the phone and his actions show him enjoying it, so the right answer holds both sides. 'A waste of money' covers only what he says. He does not say openly that he loves it, and the text never explains why the phone was bought.`,
  },
}
