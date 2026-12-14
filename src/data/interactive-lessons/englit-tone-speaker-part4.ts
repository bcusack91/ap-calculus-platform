export const englitToneSpeakerPart4Data = {
  topicSlug: 'englit-tone-speaker',
  sections: [
    {
      id: 'englitto4-intro',
      type: 'text' as const,
      content: `
# 🗣️ Tone and Speaker

**Part 4 of 7 — Tone in Prose: The Narrator's Voice and Irony**

---

| Section |
|---------|
| 📖 Voice, Distance and Irony in Narration |
| Austen's Unheroic Heroine |
| Mock-Heroic Deflation |
| When the Narrator Steps Forward |
| Writing About a Narrator's Tone |

> 🔑 **Key Concept:** Skill **4.C** asks you to identify the details, diction and syntax that reveal a narrator's perspective, and skill **5.B** asks you to explain what specific words and phrases do. In prose fiction the attitude belongs to the **narrator**, and it is aimed at three targets at once: the characters, the reader and the kind of story being told. Jane Austen's *Northanger Abbey* shows all three.
`
    },
    {
      id: 'englitto4-terms',
      type: 'text' as const,
      content: `
## 📖 Voice, Distance and Irony in Narration

| Term | Definition | What to look for |
|---|---|---|
| **Narrative voice** | The personality and attitude audible in the narration: how the narrator sounds, not just what the narrator reports | Word choice, sentence rhythm, asides, generalizations, exclamations |
| **Ironic distance** | A gap between what the narrator (and reader) understands and what a character understands or claims | The narrator reports a character's view in words that quietly undercut it |
| **Irony as tone** | A sustained attitude of saying one thing while signaling another, as opposed to a single ironic remark | Praise that is really criticism; solemn words for trivial matters |
| **Mock-heroic** | Treating an ordinary subject in the grand style of heroic or romantic literature, so the gap becomes comic | Inflated diction applied to everyday people and events |
| **Bathos (anticlimax)** | A sudden drop from the elevated to the commonplace | A dramatic build-up that lands on something trivial |

Verbal and dramatic irony were defined in Poetry Analysis II. Here the question is larger: what does a narrator's ironic voice, sustained over pages, reveal about the narrator's attitude, and who or what is the target?

### Three Targets for a Narrator's Attitude

| Target | Question |
|---|---|
| Characters | Does the narrator admire, pity, indulge, judge or mock them? |
| The reader | Is the reader treated as a confidant, a pupil, an opponent? |
| The genre or conventions | Does the narrator take the story's kind of plot seriously, or play with it? |

An ironic narrator can be fond of a character while mocking the expectations a reader brings to her. Keeping the targets apart prevents the common mistake of calling a gently ironic narrator "harsh."
`
    },
    {
      id: 'englitto4-terms-check-2',
      type: 'multiple-choice' as const,
      content: `
**Check Your Reading** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `A narrator treats a heroine fondly but gently mocks the romantic plot a reader expects for her. A student calls the narrator "harsh." The best correction is that`,
            options: [
              `the irony is aimed at the reader's expectations, not at the heroine`,
              `any sustained irony shows contempt, so the student's label is right`,
              `the narrator mocks the heroine while treating the reader as a pupil`,
              `irony as tone means that the narrator's praise is meant sincerely`
            ],
            correctAnswer: 0,
            explanation: `The lesson says an ironic narrator "can be fond of a character while mocking the expectations a reader brings to her," and keeping targets apart prevents calling such a narrator harsh. The idea that the narrator mocks the heroine contradicts the fondness described.`
          }
        ]
      }
    },
    {
      id: 'englitto4-opening',
      type: 'text' as const,
      content: `
## Austen's Unheroic Heroine

*Northanger Abbey* follows seventeen-year-old Catherine Morland, a devoted reader of Gothic novels. Austen wrote it in the late 1790s; it was published after her death, in December 1817, with a title page dated 1818. The narrator measures Catherine against the heroines of popular romance from the first sentence:

> No one who had ever seen Catherine Morland in her infancy would have supposed her born to be an heroine. Her situation in life, the character of her father and mother, her own person and disposition, were all equally against her. Her father was a clergyman, without being neglected, or poor, and a very respectable man, though his name was Richard—and he had never been handsome. He had a considerable independence besides two good livings—and he was not in the least addicted to locking up his daughters. Her mother was a woman of useful plain sense, with a good temper, and, what is more remarkable, with a good constitution. She had three sons before Catherine was born; and instead of dying in bringing the latter into the world, as anybody might expect, she still lived on—lived to have six children more—to see them growing up around her, and to enjoy excellent health herself.
>
> — Jane Austen, *Northanger Abbey*, chapter 1, published 1817

**Glossary:** *independence* = private income; *livings* = church positions that pay a clergyman.
`
    },
    {
      id: 'englitto4-opening-2',
      type: 'text' as const,
      content: `
### A Worked Reading of the Voice

| Evidence | What the narrator does | Tone |
|---|---|---|
| "born to be an heroine" | Sets up the measuring stick: the romantic heroine of fiction | Mock-solemn: the sentence sounds like the start of a tragic biography |
| "were all equally against her" | Treats a comfortable, healthy family as an obstacle | Comic inversion; good fortune counts as a defect for a heroine |
| "though his name was Richard—and he had never been handsome" | Lists the father's ordinariness as if it were a scandal | Dry, deadpan; the dash delivers the punch line |
| "not in the least addicted to locking up his daughters" | Alludes to the tyrannical fathers of Gothic novels by denying the trait | Ironic: the absence of villainy is reported as a disappointment |
| "instead of dying in bringing the latter into the world, as anybody might expect" | Treats a mother's death in childbirth as the expected plot | Sharp irony aimed at novels, where heroines' mothers die on cue, not at Mrs. Morland |

**The narrator's attitude has two targets.** Toward the Morlands, the tone is warm and approving: they are sensible, healthy and kind. Toward the conventions of romance, it is mocking. The joke works because the narrator speaks as if the conventions were the norm and the sensible family the oddity, and trusts the reader to see that the reverse is true.
`
    },
    {
      id: 'englitto4-quiz1',
      type: 'multiple-choice' as const,
      content: `
**Check Your Understanding** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `The narrator's statement that Catherine's family circumstances "were all equally against her" chiefly conveys`,
            options: [
              `genuine pity for a girl raised in a poor and neglectful home`,
              `amused mockery of what romance novels require of a heroine`,
              `disapproval of the Morlands for failing to educate their daughter`,
              `nostalgia for a time when heroines came from noble families`
            ],
            correctAnswer: 1,
            explanation: `The "obstacles" are good health, a respectable father and a loving family, so the complaint is ironic: only a romance plot would count them as defects. The father is explicitly not "neglected, or poor," the family is not blamed, and nothing looks back fondly on noble heroines.`
          },
          {
            question: `The narrator's attitude toward Mr. and Mrs. Morland is best described as`,
            options: [
              `coolly sardonic`,
              `quietly contemptuous`,
              `warmly approving`,
              `solemnly reverent`
            ],
            correctAnswer: 2,
            explanation: `"Useful plain sense," "a good temper" and "excellent health" are praise; the irony is directed at the novels that would demand neglect or tragedy. Sardonic or contemptuous readings mistake the target, and reverence is too exalted for this friendly, comic portrait.`
          },
          {
            question: `The phrase "as anybody might expect" in the account of Mrs. Morland's childbirth is ironic because`,
            options: [
              `real mothers usually survive, but mothers in novels often die on cue`,
              `the narrator in fact believes that childbirth always proves fatal to mothers`,
              `Mrs. Morland expected to die and was disappointed to recover so quickly`,
              `the doctors attending her expected a death that the family was hiding`
            ],
            correctAnswer: 0,
            explanation: `The "anybody" who expects a mother to die is a reader of sentimental novels, where heroines are often motherless; in ordinary life her survival is no surprise. The narrator holds no such belief, and the passage mentions neither Mrs. Morland's own expectations nor any doctors.`
          }
        ]
      }
    },
    {
      id: 'englitto4-mock',
      type: 'text' as const,
      content: `
## Mock-Heroic Deflation

In chapter 2 Catherine leaves home for six weeks in Bath with family friends. The narrator imagines how a heroine's mother ought to behave:

> When the hour of departure drew near, the maternal anxiety of Mrs. Morland will be naturally supposed to be most severe. A thousand alarming presentiments of evil to her beloved Catherine from this terrific separation must oppress her heart with sadness, and drown her in tears for the last day or two of their being together; and advice of the most important and applicable nature must of course flow from her wise lips in their parting conference in her closet. Cautions against the violence of such noblemen and baronets as delight in forcing young ladies away to some remote farm-house, must, at such a moment, relieve the fulness of her heart. Who would not think so? But Mrs. Morland knew so little of lords and baronets, that she entertained no notion of their general mischievousness, and was wholly unsuspicious of danger to her daughter from their machinations. Her cautions were confined to the following points. "I beg, Catherine, you will always wrap yourself up very warm about the throat, when you come from the Rooms at night; and I wish you would try to keep some account of the money you spend; I will give you this little book on purpose."
>
> — Jane Austen, *Northanger Abbey*, chapter 2, published 1817
`
    },
    {
      id: 'englitto4-mock-2',
      type: 'text' as const,
      content: `
### Anatomy of the Deflation

| Stage | Evidence | Effect |
|---|---|---|
| Inflation | "A thousand alarming presentiments of evil"; "this terrific separation"; "drown her in tears" | The diction of melodrama, applied to a short trip to a resort town |
| Mock certainty | "will be naturally supposed"; "must of course"; "Who would not think so?" | The narrator pretends to share the romance reader's assumptions, drawing the reader in |
| The turn | "But Mrs. Morland knew so little of lords and baronets" | The voice drops from the lofty to the plain |
| Bathos | Wrapping the throat and keeping accounts in "this little book" | The parting advice is practical and homely; the build-up collapses into common sense |

**Tone:** affectionately mock-heroic. The joke is on the overheated expectations ("Who would not think so?"), not on Mrs. Morland, whose advice is sensible and loving. Notice that the narrator never states the opinion that romance novels exaggerate; the structure of inflation and collapse makes the reader reach it.
`
    },
    {
      id: 'englitto4-dropdown',
      type: 'dropdown-select' as const,
      content: `
**Name What the Narrator Is Doing** 🔍
      `,
      exercise: {
        dropdowns: [
          {
            label: `Describing a short trip to Bath as "this terrific separation" is an example of ___`,
            options: ['mock-heroic inflation', 'objective reporting', 'dramatic irony', 'free indirect thought']
          },
          {
            label: `Ending the build-up with advice about wrapping up "very warm about the throat" creates ___`,
            options: ['bathos', 'suspense', 'foreshadowing', 'pathos']
          },
          {
            label: `The narrator's attitude toward Mrs. Morland in this passage is best described as ___`,
            options: ['affectionate', 'scornful', 'fearful', 'envious']
          }
        ],
        correctAnswers: ['mock-heroic inflation', 'bathos', 'affectionate'],
        hint1: 'Grand, melodramatic words applied to an ordinary event.',
        hint2: 'A sudden drop from the lofty to the commonplace.',
        hint3: 'Her advice is practical and loving; the joke is on the novels.',
        explanation: 'Melodramatic diction for an everyday trip is mock-heroic; the plunge into practical advice is bathos; and the narrator treats Mrs. Morland fondly, mocking the romance conventions instead.'
      }
    },
    {
      id: 'englitto4-forward',
      type: 'text' as const,
      content: `
## When the Narrator Steps Forward

A narrator's voice is not one note. In chapter 5, after reporting that Catherine and her new friend shut themselves up to read novels together, the narrator drops the mock-heroic pose and speaks in the first person:

> Yes, novels; for I will not adopt that ungenerous and impolitic custom so common with novel-writers, of degrading by their contemptuous censure the very performances, to the number of which they are themselves adding ... Let us not desert one another; we are an injured body.
>
> — Jane Austen, *Northanger Abbey*, chapter 5, published 1817

The passage ends by praising the novel as a work "in which the greatest powers of the mind are displayed."

| Feature | Evidence | Tone |
|---|---|---|
| First person and direct statement | "I will not adopt"; "I cannot approve of it" | Earnest and argumentative: the narrator now speaks without irony |
| Collective appeal | "Let us not desert one another; we are an injured body" | Indignant solidarity, delivered with a wink at its own grandeur |
| Elevated praise | "the greatest powers of the mind" | Sincere admiration for the form |

**What this tells you about the whole voice.** The irony of chapters 1 and 2 was never aimed at novels as such. It was aimed at careless conventions and careless readers. When you describe this narrator's tone, an exact answer holds both sides: *ironic toward romance conventions, earnest in defense of the novel*. (How to read a move from irony into sincerity is the subject of Part 5.)
`
    },
    {
      id: 'englitto4-writing',
      type: 'text' as const,
      content: `
## Writing About a Narrator's Tone

| Weak | Strong |
|---|---|
| *The narrator is sarcastic about Catherine.* | *The narrator's irony falls less on Catherine than on the romances she reads: by listing her healthy, sensible family as "all equally against her," Austen exposes how absurd a heroine's required sufferings look in ordinary life.* |
| *Austen uses irony.* | *Austen inflates Mrs. Morland's farewell into melodrama and then collapses it into advice about keeping warm and keeping accounts, so the reader learns to laugh at romantic expectations through the shape of the passage itself.* |

### Questions to Ask of Any Narrator

1. What is the narrator's attitude toward the main character? Find one phrase that proves it.
2. Is there a gap between the narrator's words and what the narrator means? Who or what is the target?
3. Does the narrator generalize ("as anybody might expect," "Who would not think so?")? Is the generalization sincere or ironic?
4. Does the voice change register (lofty to plain, ironic to earnest)? Where?

> 🔑 **AP Connection:** Q2 prompts often ask how a narrator "portrays" or "depicts" a character. That word invites a claim about the narrator's attitude. Name the target, name the attitude, and show the diction or structure that creates it. Remember that irony is not the same as dislike: Section I distractors often offer "contemptuous" or "hostile" for a narrator who is only gently amused.
`
    },
    {
      id: 'englitto4-quiz2',
      type: 'multiple-choice' as const,
      content: `
**AP-Style Practice** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `In the account of Mrs. Morland's farewell, the question "Who would not think so?" primarily serves to`,
            options: [
              `invite the reader to share expectations the next sentence overturns`,
              `express the narrator's sincere fear for Catherine's safety in Bath`,
              `show that Mrs. Morland herself expected a scene of tearful parting`,
              `introduce a flashback to an earlier separation in the family's past`
            ],
            correctAnswer: 0,
            explanation: `The question pretends that everyone shares the romance reader's assumptions just before "But Mrs. Morland knew so little of lords and baronets" deflates them. The narrator is not afraid, Mrs. Morland expects nothing dramatic, and no flashback follows.`
          },
          {
            question: `Compared with the narrator's voice in chapters 1 and 2, the passage beginning "Yes, novels" is more`,
            options: [
              `flatly deadpan`,
              `coolly detached`,
              `openly earnest`,
              `playfully mock-heroic`
            ],
            correctAnswer: 2,
            explanation: `Here the narrator speaks in the first person and argues directly for the novel, setting aside the ironic pose. Deadpan understatement and mock-heroic inflation describe the earlier chapters, and an impassioned defense is the opposite of detached.`
          },
          {
            question: `Which of the following best describes the function of the ironic narration in the opening chapters as a whole?`,
            options: [
              `It encourages readers to judge Catherine as unworthy of their interest.`,
              `It warns readers that the novel will be a frightening Gothic tale.`,
              `It teaches readers to question the conventions Catherine trusts.`,
              `It shows that Catherine's parents neglect and mistreat her.`
            ],
            correctAnswer: 2,
            explanation: `By measuring a sensible family against romance formulas, the narration trains the reader to doubt those formulas, which Catherine herself has absorbed from her reading. The narrator is fond of Catherine, mocks rather than promises Gothic terror, and presents her parents as kind.`
          }
        ]
      }
    },
    {
      id: 'englitto4-input',
      type: 'input-boxes' as const,
      content: `
**Name the Term** ✍️

Type one standard term for each description.
      `,
      exercise: {
        questions: [
          {
            question: `A sudden drop from the grand or elevated to the trivial or commonplace`,
            answer: 'bathos',
            acceptableAnswers: ['anticlimax']
          },
          {
            question: `A mode that treats an ordinary subject in the grand style of heroic or romantic literature (hyphenated)`,
            answer: 'mock-heroic',
            acceptableAnswers: ['mock heroic', 'mock-epic', 'mock epic']
          },
          {
            question: `The distinctive personality and attitude audible in a narrator's telling`,
            answer: 'voice',
            acceptableAnswers: ['narrative voice', 'narrator\'s voice']
          }
        ],
        hint1: 'Not "pathos," though it rhymes with it.',
        hint2: '"Mock" plus the adjective for epic heroes.',
        hint3: 'How the narrator sounds, as if speaking aloud.',
        explanation: 'Bathos is the comic drop, mock-heroic style inflates the ordinary, and voice is the personality and attitude a reader hears in the narration.'
      }
    }
  ]
}
