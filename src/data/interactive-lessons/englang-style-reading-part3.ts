export const englangStyleReadingPart3Data = {
  topicSlug: 'englang-style-reading',
  sections: [
    {
      id: 'englangs3-intro',
      type: 'text' as const,
      content: `
# ✍️ Style in Reading

**Part 3 of 7 — Comparisons That Carry Meaning: Edwards, 1741**

---

| Section |
|---------|
| The Comparison Toolkit |
| The Situation: Enfield, July 8, 1741 |
| Passage 1: Water, Bow, and Arrow |
| Passage 2: The Spider over the Fire |
| Answering "The Comparison Primarily Serves to..." |

> 🔑 **Key Concept:** Skill 7.A names **comparisons** alongside word choice and syntax as a source of tone. A comparison is never just decoration. It takes qualities from something the audience already knows and **transfers** them to the subject. Your job is to say exactly which qualities move across, and why the writer wanted them to.
`
    },
    {
      id: 'englangs3-toolkit',
      type: 'text' as const,
      content: `
## The Comparison Toolkit

Every comparison has two halves. The **subject** is what the writer is really talking about (some textbooks call it the *tenor*). The **image** is what it is compared to (the *vehicle*). Meaning flows from the image to the subject.

| Device | How it works | Example |
|---|---|---|
| **Simile** | Compares with "like" or "as" | "His wrath towards you burns like fire" |
| **Metaphor** | Says the subject *is* the image | "Hell's wide gaping mouth" |
| **Extended metaphor** | Develops one image across several clauses or sentences | God's wrath as dammed waters that rise and press against a floodgate |
| **Analogy** | Explains a relationship by pointing to a parallel relationship | Our care for our own safety is to hell what a spider's web is to a falling rock |
| **Personification** | Gives human action or feeling to something nonhuman | "The creation groans with you" |

### Three Questions for Any Comparison

1. **What is being compared to what?** Name both halves.
2. **What carries over?** List the qualities of the image that the writer wants attached to the subject: size, speed, danger, fragility, beauty, disgust.
3. **What is left out?** A comparison also hides qualities. Choosing "loathsome insect" rather than "lost child" leaves out innocence and helplessness that might invite pity.

> 🔑 **AP Connection:** A wrong Section I answer often describes the **image literally** ("describes how spiders behave near a fire"). The right answer says what the image does to the **subject** ("emphasizes the listener's helplessness and God's disgust").
`
    },
    {
      id: 'englangs3-quiz1',
      type: 'multiple-choice' as const,
      content: `
**Check Your Understanding** 🎯
      `,
      exercise: {
        questions: [
          {
            question: '"The creation groans with you" is best identified as',
            options: [
              'personification',
              'an analogy',
              'a simile',
              'an understatement'
            ],
            correctAnswer: 0,
            explanation: 'Groaning is a human act given to the created world, which is personification. Nothing is compared with "like" or "as," no parallel relationship is laid out, and the sentence overstates rather than understates.'
          },
          {
            question: 'What separates an extended metaphor from an ordinary metaphor?',
            options: [
              'It always uses "like" or "as" to make the comparison visible to readers.',
              'It compares two abstract ideas rather than an idea and a concrete image.',
              'It develops one image across several clauses or sentences of the text.',
              'It appears only at the conclusion, after the argument is already made.'
            ],
            correctAnswer: 2,
            explanation: 'An extended metaphor sustains and develops a single image over a stretch of text. "Like" and "as" mark similes, extended metaphors usually rely on concrete images, and they can appear anywhere in a passage.'
          },
          {
            question: 'A writer compares a city budget to "a leaking bucket." Which quality does the image most clearly transfer to the budget?',
            options: [
              'money lost through small gaps',
              'money hidden away for an emergency',
              'money gathered from many small donors',
              'money spent on water and sanitation'
            ],
            correctAnswer: 0,
            explanation: 'A leaking bucket loses its contents gradually through holes, so the image suggests waste the budget cannot hold onto. Nothing in the image suggests saving, collecting, or a literal link to water services.'
          }
        ]
      }
    },
    {
      id: 'englangs3-situation',
      type: 'text' as const,
      content: `
## The Situation: Enfield, July 8, 1741

| Component | Details |
|---|---|
| **Writer** | Jonathan Edwards, Congregational minister of Northampton, Massachusetts |
| **Occasion** | A guest sermon at Enfield (now in Connecticut) during the Great Awakening, a wave of religious revival in the colonies |
| **Text** | Deuteronomy 32:35, "Their foot shall slide in due time" |
| **Audience** | A congregation that Edwards believed was complacent, many of them, in his view, "out of Christ" and unaware of their danger |
| **Purpose** | Stated in the sermon itself: "The use may be of *awakening* to unconverted persons in this congregation" |

Edwards could not show his listeners hell. He could only make them **feel** how near it was and how little stood between them and it. Comparisons do that work. Each one takes an abstract doctrine (God's anger, human helplessness, the suddenness of death) and gives it a body the listener can picture.

**A note on the text:** quotations follow H. N. Gardiner's edition, *Selected Sermons of Jonathan Edwards* (1904), which preserves the eighteenth-century contractions "'tis" and "don't."
`
    },
    {
      id: 'englangs3-situation-check-2',
      type: 'multiple-choice' as const,
      content: `
**Check Your Reading** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `Based on the situation table, Edwards's reliance on comparisons fits his purpose chiefly because`,
            options: [
              `his revival audience already feared hell and needed comfort more than warning`,
              `his scriptural text required that every doctrine be explained through analogy`,
              `his guest role at Enfield kept him from quoting scripture to the congregation`,
              `his complacent listeners had to be made to feel a danger they could not see`
            ],
            correctAnswer: 3,
            explanation: `Edwards believed his audience was complacent and unaware of their danger, and his stated purpose was "awakening"; since he could not show them hell, comparisons gave abstract doctrine a body they could picture. Reading the audience as already fearful reverses the table's description of them.`
          }
        ]
      }
    },
    {
      id: 'englangs3-passage1',
      type: 'text' as const,
      content: `
## Passage 1: Water, Bow, and Arrow

> Your wickedness makes you as it were heavy as lead, and to tend downwards with great weight and pressure towards hell; and if God should let you go, you would immediately sink and swiftly descend and plunge into the bottomless gulf, and your healthy constitution, and your own care and prudence, and best contrivance, and all your righteousness, would have no more influence to uphold you and keep you out of hell than a spider's web would have to stop a falling rock.
>
> [...]
>
> The wrath of God is like great waters that are dammed for the present; they increase more and more, and rise higher and higher, till an outlet is given; and the longer the stream is stopped, the more rapid and mighty is its course, when once it is let loose.
>
> [...]
>
> The bow of God's wrath is bent, and the arrow made ready on the string, and justice bends the arrow at your heart, and strains the bow, and it is nothing but the mere pleasure of God, and that of an angry God, without any promise or obligation at all, that keeps the arrow one moment from being made drunk with your blood.
>
> — Jonathan Edwards, "Sinners in the Hands of an Angry God" (1741)
`
    },
    {
      id: 'englangs3-passage1-2',
      type: 'text' as const,
      content: `
### What Each Comparison Transfers

| Comparison | Subject | Image | What carries over |
|---|---|---|---|
| "heavy as lead" | The listener's sin | A dense metal | Sin is a physical weight that drags downward |
| "than a spider's web would have to stop a falling rock" | Health, prudence, good works | A web against a rock | Everything the listener relies on is absurdly flimsy |
| "like great waters that are dammed" | God's wrath | A rising flood held by a dam | Wrath **accumulates** while it waits; delay makes it worse, not better |
| "The bow of God's wrath is bent" | Judgment | A drawn bow aimed at "your heart" | Judgment is **aimed**, personal, and a single release away |

### Close Reading

**The analogy of the web.** Edwards names four things a careful person might trust: "healthy constitution," "care and prudence," "best contrivance," "all your righteousness." The long list builds up the listener's defenses only to knock them all down with one image. A spider's web does not slow a falling rock at all. The comparison turns self-reliance into something faintly ridiculous.

**The extended metaphor of the waters.** The syntax imitates the image. "They increase more and more, and rise higher and higher" uses doubled phrases that swell the way the water does. The simile corrects a comfortable assumption: a listener might reason that judgment has not come yet, so it may never come. The dam image argues the opposite. Every day of delay adds to the flood.

**The bow.** Here **justice** is personified as the archer who "bends the arrow at your heart." The water was vast and impersonal; the arrow is aimed at one target. The final image, an arrow "made drunk with your blood," personifies the weapon itself as thirsty for the listener.
`
    },
    {
      id: 'englangs3-input',
      type: 'input-boxes' as const,
      content: `
**Applied Recall** ✍️

1) "Justice bends the arrow at your heart" gives a human action to an abstract idea. This device is _______.

2) The image of rising waters held back by a dam is developed across several clauses, so it is an _______ metaphor.

3) "His wrath towards you burns like fire" compares with "like," so it is a _______.
      `,
      exercise: {
        boxes: 3,
        correctAnswers: ['personification', 'extended', 'simile'],
        hint1: 'An abstraction is treated as a person.',
        hint2: 'The metaphor is stretched out rather than stated once.',
        hint3: 'The comparison word "like" is the giveaway.',
        explanation: 'Justice acting as an archer is personification; the dammed waters form an extended metaphor; a comparison using "like" is a simile.'
      }
    },
    {
      id: 'englangs3-passage2',
      type: 'text' as const,
      content: `
## Passage 2: The Spider over the Fire

> The God that holds you over the pit of hell, much as one holds a spider or some loathsome insect over the fire, abhors you, and is dreadfully provoked; his wrath towards you burns like fire; he looks upon you as worthy of nothing else, but to be cast into the fire; he is of purer eyes than to bear to have you in his sight; you are ten thousand times so abominable in his eyes, as the most hateful and venomous serpent is in ours.
>
> [...]
>
> You hang by a slender thread, with the flames of divine wrath flashing about it, and ready every moment to singe it and burn it asunder.
>
> — Jonathan Edwards, "Sinners in the Hands of an Angry God" (1741)

### A Reversal of an Earlier Image

Earlier, the spider's **web** stood for the listener's useless defenses. Now the listener **is** the spider. The image has moved from what the listener trusts to the listener's own body. The comparison carries three qualities at once:

| Quality | Words that carry it |
|---|---|
| Helplessness | "holds you," "hang by a slender thread" |
| Disgust | "loathsome insect," "abhors," "abominable," "venomous serpent" |
| Imminence | "over the fire," "ready every moment to singe it" |
`
    },
    {
      id: 'englangs3-passage2-2',
      type: 'text' as const,
      content: `
### The Order of the Comparisons

Read in sequence, the major images **close the distance** between the listener and the danger.

| Order | Image | Distance from the listener |
|---|---|---|
| 1 | Great waters behind a dam | A vast force somewhere upstream |
| 2 | A bow drawn and aimed | A weapon pointed at "your heart" |
| 3 | A spider held over a fire | The listener dangling in God's own hand |

The tone hardens as the distance shrinks: from warning, to threat, to something close to revulsion. That arc serves the purpose of **awakening**. A listener might shrug off a flood in the abstract; it is harder to shrug off an image of oneself as an insect dangling over flames.

### What the Comparisons Leave Out

The spider image omits innocence and pity. Edwards chooses an animal his listeners would find repellent, not one they would want to rescue. That choice keeps the sermon's tone severe, and it saves the possibility of mercy for the end of the sermon, where Edwards announces that "Christ has flung the door of mercy wide open."
`
    },
    {
      id: 'englangs3-quiz2',
      type: 'multiple-choice' as const,
      content: `
**AP-Style Practice** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'The comparison of the listener\'s "care and prudence" to "a spider\'s web" that would "stop a falling rock" primarily serves to',
            options: [
              'praise the listeners for their caution even though it cannot save them',
              'show that the defenses the listeners rely on are utterly useless',
              'suggest that sin, like a web, can trap the unwary over time',
              'introduce the spider imagery that Edwards later drops entirely'
            ],
            correctAnswer: 1,
            explanation: 'A web has no power to stop a falling rock, so the image strips the listeners\' defenses of any value. The passage does not praise caution, does not use the web to describe sin, and returns to the spider rather than dropping it.'
          },
          {
            question: 'The progression from the waters, to the bow, to the spider held over the fire primarily serves to',
            options: [
              'move from human examples to natural ones',
              'soften the threat as the sermon nears its end',
              'bring the danger steadily closer',
              'show the variety of the preacher\'s reading'
            ],
            correctAnswer: 2,
            explanation: 'The images move from a distant force, to a weapon aimed at the listener, to the listener held in God\'s hand, so the danger draws ever closer. The sequence intensifies rather than softens, it does not move from human to natural, and it serves the sermon\'s purpose rather than displaying learning.'
          }
        ]
      }
    },
    {
      id: 'englangs3-method',
      type: 'text' as const,
      content: `
## Answering "The Comparison Primarily Serves to..."

### A Four-Step Routine

1. **Find both halves.** In "The wrath of God is like great waters that are dammed," the subject is wrath and the image is a dammed flood.
2. **List the image's qualities.** Water behind a dam rises, presses, and breaks loose all at once.
3. **Match those qualities to the passage's claim.** The surrounding sentences say guilt is "constantly increasing" and judgment has only been "withheld."
4. **Choose the answer that names the transfer.** "Emphasizes that delayed judgment grows more dangerous over time."

### Common Wrong-Answer Patterns

| Pattern | Example of a wrong choice | Why it fails |
|---|---|---|
| Literal reading | "Describes a flood the congregation had recently survived" | Treats the image as the subject |
| Wrong transfer | "Suggests that God's anger is cleansing and refreshing" | Picks a quality of water the passage never uses |
| Too general | "Adds vivid imagery to the sermon" | True of every image; says nothing about this one |
| Wrong purpose | "Mocks the congregation's fear of natural disasters" | Contradicts the sermon's earnest aim |

> 🔑 **AP Connection:** In a Q2 essay, the same routine produces strong commentary. "Edwards uses a simile" earns little. "By likening wrath to waters that 'rise higher and higher' behind a dam, Edwards turns the congregation's sense of safety into evidence of danger, since each day without judgment only adds to the flood" explains the transfer and ties it to purpose.
`
    },
    {
      id: 'englangs3-quiz2-2',
      type: 'multiple-choice' as const,
      content: `
**AP-Style Practice** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'The phrase "they increase more and more, and rise higher and higher" reinforces the extended metaphor of the waters chiefly by',
            options: [
              'using paired wording whose rhythm swells like a mounting flood',
              'shifting from a threatening tone to a hopeful one midway',
              'introducing a scientific account of how dams fail',
              'quoting the scriptural text on which the sermon rests'
            ],
            correctAnswer: 0,
            explanation: 'The paired phrases "more and more" and "higher and higher" make the sentence itself rise, mirroring the image. The tone stays threatening, the account is not scientific, and the phrase is not a scriptural quotation.'
          },
          {
            question: 'Compared with the image of the dammed waters, the image of the bow and arrow places more emphasis on',
            options: [
              'the slow, steady growth of guilt over many years',
              'the judgment being aimed directly at each listener',
              'the power of nature to destroy entire communities',
              'the mercy that may still be offered to the faithful'
            ],
            correctAnswer: 1,
            explanation: 'The arrow is bent "at your heart," which makes judgment personal and targeted. Slow growth belongs to the water image, nature\'s power is not the point of a weapon, and mercy is absent from both images.'
          }
        ]
      }
    }
  ]
};
