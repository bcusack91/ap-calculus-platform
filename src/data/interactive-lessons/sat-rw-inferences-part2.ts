export const satRwInferencesPart2Data = {
  topicSlug: 'sat-inferences',
  sections: [
    {
      id: 'in2-result',
      type: 'text' as const,
      content: `# Inferences

**Part 2 of 3 — What a Result Shows and What It Does Not**

### Science texts turn on a limit

Many texts describe a study, then add a fact that limits what it can show. The blank comes right after that fact. Words such as *however*, *but* and *only* mark it.

Ask three questions about any result:

- **Who was studied?** A result about one group may not apply to another.
- **What else was different?** If two things changed together, either one could be the cause.
- **How strong is the claim?** One study supports an idea. It rarely proves one.

### Worked example

> Economist Lena Okafor found that a city's households on tree-lined streets paid noticeably less for summer electricity than households on streets without trees. Okafor notes, however, that the city planted its street trees first in recently built districts, where the houses have modern insulation. She therefore cautions that ______

**Which choice most logically completes the text?**

- the lower bills cannot be credited to the trees' shade alone.
- street trees do nothing to lower the cost of cooling a house.
- modern insulation works best in houses that trees shade.
- households on streets without trees use less power in summer.

### Why the cautious option wins

**Restate:** tree-lined streets have lower bills, but also better-insulated houses. **Predict:** we cannot tell which one lowered the bills.

- "Cannot be credited to the trees' shade alone" is that prediction. It is correct.
- "Do nothing" is too strong. A second possible cause does not cancel the first.
- "Works best in houses that trees shade" is a new claim the text never makes.
- "Use less power" is reversed: those households paid more.

After a verb such as *cautions*, *warns* or *objects*, expect a limit, not a bold new claim.`
    },
    {
      id: 'in2-q1',
      type: 'quiz' as const,
      question: "A team led by psychologist Ren Ito tested a memory-training program on 200 volunteers, all between the ages of 65 and 80. After eight weeks, the volunteers who had used the program recalled word lists significantly better than those who had not. The program's maker now advertises it to university students preparing for exams. Ito objects that her team's results ______\n\nWhich choice most logically completes the text?",
      options: [
        "prove that the program is of no use to university students.",
        "do not show whether the program helps people of other ages.",
        "were weaker for the oldest volunteers than for the youngest.",
        "show that memory declines sharply after the age of 65."
      ],
      correctAnswer: 1,
      explanation: "Every volunteer was between 65 and 80, so the result says nothing either way about students. That is the limit Ito objects to. Saying the results prove the program useless for students is too strong, since no students were tested at all, and the text never compares older and younger volunteers within the study."
    },
    {
      id: 'in2-q2',
      type: 'quiz' as const,
      question: "At a desert quarry, paleontologists uncovered the bones of more than twenty juvenile dinosaurs of one species packed into a single rock layer, with no adults among them. Some researchers took the find as evidence that the young of this species lived together in groups. Geologist Tariq Hassan points out, however, that the bones are rounded and scratched in the way bones become when a river carries them, and that floods often sweep remains from many places into one spot. Hassan therefore argues that the find ______\n\nWhich choice most logically completes the text?",
      options: [
        "proves that the juveniles lived far apart from one another.",
        "may indicate that adults of the species kept away from rivers.",
        "confirms that the young of the species gathered in groups.",
        "may not show that the juveniles were together while alive."
      ],
      correctAnswer: 3,
      explanation: "Hassan offers another way the bones could have ended up together: a flood gathering remains from many places. That means the find no longer has to show group living. Saying it proves the juveniles lived apart is too strong, because a second possible explanation does not rule out the first, and the option about confirming groups is the very conclusion Hassan is questioning."
    },
    {
      id: 'in2-expect',
      type: 'text' as const,
      content: `### Testing a hypothesis: expect, observe, conclude

1. **Hypothesis:** an explanation someone has proposed.
2. **Expectation:** "If that were true, we would see Y."
3. **Result:** what the researchers actually saw.

If the result matches the expectation, the hypothesis is supported. If not, it is weakened. Decide which happened before you read the options.

### Worked example

> Biologists long held that the round spots on many butterflies' wings scare off birds by imitating predators' eyes. If so, eye-like spots should deter birds better than other equally bold markings. Biologist Ivo Marek pinned paper "butterflies" to trees: some plain, some with round spots, and some with equally bold squares or bars. Birds attacked the plain models most often and avoided all the marked models at the same rate. This finding suggests that ______

**Which choice most logically completes the text?**

- birds are unable to tell round shapes from square ones.
- wing markings of any kind give butterflies no protection.
- the spots deter birds by being bold, not by looking like eyes.
- birds mistake round wing spots for the eyes of predators.

### Following the pattern

**Hypothesis:** spots work because they look like eyes. **Expectation:** round spots beat squares and bars. **Result:** every bold marking worked equally well. The hypothesis is weakened, so "by being bold, not by looking like eyes" is correct.

- "Mistake round wing spots for the eyes of predators" restates the weakened hypothesis.
- "No protection" is reversed: the plain models were attacked most.
- "Unable to tell round from square" needs an assumption. Birds may see the difference and avoid both.`
    },
    {
      id: 'in2-q3',
      type: 'quiz' as const,
      question: "Linguists have assumed that the word \"tamba,\" meaning \"copper,\" entered the Seru language from the language of seafaring traders. If traders brought the word, it should appear earliest in the coastal Seru towns where they did business. Yet linguist Noa Kealoha finds that the oldest texts containing \"tamba\" come from mountain villages far inland, and that coastal texts use a different word for copper until a century later. Kealoha's findings suggest that \"tamba\" ______\n\nWhich choice most logically completes the text?",
      options: [
        "probably did not reach Seru speakers through coastal trade.",
        "was carried inland by traders soon after it reached the coast.",
        "was invented by Seru speakers living in mountain villages.",
        "replaced an older coastal word once copper became common."
      ],
      correctAnswer: 0,
      explanation: "The trade hypothesis predicts the word on the coast first, but it shows up inland a century earlier, so the hypothesis is weakened. Being carried inland from the coast is reversed, since the coast got the word last. Saying mountain villagers invented it goes further than the evidence: the texts show where the word appears earliest, not where it came from."
    },
    {
      id: 'in2-q4',
      type: 'quiz' as const,
      question: "Some office workers report that they concentrate better with instrumental music playing. One explanation is that music simply masks distracting sounds such as nearby conversations. If that were the whole story, music should offer no advantage in a silent room. Psychologist Elif Demir had volunteers proofread documents in a soundproof booth, with and without quiet instrumental music. Those who heard the music caught more errors. Demir concludes that ______\n\nWhich choice most logically completes the text?",
      options: [
        "music aids concentration mainly by masking conversations.",
        "silence makes proofreading harder than office noise does.",
        "music's benefit cannot come only from covering other sounds.",
        "music improves how people perform on every kind of mental task."
      ],
      correctAnswer: 2,
      explanation: "If masking were the whole explanation, music would not help in a silent booth, yet it did. So masking cannot be the only source of the benefit. The option about mainly masking conversations restates the explanation the result weakened, and the claim about every kind of mental task is too strong for a study of proofreading alone."
    },
  ]
}
