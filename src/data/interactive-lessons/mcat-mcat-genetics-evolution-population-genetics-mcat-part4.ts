export const mcatPopGenPart4Data = {
  topicSlug: 'mcat-genetics-evolution-population-genetics-mcat',
  sections: [
    {
      id: 'pg4-intro',
      type: 'text' as const,
      content: `# Population Genetics — Deep Dive

**Part 4 of 4 — MCAT Integration: X-Linked, Multi-Allele & Passage-Style H-W**

### X-Linked Hardy-Weinberg

Males are hemizygous: one X means one allele, so a male's phenotype directly reports his genotype.

| Group | Frequency (X-linked recessive, allele freq q) |
|-------|--------------------------------------------------------|
| Affected males | $q$ |
| Affected females | $q^2$ |
| Carrier females | $2pq$ |

Two exam-ready consequences:

- The frequency of affected MALES equals the allele frequency itself — the fastest way to read $q$ from a passage.
- The male-to-female ratio of an X-linked recessive condition is $q / q^2 = 1/q$, so the rarer the allele, the more male-biased the condition. Color blindness at $q = 0.08$ gives a ratio of $1/0.08 = 12.5$.`
    },
    {
      id: 'pg4-intro-2',
      type: 'text' as const,
      content: `### Multiple Alleles: ABO Blood Groups

With three alleles ($I^A$ at frequency $p$, $I^B$ at $q$, $i$ at $r$): $p + q + r = 1$, and genotypes expand as

$(p + q + r)^2 = p^2 + q^2 + r^2 + 2pq + 2pr + 2qr = 1$

| Blood type | Genotypes | Frequency |
|------------|-----------|-----------|
| A | $I^A I^A, I^A i$ | $p^2 + 2pr$ |
| B | $I^B I^B, I^B i$ | $q^2 + 2qr$ |
| AB | $I^A I^B$ | $2pq$ |
| O | $ii$ | $r^2$ |

Solving order: type O is the only pure class, so start with $r = \\sqrt{r^2}$, then use type A (or B) plus $r$ to extract $p$ (or $q$).

### Testing H-W Fit: Chi-Square Logic

1. From OBSERVED genotype counts, compute allele frequencies by allele counting.
2. Use those frequencies to compute EXPECTED H-W counts ($p^2 N$, $2pqN$, $q^2 N$).
3. $\\chi^2 = \\sum (O - E)^2 / E$ over the three genotype classes.
4. Degrees of freedom = (number of classes) − (number of independent allele frequencies estimated) − 1 = $3 - 1 - 1 = 1$ for a biallelic locus — NOT 2, because $p$ was estimated from the same data.
5. Compare to the critical value (3.84 at df = 1, 5% level): larger means the population deviates from H-W.

### Diagnosing WHICH Assumption Broke

The chi-square only says "not H-W" — the pattern of deviation names the culprit:

- **Heterozygote deficit** (too few Aa): inbreeding or positive assortative mating; OR unrecognized population substructure — pooling two subpopulations with different allele frequencies produces a heterozygote shortfall even if each subpopulation is itself in H-W.

<!-- yield:low -->
- This pooling artifact is named the **Wahlund effect**.
<!-- /yield -->

- **Heterozygote excess**: overdominant selection acting before sampling, or negative assortative mating.
- **Allele frequencies shifting across generations** (genotypes still fitting H-W within each generation): selection, drift, or migration — use population size and directionality across replicates to separate them.

### Combining H-W with Pedigrees

Passages love hybrid problems: get the CARRIER probability of an outside partner from population data ($2pq$, or the shortcut $2q$ for rare alleles), get the family member's carrier probability from Mendelian logic (e.g., an unaffected sibling of an affected child is a carrier with probability $2/3$), then multiply: risk of an affected child $= P(\\text{both carriers}) \\times \\tfrac{1}{4}$.`
    },
    {
      id: 'pg4-quiz1',
      type: 'multiple-choice' as const,
      content: `**Passage-Style Hardy-Weinberg** 🎯`,
      exercise: {
        questions: [
          {
            question: `An X-linked recessive disorder affects 1 in 100 males in a randomly mating population. The expected frequency of affected females is:`,
            options: [`1 in 100`, `1 in 10,000`, `1 in 200`, `1 in 5,000`],
            correctAnswer: 1,
            yield: 'HIGH',
            explanation: `Affected males give the allele frequency directly: $q = 0.01$. Affected females are homozygous: $q^2 = 0.0001 = 1/10{,}000$. Choosing 1 in 100 forgets that females need two copies; 1 in 200 incorrectly halves the male frequency instead of squaring the allele frequency.`
          },
          {
            question: `In a population at H-W equilibrium for the ABO locus, the allele frequencies are p(I-A) = 0.3, q(I-B) = 0.3, r(i) = 0.4. The expected frequency of blood type AB is:`,
            options: [`0.09`, `0.12`, `0.24`, `0.18`],
            correctAnswer: 3,
            yield: 'MEDIUM',
            explanation: `Type AB has exactly one genotype, the heterozygote $I^A I^B$, at frequency $2pq = 2(0.3)(0.3) = 0.18$. Answer 0.09 is $pq$ without the factor of 2 (heterozygotes form two ways); 0.24 is $2pr$, the A-carrier heterozygote with i, which contributes to type A, not AB.`
          },
          {
            question: `Researchers genotype a wide sample drawn from across an island and find significantly FEWER heterozygotes than H-W predicts, though allele frequencies are stable across generations. The most likely explanation is:`,
            options: [`Nonrandom mating or pooled subpopulations`, `Heterozygote advantage or balancing selection`, `A high mutation rate at this locus`, `Strong directional selection against the recessive allele`],
            correctAnswer: 0,
            yield: 'MEDIUM',
            explanation: `A heterozygote deficit with unchanged allele frequencies is the signature of nonrandom mating or hidden substructure — pooling two H-W subpopulations with different allele frequencies mimics inbreeding in the combined sample. Inbreeding, assortative mating, or the unrecognized pooling of distinct subpopulations all fit. Heterozygote advantage, a form of balancing selection, would produce an EXCESS of heterozygotes, and selection or recurrent mutation would shift allele frequencies over time, which was ruled out.`
          }
        ]
      }
    },
    {
      id: 'pg4-worked',
      type: 'text' as const,
      content: `### Worked Example — X-Linked Color Blindness, Both Sexes

**Problem 1.** In a large population, 8% of males are red-green color blind (X-linked recessive).

- **(a)** What fraction of females is color blind?
- **(b)** What fraction of females are carriers?
- **(c)** What is the male-to-female ratio of the condition?
- **(d)** What is the probability that a random woman's first son is color blind?
- **(e)** What did (a)–(d) assume, and how might a passage break it?

**(a) Males read out the allele frequency.** Hemizygous males give $q = 0.08$ directly, so $p = 0.92$. Color-blind females need two copies: $q^2 = (0.08)^2 = 0.0064 = 0.64\\%$.

**(b) Carrier females.** With $p = 0.92$ and $q = 0.08$ from (a): $2pq = 2(0.92)(0.08) = 0.1472 \\approx 14.7\\%$. Nearly 15% of women carry the allele, but only 0.64% express it.

**(c) Sex ratio of the condition.** $\\frac{0.08}{0.0064} = \\frac{1}{q} = 12.5$: twelve to thirteen affected males for every affected female, the hallmark of X-linked recessive inheritance at the population level.

**(d) A random woman's son.** A son inherits one of his mother's two X chromosomes at random, so his chance of the allele equals its frequency among female X chromosomes: $q = 0.08$. Check: affected mothers $0.0064 \\times 1$ plus carriers $0.1472 \\times \\tfrac{1}{2}$ gives $0.0064 + 0.0736 = 0.08$.

**(e) Assumption check.** The calculation assumed equal allele frequencies in the two sexes and mating at random with respect to color vision. A passage may break this on purpose (a founder population, assortative mating), then ask why the observed female frequency exceeds $q^2$.

### Worked Example — Pedigree Meets Population

**Problem 2.** An autosomal recessive disease affects 1 in 900 people. An unaffected woman whose brother is affected (both parents unaffected) has a child with an unrelated man from the general population.

- **(a)** What is $q$, and what is the man's carrier risk?
- **(b)** What is the woman's carrier risk?
- **(c)** What is the chance their child is affected?

**(a) The outsider: population data.** $q^2 = 1/900$, so $q = 1/30$. His carrier risk is $2pq \\approx 2q = 1/15$ (exactly $58/900 \\approx 0.064$).

**(b) The relative: Mendel.** Her parents are obligate carriers ($Aa \\times Aa$). She is unaffected, so she is one of the three non-$aa$ outcomes, and two of those are $Aa$: carrier risk $2/3$.

**(c) Multiply.** Both must be carriers, then the child must be $aa$: with $2/3$ from (b) and $1/15$ from (a), risk $= \\tfrac{2}{3} \\times \\tfrac{1}{15} \\times \\tfrac{1}{4} = \\tfrac{1}{90}$.`
    },
    {
      id: 'pg4-quiz1-2',
      type: 'multiple-choice' as const,
      content: `**Quick check: Worked Example: X-Linked Color Blindness, Both Sexes** 🎯`,
      exercise: {
        questions: [
          {
            question: `A chi-square test compares observed AA/Aa/aa counts to H-W expectations, with the allele frequency estimated from the same sample. The appropriate degrees of freedom is:`,
            options: [`3`, `2`, `1`, `0`],
            correctAnswer: 2,
            yield: 'MEDIUM',
            explanation: `Start with 3 genotype classes, subtract 1 because the counts must sum to the sample size, and subtract 1 more because one parameter ($p$) was estimated from the data: $3 - 1 - 1 = 1$. Answering 2 is the classic error of forgetting the estimated-parameter penalty.`
          },
          {
            question: `An autosomal recessive disease affects 1 in 10,000 people. A healthy man whose brother has the disease (both parents unaffected) marries an unrelated woman from the general population. The approximate probability their first child is affected is:`,
            options: [`1/600`, `1/300`, `1/150`, `1/10,000`],
            correctAnswer: 1,
            yield: 'HIGH',
            explanation: `The man: his parents are obligate carriers, and given he is unaffected, he is Aa with probability $2/3$. The woman: $q^2 = 10^{-4}$ gives $q = 0.01$, so her carrier probability is about $2q = 1/50$. Child affected: $\\tfrac{2}{3} \\times \\tfrac{1}{50} \\times \\tfrac{1}{4} = \\tfrac{1}{300}$. Using $1/3$ for the man's carrier probability (confusing it with his chance of being AA) gives 1/600; using $1/2$ instead of $1/4$ for the final Aa x Aa cross gives 1/150; and 1/10,000 is the general population risk, which ignores the family history.`
          }
        ]
      }
    },
    {
      id: 'pg4-summary',
      type: 'text' as const,
      content: `### Key Takeaways — Part 4

- **X-linked recessive.** Males $= q$, affected females $= q^2$, carriers $= 2pq$, ratio $= 1/q$; a random woman's son is affected with probability $q$.
- **ABO with three alleles.** $p + q + r = 1$; start from type O ($r^2$), the only single-genotype class; AB $= 2pq$.
- **Chi-square fit test.** Expected counts come from allele-counted frequencies; $\\chi^2 = \\sum (O-E)^2/E$, critical 3.84 at df $= 1$.
- **Hybrid pedigree risk.** Outsider carrier $\\approx 2q$, unaffected sib of an affected child $= 2/3$; multiply both by $\\tfrac{1}{4}$.

**Common traps**

- **Squaring for males.** Hemizygous males show the allele frequency itself, $q$; only affected females need $q^2$.
- **Two degrees of freedom.** Estimating $p$ from the same data costs one more: df $= 3 - 1 - 1 = 1$ for two alleles, not 2.
- **Misreading H-W deviations.** Too few Aa means nonrandom mating or pooling, not overdominance (an excess); shifting $p$ means selection, drift or migration.
- **One-third for the sib.** An unaffected sib of an affected child is a carrier with probability $2/3$; $1/3$ is the chance of AA.

<!-- yield:low -->
**Low-yield extras**

- The heterozygote deficit from pooling subpopulations is named the Wahlund effect
<!-- /yield -->`
    }
  ]
};
