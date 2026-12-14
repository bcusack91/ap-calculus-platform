export const lessonData = {
  topicSlug: 'act-reading-inferences-thirty-plus-act',
  sections: [
    {
      id: 'rint1-gaps',
      type: 'text' as const,
      content: `# Inferences: 30+

**Part 1 of 3 — Hard Supported Inferences**

Reminder: the right answer is the most modest claim the text fully proves. In the hardest items, the obvious conclusion is built to be **one step too far**.

### Two gaps the hard items hide

- **Linked, not caused.** A study finds A with B, then mentions a second difference between the groups. The supported answer says A and B **went together**, or that A alone **may not explain** B.
- **Measured, not real.** A number changed, but the passage hints the measurement missed something. The supported answer says the figure **may overstate** or **may not reflect** the real change.

The hint is usually a small phrase: "however," "also tended to," "does not count," "over the same period."

### Worked example

> After Port Ellis installed speed cameras on Shore Road in 2021, speeding tickets issued on Shore Road fell by half within a year. Traffic on Mill Lane, a parallel road with no cameras, rose 30 percent over the same period, and residents there began asking the city for speed bumps.

Which conclusion is best supported by the passage?

- The cameras made Port Ellis drivers slow down.
- Mill Lane is now more dangerous than Shore Road.
- The drop in tickets may overstate the drop in speeding.
- The cameras had no effect on speeding in Port Ellis.

**Reasoning.** The tickets measure Shore Road only. Mill Lane gained traffic and speed complaints at the same time, so some speeding may simply have moved. The third choice claims exactly that and no more.

**Traps.** The first choice is the official story: **too strong**, since drivers may have changed roads rather than slowed. "No effect" is the **reversed** overcorrection: tickets did fall, and the passage cannot rule out some real slowing. "More dangerous" compares two roads the passage never compares.`,
    },
    {
      id: 'rint1-q1',
      type: 'quiz' as const,
      question: `Ecologists surveyed 60 farms in the Arden Valley. Farms that kept hedgerows, the strips of shrubs and small trees between fields, had about 30 percent fewer crop pests than farms without them. Most of the hedgerow farms, however, were also organic, and organic farms in the valley use no insecticide, which lets the beetles and wasps that eat pests survive. On the nine hedgerow farms that did spray insecticide, pest levels were about the same as on farms with no hedgerows at all.

Which conclusion is best supported by the passage?`,
      options: [
        `Hedgerows do nothing to reduce pests on any farm.`,
        `Organic farming removes crop pests from a farm entirely.`,
        `Hedgerows attract more pests than they help remove.`,
        `Hedgerows alone may not explain the lower pest levels.`,
      ],
      correctAnswer: 3,
      explanation: `The hedgerow farms differed in a second way, no insecticide, and hedgerow farms that sprayed did no better than farms without hedgerows, so the hedgerows alone may not account for the difference. "Do nothing on any farm" is too strong: the passage suggests hedgerows may help only where pest-eating insects survive. "Entirely" is also too strong, since organic farms still had pests. Nothing shows hedgerows attracting pests, so that choice is unsupported.`,
    },
    {
      id: 'rint1-q2',
      type: 'quiz' as const,
      question: `In 2022 Linden General Hospital began rewarding its emergency department for shorter waiting times, measured from a patient's check-in to the patient's first contact with a nurse. Within six months, the average recorded wait fell from 48 minutes to 19. In surveys over the same period, however, patients reported that the total time from arrival to seeing a doctor had barely changed, and staff described a new "quick hello," in which a nurse greets each patient at check-in and then moves on.

Which conclusion is best supported by the passage?`,
      options: [
        `Patients may not be seeing doctors any sooner than before.`,
        `The hospital's nurses had been altering the department's records.`,
        `Patients now reach a doctor about 29 minutes sooner on average.`,
        `The reward program made the hospital's emergency care worse.`,
      ],
      correctAnswer: 0,
      explanation: `The recorded wait stops at the first nurse contact, and the new "quick hello" makes that contact happen at once, while patients say their time to a doctor barely changed. So the falling number may not reflect faster care. Altering records is outside the text and too strong; the greeting is real, not false. "29 minutes sooner" is contradicted by the surveys, and "made care worse" is unsupported, since the passage says the time barely changed.`,
    },
    {
      id: 'rint1-chain',
      type: 'text' as const,
      content: `### Chains of three clues

Science and history passages may give three or more facts that are harmless alone. The inference lives where they **meet**. Note each clue in a few words, then ask what single story explains **all** of them. A choice that explains two clues but clashes with the third is the trap.

### The limits of a source

A second twist: the passage tells you **who recorded** something and **what they cared about**. If the recorder had a narrow purpose, a short stay or one location, the supported inference is that the record is **incomplete**, not that the missing things did not exist.

### Worked example

> The only surviving map of the Vell River delta from 1820 was drawn by Captain Orrin Pate, a naval officer charting a route for warships. It marks every sandbar and depth in the main channel. It shows no villages. A merchant's letter from 1818 describes buying rice from "the many hamlets along the smaller creeks" of the same delta.

It can reasonably be inferred from the passage that:

- no one lived in the delta when Pate drew his map.
- Pate's map leaves out features he had no reason to chart.
- the merchant's letter is more reliable than the map.
- Pate deliberately hid the villages from his superiors.

**Reasoning.** Clue 1: Pate charted for warships. Clue 2: he recorded the main channel in detail. Clue 3: two years earlier, hamlets lined the smaller creeks. One story fits all three: the map shows what a warship needed and skips the rest.

**Traps.** "No one lived there" treats silence as proof and is **contradicted** by the letter. "More reliable" ranks two sources the passage never ranks. "Deliberately hid" invents a motive: **outside the text**.`,
    },
    {
      id: 'rint1-q3',
      type: 'quiz' as const,
      question: `Marine biologist Anika Fell studied growth bands in the shells of long-lived clams from Brannock Bay. Each band records one year. Bands from most years are wide. The bands from 1982 through 1984 are narrow, and they hold high levels of a chemical that clams take up mainly when the water is warm. Records from the bay's fishery show that the catch of cod, a cold-water fish, fell sharply in those same three years and had recovered by 1987, when the clam bands widen again.

It can reasonably be inferred from the passage that:`,
      options: [
        `the clams in the bay were overharvested during the 1980s.`,
        `the bay's water has grown steadily warmer since 1982.`,
        `the bay's water was unusually warm for a few years.`,
        `warm water killed most of the clams living in the bay.`,
      ],
      correctAnswer: 2,
      explanation: `Three clues meet: narrow bands, a warm-water chemical in those bands, and a drop in a cold-water fish in the same years, with all three back to normal by 1987. One story fits them all: a short warm spell. "Steadily warmer since 1982" explains the first years but clashes with the recovery, so it is contradicted. Overharvesting is outside the text, and "killed most of the clams" is too strong: these clams survived to record the years.`,
    },
    {
      id: 'rint1-q4',
      type: 'quiz' as const,
      question: `The only surviving account of the 1702 harvest festival at Carro comes from the diary of Edda Brunn, a wool merchant who attended on its second day and left for the coast the next morning. She lists the price of every bolt of cloth sold at the market stalls and names each seller. She mentions the music only to complain that it kept her awake. The town's own records note that the festival lasted four days and closed with a procession to the old bridge.

It can reasonably be inferred from the passage that:`,
      options: [
        `cloth was the main attraction for most of the festival's visitors.`,
        `Brunn's diary gives an incomplete picture of the festival.`,
        `the festival at Carro in 1702 had very little music.`,
        `Brunn disliked the festival and regretted attending it.`,
      ],
      correctAnswer: 1,
      explanation: `Brunn was a merchant who came for one day and recorded mostly cloth, while the town records show four days and a procession she never mentions. So her diary covers only part of the festival. "Very little music" is contradicted, since the music was loud enough to keep her awake. Calling cloth the main attraction mistakes one merchant's interest for everyone's, and "regretted attending" is too strong for a single complaint.`,
    },
  ],
}
