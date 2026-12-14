export const mcatMendelianPart2Data = {
  topicSlug: 'mcat-genetics-evolution-mendelian-mcat',
  sections: [
    {
      id: 'men2-intro',
      type: 'text' as const,
      content: `# Mendelian Genetics — Deep Dive

**Part 2 of 4 — Linkage, Recombination & Gene Mapping**

### When Independent Assortment Fails

Mendel's second law assumes genes travel on different chromosomes. Genes on the **same chromosome** tend to be inherited together — they are **linked**. Linkage is the most common reason a dihybrid cross deviates from the expected $9:3:3:1$ (or a test cross from $1:1:1:1$).

### Crossing Over Breaks Linkage

During **prophase I**, homologous chromosomes synapse and exchange segments (crossing over at chiasmata). A crossover **between** two linked genes produces **recombinant** gametes; no crossover between them leaves **parental** gametes.

- Parental (nonrecombinant) gametes carry the same allele combinations as the parent's own chromosomes
- Recombinant gametes carry new combinations
- Because a crossover between two genes is the exception rather than the rule when genes are close together, **parental classes outnumber recombinant classes**`
    },
    {
      id: 'men2-intro-2',
      type: 'text' as const,
      content: `### Recombination Frequency (RF)

$RF = \\frac{\\text{number of recombinant offspring}}{\\text{total offspring}} \\times 100\\%$

- $1\\%$ recombination = **1 map unit** = 1 centimorgan (cM)
- Map distances add (approximately): if A–C is 7 cM and C–B is 5 cM, A–B is about 12 cM, so C lies between A and B. Ordering three genes = finding the one whose two distances sum to the third.
- RF increases with the physical distance between genes: more room for a crossover
- **Maximum observable RF is 50%** — genes very far apart on the same chromosome (or on different chromosomes) assort as if independent. RF can never exceed 50% because even guaranteed crossovers produce at most half recombinant chromatids

### Reading a Test Cross for Linkage

Cross a dihybrid $AB/ab$ (alleles A and B on one homolog, a and b on the other — this arrangement is called **cis** or coupling) to $ab/ab$:

| Offspring class | Type | Expected if unlinked | Observed if linked |
|-----------------|------|---------------------|--------------------|
| AB/ab | Parental | 25% | Large (e.g., 42%) |
| ab/ab | Parental | 25% | Large (e.g., 42%) |
| Ab/ab | Recombinant | 25% | Small (e.g., 8%) |
| aB/ab | Recombinant | 25% | Small (e.g., 8%) |

If the parent were in **trans** (repulsion) configuration ($Ab/aB$), the identities flip: $Ab$ and $aB$ are the parental classes. Always identify parental classes as the **two most frequent** — do not assume.

### Sex Linkage Basics

- X-linked genes: males are **hemizygous** (one allele = phenotype). No father-to-son transmission of X-linked alleles
- In fruit fly and human crosses, reciprocal crosses give **different results** for X-linked genes — a classic experimental signature (autosomal reciprocal crosses give identical results)
- Y-linked traits: strictly father-to-all-sons

<!-- yield:low -->
- Y-linked inheritance is also called **holandric** inheritance.
<!-- /yield -->`
    },
    {
      id: 'men2-quiz1',
      type: 'multiple-choice' as const,
      content: `**Linkage & Recombination** 🎯`,
      exercise: {
        questions: [
          {
            question: `Two genes show a recombination frequency of 50% in a test cross. Which conclusion is best supported?`,
            options: [`The genes are exactly 50 nucleotides apart`, `The genes behave as if unlinked`, `The genes lie close together on one chromosome`, `Crossing over never occurs between them`],
            correctAnswer: 1,
            yield: 'HIGH',
            explanation: `RF saturates at 50%, the value expected for independent assortment. A 50% RF therefore cannot distinguish "different chromosomes" from "same chromosome but very far apart." The genes assort as if independent: they are on different chromosomes or very far apart on the same one. Tightly linked genes lying close together would show RF near 0%, not 50%.`
          },
          {
            question: `In a test cross of a dihybrid, the four offspring classes appear at 44%, 44%, 6%, and 6%. The recombination frequency between the genes is:`,
            options: [`6%`, `44%`, `12%`, `50%`],
            correctAnswer: 2,
            yield: 'ULTRA_HIGH',
            explanation: `Recombinants are the TWO rare classes combined: $6\\% + 6\\% = 12\\%$, so the genes are 12 cM apart. Choosing 6% (a single class) is the classic error — recombination events produce two reciprocal recombinant classes, and both count.`
          },
          {
            question: `A test cross of a dihybrid fly yields mostly offspring that received $Ab$ or $aB$ gametes from the heterozygous parent, with few from $AB$ or $ab$ gametes. The heterozygous parent's chromosome configuration was:`,
            options: [`Trans, with A and b on one homolog`, `Cis, with A and B on one homolog`, `Unlinked, on separate chromosomes`, `Homozygous at both loci`],
            correctAnswer: 0,
            yield: 'MEDIUM',
            explanation: `Parental classes are the most frequent, and here they are $Ab$ and $aB$ — so those combinations sat together on the parent's homologs: $Ab/aB$, the trans (repulsion) arrangement. With A and b on one homolog, a and B sit on the other. Cis (coupling) would have made $AB$ and $ab$ the majority classes, unlinked genes would give four roughly equal classes, and a parent homozygous at both loci would produce only one gamete type.`
          },
          {
            question: `Why can recombination frequency never exceed 50%, even for genes at opposite ends of a long chromosome?`,
            options: [`Crossing over occurs in at most half of all meioses`, `Each crossover involves only two of the four chromatids`, `Natural selection removes recombinant gametes`, `Genes more than 50 cM apart cannot recombine`],
            correctAnswer: 1,
            yield: 'MEDIUM',
            explanation: `A single crossover involves 2 of the 4 chromatids of a tetrad, yielding 2 recombinant + 2 parental products (50% recombinant for that meiosis). Multiple crossovers can restore parental arrangements, so averaged over many meioses the recombinant fraction approaches but never exceeds 50%, even when crossing over is guaranteed. Crossing over occurs in most meioses along a long chromosome, selection does not remove recombinant gametes, and genes more than 50 cM apart recombine freely.`
          },
          {
            question: `Reciprocal crosses (mother's and father's phenotypes swapped) give clearly different F1 results for a particular trait. This is evidence that the trait is:`,
            options: [`Autosomal dominant`, `Autosomal recessive`, `Controlled by two unlinked genes`, `Sex-linked (X-linked)`],
            correctAnswer: 3,
            yield: 'HIGH',
            explanation: `For autosomal genes, reciprocal crosses give identical results because each parent contributes one autosomal allele either way. X-linked genes break this symmetry: sons get their only X from the mother, so swapping the parents changes son phenotypes. (Mitochondrial and imprinted genes also give reciprocal-cross differences.)`
          }
        ]
      }
    },
    {
      id: 'men2-worked',
      type: 'text' as const,
      content: `### Worked Example — Two-Point Mapping From Test-Cross Data

**Problem.** A fly heterozygous for body color (b, black recessive) and wing shape (vg, vestigial recessive) is test-crossed to a $b\\,vg/b\\,vg$ fly. Offspring:

| Class | Count |
|-------|-------|
| Gray, normal wings ($b^+ vg^+$) | 415 |
| Black, vestigial ($b\\ vg$) | 405 |
| Gray, vestigial ($b^+ vg$) | 92 |
| Black, normal ($b\\ vg^+$) | 88 |

- **(a)** How do these data show the genes are linked?
- **(b)** Which classes are parental, which are recombinant, and what was the parent's configuration?
- **(c)** What is the recombination frequency?
- **(d)** How far apart are the two genes on the map?

**(a) Linkage check.** If the genes were unlinked, all four classes would be about 250 each ($1:1:1:1$). The strong excess of two classes proves linkage. On the MCAT, expect exactly this move: spot the skewed test-cross table, name the two rare classes as recombinants, and compute RF.

**(b) Parental vs. recombinant.** The two largest classes (415 + 405) are parental, so the heterozygous parent's chromosomes were $b^+ vg^+ / b\\ vg$ (cis configuration). The two smallest (92 + 88) are recombinant.

**(c) Recombination frequency.** Both rare classes from (b) count as recombinants:
$RF = \\frac{92 + 88}{415 + 405 + 92 + 88} = \\frac{180}{1000} = 18\\%$

**(d) Map distance.** With $18\\%$ recombination from (c), the genes are **18 map units (cM)** apart.`
    },
    {
      id: 'men2-summary',
      type: 'text' as const,
      content: `### Key Takeaways — Part 2

- **Linkage skews the test cross.** Genes on one chromosome travel together, so parental classes outnumber recombinants.
- **Recombination frequency.** $RF = \\text{recombinants}/\\text{total} \\times 100\\%$; $1\\% = 1$ map unit (cM); RF maxes out at 50%.
- **Biggest classes are parental.** The two most frequent classes reveal the configuration: cis $AB/ab$ or trans $Ab/aB$.
- **Sex-linkage signatures.** Males are hemizygous for X; X never passes father to son; Y-linked traits pass to all sons.

**Common traps**

- **Counting one rare class.** Recombinants are BOTH rare reciprocal classes: $6\\% + 6\\%$ gives an RF of 12%, not 6%.
- **Assuming cis.** Never assume the parent's arrangement; whichever two classes are most frequent are the parental ones.
- **Reading 50% RF as separate chromosomes.** 50% means independent assortment: different chromosomes OR far apart on one; RF never exceeds 50%.
- **Expecting matching reciprocal crosses.** Autosomal genes give identical reciprocal crosses; X-linked traits give different ones.

<!-- yield:low -->
**Low-yield extras**

- Y-linked inheritance is also called holandric inheritance.
<!-- /yield -->`
    }
  ]
};
