export const englangReasoningOrgReadingPart5Data = {
  topicSlug: 'englang-reasoning-org-reading',
  sections: [
    {
      id: 'englangr5-intro',
      type: 'text' as const,
      content: `
# 🧠 Reasoning and Organization in Reading

**Part 5 of 7 — Nuance and Misconceptions: Patrick Henry, 1775**

---

| Section |
|---------|
| 📖 A Speech Built Around Its Opponents |
| Refutation as an Organizing Shape |
| Shifts: When the Speech Changes Gear |
| Six Misconceptions About Organization |

> 🔑 **Key Concept:** Some arguments are organized less around the writer's own points than around the claims of opponents. Each section states what "they" say and then takes it apart. Reading such a text well means keeping track of **whose** claim each sentence states, noticing where the text **shifts**, and describing what each part **does** rather than what it is about.
`
    },
    {
      id: 'englangr5-henry',
      type: 'text' as const,
      content: `
## 📖 A Speech Built Around Its Opponents

### The Situation and a Caution About the Text

| Component | Details |
|---|---|
| **Speaker** | Patrick Henry, delegate from Hanover County |
| **Occasion** | The Second Virginia Convention, meeting at St. John's Church in Richmond, March 23, 1775 |
| **Exigence** | Henry had proposed resolutions to put Virginia in a state of defense by raising militia; other delegates urged waiting for a response to the colonies' petitions to the king |
| **Purpose** | To persuade the convention that war was coming and that preparing for it could not wait |

No one wrote the speech down at the time. The text we read was reconstructed by William Wirt for his 1817 biography of Henry, largely from the recollections of people who had been present decades earlier. On the exam, attribute choices to the text as we have it ("the speaker," "the passage") and do not treat it as a word-for-word record.

### The Opening: Concession Before Disagreement

> No man thinks more highly than I do of the patriotism, as well as abilities, of the very worthy gentlemen who have just addressed the House. But different men often see the same subject in different lights; and, therefore, I hope it will not be thought disrespectful to those gentlemen if, entertaining as I do opinions of a character very opposite to theirs, I shall speak forth my sentiments freely and without reserve.
>
> — Patrick Henry, speech to the Second Virginia Convention, March 23, 1775, as reconstructed by William Wirt (1817)

| Choice | Function |
|---|---|
| "No man thinks more highly than I do" | Praises the opponents' character before attacking their position |
| "But different men often see the same subject in different lights" | Recasts disagreement as a difference of view, not of loyalty |
| "opinions of a character very opposite to theirs" | Announces that the speech will be a reply to the speakers before him |

The concession is not about the **argument**; Henry grants nothing to his opponents' position. He concedes their **patriotism**, which protects him from seeming to attack the men rather than the policy.
`
    },
    {
      id: 'englangr5-quiz1',
      type: 'multiple-choice' as const,
      content: `
**Check Your Understanding** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'Henry\'s opening praise of "the very worthy gentlemen who have just addressed the House" serves primarily to',
            options: [
              'grant the opponents\' good character before disputing their policy',
              'signal that he largely accepts the policy of the speakers before him',
              'introduce the record of British conduct on which his case will rest',
              'flatter the president of the convention in order to win his vote'
            ],
            correctAnswer: 0,
            explanation: 'Henry concedes the patriotism and ability of his opponents, then says his opinions are "very opposite to theirs." He grants their character, not their policy, and the opening contains no evidence about Britain.'
          }
        ]
      }
    },
    {
      id: 'englangr5-refutation',
      type: 'text' as const,
      content: `
## Refutation as an Organizing Shape

The middle of the speech is built from units that each begin with an opposing view. The most famous:

> They tell us, sir, that we are weak; unable to cope with so formidable an adversary. But when shall we be stronger? Will it be the next week, or the next year? Will it be when we are totally disarmed, and when a British guard shall be stationed in every house? Shall we gather strength by irresolution and inaction? ... Sir, we are not weak if we make a proper use of those means which the God of nature hath placed in our power.

| Step | Text | Function |
|---|---|---|
| 1. State the opposing claim | "They tell us, sir, that we are weak" | Puts the opponents' strongest point in plain words |
| 2. Turn | "But when shall we be stronger?" | Accepts the premise for a moment and asks what follows from it |
| 3. Press with questions | "the next week, or the next year?... totally disarmed?" | Each question imagines a future in which waiting has made the colonies weaker still |
| 4. Counterclaim | "we are not weak if..." | Replaces the opposing claim with a conditional one of his own |

Earlier in the speech Henry handles the hope of reconciliation the same way: he asks whether argument should be tried again ("Shall we try argument? Sir, we have been trying that for the last ten years."), then lists the colonies' petitions and their results:

> Our petitions have been slighted; our remonstrances have produced additional violence and insult; our supplications have been disregarded; and we have been spurned, with contempt, from the foot of the throne.

Here the inductive method he announced ("the lamp of experience," Part 2) becomes the evidence: four parallel clauses record four failures, and the record supports his prediction that further petitions will fail too.

### Why This Shape Fits the Occasion

Henry was speaking **after** respected delegates had urged caution. A speech that ignored them would leave their arguments standing. By organizing around their claims, he makes each objection the starting point for his own case, so the audience hears the case for caution and its answer in one movement.
`
    },
    {
      id: 'englangr5-quiz1-2',
      type: 'multiple-choice' as const,
      content: `
**Check Your Understanding** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'Within its unit of the speech, the sentence "They tell us, sir, that we are weak" functions as',
            options: [
              'Henry\'s admission that the colonies cannot resist British power',
              'a summary of evidence Henry gathered from British officials',
              'a statement of the opposing view that the questions then dismantle',
              'the closing step before Henry turns to his final appeal to liberty'
            ],
            correctAnswer: 2,
            explanation: '"They tell us" marks the claim as the opponents\', and the questions that follow show where waiting would lead. Henry does not admit weakness; he replies "we are not weak if" the colonies use their means.'
          }
        ]
      }
    },
    {
      id: 'englangr5-shifts',
      type: 'text' as const,
      content: `
## Shifts: When the Speech Changes Gear

A **shift** is a point where a text changes direction, tone, speaker, time frame or mode. Shifts usually mark a new stage in the line of reasoning, and AP stems often ask where one occurs or what it accomplishes.

Compare an early sentence with the close of the speech:

> Mr. President, it is natural to man to indulge in the illusions of hope. We are apt to shut our eyes against a painful truth, and listen to the song of that siren till she transforms us into beasts.

> It is in vain, sir, to extenuate the matter. Gentlemen may cry, Peace, Peace—but there is no peace. The war is actually begun! ... Is life so dear, or peace so sweet, as to be purchased at the price of chains and slavery? Forbid it, Almighty God! I know not what course others may take; but as for me, give me liberty or give me death!

| Feature | Early in the speech | At the close |
|---|---|---|
| **Mode** | General reflection on human nature | Declaration about the present moment |
| **Sentences** | Long, balanced statements | Short exclamations and questions |
| **Claim** | People tend to deceive themselves with hope | The war "is actually begun," so hope of peace is that self-deception |
| **Speaker's stance** | Addresses the whole house | Separates himself: "as for me" |

The early sentence names a general tendency. The close applies it: the delegates crying "Peace, Peace" are doing what the early sentence described. The shift from reflection to declaration is the final step of the reasoning, not a change of subject.
`
    },
    {
      id: 'englangr5-dropdown',
      type: 'dropdown-select' as const,
      content: `
**Whose Claim, and What Function?** 🔍
      `,
      exercise: {
        dropdowns: [
          {
            label: '"They tell us, sir, that we are weak" states a claim made by ___',
            options: ['Henry\'s opponents', 'Henry himself', 'the British king', 'William Wirt']
          },
          {
            label: '"Our petitions have been slighted; our remonstrances have produced additional violence" provides ___',
            options: ['evidence from past events', 'a definition of a term', 'a concession to opponents', 'a hypothetical example']
          },
          {
            label: '"The war is actually begun!" marks a shift from reflection to ___',
            options: ['declaration', 'narration', 'concession', 'definition']
          }
        ],
        correctAnswers: ['Henry\'s opponents', 'evidence from past events', 'declaration'],
        hint1: '"They tell us" points to someone other than the speaker.',
        hint2: 'Henry is recording what has already happened to the colonies\' appeals.',
        hint3: 'The speaker states what is true now, with an exclamation.',
        explanation: 'The weakness claim belongs to the delegates urging caution. The petitions clause is evidence from experience. The close declares that war has begun.'
      }
    },
    {
      id: 'englangr5-misconceptions',
      type: 'text' as const,
      content: `
## Six Misconceptions About Organization

| Misconception | Why it fails | Better approach |
|---|---|---|
| "Describing a paragraph's function means summarizing it." | "Henry talks about weakness" is content. The question asks what the paragraph **does** in the argument. | Use function verbs: concedes, refutes, illustrates, qualifies, applies, defines |
| "Every sentence states the writer's own view." | "They tell us, sir, that we are weak" is the opponents' view, voiced so it can be answered. | Track whose claim each sentence states before judging it |
| "A transition word tells you the relationship." | Henry's opening "But" contrasts views, not evidence; Madison's "But what is government itself" turns an objection around. | Read what the two sentences actually do, then check the transition against them |
| "The thesis is always in the first sentence." | Washington's address delays its claim until after a story; Henry's central call comes at the very end. | Look for where the reasoning arrives, not only where it starts |
| "Good structure means five paragraphs." | Bacon builds an essay from three-part divisions; Madison from branching eliminations; Henry from refutation units. | Describe the structure the passage actually has |
| "Order is neutral; the same points in any order would work." | Mill's grounds give the censor more at each step; reversing them would lose the escalation. | Ask why this point comes here and not elsewhere |

> 🔑 **AP Connection:** Distractors on 5.A and 5.B items are often built from these misconceptions: a choice that summarizes content, a choice that attributes an opponent's claim to the writer, or a choice that reads a transition word at face value. Eliminate those first.
`
    },
    {
      id: 'englangr5-quiz2',
      type: 'multiple-choice' as const,
      content: `
**AP-Style Practice** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'Asked for the function of the "They tell us" unit in Henry\'s speech, a student answers, "It is about whether the colonies are strong enough." The main weakness of this answer is that it',
            options: [
              'describes the topic of the unit instead of its role in the argument',
              'is too short to earn credit on the multiple-choice section',
              'relies on the first sentence and ignores the questions after it',
              'treats the speech as Henry\'s words rather than Wirt\'s version'
            ],
            correctAnswer: 0,
            explanation: 'The answer names a subject, not a job; the unit states an opposing claim and refutes it. Length is not the problem, and the source caution does not change what the unit does.'
          },
          {
            question: 'The change from "it is natural to man to indulge in the illusions of hope" to "The war is actually begun!" is best described as a shift from',
            options: [
              'a general tendency to its application to the present moment',
              'Henry\'s view to the view of the delegates who spoke earlier',
              'description of the battlefield to a narrative of the fighting',
              'certainty about the future to doubt about what will happen'
            ],
            correctAnswer: 0,
            explanation: 'The early sentence names a habit of self-deception; the close declares that the hope of peace is that self-deception now. The voice stays Henry\'s, there is no battlefield narrative, and the close is more certain, not less.'
          },
          {
            question: 'Because the text of the speech comes from Wirt\'s 1817 reconstruction, an AP reader analyzing it should',
            options: [
              'decline to analyze the speech at all',
              'analyze choices in the text as we have it',
              'treat every phrase as Wirt\'s invention alone',
              'assume each word was recorded during the speech'
            ],
            correctAnswer: 1,
            explanation: 'The reconstructed text can still be analyzed; a careful reader attributes choices to the speech as recorded and avoids claims about Henry\'s exact words. Refusing to analyze it, or treating it as pure invention or a transcript, overstates the problem in one direction or the other.'
          }
        ]
      }
    }
  ]
}
