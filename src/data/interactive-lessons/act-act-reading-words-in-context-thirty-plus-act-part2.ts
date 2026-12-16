export const lessonData = {
  topicSlug: 'act-reading-words-in-context-thirty-plus-act',
  sections: [
    {
      id: 'rwct2-figure',
      type: 'text' as const,
      content: `# Words & Phrases in Context: 30+

**Part 2 of 3 — Figures and Extended Comparisons**

### Figures about ideas

On hard items the image describes something **abstract**: trust, a career, the way words work. Three steps:
1. Name the **literal** thing the image names (rent, a room).
2. Find what in the passage **plays that role**.
3. State the quality carried over, in plain words.

The wrong answers: the **literal** reading, a **too narrow** reading (one example instead of the whole category), and a **nearby noun** that plays no role.

### Worked example

> The composer Ines Hartmann spent her twenties writing film music, work she later called "paying rent on a room I never lived in." The jobs were steady, and the studios were pleased. But every score had to follow someone else's picture, cut to someone else's timing, and none of it, she said, sounded like her. At thirty-four she turned down a three-film contract to write a string quartet. It was the first piece she signed with her full name.

The phrase "paying rent on a room I never lived in" most nearly means that Hartmann's film work:
- cost her more money than it ever earned.
- paid steadily but never expressed her voice.
- forced her to move into a cheaper apartment.
- was rejected by the studios that hired her.

**Literal:** rent is paid for a place you live in. **Role:** the film jobs, steady and paid. **Quality:** she put in years on music that was never hers, that "sounded like" someone else. So the second choice.
- Losing money and the apartment read "rent" and "room" literally.
- Rejection is contradicted: "the studios were pleased."

**The trap:** the literal choice reuses the image's own words, so it feels anchored in the text.`
    },
    {
      id: 'rwct2-q1',
      type: 'quiz' as const,
      question: `Economist Farah Nadeem studies towns that grew up around a single factory. In such places, she writes, the shops, the churches and even the baseball league live on borrowed light. When the Carver tire plant in Dell City closed in 1998, the hardware store on Main Street shut within a year, and the league folded the next spring. Neither had ever done business with the plant. They had depended on the wages it paid, spent a second and a third time up and down Main Street.

The phrase "live on borrowed light" most nearly means that the town's shops and clubs:`,
      options: [
        `needed lamps and power supplied by the factory.`,
        `depended on the money the factory brought in.`,
        `were owned and managed by the tire company.`,
        `stayed open only during the daylight hours.`,
      ],
      correctAnswer: 1,
      explanation: `Borrowed light shines from somewhere else, and the passage names the source: the wages the plant paid, spent again on Main Street. So the shops and clubs depended on the factory's money. Lamps and daylight hours read "light" literally. Ownership by the company is contradicted, since neither business "had ever done business with the plant."`
    },
    {
      id: 'rwct2-q2',
      type: 'quiz' as const,
      question: `Critics of nutrition headlines have a favorite target: the word "superfood." Dietitian Carla Monte calls it "an opinion wearing a lab coat." The word sounds as though it came out of a study, she notes, but no scientific body defines it, and the foods it is applied to change with each season's advertising. Blueberries, kale and salmon are all worth eating, Monte agrees. What she objects to is the suggestion that a single food has been tested and certified as better than the rest.

Monte's description of "superfood" as "an opinion wearing a lab coat" most nearly means that the word:`,
      options: [
        `was invented by scientists working in a laboratory.`,
        `describes foods that are not healthy to eat.`,
        `is used mainly by doctors and hospital staff.`,
        `makes a marketing claim sound like a finding.`,
      ],
      correctAnswer: 3,
      explanation: `The opinion is the advertising claim, and the lab coat is a disguise that makes it look scientific: the word "sounds as though it came out of a study" when no scientific body defines it. Invented by scientists and used by hospital staff both read "lab coat" literally, and "invented by scientists" also reverses Monte's point. Unhealthy foods are contradicted, since she says the foods are "all worth eating."`
    },
    {
      id: 'rwct2-map',
      type: 'text' as const,
      content: `### Extended comparisons: map every part

Some passages build a comparison with several parts (a house, its beams, its rooms). The question asks about **one** part. Before you look at the choices, map each part of the image to the real thing it stands for, then answer with the **partner** of the part asked about.

Two traps:
- The **swapped partner**: the choice names the real thing for a different part of the image.
- The **limit**: a closing *yet* or *but* says where the comparison breaks down. Questions love that sentence.

### Worked example

> Historian Abel Ferrin describes his work on medieval town records as "reading a letter through the envelope." The records survive, but almost none were written by the people they describe. A tax roll names a weaver and her debt; a court book records a quarrel over a fence. The weaver's own words never appear. Ferrin can feel the letter's shape and weight, he says, and now and then a word pressed through. He cannot open it.

In Ferrin's comparison, "the letter" most nearly stands for:
- the tax rolls and court books that survive.
- the lives and words of ordinary townspeople.
- the historian's own notes on the old records.
- the messages that towns sent to one another.

**Map:** envelope = the official records; letter = the people they describe; reading through = inferring from the outside. The letter is the second choice.
- Tax rolls and court books are the **envelope**: a swapped partner.
- Messages between towns read "letter" literally, and his notes sit outside the image.

**The trap:** naming the part you can see. In this image the visible thing is only the wrapper.`
    },
    {
      id: 'rwct2-q3',
      type: 'quiz' as const,
      question: `Ecologist Mei Tanaka compares a reef whose corals have died in a marine heat wave to a city whose residents have fled. The buildings are still standing: the limestone skeletons keep their shape for months. What is gone is the living coral tissue that built them and kept them in repair. The fish that sheltered on the reef soon leave as well, the way shops close once their customers move away. Within a few years, Tanaka notes, waves and boring sponges wear the empty city down to rubble, unless young corals drift in and settle.

In Tanaka's comparison, the "residents" who have "fled" most nearly stand for:`,
      options: [
        `the living coral tissue that built the reef.`,
        `the fish that sheltered among the corals.`,
        `the limestone skeletons left on the seafloor.`,
        `the scientists who once studied the reef.`,
      ],
      correctAnswer: 0,
      explanation: `Map the image: the buildings are the skeletons, the residents are the living tissue that "built them and kept them in repair," and the shops are the fish that leave afterward. The fish are a swapped partner, since the passage pairs them with closing shops, and the skeletons are the buildings that remain. Scientists play no part in the comparison.`
    },
    {
      id: 'rwct2-q4',
      type: 'quiz' as const,
      question: `The choreographer Dara Okoye has restaged the same 1970s dance piece four times, working from old films and from the memories of the original dancers. She compares the task to tuning an old radio: the station is still out there, and with patience she can bring in every note. Yet she admits there is always a faint hiss under the music, and that the dancers who performed the piece in 1974 hear it at once.

The "faint hiss under the music" most nearly refers to:`,
      options: [
        `the poor sound quality of the old 1970s films.`,
        `small errors the new dancers make in the steps.`,
        `a slight change the original cast can sense.`,
        `complaints from audiences about the loud music.`,
      ],
      correctAnswer: 2,
      explanation: `The comparison's limit comes after "Yet": every note can be brought in, but something is still slightly off, and only those who danced it in 1974 notice. So the hiss is a slight difference the original cast can sense. Errors in the steps are contradicted, since she brings in "every note." Old film sound and loud music read "hiss" and "music" literally.`
    },
  ],
}
