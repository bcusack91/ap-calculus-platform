export const mcatSocioInteractionOrgsPart2Data = {
  topicSlug: 'mcat-sociology-interaction-organizations-mcat',
  sections: [
    {
      id: 'grp4-intro',
      type: 'text' as const,
      content: `# Social Interaction, Organizations & Discrimination

**Part 2 of 2 — MCAT Integration: Prejudice, Discrimination & Reading Interaction Experiments**

### The Tripartite Distinction the Exam Never Stops Testing

| Component | Nature | Definition |
|-----------|--------|------------|
| **Stereotype** | Cognitive (belief) | Overgeneralized belief about a group's attributes |
| **Prejudice** | Affective (attitude) | Evaluative feeling — usually negative — toward people BECAUSE of group membership |
| **Discrimination** | Behavioral (action) | Differential TREATMENT based on group membership |

They dissociate, and the dissociations are the questions: a landlord who privately harbors prejudice but rents to everyone (prejudice without discrimination); a hiring algorithm that never "feels" anything yet filters out one group's zip codes (discrimination without prejudice).

Merton's classic grid — all four combinations of prejudiced/unprejudiced with discriminator/non-discriminator — exists precisely because attitude and behavior track situations, incentives, and laws, not just each other.

### Individual vs. Institutional Discrimination

- **Individual discrimination**: one actor treating people unequally.
- **Institutional discrimination**: unequal outcomes produced by an institution's ordinary rules and procedures — no bigoted individual required. Seniority systems layered on historically exclusionary hiring, school funding via local property taxes, medical algorithms calibrated on unrepresentative samples. The tell: replace every employee with unprejudiced people and the disparity PERSISTS, because it lives in the rules.

<!-- yield:low -->
- **Side-effect discrimination**: one institution's disparity feeding another's (biased arrest records used in hiring). **Past-in-present discrimination**: neutral rules amplifying historical exclusion (legacy admissions).
<!-- /yield -->`
    },
    {
      id: 'grp4-quiz1',
      type: 'multiple-choice' as const,
      content: `**Prejudice, Discrimination & Experimental Reading** 🎯`,
      exercise: {
        questions: [
          {
            question: `A rental algorithm, built with no attitudinal input, systematically rejects applicants from historically segregated zip codes, producing group-differential outcomes. A sociologist would classify this as:`,
            options: [`Institutional discrimination absent individual prejudice`, `Prejudice without discrimination, since no one intends harm`, `A stereotype, because the algorithm holds beliefs`, `Scapegoating of residents from segregated areas`],
            correctAnswer: 0,
            yield: 'HIGH',
            explanation: `The differential treatment (behavioral layer) is real and group-patterned, yet no actor holds an attitude — the pattern lives in rules and inherited geography, the defining mark of institutional discrimination, here carrying historical segregation forward through neutral-looking criteria. Prejudice without discrimination reverses the dissociation (this is discrimination WITHOUT prejudice), and algorithms hold no beliefs or displaced frustrations.`
          },
          {
            question: `A restaurant manager with no prejudice turns away customers from one group because regulars would complain; when a new law bans the practice, he complies at once. This case best supports which claim?`,
            options: [`Prejudice typically develops before discriminatory behavior`, `Behavior can track incentives and laws apart from attitudes`, `Stereotypes are behaviors rather than beliefs about groups`, `Discrimination ends mainly when prejudice is first reduced`],
            correctAnswer: 1,
            yield: 'MEDIUM',
            explanation: `The manager discriminates without prejudice and stops when the law changes, showing that attitude and behavior dissociate and that behavior follows situations, incentives and laws; this is the point of Merton's grid. Prejudice was absent, so it did not come first, and the discrimination ended with no change in attitude. Stereotypes are beliefs, not behaviors.`
          }
        ]
      }
    },
    {
      id: 'grp4-intro-2',
      type: 'text' as const,
      content: `### Where Prejudice Comes From — The Group Machinery

The group mechanisms behind prejudice assemble here:

- **In-group/out-group dynamics**: the in-group is the group one identifies with, the out-group the contrast group; minimal distinctions generate favoritism; out-groups get homogenized ("they're all alike" — out-group homogeneity).
- **Realistic conflict**: competition over scarce resources sharpens intergroup hostility; cooperation toward **superordinate goals** — goals neither group can reach alone — reduces it (the classic boys-camp field experiment sequence: competition bred hostility, mere contact failed, joint problem-solving healed).
- **Contact hypothesis**, properly stated: intergroup contact reduces prejudice ONLY under conditions — equal status within the situation, common goals, cooperation, and institutional support. Unstructured contact can backfire; the conditions are the answer, not "contact" alone.
- **Scapegoating**: frustration displaced onto low-power out-groups; prejudice rises with economic stress.
- **Stereotype threat**: awareness that one's group is negatively stereotyped creates performance-impairing anxiety on evaluative tasks — a situational effect, reversible by changing the framing, and a standard experimental passage.
- **Self-fulfilling prophecy** (the labeling-theory material in Part 3 of the culture lesson): expectations alter treatment, which elicits the expected behavior — the micro engine converting stereotype into "confirming" data.

### Reading Interaction Experiments — The Design Checklist

Interaction research is where the MCAT most often shows you an actual EXPERIMENT. Audit in order:

1. **Manipulation**: what was randomly varied? (Resume names, confederate behavior, group composition.) Random assignment is what converts a disparity into evidence of discrimination.
2. **Blinding and demand characteristics**: did subjects know what was studied? Hawthorne/observer effects and social-desirability bias (people underreport prejudice) make SELF-REPORT the weakest measure — behavioral and audit measures dominate.
3. **Confederates and deception**: staged interactions isolate the social variable; debriefing handles the ethics question stem.
4. **Operationalization**: "prejudice" measured as attitude scale vs. seating distance vs. callback rate are DIFFERENT constructs — answers that swap them are wrong. Match the conclusion to the operationalized variable.
5. **Field audit studies** (matched fictitious resumes differing only in group-signaling names): the gold standard for institutional-level discrimination because they hold qualifications constant by construction.`
    },
    {
      id: 'grp4-quiz1-2',
      type: 'multiple-choice' as const,
      content: `**Quick check: Where Prejudice Comes From: The Group Machinery** 🎯`,
      exercise: {
        questions: [
          {
            question: `At a summer camp, two boys' groups became hostile after competitive tournaments; joint pizza parties did nothing, but hostility fell sharply after the groups had to cooperate to fix the camp's failed water supply. The variable that reduced prejudice was:`,
            options: [`Repeated contact at shared meals and parties`, `Adult sanctions that punished hostile behavior`, `A shared superordinate goal requiring cooperation`, `Separating the groups to let hostility cool`],
            correctAnswer: 2,
            yield: 'HIGH',
            explanation: `The field experiment's sequence is the lesson: competition manufactured hostility, unstructured contact (parties) failed and even sparked food fights, and only superordinate goals — the broken water supply, the stuck truck — dissolved group lines by making the out-group instrumental to in-group success. Neither punishment nor separation produced the drop; cooperation did. This is also why the contact hypothesis requires cooperation and common goals, not proximity.`
          },
          {
            question: `Students from a negatively stereotyped group score worse on a test described as "diagnostic of intellectual ability" but equal to controls when the SAME test is described as a "problem-solving exercise." This pattern demonstrates:`,
            options: [`That the ability difference is real but small`, `Stereotype threat triggered by the task's framing`, `Institutional discrimination by the test-makers`, `General test anxiety unrelated to group identity`],
            correctAnswer: 1,
            yield: 'ULTRA_HIGH',
            explanation: `Identical test, different framing, different scores: the deficit cannot be ability (ability did not change between conditions) — it is produced by the evaluative situation activating the stereotype, and it vanishes when the diagnostic frame is lifted. That reversibility is the finding's signature and its practical hope. No test content or institutional rule differed between conditions, and generic test anxiety would not single out the stereotyped group.`
          }
        ]
      }
    },
    {
      id: 'grp4-worked',
      type: 'text' as const,
      content: `### Worked Example — An Audit Study Passage, Dissected

**Problem 1.** Researchers mail 5,000 fictitious resumes to real job postings, randomly assigning each a name pretested to signal Group A or Group B membership; qualifications are otherwise identical. Group B names receive 40 percent fewer callbacks.

- **(a)** Why can qualifications not explain the gap?
- **(b)** Which layer — stereotype, prejudice or discrimination — does the callback gap measure?
- **(c)** What does the gap NOT show?

**(a) Random assignment.** Names were RANDOMLY assigned to otherwise identical resumes, so the manipulation isolates group signaling.

**(b) Discrimination.** The gap is discrimination measured BEHAVIORALLY, as a callback rate.

**(c) The mechanism.** It does not show which cognitive or affective mechanism produced the gap.

**Problem 2.** In a follow-up survey, recruiters at the same firms — whose Group B applicants got 40 percent fewer callbacks — score LOW on a prejudice attitude scale, and most endorse diversity goals.

- **(a)** Does the survey disprove the audit result?
- **(b)** How could the attitude scale itself mislead?
- **(c)** How could recruiters discriminate without conscious prejudice?
- **(d)** Which cell of Merton's grid fits a recruiter with no prejudice who conforms to organizational habits?

**(a) No.** The WRONG answer will claim the survey "disproves" the audit result: behavior measured by randomized audit outranks self-reported attitude, full stop.

**(b) Social desirability.** It contaminates the attitude scale; people underreport prejudice, which makes self-report the weak measure.

**(c) Without conscious prejudice.** Implicit associations or statistical assumptions can produce discrimination with no conscious prejudice.

**(d) Unprejudiced discriminator.** Merton's label for that recruiter. The readings in (b)–(d) are compatible with one another, and all are testable.`
    },
    {
      id: 'grp4-quiz1-3',
      type: 'multiple-choice' as const,
      content: `**Quick check: Worked Example: An Audit Study Passage, Dissected** 🎯`,
      exercise: {
        questions: [
          {
            question: `In an audit study, why does RANDOMLY ASSIGNING group-signaling names to otherwise identical resumes license a causal conclusion that observational hiring data cannot support?`,
            options: [`Because large samples rule out chance and therefore confounding`, `Because recruiters were unaware of being studied and acted naturally`, `Because fictitious resumes eliminate survey social desirability bias`, `Because randomization makes the name the only systematic difference`],
            correctAnswer: 3,
            yield: 'HIGH',
            explanation: `Observational disparities are always vulnerable to the rejoinder that groups differed in qualifications; random assignment severs any link between the group signal and every other resume property, known or unknown, making the signal the only systematic difference. Recruiter unawareness helps validity but does not create the causal license — randomization does; sample size addresses chance, never confounding.`
          },
          {
            question: `A teacher told that certain randomly selected students are "about to bloom intellectually" gives those students more attention and richer feedback; months later those students show real achievement gains. The mechanism converting the (false) expectation into real performance is:`,
            options: [`The self-fulfilling prophecy`, `Stereotype threat`, `Confirmation bias in grading`, `The fundamental attribution error`],
            correctAnswer: 0,
            yield: 'HIGH',
            explanation: `The students were selected at RANDOM, so the gains cannot reflect detected talent; the expectation changed the teacher's behavior (attention, feedback), which changed learning — the definitional loop of a self-fulfilling prophecy, and the micro engine that lets stereotypes manufacture their own supporting evidence. Stereotype threat runs the opposite direction, impairing performance under negative expectations; confirmation bias in grading could not produce REAL achievement gains; and the fundamental attribution error is a bias in explaining behavior, not a mechanism that changes it.`
          }
        ]
      }
    },
    {
      id: 'grp4-worked-2',
      type: 'text' as const,
      content: `**Problem 3.** A second experiment finds the callback gap disappears at firms using software that strips names before screening, and DOUBLES at firms where a single manager reviews all resumes under time pressure.

- **(a)** What does the name-stripping result localize, and what kind of remedy is it?
- **(b)** Which account does the doubling under time pressure fit?
- **(c)** Together, do the moderators point to prejudiced individuals or to situations and institutions?

**(a) Name-stripping.** Removing the gap localizes the discrimination to the group-signaling information itself — and is a REMEDY at the procedural level: institutional design, not attitude change.

**(b) Time pressure.** The doubling fits stereotype-as-cognitive-shortcut accounts: load and haste increase reliance on category-based processing.

**(c) Situational.** Together the moderators argue the gap is substantially situational and institutional rather than a fixed property of prejudiced individuals.

**Problem 4.** A critic says the audit study lacks realism because no real applicants were involved.

- **(a)** What does the design trade away, and what does it gain?
- **(b)** What realism does it keep?
- **(c)** Where should a fair external-validity critique aim instead?
- **(d)** An answer choice says the study shows recruiters hold negative stereotypes. At which layer do the data live, and why is that choice wrong?

**(a) The trade.** The design trades surface realism for INTERNAL validity: random assignment and matched qualifications.

**(b) Field realism.** Real firms, real decisions with real stakes for the firms; it measures actual hiring behavior, not lab intentions.

**(c) External validity.** At the specific occupations and cities sampled, not at the fictitious applicants.

**(d) A layer mismatch.** Callbacks are behavioral data (discrimination); a stereotype is a cognitive belief the audit never measured. In any intergroup passage, ask at which layer the DATA live and at which each answer choice lives; layer mismatches are the wrong answers.`
    },
    {
      id: 'grp4-summary',
      type: 'text' as const,
      content: `### Key Takeaways — Part 2

- **Three layers.** Stereotype is belief, prejudice is attitude, discrimination is treatment; they dissociate in every direction.
- **Institutional discrimination.** It lives in rules and procedures, so it persists even when every employee is unprejudiced.
- **Conditions for contact.** Contact cuts prejudice only with equal status, common goals, cooperation and institutional support.
- **Expectations shape outcomes.** Stereotype threat is situational and reversible; self-fulfilling prophecies make expectations real via changed treatment.

**Common traps**

- **Survey beats behavior.** Low self-reported prejudice cannot disprove a randomized audit; behavior outranks self-report.
- **Contact alone helps.** Unstructured contact can backfire; superordinate goals requiring cooperation are what reduce hostility.
- **Big samples fix confounding.** Sample size addresses chance only; random assignment is what makes the name the sole difference.
- **Swapping constructs.** Attitude scales, seating distance and callback rates measure different things; match conclusions to the measure.

<!-- yield:low -->
**Low-yield extras**

- The named subtypes of institutional discrimination — side-effect discrimination (one institution's disparity feeding another's) and past-in-present discrimination (neutral rules amplifying historical exclusion)
<!-- /yield -->

**Next up:** the *Health Disparities* lesson — social determinants and the social gradient in health, unequal access and treatment in healthcare, and how disparities are measured.`
    }
  ]
};
