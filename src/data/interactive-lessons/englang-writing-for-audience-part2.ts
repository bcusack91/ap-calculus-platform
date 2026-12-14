export const englangWritingForAudiencePart2Data = {
  topicSlug: 'englang-writing-for-audience',
  sections: [
    {
      id: 'englangw2-intro',
      type: 'text' as const,
      content: `
# 👥 Writing for Audience

**Part 2 of 7 — A Theory of Persuasion: Lincoln's Temperance Address, 1842**

---

| Section |
|---------|
| 📖 The Situation: Springfield, February 22, 1842 |
| Who Gets Heard: Motive and Approachability |
| Why Denunciation Fails |
| Answering the Audience's Own Objection |
| From Lincoln to Your Own Writing |

> 🔑 **Key Concept:** Part 1 listed the levers a writer can pull for an audience. This part asks the question that comes first: **why does an audience resist?** Lincoln's 1842 address to a temperance society is unusual because it states a theory of persuasion outright and then practices it. Skill 2.B asks you to demonstrate an understanding of an audience's beliefs, values, or needs. Lincoln shows that the strategy follows from the diagnosis: you cannot choose a move until you know what kind of resistance you face.
`
    },
    {
      id: 'englangw2-situation',
      type: 'text' as const,
      content: `
## 📖 The Situation: Springfield, February 22, 1842

| Component | Details |
|---|---|
| **Speaker** | Abraham Lincoln, 33, a Springfield lawyer in his fourth term in the Illinois House of Representatives; he did not drink |
| **Occasion** | A meeting of the Springfield Washingtonian Temperance Society on the 110th anniversary of George Washington's birth |
| **The movement** | The Washingtonians began in Baltimore in 1840 as a society of drinkers who pledged to quit; reformed drinkers told their own stories to win others |
| **Exigence** | The temperance cause was suddenly gaining members after nearly twenty years of slow progress |
| **Audience** | Society members and supporters, including people who had never drunk and saw no reason to sign a "reformed drunkard's" pledge |
| **Purpose** | To explain why the new approach was succeeding and to persuade the respectable non-drinkers to join it |

Lincoln opens by asking his hearers to "inquire what those causes are." The rest of the address is, in effect, an audience analysis of the whole temperance movement.
`
    },
    {
      id: 'englangw2-situation-check-2',
      type: 'multiple-choice' as const,
      content: `
**Check Your Reading** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `Lincoln's opening request that his hearers "inquire what those causes are" frames the address chiefly as`,
            options: [
              `an analysis of why persuasion was suddenly succeeding, not a plea for sobriety`,
              `a sermon condemning the drinkers who had still not signed the society's pledge`,
              `a tribute to George Washington's own views on drinking and on public virtue`,
              `a defense of Lincoln's record as a member of the Illinois House of Representatives`
            ],
            correctAnswer: 0,
            explanation: `The cause was "suddenly gaining members," and Lincoln asks his audience to look for the reasons, so the address becomes "an audience analysis of the whole temperance movement." Washington's birthday is only the occasion; nothing in the lesson suggests the address is about Washington's views.`
          }
        ]
      }
    },
    {
      id: 'englangw2-situation-2',
      type: 'text' as const,
      content: `
## Who Gets Heard: Motive and Approachability

Lincoln's first diagnosis is about the **speaker**, not the message.

> These champions for the most part have been preachers, lawyers, and hired agents. Between these and the mass of mankind there is a want of approachability, if the term be admissible, partially, at least, fatal to their success. They are supposed to have no sympathy of feeling or interest with those very persons whom it is their object to convince and persuade.
>
> — Abraham Lincoln, Address before the Springfield Washingtonian Temperance Society, February 22, 1842 (text from *The Papers and Writings of Abraham Lincoln*, vol. 1, ed. Arthur Brooks Lapsley, 1905)

He then imagines the audience's suspicion of each speaker: the preacher is said to want "a union of the Church and State," the lawyer to enjoy "hearing himself speak," and the hired agent to want "his salary." The reformed drinker escapes every charge.

> They cannot say that he desires a union of Church and State, for he is not a church member; they cannot say he is vain of hearing himself speak, for his whole demeanor shows he would gladly avoid speaking at all; they cannot say he speaks for pay, for he receives none, and asks for none.

### What Lincoln is teaching

| Speaker | Motive the audience assigns | Why the audience stops listening |
|---|---|---|
| Preacher | Political ambition for the church | The message looks like a means to another end |
| Lawyer | Vanity | The speech looks like a performance |
| Hired agent | Money | The message looks bought |
| Reformed drinker | None available | Nothing stands between the hearer and the story |

The lesson for a writer is that an audience judges **why you are speaking** before it judges what you say. Ethos is not only expertise. For a resistant audience, it includes the absence of a selfish motive and some shared experience with the reader. Notice, too, that Lincoln was himself a lawyer, one of the speakers he says audiences distrust. Watch how he handles that problem later in the address.
`
    },
    {
      id: 'englangw2-quiz1',
      type: 'multiple-choice' as const,
      content: `
**Check Your Understanding** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'According to Lincoln, why were the older temperance champions weak advocates for their cause?',
            options: [
              'Hearers could readily credit them with selfish motives.',
              'They lacked the knowledge of drinking that reformed men had.',
              'Their speeches were too long and learned for plain listeners.',
              'They refused to speak with anyone who sold or drank liquor.'
            ],
            correctAnswer: 0,
            explanation: 'Lincoln imagines hearers saying the preacher wants a union of church and state, the lawyer loves to hear himself speak, and the agent wants a salary, so the failure is imputed motive. He does not fault their knowledge or the length of their speeches, and he never says they refused to speak with drinkers.'
          },
          {
            question: 'In Lincoln\'s account, the reformed drinker\'s plain story persuades chiefly because',
            options: [
              'his hearers admire the polish of a trained public speaker',
              'his hearers are moved by the figures he has memorized',
              'his hearers fear the legal penalties he describes to them',
              'his hearers can find no selfish reason for his speaking'
            ],
            correctAnswer: 3,
            explanation: 'Lincoln stresses that no one can say the reformed man speaks for the church, for vanity, or for pay, so nothing blocks his story. Lincoln praises his "simple" language rather than polish, and mentions no statistics or penalties.'
          },
          {
            question: 'Lincoln adds "if the term be admissible" after coining "approachability." This aside most likely reflects his awareness that',
            options: [
              'his hearers expected a lawyer to use only legal terms',
              'the reformed drinkers in the room could not read well',
              'an invented word might strike careful listeners as odd',
              'the older champions had already used that same word'
            ],
            correctAnswer: 2,
            explanation: 'The aside asks the audience\'s permission for a new coinage, showing that Lincoln is attending to how educated hearers will receive his diction. Nothing suggests legal jargon was expected, that hearers could not read, or that the word was already in use.'
          }
        ]
      }
    },
    {
      id: 'englangw2-denounce',
      type: 'text' as const,
      content: `
## Why Denunciation Fails

Lincoln's second diagnosis is about **tone**. The old reformers had told drinkers and sellers that they were the source of all crime and that their houses were "the workshops of the devil."

> Too much denunciation against dram-sellers and dram-drinkers was indulged in. This I think was both impolitic and unjust. It was impolitic, because it is not much in the nature of man to be driven to anything; still less to be driven about that which is exclusively his own business; and least of all where such driving is to be submitted to at the expense of pecuniary interest or burning appetite.

The sentence climbs in three steps ("not much," "still less," "least of all"). Each step names a stronger reason the audience will dig in: people resist being driven, resist it more about their private lives, and resist it most when money or appetite is at stake. That is a precise map of a **hostile audience's needs**.

Then comes the most quoted passage in the address.

> When the conduct of men is designed to be influenced, persuasion, kind, unassuming persuasion, should ever be adopted. It is an old and a true maxim that "a drop of honey catches more flies than a gallon of gall." So with men. If you would win a man to your cause, first convince him that you are his sincere friend. Therein is a drop of honey that catches his heart, which, say what he will, is the great highroad to his reason; and which, when once gained, you will find but little trouble in convincing his judgment of the justice of your cause, if indeed that cause really be a just one. On the contrary, assume to dictate to his judgment, or to command his action, or to mark him as one to be shunned and despised, and he will retreat within himself, close all the avenues to his head and his heart; and though your cause be naked truth itself, transformed to the heaviest lance, harder than steel, and sharper than steel can be made, and though you throw it with more than herculean force and precision, you shall be no more able to pierce him than to penetrate the hard shell of a tortoise with a rye straw.
`
    },
    {
      id: 'englangw2-denounce-2',
      type: 'text' as const,
      content: `
### Reading the passage closely

| Choice | What it does for the audience |
|---|---|
| **"first convince him that you are his sincere friend"** | Puts the relationship before the argument. The heart is the "highroad" to reason, not a substitute for it. |
| **"if indeed that cause really be a just one"** | A qualifier that limits the method: kindness opens the way for a just cause, not for any cause. |
| **Three forms of dictating** | "dictate to his judgment," "command his action," "mark him as one to be shunned": three ways a writer can sound superior. |
| **The lance and the tortoise** | Even "naked truth itself," thrown with "herculean force," fails against a closed mind. The image concedes the strength of the reformers' case and still shows why it failed. |

### The second reason: denunciation is unjust

Lincoln does not rest on tactics. He argues that the drinkers did not deserve the attack, because for a lifetime the whole community had treated liquor as respectable: "Universal public opinion not only tolerated but recognized and adopted its use." He then asks, "is it just to assail, condemn, or despise them for doing so?" A writer who understands **why** the audience believes what it does can treat that audience fairly, and fair treatment is itself persuasive.

Notice Lincoln's own tone while he makes this criticism. He is faulting the methods of the temperance movement's earlier leaders in front of temperance supporters, and he hedges every judgment: "This I think," "It seems to me it was not," "as it seems to me." He practices on his own audience the "unassuming persuasion" he recommends.
`
    },
    {
      id: 'englangw2-input',
      type: 'input-boxes' as const,
      content: `
**Applied Recall** ✍️

1) Lincoln's coined word for the quality the old champions lacked, the sense that the speaker shares the hearers' feelings and interests: _______.

