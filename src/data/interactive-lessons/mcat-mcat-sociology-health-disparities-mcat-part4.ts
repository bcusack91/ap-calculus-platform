export const mcatSocioHealthPart4Data = {
  topicSlug: 'mcat-sociology-health-disparities-mcat',
  sections: [
    {
      id: 'hdis4-intro',
      type: 'text' as const,
      content: `# Health & Healthcare Disparities — Deep Dive

**Part 4 of 4 — MCAT Integration: Theories at the Bedside & the Disparities Passage Playbook**

### The Paradigms Round on Medicine

Every disparities passage can be theory-tagged, and questions ask you to do it:

- **Functionalist**: medicine maintains a healthy workforce; the sick role regulates legitimate withdrawal from obligations; disparities appear as system "dysfunctions" to be corrected. Weakness the exam cites: treats existing arrangements as consensual.
- **Conflict**: health is a resource distributed by power — care rationed by ability to pay, medical knowledge gatekept, pharmaceutical agendas set by profit, and the "second sickness" produced by injustice. Predicts disparities are STRUCTURAL outputs, not accidents.
- **Interactionist**: illness meanings negotiated in encounters — labeling (diagnosis as label, stigma as spoiled identity), the self-fulfilling prophecies of provider expectations, and how "compliance" talk assigns blame. Micro data (recorded consultations, interviews) signal this lens.
- **Fundamental cause** (the field's own theory): flexible resources track every new health technology — the through-line connecting all four parts of this lesson.

### The Intervention Ladder — Match Remedy to Level

A signature MCAT question format: "Which intervention targets the mechanism identified in Study N?" Build the map before test day:

| Level | Mechanism located in... | Interventions |
|-------|------------------------|---------------|
| Structural/policy | Segregation, income, insurance design | Coverage expansion, housing mobility, pollution zoning, income support |
| Institutional | Hospital placement, protocols, algorithms | Site placement, default/automatic screening, algorithm audits, interpreters |
| Encounter | Provider judgment, communication | Decision support, standardized criteria, bias feedback, shared decision-making training |
| Individual/behavioral | Knowledge, trust, navigation | Health literacy programs, community health workers, patient navigation |

Two exam-grade principles: (1) interventions relying on personal resources (information campaigns, opt-in programs) are captured fastest by the advantaged and can WIDEN gaps (fundamental cause logic); default/automatic designs narrow them. (2) "Downstream" fixes do not discharge "upstream" causes — a navigation program does not answer a hospital-closure finding.`
    },
    {
      id: 'hdis4-quiz1',
      type: 'multiple-choice' as const,
      content: `**Integration & Passage Strategy** 🎯`,
      exercise: {
        questions: [
          {
            question: `A theorist argues that pharmaceutical firms shape which conditions get researched, that care is rationed by ability to pay, and that the resulting disparities are predictable outputs of a profit-organized system rather than correctable accidents. This account of medicine is:`,
            options: [`Functionalism`, `Interactionism`, `Conflict theory`, `Fundamental cause theory`],
            correctAnswer: 2,
            yield: 'ULTRA_HIGH',
            explanation: `Power, profit, gatekeeping, and disparities-as-structure are conflict theory's signature reading of medicine. A functionalist would foreground medicine's system-maintaining role and treat disparities as dysfunctions; an interactionist would analyze encounter-level meaning-making. Fundamental cause theory, though compatible, is specifically about flexible resources tracking new health technologies, which this account does not invoke.`
          },
          {
            question: `A city finds that ITS opt-in diabetes-prevention workshops enrolled mostly college-educated residents, widening the participation gap. Which redesign follows most directly from fundamental cause reasoning?`,
            options: [`More sessions with better advertising`, `Automatic enrollment with an easy opt-out`, `A small enrollment fee to boost commitment`, `Enrollment limited to likely completers`],
            correctAnswer: 1,
            yield: 'MEDIUM',
            explanation: `Fundamental cause theory locates the widening in resource dependence: opt-in designs reward information, time, and confidence — flexible resources concentrated up the SES ladder. The corrective is architectural: defaults that require no resources to enter. More advertising is more information (same failure mode, larger), fees add a resource barrier, and limiting enrollment to likely completers abandons the disadvantaged entirely.`
          }
        ]
      }
    },
    {
      id: 'hdis4-intro-2',
      type: 'text' as const,
      content: `### The Disparities Passage Playbook

**Step 1 — Inventory the studies.** For each, note design (ecological, cohort, vignette experiment, audit, interview), level (structural/institutional/encounter/individual), and the measure used (incidence vs. prevalence, crude vs. adjusted, absolute vs. relative).

**Step 2 — Assign each finding a causal privilege.** Randomized designs (vignette/audit) license causal claims about their manipulated variable; matched observational studies localize but do not prove; ecological data suggest and never transfer to individuals (ecological fallacy); interviews supply mechanism and meaning, not magnitude.

**Step 3 — Watch the four recurring traps:** prevalence read as burden when it reflects survival duration; mediator adjustment read as refutation (the over-adjustment fallacy); group-difference findings read as fixed biology when the design cannot separate exposure from ancestry; and institutionally produced patterns re-described as individual choice ("noncompliance," "lifestyle").

**Step 4 — "Which additional finding would strengthen..." items.** The right answer completes the causal chain at its weakest link: temporal order for cross-sectional claims, individual-level data for ecological claims, a dose-response or natural experiment for confounded claims.

**Step 5 — Ethics-flavored stems** (community trust, research in disadvantaged groups). Answers weighting community partnership, transparency, and returning benefit outrank efficiency-first options; the sociology section's ethics questions reward structural awareness, not paternalism.

### The Course-Wide Web

This lesson is the sociology section's hub: stratification supplies SES and capitals (Part 1's gradient), culture/socialization supplies norms and illness meanings, groups/interaction supplies bias mechanisms and encounter dynamics, demographics supplies the rates and pyramids, and the biology lessons supply the stress-axis wiring (HPA, allostatic load) that turns social structure into pathology. A full-length MCAT will cross these freely; so should your review.`
    },
    {
      id: 'hdis4-worked',
      type: 'text' as const,
      content: `### Worked Example — A Capstone Passage, Played by the Book

A state replaces its physician-referral system with automatic (opt-out) colorectal screening mailers for all residents aged 45 or more. Each problem below takes one piece of the researchers' report.

**Problem 1.** Study 1: screening rises 12 points in the top income quartile (70 to 82 percent) and 27 points in the bottom (42 to 69 percent), narrowing the gap from 28 to 13 points. A commentator: "Gaps closed because poor residents finally took responsibility."

- **(a)** Decades of awareness campaigns widened this gradient. Why did an opt-out design narrow it?
- **(b)** What does the bigger gain in the bottom quartile reveal about the old barrier?
- **(c)** What is wrong with the commentator's explanation?

**(a) Defaults need no resources.** By fundamental cause logic, campaigns are information, a flexible resource the advantaged deploy faster. Defaults require NO personal resources: they equalize by removing the resource-dependent step (remembering, scheduling, transportation to a referral visit).

**(b) The fingerprint in reverse.** The differential gain (27 vs. 12 points) is the theory's fingerprint in reverse: remove resource dependence and the disadvantaged gain most, because the barrier was never motivation.

**(c) The individual-choice trap.** The claim converts a DESIGN effect into a trait ("responsibility"). The same residents screened less under referral; what changed was the system's architecture, not their character. It is also the interactionist point about "compliance" language assigning moral blame.`
    },
    {
      id: 'hdis4-quiz1-2',
      type: 'multiple-choice' as const,
      content: `**Quick check: Worked Example: A Capstone Passage, Played by the Book** 🎯`,
      exercise: {
        questions: [
          {
            question: `An ecological study shows counties with more fast-food outlets have higher cardiovascular mortality. Which additional finding would MOST strengthen a causal interpretation at the individual level?`,
            options: [`A larger sample of counties showing the same correlation`, `A county time series showing mortality rose after outlets opened`, `A cross-sectional survey linking individuals' intake to heart disease`, `An SES-controlled cohort linking individuals' intake to later events`],
            correctAnswer: 3,
            yield: 'HIGH',
            explanation: `The ecological design's two fatal gaps are level (county correlations cannot transfer to individuals — the ecological fallacy) and temporality/confounding. Only the SES-controlled individual cohort repairs both: individual-level exposure and outcome, temporal ordering (consumption BEFORE events), and control of the SES confounding that plagues neighborhood food environments. More counties replicate the same limitation at larger scale; a county time series adds timing but remains ecological; an individual cross-sectional survey fixes the level but not temporal order or confounding.`
          },
          {
            question: `Hospital data show minority patients rated as "noncompliant" with follow-up at higher rates; chart review reveals their follow-up clinics average three bus transfers away and offer no evening hours. A sociologist's principal objection to the "noncompliance" framing is that it:`,
            options: [`Relabels a structural access barrier as individual failing`, `Relies on too small a sample to support group comparisons`, `Ignores genetic differences in treatment response`, `Understates patients' personal responsibility for attendance`],
            correctAnswer: 0,
            yield: 'MEDIUM',
            explanation: `The chart review localizes the mechanism in institutional geography and scheduling — structural facts patients cannot choose their way around — while the "noncompliant" label moralizes the outcome as individual failing (the interactionist critique of compliance language, and the individual-choice trap in disparities reading). The framing error matters practically: it points interventions at lectures for patients instead of clinic hours and locations. Objecting that the label understates personal responsibility repeats the very trait attribution the chart review undercuts.`
          },
          {
            question: `Researchers propose studying stress biomarkers in a historically exploited community. Which approach best reflects the research-ethics standard the MCAT's sociology section rewards?`,
            options: [`Minimize community contact to keep the collected data objective`, `Offer large payments to guarantee enrollment and retention`, `Co-design with community partners, sharing data use and benefits`, `Inform the community only after publication to avoid bias`],
            correctAnswer: 2,
            yield: 'MEDIUM',
            explanation: `For communities with documented histories of research exploitation, the recognized standard is community-based partnership: shared design authority, transparency about data use, and reciprocal benefit — rebuilding the trust whose absence both harms health and undermines research validity. Distance masquerading as objectivity repeats the exploitative pattern; oversized payments raise undue-inducement concerns; informing after publication forecloses consent.`
          }
        ]
      }
    },
    {
      id: 'hdis4-worked-2',
      type: 'text' as const,
      content: `**Problem 2.** Study 1 is a before/after ecological study of the one state: statewide screening completion rose from 55 to 74 percent after the mailers began.

- **(a)** What weakness leaves the program's causal claim open?
- **(b)** Which additional finding would MOST strengthen the causal claim?
- **(c)** Would a larger sample of residents help?

**(a) No counterfactual.** Study 1 is ecological and uncontrolled, so secular trends could contribute to the rise.

**(b) A comparison over time.** A neighboring comparable state without the program showing flat screening over the same period (difference-in-differences logic), or a staggered county rollout with screening rising as the program reaches each county. County data suffice here: the claim is about a population effect.

**(c) No.** More residents shrink random error but leave secular trends uncontrolled; only a comparison group supplies the counterfactual.

**Problem 3.** Study 2 (cohort): among screened patients, time-to-treatment after a positive result remains 2.5 times longer for uninsured patients.

- **(a)** Which stage of the access cascade did the mailers fix, and which stage does this finding show untouched?
- **(b)** Which kind of intervention addresses this finding?

**(a) Initiation, not treatment.** The mailers fixed ONE stage (initiation) and left another (post-screening treatment) untouched: insurance still gates treatment speed.

**(b) Coverage.** The answer lives at the structural, coverage level: not more mailers, not navigation alone. Disparities relocate to the stages a policy does not reach.

**Problem 4.** Study 3 (interviews): low-income patients describe the mailed kit as "the first time the system came to me," while several report discarding kits due to instructions written at college reading level.

- **(a)** What does the "system came to me" narrative explain?
- **(b)** What does the reading-level complaint reveal?
- **(c)** Could these interviews estimate the program's effect size?

**(a) Why defaults work.** The narrative supplies mechanism and meaning: defaults reverse the institutional burden of navigation.

**(b) An equity leak.** The complaint identifies a health-literacy refinement: a real equity leak inside a successful program.

**(c) No.** As interview data, they quantify nothing; using them to estimate effect sizes would be the wrong-tool answer.`
    },
    {
      id: 'hdis4-summary',
      type: 'text' as const,
      content: `### Key Takeaways — Part 4

- **Theory-tag the passage.** Functionalist: maintenance; conflict: power and profit; interactionist: labels; fundamental cause: resources chasing technology.
- **Match remedy to level.** Fix the level the data implicate; opt-in designs widen gaps, and automatic defaults narrow them.
- **Strengthen the weakest link.** Add a counterfactual for ecological claims and individual longitudinal data for level jumps.
- **Ethics stems.** Community partnership, transparency and returned benefit outrank detached or efficiency-first designs.

**Common traps**

- **Prevalence as burden.** High prevalence can reflect longer survival rather than a heavier disease burden.
- **Mediator adjustment as refutation.** Adjusting for a cause's pathways explains its mechanism; it never refutes it.
- **Exposure read as ancestry.** Read a group gap as exposure-driven unless a design separating exposure from ancestry still finds it.
- **Structure relabeled as choice.** "Noncompliance" and "lifestyle" framings recast institutional barriers as personal failings.`
    }
  ]
};
