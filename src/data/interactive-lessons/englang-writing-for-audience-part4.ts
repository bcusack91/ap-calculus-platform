export const englangWritingForAudiencePart4Data = {
  topicSlug: 'englang-writing-for-audience',
  sections: [
    {
      id: 'englangw4-intro',
      type: 'text' as const,
      content: `
# 👥 Writing for Audience

**Part 4 of 7 — Writing for Distant Readers: Chief Joseph (1879) and Stanton (1892)**

---

| Section |
|---------|
| 📖 The Situation: Chief Joseph in the *North American Review* |
| Naming the Reader's Misconception |
| Translating a Grievance into the Reader's Terms |
| The Editor's Frame: What Bishop Hare's Introduction Reveals |
| A Different Distance: Stanton Before a Tired Committee |

> 🔑 **Key Concept:** Washington's officers (Part 3) were angry, but they shared his experience. A harder audience is one that is **distant**: readers who have never lived what the writer has lived, who hold a stereotype about the writer, or who have heard the writer's case so often that they no longer listen. This part studies two writers who faced that distance and the choices of diction, tone, and comparison (skills 2.B and 8.A) that let them cross it.
`
    },
    {
      id: 'englangw4-situation',
      type: 'text' as const,
      content: `
## 📖 The Situation: Chief Joseph in the *North American Review*

| Component | Details |
|---|---|
| **Writer** | Chief Joseph, leader of the Wallowa band of the Nez Percé; the article gives his name as In-mut-too-yah-lat-lat ("Thunder traveling over the Mountains") and is signed "Young Joseph, Washington City, D.C." |
| **Background** | His band refused to leave the Wallowa Valley in Oregon for a reservation; war broke out in 1877, and after a long retreat Joseph surrendered to Colonel Nelson Miles at the Bear Paw Mountains in Montana Territory in October 1877. Joseph writes that Miles "had promised that we might return to our own country"; instead his people were sent to Fort Leavenworth and then to Indian Territory, where many died. |
| **Exigence** | Joseph was allowed to visit Washington in early 1879 to plead for his people's return |
| **Venue** | "An Indian's Views of Indian Affairs," *North American Review* 128, no. 269 (April 1879), pp. 412–433, a leading magazine of opinion for educated readers |
| **Audience** | Readers in the East who knew the war from newspaper reports, many of whom thought of Native peoples through stereotypes, and some of whom held power over Indian policy |
| **Purpose** | To give his side of the war and win support for a just settlement and a return to the Northwest |

One more fact shapes every reading. Joseph came to Washington, he says, with "our interpreter," and the account reached readers in English. When we analyze its choices, we are analyzing the published text, shaped by translation, not a word-for-word record of Joseph's own speech.
`
    },
    {
      id: 'englangw4-situation-check-2',
      type: 'multiple-choice' as const,
      content: `
**Check Your Reading** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `The lesson's note that Joseph's account reached readers in English through "our interpreter" most affects analysis by requiring a student to`,
            options: [
              `dismiss the article's word choices as too uncertain to analyze`,
              `credit every choice in the text to the magazine's editors alone`,
              `analyze the published, translated text rather than exact speech`,
              `set aside the English version and look for the Nez Percé original`
            ],
            correctAnswer: 2,
            explanation: `The lesson says students analyze "the published text, shaped by translation, not a word-for-word record" of Joseph's speech. That does not make the choices unanalyzable; it only changes what the analysis is of.`
          }
        ]
      }
    },
    {
      id: 'englangw4-situation-2',
      type: 'text' as const,
      content: `
## Naming the Reader's Misconception

> My friends, I have been asked to show you my heart. I am glad to have a chance to do so. I want the white people to understand my people. Some of you think an Indian is like a wild animal. This is a great mistake. I will tell you all about our people, and then you can judge whether an Indian is a man or not. I believe much trouble and blood would be saved if we opened our hearts more. I will tell you in my way how the Indian sees things. The white man has more words to tell you how they look to him, but it does not require many words to speak the truth.
>
> — Chief Joseph, "An Indian's Views of Indian Affairs," *North American Review*, April 1879

### What the opening does

| Choice | Effect on a distant, doubting reader |
|---|---|
| **"My friends"** | Addresses readers who may see him as an enemy as if they were already allies; Lincoln's "sincere friend" move from the other side |
| **"Some of you think an Indian is like a wild animal"** | States the reader's prejudice plainly, without insult. Some of you, not all of you: the qualifier leaves every reader room to be one of the others. |
| **"then you can judge"** | Makes the reader the judge. Like Washington's "let the good sense of the army decide," it flatters judgment rather than demanding agreement. |
| **"it does not require many words to speak the truth"** | Turns a possible weakness (a plain style in a magazine full of polished essays) into a claim of honesty. The plainness becomes the evidence of sincerity. |

The opening is a lesson in **naming the misconception**. A writer who ignores the reader's stereotype lets it shape the reading silently. Joseph puts it on the table in his fourth sentence and makes the whole narrative an answer to it.
`
    },
    {
      id: 'englangw4-quiz1',
      type: 'multiple-choice' as const,
      content: `
**Check Your Understanding** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'Joseph writes, "Some of you think an Indian is like a wild animal." The word "Some" most likely helps him',
            options: [
              'avoid accusing every reader of the prejudice he names',
              'suggest that most of his readers have never met an Indian',
              'show that the magazine\'s editors disagree with his view',
              'imply that the prejudice is held mainly by soldiers'
            ],
            correctAnswer: 0,
            explanation: 'By saying "some" rather than "you," Joseph names the stereotype without charging every reader with it, so each reader can choose to stand with the others. The sentence says nothing about how many readers have met Native people, about the editors, or about soldiers.'
          },
          {
            question: 'How does the sentence "it does not require many words to speak the truth" address the readers\' likely expectations?',
            options: [
              'It apologizes for the length of the account to come.',
              'It warns readers that the interpreter shortened his words.',
              'It suggests that the readers already know the facts.',
              'It casts a plain style as a sign of honest testimony.'
            ],
            correctAnswer: 3,
            explanation: 'Readers of a magazine of polished essays might take plain speech as a weakness, so Joseph presents it as a mark of truthfulness. He is not apologizing for length, does not credit readers with the facts, and says nothing here about the interpreter.'
          }
        ]
      }
    },
    {
      id: 'englangw4-translate',
      type: 'text' as const,
      content: `
## Translating a Grievance into the Reader's Terms

Joseph's central legal claim was that his band never sold the Wallowa Valley; other chiefs had signed treaties for land that was not theirs to sell. To readers who had never heard of a band's separate rights, that point was abstract. So he translates it into a transaction every property-owning reader understood.

> Suppose a white man should come to me and say, "Joseph, I like your horses, and I want to buy them." I say to him, "No, my horses suit me, I will not sell them." Then he goes to my neighbor, and says to him: "Joseph has some good horses. I want to buy them, but he refuses to sell." My neighbor answers, "Pay me the money, and I will sell you Joseph's horses." The white man returns to me, and says, "Joseph, I have bought your horses, and you must let me have them." If we sold our lands to the Government, this is the way they were bought.

### Why the analogy fits this audience

- **It uses the reader's values, not the writer's.** Readers who believed in contracts and property would see at once that a neighbor cannot sell your horses. Joseph does not ask them to understand Nez Percé law first.
- **It lets the reader reach the verdict.** The last sentence does not say "the treaty was a fraud." It says "this is the way they were bought," and leaves the judgment to the reader, as the opening promised.
- **It is concrete.** Horses, a neighbor, money changing hands: the reader can picture each step, which a bare reference to the 1863 treaty could never make them do.
`
    },
    {
      id: 'englangw4-translate-check-2',
      type: 'multiple-choice' as const,
      content: `
**Check Your Reading** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `In the last sentence of the horse passage, the conditional "If we sold our lands to the Government" most directly suggests that Joseph`,
            options: [
              `admits his band sold the valley but regrets the price they received`,
              `denies any sale while showing how the so-called sale really happened`,
              `is uncertain whether the 1863 treaty was ever signed by any chiefs`,
              `accuses his neighbors of having stolen his horses during the war`
            ],
            correctAnswer: 1,
            explanation: `The "If" refuses to grant that a sale took place, and "this is the way they were bought" shows that any sale was made by someone who did not own the land. Reading it as an admission ignores the lesson's point that his band "never sold the Wallowa Valley."`
          }
        ]
      }
    },
    {
      id: 'englangw4-translate-2',
      type: 'text' as const,
      content: `
### Qualifying to earn trust

Joseph is careful not to overstate. Of the settlers who crowded into the valley he says, "Some of these were good men, and we lived on peaceful terms with them, but they were not all good." His contemporary reader noticed. Bishop Hare's introduction observes that "so careful is he to qualify his statements, when qualification seems necessary, that every reader will give him credit" for honesty. That is skill 4.C seen from the reader's side: a qualified claim from a writer the reader doubts is often **more** persuasive than an absolute one.

### The closing: the readers' own principles

> Treat all men alike. Give them all the same law. Give them all an even chance to live and grow.

> Let me be a free man—free to travel, free to stop, free to work, free to trade where I choose, free to choose my own teachers, free to follow the religion of my fathers, free to think and talk and act for myself—and I will obey every law, or submit to the penalty.

Joseph closes by asking for nothing his readers did not claim for themselves: equal law and the freedoms of a citizen. The repetition of "free to" lists rights an American reader would recognize as his own. Then comes a promise aimed at the reader's fear: "I will obey every law, or submit to the penalty." He anticipates the objection that freedom for his people means disorder, and answers it in the same sentence.
`
    },
    {
      id: 'englangw4-frame',
      type: 'text' as const,
      content: `
## The Editor's Frame: What Bishop Hare's Introduction Reveals

The *Review* did not let Joseph's words appear alone. An introduction by William H. Hare, the Episcopal Missionary Bishop of Niobrara, came first. It does two things at once.

> I have no special knowledge of the history of the Nez Percés, the Indians whose tale of sorrow Chief Joseph so pathetically tells—my Indian missions lying in a part at the West quite distant from their old home—and am not competent to judge their case upon its merits. The chief's narrative is, of course, ex parte, and many of his statements would no doubt be ardently disputed.

| What Hare does | What it tells us about the audience |
|---|---|
| Vouches for Joseph's "candor" and his care "to qualify his statements" | Readers needed a familiar authority to tell them the narrative deserved a hearing |
| Calls the narrative "ex parte" (one-sided) and defends General Howard and "the army" | Many readers sympathized with the army; an introduction that ignored that would have lost them |
| Praises "the charming naiveté and tender pathos which characterize the red-man" | Even a sympathetic introducer wrote from inside the period's stereotypes, which shows how far Joseph's text had to travel |

Reading a frame text this way is a sophisticated move in rhetorical analysis: the introduction is evidence of **who the publication expected to be reading**, and of the distance Joseph's own opening had to close.
`
    },
    {
      id: 'englangw4-dropdown',
      type: 'dropdown-select' as const,
      content: `
**Match the Choice to the Reader** 🔍
      `,
      exercise: {
        dropdowns: [
          {
            label: 'The horse-sale story turns a treaty dispute into terms the reader already accepts. It is an ___',
            options: ['allusion', 'analogy', 'anecdote of his childhood', 'appeal to authority']
          },
          {
            label: '"Some of these were good men...but they were not all good" shows Joseph ___ his claims',
            options: ['exaggerating', 'repeating', 'qualifying', 'withdrawing']
          },
          {
            label: '"I will obey every law, or submit to the penalty" answers the reader\'s ___',
            options: ['fear of disorder', 'love of nature', 'distrust of Congress', 'interest in trade']
          }
        ],
        correctAnswers: ['analogy', 'qualifying', 'fear of disorder'],
        hint1: 'A comparison built on likeness between two cases.',
        hint2: 'Bishop Hare noticed this habit and praised it.',
        hint3: 'What might a reader worry would follow from "Let me be a free man"?',
        explanation: 'The horse sale is an analogy, the remark about good and bad settlers qualifies his claim, and the promise to obey the law answers the fear that freedom would bring disorder.'
      }
    },
    {
      id: 'englangw4-stanton',
      type: 'text' as const,
      content: `
## A Different Distance: Stanton Before a Tired Committee

Distance is not always ignorance. Sometimes the audience knows the case too well. On January 18, 1892, Elizabeth Cady Stanton, then 76, spoke to the Judiciary Committee of the House of Representatives in support of a constitutional amendment for woman suffrage. Suffragists had been appearing before such committees for two decades.

> Mr. Chairman and gentlemen of the committee: We have been speaking before Committees of the Judiciary for the last twenty years, and we have gone over all the arguments in favor of a sixteenth amendment which are familiar to all you gentlemen; therefore, it will not be necessary that I should repeat them again.
>
> — Elizabeth Cady Stanton, "The Solitude of Self," January 18, 1892 (opening as transcribed on Wikisource; later passages from *History of Woman Suffrage*, vol. 4, 1902)

Stanton names the audience's fatigue before they can feel it, and promises something new. She then grounds the new argument in ideas the committee already held: "The point I wish plainly to bring before you on this occasion is the individuality of each human soul—our Protestant idea, the right of individual conscience and judgment—our republican idea, individual citizenship." The possessive **"our"** claims the congressmen's own traditions for her side. The *History of Woman Suffrage* later described her giving the same address "in place of the old arguments so many times repeated."

Her strongest passage answers a belief many in her audience held: that women should be sheltered rather than enfranchised.

> The talk of sheltering woman from the fierce storms of life is the sheerest mockery, for they beat on her from every point of the compass, just as they do on man, and with more fatal results, for he has been trained to protect himself, to resist, to conquer.

She does not attack the men's wish to protect women. She accepts the premise that life is stormy and shows that it leads to her conclusion: if storms strike everyone, everyone needs the training and rights to meet them.
`
    },
    {
      id: 'englangw4-stanton-2',
      type: 'text' as const,
      content: `
## Two Kinds of Distance

| | Chief Joseph, 1879 | Stanton, 1892 |
|---|---|---|
| **The distance** | Readers who had never lived his experience and held a stereotype of his people | Listeners who knew the arguments by heart and had stopped hearing them |
| **First move** | Name the stereotype and invite the reader to judge | Name the fatigue and promise a new argument |
| **Bridge to the reader** | Analogy from the reader's world (the horse sale); the reader's own principles (one law for all) | The listeners' own traditions ("our Protestant idea," "our republican idea") |
| **Answer to the reader's resistance** | "I will obey every law" answers the fear of disorder | Storms "beat on her" answers the wish to shelter women |

> 🔑 **AP Connection:** In a rhetorical analysis essay, the context paragraph often tells you only that a writer addressed a particular group. Ask what that group **already believed** and look for where the writer names it, borrows it, or turns it. Commentary such as "Stanton accepts the committee's belief that life is stormy and turns it into a reason to arm women rather than shelter them" shows the complex understanding of the rhetorical situation that Row C rewards.
`
    },
    {
      id: 'englangw4-quiz2',
      type: 'multiple-choice' as const,
      content: `
**AP-Style Practice** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'The horse-sale passage is most effective for Joseph\'s readers because it',
            options: [
              'appeals to a principle of ownership the readers already hold',
              'shows that his band once owned many horses and cattle',
              'reminds readers that the army had seized Nez Percé horses',
              'proves that the treaty of 1863 was never signed at all'
            ],
            correctAnswer: 0,
            explanation: 'The analogy works because readers who believe a neighbor cannot sell your horses must apply the same rule to the Wallowa land. It is not about the band\'s wealth or seized livestock, and it argues that the signers lacked authority, not that no treaty was signed.'
          },
          {
            question: 'Bishop Hare calls the narrative "ex parte" and defends General Howard. These choices suggest that the editors expected',
            options: [
              'Joseph\'s own band to read the article in translation',
              'readers to have already read Howard\'s full memoir',
              'many readers to side with the army in the dispute',
              'readers who would reject anything a bishop wrote'
            ],
            correctAnswer: 2,
            explanation: 'An introducer hedges and defends the army when he expects readers who sympathize with the army, so the frame reveals the audience. Nothing indicates the band as readers or a memoir already in hand, and a bishop\'s endorsement was offered because it would carry weight.'
          },
          {
            question: 'Stanton begins by saying she will not repeat arguments "familiar to all you gentlemen." This opening best demonstrates an awareness that her audience',
            options: [
              'had grown weary of hearing the same suffrage case',
              'had never before been asked to hear the case for suffrage',
              'did not yet know what a constitutional amendment was',
              'had already voted in favor of the sixteenth amendment'
            ],
            correctAnswer: 0,
            explanation: 'Twenty years of hearings had made the arguments routine, so promising something new answers the committee\'s fatigue. The committee had heard the case many times, knew what an amendment was, and had not approved one.'
          },
          {
            question: 'In "The talk of sheltering woman from the fierce storms of life is the sheerest mockery," Stanton handles her audience\'s belief that women should be protected by',
            options: [
              'ridiculing the committee members for their outdated manners',
              'accepting that life is harsh and drawing her own conclusion',
              'citing laws that already protect women from harm and abuse',
              'appealing to the committee to pity women for their weakness'
            ],
            correctAnswer: 1,
            explanation: 'She grants the premise that life is stormy and argues it leads to training and rights, not shelter. She mocks "the talk," not the men, cites no laws, and rejects the picture of women as weak.'
          }
        ]
      }
    }
  ]
};
