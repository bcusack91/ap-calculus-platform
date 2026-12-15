import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-reading-comprehension-core-skills`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * All concept cards: 2 more each. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`What three question types cover most SAT reading passages?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A passage says a new bike lane made Pine Street safer. Which question about the passage is a support question?`,
        options: [
          r`Which choice best states the main point?`,
          r`Which choice shows how the text is built?`,
          r`Which finding would best back up this claim?`,
          r`Which word could replace "lane" in the text?`,
        ],
        correctAnswer: 2,
        explanation: r`A support question gives you a claim and asks what would back it up. The question about the main point is a main idea question, and the one about how the text is built is a structure question. The one about replacing "lane" asks for a word's meaning.`,
      },
      {
        question: r`Priya reads a passage about bees. The question asks her what the whole passage adds up to.

Which plan fits this question?`,
        options: [
          r`Main idea: find the point of all the sentences.`,
          r`Structure: find the order that the parts come in.`,
          r`Support: find the fact that proves a claim.`,
          r`Main idea: find the one fact that is most fun.`,
        ],
        correctAnswer: 0,
        explanation: r`"What the whole passage adds up to" is a main idea question, so she needs the point that covers all the sentences. The order of the parts is for a structure question, and a fact for a claim is for a support question. One fun fact would be too small to be the main idea.`,
      },
    ],
  },
  [r`What makes an answer choice correct on a main idea question?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Paper maps are still worth having. They never run out of battery. They also work in places where a phone gets no signal.

A student picks "Paper maps can still be useful" as the main idea. What makes this choice correct?`,
        options: [
          r`It repeats the longest sentence word for word.`,
          r`It covers the point and both of the reasons.`,
          r`It adds a new reason the writer did not give.`,
          r`It names the one place where phones do not work.`,
        ],
        correctAnswer: 1,
        explanation: r`A main idea choice is right when every sentence fits under it. The battery sentence and the signal sentence are both reasons that paper maps are useful. The choice does not copy a sentence, add a reason, or name a place.`,
      },
      {
        question: r`Mr. Cole's shop fixes old radios. He charges very little, and he shows customers how to make simple repairs at home.

One choice for the main idea says, "Mr. Cole runs a cheap, helpful radio shop that his father started." Why is it wrong?`,
        options: [
          r`It leaves out the low prices that he charges.`,
          r`It says that his repairs cost far too much.`,
          r`It covers only the sentence about the shop.`,
          r`It adds a fact the passage never mentions.`,
        ],
        correctAnswer: 3,
        explanation: r`Nothing in the passage says who started the shop, so the part about his father is not in the text. One made-up part is enough to make a choice wrong. The choice does include the low prices ("cheap") and the teaching ("helpful"), so it is not too small or backwards.`,
      },
    ],
  },
  [r`What does a structure question ask about?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A question asks how a passage about sleep is built. Which answer is about the shape of the passage, not its facts?`,
        options: [
          r`It says that most teens go to bed too late.`,
          r`It says that phones keep some teens awake.`,
          r`It says that naps help students remember.`,
          r`It makes a claim and then gives an example.`,
        ],
        correctAnswer: 3,
        explanation: r`A structure answer tells what each part does, such as making a claim or giving an example. The other three answers repeat facts about teens, phones and naps. Even if those facts are in the passage, they do not tell how it is put together.`,
      },
      {
        question: r`Ana takes the train to work. Her trip is fast, but the cars are crowded. Her brother drives to the same office. His trip is slow, but he always has a seat.

Which choice best describes the structure of the passage?`,
        options: [
          r`It lists the steps for getting a ticket on the train.`,
          r`It compares two ways of getting to the same office.`,
          r`It gives a problem and then tells how it was solved.`,
          r`It states a belief and then proves that it is wrong.`,
        ],
        correctAnswer: 1,
        explanation: r`The first half is about the train and the second half is about driving, with a good and a bad side for each, so the passage compares two things. It gives no steps to follow. No problem is solved, and no one's belief is shown to be wrong.`,
      },
    ],
  },
  [r`How do you spot the structure of a short passage quickly?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Many gardeners say noon is the best time to water plants. But ______.

Which ending fits the turn that "But" sets up?`,
        options: [
          r`much of that water dries up in the noon heat`,
          r`noon is the time they like to water plants`,
          r`they have said the same thing for many years`,
          r`noon is the hour that works best for plants`,
        ],
        correctAnswer: 0,
        explanation: r`"But" after a belief means something against it is coming. Water drying up in the heat is a reason noon is not the best time. The other three endings agree with the gardeners or only repeat what they think, so there is no turn.`,
      },
      {
        question: r`Cats sleep more than many other pets. For example, Theo's cat naps for about fifteen hours a day.

What does the second sentence do?`,
        options: [
          r`It argues against what the first one says.`,
          r`It changes the subject to a different pet.`,
          r`It supports the first sentence with a case.`,
          r`It asks a question about the first sentence.`,
        ],
        correctAnswer: 2,
        explanation: r`"For example" means support is coming. Theo's cat is one case that shows how much cats sleep. A word like "but" would be needed to argue against the first sentence. The subject is still cats, and nothing is asked.`,
      },
    ],
  },
  [r`What is the first step on a support question?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The Oak Street library added chairs, plants and lamps last fall. Joy Tan, who works there, says the changes made visitors stay longer. The chairs came from a closed school.

A question asks which choice best supports Tan's claim. Which part should a student find first?`,
        options: [
          r`The list of things that the library added`,
          r`The fact that the chairs came from a school`,
          r`Tan's statement that visitors stay longer`,
          r`The time of year when the changes were made`,
        ],
        correctAnswer: 2,
        explanation: r`The first step is to find the claim, and Tan's claim is that the changes made visitors stay longer. Then you know the right choice must be about how long people stay. The list of items, where the chairs came from and the season are just background facts.`,
      },
      {
        question: r`A question asks for the finding that best supports this claim: "The new crosswalk made Pine Street safer."

Once a student has found the claim, what should the right choice be about?`,
        options: [
          r`how often people get hurt there now`,
          r`how much money the crosswalk cost`,
          r`how many shops are on Pine Street`,
          r`how long it took to paint the lines`,
        ],
        correctAnswer: 0,
        explanation: r`The claim is about safety, so the support must be about safety too. How often people get hurt would show whether the street is safer. The cost, the number of shops and the painting time are about the street or the crosswalk, but none of them shows that anyone is safer.`,
      },
    ],
  },
  [r`What is a "too big" wrong answer?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Ella had five tomato plants. She moved them all to a sunny window, and three of them grew taller that week.

A student sums this up as "Sunlight always makes plants grow taller." Which sentence matches the passage better?`,
        options: [
          r`All tomato plants grow taller by a window.`,
          r`Some of Ella's plants grew taller in the sun.`,
          r`The only way to grow tomatoes is in the sun.`,
          r`Ella proved that every plant needs a window.`,
        ],
        correctAnswer: 1,
        explanation: r`Only three of Ella's five plants grew taller, so "some of Ella's plants" is as far as the passage goes. "Always" was too big. The other three sentences are too big as well: look at "all," "the only way" and "proved that every."`,
      },
      {
        question: r`A passage says that walking to school helped many students feel more awake. One choice says, "Walking to school is the only way for students to feel awake."

Which words make this choice too big?`,
        options: [
          r`"Walking to"`,
          r`"for students"`,
          r`"feel awake"`,
          r`"the only way"`,
        ],
        correctAnswer: 3,
        explanation: r`The passage says walking helped many students. It never says that nothing else works, so "the only way" goes too far. Walking, students and feeling awake are all in the passage, so those words are fine.`,
      },
    ],
  },
  [r`What do therefore, so, and as a result signal in a passage?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The bakery's oven broke on Friday night. As a result, the shop sold only cold sandwiches on Saturday.

What do the words "As a result" tell you about the cold sandwiches?`,
        options: [
          r`The shop sold them before the oven broke.`,
          r`The shop sold them to fix its broken oven.`,
          r`The shop sold them even though ovens break.`,
          r`The shop sold them because the oven broke.`,
        ],
        correctAnswer: 3,
        explanation: r`"As a result" shows that what comes next was caused by what came just before. The broken oven is the reason the shop had only cold food. The sandwiches came after the oven broke, not before, and they did not fix it. "Even though" would show a surprise, not a result.`,
      },
      {
        question: r`Buses on Route 9 are full by 7 a.m. Many riders are left standing at the stop, so the city should add a second bus.

Which choice is the writer's conclusion?`,
        options: [
          r`The buses are full by 7 a.m.`,
          r`The city should add a second bus.`,
          r`Many riders are left at the stop.`,
          r`The buses should leave after 7 a.m.`,
        ],
        correctAnswer: 1,
        explanation: r`The word "so" points to the conclusion: the city should add a second bus. The full buses and the riders left at the stop are the facts that lead to it. The writer never says the buses should leave at a later time.`,
      },
    ],
  },
  [r`How many times should you read a short SAT passage?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Before she starts a passage, Kayla reads the question: "Which choice best describes how the text is organized?"

How does reading the question first help her?`,
        options: [
          r`She knows to notice how the parts fit together.`,
          r`She knows that she can skip the middle part.`,
          r`She knows which of the four choices is right.`,
          r`She knows to look only for dates and numbers.`,
        ],
        correctAnswer: 0,
        explanation: r`The question is about how the text is organized, so as she reads she can notice what each part does. She still needs to read the whole passage, so nothing should be skipped. The question alone does not give the answer, and dates and numbers are facts, not structure.`,
      },
      {
        question: r`Marcus reads every short passage four times, very slowly, before he looks at the question. He keeps running out of time.

Which change would help him most?`,
        options: [
          r`Skip the passage and guess from the choices.`,
          r`Read only the first half of every passage.`,
          r`Look at the question first, then read once.`,
          r`Keep reading four times, but start sooner.`,
        ],
        correctAnswer: 2,
        explanation: r`If Marcus knows the question first, one steady read is enough, and he saves the time spent on three more. Skipping the passage or reading half of it would make him miss what he needs. Reading four times is the habit that is costing him time.`,
      },
    ],
  },
}
