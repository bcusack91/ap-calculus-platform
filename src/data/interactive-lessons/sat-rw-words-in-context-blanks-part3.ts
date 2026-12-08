export const satRwWordsInContextBlanksPart3Data = {
  topicSlug: 'sat-words-in-context-blanks',
  sections: [
    {
      id: 'wb3-shade',
      type: 'text' as const,
      content: `# Words in Context: Completing the Text

**Part 3 of 3 — Choosing Among Close Options**

On harder items, two or three options sit near your prediction. The stem asks for the most **precise** word, so run three checks.

### Check 1: connotation

Words with similar meanings can carry opposite attitudes.

| Positive | Negative |
|----------|----------|
| thrifty | stingy |
| confident | arrogant |
| determined | stubborn |

If the text praises, choose the positive word. If it criticises, choose the negative one. Words like "admired" and "complained" show the attitude.

### Check 2: strength

**suggest** is weaker than **show**, which is weaker than **prove**. **Reduce** is weaker than **eliminate**. **Rare** is weaker than **nonexistent**. Pick the strength the text supports, and watch for "somewhat", "partly", "entirely" and "only".

### Check 3: fit

The word must work with its subject and the words around it. People can be "reluctant"; data cannot.

### Worked example: strength and fit

> Chemist Rosalind Achebe's first trial of the coating gave promising results: treated steel rusted more slowly than untreated steel in all six samples. But six samples are few, and Achebe herself says the trial should be repeated on a larger scale. For now, the data ______ that the coating protects steel; they do not establish it.
>
> Which choice completes the text with the most logical and precise word or phrase?

- confirm
- suggest
- dispute
- presume

**Find the clue.** The results are "promising", but the trial is small, and the data "do not establish" the claim.

**Predict.** "Hint", or "point toward".

**Match.** **Suggest**: positive, but short of proof.

### Why the others fail

- **confirm** is **too strong**. It means the same as "establish", which the sentence denies.
- **dispute** is the **reverse**: all six samples favored the coating.
- **presume** fails the **fit** check. To presume is to take something for granted without evidence. People do that; data do not.`
    },
    {
      id: 'wb3-q1',
      type: 'quiz' as const,
      question: `In her memoir, botanist Edith Calloway writes with obvious admiration of her mentor, who would spend an entire week confirming the identity of a single moss before allowing it into the collection. Calloway calls this ______ approach the reason the herbarium's records are still trusted a century later.

Which choice completes the text with the most logical and precise word or phrase?`,
      options: ['obsessive', 'sluggish', 'perfunctory', 'painstaking'],
      correctAnswer: 3,
      explanation: `Calloway writes "with obvious admiration" and credits the approach for records that are still trusted, so the word must be positive and mean very careful: "painstaking." "Obsessive" and "sluggish" describe a week spent on one moss from a critic's point of view; their connotation is negative. "Perfunctory" means done quickly with little care, which is the reverse of what the mentor did.`
    },
    {
      id: 'wb3-q2',
      type: 'quiz' as const,
      question: `Sociologist Dae-jung Han surveyed residents a year after the neighborhood's library reopened. Most said they were glad to have it back, yet fewer than half had visited, and many wished the money had gone to the clinic instead. Han describes the community's attitude toward the library as ______: residents hold favorable and unfavorable views of it at the same time.

Which choice completes the text with the most logical and precise word or phrase?`,
      options: ['ambivalent', 'indifferent', 'hostile', 'enthusiastic'],
      correctAnswer: 0,
      explanation: `The words after the colon define the blank: favorable and unfavorable views held together. That is "ambivalent," meaning having mixed feelings. "Indifferent" is the close trap, but it means having no feelings either way, and these residents have feelings in both directions. "Hostile" and "enthusiastic" are each too strong and each cover only one half of the mixed response.`
    },
    {
      id: 'wb3-hard',
      type: 'text' as const,
      content: `### When you do not know a word

Hard items use words such as "corroborate", "tenuous" and "proliferate". You will meet options you cannot define.

- Never pick a word because it sounds impressive, and never reject one because it is unfamiliar.
- Test the words you **do** know against the clue. If a known word fits exactly, choose it. If every known word fails, the unknown word is the answer.

### Worked example: eliminate by clue

> Two eyewitness accounts of the 1887 harbor fire seem to conflict. A dockworker wrote that the fire began at midnight on the east pier; a customs officer wrote that it began at dawn on the west pier. Historian Priya Raman ______ the two accounts by showing, from insurance records, that there were two separate fires that day.
>
> Which choice completes the text with the most logical and precise word or phrase?

- discredits
- paraphrases
- conflates
- reconciles

**Find the clue.** The accounts "seem to conflict". Raman shows there were two fires, so both witnesses were right.

**Predict.** "Makes them agree".

**Test the words you know.**

- **discredits** means shows to be false. **Reverse**: she shows both are true.
- **paraphrases** means rewords. **Not supported**: she brings new records; she does not restate anything.

**Decide between the last two.** To conflate is to blend two things into one. Raman did the opposite, separating one supposed fire into two. "Reconciles" is related to "reconciliation": bringing sides back into agreement. **Reconciles** matches the prediction.

### Phrases as options

Options can be short phrases. Use the same method, then check that the phrase connects to the words after the blank.

> The diary is ______ the official report: it places the general in a different city on the day of the battle.

The clue is "a different city", so the two sources disagree. "At odds with" fits. "Consistent with" is the reverse.`
    },
    {
      id: 'wb3-q3',
      type: 'quiz' as const,
      question: `Urban planner Soraya Mbeki argues that the city's traffic forecasts are ______ a single assumption: that commuting habits will not change. If even a tenth of drivers begin working from home, she notes, every projection in the report becomes unreliable.

Which choice completes the text with the most logical and precise word or phrase?`,
      options: ['skeptical of', 'independent of', 'predicated on', 'superior to'],
      correctAnswer: 2,
      explanation: `The last sentence is the clue: if the assumption fails, every forecast fails with it. The forecasts therefore rest on the assumption, and "predicated on" means based on. "Independent of" is the reverse, since forecasts that did not depend on the assumption would survive a change in habits. "Skeptical of" fails the fit check because forecasts cannot doubt anything, and "superior to" compares two things the text never ranks.`
    },
    {
      id: 'wb3-q4',
      type: 'quiz' as const,
      question: `For thirty years, physicists at the mountain laboratory have searched for a particle that their equations say must exist. Their detectors have grown a hundred times more sensitive, and twice a signal was announced and then withdrawn as an instrument error. Few conclude that the particle is not there; nearly every theorist still expects it to be found. It has simply proved ______, slipping past each new detector built to catch it.

Which choice completes the text with the most logical and precise word or phrase?`,
      options: ['fictitious', 'elusive', 'obscure', 'volatile'],
      correctAnswer: 1,
      explanation: `The clue follows the blank: the particle keeps "slipping past" the detectors, so it is hard to catch, which is what "elusive" means. "Fictitious" is too strong, because the text says nearly every theorist still expects the particle to be found. "Obscure" is the close trap: it means little known or unclear, and a particle hunted for thirty years is neither. "Volatile" means quick to change, which the text never mentions.`
    }
  ]
}
