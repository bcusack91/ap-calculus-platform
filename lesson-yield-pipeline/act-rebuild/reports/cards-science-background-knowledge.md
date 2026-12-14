# Cards: act-science-background-knowledge-act

16 cards in `prisma/card-seeds/cards-act-science-background-knowledge.json` (loaded locally: created 16).
They follow the lesson order: Part 1 life science (cards 1-5), Part 2 chemistry (6-10), Part 3 physics (11-14) and earth and space (15-16).

| # | Front (short) | Kind |
|---|---|---|
| 1 | Cell wall but no nucleus: what organism, which facts decide | concept |
| 2 | Plant in a sealed jar: oxygen falls in the dark, why | concept |
| 3 | Two steps from gene to protein, and where the second happens | concept |
| 4 | Aa × Aa and Aa × aa: fraction showing the recessive trait | calc |
| 5 | Grass → rabbits → foxes, foxes die: rabbits, then grass | concept |
| 6 | 16 p, 16 n, 18 e: charge and mass number | calc |
| 7 | pH 2 vs pH 5: which is more acidic, and by what factor | calc |
| 8 | Flat stretch on a heating graph: what is happening | concept |
| 9 | 18 g, 24 cm³ block: float or sink, how you know | calc |
| 10 | 10 g of A + B → 26 g of product: mass of B, which law | calc |
| 11 | Sled at a constant 3 m/s: is there a net force | concept |
| 12 | Dropped with 60 J of potential energy: kinetic energy at 15 J | calc |
| 13 | Same speed, twice the frequency: how the wavelengths compare | calc |
| 14 | Three bulbs in parallel, one burns out: the other two | concept |
| 15 | Closest to the Sun in January: why it is northern winter | concept |
| 16 | Layered sandstone with a fossil: rock type, where the oldest layer is | concept |

## Check questions
- First checks: 16 (`src/data/flashcard-checks/topics/act-science-background-knowledge-act.ts`). Each correct position is used 4 times.
- Variants: 60 (`src/data/flashcard-checks/variants/act-science-background-knowledge-act.p1.ts`): 7 calc cards × 6 and 9 concept cards × 2.
- Total: 76.

## Validators (final lines)
- `validate.ts`: `act-science-background-knowledge-act: 16 checks for 16 cards | key positions 4/4/4/4` then `OK` (no warns).
- `validate-variants.ts`: `act-science-background-knowledge-act.p1: 60 further questions for 16 of 16 cards (calc 7, concept 9) | key positions 16/15/14/15` then `OK`. One warn was kept: the FF × Ff "percent plain petals" item is 0.47 similar to the entrance Tt × tt item. Only the shared allele wording matches; the cross and the answer are different.

## Notes / unsure
- The lesson teaches more facts than 16 cards can hold. These have no card of their own: osmosis, enzymes and heat, the 10% energy rule, natural selection, Ohm's law (V = IR), sound vs light (needs a medium), the water cycle, plate tectonics, and the order of the planets. Each teaching section still has 2-3 cards. If the owner wants any of these, they could replace a card or be added within the 16-card limit.
- Card 13 (wave speed) is calc because v = fλ is a head-arithmetic relationship. Some of its items use powers of ten (3.0 × 10⁸ ÷ 1.5 × 10⁹), which is fine without a calculator.
- Genotype options are compared without regard to case (`Gg × gg` counts as the same option as `GG × Gg`). So the "infer the cross" item asks for a count of Gg offspring (80) instead of listing genotypes.
- Card 7 variant "amount of base proportional to acidity" adds an assumption the lesson does not teach. The stem states it, so the item is self-contained.
