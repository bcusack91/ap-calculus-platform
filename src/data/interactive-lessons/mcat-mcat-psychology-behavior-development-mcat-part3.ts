export const mcatPsychDevPart3Data = {
  topicSlug: 'mcat-psychology-behavior-development-mcat',
  sections: [
    {
      id: 'dev3-intro',
      type: 'text' as const,
      content: `# Development

**Part 3 of 4 — Erikson, Kohlberg & Identity Across the Lifespan**

### Erikson's Eight Psychosocial Crises (each age has a conflict; both outcomes matter)

| Age | Crisis | Favorable resolution |
|-----|--------|----------------------|
| Infancy (0-1) | **Trust vs. mistrust** | The world is dependable |
| Toddler (1-3) | **Autonomy vs. shame/doubt** | "I can do it myself" |
| Preschool (3-6) | **Initiative vs. guilt** | Plans and undertakes activities |
| School age (6-12) | **Industry vs. inferiority** | Mastery and competence at school and with peers |
| Adolescence | **Identity vs. role confusion** | A coherent self across roles |
| Young adult | **Intimacy vs. isolation** | Deep bonds, which require a formed identity first |
| Middle adult | **Generativity vs. stagnation** | Investing in the next generation |
| Late adult | **Integrity vs. despair** | Accepting the life lived |`
    },
    {
      id: 'dev3-intro-2',
      type: 'text' as const,
      content: `<!-- yield:low -->
- Erikson named a "virtue" for each favorable resolution, in order: hope, will, purpose, competence, fidelity, love, care, wisdom.
<!-- /yield -->

MCAT tactic: identify the character's approximate age AND the described struggle; distractors offer the adjacent stages.

### Kohlberg's Moral Reasoning (score the REASONING, never the verdict)

Heinz dilemma responses are staged by their justification:

- **Preconventional** (self-interest): Stage 1 — avoid punishment; Stage 2 — instrumental exchange ("what's in it for me")
- **Conventional** (social order): Stage 3 — approval, good-boy/good-girl; Stage 4 — law and order, duty upholds society
- **Postconventional** (principle): Stage 5 — social contract, laws are revisable agreements; Stage 6 — universal ethical principles that can override law

Either verdict ("steal" or "don't steal") can be argued at ANY stage — items that classify by conclusion are traps. **Gilligan's critique**: the scheme privileges a justice orientation; an ethic of care is an alternative moral voice, not a lower stage.

### Adolescence: Identity Work

- **Marcia's identity statuses** (two axes: exploration × commitment): **diffusion** — no exploration, no commitment; **foreclosure** — commitment WITHOUT exploration (adopting parents' plan wholesale); **moratorium** — active exploration, commitment pending; **achievement** — commitment following genuine exploration
- **Adolescent egocentrism** (Elkind): **imaginary audience** (everyone is watching me) and **personal fable** (my experience is unique; risks don't apply to me — the invulnerability belief behind risk-taking, compounded by still-maturing prefrontal control against an earlier-maturing reward system)

### Adulthood & Aging (the positive-picture findings)

- **Socioemotional selectivity** (Carstensen): as time horizons shrink, motivation shifts from information-seeking to emotionally meaningful ties; networks get smaller *and more satisfying* by choice
- **Positivity effect**: older adults preferentially attend to and remember positive material
- Fluid abilities and recall decline with age; crystallized knowledge and recognition hold. Normal aging is NOT dementia
- Erikson's last crises (generativity, then integrity) frame midlife mentoring and late-life review`
    },
    {
      id: 'dev3-quiz1',
      type: 'multiple-choice' as const,
      content: `**Psychosocial Stages, Moral Reasoning & Identity** 🎯`,
      exercise: {
        questions: [
          {
            question: `A 16-year-old cycles through bands, clubs, political causes, and possible careers, telling her parents she is "figuring out who I actually am." Erikson locates her central developmental task as:`,
            options: [`Industry versus inferiority`, `Intimacy versus isolation`, `Generativity versus stagnation`, `Identity versus role confusion`],
            correctAnswer: 3,
            yield: 'ULTRA_HIGH',
            explanation: `Adolescence in Erikson's scheme centers on constructing a coherent identity across roles; her deliberate sampling of selves is that crisis in action (and, in Marcia's terms, moratorium). Industry precedes it in the school years, and intimacy — which Erikson argued REQUIRES a settled identity — is the young-adult crisis that follows.`
          },
          {
            question: `Two employees discuss whether to report a coworker who padded his expense account. One says yes, "because if nobody followed company rules, the whole place would fall apart"; the other says no, "because he covered for me last month, so I owe him one." Kohlberg would score them as:`,
            options: [`Both conventional, since both cite an obligation`, `Stage 4 and Stage 2, respectively`, `Stage 3 and Stage 5, respectively`, `Unscorable, since their verdicts differ`],
            correctAnswer: 1,
            yield: 'HIGH',
            explanation: `Justification is everything: keeping rules because the organization depends on them is Stage 4 law-and-order (conventional); repaying a favor is Stage 2 instrumental exchange (preconventional). The obligations they cite differ in kind, so "both conventional" misreads the second, and "Stage 3 and Stage 5" mistakes rule-keeping for approval-seeking and a traded favor for a social contract. Opposite verdicts are fully scorable — any conclusion can be argued at any stage, which is precisely why conclusion-based options are traps.`
          },
          {
            question: `A college freshman announces he will be a cardiologist "because everyone in my family is one — I've never really considered anything else," and reports no distress about the choice. Marcia's identity-status framework classifies him as:`,
            options: [`Foreclosure, since he adopted his family's choice`, `Identity diffusion, since he reports no distress`, `Moratorium, since he is still a freshman`, `Identity achievement, since he has firmly committed`],
            correctAnswer: 0,
            yield: 'MEDIUM',
            explanation: `Marcia crosses exploration with commitment: this student is fully committed but the commitment was inherited, never examined — foreclosure. Diffusion lacks both exploration and commitment; moratorium is exploration without yet committing; achievement requires commitment FOLLOWING genuine exploration. Foreclosed identities are stable until challenged, then brittle.`
          }
        ]
      }
    },
    {
      id: 'dev3-worked',
      type: 'text' as const,
      content: `### Worked Example — A Moral-Reasoning Study, Fully Read

**Problem 1.** Researchers present the Heinz dilemma to 90 participants (ages 10, 16, 30). Response A: "He shouldn't steal — he'll be jailed." Response B: "He should steal — the right to life is a universal principle that outranks property law, though he should accept the legal consequences."

- **(a)** At which Kohlberg stage does Response A reason?
- **(b)** At which level does Response B reason, and which detail marks it?
- **(c)** A third participant says: "He should steal — otherwise his wife's family will punish him." At which stage, and what does the comparison with A show?

**(a) Response A.** Stage 1, preconventional: the only reason given is avoiding punishment.

**(b) Response B.** Stage 5/6, postconventional: a universal principle (the right to life) is ranked above the law. The tell is breaking the law while accepting its punishment: the speaker respects the legal system yet holds a principle above it.

**(c) Verdicts carry no stage.** Stage 1 again: the same reason as A, avoiding punishment, leads to the opposite verdict. Either verdict can be argued at any stage, so only the justification carries stage information.

**Problem 2.** In the same study, female participants more often justify choices by preserving relationships, and their average stage scores come out lower. One argues Heinz should NOT steal because his wife's care network would collapse if he were imprisoned.

- **(a)** How does Kohlberg's scheme score this response?
- **(b)** How would Gilligan read the same response?
- **(c)** What does the gender difference in scores reveal?

**(a) Kohlberg.** The justification is preserving a relationship, so the original scoring files it as conventional Stage 3 — below law-and-order reasoning and the postconventional principle stages.

**(b) Gilligan.** The response expresses a mature ethic of care, an alternative moral voice rather than a lower stage. Recognizing that the SAME response scores differently under the two frameworks is the passage's payoff.

**(c) A scoring bias.** This is Gilligan's exact objection: a scheme built on justice reasoning files care-based justifications at Stage 3 — a bias in the scoring's orientation, not a female deficit.`
    },
    {
      id: 'dev3-quiz1-2',
      type: 'multiple-choice' as const,
      content: `**Quick check: Worked Example: A Moral-Reasoning Study, Fully Read** 🎯`,
      exercise: {
        questions: [
          {
            question: `An infant whose caregivers respond promptly and predictably to distress comes to treat new situations and people as fundamentally safe. Erikson would say the infant has favorably resolved:`,
            options: [`Autonomy versus shame and doubt in toddlerhood`, `Trust versus mistrust, the first crisis`, `Initiative versus guilt in the preschool years`, `Integrity versus despair in late adulthood`],
            correctAnswer: 1,
            yield: 'HIGH',
            explanation: `The first psychosocial crisis (birth to ~1 year) turns on whether care is reliable enough to ground basic trust — Erikson's psychosocial parallel to secure attachment. Autonomy is the toddler crisis (self-control, choice), initiative the preschool crisis, and integrity belongs to late life.`
          },
          {
            question: `A 17-year-old texts while driving, explaining that crashes "happen to other people — I know what I'm doing." Elkind's account of adolescent egocentrism labels this belief, and its standard developmental explanation, as:`,
            options: [`The imaginary audience, caused by conventional moral reasoning`, `Identity diffusion, caused by authoritarian parenting practices`, `Concrete operational thought, caused by early prefrontal maturation`, `The personal fable, linked to a lagging prefrontal control system`],
            correctAnswer: 3,
            yield: 'MEDIUM',
            explanation: `Believing one's own experience is so special that ordinary risks do not apply is the personal fable, the component of adolescent egocentrism tied to risk-taking. The imaginary audience is the separate belief that everyone is watching and judging. The neurodevelopmental account — limbic reward maturing ahead of prefrontal control — is the standard biological complement.`
          }
        ]
      }
    },
    {
      id: 'dev3-worked-2',
      type: 'text' as const,
      content: `**Problem 3.** Two more responses from the same study. Response C: "He should steal — a good husband is expected to protect his family, and people would think badly of him otherwise." Response D: "He shouldn't steal — if everyone broke laws whenever they had a reason, society couldn't function."

- **(a)** At which stage does Response C reason?
- **(b)** At which stage does Response D reason?
- **(c)** Both are conventional. What separates them?

**(a) Response C.** Stage 3, conventional: the reason is meeting role expectations and winning others' approval ("a good husband", "people would think badly").

**(b) Response D.** Stage 4, conventional: law and order — laws must be upheld because society depends on them.

**(c) Approval vs. order.** Stage 3 looks to the expectations and approval of particular people; Stage 4 looks to keeping the whole social system running through its laws and duties.

**Problem 4.** In the same study, stage scores shift upward with age, but many 30-year-olds remain at Stage 4. Cross-cultural replications find Stage 5-6 responses rare outside formally schooled populations.

- **(a)** Which of Kohlberg's claims does the upward drift support?
- **(b)** What does the Stage 4 plateau among adults show?
- **(c)** How should the rarity of postconventional scores in unschooled populations be read?

**(a) The sequence.** Upward drift with age is consistent with an invariant SEQUENCE of stages (showing it directly takes longitudinal data, since these are three different age groups).

**(b) Not universal endpoints.** Many adults never move past Stage 4, so the top stages are not universal endpoints — Kohlberg himself conceded Stage 6 is rare. Sequence and universality claims are separable; the data support the first more than the second.

**(c) A measurement question.** The scoring may privilege Western, verbal, principle-citing argument styles — a measurement-validity issue — rather than showing that whole cultures reason "lower."`
    },
    {
      id: 'dev3-summary',
      type: 'text' as const,
      content: `### Key Takeaways — Part 3

- **Erikson's ladder.** Trust, autonomy, initiative, industry, identity, intimacy, generativity, integrity: match age and struggle.
- **Score the reasoning.** Punishment or exchange is preconventional, approval or law conventional, principle postconventional.
- **Marcia's grid.** Exploration × commitment: diffusion (neither), foreclosure, moratorium (exploring), achievement (both).
- **Teens and older adults.** Teens show imaginary audience and personal fable; older adults keep smaller, warmer networks by choice.

**Common traps**

- **Classifying by verdict.** Either verdict can be argued at any Kohlberg stage; only the justification sets the stage.
- **Adjacent Erikson crises.** Distractors offer the neighboring stage; intimacy is young-adult and needs a formed identity first.
- **Foreclosure as achievement.** Firm commitment without exploration is foreclosure; achievement requires exploring first.
- **Care as a lower stage.** For Gilligan, care-based reasoning is a different moral voice, not Stage 3 immaturity.

<!-- yield:low -->
**Low-yield extras**

- Erikson's named virtues for the eight favorable resolutions (hope, will, purpose, competence, fidelity, love, care, wisdom)
<!-- /yield -->`
    }
  ]
};
