export const lessonData = {
  topicSlug: 'sat-sentence-structure-advanced',
  sections: [
    {
      id: 'ss-adv-p1-intro',
      type: 'text' as const,
      content: `# Sentence Structure: The 700-800 Patterns

**Part 1 of 3 — What the Hardest Items Actually Test**

At this level every option is a real English form, and most are fine on their own. The error is in how the pieces connect: a modifier with nothing to describe, a verb matched to the wrong noun, a tense on the wrong timeline, a list that changes form halfway. Part 1 teaches the four set-ups, each with a worked example.`
    },
    {
      id: 'ss-adv-p1-opener',
      type: 'text' as const,
      content: `### Set-up 1: the opening modifier

The sentence opens with a descriptive phrase that has no subject of its own (*Having restored…*, *Woven from…*), then a comma, then a blank that is the whole main clause. **The noun the phrase describes must be the first noun after the comma.**

All four options are correct clauses that say nearly the same thing, so do not compare them for style. Ask of the opener: who or what did this, or had this done to it?

### Worked example: the opener describes a person

> Having restored more than nine hundred glass negatives from the studio's basement, ______
>
> Which choice completes the text so that it conforms to the conventions of Standard English?

**Options:** *the negatives persuaded Adeyemi that…* / *it seemed likely to Adeyemi that…* / *Adeyemi's notes suggested that…* / *Adeyemi concluded that…* Each ends *the photographer had worked in two cities.*

**Ask.** Who restored the negatives? A person, Adeyemi. Read only the subjects: *the negatives*, *it*, *Adeyemi's notes*, *Adeyemi*. Only the last is the restorer: **Adeyemi concluded…**

**The trap.** *Adeyemi's notes*. The name comes first after the comma, so a quick reader accepts it. But a possessive only labels the noun that follows. The subject is *notes*, which restored nothing. *It* is a placeholder that refers to nothing, and *the negatives* were the things restored.

### Worked example: the opener describes a thing

> Woven from nettle fiber and dyed with a lichen that grows only on the island's north shore, ______
>
> Which choice completes the text so that it conforms to the conventions of Standard English?

**Options:** *a textile historian dated the shawl to the 1790s.* / *dating the shawl to the 1790s took a textile historian a year.* / *the shawl was dated to the 1790s by a textile historian.* / *it was a textile historian who dated the shawl to the 1790s.*

**Ask.** What was woven and dyed? The shawl. Only one option begins with it: **the shawl was dated…by a textile historian.**

**The trap.** The first option: active verb, person first, the sentence most writers would produce. It says the historian was woven from nettle fiber. When the opener describes a thing that people act on, the passive is often the only version that puts the thing first. An opening *-ing* word or abstract noun (*dating*, *the discovery*) is never the thing described.`
    },
    {
      id: 'ss-adv-p1-q1',
      type: 'quiz' as const,
      question: `Calibrated against tide gauges along three hundred kilometers of coastline, ______

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      options: [
        `the satellite altimetry data proved reliable even in shallow water where such measurements usually degrade.`,
        `the researchers trusted the satellite altimetry data even in shallow water where such measurements usually degrade.`,
        `it was possible to trust the satellite altimetry data even in shallow water where such measurements usually degrade.`,
        `the reliability of the satellite altimetry data extended even into shallow water where such measurements usually degrade.`
      ],
      correctAnswer: 0,
      explanation: `The opener describes something calibrated against tide gauges, and that is the data, so the main clause must begin with "the satellite altimetry data." The clause beginning "the researchers" says the people were calibrated. The placeholder "it" gives the participle nothing to describe. "The reliability" is an abstract noun: the data was calibrated, not its reliability.`
    },
    {
      id: 'ss-adv-p1-q4',
      type: 'quiz' as const,
      question: `Apprenticed to a bookbinder at twelve and largely self-taught as an engraver, ______

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      options: [
        `Okonkwo's illustrations appeared in more than forty almanacs before she turned thirty.`,
        `the illustrations Okonkwo made appeared in more than forty almanacs before she turned thirty.`,
        `more than forty almanacs carried Okonkwo's illustrations before she turned thirty.`,
        `Okonkwo had illustrated more than forty almanacs before she turned thirty.`
      ],
      correctAnswer: 3,
      explanation: `Only a person can be apprenticed and self-taught, so the subject of the main clause must be "Okonkwo." In "Okonkwo's illustrations appeared," the name is only a possessive and the subject is "illustrations," which were never apprenticed to anyone. "The illustrations Okonkwo made" has the same subject in a longer form, and "more than forty almanacs" makes the almanacs the apprentice.`
    },
    {
      id: 'ss-adv-p1-gap',
      type: 'text' as const,
      content: `### Set-up 2: the verb far from its subject

The blank is a verb, offered in different numbers and tenses. The item puts ten to twenty words between the subject and the blank, and the noun beside the blank has the wrong number. Three kinds of wording never contain the subject, so strike them:

- **prepositional phrases:** *of the letters*, *along the ridge*
- **clauses that begin with *that*, *which* or *who*:** *that the county rebuilt*
- **participle phrases:** *installed after the flood*

### Worked example: the head noun before *of*

> The sequence of ink stamps, marginal notes, and customs seals on the back of the three surviving maps ______ that the set passed through at least five owners.
>
> Which choice completes the text so that it conforms to the conventions of Standard English?

**Options:** show / have shown / are showing / shows

**Strike** the two prepositional phrases: *The sequence ______ that the set passed through at least five owners.* *Sequence* is singular: **shows**.

**The trap.** *Show* agrees with *maps*, the noun beside the blank, and with the three listed nouns before it. Look at the options as a set: three plural forms and one singular. Options that share a number are wrong for the same reason, so the odd one out is right whenever it matches the head noun.

### Subjects that are always singular

The plural noun after each of these sits inside an *of* phrase and does not count.

- ***each of*, *every one of*, *either of*, *neither of*:** *Neither of the drafts **mentions** the treaty.*
- ***the number of*,** because the number is one figure: *The number of applicants **has** doubled.*
- **a group or quantity noun** (*team, committee, collection, series, variety, range*): *A team of divers **maps** the wreck each summer.*

### Worked example: *the number of*

> The number of dialects documented in the mountain valleys that the two linguists visit each summer ______ every time a new recording is transcribed.
>
> Which choice completes the text so that it conforms to the conventions of Standard English?

**Options:** grow / grows / have grown / are growing

**Strike** from *of dialects* to the blank: *The number ______ every time a new recording is transcribed.* One figure, singular: **grows**.

**The trap.** Sense pulls toward the plural, because it is the dialects that are many. The verb answers only to *number*. A second pull comes from *visit*, a plural verb inside the *that* clause, which makes a plural form sound right a few words later.`
    },
    {
      id: 'ss-adv-p1-q2',
      type: 'quiz' as const,
      question: `The catalog of medieval charters, land grants, and monastic account books ______ scholars their first searchable index of the region's property disputes.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      options: [
        `give`,
        `have given`,
        `gives`,
        `are giving`
      ],
      correctAnswer: 2,
      explanation: `Strike the prepositional phrase "of medieval charters, land grants, and monastic account books" and the subject is the singular "catalog," so only "gives" agrees. "Give," "have given" and "are giving" are all plural: each matches the listed nouns beside the blank, which sit inside the "of" phrase and cannot be the subject.`
    },
    {
      id: 'ss-adv-p1-q5',
      type: 'quiz' as const,
      question: `Each of the clay tablets that record the temple's grain deliveries over the reigns of three kings ______ the seal of a different scribe.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      options: [
        `bears`,
        `bear`,
        `have borne`,
        `are bearing`
      ],
      correctAnswer: 0,
      explanation: `The subject is "Each," which is always singular; "of the clay tablets" is a prepositional phrase and "that record…three kings" is a clause describing the tablets. "Each…bears" is the only match. "Bear" agrees with "tablets" and echoes the plural verb "record" inside the clause, and "have borne" and "are bearing" are plural for the same reason.`
    },
    {
      id: 'ss-adv-p1-tense',
      type: 'text' as const,
      content: `### Set-up 3: tense by timeline

The options are one verb in four tenses, and each sounds acceptable alone. A time marker in the sentence decides. Find it before you read the options.

- **Earlier than a past moment** (*by the time* + past verb, *found that*, *realized that*): *had* + participle.
- **From a past point up to now** (*since 2008*, *ever since*, *so far*): *has* or *have* + participle.
- **A closed past period** (*in 1834*, *before the bridge opened*): simple past.

### Worked example: earlier than a past moment

> When the restorers opened the sealed crate in 1952, they discovered that damp ______ most of the pigment from the two upper panels decades earlier.
>
> Which choice completes the text so that it conforms to the conventions of Standard English?

**Options:** has lifted / lifts / had lifted / was lifting

**Marker.** *Opened* and *discovered* fix a past moment, 1952, and the damage came before it. Earlier than a past moment: **had lifted**.

**The trap.** *Has lifted*. It is also a perfect tense and also reports a finished result, so it feels right. But *has* measures up to the present, and this sentence measures up to 1952. *Was lifting* puts the damage in mid-course on the day the crate was opened, which *decades earlier* rules out.

### Worked example: from a past point up to now

> Since the canal reopened to barges in 2008, freight traffic on the parallel rail line ______ by nearly a third.
>
> Which choice completes the text so that it conforms to the conventions of Standard English?

**Options:** dropped / has dropped / had dropped / drops

**Marker.** *Since…2008* is a span that runs from 2008 to the present: **has dropped**.

**The trap.** *Dropped*. The change sounds finished, and the simple past is the tense for finished things. But the simple past belongs to a period that is closed, and *since* keeps the period open. *Had dropped* needs a later past moment to look back from, and the sentence has none.

### The closed period, and a one-line test

A date or a phrase such as *in the two years after the vote*, with nothing that links the period to the present, takes the simple past. The present perfect cannot sit inside a closed period: *the council has voted in 1998* is not English.

**Test.** The past perfect needs two past moments, one earlier than the other. The present perfect needs a link to now. If the sentence offers neither, use the simple past, or the simple present for a standing fact.`
    },
    {
      id: 'ss-adv-p1-q3',
      type: 'quiz' as const,
      question: `By the time the replacement parts finally cleared customs, the field team ______ the damaged sensor array with components scavenged from a retired weather station.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      options: [
        `has already rebuilt`,
        `had already rebuilt`,
        `already rebuilds`,
        `would already rebuild`
      ],
      correctAnswer: 1,
      explanation: `"By the time the parts cleared customs" fixes a moment in the past, and the rebuilding was complete before it, so the past perfect "had already rebuilt" is required. "Has already rebuilt" measures up to the present, not up to that past moment. "Already rebuilds" puts a finished past event in the present, and "would already rebuild" points forward from the past moment instead of back.`
    },
    {
      id: 'ss-adv-p1-q6',
      type: 'quiz' as const,
      question: `The lighthouse at the mouth of the inlet was automated in 1987, and no keeper ______ on the island ever since.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      options: [
        `had lived`,
        `lived`,
        `has lived`,
        `lives`
      ],
      correctAnswer: 2,
      explanation: `"Ever since" describes a span that runs from 1987 to the present, so the present perfect "has lived" is required. "Lived" is tempting because "was automated" is simple past, but the simple past closes the period that "ever since" keeps open. "Had lived" would describe the time before 1987, and "lives" cannot cover a span that began in the past.`
    },
    {
      id: 'ss-adv-p1-series',
      type: 'text' as const,
      content: `### Set-up 4: the list that must keep its form

Items joined in a series by *and* or *or* share one grammatical form: three infinitives, three past-tense verbs, three nouns. The blank is the start of the last item, and the options give one idea as an infinitive, an *-ing* word, a clause and a noun.

**Find the frame.** Go back to the words the whole list hangs on. Each item, read alone after the frame, must make a complete sentence. Never choose by the sound of the last five words.

### Worked example: a series of infinitives

> The fellowship requires each recipient to spend a term at a partner archive, to deposit copies of all field recordings, and ______ a public lecture in the final month.
>
> Which choice completes the text so that it conforms to the conventions of Standard English?

**Options:** giving / to give / they give / the giving of

**Frame.** *The fellowship requires each recipient…* The items are *to spend* and *to deposit*, so the third is **to give**. Test it: *requires each recipient to give a public lecture* is complete; *requires each recipient giving* is not.

**The trap.** *Giving*. Read with only the nearby words, *and giving a public lecture in the final month* sounds like a natural afterthought. *They give* starts a new clause in the middle of a list, and *the giving of* is a noun that nothing else in the list matches.

### Worked example: a series of verbs

> During the storm the keeper lowered the lamp, bolted the gallery door, and ______ the barometer every quarter hour until dawn.
>
> Which choice completes the text so that it conforms to the conventions of Standard English?

**Options:** checking / was checking / would check / checked

**Frame.** *The keeper* + *lowered*, *bolted*: simple past, so **checked**. **The trap.** *Was checking* and *would check* are real past forms, and *every quarter hour* seems to invite them, but a series keeps one form.`
    },
    {
      id: 'ss-adv-p1-q7',
      type: 'quiz' as const,
      question: `Before the first rehearsal, the stage manager asks every actor to read the full script twice, to mark each entrance and exit in pencil, and ______ a list of questions for the director.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      options: [
        `bringing`,
        `that they bring`,
        `to bring`,
        `the bringing of`
      ],
      correctAnswer: 2,
      explanation: `The frame is "asks every actor," and the first two items are the infinitives "to read" and "to mark," so the third must be "to bring." "Bringing" is an -ing form that cannot follow "asks every actor." "That they bring" switches to a clause, and "the bringing of" switches to a noun; neither matches the two infinitives.`
    },
    {
      id: 'ss-adv-p1-q8',
      type: 'quiz' as const,
      question: `The conservator removed the yellowed varnish with a solvent gel, filled the losses along the lower edge with a putty that can be dissolved in water, and ______ the missing passages in watercolor so that later restorers could undo the work.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      options: [
        `retouched`,
        `retouching`,
        `to retouch`,
        `having retouched`
      ],
      correctAnswer: 0,
      explanation: `The frame is "The conservator," and the first two items are the simple past verbs "removed" and "filled," so the third is "retouched." "Retouching" and "having retouched" are participles, which cannot serve as the third verb of the subject. "To retouch" is an infinitive; it is pulled in by the nearby "can be dissolved," which belongs to the putty, not to the list.`
    }
  ]
}
