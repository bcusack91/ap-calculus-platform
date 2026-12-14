export const actEngSentencePart1Data = {
  topicSlug: 'act-english-sentence-structure-act',
  sections: [
    {
      id: 'ess1-complete',
      type: 'text' as const,
      content: `# Sentence Structure

**Part 1 of 3 — Complete Sentences and Fragments**

Many ACT English questions test where a sentence may start and stop. All rest on one idea: the **independent clause**, a group of words that can stand alone as a sentence.

### The three-part test

A complete sentence needs all three:

1. a **subject** (who or what),
2. a **main verb** that goes with that subject,
3. a **complete thought** (it does not leave you waiting).

A **fragment** fails at least one part but is punctuated as a sentence.

### Words that only look like verbs

An **-ing word with no helper** is not a main verb. Neither is **to + verb**.

| Fragment | What is missing | Fix |
|---|---|---|
| *The ferry leaving at noon.* | a main verb | *The ferry leaves at noon.* |
| *Carrying forty cars across the bay.* | subject and main verb | attach it to a sentence |

### Worked example

> The crew repainted the ferry last [spring. Covering] every railing with three coats of white enamel.

- NO CHANGE
- spring; covering
- spring, covering
- spring. And covering

1. The options change only the punctuation at one spot, so the question is about sentence boundaries.
2. Test each side. Before the mark: *The crew repainted the ferry last spring.* Complete. After it: *Covering every railing.* No subject, no main verb: a fragment.
3. A period and a semicolon each need a complete sentence on **both** sides, so both fail. "And" does not supply a subject.
4. A comma attaches the phrase to the sentence it describes: **spring, covering**.

### The trap

Length proves nothing. *The ferry that has carried cars across the bay since 1962.* is long, but it never says what the ferry **does**. Find the subject and ask "did what?"`
    },
    {
      id: 'ess1-q1',
      type: 'quiz' as const,
      question: `Lucia trained for the marathon all [winter. Running] six miles before school each morning.

Which choice is correct?`,
      options: [`NO CHANGE`, `winter, running`, `winter; running`, `winter, she ran`],
      correctAnswer: 1,
      explanation: `"Running six miles before school each morning" has no subject and no main verb, so it cannot stand after a period or a semicolon; both of those marks need a complete sentence on each side. A comma attaches the phrase to the sentence it describes. "She ran six miles" is a complete sentence, so joining it with only a comma creates a comma splice.`
    },
    {
      id: 'ess1-q2',
      type: 'quiz' as const,
      question: `The lighthouse on Gull [Point has guided] ships past the rocks since 1887.

Which choice is correct?`,
      options: [`NO CHANGE`, `Point, guiding`, `Point guiding`, `Point, which has guided`],
      correctAnswer: 0,
      explanation: `The subject "The lighthouse on Gull Point" needs a main verb, and "has guided" supplies it, so the sentence is complete as written. "Guiding" with no helper is not a main verb, with or without a comma, so both of those options leave a fragment. "Which has guided" gives the verb to "which" and leaves the lighthouse with nothing to do.`
    },
    {
      id: 'ess1-dependent',
      type: 'text' as const,
      content: `### One word can break a sentence

Some words turn a complete sentence into a **dependent clause**, which cannot stand alone:

- **because, although, since, when, while, if, unless, after, before, until**
- **who, which, that**

*The river froze.* is a sentence. *When the river froze.* is not: it leaves you waiting. A dependent clause has to be attached to an independent clause: *When the river froze, the mill stopped.*

### The sentence that loses its verb

The harder fragment hides in a long sentence. A **who, which or that** takes the verb for its own clause, and the main subject is left with none.

### Worked example

> The old mill that stands beside the [river, grinding] corn for three local bakeries.

- NO CHANGE
- river, which grinds
- river grinds
- river and grinding

1. The options swap verb forms (grinding, which grinds, grinds). That signals a missing main verb.
2. Find the subject: *The old mill*. "That stands beside the river" describes it, and "stands" belongs to "that", not to the mill.
3. The mill did what? Nothing answers. "Grinding" has no helper, and "which grinds" starts one more describing clause.
4. **river grinds** gives the mill its main verb.

### The cross-out check

Cross out every who, which or that clause and anything between a pair of commas. What is left must still be a sentence: *The old mill grinds corn.* passes.

### The trap

A stronger mark never repairs a fragment. *Although the mill is old; it runs every day.* is wrong, because a semicolon needs a complete sentence on each side.`
    },
    {
      id: 'ess1-q3',
      type: 'quiz' as const,
      question: `Because the bakery sells out of bread by [nine. Customers] begin lining up before the doors open.

Which choice is correct?`,
      options: [`NO CHANGE`, `nine; customers`, `nine, customers`, `nine, so customers`],
      correctAnswer: 2,
      explanation: `"Because the bakery sells out of bread by nine" is a dependent clause, so a period or a semicolon after it leaves a fragment. A comma attaches it to the independent clause "customers begin lining up." Adding "so" gives the sentence two connectors ("Because" and "so"), which leaves no clause able to stand alone.`
    },
    {
      id: 'ess1-q4',
      type: 'quiz' as const,
      question: `The volunteers who cleaned the beach on [Saturday, collecting] more than two hundred pounds of trash.

Which choice is correct?`,
      options: [`NO CHANGE`, `Saturday, who collected`, `Saturday and collecting`, `Saturday collected`],
      correctAnswer: 3,
      explanation: `Cross out "who cleaned the beach on Saturday" and the subject "The volunteers" needs a main verb; "collected" supplies it. "Collecting" with no helper is not a main verb, whether it follows a comma or "and." "Who collected" starts a second describing clause and still leaves the volunteers with no verb of their own.`
    },
  ]
}
