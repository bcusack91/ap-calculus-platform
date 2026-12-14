export const lessonData = {
  topicSlug: 'act-reading-inferences-foundations-act',
  sections: [
    {
      id: 'rinf1-clues',
      type: 'text' as const,
      content: `# Inferences: Foundations

**Part 1 of 2 — Reading the Clues**

An **inference** is a conclusion the passage does not say in words but clearly points to. Think of a detective. Nobody tells the detective who ate the cookies. The detective sees crumbs on a shirt and works it out.

### Words to know

- **Passage:** the short reading that comes with the question.
- **Stem:** the question part, such as "It can reasonably be inferred that..."
- **Choices:** the four answers. Exactly one is right.
- **Clue:** a fact the passage does state.

### The prove-it test

An inference is only **one small step** past the clues. To check a choice, finish this sentence: **"I know this because the passage says ___."** If you cannot fill the blank with real words from the passage, cross the choice out.

Most answers join **two clues**. One clue alone is rarely enough.

### Worked example 1

> Rosa's lemonade stand sold ten cups on Saturday morning. Then the clouds cleared, and by afternoon the thermometer read 95°F. Rosa ran home twice for more lemons, and she sold sixty cups before dinner.

It can reasonably be inferred that Rosa sold more lemonade in the afternoon because:

- her prices were lower in the afternoon.
- the hot weather made people thirsty.
- her friends came to help her sell.
- she moved the stand to a busier street.

**Step 1.** Clue 1: the afternoon turned hot.
**Step 2.** Clue 2: sales jumped after it turned hot.
**Step 3.** Join them: the heat brought thirsty buyers.

Prices, friends and a new street are never mentioned, so they fail the prove-it test.

### Reading feelings

Stories rarely say "he was scared." They show what a character **does**: a shaking hand, a meal left on the plate. Collect the actions. Then name the **one feeling** that explains all of them.

If a character's **words and actions disagree, trust the actions**.

### Worked example 2

> "I don't care about the race," Kim told her dad. That night she set her running shoes by the door, checked her alarm twice, and was still awake at midnight.

It can reasonably be inferred that Kim:

- cares a great deal about the race.
- has decided not to run in the race.
- does not care about the race at all.
- has run in many races before this one.

**Step 1.** List the actions: shoes ready, alarm checked twice, no sleep.
**Step 2.** One feeling fits all three: the race matters to her.

The answer is the first choice. "Does not care" believes her words and ignores her actions. "Many races before" has no clue at all.

### The beginner's trap

Many wrong choices **could** be true in real life. Rosa's friends might have helped her. But "could be true" is not enough. Pick only what the passage's own words prove.`,
    },
    {
      id: 'rinf1-q1',
      type: 'quiz' as const,
      question: `For ten years, the Haddad family's beehives made about 200 pounds of honey each summer. They sold the jars each fall at the farmers' market in town, where regular customers often bought a whole case. The bees fed mostly on the blossoms in the large apple orchard next door. In 2023 the orchard was cut down to make room for houses. That summer the hives made only 70 pounds of honey. The bees themselves seemed healthy, and the Haddads did not change the way they cared for them.

It can reasonably be inferred that the honey harvest fell in 2023 mainly because:`,
      options: [
        `the bees were sick for most of the summer.`,
        `the bees had fewer flowers to feed on.`,
        `the Haddads sold some of their hives.`,
        `the summer was colder than usual.`,
      ],
      correctAnswer: 1,
      explanation: `Join two clues: the bees fed mostly on the orchard's blossoms, and the orchard was cut down the same year the honey fell. So the bees lost much of their food. Sick bees is contradicted, because the passage says the bees seemed healthy. Selling hives and a cold summer are never mentioned, so they fail the prove-it test.`,
    },
    {
      id: 'rinf1-q2',
      type: 'quiz' as const,
      question: `Marlowe's Café sits across the street from Ridgeway College. From September to May, a line stretches out the door every morning, and the café stays open until ten at night. Each June, the owner cuts her staff from six workers to two and closes at noon. In late August, she hires her workers back and orders extra cups. The café is known for its cinnamon rolls, which the owner bakes herself before dawn. A sign by the register lists the college's exam weeks, when the café stays open until midnight.

The passage most strongly suggests that:`,
      options: [
        `the owner takes a long vacation every summer.`,
        `the café is busiest during the summer months.`,
        `the café loses money every year in June.`,
        `many of its customers come from the college.`,
      ],
      correctAnswer: 3,
      explanation: `Clue 1: the café is across from a college. Clue 2: it is busy from September to May and quiet in summer, the same months a college is in and out of session. Together they suggest many customers come from the college. "Busiest in summer" is reversed, since the café cuts staff in June. A vacation and lost money are never mentioned, so those choices are outside the text.`,
    },
    {
      id: 'rinf1-q3',
      type: 'quiz' as const,
      question: `Priya had mailed her application to the summer art camp a month ago. The camp took only forty students each year, and her art teacher had helped her choose the six drawings she sent. On Saturday she checked the mailbox at nine, at ten and again at eleven. Each time she came back inside with nothing, she sat on the bottom stair and watched the front door. When the mail truck finally turned onto her street, she ran outside without stopping to put on her shoes.

It can reasonably be inferred that Priya feels:`,
      options: [
        `eager to hear back from the art camp.`,
        `sure that the camp has accepted her.`,
        `bored because she has nothing to do.`,
        `afraid of the driver of the mail truck.`,
      ],
      correctAnswer: 0,
      explanation: `She checks the mail three times, watches the door, and runs out without shoes, all a month after sending her application. One feeling explains every action: she is eager to hear from the camp. "Sure she was accepted" goes a step too far, since nothing shows what the answer will be. Running toward the truck is the opposite of being afraid, and her busy watching does not fit boredom.`,
    },
    {
      id: 'rinf1-q4',
      type: 'quiz' as const,
      question: `Jonah had tried out for the lead in the school play, but the part went to his friend Malik. Jonah had practiced the part's lines every night for two weeks before the tryout. On opening night, Jonah ran the lights from the back of the room. When the crowd cheered for Malik at the end, Jonah clapped twice and then looked down at his switches. In the hallway he told Malik, "Nice job." Then he walked to the bus alone, kicking a pebble the whole way.

It can reasonably be inferred that Jonah feels:`,
      options: [
        `glad that someone else got the lead role.`,
        `upset that the lights failed during the show.`,
        `still let down about losing the lead role.`,
        `proud of how smoothly he ran the lights.`,
      ],
      correctAnswer: 2,
      explanation: `His words are polite, but his actions are not cheerful: he barely claps, looks away, walks alone and kicks a pebble. Those actions, after losing the part, show he is still disappointed. "Glad" takes his "Nice job" at face value and ignores the actions. The passage never says the lights failed or that he felt proud, so those choices are outside the text.`,
    },
  ],
}
