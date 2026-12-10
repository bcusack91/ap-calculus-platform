export const mcatResearchMethodsPart2Data = {
  topicSlug: 'mcat-research-methods-mcat',
  sections: [
    {
      id: 'rm2-intro',
      type: 'text' as const,
      content: `# Research Methods & Study Design

**Part 2 of 4 — Validity & Threats to Validity**

### Types of Validity

| Validity Type | Definition | Example |
|--------------|-----------|---------|
| **Internal Validity** | Causal inference: Did IV cause the DV? | Did drug (not age/diet) cause recovery? |
| **External Validity** | Generalizability: Do results apply beyond the study? | Do lab findings translate to real patients? |
| **Construct Validity** | Does the measurement actually measure what it claims? | Does IQ test truly measure "intelligence"? |
| **Statistical Conclusion Validity** | Are conclusions about relationships statistically sound? | Is the sample large enough to detect effect? |

### Threats to Internal Validity

| Threat | What it is | Example |
|--------|-----------|---------|
| **Confounding** | Uncontrolled third variable, linked to both IV and DV, causes apparent effect | Treated patients recover faster, but they were also younger (age drives recovery) |
| **Selection Bias** | Systematic differences in groups before study | Healthier patients self-select into treatment group |
| **Attrition** | Differential dropout in groups | Sicker subjects quit drug trial early |
| **Recall Bias** | Groups remember or report their past differently | In a case-control study, mothers of ill infants search their memory harder and report more past exposures than mothers of healthy infants |
| **History** | Outside event during the study affects the outcome | A public-health campaign launches mid-study and changes participants' behavior |
| **Maturation** | Subjects change naturally over time | Patients improve due to aging, not treatment |

**Recall bias belongs to studies that look backward.** A case-control study starts from the outcome and asks people about earlier exposures, so it depends on memory. People with the disease have a reason to think hard about what might have caused it, and they report more exposures even when the true exposure was the same. That makes an exposure look harmful when it is not. A cohort study records exposure BEFORE the outcome happens, so it avoids recall bias; so does checking written records instead of asking.

### Threats to External Validity

| Threat | Impact |
|--------|--------|
| **Limited Sample** | Results may not generalize to other populations |
| **Lab Conditions** | Artificial environment ≠ real-world effects |
| **Volunteer Bias** | Volunteers differ from general population |
| **Interaction with IV** | Effect depends on specific conditions (works in winter, not summer) |

**Solution:** Random assignment (internal validity) + Representative (random) sample (external validity)`
    },
    {
      id: 'rm2-quiz',
      type: 'multiple-choice' as const,
      content: `**Validity & Threats** 🎯`,
      exercise: {
        questions: [
          {
            question: `A study uses an intelligence test whose scores mostly reflect familiarity with affluent-household vocabulary. This threatens which validity?`,
            options: [`Internal validity`, `External validity`, `Construct validity`, `Statistical validity`],
            correctAnswer: 2,
            yield: 'HIGH',
            explanation: `The test doesn't measure true intelligence (confounded by socioeconomic factors). This is a construct validity threat—the measurement doesn't measure what it claims.`
          },
          {
            question: `An RCT shows a medication is effective in a university hospital. Can we generalize to rural clinics?`,
            options: [`Yes, since randomization makes results apply everywhere`, `Questionable, since rural settings and patients may differ`, `No, since an RCT's results never generalize beyond its site`, `Only if the trial's p-value was well below 0.05`],
            correctAnswer: 1,
            yield: 'ULTRA_HIGH',
            explanation: `External validity concerns generalization to different settings/populations. Rural patients may differ (age, comorbidities, medication access), limiting generalizability. Randomization protects internal validity, not generalizability; RCT results can extend to similar populations; and a smaller p-value says nothing about other settings.`
          },
          {
            question: `A weight-loss study: Motivated self-selected volunteers randomized to diet vs control. Why is internal validity stronger than external validity?`,
            options: [
              `Randomization balances confounds, but volunteers are atypical`,
              `External validity cannot be threatened once a study is randomized`,
              `Self-selection biases the diet-vs-control comparison but not the sample`,
              `Both are equally strong in any trial that randomizes its participants`
            ],
            correctAnswer: 0,
            yield: 'HIGH',
            explanation: `Randomization balances confounds (strong internal validity), but volunteer samples aren't representative (weak external validity). Results may not generalize to non-motivated populations. Self-selection shaped who entered the sample; random assignment afterward still kept the diet and control groups comparable.`
          },
          {
            question: `A study on antacid effectiveness finds dropout rate 2× higher in placebo group. What threat is this?`,
            options: [`Selection bias`, `Attrition bias`, `Maturation`, `History`],
            correctAnswer: 1,
            yield: 'HIGH',
            explanation: `Differential dropout (attrition) between groups biases results. If the sickest placebo subjects quit, the remaining placebo group appears healthier than it truly is, so the drug's benefit is UNDERESTIMATED. Differential dropout can bias the comparison in either direction, depending on who leaves which arm. Selection bias arises before the study, while maturation and history affect both groups over time.`
          }
        ]
      }
    },
    {
      id: 'rm2-summary',
      type: 'text' as const,
      content: `### Key Takeaways — Part 2

- **Internal Validity**: Random assignment controls confounds, so a change in the DV can be attributed to the IV
- **External Validity**: Representative sampling + diverse conditions enable generalization
- **Construct Validity**: Measurement must truly measure the construct intended
- **Key Threats**: Confounding, selection bias, attrition (internal); volunteer bias, lab conditions (external)
- **Ideal Study**: Random assignment (strong internal) + Representative (random) sample (strong external)`
    },
    {
      id: 'rm2-worked-examples',
      type: 'text' as const,
      content: `### Worked Examples — Validity & Threats

<details>
<summary><b>Example 1: Internal vs external validity</b></summary>

Question: A tightly controlled inpatient trial shows strong results, but participants are all healthy young adults.

1. Strong protocol control supports internal validity.
2. Narrow participant profile limits generalization.

Result: **high internal validity, weaker external validity**.
</details>

<details>
<summary><b>Example 2: Identify attrition bias</b></summary>

Question: In a weight-loss trial, dropout is 35% in treatment vs 8% in control.

1. Unequal dropout changes who remains in each group.
2. Final comparison can be biased.

Threat: **attrition bias**.
</details>

<details>
<summary><b>Example 3: Construct validity check</b></summary>

Question: "Empathy" is measured only by number of social media comments posted.

1. Metric may not map to the intended construct.
2. Behavior proxy is weak and noisy.

Main concern: **construct validity**.
</details>`
    }
  ]
};
