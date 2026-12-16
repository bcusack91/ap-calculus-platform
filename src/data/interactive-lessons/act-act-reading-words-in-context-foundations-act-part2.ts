export const lessonData = {
  topicSlug: 'act-reading-words-in-context-foundations-act',
  sections: [
    {
      id: 'rwcf2-teach',
      type: 'text' as const,
      content: `# Words & Phrases in Context: Foundations

**Part 2 of 2 — Phrases, Comparisons and Word Choice**

You can already handle single words. Now the question may ask about a **phrase** (a group of words), a **comparison**, or what a word **suggests**.

### Comparisons

Writers often describe one thing as if it were another.
- A **simile** uses *like* or *as*: "quiet as a library."
- A **metaphor** says it straight out: "the hallway was an oven."

The ACT asks what the comparison means **in plain words**. Ask three questions:
1. What is **really** being described? (The hallway.)
2. What is the image **like**? (An oven is very hot.)
3. Put the two together: the hallway was very hot.

### Worked example 1

> In his first race, Ben started fast and then slowed. By the last lap, Coach Ama said, he was swimming "like a boat with its anchor down."

The comparison most nearly means that Ben:
- had once worked on a fishing boat.
- was afraid of swimming in deep water.
- was swimming very slowly at the end.
- stopped to rest at the side of the pool.

**Really described:** Ben's last lap. **Image:** a boat with its anchor down barely moves. **Plain words:** he was very slow. That is the third choice. The fishing boat takes the image **literally**: there is no real boat. Fear and resting are never mentioned.

### What does "it" point to?

Some questions ask what a word like *it*, *this* or *that* **refers to**. Go back and find the thing it stands for. Do not just grab the closest noun. Test your answer: put it in place of *it* and reread.

### What a word suggests

Two words can mean almost the same thing but carry different feelings. *Walked* is neutral. *Stomped* suggests anger. To find what a word suggests, use the **swap test**:
1. Swap the word for a plain one.
2. Ask what idea **disappeared**. That idea is what the word suggests.

### Worked example 2

> When the bell rang, the students did not leave the room. They escaped it, pushing through the door before the teacher had finished her sentence.

The writer's use of *escaped* most strongly suggests that the students:
- had broken a school rule.
- felt trapped and eager to get out.
- walked calmly to their next class.
- were afraid of the teacher.

**Swap:** "They left it." **What disappeared:** getting free from something that held you. That is the second choice. Breaking a rule takes the word **literally**, like escaping a jail. Walking calmly is the **opposite**. Fear of the teacher goes **too far**: nothing says she scared them.

### The beginner's trap

Choosing the **literal** answer. A choice that reuses the comparison's own words (a boat, a jail) feels safe, but it is usually wrong. The right answer says what the words **mean**, not what they **say**.`
    },
    {
      id: 'rwcf2-q1',
      type: 'quiz' as const,
      question: `The town's only hardware store had been open since 1961, and Mr. Ruiz knew where every item in it was kept. Customers would describe a broken part, sometimes just by drawing its shape in the air with a finger, and he would walk straight to the right drawer. His granddaughter, who worked there on Saturdays, said his memory was "a map with no blank spots." When he retired, the new owner spent a week labeling the shelves and still could not find half of what people asked for.

The granddaughter's description of Mr. Ruiz's memory as "a map with no blank spots" most nearly means that he:`,
      options: [
        `had traveled to many places in his life.`,
        `drew maps of the store for his customers.`,
        `knew where every item in the store was.`,
        `forgot where a few items were kept.`,
      ],
      correctAnswer: 2,
      explanation: `What is really described is his memory of the store, and a map with no blank spots shows every place, so he knew where everything was. Traveling and drawing maps take the word "map" literally. Forgetting a few items is the opposite of "no blank spots."`
    },
    {
      id: 'rwcf2-q2',
      type: 'quiz' as const,
      question: `Sea otters often float on their backs and use a flat stone to crack open clams. An otter will tuck its favorite stone into a loose fold of skin under its front leg and carry it from dive to dive. Marine scientist Ruth Ames watched one otter keep the same stone for six weeks. When a storm knocked the stone out of its grip, the otter spent most of a day diving before it found a new one that worked as well.

As it is used in the last sentence, the phrase "a new one" most nearly refers to:`,
      options: [
        `a stone to crack shells with.`,
        `a clam to eat for dinner.`,
        `a fold of skin under its leg.`,
        `a quiet spot to float and rest.`,
      ],
      correctAnswer: 0,
      explanation: `Trace "a new one" back: the otter lost its stone in the storm, so it went looking for a new stone that "worked as well" for cracking shells. A clam is a nearby noun, but clams are eaten, not kept for weeks. The fold of skin is where the stone was carried, and the otter never lost that, while a spot to float is not mentioned at all.`
    },
    {
      id: 'rwcf2-q3',
      type: 'quiz' as const,
      question: `Theo's little sister had talked about the county fair all week. On Saturday she was dressed before anyone else in the house was awake, and she sat on the stairs with her shoes already tied. When their father finally came down, she did not walk out to the car. She bounced to it, her ponytail swinging, and was buckled into the back seat before he had found his keys.

The narrator's use of the word "bounced" most strongly suggests that the sister:`,
      options: [
        `was playing with a ball in the yard.`,
        `was angry that she had to wait.`,
        `was moving slowly and sleepily.`,
        `was full of excited energy.`,
      ],
      correctAnswer: 3,
      explanation: `Swap "bounced" for "walked" and the idea that disappears is excitement, which fits a girl who was dressed before anyone woke up. A ball in the yard takes the word literally. Moving slowly is the opposite, and anger is not supported: nothing shows she was upset about waiting.`
    },
    {
      id: 'rwcf2-q4',
      type: 'quiz' as const,
      question: `When the school board voted to start classes an hour later, two parents wrote letters to the local paper. One called the decision bold. The other called it reckless. Both letters described the same facts: the later start, the changed bus routes, and a study showing that teenagers who sleep more do better in class. The two parents did not disagree about what had happened. They disagreed about whether it was a good idea.

Compared with "reckless," the word "bold" presents the board's decision as:`,
      options: [
        `careless and likely to cause harm.`,
        `daring and worth the risk it takes.`,
        `secret and hidden from all parents.`,
        `small and hardly worth noticing.`,
      ],
      correctAnswer: 1,
      explanation: `Both words describe taking a risk, but "bold" praises the risk while "reckless" blames it, so "bold" presents the decision as daring and worthwhile. "Careless and likely to cause harm" is what "reckless" suggests, the other parent's view. "Small" is the opposite of a bold step, and nothing in the passage says the vote was secret.`
    },
  ],
}
