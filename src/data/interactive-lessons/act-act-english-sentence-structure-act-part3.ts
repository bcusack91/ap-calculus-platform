export const actEngSentencePart3Data = {
  topicSlug: 'act-english-sentence-structure-act',
  sections: [
    {
      id: 'ess3-openers',
      type: 'text' as const,
      content: `# Sentence Structure

**Part 3 of 3 — Dependent Clauses and Choosing the Connector**

### Where the comma goes

| Order | Rule | Example |
|---|---|---|
| dependent clause first | comma after it | *Because the road flooded, the bus was late.* |
| dependent clause last | usually no comma | *The bus was late because the road flooded.* |

Never put a period or a semicolon after the opener.

### One connector per join

Two clauses need exactly **one** connector. With two, no clause is left to stand alone.

- Wrong: *Although the road flooded, but the bus arrived on time.*
- Right: *Although the road flooded, the bus arrived on time.*

### Worked example

> Although the orchard lost half its blossoms to a late [frost, but the] harvest was the largest in ten years.

- NO CHANGE
- frost, the
- frost; the
- frost. The

1. "Although" makes everything up to "frost" a dependent clause.
2. "But" is a second connector, so nothing is left to stand alone.
3. A semicolon or a period needs a complete sentence before it, and the "Although" clause is not one.
4. **frost, the** leaves one connector and one independent clause.

### Fixing a splice by changing a word

Some options repair a splice by making the second half dependent.

| Version | Verdict |
|---|---|
| *It has forty trees, most of them are pears.* | splice: a full clause follows |
| *It has forty trees, most of which are pears.* | correct: "which" makes it dependent |
| *It has forty trees, most of them planted in 1950.* | correct: no main verb, so it is a phrase |

### The trap

The words that fix a splice create a fragment after a period: *Most of which are pears.* cannot stand alone.`
    },
    {
      id: 'ess3-q1',
      type: 'quiz' as const,
      question: `Since the library's roof was damaged in the [storm, so the] children's section has moved to the first floor.

Which choice is correct?`,
      options: [`NO CHANGE`, `storm, the`, `storm; the`, `storm, and the`],
      correctAnswer: 1,
      explanation: `"Since the library's roof was damaged in the storm" is a dependent opener, so it needs a comma and then an independent clause. Adding "so" or "and" puts a second connector in the sentence and leaves no clause able to stand alone. A semicolon needs a complete sentence before it, and the "Since" clause is not one.`
    },
    {
      id: 'ess3-q2',
      type: 'quiz' as const,
      question: `The festival featured thirty food [stalls, many of them] were run by local high school clubs.

Which choice is correct?`,
      options: [`NO CHANGE`, `stalls many of them`, `stalls, many`, `stalls, many of which`],
      correctAnswer: 3,
      explanation: `"Many of them were run by local high school clubs" is a complete sentence, so a comma alone makes a comma splice, and no punctuation makes a run-on. "Many were run by local high school clubs" is also a complete sentence, so that version is still a splice. "Many of which" makes the second half a dependent clause, which a comma can attach.`
    },
    {
      id: 'ess3-logic',
      type: 'text' as const,
      content: `### Choosing the connector by meaning

When only the **connecting word** changes, the question is about logic. The connector must name the real relationship between the clauses.

| Relationship | Connectors |
|---|---|
| cause or result | because, since, so, for |
| contrast | but, yet, although, even though, whereas |
| condition | if, unless |
| time | when, while, after, before, until, once |

### The method

1. Cover the connector and read both clauses.
2. Name the relationship in your own words.
3. Pick the connector that says so, then check that the sentence is still complete.

### Worked example

> The stadium lights stayed on all [night, and] the game had ended before nine o'clock.

- NO CHANGE
- night, so
- night because
- night, even though

1. All four options are legal joins, so punctuation will not decide.
2. The lights were on all night; the game ended early. The second fact makes the first surprising. That is **contrast**.
3. "And" only adds. "So" and "because" make one fact the cause of the other.
4. **night, even though** states the contrast.

### Direction matters

**Because** introduces the cause; **so** introduces the result.

- *The field flooded, so the game was cancelled.*
- *The game was cancelled because the field flooded.*

Swap them and the cancelled game floods the field.

### The trap

The right meaning can still break the structure. *The lights stayed on; although the game had ended.* fails, because nothing after the semicolon can stand alone. Yet *The lights stayed on; although the game had ended, nobody switched them off.* is correct: a full sentence follows the semicolon, and it opens with a dependent clause.`
    },
    {
      id: 'ess3-q3',
      type: 'quiz' as const,
      question: `Hummingbirds must eat almost [constantly, but] their wings beat up to eighty times a second and burn energy quickly.

Which choice most logically connects the two parts of the sentence?`,
      options: [`NO CHANGE`, `constantly, yet`, `constantly because`, `constantly, although`],
      correctAnswer: 2,
      explanation: `The second clause gives the reason for the first: fast wings burn energy, which is why the birds must keep eating. "Because" introduces a cause. "But," "yet" and "although" all signal contrast, as if burning energy quickly were a surprising thing to find in an animal that eats constantly.`
    },
    {
      id: 'ess3-q4',
      type: 'quiz' as const,
      question: `The recipe calls for fresh basil, [but] dried basil will work if you use half as much.

Which choice most logically connects the two parts of the sentence?`,
      options: [`NO CHANGE`, `so`, `for`, `because`],
      correctAnswer: 0,
      explanation: `The first clause names what the recipe asks for, and the second offers a substitute, which runs against it; "but" states that contrast. "So" would make the substitute a result of the recipe's calling for fresh basil. "For" and "because" would make it the reason the recipe calls for fresh basil, which reverses the logic.`
    },
  ]
}