2) Lincoln calls denunciation both unjust and _______ (his word for "unwise as a strategy").

3) A comparison that explains an unfamiliar point through a familiar case, such as the bonnet worn to church, is an _______.
      `,
      exercise: {
        boxes: 3,
        correctAnswers: ['approachability', 'impolitic', 'analogy'],
        hint1: 'He apologizes for it: "if the term be admissible."',
        hint2: 'The opposite of "politic," meaning shrewd or prudent.',
        hint3: 'A reasoning move based on likeness between two cases.',
        explanation: 'Lincoln names the missing "approachability," calls denunciation "impolitic and unjust," and later uses the bonnet analogy to show that social pressure works.'
      }
    },
    {
      id: 'englangw2-objection',
      type: 'text' as const,
      content: `
## Answering the Audience's Own Objection

Late in the address Lincoln turns to the people in the room who did not drink and did not want to sign a pledge alongside those who had. He states their objection in their own voice.

> "But," say some, "we are no drunkards, and we shall not acknowledge ourselves such by joining a reformed drunkard's society, whatever our influence might be." Surely no Christian will adhere to this objection.

He then answers it in two steps.

**Step 1: appeal to a value the objectors already profess.** If they believe that "Omnipotence condescended to take on himself the form of sinful man," they cannot refuse the "infinitely lesser condescension" of signing. Lincoln does not argue from his own values. He argues from theirs.

