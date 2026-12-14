export const lessonData = {
  topicSlug: 'act-reading-details-relationships-thirty-plus-act',
  sections: [
    {
      id: 'rdrt1-precise',
      type: 'text' as const,
      content: `# Details & Relationships: 30+

**Part 1 of 3 — Exact Details in Dense Passages**

Reminder: find the sentence, then match it. Hard detail items keep that rule but hide the answer inside a process, a correction or a crowd of near-matches.

### Three twists

- **Mechanism passages.** Wrong choices name real stages of the process in the wrong place or role: inside versus between, before versus after, cause versus result.
- **Story, then record.** The passage reports a popular claim and then corrects it. The stem asks what actually happened, so the popular claim is the trap.
- **Same words, new sentence.** Check who, what, where and when against one sentence, not your memory.

### Worked hard example

> A pitcher plant traps insects without moving. Its rim is slick with nectar, and when rain or dew wets the rim, a thin film of water makes it even more slippery, so ants that come for the nectar slide into the pitcher. At the bottom, a fluid made by the plant breaks the insects down. Yet the fluid kills few of them; most drown long before it digests them.

According to the passage, wet weather helps the plant by:

- filling the pitcher with digestive fluid.
- making its rim more slippery for insects.
- drowning insects before they are digested.
- producing more nectar to attract the ants.

**Reasoning.** The search words "rain or dew" lead to one clause: the film of water makes the rim "even more slippery." The answer is **making its rim more slippery for insects**. The fluid is made by the plant, not the weather. Drowning is real but is never credited to the rain. More nectar is unstated.

> The trap: three choices describe real stages of the trap. Only one is tied to the exact words in the stem.`
    },
    {
      id: 'rdrt1-q1',
      type: 'quiz' as const,
      question: `The archerfish hunts insects that perch on leaves above the water. It presses its tongue against a groove in the roof of its mouth, forming a narrow tube, and then snaps its gill covers shut. The sudden pressure forces a jet of water through the tube. Because the back of the jet moves faster than the front, the water bunches into a single heavy drop just before it reaches the target, striking with several times the force the fish's own muscles could deliver. The insect falls, and the fish, which has already judged where it will land, is waiting there. Young archerfish miss often; they improve by watching older fish shoot.

According to the passage, the pressure that drives water through the tube comes from:`,
      options: [
        `the tongue pressing up into the groove.`,
        `the back of the jet overtaking the front.`,
        `the muscles that the fish uses to swim.`,
        `the gill covers snapping suddenly shut.`
      ],
      correctAnswer: 3,
      explanation: `The fish snaps its gill covers shut, and "the sudden pressure forces a jet of water through the tube." The tongue only forms the tube, so that choice names a real stage in the wrong role. The faster back of the jet explains the heavy drop at impact, a later stage, and the passage contrasts the strike with the fish's muscles rather than crediting them.`
    },
    {
      id: 'rdrt1-q2',
      type: 'quiz' as const,
      question: `Visitors to Corran are often told that the town's lending library was founded in 1887 by the mill owner Edgar Lusk, whose name is carved over its door. The town minutes tell a different story. In 1879 a group of mill workers began pooling their wages to buy books, which they kept in a back room of the union hall and lent to anyone who signed a ledger. Lusk did give money in 1887, but only to pay for the stone building. The books, the ledger and the lending rules all came over from the union hall, and the workers' committee ran the library until 1902.

According to the passage, Lusk's 1887 contribution:`,
      options: [
        `started the town's first collection of books.`,
        `paid for the library's stone building.`,
        `set the rules for lending books to residents.`,
        `ended the workers' control of the library.`
      ],
      correctAnswer: 1,
      explanation: `The minutes say Lusk gave money "only to pay for the stone building." Starting the collection is the popular story that the passage corrects, since workers had bought books from 1879. The lending rules came over from the union hall, and the passage says the workers' committee kept running the library until 1902, so Lusk's gift did not end their control.`
    },
    {
      id: 'rdrt1-except-when',
      type: 'text' as const,
      content: `### Hard EXCEPT and NOT items

On a hard EXCEPT item, three choices are true and the false one **sounds** true: it reuses the passage's words with one piece changed, often a single verb. Find the sentence for each choice before marking it, and mark T only if **every** piece matches.

### "First" and "when" details

Stems like "the records were first used to study X when" ask for one moment in a chain. Build a short timeline and match the stem's **exact verb**: first **used to study** is not first **made**; first **written down** is not first **heard**. The wrong choices are the neighboring links.

### Worked hard example

> Each autumn, a sugar maple draws the nutrients out of its leaves and stores them in its branches, and the green chlorophyll breaks down. As the green fades, yellow pigments that were in the leaf all summer show through. Red pigments are different: the tree makes them new in autumn, after cool nights, in leaves still attached. A corky layer then forms where each leaf stem meets the branch, and the leaf falls.

The passage indicates that all of the following happen in the maple's autumn leaves EXCEPT:

- the green chlorophyll breaks down.
- yellow pigments are newly produced.
- red pigments are made after cool nights.
- a corky layer forms at the leaf stem.

**Reasoning.** Chlorophyll breaks down: T. Red pigments made after cool nights: T. Corky layer: T. Yellow pigments "were in the leaf all summer"; they are revealed, not produced. The lone F is **yellow pigments are newly produced**.

> The trap: the yellow and red sentences sit side by side. A reader who remembers "pigments appear in autumn" marks both T. The difference is one verb: show through versus make.`
    },
    {
      id: 'rdrt1-q3',
      type: 'quiz' as const,
      question: `A cuttlefish can change its appearance in under a second. Its skin holds millions of sacs of pigment, each ringed by tiny muscles; when the muscles pull, a sac stretches wide and its color spreads. Beneath the sacs lie reflecting cells that return blue and green light, and below those is a layer of white cells that scatter whatever light reaches them. The animal can also raise small bumps on its skin to copy the texture of rock or seaweed. Strangely, the cuttlefish appears to be color-blind: its eyes have only one type of light-sensing cell, and how it matches colors it cannot see remains unknown.

The passage mentions all of the following as features of the cuttlefish EXCEPT:`,
      options: [
        `eyes that sense many separate colors.`,
        `muscles that stretch sacs of pigment.`,
        `white cells that scatter incoming light.`,
        `bumps that copy the texture of rock.`
      ],
      correctAnswer: 0,
      explanation: `The last sentence says the cuttlefish's eyes have only one type of light-sensing cell and that it appears to be color-blind, so eyes that sense many colors is the false choice. The muscles, the white cells and the bumps are each stated, one of them in reworded form, so picking any of them forgets the EXCEPT. The trap is assuming that an animal that matches colors must see them.`
    },
    {
      id: 'rdrt1-q4',
      type: 'quiz' as const,
      question: `The song cycle now called the Harbor Songs began as work chants that dockhands in Vell sang to keep time while hauling cargo. In 1890 a schoolteacher, Marta Ilves, copied the words of forty chants into a notebook because she feared they would be forgotten; she did not record the tunes. Twenty years later, the composer Aren Holm found the notebook in a library, sought out two retired dockhands who still knew the melodies, and wrote the tunes down for the first time as the old men sang. Holm then arranged twelve of the songs for a choir, which first performed them in the Vell town hall in 1913.

According to the passage, the melodies of the chants were first written down when:`,
      options: [
        `Ilves copied the chants into her notebook.`,
        `Holm found Ilves's notebook in a library.`,
        `two retired dockhands sang them for Holm.`,
        `Holm's choir performed them in the town hall.`
      ],
      correctAnswer: 2,
      explanation: `Holm wrote the tunes down "for the first time as the old men sang," so the moment is the dockhands singing for Holm. Ilves copied only the words and "did not record the tunes," which makes her notebook the most tempting wrong link. Finding the notebook came before the tunes were recorded, and the choir's performance came after.`
    }
  ]
}
