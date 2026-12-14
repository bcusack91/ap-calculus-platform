export const mcatSocioCulturePart1Data = {
  topicSlug: 'mcat-sociology-culture-socialization-mcat',
  sections: [
    {
      id: 'cult1-intro',
      type: 'text' as const,
      content: `# Culture & Socialization — Deep Dive

**Part 1 of 4 — Culture: Norms, Values & Cultural Dynamics**

### What Culture Is

**Culture** is a group's entire shared way of life — transmitted socially, not genetically. Split it into:

- **Material culture**: physical objects a group creates and uses (tools, clothing, architecture, technology).
- **Nonmaterial (symbolic) culture**: the intangibles — language, beliefs, values, norms, rituals. The MCAT's default question: classify an item correctly (a wedding RING is material; the meaning of marriage is nonmaterial).

### The Normative Ladder

**Values** are a culture's abstract standards of what is good and desirable (freedom, achievement, family honor); **beliefs** are what a culture holds to be true; **norms** are the enforceable rules translating values into behavior. Norms come in grades of seriousness:

| Norm type | Violation feels... | Example | Typical sanction |
|-----------|--------------------|---------|------------------|
| **Folkway** | Rude, odd | Facing backwards in an elevator | Stares, mild disapproval |
| **More** (MOR-ay) | Immoral | Adultery, cheating on an exam | Serious condemnation, ostracism |
| **Taboo** | Unthinkable, revolting | Incest, cannibalism | Revulsion, expulsion, criminalization |
| **Law** | Illegal (formalized norm) | Theft | State-administered punishment |`
    },
    {
      id: 'cult1-intro-2',
      type: 'text' as const,
      content: `### Sanctions — How Norms Are Enforced

**Sanctions** enforce norms: positive (rewards) or negative (punishments), formal (administered by institutions — diplomas, fines) or informal (administered by anyone — smiles, gossip). A police ticket is a formal negative sanction; an eye-roll is an informal negative one.

### Language — Culture's Operating System

Language transmits culture across generations and, per the **Sapir-Whorf hypothesis** (linguistic relativity), the categories of one's language INFLUENCE habitual thought and perception. The MCAT expects the weak version (language shapes and nudges cognition), not the discredited strong version (language rigidly determines what can be thought).

### Cultures Within and Against

- **Subculture**: a group with distinctive norms and values coexisting inside the dominant culture (medical students, gamers, immigrant enclaves).
- **Counterculture**: a group whose norms and values actively OPPOSE the dominant culture's (militant separatists, 1960s communes).
- **Assimilation**: minority group absorbs the dominant culture, shedding distinctiveness; **multiculturalism** endorses coexisting distinct cultures; **amalgamation** melts groups into a genuinely new blend. A "melting pot" describes amalgamation; a "salad bowl" describes multiculturalism.

### Judging Across Cultures

- **Ethnocentrism**: evaluating other cultures by the standards of your own — usually finding them inferior. Functional for in-group cohesion; corrosive for intergroup relations and for science (it biases observation).
- **Cultural relativism**: methodological stance of understanding practices within THEIR OWN cultural context before judging. It is a research discipline, not a claim that all practices are morally equal.
- **Culture shock**: disorientation when immersed in an unfamiliar culture — the subjective experience of losing one's taken-for-granted norms.

### Culture in Motion

- **Innovation** (discovery + invention), **diffusion** (spread of cultural elements between groups), and **globalization** (worldwide integration accelerating diffusion) change cultures.
- **Culture lag** (Ogburn): material culture changes FASTER than nonmaterial culture — technology arrives before the norms for using it (gene editing exists; consensus ethics for it does not). The mismatch is a reliable exam scenario.`
    },
    {
      id: 'cult1-quiz1',
      type: 'multiple-choice' as const,
      content: `**Culture, Norms & Cultural Dynamics** 🎯`,
      exercise: {
        questions: [
          {
            question: `Wearing pajamas to a formal lecture draws amused glances; falsifying research data ends careers and triggers institutional investigation. In normative terms, the first act violates a ______ while the second violates a ______.`,
            options: [`taboo; folkway`, `more; folkway`, `law; taboo`, `folkway; more`],
            correctAnswer: 3,
            yield: 'HIGH',
            explanation: `Norm grades are read off the reaction: mild amusement marks a folkway (etiquette-level rule), while moral outrage plus institutional punishment marks a more — here one that institutions also formally sanction. Data falsification is not generally a taboo (taboos provoke visceral revulsion at the very thought, like incest) nor typically a criminal law matter, and pajamas break no law.`
          },
          {
            question: `A society develops inexpensive facial-recognition cameras years before any shared norms about consent, privacy, or acceptable use develop; conflict over the devices surges. Ogburn would call this period:`,
            options: [`Cultural relativism`, `Culture lag`, `Culture shock in a society`, `Counterculture formation`],
            correctAnswer: 1,
            yield: 'HIGH',
            explanation: `Culture lag is precisely this asymmetry: material culture (technology) changes quickly while the nonmaterial culture regulating it — norms, laws, ethics — adapts slowly, and the gap produces social conflict. Culture shock is an individual's disorientation in an unfamiliar culture, relativism is a methodological stance, and no oppositional group is described.`
          },
          {
            question: `A study finds that speakers of a language with obligatory grammatical marking of cardinal directions (rather than left/right) perform far better at dead-reckoning navigation, though they remain fully capable of learning left/right concepts. This finding best supports:`,
            options: [`The weak (relativist) Sapir-Whorf hypothesis`, `The strong (determinist) Sapir-Whorf hypothesis`, `Ethnocentrism in the researchers' task design`, `The claim that language is material culture`],
            correctAnswer: 0,
            yield: 'HIGH',
            explanation: `Enhanced habitual performance shows language INFLUENCES cognition (weak version); the speakers' preserved ability to learn left/right concepts directly refutes determinism (strong version), which would predict such concepts are unthinkable for them. Language is a paradigm case of nonmaterial culture, and no cross-cultural value judgment by the researchers appears.`
          }
        ]
      }
    },
    {
      id: 'cult1-worked',
      type: 'text' as const,
      content: `### Worked Example — Classifying Culture Under Pressure

**Problem 1.** An anthropology team's field notes from a fishing village: "Villagers consider it disgraceful — though not criminal — for an able adult to refuse a share of a rescue expedition; two men who declined last year are still excluded from communal feasts."

- **(a)** Is the rescue rule a folkway, a more, a taboo or a law?
- **(b)** What kind of sanction is the exclusion from communal feasts?
- **(c)** Which feature of the note settles the grade of the norm?

**(a) The norm.** A **more**, not a folkway: refusing draws moral condemnation and durable exclusion, yet no formal law is involved.

**(b) The sanction.** A strong **informal negative** sanction: it is a punishment, and it is administered by fellow villagers rather than by an institution.

**(c) The criterion.** The REACTION to violation, not the topic of the rule. Moral condemnation plus lasting exclusion marks a more; stares and mild disapproval would have marked a folkway.

**Problem 2.** From the same field notes: "Outboard motors arrived eight years ago and every boat now has one, but disputes over who may fish which waters are still argued under rules written for paddled canoes; conflicts have tripled."

- **(a)** Which component of the village's culture changed first, material or nonmaterial?
- **(b)** What is this mismatch called, and whose concept is it?
- **(c)** Which detail in the note is the measurable consequence an exam question would ask about?

**(a) What moved first.** Material culture: the motors. The nonmaterial culture, the norms allocating fishing waters, still fits paddled canoes.

**(b) The name.** Textbook **culture lag** (Ogburn): material culture outruns the nonmaterial culture that regulates it.

**(c) The consequence.** The tripled disputes. The gap between new technology and old allocation norms itself generates the conflict.`
    },
    {
      id: 'cult1-quiz1-2',
      type: 'multiple-choice' as const,
      content: `**Quick check: Worked Example: Classifying Culture Under Pressure** 🎯`,
      exercise: {
        questions: [
          {
            question: `Group A maintains distinctive religious dress and dietary rules while participating fully in national schools, employment, and politics. Group B arms itself, rejects the legitimacy of the state, and works to replace the constitutional order. Sociologically:`,
            options: [`Both are countercultures, since both differ`, `A is a counterculture; B is a subculture`, `A is a subculture; B is a counterculture`, `Both are subcultures, since both share norms`],
            correctAnswer: 2,
            yield: 'HIGH',
            explanation: `The subculture/counterculture line is drawn at OPPOSITION, not distinctiveness: Group A layers distinctive practices atop participation in dominant institutions, while Group B's defining norms reject and seek to overturn the dominant order. Difference alone never makes a counterculture — that is the trap in calling both groups countercultures.`
          },
          {
            question: `A medical researcher initially dismisses a community's postpartum food restrictions as "ignorant superstition," then is instructed to instead document the practice's origins, internal logic, and effects before drawing conclusions. The instruction converts which stance into which?`,
            options: [`Culture shock into full assimilation`, `Multiculturalism into amalgamation`, `Cultural relativism into ethnocentrism`, `Ethnocentrism into cultural relativism`],
            correctAnswer: 3,
            yield: 'ULTRA_HIGH',
            explanation: `Judging the practice by the researcher's own culture's standards — and finding it deficient — is ethnocentrism; suspending that judgment to understand the practice within its own context is cultural relativism functioning as research method. The instruction does not require endorsing the practice, which is why relativism is compatible with later evidence-based health recommendations.`
          }
        ]
      }
    },
    {
      id: 'cult1-worked-2',
      type: 'text' as const,
      content: `**Problem 3.** From the same field notes: "A junior researcher wrote that the villagers' food-sharing rules are 'primitive and inefficient compared to proper markets.' The team lead struck the sentence and asked her to first document what the sharing rules accomplish within village life."

- **(a)** What stance does the junior researcher's sentence show?
- **(b)** What stance does the team lead's instruction require?
- **(c)** Does the instruction commit the team to judging the sharing rules morally acceptable?

**(a) The junior researcher.** **Ethnocentrism**: she judges the sharing rules by the standards of her own culture's markets and finds them inferior.

**(b) The team lead.** **Cultural relativism** as a METHOD: the practice must be understood within its own context before anyone judges it.

**(c) No verdict.** The lead issued no moral verdict. Relativism here is a discipline of observation, which is why it belongs in a scientific protocol.

**Problem 4.** From the same field notes: "Teenagers who study in the mainland city return wearing city clothes and using city slang, but still attend net-mending circles; villagers call them 'the city kids' with a mix of pride and teasing."

- **(a)** Do the city kids form a subculture or a counterculture?
- **(b)** What would they have to do to belong in the other category?
- **(c)** What kind of criterion settled every classification in Problems 1–4?

**(a) The group.** A **subculture**: city-schooled youth with distinctive dress and slang who remain integrated, since they still mend nets.

**(b) The line.** If the returning students organized to abolish communal fishing rights, THAT would be a counterculture: the line is active opposition to dominant norms, not mere distinctiveness.

**(c) Strategy transfer.** A functional one: how violations are punished, which culture component moved first, whose standards judge, whether difference opposes or coexists. Memorized definitions without these criteria are what wrong answers exploit.`
    },
    {
      id: 'cult1-summary',
      type: 'text' as const,
      content: `### Key Takeaways — Part 1

- **Two kinds of culture.** Material culture is objects; nonmaterial is language, beliefs, values and norms (a ring vs. its meaning).
- **Grade norms by reaction.** Folkways draw stares, mores condemnation, taboos revulsion; sanctions are formal/informal and positive/negative.
- **Ethnocentrism vs. relativism.** Ethnocentrism judges by your own culture's standards; relativism first understands a practice in context.
- **Culture lag.** Material culture changes faster than nonmaterial culture (Ogburn), and the mismatch generates conflict.

**Common traps**

- **Strong Sapir-Whorf.** On the MCAT, language shapes habitual thought; it does not rigidly determine what can be thought.
- **Distinct means counterculture.** Distinctiveness alone makes a subculture; only active opposition to dominant norms is a counterculture.
- **Relativism as approval.** Cultural relativism is a research method, not a claim that all practices are morally equal.
- **Mixing up the metaphors.** A melting pot is amalgamation, not assimilation into the dominant culture; a salad bowl is multiculturalism.`
    }
  ]
};
