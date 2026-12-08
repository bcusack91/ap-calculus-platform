export const satRwEvidenceTextualPart3Data = {
  topicSlug: 'sat-evidence-textual',
  sections: [
    {
      id: 'et3-quote',
      type: 'text' as const,
      content: `# Command of Evidence: Textual

**Part 3 of 3 — Quotations That Illustrate a Claim**

Literary items name a novel, poem or essay and state a claim about it. The four options are quotations from the work. You are asked which quotation, read by itself, **shows** the claim.

### Break the claim into parts

Claims about literature usually have two parts joined by *while*, *yet* or *although*. The right quotation shows **every** part. Wrong quotations usually:

- show one part and leave out the other (half right),
- show the opposite of one part, or
- mention the same people without showing the claim.

### Worked example: a two-part claim

> In the 1897 novel *The Salt Road* by R. H. Penhallow, Mrs. Pell shares her house with her brother-in-law, Edwin. A student claims that Mrs. Pell is courteous to Edwin in conversation while privately resenting his presence.
>
> Which quotation from *The Salt Road* most effectively illustrates the claim?

- 'Mrs. Pell told Edwin plainly that he had outstayed his welcome, and that she would be glad to see his trunk in the hall.'
- 'Mrs. Pell asked Edwin whether he would take more tea, and poured it with a steady hand and a pleasant word.'
- 'Edwin had come for a fortnight in March, and by October he had chosen the best chair and the warmest corner.'
- '"Do stay to supper, Edwin," said Mrs. Pell, and she counted, as she smiled, the days until he might be gone.'

### Testing the four quotations

Part 1: courteous aloud. Part 2: resentful in private.

| Quotation | Part 1 | Part 2 |
|---|---|---|
| Tells him he has outstayed his welcome | No: she is blunt | Resentment, but spoken openly |
| Offers more tea | Yes | No |
| Edwin takes the best chair | No | No: it is about Edwin |
| Invites him to supper, counts the days | Yes | Yes |

The supper quotation is the **answer**: a polite invitation aloud, a private wish that he would leave. The tea quotation is the half-right trap.`
    },
    {
      id: 'et3-q1',
      type: 'quiz' as const,
      question: `In the 1902 novel The Ferry at Dunmore by Cora Whitcombe, Josiah rows passengers across a river for a small fare. A student claims that Josiah takes pride in his work even though the people of the town look down on it.

Which quotation from The Ferry at Dunmore most effectively illustrates the claim?`,
      options: [
        `'The townspeople said that a man who rowed for pennies would die with pennies, and they said it where he could hear.'`,
        `'Let them call it a poor trade, thought Josiah; he had never set a passenger down wet, and he envied no man his work.'`,
        `'Josiah oiled the oarlocks every evening, and counted the fares of the day into a tin box that he kept by the window.'`,
        `'His son had gone to the city to clerk for a shipping house, and wrote home twice a year to ask after the old boat.'`
      ],
      correctAnswer: 1,
      explanation: `The claim has two parts: the town looks down on the work, and Josiah is proud of it. Only the quotation beginning "Let them call it a poor trade" shows both, since it names the town's low opinion and Josiah's satisfaction with his record. The quotation about rowing for pennies shows only the town's view, and the one about oiling the oarlocks describes his routine without showing pride or anyone's opinion.`
    },
    {
      id: 'et3-q2',
      type: 'quiz' as const,
      question: `In Emily Dickinson's poem "Hope is the thing with feathers" (published 1891), the speaker describes hope as a bird. A student claims that the speaker presents hope as asking nothing of the person it sustains, even in the hardest conditions.

Which quotation from the poem most effectively illustrates the claim?`,
      options: [
        `'Hope is the thing with feathers / That perches in the soul,'`,
        `'And sings the tune without the words, / And never stops at all,'`,
        `'Yet, never, in extremity, / It asked a crumb of me.'`,
        `'And sore must be the storm / That could abash the little bird'`
      ],
      correctAnswer: 2,
      explanation: `The claim has two parts: hope asks for nothing, and this holds in the hardest conditions. "Never, in extremity" gives the hard conditions, and "asked a crumb of me" says the bird took nothing, not even a crumb. The lines about singing without stopping show that hope is constant, and the lines about the storm show that it is hard to silence, but neither says anything about what hope asks in return.`
    },
    {
      id: 'et3-turn',
      type: 'text' as const,
      content: `### Poems, and options that echo the claim

Poetry items work the same way, with one extra step: **put each quotation into plain words** before you judge it.

Watch for the quotation that **repeats a word from the claim**. Match the meaning, not the vocabulary.

### Worked example: a poem

> In Robert Frost's 1916 poem "The Road Not Taken," the speaker recalls choosing between two roads in a wood. A student claims that the speaker, describing the moment of the choice, admits that the two roads had in fact been traveled about equally.
>
> Which quotation from "The Road Not Taken" most effectively illustrates the claim?

- 'Two roads diverged in a yellow wood, / And sorry I could not travel both'
- 'Though as for that the passing there / Had worn them really about the same,'
- 'Oh, I kept the first for another day! / Yet knowing how way leads on to way,'
- 'I took the one less traveled by, / And that has made all the difference.'

### Plain words first

| Quotation | In plain words | Shows equal use? |
|---|---|---|
| Two roads diverged | The road split and I was sorry I had to pick one | No: sets the scene |
| Though as for that | Really, travelers had worn both roads about the same | Yes. **Answer** |
| I kept the first | I saved the other road for later, though paths lead on | No: about coming back |
| Less traveled by | I took the road fewer people used | No: says the opposite |

The last option is the echo trap. It contains "traveled," the word in the claim, and it is the poem's best-known line. But it says the roads were different, which the claim says the speaker admits they were not.`
    },
    {
      id: 'et3-q3',
      type: 'quiz' as const,
      question: `In the 1911 novel Marrow Hill by Thomas Ardley, Miss Orme teaches in a one-room village school. A student claims that Miss Orme is strict with her pupils in the classroom yet shows real care for them outside it.

Which quotation from Marrow Hill most effectively illustrates the claim?`,
      options: [
        `'She allowed no whispering at the desks; yet it was she who walked two miles in snow to ask why the Dabney boy stayed away.'`,
        `'Miss Orme allowed no whispering at the desks, and a slate dropped on the floor cost its owner an hour after school.'`,
        `'The children brought her apples in autumn, which she set in a row along the sill and was never once seen to eat.'`,
        `'She had come to Marrow Hill from the coast, and spoke of the sea as if it lay just over the ridge behind the school.'`
      ],
      correctAnswer: 0,
      explanation: `The claim needs strictness in the classroom and care outside it. The quotation with the walk through the snow gives both: no whispering allowed, and a two-mile walk to check on an absent pupil. The quotation about the dropped slate shows only strictness. The apples show the children's feeling for her, not hers for them, and the line about the coast is background.`
    },
    {
      id: 'et3-q4',
      type: 'quiz' as const,
      question: `In the 1894 essay "On Walking Alone," the naturalist Agnes Fairlie describes her daily walks. A student claims that Fairlie prefers to walk alone not because solitude rests her but because she notices more of her surroundings when no one is with her.

Which quotation from "On Walking Alone" most effectively illustrates the claim?`,
      options: [
        `'After a week of ledgers, a solitary mile restores me as no night of sleep can, and I come home ready for work.'`,
        `'I walk alone from habit, having found few friends who will rise before the sun and fewer who will keep silent.'`,
        `'My brother marks every bird upon the road, and names each one aloud to me as we go, whether I ask him or not.'`,
        `'Alone, I mark the shadow of the hawk before the hawk; with a friend at my elbow I should have seen neither.'`
      ],
      correctAnswer: 3,
      explanation: `The claim gives a specific reason for walking alone: she notices more. The hawk quotation shows exactly that, since alone she sees the shadow and the bird, and with company she would have seen neither. The quotation about a solitary mile restoring her gives rest as the reason, which the claim rules out. Walking alone from habit is a third reason, and the line about her brother shows a companion noticing things, not Fairlie.`
    },
    {
      id: 'et3-recap',
      type: 'text' as const,
      content: `### The method, start to finish

- **Pin down the claim:** who or what, what happens, which direction, and the reason if one is given.
- **Read the verb in the stem:** support, weaken, or illustrate.
- **Test each option against the claim**, and name the miss: wrong group, wrong variable, wrong direction, or only half the claim.
- **Choose the option that touches every part of the claim.**`
    }
  ]
}
