export const lessonData = {
  topicSlug: 'act-english-adding-deleting-purpose-foundations-act',
  sections: [
    {
      id: 'eadf2-teach',
      type: 'text' as const,
      content: `# Adding, Deleting & Writer's Purpose: Foundations

**Part 2 of 2 — What a Sentence Does and Meeting a Goal**

### What a sentence does

Some questions ask what a sentence **does**, or what the paragraph would **lose** without it. The stems say "primarily serves to" or "would primarily lose." First say in plain words what the sentence tells you. Most sentences do one of four jobs: give an **example**, give a **reason**, give **evidence**, or **describe** something. Then pick the choice that names that job.

### Worked example 1

*Leo left the party early. [He had a soccer game at eight the next morning.] He was asleep by ten.* If the writer deleted the bracketed sentence, what would the paragraph lose?

**Step 1.** In plain words, the sentence tells why Leo left early.

**Step 2.** So its job is to give a **reason**.

**Step 3.** Pick "the reason Leo left early." Skip any choice about a fact from another sentence, such as the time he fell asleep. That sentence would still be there.

### The most relevant information

Another stem says "which one provides the most relevant information at this point." All four choices are true. Read the sentence **before** the brackets and the sentence **after**. The right choice connects to both.

### Meeting a stated goal

Some stems name a goal: "Which choice **most vividly** describes..." or "Which choice gives the **most specific** detail..." Underline the goal words.

- **Vivid** means the reader can see, hear, or feel it.
- **Specific** means exact names, numbers, or details instead of general words like "many" or "nice."

### Worked example 2

*After the long walk, the old dog [was tired].* Which choice most vividly shows that the dog was tired?

- NO CHANGE
- flopped onto the rug and fell asleep at once
- had walked all the way around the park
- was older than the other dogs on the street

**Step 1.** The goal is to *show* that the dog was tired.

**Step 2.** "Was tired" only says it. The walk around the park is a cause, not a picture of tiredness. Being older is about age.

**Step 3.** Flopping down and falling asleep at once lets you see the tiredness. Pick it.

### Whole-essay goal questions

The stem says "Suppose the writer's goal had been to..." and asks whether the essay does it. Say in a few words what the essay actually does. Compare that with the goal. If they match, answer Yes. If not, answer No. Then check that the reason is true.

### The beginner's trap

The trap is picking a choice that is true but about the wrong thing, such as the dog's age when the goal is tiredness. Always match the choice to the exact goal words.`,
    },
    {
      id: 'eadf2-q1',
      type: 'quiz' as const,
      question: `Many old buildings in Carver City have found new uses. [The former train station, for example, is now a public library.]

The bracketed sentence primarily serves to:`,
      options: [
        `give a reason that old buildings are often torn down`,
        `describe what the old train station used to look like`,
        `add a fact that argues against the opening claim`,
        `give one case of an old building with a new use`,
      ],
      correctAnswer: 3,
      explanation: `"For example" signals the job: the train station that became a library is one case of an old building with a new use. The sentence gives no reason for tearing buildings down and never says what the station looked like. It supports the first sentence, so it does not argue against it.`,
    },
    {
      id: 'eadf2-q2',
      type: 'quiz' as const,
      question: `Our class raised money for the Pine Road animal shelter. [The shelter has been open since 1995.] With the 300 dollars we collected, the shelter bought a month of food for its dogs.

Given that all the choices are true, which one provides the most relevant information at this point in the paragraph?`,
      options: [
        `NO CHANGE`,
        `Dogs at the shelter are walked twice a day.`,
        `We held a car wash on two Saturdays in May.`,
        `Most of the shelter's cats are under a year old.`,
      ],
      correctAnswer: 2,
      explanation: `The sentence before says the class raised money, and the sentence after mentions "the 300 dollars we collected," so the bracketed sentence should tell how the money was raised: the car wash. The year the shelter opened is true but connects to neither sentence. The dog walks and the cats are facts about the shelter, not about the fundraising.`,
    },
    {
      id: 'eadf2-q3',
      type: 'quiz' as const,
      question: `When we came home, the kitchen smelled [nice].

Which choice most vividly describes the smell of the kitchen?`,
      options: [
        `NO CHANGE`,
        `like cinnamon rolls fresh from the oven`,
        `a lot better than it had smelled all week`,
        `the way it always does on Sunday mornings`,
      ],
      correctAnswer: 1,
      explanation: `Cinnamon rolls fresh from the oven let the reader almost smell the kitchen, so that choice is vivid. "Nice" is vague. "Better than all week" compares the smell without saying what it was, and "the way it always does on Sunday mornings" tells when, not what the smell was like.`,
    },
    {
      id: 'eadf2-q4',
      type: 'quiz' as const,
      question: `Suppose the writer's goal had been to write an essay explaining how to plant a tomato seedling. The essay explains how deep to dig the hole, how to set the plant in it, and how much to water it during the first week.

Would the essay accomplish the writer's goal?`,
      options: [
        `Yes, because it gives the steps of planting a seedling.`,
        `Yes, because it explains why tomatoes are healthy to eat.`,
        `No, because it never tells the history of the tomato plant.`,
        `No, because it gives steps instead of telling a story.`,
      ],
      correctAnswer: 0,
      explanation: `The goal is to explain how to plant a seedling, and the essay gives exactly those steps: digging, setting the plant, and watering, so the answer is Yes. The essay says nothing about health, so the second Yes reason is false. History is not part of the goal, and a how-to goal calls for steps, not a story, so both No reasons fail.`,
    },
  ],
}
