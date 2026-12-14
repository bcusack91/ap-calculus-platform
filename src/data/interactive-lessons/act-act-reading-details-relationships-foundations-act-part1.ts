export const lessonData = {
  topicSlug: 'act-reading-details-relationships-foundations-act',
  sections: [
    {
      id: 'rdrf1-details',
      type: 'text' as const,
      content: `# Details & Relationships: Foundations

**Part 1 of 2 — Finding What the Passage Says**

A **detail question** asks about one fact that is printed in the passage. You do not have to guess. You only have to find the right sentence.

### Spotting a detail question

The **stem** is the question part. Detail stems start like this:

- "According to the passage..."
- "The passage states that..."

The four answers are called **choices**. Only one matches the passage.

### Three steps

1. **Pick a search word.** Choose a name, a number or an unusual word from the stem.
2. **Find it.** Read the whole sentence it sits in.
3. **Match.** Pick the choice that says the same thing as that sentence.

The right choice often uses **different words** with the same meaning. This is called a **paraphrase**. "Walked to school each day" and "went to school on foot daily" mean the same thing.

### Worked example 1

> Sea otters eat while floating on their backs. An otter places a flat rock on its chest and bangs a clam against it until the shell cracks. Then it eats the soft part inside.

According to the passage, an otter uses the rock to:

- dig clams out of the sand.
- break open clam shells.
- hold itself up in the water.
- keep its chest warm.

**Step 1.** Search word: "rock."

**Step 2.** The second sentence says the otter bangs a clam on the rock "until the shell cracks."

**Step 3.** "Break open clam shells" says the same thing in new words. That is the answer.

Floating is in the passage, but the rock does not do it. Digging and warmth are never mentioned.

### EXCEPT and NOT questions

Some stems flip the job: "The passage mentions all of the following EXCEPT:". Now **three choices are in the passage**. The answer is the one that is **not**.

Mark each choice **T** if the passage says it and **F** if it does not. The single F is the answer.

### Worked example 2

> The Lane Street garden club meets on Mondays. Members water the beds, pull weeds and pick ripe beans. The club used to keep chickens, but it gave them to a farm last year.

The club does all of the following now EXCEPT:

- water the beds: **T**
- pull weeds: **T**
- keep chickens: **F**, they were given away
- pick beans: **T**

The answer is **keep chickens**.

### The beginner's trap

The word "chickens" is in the passage, so it feels true. But **in the passage** is not the same as **true**. Always read the whole sentence around the word you found.`
    },
    {
      id: 'rdrf1-q1',
      type: 'quiz' as const,
      question: `Lake Ostra freezes solid every winter, and for three months the town of Pell holds a market on the ice. Sellers drag small wooden huts out onto the lake on sleds. They sell hot soup, wool mittens and fish caught through holes in the ice. Skaters often stop for a bowl of soup on their way across the lake. A town worker checks the ice every morning, and the market cannot open until the ice is at least ten inches thick. The market closes each year when the ice grows thin in March.

According to the passage, the market closes each year when:`,
      options: [
        `the sellers have sold all of their fish.`,
        `the huts are pulled out onto the lake.`,
        `the ice on the lake becomes thin.`,
        `the ice is ten inches thick.`
      ],
      correctAnswer: 2,
      explanation: `Search for "closes": the last sentence says the market closes "when the ice grows thin in March." Ten inches of ice is the rule for opening, so that choice uses real words from the passage with the wrong meaning. Pulling the huts onto the lake also happens at the start, and the passage never says the fish run out.`
    },
    {
      id: 'rdrf1-q2',
      type: 'quiz' as const,
      question: `Every Sunday my brother Theo and I walked to our grandfather's apartment above the hardware store. The apartment smelled of coffee and of machine oil from the store below. Grandpa could not cook much, but he made pancakes shaped like the first letter of each of our names. Theo always asked for extra syrup. I always asked for a story about the old days, and Grandpa always said he would tell me when I was older. After breakfast, the three of us played cards until our mother came to walk us home.

According to the passage, the grandfather made pancakes that:`,
      options: [
        `looked like each child's first initial.`,
        `came with extra syrup for both children.`,
        `were eaten while the three played cards.`,
        `were cooked by the children's mother.`
      ],
      correctAnswer: 0,
      explanation: `The second sentence says the pancakes were "shaped like the first letter of each of our names," which is each child's first initial in other words. Only Theo asked for extra syrup, so that choice gives one child's detail to both. The card games came after breakfast, and the mother only came to walk the children home.`
    },
    {
      id: 'rdrf1-q3',
      type: 'quiz' as const,
      question: `A camel is built for the desert. Its long eyelashes and the hair inside its ears keep out blowing sand. It can close its nostrils during a sandstorm, and its thick lips let it eat thorny plants. Wide, padded feet keep it from sinking into soft dunes. The hump on its back stores fat, not water, as many people believe. When food is hard to find, the camel's body uses that stored fat for energy. After a long trip, a thirsty camel can drink more than twenty gallons of water in a few minutes.

The passage mentions all of the following as ways a camel's body suits the desert EXCEPT:`,
      options: [
        `eyelashes that keep out sand.`,
        `nostrils that it can close.`,
        `wide feet that do not sink.`,
        `a hump that stores water.`
      ],
      correctAnswer: 3,
      explanation: `Mark each choice: eyelashes (T), closing nostrils (T) and wide feet (T) are all in the passage. The passage says the hump stores "fat, not water," so a hump that stores water is the one F. Picking any of the other three means the word EXCEPT was forgotten, since those three are exactly what the passage does say.`
    },
    {
      id: 'rdrf1-q4',
      type: 'quiz' as const,
      question: `The Delmar Community Theater puts on three shows every year. Volunteers build the sets in a barn behind the theater, and students from the high school run the lights. Tickets cost five dollars, and children under ten get in at no charge. The money from tickets pays for paint, lumber and costumes. The theater once had a small orchestra, but it now plays recorded music during its shows. Last year, more than two thousand people came to see the plays.

Which of the following is NOT described in the passage as part of how the theater runs today?`,
      options: [
        `Students from the high school run the lights.`,
        `An orchestra plays during each show.`,
        `Volunteers build the sets in a barn.`,
        `Children under ten get in at no charge.`
      ],
      correctAnswer: 1,
      explanation: `The orchestra is in the passage, but only as something the theater "once had"; it now plays recorded music, so that choice is the one not true today. The lights, the sets and the free tickets for children are each stated, so choosing one of them means the word NOT was missed. Reading only the word "orchestra" without the rest of its sentence is the trap here.`
    }
  ]
}
