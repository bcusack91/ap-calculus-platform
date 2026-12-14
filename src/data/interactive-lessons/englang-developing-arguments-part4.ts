export const englangDevelopingArgumentsPart4Data = {
  topicSlug: 'englang-developing-arguments',
  sections: [
    {
      id: 'englangd4-intro',
      type: 'text' as const,
      content: `
# 🧠 Developing Arguments

**Part 4 of 7 — Developing Through Complication: William James, "The Moral Equivalent of War," 1910**

---

| Section |
|---------|
| 📖 The Situation: A Pacifist Writing for Soldiers |
| Moves 1 and 2: Diagnose Your Own Side, Grant the Other Side's Values |
| Moves 3 to 5: Distinction, Counterexample, and a Concession That Changes the Claim |
| Using Complication in Your Own Essay |

> 🔑 **Key Concept:** Part 1 introduced concession and rebuttal as a pair. This part shows that complication can do much more than protect a thesis. A writer who takes an objection seriously often ends up with a **better claim** than the one they started with. William James's essay is a model: he begins on one side of a debate, grants most of what the other side values, and arrives at a proposal neither side had made. Skill 4.C asks you to qualify your own claims; this part shows how a qualification can become the argument.

## 📖 The Situation: A Pacifist Writing for Soldiers

| Component | Details |
|---|---|
| **Writer** | William James (1842–1910), American philosopher and psychologist, a professor at Harvard |
| **Text** | "The Moral Equivalent of War," first published in February 1910 as a pamphlet by the American Association for International Conciliation and reprinted after James's death in *The Popular Science Monthly*, October 1910 |
| **Debate** | Whether war could ever be abolished, or whether it was a permanent and even necessary part of human life |
| **James's side** | He calls himself a "pacifist" and expects a future "when acts of war shall be formally outlawed as between civilized peoples" |
| **The problem** | Pacifist arguments of the day were failing to persuade anyone who admired military life |

James wrote in the language of 1910, and parts of the essay, including his repeated talk of "manliness," show its period. What remains useful is the way he builds the argument.
`
    },
    {
      id: 'englangd4-intro-check-2',
      type: 'multiple-choice' as const,
      content: `
**Check Your Reading** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `A student arguing for a school phone ban expects resistance from classmates who value staying connected with family. Following James's model, the student should`,
            options: [
              `repeat the ban's benefits more forcefully until the opposing students give way`,
              `grant the value students place on connection and revise the plan to protect it`,
              `drop the argument, since an audience that disagrees cannot really be persuaded`,
              `concede a small point briefly, then restate the original ban with no changes`
            ],
            correctAnswer: 1,
            explanation: `The lesson says James grants most of what the other side values and arrives at a better claim, so the qualification becomes the argument. A brief concession followed by the unchanged thesis is the protective use of concession that this part moves beyond.`
          }
        ]
      }
    },
    {
      id: 'englangd4-moves12',
      type: 'text' as const,
      content: `
## Moves 1 and 2: Diagnose Your Own Side, Grant the Other Side's Values

### Move 1: Explain Why Your Own Side Is Losing

> The weakness of so much merely negative criticism is evident—pacifism makes no converts from the military party. The military party denies neither the bestiality nor the horror, nor the expense; it only says that these things tell but half the story.

James criticizes **his own allies**. Pacifists kept repeating that war is horrible and costly, and their opponents already agreed. An argument that only restates what the other side concedes cannot move them. Diagnosing this is itself development: it tells the reader what kind of argument would be needed instead.

### Move 2: Grant the Opponent's Values, Then Move the Point

> In my remarks, pacifist though I am, I will refuse to speak of the bestial side of the war-régime (already done justice to by many writers) and consider only the higher aspects of militaristic sentiment.

> Militarism is the great preserver of our ideals of hardihood, and human life with no use for hardihood would be contemptible.

A pacifist says, in his own voice, that militarism preserves something valuable. This is a real concession, not a token one: James grants the **value** his opponents care about most. Then he states the method he is following:

> Pacifists ought to enter more deeply into the esthetical and ethical point of view of their opponents. Do that first in any controversy, says J. J. Chapman, then move the point, and your opponent will follow.

"Move the point" is the key phrase. James does not try to defeat the value of hardihood. He moves the argument to a different question: **can that value be had without war?**

| Weak concession | James's concession |
|---|---|
| Grants a minor point the writer does not care about | Grants the opponent's **central** value |
| Is followed at once by "however, they are wrong" | Is followed by a new question both sides can accept |
| Leaves the thesis unchanged | Changes what the argument is about |
`
    },
    {
      id: 'englangd4-quiz1',
      type: 'multiple-choice' as const,
      content: `
**Check Your Understanding** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'Why does James criticize pacifist arguments about war\'s "horror" and "expense," even though he is a pacifist himself?',
            options: [
              'He has come to doubt that war is truly horrible or truly expensive.',
              'His opponents already grant those points, so they persuade no one.',
              'He wants to show his readers that he has no fixed view about war.',
              'He thinks pacifists should stop writing about war altogether.'
            ],
            correctAnswer: 1,
            explanation: 'The military party "denies neither the bestiality nor the horror, nor the expense," so arguments built only on those points cannot change its mind. James never doubts war\'s horror, keeps a firm position, and goes on to write about war himself.'
          },
          {
            question: 'In the sentence "Do that first in any controversy... then move the point, and your opponent will follow," what does James mean by "move the point"?',
            options: [
              'Shift the debate to a question the opponent can also accept',
              'Change the subject whenever an opponent makes a strong argument',
              'Repeat the opponent\'s values back until they sound unreasonable',
              'Bring in new evidence that the opponent has not yet considered'
            ],
            correctAnswer: 0,
            explanation: 'After entering into the opponents\' values, James moves the question from whether hardihood matters to whether it can be had without war. That is not an evasion, a mockery of the opponent\'s values, or simply new evidence on the old question.'
          }
        ]
      }
    },
    {
      id: 'englangd4-moves345',
      type: 'text' as const,
      content: `
## Moves 3 to 5: Distinction, Counterexample, and a Concession That Changes the Claim

### Move 3: Draw a Distinction

> The war-party is assuredly right in affirming and reaffirming that the martial virtues, although originally gained by the race through war, are absolute and permanent human goods. Patriotic pride and ambition in their military form are, after all, only specifications of a more general competitive passion. They are its first form, but that is no reason for supposing them to be its last form.

The militarists had treated two things as one: **the virtues** (courage, discipline, self-sacrifice) and **the institution** that produced them (war). James separates them. The word "originally" does the work: virtues first gained through war need not always come from war. Once the distinction is drawn, a reader can keep the virtues and question the institution.

### Move 4: Offer a Counterexample

> The martial type of character can be bred without war. Strenuous honor and disinterestedness abound elsewhere. Priests and medical men are in a fashion educated to it

The militarist claim was universal: only war produces these virtues. One counterexample is enough to break a universal claim, and James supplies two professions. The phrase "in a fashion" is a careful qualifier: he does not say priests and doctors are soldiers, only that their training develops something similar.
`
    },
    {
      id: 'englangd4-moves345-check-2',
      type: 'multiple-choice' as const,
      content: `
**Check Your Reading** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `The sentence "They are its first form, but that is no reason for supposing them to be its last form" primarily serves to`,
            options: [
              `concede that war will always remain the main source of patriotic pride`,
              `dismiss the competitive passion as a harmful trait that must be removed`,
              `suggest that a passion first expressed in war could take peaceful forms`,
              `deny that the martial virtues were ever truly gained through war at all`
            ],
            correctAnswer: 2,
            explanation: `By calling military pride the "first form" of a general competitive passion, James leaves room for later, nonmilitary forms, which sets up his alternative. He does not deny the war origin; he grants that the virtues were "originally gained" through war.`
          }
        ]
      }
    },
    {
      id: 'englangd4-moves345-2',
      type: 'text' as const,
      content: `
### Move 5: A Concession That Changes the Claim

> All these beliefs of mine put me squarely into the anti-militarist party. But I do not believe that peace either ought to be or will be permanent on this globe, unless the states pacifically organized preserve some of the old elements of army-discipline.

This is the most important move in the essay. James's starting claim was "war should end." After everything he has conceded, his claim is now "peace can last only if it keeps war's discipline." The concession has not weakened his position; it has **produced** a new one, and that new claim leads straight to his proposal:

> If now—and this is my idea—there were, instead of military conscription a conscription of the whole youthful population to form for a certain number of years a part of the army enlisted against nature, the injustice would tend to be evened out, and numerous other goods to the commonwealth would follow.

The "moral equivalent of war" is a national service in mines, fishing fleets, road-building, and other hard labor, which James claims would give "toughness without callousness." Whatever one thinks of the proposal, notice how it was reached: it could not have been invented by a writer who refused to grant the other side anything.
`
    },
    {
      id: 'englangd4-moves345-3',
      type: 'text' as const,
      content: `
### A Second Model: Douglass Redefines "Fair Play"

Douglass's "Self-Made Men" (Part 2) uses a related move, **redefinition**. In the 1893 text he first states a blunt rule for how Black Americans should be treated, which sounds like a call for the government to do nothing, and then reopens the key term:

> I have said "Give the negro fair play and let him alone." I meant all that I said and a good deal more than some understand by fair play. It is not fair play to start the negro out in life, from nothing and with nothing, while others start with the advantage of a thousand years behind them.

The listener who agreed with "let him alone" now discovers that "fair play," properly understood, demands schools, workshops, and open doors. The complication comes from inside the writer's own term.
`
    },
    {
      id: 'englangd4-dropdown',
      type: 'dropdown-select' as const,
      content: `
**Name the Move** 🔍

Each sentence comes from a student essay on whether competition brings out the best in people (sentences written for this lesson). Choose the complication move it makes.
      `,
      exercise: {
        dropdowns: [
          {
            label: '"Supporters of competition are right that it pushes people to work harder; the question is whether that effort can be had without a loser."',
            options: ['Grant a value, move the point', 'Counterexample', 'Distinction', 'Redefinition']
          },
          {
            label: '"The drive to excel and the desire to beat a rival often arrive together, but they are not the same motive."',
            options: ['Grant a value, move the point', 'Counterexample', 'Distinction', 'Redefinition']
          },
          {
            label: '"Musicians in a string quartet push each other to excel every night, though none of them is trying to defeat the others."',
            options: ['Grant a value, move the point', 'Counterexample', 'Distinction', 'Redefinition']
          },
          {
            label: '"If \'winning\' means only finishing ahead of someone, a class can never win together; but a class that all passes has won something real."',
            options: ['Grant a value, move the point', 'Counterexample', 'Distinction', 'Redefinition']
          }
        ],
        correctAnswers: ['Grant a value, move the point', 'Distinction', 'Counterexample', 'Redefinition'],
        hint1: 'The writer agrees with the other side about something, then asks a new question.',
        hint2: 'Two things that usually travel together are pulled apart.',
        hint3: 'One sentence offers a single case that breaks a universal claim; another reopens what a key word means.',
        explanation: 'The first sentence grants competition\'s value and shifts the question, as James does; the second separates two motives; the quartet is a case that breaks a universal claim; and the last sentence reopens the meaning of "winning," as Douglass reopens "fair play."'
      }
    },
    {
      id: 'englangd4-apply',
      type: 'text' as const,
      content: `
## Using Complication in Your Own Essay

| Move | Sentence frame | What it adds to Row B and Row C |
|---|---|---|
| **Diagnose your own side** | "The usual argument for ___ fails because those who disagree already grant ___." | Shows you understand the debate, not just one position |
| **Grant a value, move the point** | "Those who defend ___ are right that ___ matters. The real question is whether ___." | A concession that sets up the next claim |
| **Distinction** | "___ and ___ usually arrive together, but they are not the same." | Lets you accept part of a claim and reject the rest |
| **Counterexample** | "If only ___ produced ___, then ___ could not exist; yet ___." | Breaks an absolute claim with one specific case |
| **Concession that changes the claim** | "I began by thinking ___; but if ___ is true, then the better claim is ___." | An argument that visibly develops, a route to Row C |
| **Redefinition** | "If ___ means only ___, then ___; but properly understood, ___." | Turns the key term against a too-simple reading |
`
    },
    {
      id: 'englangd4-apply-2',
      type: 'text' as const,
      content: `
### Applied to the Practice Prompt From Part 2

*Student paragraph written for this lesson, on the extent to which individuals deserve credit for their own success.*

> (1) Those who insist that success is earned are right about one thing: no scholarship, patron, or lucky break has ever made anyone persist through a difficulty for them. (2) The real question is not whether effort matters but whether effort can be separated from the conditions that let it pay off. (3) Douglass's own life suggests it cannot: the boys in Baltimore who taught him to read did not supply his determination, but without them his determination would have had nothing to work on. (4) Credit, then, is not a single prize to be awarded to the individual or to society; it divides, because success is the meeting of a will that only the person can supply and opportunities that only others can.

| Sentence | Move |
|---|---|
| 1 | Grants the opponent's central value |
| 2 | Moves the point |
| 3 | Specific evidence that shows effort and help working together |
| 4 | Distinction and a revised claim |

> 🔑 **AP Connection:** The argument rubric lists "crafting a nuanced argument by consistently identifying and exploring complexities or tensions" as a route to the sophistication point. "Consistently" is the important word. One "some people may disagree" paragraph is a token gesture; an essay whose claim changes because of what it concedes is complexity explored.
`
    },
    {
      id: 'englangd4-quiz2',
      type: 'multiple-choice' as const,
      content: `
**AP-Style Practice** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'In the passage beginning "The war-party is assuredly right," the word "originally" contributes to James\'s argument chiefly by',
            options: [
              'suggesting that war\'s virtues came first and need not always depend on war',
              'conceding that martial virtues have weakened in James\'s own century',
              'implying that the earliest wars were fought for the noblest reasons',
              'showing that James has read the history of ancient warfare closely'
            ],
            correctAnswer: 0,
            explanation: '"Originally gained... through war" places war as the first source of the virtues, which opens the possibility of a later, different source. James does not say the virtues have weakened, he calls early wars piratical, and the word is not a display of learning.'
          },
          {
            question: 'James\'s mention of "Priests and medical men" functions in the argument as',
            options: [
              'an appeal to the authority of respected professions',
              'a concession that peaceful professions lack real discipline',
              'a digression on the education of professionals in 1910',
              'a counterexample to the claim that only war builds these virtues'
            ],
            correctAnswer: 3,
            explanation: 'The militarists claimed war alone produces honor and self-sacrifice, and these professions show the virtues developing elsewhere. James is not citing them as authorities, does not deny their discipline, and uses them to advance his claim rather than to digress.'
          },
          {
            question: 'Which statement best describes how James\'s position changes over the course of the essay?',
            options: [
              'He moves from defending war as useful to opposing all forms of war.',
              'He moves from opposing war to arguing that peace must keep its discipline.',
              'He moves from praising military life to mocking its excesses at length.',
              'He moves from doubting pacifism to adopting the militarists\' whole view of war.'
            ],
            correctAnswer: 1,
            explanation: 'James remains "squarely" anti-militarist, but his concession that peace needs discipline produces a new claim and the proposal of a national service. He never defends war, refuses to dwell on its "bestial side," and never adopts the view that war is necessary.'
          }
        ]
      }
    }
  ]
};
