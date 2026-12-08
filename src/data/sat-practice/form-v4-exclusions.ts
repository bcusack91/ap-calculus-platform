/**
 * Items SAT form VERSION 4 leaves out IN ADDITION to the frozen v3 list
 * (SAT_FORM_V3_EXCLUDED). v4 = v3 minus these; same pools, conventions bank
 * and Craft and Structure lesson pools as v3.
 *
 *   corrected-tier    700-800 (hard-tier) items corrected in December 2026.
 *                     Forms v1-v3 replay them with their ORIGINAL text
 *                     (sat-hard-tier-form-originals.ts, hardTierForForms) so
 *                     old attempts rebuild byte-for-byte; v4 drops those
 *                     original-text ids. The corrected items keep serving in
 *                     exit quizzes, the diagnostic and the hard modules.
 *   weak-distractors  math items with arbitrary distractors found after v3
 *                     was frozen.
 *
 * Versions 1-3 ignore this list. Once v4 attempts exist this list is FROZEN:
 * a change needs a new form version, not an edit here.
 */
import { SAT_FORM_V3_EXCLUDED } from './form-v3-exclusions'

/** The ids v4 adds to the v3 exclusions. */
export const SAT_FORM_V4_ADDED: ReadonlySet<string> = new Set([
  // corrected-tier: original text of sat-command-evidence-hard-11, corrected December 2026 (sat-hard-tier-form-originals.ts)
  "sat-command-evidence#uakwd",
  // corrected-tier: original text of sat-punctuation-hard-20, corrected December 2026 (sat-hard-tier-form-originals.ts)
  "sat-punctuation#wf69vy",
  // corrected-tier: original text of sat-scatterplots-line-fit-hard-1, corrected December 2026 (sat-hard-tier-form-originals.ts)
  "sat-scatterplots-line-fit#1sfav2q",
  // corrected-tier: original text of sat-scatterplots-line-fit-hard-10, corrected December 2026 (sat-hard-tier-form-originals.ts)
  "sat-scatterplots-line-fit#1cke4b2",
  // corrected-tier: original text of sat-transitions-organization-hard-9, corrected December 2026 (sat-hard-tier-form-originals.ts)
  "sat-transitions-organization#13x92zy",
  // corrected-tier: original text of sat-punctuation-hard-11, corrected December 2026 (sat-hard-tier-form-originals.ts)
  "sat-punctuation#1rcl1m1",
  // corrected-tier: original text of sat-punctuation-hard-23, corrected December 2026 (sat-hard-tier-form-originals.ts)
  "sat-punctuation#cwb9pj",
  // corrected-tier: original text of sat-sentence-structure-hard-13, corrected December 2026 (sat-hard-tier-form-originals.ts)
  "sat-sentence-structure#19zelh8",
  // corrected-tier: original text of sat-sentence-structure-hard-16, corrected December 2026 (sat-hard-tier-form-originals.ts)
  "sat-sentence-structure#1e8rrzs",
  // corrected-tier: original text of sat-vocabulary-context-hard-10, corrected December 2026 (sat-hard-tier-form-originals.ts)
  "sat-vocabulary-context#esbt95",
  // corrected-tier: original text of sat-vocabulary-context-hard-23, corrected December 2026 (sat-hard-tier-form-originals.ts)
  "sat-vocabulary-context#i9l5o3",
  // corrected-tier: original text of sat-vocabulary-context-hard-24, corrected December 2026 (sat-hard-tier-form-originals.ts)
  "sat-vocabulary-context#fkvfuu",
  // corrected-tier: original text of sat-reading-comprehension-hard-25, corrected December 2026 (sat-hard-tier-form-originals.ts)
  "sat-reading-comprehension#1vn0jg2",
  // corrected-tier: original text of sat-circles-hard-7, corrected December 2026 (sat-hard-tier-form-originals.ts)
  "sat-circles#wzst83",
  // corrected-tier: original text of sat-circles-hard-18, corrected December 2026 (sat-hard-tier-form-originals.ts)
  "sat-circles#idlbo1",
  // corrected-tier: original text of sat-circles-hard-24, corrected December 2026 (sat-hard-tier-form-originals.ts)
  "sat-circles#1hx31ys",
  // corrected-tier: original text of sat-geometry-basics-hard-21, corrected December 2026 (sat-hard-tier-form-originals.ts)
  "sat-geometry-basics#ah7z4r",
  // corrected-tier: original text of sat-geometry-basics-hard-24, corrected December 2026 (sat-hard-tier-form-originals.ts)
  "sat-geometry-basics#whnhqy",
  // corrected-tier: original text of sat-exponential-functions-hard-9, corrected December 2026 (sat-hard-tier-form-originals.ts)
  "sat-exponential-functions#12k8plk",
  // corrected-tier: original text of sat-exponential-functions-hard-10, corrected December 2026 (sat-hard-tier-form-originals.ts)
  "sat-exponential-functions#1izbdhh",
  // corrected-tier: original text of sat-exponential-functions-hard-22, corrected December 2026 (sat-hard-tier-form-originals.ts)
  "sat-exponential-functions#pokxae",
  // corrected-tier: original text of sat-command-evidence-hard-21, corrected December 2026 (sat-hard-tier-form-originals.ts)
  "sat-command-evidence#10apyfa",
  // weak-distractors: arbitrary distractors, found after v3 was frozen (OE-FLAGGED-ITEMS.md, SAT v4 candidates)
  "sat-scatterplots-line-fit#1lut0jx",
  // weak-distractors: arbitrary distractors, found after v3 was frozen (OE-FLAGGED-ITEMS.md, SAT v4 candidates)
  "sat-data-statistics#cffcwj",
  // weak-distractors: arbitrary distractors, found after v3 was frozen (OE-FLAGGED-ITEMS.md, SAT v4 candidates)
  "sat-geometry-trigonometry#10nfskd",
  // weak-distractors: arbitrary distractors, found after v3 was frozen (OE-FLAGGED-ITEMS.md, SAT v4 candidates)
  "sat-ratios-proportions-percents#f7ithq",
])

/** Everything a v4 form skips: the v3 list plus SAT_FORM_V4_ADDED. */
export const SAT_FORM_V4_EXCLUDED: ReadonlySet<string> = new Set([...SAT_FORM_V3_EXCLUDED, ...SAT_FORM_V4_ADDED])
