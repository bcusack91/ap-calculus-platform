export const mcatSocioCulturePart3Data = {
  topicSlug: 'mcat-sociology-culture-socialization-mcat',
  sections: [
    {
      id: 'cult3-intro',
      type: 'text' as const,
      content: `# Culture & Socialization — Deep Dive

**Part 3 of 4 — Deviance, Stigma & Social Control**

### Deviance Is Relative — That IS the Theory

**Deviance** is any violation of a group's norms — from elevator etiquette to homicide.

Three relativities organize every exam question: deviance varies by CULTURE, by SITUATION (killing in war vs. peace), and by WHO does the act and who is watching. Nothing is deviant in itself; deviance is a relationship between an act and an audience's norms. **Crime** is the subset of deviance a state formally outlaws.

### Durkheim's Provocation — Deviance Is Functional

A society of saints would still find deviants, because deviance does work: it **clarifies moral boundaries** (public reactions teach the rules), **builds solidarity** (nothing unites like a shared villain), and **drives social change** (yesterday's deviant civil-rights sit-in is today's honored history). Function, not approval — the claim is about consequences for the system.

### Strain Theory — Merton's Grid

When a culture preaches goals (wealth, success) but the structure denies some groups the legitimate MEANS, the goal-means gap ("strain") produces patterned adaptations:

| Adaptation | Cultural goals | Legitimate means | Profile |
|------------|---------------|------------------|---------|
| Conformity | Accept | Accept | Keep striving legitimately |
| **Innovation** | Accept | REJECT | The classic criminal: wants the wealth, invents illegitimate routes |
| Ritualism | Reject (gives up on goals) | Accept | Goes through the motions — the rule-bound clerk who stopped aiming |
| Retreatism | Reject | Reject | Drops out entirely |
| Rebellion | REPLACE | REPLACE | New goals, new means — revolutionaries |

Innovation is the tested star: deviance here is caused by SHARED values plus BLOCKED opportunity, not deviant values.`
    },
    {
      id: 'cult3-quiz1',
      type: 'multiple-choice' as const,
      content: `**Deviance & Social Control** 🎯`,
      exercise: {
        questions: [
          {
            question: `An accountant who long ago stopped believing she will ever be promoted nonetheless follows every procedure meticulously, year after year. In Merton's typology she is a(n):`,
            options: [`Innovator`, `Retreatist`, `Ritualist`, `Rebel`],
            correctAnswer: 2,
            yield: 'HIGH',
            explanation: `Ritualism is the adaptation that gives up on the success goals while clinging to the approved means — rule-following emptied of ambition. Innovation is the reverse (goals kept, means abandoned), retreatism rejects both, and rebellion replaces both with alternatives. Classify by the two axes separately: goals abandoned, means kept = ritualist.`
          },
          {
            question: `Durkheim's claim that deviance is "functional" is best supported by which observation?`,
            options: [`A scandal re-teaches the rules and boosts cohesion`, `Crime rates rise whenever policing declines sharply`, `Deviants report higher wellbeing than conformists`, `Most deviant acts go undetected by authorities`],
            correctAnswer: 0,
            yield: 'MEDIUM',
            explanation: `Durkheim's functions of deviance are boundary clarification (the reaction announces the norms) and solidarity (shared condemnation binds the group) — precisely what a scandal's aftermath displays; his third function is deviance as an engine of change. The other options describe enforcement effects, individual outcomes, and detection rates, none of which speaks to system-level functions.`
          }
        ]
      }
    },
    {
      id: 'cult3-intro-2',
      type: 'text' as const,
      content: `### Learning and Bonding Theories

- **Differential association** (Sutherland): deviance is LEARNED in intimate groups — techniques and, crucially, definitions favorable to violation. You become deviant when favorable definitions outweigh unfavorable ones. Prediction: deviant peers precede deviant acts.
- **Social control theory** (Hirschi): everyone would deviate; the question is why most DON'T. Answer: bonds — attachment (to people), commitment (stakes in conformity), involvement (time occupied), belief (norm endorsement). Weak bonds, not deviant learning, predict deviance. Note the inverted question — the exam contrasts it with Sutherland directly.

### Labeling Theory — Deviance as a Career

The interactionist entry: no act is deviant until labeled, and the LABEL itself has causal power.

- **Primary deviance**: initial norm-breaking, minor, un-labeled, no identity change (most people's shoplifted candy bar).
- **Secondary deviance**: deviance committed AS A RESULT of being labeled — the label reorganizes opportunities (expulsion, records, exclusion) and self-concept until deviance becomes a **master status** overriding all other statuses.
- **Stigma** (Goffman): a deeply discrediting attribute reducing the person "from whole to tainted." Stigma management (concealment, passing, disclosure timing) shapes the lives of the labeled far beyond any original act.

<!-- yield:low -->
- Goffman sorted stigma into three types: physical (bodily), moral (character), and group-based ("tribal": race, religion, nationality).
<!-- /yield -->

- Who gets labeled is patterned by power — connecting labeling theory to conflict theory: the same act draws different labels by class and race.

### Formal Social Control

- **Sanction architecture** (from Part 1) scales up into policing, courts, prisons. Justifications for punishment: deterrence (specific = this offender; general = the watching public), retribution, incapacitation, rehabilitation.
- **Recidivism** — relapse into crime after punishment — is the empirical stress test: high recidivism is exactly what labeling theory predicts when punishment amplifies stigma and blocks reintegration, and what deterrence theory must explain away.`
    },
    {
      id: 'cult3-quiz1-2',
      type: 'multiple-choice' as const,
      content: `**Quick check: Learning and Bonding Theories** 🎯`,
      exercise: {
        questions: [
          {
            question: `Two theories both predict that adolescents with delinquent friends offend more. Sutherland's differential association differs from Hirschi's control theory in that Sutherland attributes the offending to:`,
            options: [`The absence of attachment to conventional adults`, `Weak commitment and stakes in conventional conformity`, `An innate impulse to deviate that friends fail to restrain`, `Definitions favorable to deviance learned from peers`],
            correctAnswer: 3,
            yield: 'HIGH',
            explanation: `Sutherland's mechanism is positive transmission: intimate groups teach the how (techniques) and the why-it-is-acceptable (favorable definitions), and deviance follows when favorable definitions predominate. Hirschi's mechanism is the ABSENCE of bonds (attachment, commitment, involvement, belief) restraining a motivation he treats as universal — missing attachment, weak commitment, and an unrestrained innate impulse belong to the control-theory family, with the innate impulse stating its premise.`
          },
          {
            question: `A college student caught with a fake ID (an isolated, unremarked act) versus a student whose fake-ID arrest goes viral, who is then barred from campus jobs, and who subsequently builds an identity around rule-breaking: labeling theory calls these, respectively:`,
            options: [`Stigma and a master status shift`, `Primary and secondary deviance`, `Merton's innovation and rebellion`, `Folkway violation and taboo violation`],
            correctAnswer: 1,
            yield: 'HIGH',
            explanation: `Primary deviance is initial, minor, un-labeled norm-breaking with no identity consequence; secondary deviance is the further deviance generated by the labeling process itself, as closed opportunities and a spoiled identity make the label self-fulfilling. Master status and stigma are components of HOW the label works, not the names of the two stages; Merton's terms concern goal-means adaptations.`
          }
        ]
      }
    },
    {
      id: 'cult3-worked',
      type: 'text' as const,
      content: `### Worked Example — Four Theories, One Delinquent

**Problem 1.** A longitudinal study follows Marcus, arrested at 15 for selling stolen electronics. One researcher reports: "Marcus's selling techniques, supplier contacts, and his saying that 'insurance covers it so nobody's hurt' were all acquired from two older cousins over months of daily contact."

- **(a)** Which theory of deviance does this finding support?
- **(b)** What two kinds of content did Marcus acquire, and what kind of content is "nobody's hurt"?
- **(c)** Which detail shows how often and how closely Marcus was exposed?

**(a) The theory.** **Differential association** (Sutherland): deviance is LEARNED through transmission in intimate groups.

**(b) What was learned.** Techniques (selling methods, supplier contacts) AND definitions. "Insurance covers it so nobody's hurt" is a neutralizing definition, one favorable to violation.

**(c) The dosage.** "Months of daily contact" with two older cousins mirrors Sutherland's frequency, duration and intensity variables: the more often, the longer and the closer the contact, the stronger the learning.

**Problem 2.** A second researcher on the Marcus study reports: "Before the arrest, Marcus was failing school, had no adult he felt close to, no activities, and said rules 'never made sense to me.'"

- **(a)** Which theory of deviance does this finding support?
- **(b)** Which conventional tie does each detail show to be missing?
- **(c)** Does this theory need a positive cause of deviance?
- **(d)** How do you tell this finding apart from the one in Problem 1, since both involve close relationships and family?

**(a) The theory.** **Social control theory** (Hirschi): weak bonds, not deviant learning, predict deviance.

**(b) The bonds.** Hirschi's four bonds all read as absent: attachment (no close adult), commitment (failing school, so no stakes), involvement (no activities), belief (rules "never made sense").

**(c) No positive cause.** None at all, only missing restraints. Hirschi assumes everyone would deviate and asks why most people DON'T.

**(d) Discrimination drill.** Sutherland says deviance is LEARNED (a positive acquisition); Hirschi says it is UNRESTRAINED (a failure of bonds). Ask: does the evidence show transmission of deviant content, or absence of conventional ties?`
    },
    {
      id: 'cult3-quiz1-3',
      type: 'multiple-choice' as const,
      content: `**Quick check: Worked Example: Four Theories, One Delinquent** 🎯`,
      exercise: {
        questions: [
          {
            question: `A program lets first-time offenders complete restitution privately, with records sealed and no public disclosure — and their reoffending falls sharply relative to matched offenders processed publicly. This outcome most directly supports which theory's core prediction?`,
            options: [`Strain theory, because restitution restores legitimate means`, `Differential association, as offenders avoided deviant peers`, `General deterrence, as the public learned the consequences`, `Labeling theory, because withholding the label prevents stigma`],
            correctAnswer: 3,
            yield: 'HIGH',
            explanation: `The manipulated variable is the LABEL'S publicity, holding the offense constant; reduced reoffending when the label is withheld is labeling theory's signature prediction, since stigma and blocked reintegration are what convert primary into secondary deviance. Nothing changed in goal-means structure or peer exposure, and general deterrence would if anything suffer from concealment.`
          },
          {
            question: `A study finds that teens who spend most after-school hours in organized sports and clubs commit fewer offenses, whatever their friends do. Which of Hirschi's bonds does this most directly support?`,
            options: [`Attachment`, `Commitment`, `Belief`, `Involvement`],
            correctAnswer: 3,
            yield: 'HIGH',
            explanation: `Involvement is the bond of time spent in conventional activities, which leaves less opportunity for deviance. Attachment is closeness to others such as parents, commitment is a stake in conventional goals such as school success, and belief is acceptance of the rules. The finding holds regardless of friends, so it is not about deviant learning either.`
          }
        ]
      }
    },
    {
      id: 'cult3-worked-2',
      type: 'text' as const,
      content: `**Problem 3.** A third researcher on the Marcus study reports: "Marcus fully endorses conventional success — he wants a house, a business, 'the whole dream' — but his neighborhood's schools rarely place students in college or stable jobs."

- **(a)** Which theory of deviance does this finding support?
- **(b)** Which goals and which means does Marcus accept, and what is that combination called?
- **(c)** Does this theory trace Marcus's offending to deviant values?

**(a) The theory.** **Strain theory** (Merton): a gap between the culture's goals and the legitimate means available produces deviance.

**(b) The adaptation.** He embraces the conventional GOALS, but with the legitimate MEANS structurally blocked he turns to illegitimate routes. Goals accepted, means rejected is **innovation**.

**(c) Shared values.** No. The tell is that the researcher documents Marcus's mainstream values; his deviance flows from the goal-means gap, not from deviant values.

**Problem 4.** A fourth researcher on the Marcus study reports: "After the arrest was publicized, Marcus was expelled, legitimate employers stopped responding, adults introduced him as 'the criminal kid,' and his offending — previously occasional — became his main activity and identity."

- **(a)** Which theory of deviance does this finding support?
- **(b)** What was Marcus's offending before the arrest, and what did it become after?
- **(c)** Which way does the causal arrow run?
- **(d)** How do this finding and the one in Problem 3 divide up Marcus's offending?

**(a) The theory.** **Labeling theory**: no act is deviant until labeled, and the label itself has causal power.

**(b) Primary to secondary.** Occasional offending was primary deviance. The public label transformed it: expulsion and hiring exclusion closed legitimate doors, "the criminal kid" became a master status, and offending reorganized into identity, which is secondary deviance.

**(c) The arrow.** From the societal REACTION to escalated deviance, the theory's defining claim.

**(d) Timing.** Strain and labeling separate on timing: strain explains the FIRST offense; labeling explains the ESCALATION after the reaction.`
    },
    {
      id: 'cult3-summary',
      type: 'text' as const,
      content: `### Key Takeaways — Part 3

- **Deviance is relative.** Deviance varies by culture, situation and actor; crime is the deviance a state formally outlaws.
- **Durkheim's functions.** Deviance clarifies moral boundaries, builds solidarity and drives social change.
- **Merton's strain grid.** Classify by goals and means separately; innovation keeps the goals but rejects legitimate means.
- **Labeling theory.** The societal reaction turns minor primary deviance into secondary deviance and a master status.

**Common traps**

- **Sutherland vs. Hirschi.** Learned techniques and favorable definitions are differential association; missing bonds are control theory.
- **Innovators' values.** Innovators share mainstream goals; blocked opportunity, not deviant values, drives their deviance.
- **Ritualist vs. retreatist.** A ritualist gives up the goals but keeps the means; a retreatist rejects both.
- **"Functional" as approval.** Durkheim's claim is about consequences for the social system, not approval of the deviance.`
    }
  ]
};