**Step 2: shrink the distance between the respectable and the fallen.**

> Nor is the condescension very great. In my judgment such of us as have never fallen victims have been spared more by the absence of appetite than from any mental or moral superiority over those who have.

This is where Lincoln solves his own ethos problem. He is a lawyer, one of the speakers he said audiences distrust, and a non-drinker addressing reformed drinkers. By saying "such of us," he places himself among the people who were merely lucky, not better. He claims no superiority, so there is no vanity for the audience to suspect.
`
    },
    {
      id: 'englangw2-objection-check-2',
      type: 'multiple-choice' as const,
      content: `
**Check Your Reading** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `Lincoln's comparison between Omnipotence taking on "the form of sinful man" and the "infinitely lesser condescension" of signing persuades the objectors chiefly because it`,
            options: [
              `presents Lincoln as a religious teacher whose faith exceeds that of his hearers`,
              `holds them to a belief they already profess, so refusing would contradict it`,
              `admits that signing the pledge is a humiliation that no one should accept`,
              `moves the debate away from the pledge and onto a dispute over doctrine`
            ],
            correctAnswer: 1,
            explanation: `Lincoln argues from the objectors' values, not his own: if they believe in a far greater condescension, they cannot consistently refuse a small one. Claiming superior faith would undercut his ethos, which the lesson shows he protects by claiming no superiority at all.`
          }
        ]
      }
    },
    {
      id: 'englangw2-objection-2',
      type: 'text' as const,
      content: `
### The bonnet analogy

Some in the audience doubted that one person's signature could influence anyone else. Lincoln answers with a case from their own lives.

> Let me ask the man who could maintain this position most stiffly, what compensation he will accept to go to church some Sunday and sit during the sermon with his wife's bonnet upon his head? Not a trifle, I'll venture.

The doubter is forced to admit that he already obeys "fashion," which Lincoln defines as "the influence that other people's actions have on our actions." The conclusion follows with a smile rather than a lecture:

> Let us make it as unfashionable to withhold our names from the temperance cause as for husbands to wear their wives' bonnets to church, and instances will be just as rare in the one case as the other.

The analogy works because it comes from the audience's world (church, marriage, being seen by neighbors) and lets them reach the conclusion themselves.
`
    },
    {
      id: 'englangw2-transfer',
      type: 'text' as const,
      content: `
## From Lincoln to Your Own Writing

Lincoln's address gives you a diagnostic routine. Before choosing a move, name the **kind** of resistance your reader brings.

| The reader's resistance | The move that answers it | Lincoln's version | A student essay version |
|---|---|---|---|
| Suspects your motive | Show what you do not gain, or what you share with the reader | The reformed drinker "receives none, and asks for none" | "As a student who would lose free periods under this plan, I still support it." |
| Feels judged or attacked | Treat the reader as reasonable; criticize the practice, not the person | "spared more by the absence of appetite" | "Parents who worry about phones are responding to real stories, not paranoia." |
| Thinks the issue belongs to others | Show the reader's own stake or role | Non-drinkers' signatures support those who are trying to quit | "Even students who never ride the late bus benefit when teammates can stay for practice." |
| Doubts that the proposal could work | Use an analogy from the reader's experience | The bonnet in church | "We already change our behavior when the hallway is crowded; a dress code works the same way." |

### A caution Lincoln himself builds in

"Sincere friend" means sincere. Lincoln limits his method to a cause that "really be a just one," and the address argues that the drinkers deserved fair treatment, not only that fair treatment works. On the AP exam, a response that shows **why** a tone fits an audience, and that the writer means it, reads as more sophisticated than one that treats kindness as a trick.

> 🔑 **AP Connection:** In a rhetorical analysis essay, Lincoln's address rewards commentary that links each choice to the audience's resistance: "By saying 'such of us,' Lincoln places himself among the lucky rather than the virtuous, so the respectable non-drinkers in his audience can sign the pledge without feeling that they are confessing anything." In your own argument essay, the same thinking appears as a concession or an example chosen for the reader you most need to win.
`
    },
    {
      id: 'englangw2-quiz2',
      type: 'multiple-choice' as const,
      content: `
**AP-Style Practice** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'Lincoln calls denunciation "impolitic" chiefly because, in his view, it',
            options: [
              'provokes resistance in the very people it is meant to win over',
              'offends the clergy who led the earliest temperance societies',
              'exaggerates the harm that drinking does to ordinary families',
              'appeals to the law instead of to each drinker\'s conscience'
            ],
            correctAnswer: 0,
            explanation: 'He says it is "not much in the nature of man to be driven to anything," so attacked drinkers meet "denunciation with denunciation." He does not worry about offending clergy, does not say the harms are exaggerated, and does not contrast law with conscience.'
          },
          {
            question: 'The clause "if indeed that cause really be a just one" functions mainly to',
            options: [
              'admit that the temperance cause may not be a just one',
              'warn hearers that kind persuasion usually fails',
              'limit the method to causes that deserve it',
              'imply that the drinker\'s own judgment is sound'
            ],
            correctAnswer: 2,
            explanation: 'The qualifier limits the claim: friendship opens a path to the reason, but only a just cause should travel it. Lincoln clearly believes his cause is just, he says persuasion works rather than fails, and the clause says nothing about the drinker\'s judgment.'
          },
          {
            question: 'Lincoln was a lawyer and did not drink. How does the address keep those facts from weakening his ethos with this audience?',
            options: [
              'He describes his own legal work for the temperance cause.',
              'He says that he once drank heavily but has since reformed.',
              'He leaves the topic of his own conduct entirely unaddressed.',
              'He credits his sobriety to lack of appetite, not to virtue.'
            ],
            correctAnswer: 3,
            explanation: 'By saying that "such of us" were spared "more by the absence of appetite" than by superiority, Lincoln gives the audience no vanity to suspect. The address mentions no legal work and no past drinking, and the "such of us" sentence shows he does address his own position.'
          },
          {
            question: 'The bonnet example persuades the doubters mainly by',
            options: [
              'mocking the men who will not sign the temperance pledge',
              'citing churches where members sign pledges in public',
              'showing them that they already bow to social pressure',
              'admitting that fashion matters less than true belief'
            ],
            correctAnswer: 2,
            explanation: 'The man who would demand a large sum to wear his wife\'s bonnet to church has admitted that "fashion" governs him, which is the influence Lincoln wants to harness. The tone is playful rather than mocking, no churches are cited, and Lincoln argues that fashion is powerful, not weak.'
          },
          {
            question: 'A student is writing to classmates who think a school recycling drive is "preachy." Which opening best applies Lincoln\'s advice?',
            options: [
              'I tossed bottles in the trash for years too, until one number changed my mind.',
              'Anyone who still throws bottles away clearly does not care about the planet at all.',
              'The facts on landfill waste are clear, and the school expects every one of us to help.',
              'Recycling is a moral duty, and those who ignore it are setting a terrible example.'
            ],
            correctAnswer: 0,
            explanation: 'Admitting the same habit removes any air of superiority and treats the reader as a peer, which is Lincoln\'s "sincere friend" move. The other openings denounce the reader, command action, or mark non-recyclers as a bad example, the three forms of dictating Lincoln warns against.'
          }
        ]
      }
    }
  ]
};
