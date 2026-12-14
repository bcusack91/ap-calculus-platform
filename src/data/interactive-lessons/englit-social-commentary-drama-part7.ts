export const englitSocialCommentaryDramaPart7Data = {
  topicSlug: 'englit-social-commentary-drama',
  sections: [
    {
      id: 'englitso7-intro',
      type: 'text' as const,
      content: `
# 🏙️ Social Commentary in Drama

**Part 7 of 7 — Social Commentary Synthesis: *An Enemy of the People***

---

| Section |
|---------|
| 🧰 The Toolkit in One Table |
| The Play and the Two Brothers |
| The Public Meeting, Act 4 |
| Five Lenses on the Meeting |
| The Last Line: Standing Alone |
| A Thesis That Uses the Whole Toolkit |

> 🔑 **Key Concept:** This part applies everything in Parts 2-6 to one play, Henrik Ibsen's *An Enemy of the People* (1882), tr. R. Farquharson Sharp. It is a problem play about public health and public opinion, a study of power between brothers and between a man and his town, a satire of a public meeting, and a play whose hero may or may not speak for its author.
`
    },
    {
      id: 'englitso7-toolkit',
      type: 'text' as const,
      content: `
## 🧰 The Toolkit in One Table

| Part | Tool | Key question | Example from the course |
|---|---|---|---|
| 2 | Problem play and social realism | What current social question does the play stage, and how do room, money and names carry it? | Torvald's "little" pet names and his purse |
| 3 | Power and public vs private | Who controls money, law and speech, and where does public pressure enter private life? | "only in the eyes of the world" |
| 4 | Satire | What is the target, what norm is implied, and what method exposes it? | "Don't graft higher than your rank" |
| 5 | Indirect commentary | What does the play show without saying, and does it undercut its own spokespeople? | Fiers locked in the empty house |
| 6 | Context on the exam | Does the context sharpen a claim drawn from the text? | The German ending of *A Doll's House* |
`
    },
    {
      id: 'englitso7-toolkit-check-2',
      type: 'multiple-choice' as const,
      content: `
**Check Your Reading** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `In a play, a factory owner's daughter must ask her father's permission before she may speak at a town meeting, and the scene turns on who is allowed to speak. Which toolkit lens fits this observation most directly?`,
            options: [
              `satire, since it asks what target and implied norm the scene exposes`,
              `indirect commentary, since it asks what a play shows without saying`,
              `power and public versus private, since it asks who controls speech`,
              `context on the exam, since it asks whether history sharpens a claim`
            ],
            correctAnswer: 2,
            explanation: `The Part 3 lens asks who controls "money, law and speech" and where public pressure enters private life, and here a father's private authority decides whether his daughter may speak in public. Nothing marks the scene as mocking a target, so the satire lens is not the most direct fit.`
          }
        ]
      }
    },
    {
      id: 'englitso7-play',
      type: 'text' as const,
      content: `
## The Play and the Two Brothers

Dr. Thomas Stockmann is Medical Officer of the Baths, the spa that has made his small Norwegian town prosperous. He discovers that the water is contaminated by filth from the tanneries upstream, so the conduit-pipes will have to be relaid at great cost, and the Baths would have to close for a long time. He expects gratitude. His elder brother Peter, the Mayor and Chairman of the Baths' Committee, sees ruin for the town's finances. In Act 2 the brothers clash:

> **Dr. Stockmann.** Well, but is it not the duty of a citizen to let the public share in any new ideas he may have?
> 
> **Peter Stockmann.** Oh, the public doesn't require any new ideas. The public is best served by the good, old established ideas it already has.
> 
> ...
> 
> **Peter Stockmann.** As an officer under the Committee, you have no right to any individual opinion.
> 
> **Dr. Stockmann** *(amazed)*. No right?
> 
> **Peter Stockmann.** In your official capacity, no. As a private person, it is quite another matter. But as a subordinate member of the staff of the Baths, you have no right to express any opinion which runs contrary to that of your superiors.
> — Henrik Ibsen, *An Enemy of the People*, Act 2 (1882), tr. R. Farquharson Sharp

Peter draws the public/private line exactly where it protects power: a man may think what he likes in private, but in his public role his opinion belongs to his superiors. The two speakers are brothers, so a family quarrel and a political conflict are the same scene. (Compare Torvald, who also cared most about how a private matter would look in public.)
`
    },
    {
      id: 'englitso7-play-check-2',
      type: 'multiple-choice' as const,
      content: `
**Check Your Reading** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `Peter's distinction between his brother's "official capacity" and his life "As a private person" chiefly serves to`,
            options: [
              `show that Peter respects his brother's right to speak in any role`,
              `concede that the report on the water is accurate but premature`,
              `separate the family quarrel completely from the town's politics`,
              `silence Thomas publicly while seeming to leave his mind free`
            ],
            correctAnswer: 3,
            explanation: `The lesson says Peter draws the public/private line "exactly where it protects power": Thomas may think what he likes privately, but his public opinion belongs to his superiors. Far from separating family and politics, the scene makes the brothers' quarrel and the political conflict the same.`
          }
        ]
      }
    },
    {
      id: 'englitso7-meeting',
      type: 'text' as const,
      content: `
## The Public Meeting, Act 4

The newspaper and the householders have abandoned the Doctor, and no hall will rent to him, so he holds a meeting in a friend's house. The stage direction describes a platform with "a small table with two candles, a water-bottle and glass, and a bell": the furniture of orderly public procedure. Before he can speak, the crowd elects a chairman, Aslaksen, a printer and President of the Householders' Association:

> **Aslaksen.** And now, as I am in this position, I should like to say a few brief words. I am a quiet and peaceable man, who believes in discreet moderation, and—and—in moderate discretion. All my friends can bear witness to that.
`
    },
    {
      id: 'englitso7-meeting-2',
      type: 'text' as const,
      content: `
The Mayor then moves that the Doctor not be allowed to read or comment on his lecture. Before the motion can be put to a vote, the Doctor announces that he will not speak about the Baths at all, and instead attacks the town itself:

> **Dr. Stockmann.** You may depend upon it—I shall name them! That is precisely the great discovery I made yesterday. *(Raises his voice.)* The most dangerous enemy of truth and freedom amongst us is the compact majority—yes, the damned compact Liberal majority—that is it! Now you know!
> 
> ...
> 
> **Hovstad.** The majority always has right on its side.
> 
> **Billing.** And truth too, by God!
> 
> **Dr. Stockmann.** The majority never has right on its side. Never, I say! ... The majority has might on its side—unfortunately; but right it has not.

He grows wilder as the crowd turns on him:

> **Dr. Stockmann** *(with growing fervor)*. What does the destruction of a community matter, if it lives on lies? It ought to be razed to the ground. I tell you— All who live by lies ought to be exterminated like vermin!
> 
> **Voices from the crowd.** That is talking like an out-and-out enemy of the people!

While the ballots are collected, the citizens explain him to one another:

> **2nd Citizen** *(to BILLING)*. Billing, you go to their house—have you ever noticed if the fellow drinks?
> 
> ...
> 
> **Billing.** Well certainly he suggested a rise in his salary on one occasion lately, and did not get it.
> 
> **The Citizens** *(together)*. Ah!—then it is easy to understand how it is!

Then the chairman announces the result:

> **Aslaksen.** By the votes of everyone here except a tipsy man, this meeting of citizens declares Dr. Thomas Stockmann to be an enemy of the people. *(Shouts and applause.)* Three cheers for our ancient and honourable citizen community! *(Renewed applause.)* Three cheers for our able and energetic Mayor, who has so loyally suppressed the promptings of family feeling! *(Cheers.)* The meeting is dissolved.
> — Act 4
`
    },
    {
      id: 'englitso7-quiz1',
      type: 'multiple-choice' as const,
      content: `
**Check Your Understanding** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `Aslaksen's description of himself as a man "who believes in discreet moderation, and—and—in moderate discretion" primarily serves to`,
            options: [
              `establish him as the play's most reliable judge of the dispute`,
              `mock a caution so empty that its words can simply be reversed`,
              `show that he has privately decided to support the Doctor`,
              `introduce a serious argument about the cost of the Baths`
            ],
            correctAnswer: 1,
            explanation: `The phrase flips into its own mirror image with a stammer in between, which exposes "moderation" as a slogan with no content. Aslaksen is no reliable judge, he moves against the Doctor, and the line carries no argument about money.`
          },
          {
            question: `The citizens' conclusion that the Doctor's speech is explained by a refused rise in salary suggests that`,
            options: [
              `the crowd has carefully weighed the Doctor's scientific evidence`,
              `the crowd suspects the tanneries have bribed the Doctor`,
              `the crowd reduces a public argument to private motives`,
              `the Doctor's salary is the real subject of the meeting`
            ],
            correctAnswer: 2,
            explanation: `Gossip about drink and a grudge lets the crowd dismiss the argument without answering it, which is the satire's point. The crowd has not weighed evidence, no bribe is mentioned, and the salary rumor is a distraction rather than the subject.`
          },
          {
            question: `Aslaksen's toast to the Mayor, "who has so loyally suppressed the promptings of family feeling," is ironic chiefly because`,
            options: [
              `the Mayor is not related to the Doctor by blood`,
              `it praises disloyalty to a brother as a civic virtue`,
              `the Mayor left the hall before the meeting began`,
              `Aslaksen privately admires the Doctor's courage and honesty`
            ],
            correctAnswer: 1,
            explanation: `Turning against one's own brother is celebrated as loyalty, an inversion that shows public reputation swallowing private bonds. The Mayor is the Doctor's brother, he attended the meeting, and Aslaksen shows no hidden admiration.`
          }
        ]
      }
    },
    {
      id: 'englitso7-lenses',
      type: 'text' as const,
      content: `
## Five Lenses on the Meeting

### 1. Problem play (Part 2)

The question is current and concrete: who pays to make a town's water safe, and who decides what the public is told? The newspaper, the householders and the Mayor each stand for a social force (press, property, office), so the meeting is a map of the town's power, not just a crowd scene.

### 2. Power and public vs private (Part 3)

The Mayor allows his brother private opinions but no public ones. The meeting completes the logic: it moves to vote on whether a man may speak, then condemns him by ballot. The toast to the Mayor's suppressed "family feeling" shows public reputation swallowing private bonds, the same pressure that drove Torvald.

### 3. Satire (Part 4)

The chairman's "moderate discretion," the bell he keeps ringing, the gossip about drink and salary, and a vote won by "everyone here except a tipsy man" make democratic procedure look absurd. The method is **irony** and **exaggeration**; the norm implied is honest public reasoning. The tone moves from Horatian comedy toward something darker as the crowd shouts "enemy of the people."

### 4. Indirect commentary and the raisonneur (Part 5)

Is Dr. Stockmann Ibsen's spokesman? He is right about the water, and his attack on the "compact majority" is thrilling. But the play lets him go too far: he calls ordinary citizens "stupid," says those who live by lies should be "exterminated like vermin," and wishes the country might "perish." Ibsen gives his hero the truth about the Baths and then shows that being right can make a man arrogant. As with Trofimov, the play qualifies the voice that sounds most like a thesis.

### 5. Context on the exam (Part 6)

Ibsen wrote the play soon after *Ghosts* (1881), a play many critics and audiences attacked as indecent. Readers often connect the Doctor's fury at the "compact majority" to that reception. Used well, this context sharpens a reading of the play's anger; used badly, it turns Stockmann into Ibsen and stops the analysis. The text itself, which undercuts its hero, is the better evidence.
`
    },
    {
      id: 'englitso7-dropdown',
      type: 'dropdown-select' as const,
      content: `
**Match the Detail to the Lens** 🔍
      `,
      exercise: {
        dropdowns: [
          {
            label: `The Mayor tells his brother that "As a private person" he may hold any opinion, but not in his official role: ___`,
            options: ['power and public vs private', 'satire of procedure', 'undercutting the hero', 'context outside the text']
          },
          {
            label: `The meeting condemns the Doctor "By the votes of everyone here except a tipsy man": ___`,
            options: ['power and public vs private', 'satire of procedure', 'undercutting the hero', 'context outside the text']
          },
          {
            label: `The Doctor declares that those who live by lies "ought to be exterminated like vermin": ___`,
            options: ['power and public vs private', 'satire of procedure', 'undercutting the hero', 'context outside the text']
          }
        ],
        correctAnswers: ['power and public vs private', 'satire of procedure', 'undercutting the hero'],
        hint1: 'The line divides what a man may think at home from what he may say in office.',
        hint2: 'A solemn vote whose only dissenter is a drunk.',
        hint3: 'The hero, right about the water, says something no reader can endorse.',
        explanation: 'The Mayor draws the public/private line to protect power; the ballot makes democratic procedure absurd; and the Doctor\'s "vermin" outburst is how the play stops him from becoming its simple mouthpiece.'
      }
    },
    {
      id: 'englitso7-ending',
      type: 'text' as const,
      content: `
## The Last Line: Standing Alone

In Act 5 the Doctor's windows have been broken, he and his daughter Petra have lost their posts, and he decides to stay in the town and turn a dozen street boys into "liberal-minded and high-minded men." The play ends:

> **Dr. Stockmann.** Yes. *(Gathers them round him, and says confidentially:)* It is this, let me tell you—that the strongest man in the world is he who stands most alone.
> 
> **Mrs. Stockmann** *(smiling and shaking her head)*. Oh, Thomas, Thomas!
> 
> **Petra** *(encouragingly, as she grasps her father's hands)*. Father!
> — Act 5

| Reading the last line | Evidence |
|---|---|
| **Heroic:** the play endorses the lonely truth-teller | He was right about the water; the majority voted its purse and its fear |
| **Ironic:** the play smiles at his self-image | He announces his "great discovery" to a family huddle; his wife smiles and shakes her head |
| **Both at once (the strongest reading):** integrity is real, and so is vanity | His daughter grasps his hands while his wife shakes her head; the family itself splits the verdict |

Like the door in *A Doll's House*, the ending is a picture, not a summary. A strong essay names the tension between the heroic and ironic readings instead of choosing the simpler one.
`
    },
    {
      id: 'englitso7-ending-2',
      type: 'text' as const,
      content: `
## A Thesis That Uses the Whole Toolkit

**Thesis:** In *An Enemy of the People*, Ibsen stages a town meeting as a satire of public opinion, in which procedure, gossip and a vote crush a true claim about poisoned water; yet by letting his hero slide from courage into contempt for "the stupid" and talk of extermination, Ibsen suggests that the lonely truth-teller can share the intolerance of the majority he condemns.

| Part of the thesis | Tool |
|---|---|
| *satire of public opinion... procedure, gossip and a vote* | Satire: target, method (Part 4) |
| *a true claim about poisoned water* | Problem play: a live social question (Part 2) |
| *the majority* vs *the lonely truth-teller* | Power and public vs private (Part 3) |
| *yet... slide from courage into contempt* | Undercutting the apparent spokesman (Part 5) |
| The whole sentence as a defensible, complex claim | Rows A and C (Part 6) |

> 🔑 **AP Connection:** Whether you meet a social play in a Section I passage or choose one for Q3, the same moves score: name the social force each character carries, follow who controls speech and space, identify the satiric target and norm, test any apparent spokesperson against the rest of the play, and use context only to sharpen a claim the text already supports.
`
    },
    {
      id: 'englitso7-review',
      type: 'multiple-choice' as const,
      content: `
**Mixed Review** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `Mrs. Stockmann's response to the final line, "smiling and shaking her head," primarily serves to`,
            options: [
              `show that she has turned against her husband's cause`,
              `qualify his heroic claim with affectionate skepticism`,
              `reveal that the family will soon leave for the New World`,
              `confirm that the town has finally accepted the Doctor's view`
            ],
            correctAnswer: 1,
            explanation: `Her smile is fond, and her headshake doubts his grand "discovery," so the ending holds admiration and irony together. She has not abandoned him, the family has decided to stay, and the town has rejected him.`
          },
          {
            question: `Which pairing best describes a technique shared by the endings of *A Doll's House* and *The Cherry Orchard*?`,
            options: [
              `Each closes with a chorus that explains the play's moral`,
              `Each ends on a sound that leaves the verdict to the audience`,
              `Both plays end with a marriage that restores the social order`,
              `Each concludes with the villain punished by the law`
            ],
            correctAnswer: 1,
            explanation: `A shutting door and the axe with the breaking string close the two plays without comment, handing the judgment to the audience. Neither has a chorus, neither ends in marriage, and neither has a villain punished.`
          },
          {
            question: `A student claims that Dr. Stockmann's speech about the "compact majority" states Ibsen's own view, so the essay needs no further evidence. The best response is that`,
            options: [
              `the claim is sound because the Doctor is the play's main character`,
              `the play undercuts the Doctor, so his speech is one voice that must be tested`,
              `Ibsen's views are irrelevant because a play can never comment on society`,
              `the speech should be ignored because the crowd votes against the Doctor`
            ],
            correctAnswer: 1,
            explanation: `The Doctor's slide into talk of extermination shows the play qualifying him, so his speech must be weighed against the rest of the play. Being the protagonist does not make a character the author's mouthpiece, plays clearly can comment on society, and the vote is evidence to analyze, not a reason to ignore the speech.`
          }
        ]
      }
    }
  ]
}
