/**
 * Exit Quiz Registry — centralizes all exit quiz question pools
 *
 * Uses dynamic imports so question data is lazy-loaded on demand rather
 * than bundled into the initial page JS (~137 kB gzip savings).
 */

export type { ExitQuizQuestion } from './sat-linear-equations-inequalities'
import type { ExitQuizQuestion } from './sat-linear-equations-inequalities'
import { isTrackMix, type ExitQuizTrackMix } from './track-mix'
export { isTrackMix, type ExitQuizTrackMix } from './track-mix'

/* ------------------------------------------------------------------ */
/*  Lazy loader map — each entry dynamically imports its quiz file     */
/* ------------------------------------------------------------------ */

/** Per-student generation options. `includeLowYield`: also serve questions
 *  tagged LOW (src/lib/lesson-yield.ts) — the student turned on "Include
 *  low-yield details". Pools that ignore the argument behave as before. */
export interface ExitQuizOptions {
  includeLowYield?: boolean
  /** The frozen SAT forms: hard-tier items keep the text the forms were built with (hardTierForForms). */
  frozenForms?: boolean
}

// Method syntax on purpose (bivariant parameters): pools declare `difficulty`
// as a tier, a string, or not at all. `supportsTrackMix`: the pool honours the
// AP track mixes (track-mix.ts); others never receive one.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type QuizLoader = () => Promise<{ generateExitQuiz(count?: number, topicSlug?: string, difficulty?: ExitQuizDifficulty | ExitQuizTrackMix, opts?: ExitQuizOptions): any[]; supportsTrackMix?: boolean }>

const quizLoaders: Record<string, QuizLoader> = {
  // Original math
  'sat-linear-equations-inequalities': () => import('./sat-linear-equations-inequalities'),
  'sat-quadratic-equations': () => import('./sat-quadratic-equations'),
  'sat-functions': () => import('./sat-functions'),
  'sat-exponents-radicals': () => import('./sat-exponents-radicals'),
  'sat-ratios-proportions-percents': () => import('./sat-ratios-proportions-percents'),
  'sat-statistics-data-interpretation': () => import('./sat-statistics-data-interpretation'),
  'sat-exponential-functions': () => import('./sat-exponential-functions'),
  'sat-circles': () => import('./sat-circles'),
  // New math
  'sat-systems-linear-equations': () => import('./sat-systems-linear-equations'),
  'sat-systems-equations': () => import('./sat-systems-linear-equations'), // alias
  'sat-linear-inequalities-graphs': () => import('./sat-linear-inequalities-graphs'),
  'sat-probability-two-way-tables': () => import('./sat-probability-two-way-tables'),
  'sat-scatterplots-line-fit': () => import('./sat-scatterplots-line-fit'),
  'sat-data-statistics': () => import('./sat-data-statistics'),
  'sat-polynomials-factoring': () => import('./sat-polynomials-factoring'),
  'sat-polynomial-rational-expressions': () => import('./sat-polynomial-rational-expressions'),
  // Advanced Math cut to one-hour lessons: each draws the old pools' items its lesson teaches (sat-split.ts).
  'sat-linear-equations-solving': () => import('./sat-split'),
  'sat-lines-slope-forms': () => import('./sat-split'),
  'sat-linear-models-word-problems': () => import('./sat-split'),
  'sat-systems-of-equations': () => import('./sat-split'),
  'sat-linear-inequalities': () => import('./sat-split'),
  'sat-ratios-rates-conversions': () => import('./sat-split'),
  'sat-percents-variation-mixtures': () => import('./sat-split'),
  'sat-center-spread': () => import('./sat-split'),
  'sat-scatterplots-best-fit': () => import('./sat-split'),
  'sat-tables-probability': () => import('./sat-split'),
  'sat-sampling-study-design': () => import('./sat-split'),
  'sat-angles-triangles': () => import('./sat-split'),
  'sat-area-volume': () => import('./sat-split'),
  'sat-circles-coordinate-geometry': () => import('./sat-split'),
  'sat-trigonometry': () => import('./sat-split'),
  'sat-polynomial-operations-factoring': () => import('./sat-split'),
  'sat-polynomial-division-zeros-graphs': () => import('./sat-split'),
  'sat-quadratics-solving': () => import('./sat-split'),
  'sat-quadratics-graphs': () => import('./sat-split'),
  'sat-quadratics-word-problems': () => import('./sat-split'),
  'sat-exponent-rules-scientific-notation': () => import('./sat-split'),
  'sat-radicals-rational-exponents': () => import('./sat-split'),
  'sat-exponential-radical-equations': () => import('./sat-split'),
  'sat-exponential-growth-decay': () => import('./sat-split'),
  'sat-exponential-graphs-models': () => import('./sat-split'),
  'sat-functions-notation-composition': () => import('./sat-split'),
  'sat-function-transformations-graphs': () => import('./sat-split'),
  // Reading and Writing cut to one-hour lessons: official-format items of the old pools plus items written for the topic (sat-split-rw.ts).
  'sat-central-ideas': () => import('./sat-split-rw'),
  'sat-inferences': () => import('./sat-split-rw'),
  'sat-evidence-textual': () => import('./sat-split-rw'),
  'sat-evidence-quantitative': () => import('./sat-split-rw'),
  'sat-words-in-context-blanks': () => import('./sat-split-rw'),
  'sat-words-in-context-meaning': () => import('./sat-split-rw'),
  'sat-text-purpose': () => import('./sat-split-rw'),
  'sat-text-structure-function': () => import('./sat-split-rw'),
  'sat-cross-text-positions': () => import('./sat-split-rw'),
  'sat-cross-text-agreement': () => import('./sat-split-rw'),
  'sat-transitions': () => import('./sat-split-rw'),
  'sat-rhetorical-synthesis': () => import('./sat-split-rw'),
  'sat-boundaries-clauses': () => import('./sat-split-rw'),
  'sat-boundaries-supplements': () => import('./sat-split-rw'),
  'sat-agreement': () => import('./sat-split-rw'),
  'sat-verbs-modifiers-parallelism': () => import('./sat-split-rw'),
  // Core Skills twins whose base pool held no SAT-format item: their own easy
  // SAT-format pools (sat-core-skills-rw.ts). Every other twin draws its base's easy tier.
  'sat-central-ideas-details-core-skills': () => import('./sat-core-skills-rw'),
  'sat-command-evidence-core-skills': () => import('./sat-core-skills-rw'),
  'sat-punctuation-core-skills': () => import('./sat-core-skills-rw'),
  'sat-sentence-structure-core-skills': () => import('./sat-core-skills-rw'),
  'sat-transitions-organization-core-skills': () => import('./sat-core-skills-rw'),
  'sat-nonlinear-equations-functions': () => import('./sat-nonlinear-equations-functions'),
  'sat-geometry-trigonometry': () => import('./sat-geometry-trigonometry'),
  'sat-geometry-basics': () => import('./sat-geometry-basics'),
  // Reading
  'sat-reading-comprehension': () => import('./sat-reading-comprehension'),
  'sat-vocabulary-context': () => import('./sat-vocabulary-context'),
  // Craft and Structure: lesson-built pools (see sat-craft-pool.ts)
  'sat-text-structure-purpose': () => import('./sat-text-structure-purpose'),
  'sat-cross-text-connections': () => import('./sat-cross-text-connections'),
  'sat-central-ideas-details': () => import('./sat-central-ideas-details'),
  'sat-command-evidence': () => import('./sat-command-evidence'),
  'sat-finding-textual-evidence': () => import('./sat-finding-textual-evidence'),
  // Writing
  'sat-grammar-usage': () => import('./sat-grammar-usage'),
  'sat-grammar-conventions': () => import('./sat-grammar-conventions'),
  'sat-punctuation': () => import('./sat-punctuation'),
  'sat-punctuation-commas-semicolons': () => import('./sat-punctuation-commas-semicolons'),
  'sat-sentence-structure': () => import('./sat-sentence-structure'),
  'sat-pronoun-agreement': () => import('./sat-pronoun-agreement'),
  'sat-effective-language-use': () => import('./sat-effective-language-use'),
  'sat-transitions-organization': () => import('./sat-transitions-organization'),
  'sat-subject-verb-agreement': () => import('./sat-subject-verb-agreement'),
  // Strategy
  'sat-time-management': () => import('./sat-time-management'),
  'sat-test-strategies': () => import('./sat-time-management'), // alias
  // 700-800 advanced track — exit quizzes drawn from the hard item tier
  'sat-vocabulary-context-advanced': () => import('./sat-advanced'),
  'sat-central-ideas-details-advanced': () => import('./sat-advanced'),
  'sat-command-evidence-advanced': () => import('./sat-advanced'),
  'sat-reading-comprehension-advanced': () => import('./sat-advanced'),
  'sat-punctuation-advanced': () => import('./sat-advanced'),
  'sat-sentence-structure-advanced': () => import('./sat-advanced'),
  'sat-transitions-organization-advanced': () => import('./sat-advanced'),
  'sat-effective-language-use-advanced': () => import('./sat-advanced'),
  'sat-linear-equations-inequalities-advanced': () => import('./sat-advanced'),
  'sat-systems-linear-equations-advanced': () => import('./sat-advanced'),
  'sat-linear-inequalities-graphs-advanced': () => import('./sat-advanced'),
  'sat-ratios-proportions-percents-advanced': () => import('./sat-advanced'),
  'sat-functions-advanced': () => import('./sat-advanced'),
  'sat-nonlinear-equations-functions-advanced': () => import('./sat-advanced'),
  'sat-quadratic-equations-advanced': () => import('./sat-advanced'),
  'sat-exponential-functions-advanced': () => import('./sat-advanced'),
  'sat-polynomials-factoring-advanced': () => import('./sat-advanced'),
  'sat-polynomial-rational-expressions-advanced': () => import('./sat-advanced'),
  'sat-exponents-radicals-advanced': () => import('./sat-advanced'),
  'sat-geometry-basics-advanced': () => import('./sat-advanced'),
  'sat-geometry-trigonometry-advanced': () => import('./sat-advanced'),
  'sat-circles-advanced': () => import('./sat-advanced'),
  'sat-statistics-data-interpretation-advanced': () => import('./sat-advanced'),
  'sat-data-statistics-advanced': () => import('./sat-advanced'),
  'sat-scatterplots-line-fit-advanced': () => import('./sat-advanced'),
  'sat-probability-two-way-tables-advanced': () => import('./sat-advanced'),

  // ═══════════════════════════════════════════════════
  // MCAT Exit Quizzes
  // ═══════════════════════════════════════════════════
  // Chem/Phys
  'mcat-general-chemistry': () => import('./mcat-general-chemistry'),
  'mcat-general-chemistry-mcat': () => import('./mcat-general-chemistry'), // alias
  'mcat-general-chemistry-atomic-structure-mcat': () => import('./lesson-built/mcat-general-chemistry-atomic-structure-mcat'),
  'mcat-general-chemistry-spectra-nuclear-mcat': () => import('./lesson-built/mcat-general-chemistry-spectra-nuclear-mcat'), // second half of mcat-general-chemistry-atomic-structure-mcat (part split, Nov 2026)
  'mcat-general-chemistry-stoichiometry-mcat': () => import('./lesson-built/mcat-general-chemistry-stoichiometry-mcat'),
  'mcat-general-chemistry-solutions-gases-mcat': () => import('./lesson-built/mcat-general-chemistry-solutions-gases-mcat'), // second half of mcat-general-chemistry-stoichiometry-mcat (part split, Nov 2026)
  'mcat-general-chemistry-thermodynamics-mcat': () => import('./lesson-built/mcat-general-chemistry-thermodynamics-mcat'),
  'mcat-general-chemistry-kinetics-mcat': () => import('./lesson-built/mcat-general-chemistry-kinetics-mcat'),
  'mcat-general-chemistry-energy-mechanisms-mcat': () => import('./lesson-built/mcat-general-chemistry-energy-mechanisms-mcat'), // second half of mcat-general-chemistry-kinetics-mcat (part split, Nov 2026)
  'mcat-general-chemistry-acid-base-equilibrium-mcat': () => import('./lesson-built/mcat-general-chemistry-acid-base-equilibrium-mcat'),
  'mcat-general-chemistry-titrations-equilibrium-mcat': () => import('./lesson-built/mcat-general-chemistry-titrations-equilibrium-mcat'), // second half of mcat-general-chemistry-acid-base-equilibrium-mcat (part split, Nov 2026)
  'mcat-organic-chemistry': () => import('./mcat-organic-chemistry'),
  'mcat-organic-chemistry-mcat': () => import('./mcat-organic-chemistry'), // alias
  'mcat-organic-chemistry-functional-groups-mcat': () => import('./lesson-built/mcat-organic-chemistry-functional-groups-mcat'),
  'mcat-organic-chemistry-stereochemistry-mcat': () => import('./lesson-built/mcat-organic-chemistry-stereochemistry-mcat'),
  'mcat-organic-chemistry-sn1-sn2-e1-e2-mcat': () => import('./lesson-built/mcat-organic-chemistry-sn1-sn2-e1-e2-mcat'),
  'mcat-organic-chemistry-carbonyls-mcat': () => import('./lesson-built/mcat-organic-chemistry-carbonyls-mcat'),
  'mcat-organic-chemistry-spectroscopy-mcat': () => import('./lesson-built/mcat-organic-chemistry-spectroscopy-mcat'),
  'mcat-lab-methods-mcat': () => import('./lesson-built/mcat-lab-methods-mcat'), // lab-separations authored questions live in this pool
  'mcat-lab-methods-spectroscopy-assays-mcat': () => import('./lesson-built/mcat-lab-methods-spectroscopy-assays-mcat'), // second half of mcat-lab-methods-mcat (part split, Nov 2026)
  'mcat-physics-mechanics': () => import('./mcat-physics-mechanics'),
  'mcat-physics-mechanics-mcat': () => import('./mcat-physics-mechanics'), // alias
  'mcat-physics-mechanics-kinematics-mcat': () => import('./lesson-built/mcat-physics-mechanics-kinematics-mcat'),
  'mcat-physics-mechanics-forces-newton-laws-mcat': () => import('./lesson-built/mcat-physics-mechanics-forces-newton-laws-mcat'),
  'mcat-physics-mechanics-work-energy-power-mcat': () => import('./lesson-built/mcat-physics-mechanics-work-energy-power-mcat'),
  'mcat-physics-mechanics-momentum-collisions-mcat': () => import('./lesson-built/mcat-physics-mechanics-momentum-collisions-mcat'),
  'mcat-physics-mechanics-fluids-waves-mcat': () => import('./mcat-physics-mechanics'),
  // Fluids & Waves split in two (Nov 2026); the old slug's loader stays for attempt history.
  'mcat-physics-mechanics-fluids-mcat': () => import('./lesson-built/mcat-physics-mechanics-fluids-mcat'),
  'mcat-physics-waves-sound-mcat': () => import('./lesson-built/mcat-physics-waves-sound-mcat'),
  'mcat-physics-mechanics-fluid-dynamics-mcat': () => import('./lesson-built/mcat-physics-mechanics-fluid-dynamics-mcat'),
  'mcat-physics-waves-interference-mcat': () => import('./lesson-built/mcat-physics-waves-interference-mcat'),
  // Fluids into four (Nov 2026, one topic per part of the fluids video series).
  'mcat-physics-mechanics-buoyancy-mcat': () => import('./lesson-built/mcat-physics-mechanics-buoyancy-mcat'),
  'mcat-physics-mechanics-viscosity-mcat': () => import('./lesson-built/mcat-physics-mechanics-viscosity-mcat'),
  'mcat-physics-electricity': () => import('./mcat-physics-electricity'),
  'mcat-physics-electricity-mcat': () => import('./mcat-physics-electricity'), // alias
  'mcat-physics-electricity-electrostatics-mcat': () => import('./lesson-built/mcat-physics-electricity-electrostatics-mcat'),
  // Electrostatics Parts 2 and 3 (Nov 2026 part split, one topic per part of the electrostatics video series).
  'mcat-physics-electricity-electric-fields-mcat': () => import('./lesson-built/mcat-physics-electricity-electric-fields-mcat'),
  'mcat-physics-electricity-electric-potential-mcat': () => import('./lesson-built/mcat-physics-electricity-electric-potential-mcat'),
  'mcat-physics-electricity-circuits-mcat': () => import('./mcat-physics-electricity'),
  // Circuits split in two (Nov 2026); the old slug's loader stays for attempt history.
  'mcat-physics-electricity-dc-circuits-mcat': () => import('./lesson-built/mcat-physics-electricity-dc-circuits-mcat'),
  'mcat-physics-electricity-emf-capacitors-mcat': () => import('./lesson-built/mcat-physics-electricity-emf-capacitors-mcat'),
  'mcat-physics-electricity-kirchhoff-power-mcat': () => import('./lesson-built/mcat-physics-electricity-kirchhoff-power-mcat'),
  'mcat-physics-electricity-rc-circuits-mcat': () => import('./lesson-built/mcat-physics-electricity-rc-circuits-mcat'),
  'mcat-physics-electricity-magnetism-mcat': () => import('./lesson-built/mcat-physics-electricity-magnetism-mcat'),
  'mcat-physics-electricity-induction-mcat': () => import('./lesson-built/mcat-physics-electricity-induction-mcat'), // second half of mcat-physics-electricity-magnetism-mcat (part split, Nov 2026)
  'mcat-physics-electricity-optics-mcat': () => import('./lesson-built/mcat-physics-electricity-optics-mcat'),
  'mcat-physics-electricity-electrochemistry-mcat': () => import('./lesson-built/mcat-physics-electricity-electrochemistry-mcat'),
  'mcat-biochemistry': () => import('./mcat-biochemistry'),
  'mcat-biochemistry-foundations-mcat': () => import('./lesson-built/mcat-biochemistry-foundations-mcat'), // alias
  'mcat-biochemistry-amino-acids-proteins-mcat': () => import('./lesson-built/mcat-biochemistry-amino-acids-proteins-mcat'),
  'mcat-biochemistry-enzymes-kinetics-mcat': () => import('./lesson-built/mcat-biochemistry-enzymes-kinetics-mcat'),
  'mcat-biochemistry-carbohydrate-metabolism-mcat': () => import('./lesson-built/mcat-biochemistry-carbohydrate-metabolism-mcat'),
  'mcat-biochemistry-lipid-metabolism-mcat': () => import('./lesson-built/mcat-biochemistry-lipid-metabolism-mcat'),
  'mcat-biochemistry-bioenergetics-mcat': () => import('./lesson-built/mcat-biochemistry-bioenergetics-mcat'),
  // CARS
  'mcat-cars': () => import('./mcat-cars'),
  'mcat-cars-strategy-mcat': () => import('./mcat-cars'), // alias
  'mcat-cars-passages-mcat': () => import('./mcat-cars'), // alias
  'mcat-cars-reasoning-mcat': () => import('./mcat-cars'), // alias
  // CARS subtopics — without these entries generateExitQuiz() throws and the
  // topics' flashcards can never unlock via the self-paced path (the unlock
  // requires an ExitQuizAttempt). mcatSubtopicPool routes per-subtopic.
  'mcat-cars-strategy-active-reading-mcat': () => import('./mcat-cars'),
  'mcat-cars-strategy-elimination-mcat': () => import('./mcat-cars'),
  'mcat-cars-strategy-main-idea-inference-mcat': () => import('./mcat-cars'),
  'mcat-cars-strategy-timing-mcat': () => import('./mcat-cars'),
  'mcat-cars-passages-humanities-mcat': () => import('./mcat-cars'),
  'mcat-cars-passages-social-science-mcat': () => import('./mcat-cars'),
  'mcat-cars-passages-ethics-mcat': () => import('./mcat-cars'),
  'mcat-cars-passages-comparative-mcat': () => import('./mcat-cars'),
  'mcat-cars-reasoning-argument-structure-mcat': () => import('./mcat-cars'),
  'mcat-cars-reasoning-assumptions-mcat': () => import('./mcat-cars'),
  'mcat-cars-reasoning-fallacies-mcat': () => import('./mcat-cars'),
  'mcat-cars-reasoning-strengthen-weaken-mcat': () => import('./mcat-cars'),
  // Bio/Biochem
  'mcat-biology': () => import('./mcat-biology'),
  'mcat-cell-biology-mcat': () => import('./lesson-built/mcat-cell-biology-mcat'), // alias
  'mcat-molecular-biology-mcat': () => import('./lesson-built/mcat-molecular-biology-mcat'),
  'mcat-microbiology-mcat': () => import('./lesson-built/mcat-microbiology-mcat'), // alias
  // Subtopic aliases → the shared bio pool, so the diagnostic's specific
  // recommendations (see mcat-practice/subtopic-map.ts) have a working exit
  // quiz and the remediation credit loop can clear them — the same pattern
  // the general-chemistry subtopics above already use.
  'mcat-cell-biology-organelles-mcat': () => import('./lesson-built/mcat-cell-biology-organelles-mcat'),
  'mcat-cell-biology-membrane-transport-mcat': () => import('./lesson-built/mcat-cell-biology-membrane-transport-mcat'),
  'mcat-cell-biology-signaling-mcat': () => import('./lesson-built/mcat-cell-biology-signaling-mcat'),
  'mcat-cell-biology-cell-cycle-mcat': () => import('./lesson-built/mcat-cell-biology-cell-cycle-mcat'),
  'mcat-molecular-biology-dna-replication-mcat': () => import('./lesson-built/mcat-molecular-biology-dna-replication-mcat'),
  // Lesson-built pools (./lesson-built.ts, owner request 2026-10-02): the quiz
  // covers exactly what the lesson teaches; the keyword-picked biology pool
  // served off-topic items (Golgi, macrolides…).
  'mcat-molecular-biology-transcription-mcat': () => import('./lesson-built/mcat-molecular-biology-transcription-mcat'),
  'mcat-molecular-biology-translation-mcat': () => import('./lesson-built/mcat-molecular-biology-translation-mcat'),
  'mcat-molecular-biology-biotechnology-mcat': () => import('./lesson-built/mcat-molecular-biology-biotechnology-mcat'),
  'mcat-microbiology-bacteria-mcat': () => import('./lesson-built/mcat-microbiology-bacteria-mcat'),
  'mcat-microbiology-viruses-mcat': () => import('./lesson-built/mcat-microbiology-viruses-mcat'),
  'mcat-microbiology-genetics-mcat': () => import('./lesson-built/mcat-microbiology-genetics-mcat'),
  'mcat-microbiology-genetics-regulation-mcat': () => import('./lesson-built/mcat-microbiology-genetics-regulation-mcat'), // second half of mcat-microbiology-genetics-mcat (part split, Nov 2026)
  'mcat-microbiology-antimicrobials-mcat': () => import('./lesson-built/mcat-microbiology-antimicrobials-mcat'),
  'mcat-organ-systems': () => import('./mcat-organ-systems'),
  'mcat-organ-systems-mcat': () => import('./lesson-built/mcat-organ-systems-mcat'), // alias
  'mcat-anatomy-physiology-mcat': () => import('./lesson-built/mcat-anatomy-physiology-mcat'), // alias
  'mcat-organ-systems-cardiovascular-mcat': () => import('./lesson-built/mcat-organ-systems-cardiovascular-mcat'),
  'mcat-organ-systems-respiratory-mcat': () => import('./lesson-built/mcat-organ-systems-respiratory-mcat'),
  'mcat-organ-systems-renal-mcat': () => import('./lesson-built/mcat-organ-systems-renal-mcat'),
  'mcat-organ-systems-endocrine-nervous-mcat': () => import('./lesson-built/mcat-organ-systems-endocrine-nervous-mcat'),
  'mcat-anatomy-physiology-musculoskeletal-mcat': () => import('./lesson-built/mcat-anatomy-physiology-musculoskeletal-mcat'),
  'mcat-anatomy-physiology-reproductive-mcat': () => import('./lesson-built/mcat-anatomy-physiology-reproductive-mcat'),
  'mcat-anatomy-physiology-sensory-mcat': () => import('./lesson-built/mcat-anatomy-physiology-sensory-mcat'),
  'mcat-anatomy-physiology-embryology-mcat': () => import('./lesson-built/mcat-anatomy-physiology-embryology-mcat'),
  'mcat-anatomy-physiology-organogenesis-mcat': () => import('./lesson-built/mcat-anatomy-physiology-organogenesis-mcat'), // second half of mcat-anatomy-physiology-embryology-mcat (part split, Nov 2026)
  'mcat-genetics-evolution': () => import('./mcat-genetics-evolution'),
  'mcat-genetics-evolution-mcat': () => import('./lesson-built/mcat-genetics-evolution-mcat'), // alias
  'mcat-genetics-evolution-mendelian-mcat': () => import('./lesson-built/mcat-genetics-evolution-mendelian-mcat'),
  'mcat-genetics-evolution-population-genetics-mcat': () => import('./lesson-built/mcat-genetics-evolution-population-genetics-mcat'),
  'mcat-genetics-evolution-natural-selection-mcat': () => import('./lesson-built/mcat-genetics-evolution-natural-selection-mcat'),
  'mcat-genetics-evolution-immunology-mcat': () => import('./lesson-built/mcat-genetics-evolution-immunology-mcat'),
  // Psych/Soc
  'mcat-psychology-sociology': () => import('./mcat-psychology-sociology'),
  'mcat-psychology-behavior-mcat': () => import('./lesson-built/mcat-psychology-behavior-mcat'),
  'mcat-sociology-mcat': () => import('./lesson-built/mcat-sociology-mcat'),
  'mcat-psychology-behavior-sensation-perception-mcat': () => import('./lesson-built/mcat-psychology-behavior-sensation-perception-mcat'),
  'mcat-psychology-behavior-learning-memory-mcat': () => import('./lesson-built/mcat-psychology-behavior-learning-memory-mcat'),
  'mcat-psychology-behavior-cognition-language-mcat': () => import('./lesson-built/mcat-psychology-behavior-cognition-language-mcat'),
  'mcat-psychology-behavior-development-mcat': () => import('./lesson-built/mcat-psychology-behavior-development-mcat'),
  'mcat-psychology-behavior-disorders-mcat': () => import('./lesson-built/mcat-psychology-behavior-disorders-mcat'),
  'mcat-sociology-structure-stratification-mcat': () => import('./lesson-built/mcat-sociology-structure-stratification-mcat'),
  'mcat-sociology-culture-socialization-mcat': () => import('./lesson-built/mcat-sociology-culture-socialization-mcat'),
  'mcat-sociology-groups-interaction-mcat': () => import('./lesson-built/mcat-sociology-groups-interaction-mcat'),
  'mcat-sociology-interaction-organizations-mcat': () => import('./lesson-built/mcat-sociology-interaction-organizations-mcat'), // second half of mcat-sociology-groups-interaction-mcat (part split, Nov 2026)
  'mcat-sociology-health-disparities-mcat': () => import('./lesson-built/mcat-sociology-health-disparities-mcat'),
  'mcat-science-passage-strategy-mcat': () => import('./mcat-psychology-sociology'), // alias
  'mcat-test-day-strategy-mcat': () => import('./mcat-psychology-sociology'), // alias
  // Remaining MCAT topics with full lessons + card decks that previously had
  // no quiz mapping at all (flashcards were permanently locked self-paced).
  // The psych pool also carries the research-methods/biostats authored
  // questions, which is why the stats/methods topics route here.
  'mcat-social-psychology-mcat': () => import('./lesson-built/mcat-social-psychology-mcat'),
  'mcat-biological-basis-behavior-mcat': () => import('./lesson-built/mcat-biological-basis-behavior-mcat'),
  'mcat-biostatistics-mcat': () => import('./lesson-built/mcat-biostatistics-mcat'),
  'mcat-research-methods-mcat': () => import('./lesson-built/mcat-research-methods-mcat'),
  'mcat-quantitative-skills-mcat': () => import('./mcat-psychology-sociology'),
  'mcat-science-passage-strategy-reading-mcat': () => import('./mcat-psychology-sociology'),
  'mcat-science-passage-strategy-figures-mcat': () => import('./mcat-psychology-sociology'),
  'mcat-science-passage-strategy-experimental-design-mcat': () => import('./mcat-psychology-sociology'),
  'mcat-science-passage-strategy-discrete-questions-mcat': () => import('./mcat-psychology-sociology'),
  'mcat-test-day-strategy-format-scoring-mcat': () => import('./mcat-psychology-sociology'),
  'mcat-test-day-strategy-section-specific-mcat': () => import('./mcat-psychology-sociology'),
  'mcat-test-day-strategy-study-planning-mcat': () => import('./mcat-psychology-sociology'),
  'mcat-test-day-strategy-test-day-logistics-mcat': () => import('./mcat-psychology-sociology'),

  // ═══════════════════════════════════════════════════
  // AP Biology Exit Quizzes
  // ═══════════════════════════════════════════════════
  'ap-biology': () => import('./ap-biology'),
  'ap-bio-chemistry-of-life': () => import('./ap-biology'),
  'ap-bio-cell-structure-function': () => import('./ap-biology'),
  'ap-bio-membrane-transport': () => import('./ap-biology'),
  'ap-bio-cell-cycle-mitosis': () => import('./ap-biology'),
  'ap-bio-cell-communication': () => import('./ap-biology'),
  'ap-bio-cellular-energetics': () => import('./ap-biology'),
  'ap-bio-photosynthesis': () => import('./ap-biology'),
  'ap-bio-meiosis': () => import('./ap-biology'),
  'ap-bio-mendelian-genetics': () => import('./ap-biology'),
  'ap-bio-molecular-genetics': () => import('./ap-biology'),
  'ap-bio-gene-regulation': () => import('./ap-biology'),
  'ap-bio-natural-selection': () => import('./ap-biology'),
  'ap-bio-evolution-evidence': () => import('./ap-biology'),
  'ap-bio-ecology-energy-flow': () => import('./ap-biology'),
  'ap-bio-population-ecology': () => import('./ap-biology'),
  'ap-bio-ecology-interactions': () => import('./ap-biology'),
  'ap-bio-immune-system': () => import('./ap-biology'),
  'ap-bio-biotechnology': () => import('./ap-biology'),
  'ap-bio-experimental-design': () => import('./ap-biology'),

  // AP Biology — actual topic slugs used by the routes (so /topics/<slug>/interactive
  // pages all surface a real exit quiz instead of skipping straight to competitive)
  'water-properties': () => import('./ap-biology'),
  'water-properties-biochemistry': () => import('./ap-biology'),
  'biological-macromolecules': () => import('./ap-biology'),
  'carbohydrates': () => import('./ap-biology'),
  'lipids': () => import('./ap-biology'),
  'proteins': () => import('./ap-biology'),
  'nucleic-acids': () => import('./ap-biology'),
  'enzyme-structure-function': () => import('./ap-biology'),
  'enzymes-metabolism': () => import('./ap-biology'),
  'enzyme-kinetics': () => import('./ap-biology'),
  'cell-structure-organelles': () => import('./ap-biology'),
  'cell-organelles': () => import('./ap-biology'),
  'prokaryotic-eukaryotic-cells': () => import('./ap-biology'),
  'cell-membrane-transport': () => import('./ap-biology'),
  'membrane-transport': () => import('./ap-biology'),
  'cell-compartmentalization': () => import('./ap-biology'),
  'cellular-respiration': () => import('./ap-biology'),
  'photosynthesis': () => import('./ap-biology'),
  'fitness-environment': () => import('./ap-biology'),
  'cell-communication-signaling': () => import('./ap-biology'),
  'cell-signaling': () => import('./ap-biology'),
  'cell-cycle-mitosis': () => import('./ap-biology'),
  'feedback-mechanisms': () => import('./ap-biology'),
  'meiosis': () => import('./ap-biology'),
  'meiosis-genetic-diversity': () => import('./ap-biology'),
  'mendelian-genetics': () => import('./ap-biology'),
  'non-mendelian-genetics': () => import('./ap-biology'),
  'chromosomal-inheritance': () => import('./ap-biology'),
  'chromosomal-inheritance-patterns': () => import('./ap-biology'),
  'dna-replication': () => import('./ap-biology'),
  'transcription-translation': () => import('./ap-biology'),
  'transcription-rna-processing': () => import('./ap-biology'),
  'translation': () => import('./ap-biology'),
  'gene-regulation': () => import('./ap-biology'),
  'natural-selection': () => import('./ap-biology'),
  'natural-selection-adaptation': () => import('./ap-biology'),
  'speciation': () => import('./ap-biology'),
  'speciation-macroevolution': () => import('./ap-biology'),
  'phylogeny-classification': () => import('./ap-biology'),
  'hardy-weinberg-equilibrium': () => import('./ap-biology'),
  'population-ecology': () => import('./ap-biology'),
  'population-community-ecology': () => import('./ap-biology'),
  'community-ecology': () => import('./ap-biology'),
  'ecosystems-energy': () => import('./ap-biology'),
  'population-dynamics': () => import('./ap-biology'),

  // ═══════════════════════════════════════════════════
  // AP Chemistry Exit Quizzes
  // ═══════════════════════════════════════════════════
  'ap-chemistry': () => import('./ap-chemistry'),
  // Atomic Structure & Properties
  'moles-molar-mass': () => import('./ap-chemistry'),
  'electron-configuration': () => import('./ap-chemistry'),
  'periodic-trends': () => import('./ap-chemistry'),
  'photoelectron-spectroscopy': () => import('./ap-chemistry'),
  // Molecular & Ionic Compound Structure
  'types-of-chemical-bonds': () => import('./ap-chemistry'),
  'lewis-structures-formal-charge': () => import('./ap-chemistry'),
  'vsepr-molecular-geometry': () => import('./ap-chemistry'),
  'hybridization-sigma-pi-bonds': () => import('./ap-chemistry'),
  // Intermolecular Forces
  'types-intermolecular-forces': () => import('./ap-chemistry'),
  'properties-states-matter': () => import('./ap-chemistry'),
  'solutions-solubility': () => import('./ap-chemistry'),
  'ideal-gas-law': () => import('./ap-chemistry'),
  'mixtures-separations': () => import('./ap-chemistry'),
  // Chemical Reactions
  'reaction-types': () => import('./ap-chemistry'),
  'stoichiometry-limiting-reactants': () => import('./ap-chemistry'),
  'net-ionic-equations': () => import('./ap-chemistry'),
  'oxidation-reduction-reactions': () => import('./ap-chemistry'),
  // Kinetics
  'reaction-rates-and-rate-laws': () => import('./ap-chemistry'),
  'integrated-rate-laws': () => import('./ap-chemistry'),
  'activation-energy-arrhenius': () => import('./ap-chemistry'),
  'reaction-mechanisms': () => import('./ap-chemistry'),
  // Thermodynamics
  'enthalpy-calorimetry': () => import('./ap-chemistry'),
  'entropy-second-law': () => import('./ap-chemistry'),
  'gibbs-free-energy': () => import('./ap-chemistry'),
  // Equilibrium
  'equilibrium-constants-expressions': () => import('./ap-chemistry'),
  'le-chatelier-equilibrium-shifts': () => import('./ap-chemistry'),
  'intro-equilibrium': () => import('./ap-chemistry'),
  'reaction-quotient-le-chatelier': () => import('./ap-chemistry'),
  'ice-tables-calculations': () => import('./ap-chemistry'),
  'solubility-ksp': () => import('./ap-chemistry'),
  // Acids & Bases
  'acid-base-theories-ph': () => import('./ap-chemistry'),
  'weak-acids-bases-ka-kb': () => import('./ap-chemistry'),
  'buffer-solutions-henderson-hasselbalch': () => import('./ap-chemistry'),
  'acid-base-titrations': () => import('./ap-chemistry'),
  // Electrochemistry
  'galvanic-cells-potentials': () => import('./ap-chemistry'),
  'nernst-equation-concentration': () => import('./ap-chemistry'),
  'electrolytic-cells-faraday': () => import('./ap-chemistry'),
  // Thermo Applications
  'spontaneity-free-energy-applications': () => import('./ap-chemistry'),
  'galvanic-cells-thermo-applications': () => import('./ap-chemistry'),
  'atomic-spectra': () => import('./ap-chemistry'),

  // ═══════════════════════════════════════════════════
  // AP Physics 1 Exit Quizzes
  // ═══════════════════════════════════════════════════
  'ap-physics-1': () => import('./ap-physics-1'),
  // Kinematics
  'one-dimensional-motion': () => import('./ap-physics-1'),
  'motion-graphs': () => import('./ap-physics-1'),
  'two-dimensional-motion': () => import('./ap-physics-1'),
  'projectile-motion': () => import('./ap-physics-1'),
  // Dynamics
  'newtons-first-second-laws': () => import('./ap-physics-1'),
  'newtons-third-law': () => import('./ap-physics-1'),
  'friction': () => import('./ap-physics-1'),
  'inclined-planes': () => import('./ap-physics-1'),
  // Energy
  'work-and-kinetic-energy': () => import('./ap-physics-1'),
  'gravitational-potential-energy': () => import('./ap-physics-1'),
  'elastic-potential-energy': () => import('./ap-physics-1'),
  'conservation-of-energy': () => import('./ap-physics-1'),
  // Momentum
  'momentum-and-impulse': () => import('./ap-physics-1'),
  'conservation-of-momentum': () => import('./ap-physics-1'),
  'collisions': () => import('./ap-physics-1'),
  // Circular Motion & Gravitation
  'uniform-circular-motion': () => import('./ap-physics-1'),
  'centripetal-force': () => import('./ap-physics-1'),
  'universal-gravitation': () => import('./ap-physics-1'),
  // Torque & Rotation
  'torque-and-equilibrium': () => import('./ap-physics-1'),
  'rotational-kinematics': () => import('./ap-physics-1'),
  'angular-momentum': () => import('./ap-physics-1'),
  // Simple Harmonic Motion (a.k.a. Oscillations in 2024-25 CED)
  'introduction-to-shm': () => import('./ap-physics-1'),
  'energy-in-shm': () => import('./ap-physics-1'),
  // Fluids (Unit 8 — added in 2024-25 CED)
  'fluids-density-and-pressure': () => import('./ap-physics-1'),
  'fluids-buoyancy': () => import('./ap-physics-1'),
  'fluids-continuity': () => import('./ap-physics-1'),
  'fluids-bernoulli': () => import('./ap-physics-1'),
  'power-physics': () => import('./ap-physics-1'),

  // ═══════════════════════════════════════════════════
  // AP Physics 2 Exit Quizzes
  // ═══════════════════════════════════════════════════
  'ap-physics-2': () => import('./ap-physics-2'),
  // Thermodynamics
  'temperature-and-heat': () => import('./ap-physics-2'),
  'kinetic-theory': () => import('./ap-physics-2'),
  'thermodynamic-laws': () => import('./ap-physics-2'),
  // Electricity
  'electric-charge-and-force': () => import('./ap-physics-2'),
  'electric-fields': () => import('./ap-physics-2'),
  'electric-potential': () => import('./ap-physics-2'),
  'capacitance': () => import('./ap-physics-2'),
  // Circuits
  'dc-circuits': () => import('./ap-physics-2'),
  'rc-circuits': () => import('./ap-physics-2'),
  // Magnetism
  'magnetic-fields': () => import('./ap-physics-2'),
  'electromagnetic-induction': () => import('./ap-physics-2'),
  // Optics
  'geometric-optics': () => import('./ap-physics-2'),
  'wave-optics': () => import('./ap-physics-2'),
  // Waves and sound (Topic rows: prisma/add-ap-physics2-missing-topics.ts)
  'wave-properties': () => import('./ap-physics-2'),
  'sound-waves': () => import('./ap-physics-2'),
  'standing-waves': () => import('./ap-physics-2'),
  // Modern Physics
  'quantum-mechanics': () => import('./ap-physics-2'),
  'nuclear-physics': () => import('./ap-physics-2'),
  'atomic-structure': () => import('./ap-physics-2'),
  'temperature-thermal-expansion': () => import('./ap-physics-2'),
  'heat-specific-heat': () => import('./ap-physics-2'),
  'laws-of-thermodynamics': () => import('./ap-physics-2'),
  'electric-charge-coulombs-law': () => import('./ap-physics-2'),
  'electric-fields-potential': () => import('./ap-physics-2'),
  'current-resistance-ohms-law': () => import('./ap-physics-2'),
  'series-parallel-circuits': () => import('./ap-physics-2'),
  'kirchhoffs-laws': () => import('./ap-physics-2'),
  'magnetic-fields-forces': () => import('./ap-physics-2'),
  'reflection-refraction': () => import('./ap-physics-2'),
  'lenses': () => import('./ap-physics-2'),
  'interference-diffraction': () => import('./ap-physics-2'),
  'photons-atomic-nuclear': () => import('./ap-physics-2'),

  // ═══════════════════════════════════════════════════
  // AP Physics C: Mechanics Exit Quizzes
  // ═══════════════════════════════════════════════════
  'ap-physics-c-mechanics': () => import('./ap-physics-c-mechanics'),
  // Kinematics
  'physics-c-1d-kinematics': () => import('./ap-physics-c-mechanics'),
  'physics-c-2d-kinematics': () => import('./ap-physics-c-mechanics'),
  'physics-c-variable-acceleration': () => import('./ap-physics-c-mechanics'),
  // Newton's Laws
  'physics-c-newtons-laws-calculus': () => import('./ap-physics-c-mechanics'),
  'physics-c-friction-inclines': () => import('./ap-physics-c-mechanics'),
  'physics-c-circular-motion': () => import('./ap-physics-c-mechanics'),
  // Work, Energy, Power
  'physics-c-work-power': () => import('./ap-physics-c-mechanics'),
  'physics-c-conservative-forces': () => import('./ap-physics-c-mechanics'),
  'physics-c-potential-energy-curves': () => import('./ap-physics-c-mechanics'),
  // Momentum
  'physics-c-momentum-collisions': () => import('./ap-physics-c-mechanics'),
  'physics-c-center-of-mass': () => import('./ap-physics-c-mechanics'),
  'physics-c-variable-mass': () => import('./ap-physics-c-mechanics'),
  // Rotation & Oscillation
  'physics-c-rotational-kinematics-dynamics': () => import('./ap-physics-c-mechanics'),
  'physics-c-angular-momentum': () => import('./ap-physics-c-mechanics'),
  'physics-c-simple-harmonic-motion': () => import('./ap-physics-c-mechanics'),
  'physics-c-universal-gravitation': () => import('./ap-physics-c-mechanics'),

  // ═══════════════════════════════════════════════════
  // AP Physics C: E&M Exit Quizzes
  // ═══════════════════════════════════════════════════
  'ap-physics-c-em': () => import('./ap-physics-c-em'),
  // Electrostatics
  'physics-c-coulomb-law': () => import('./ap-physics-c-em'),
  'physics-c-electric-fields': () => import('./ap-physics-c-em'),
  'physics-c-gauss-law': () => import('./ap-physics-c-em'),
  // Electric Potential
  'physics-c-electric-potential': () => import('./ap-physics-c-em'),
  'physics-c-conductors-equilibrium': () => import('./ap-physics-c-em'),
  'physics-c-potential-energy': () => import('./ap-physics-c-em'),
  // Capacitors & Dielectrics
  'physics-c-capacitors': () => import('./ap-physics-c-em'),
  'physics-c-dielectrics': () => import('./ap-physics-c-em'),
  'physics-c-energy-density': () => import('./ap-physics-c-em'),
  // Circuits
  'physics-c-dc-circuits': () => import('./ap-physics-c-em'),
  'physics-c-rc-circuits': () => import('./ap-physics-c-em'),
  'physics-c-power-circuits': () => import('./ap-physics-c-em'),
  // Magnetism & EM Induction
  'physics-c-magnetic-forces': () => import('./ap-physics-c-em'),
  'physics-c-magnetic-field-sources': () => import('./ap-physics-c-em'),
  'physics-c-faraday-induction': () => import('./ap-physics-c-em'),
  'physics-c-inductance-rl': () => import('./ap-physics-c-em'),
  'physics-c-maxwell-equations': () => import('./ap-physics-c-em'),
  'physics-c-electric-field-coulomb': () => import('./ap-physics-c-em'),
  'physics-c-capacitors-dielectrics': () => import('./ap-physics-c-em'),
  'physics-c-inductance-rl-circuits': () => import('./ap-physics-c-em'),

  // ═══════════════════════════════════════════════════
  // AP Calculus AB Exit Quizzes
  // ═══════════════════════════════════════════════════
  'ap-calculus-ab': () => import('./ap-calculus-ab'),
  'limits-continuity-calcab': () => import('./ap-calculus-ab'),
  'what-is-a-limit': () => import('./ap-calculus-ab'),
  'estimating-limits-tables': () => import('./ap-calculus-ab'),
  'estimating-limits-graphs': () => import('./ap-calculus-ab'),
  'one-sided-limits': () => import('./ap-calculus-ab'),
  'direct-substitution-method': () => import('./ap-calculus-ab'),
  'factoring-method-limits': () => import('./ap-calculus-ab'),
  'rationalizing-technique-limits': () => import('./ap-calculus-ab'),
  'limits-at-infinity': () => import('./ap-calculus-ab'),
  'infinite-limits-vertical-asymptotes': () => import('./ap-calculus-ab'),
  'continuity-introduction': () => import('./ap-calculus-ab'),
  'types-of-discontinuity': () => import('./ap-calculus-ab'),
  'continuity-ivt-calcab': () => import('./ap-calculus-ab'),
  'definition-of-derivative-calcab': () => import('./ap-calculus-ab'),
  'basic-differentiation-rules-calcab': () => import('./ap-calculus-ab'),
  'chain-rule-calcab': () => import('./ap-calculus-ab'),
  'inverse-functions-derivatives-calcab': () => import('./ap-calculus-ab'),
  'derivatives-exp-log-calcab': () => import('./ap-calculus-ab'),
  'implicit-differentiation-calcab': () => import('./ap-calculus-ab'),
  'applications-of-derivatives-calcab': () => import('./ap-calculus-ab'),
  'concavity-inflection-points-calcab': () => import('./ap-calculus-ab'),
  'related-rates-calcab': () => import('./ap-calculus-ab'),
  'optimization-calcab': () => import('./ap-calculus-ab'),
  'linearization-differentials-calcab': () => import('./ap-calculus-ab'),
  'theorem-applications-calcab': () => import('./ap-calculus-ab'),
  'particle-motion-calcab': () => import('./ap-calculus-ab'),
  'lhopitals-rule': () => import('./ap-calculus-ab'),
  'definite-integrals-calcab': () => import('./ap-calculus-ab'),
  'antiderivatives-indefinite-integrals-calcab': () => import('./ap-calculus-ab'),
  'u-substitution-calcab': () => import('./ap-calculus-ab'),
  'accumulation-functions-calcab': () => import('./ap-calculus-ab'),
  'area-between-curves-calcab': () => import('./ap-calculus-ab'),
  'volumes-of-revolution-calcab': () => import('./ap-calculus-ab'),
  'integration-applications-calcab': () => import('./ap-calculus-ab'),
  'differential-equations-calcab': () => import('./ap-calculus-ab'),
  'exponential-models-calcab': () => import('./ap-calculus-ab'),
  'tables-data-calcab': () => import('./ap-calculus-ab'),
  'free-response-strategies-calcab': () => import('./ap-calculus-ab'),
  'ap-exam-review-calcab': () => import('./ap-calculus-ab'),
  'limits-at-infinity-calcab': () => import('./ap-calculus-ab'),

  // ═══════════════════════════════════════════════════
  // AP Calculus BC Exit Quizzes
  // ═══════════════════════════════════════════════════
  'ap-calculus-bc': () => import('./ap-calculus-bc'),
  'integration-by-parts-calcbc': () => import('./ap-calculus-bc'),
  'partial-fractions-calcbc': () => import('./ap-calculus-bc'),
  'improper-integrals-calcbc': () => import('./ap-calculus-bc'),
  'advanced-integration-calcbc': () => import('./ap-calculus-bc'),
  'parametric-curves-calculus-calcbc': () => import('./ap-calculus-bc'),
  'polar-calculus-calcbc': () => import('./ap-calculus-bc'),
  'vector-valued-functions-calcbc': () => import('./ap-calculus-bc'),
  'arc-length-surface-area-calcbc': () => import('./ap-calculus-bc'),
  'infinite-sequences-calcbc': () => import('./ap-calculus-bc'),
  'infinite-series-calcbc': () => import('./ap-calculus-bc'),
  'convergence-tests-summary-calcbc': () => import('./ap-calculus-bc'),
  'alternating-series-calcbc': () => import('./ap-calculus-bc'),
  'power-series-calcbc': () => import('./ap-calculus-bc'),
  'taylor-maclaurin-series-calcbc': () => import('./ap-calculus-bc'),
  'lagrange-error-bound-calcbc': () => import('./ap-calculus-bc'),
  'series-applications-calcbc': () => import('./ap-calculus-bc'),
  'euler-method-advanced-calcbc': () => import('./ap-calculus-bc'),
  'logistic-models-calcbc': () => import('./ap-calculus-bc'),
  'bc-exam-strategies-calcbc': () => import('./ap-calculus-bc'),
  'review-connections-calcbc': () => import('./ap-calculus-bc'),

  // ═══════════════════════════════════════════════════
  // Pre-Algebra Exit Quizzes
  // ═══════════════════════════════════════════════════
  'pre-algebra': () => import('./pre-algebra'),
  'pre-algebra-integers': () => import('./pre-algebra'),
  'pre-algebra-fractions': () => import('./pre-algebra'),
  'pre-algebra-decimals': () => import('./pre-algebra'),
  'pre-algebra-percents': () => import('./pre-algebra'),
  'pre-algebra-ratios': () => import('./pre-algebra'),
  'pre-algebra-expressions': () => import('./pre-algebra'),
  'pre-algebra-equations': () => import('./pre-algebra'),
  'pre-algebra-inequalities': () => import('./pre-algebra'),
  'pre-algebra-geometry': () => import('./pre-algebra'),
  'pre-algebra-exponents': () => import('./pre-algebra'),
  'pre-algebra-data-graphs': () => import('./pre-algebra'),
  'integers-operations': () => import('./pre-algebra'),
  'fractions-operations': () => import('./pre-algebra'),
  'decimals-operations': () => import('./pre-algebra'),
  'percents-basics': () => import('./pre-algebra'),
  'ratios-proportions': () => import('./pre-algebra'),
  'order-of-operations': () => import('./pre-algebra'),

  // ═══════════════════════════════════════════════════
  // Algebra 1 Exit Quizzes
  // ═══════════════════════════════════════════════════
  'algebra-1': () => import('./algebra-1'),
  'algebraic-expressions': () => import('./algebra-1'),
  'one-step-equations': () => import('./algebra-1'),
  'multi-step-equations': () => import('./algebra-1'),
  'slope-intercept-form': () => import('./algebra-1'),
  'point-slope-form': () => import('./algebra-1'),
  'graphing-linear-equations': () => import('./algebra-1'),
  'substitution-method': () => import('./algebra-1'),
  'elimination-method': () => import('./algebra-1'),
  'systems-word-problems': () => import('./algebra-1'),
  'linear-inequalities': () => import('./algebra-1'),
  'compound-inequalities': () => import('./algebra-1'),
  'absolute-value-inequalities': () => import('./algebra-1'),
  'polynomial-operations': () => import('./algebra-1'),
  'factoring-trinomials': () => import('./algebra-1'),
  'factoring-special-products': () => import('./algebra-1'),
  'exponent-rules': () => import('./algebra-1'),
  'scientific-notation': () => import('./algebra-1'),
  'simplifying-radicals': () => import('./algebra-1'),
  'solving-linear-equations-algebra1': () => import('./algebra-1'),
  'graphing-linear-equations-algebra1': () => import('./algebra-1'),
  'linear-inequalities-algebra1': () => import('./algebra-1'),
  'solving-systems-algebra1': () => import('./algebra-1'),
  'graphing-systems-algebra1': () => import('./algebra-1'),
  'factoring-algebra1': () => import('./algebra-1'),
  'exponent-rules-algebra1': () => import('./algebra-1'),
  'solving-quadratics-algebra1': () => import('./algebra-1'),
  'functions-basics-algebra1': () => import('./algebra-1'),
  'domain-range-algebra1': () => import('./algebra-1'),

  // ═══════════════════════════════════════════════════
  // Algebra 2 Exit Quizzes
  // ═══════════════════════════════════════════════════
  'algebra-2': () => import('./algebra-2'),
  'algebra2': () => import('./algebra-2'),
  'completing-the-square': () => import('./algebra-2'),
  'quadratic-formula': () => import('./algebra-2'),
  'vertex-form': () => import('./algebra-2'),
  'polynomial-long-division': () => import('./algebra-2'),
  'synthetic-division': () => import('./algebra-2'),
  'polynomial-zeros': () => import('./algebra-2'),
  'simplifying-rationals': () => import('./algebra-2'),
  'rational-equations': () => import('./algebra-2'),
  'complex-fractions': () => import('./algebra-2'),
  'exponential-growth-decay': () => import('./algebra-2'),
  'logarithm-properties': () => import('./algebra-2'),
  'solving-log-equations': () => import('./algebra-2'),
  'radical-equations': () => import('./algebra-2'),
  'complex-numbers': () => import('./ap-precalculus'),
  'rational-exponents': () => import('./algebra-2'),
  'arithmetic-geometric-sequences': () => import('./algebra-2'),
  'binomial-theorem': () => import('./algebra-2'),
  'counting-probability': () => import('./algebra-2'),
  'polynomial-operations-algebra2': () => import('./algebra-2'),
  'factoring-polynomials-algebra2': () => import('./algebra-2'),
  'polynomial-theorems-algebra2': () => import('./algebra-2'),
  'rational-equations-algebra2': () => import('./algebra-2'),
  'exponential-functions-algebra2': () => import('./algebra-2'),
  'logarithmic-functions-algebra2': () => import('./algebra-2'),
  'complex-numbers-intro-algebra2': () => import('./algebra-2'),
  'radical-equations-algebra2': () => import('./algebra-2'),
  'algebra2-exponential-logarithmic': () => import('./algebra-2'),
  'algebra2-polynomial-functions': () => import('./algebra-2'),
  'algebra2-rational-expressions': () => import('./algebra-2'),
  'algebra2-sequences-series': () => import('./algebra-2'),
  'algebra2-complex-numbers': () => import('./algebra-2'),

  // ═══════════════════════════════════════════════════
  // Geometry Exit Quizzes
  // ═══════════════════════════════════════════════════
  'geometry': () => import('./geometry'),
  'triangle-congruence': () => import('./geometry'),
  'cpctc': () => import('./geometry'),
  'isosceles-equilateral-triangles': () => import('./geometry'),
  'similar-triangles': () => import('./geometry'),
  'proportional-relationships': () => import('./geometry'),
  'triangle-proportionality': () => import('./geometry'),
  'pythagorean-theorem': () => import('./geometry'),
  'special-right-triangles': () => import('./geometry'),
  'basic-trigonometry': () => import('./geometry'),
  'circle-theorems': () => import('./geometry'),
  'arc-length-sector-area': () => import('./geometry'),
  'inscribed-angles': () => import('./geometry'),
  'area-of-polygons': () => import('./geometry'),
  'surface-area': () => import('./geometry'),
  'volume-formulas': () => import('./geometry'),
  'distance-midpoint': () => import('./geometry'),
  'transformations': () => import('./geometry'),
  'slope-parallel-perpendicular': () => import('./geometry'),

  // ═══════════════════════════════════════════════════
  // Pre-Calculus Exit Quizzes
  // ═══════════════════════════════════════════════════
  'ap-precalculus': () => import('./pre-calculus'),
  'ap-precalculus-functions': () => import('./pre-calculus'),
  'ap-precalculus-polynomials': () => import('./pre-calculus'),
  'ap-precalculus-rational-functions': () => import('./pre-calculus'),
  'ap-precalculus-exponentials-logs': () => import('./pre-calculus'),
  'ap-precalculus-trig-unit-circle': () => import('./pre-calculus'),
  'ap-precalculus-trig-identities': () => import('./pre-calculus'),
  'ap-precalculus-inverse-trig': () => import('./pre-calculus'),
  'ap-precalculus-sequences-series': () => import('./pre-calculus'),
  // 'ap-precalculus-law-of-sines-cosines' and 'ap-precalculus-polar-vectors' removed Oct 2026:
  // CED Unit 4 / Law of Sines are not on the AP exam (precalc-final PLAN.md).

  'pre-calculus': () => import('./pre-calculus'),
  'precalculus': () => import('./pre-calculus'),
  'function-analysis': () => import('./pre-calculus'),
  'domain-range': () => import('./pre-calculus'),
  'polynomial-functions': () => import('./pre-calculus'),
  'rational-functions': () => import('./pre-calculus'),
  'zeros-of-polynomials': () => import('./pre-calculus'),
  'exponential-functions': () => import('./pre-calculus'),
  'logarithmic-functions': () => import('./ap-precalculus'),
  'exponential-equations': () => import('./pre-calculus'),
  'unit-circle': () => import('./pre-calculus'),
  'trig-identities': () => import('./pre-calculus'),
  'trig-equations': () => import('./pre-calculus'),
  'law-of-sines': () => import('./pre-calculus'),
  'law-of-cosines': () => import('./pre-calculus'),
  'inverse-trig': () => import('./pre-calculus'),
  'arithmetic-sequences': () => import('./pre-calculus'),
  'geometric-sequences': () => import('./pre-calculus'),
  'polar-coordinates': () => import('./ap-precalculus'),
  'polynomial-functions-precalc': () => import('./ap-precalculus'),
  'rational-functions-precalc': () => import('./ap-precalculus'),
  'exponential-functions-precalc': () => import('./ap-precalculus'),
  'logarithmic-functions-precalc': () => import('./ap-precalculus'),
  'exponential-logarithmic-modeling-precalc': () => import('./ap-precalculus'),
  'function-modeling-precalc': () => import('./ap-precalculus'),
  'function-composition-inverses-precalc': () => import('./ap-precalculus'),
  'transformations-precalc': () => import('./ap-precalculus'),
  'trigonometric-functions-precalc': () => import('./ap-precalculus'),
  'trigonometric-identities-precalc': () => import('./ap-precalculus'),
  'inverse-trig-functions-precalc': () => import('./ap-precalculus'),
  'polar-coordinates-precalc': () => import('./ap-precalculus'),
  'function-transformations': () => import('./ap-precalculus'),
  'piecewise-functions': () => import('./ap-precalculus'),
  'rates-of-change': () => import('./ap-precalculus'),
  'sequences-arithmetic-geometric': () => import('./ap-precalculus'),
  'rational-functions-asymptotes-precalc': () => import('./ap-precalculus'),
  'polynomial-functions-end-behavior': () => import('./ap-precalculus'),
  'rational-functions-asymptotes': () => import('./ap-precalculus'),
  'polynomial-division-remainder-theorem': () => import('./ap-precalculus'),
  'fundamental-theorem-algebra': () => import('./ap-precalculus'),
  'solving-rational-inequalities': () => import('./ap-precalculus'),
  'degrees-and-radians': () => import('./ap-precalculus'),
  'the-unit-circle': () => import('./ap-precalculus'),
  'sum-difference-identities': () => import('./ap-precalculus'),
  'graphing-trig-functions': () => import('./ap-precalculus'),
  'double-half-angle-identities': () => import('./ap-precalculus'),
  'solving-trig-equations': () => import('./ap-precalculus'),
  'sequences-series-precalc': () => import('./ap-precalculus'),
  'rates-of-change-precalc': () => import('./ap-precalculus'),
  'precalc-frq-strategies': () => import('./ap-precalculus'),
  'precalc-exam-review': () => import('./ap-precalculus'),

  // ═══════════════════════════════════════════════════
  // Grade 8 Math Exit Quizzes
  // ═══════════════════════════════════════════════════
  'grade-8-math': () => import('./grade-8-math'),
  'rational-irrational-numbers': () => import('./grade-8-math'),
  'approximating-irrationals': () => import('./grade-8-math'),
  'comparing-real-numbers': () => import('./grade-8-math'),
  'integer-exponents': () => import('./grade-8-math'),
  'solving-linear-equations': () => import('./grade-8-math'),
  'defining-functions': () => import('./grade-8-math'),
  'linear-functions-grade8': () => import('./grade-8-math'),
  'comparing-functions': () => import('./grade-8-math'),
  'pythagorean-theorem-grade8': () => import('./grade-8-math'),
  'volume-cylinders-cones-spheres': () => import('./grade-8-math'),
  'transformations-grade8': () => import('./grade-8-math'),
  'scatter-plots': () => import('./grade-8-math'),
  'two-way-tables': () => import('./grade-8-math'),
  'line-of-best-fit': () => import('./grade-8-math'),
  'unit-rates': () => import('./grade-8-math'),
  'proportional-relationships-grade8': () => import('./grade-8-math'),
  'slope-as-rate-of-change': () => import('./grade-8-math'),

  // ═══════════════════════════════════════════════════
  // AP Psychology Exit Quizzes
  // ═══════════════════════════════════════════════════
  'ap-psychology': () => import('./ap-psychology'),
  'history-approaches-psychology': () => import('./ap-psychology'),
  'biological-bases-brain': () => import('./ap-psychology'),
  'genetics-behavior': () => import('./ap-psychology'),
  'sensation-sensory-processing': () => import('./ap-psychology'),
  'perception-attention': () => import('./ap-psychology'),
  'classical-conditioning': () => import('./ap-psychology'),
  'operant-conditioning': () => import('./ap-psychology'),
  'observational-learning-cognition': () => import('./ap-psychology'),
  'memory-encoding-storage': () => import('./ap-psychology'),
  'retrieval-forgetting': () => import('./ap-psychology'),
  'thinking-problem-solving': () => import('./ap-psychology'),
  'language-intelligence': () => import('./ap-psychology'),
  'prenatal-childhood-development': () => import('./ap-psychology'),
  'adolescence-adulthood': () => import('./ap-psychology'),
  'motivation-theories': () => import('./ap-psychology'),
  'emotion-stress': () => import('./ap-psychology'),
  'personality-theories': () => import('./ap-psychology'),
  'psychological-disorders-overview': () => import('./ap-psychology'),
  'mood-psychotic-disorders': () => import('./ap-psychology'),
  'treatment-therapy': () => import('./ap-psychology'),
  'social-influence-conformity': () => import('./ap-psychology'),
  'attitudes-persuasion': () => import('./ap-psychology'),
  'group-behavior-prejudice': () => import('./ap-psychology'),

  // ═══════════════════════════════════════════════════
  // AP Statistics Exit Quizzes
  // ═══════════════════════════════════════════════════
  'ap-statistics': () => import('./ap-statistics'),
  'types-data-sampling': () => import('./ap-statistics'),
  'displaying-distributions-graphs': () => import('./ap-statistics'),
  'describing-distributions': () => import('./ap-statistics'),
  'measures-of-center': () => import('./ap-statistics'),
  'measures-of-spread': () => import('./ap-statistics'),
  'normal-distributions': () => import('./ap-statistics'),
  'sampling-methods': () => import('./ap-statistics'),
  'observational-vs-experiments': () => import('./ap-statistics'),
  'experimental-design': () => import('./ap-statistics'),
  'bias-sampling-surveys': () => import('./ap-statistics'),
  'basic-probability-rules': () => import('./ap-statistics'),
  'conditional-probability': () => import('./ap-statistics'),
  'independence': () => import('./ap-statistics'),
  'discrete-random-variables': () => import('./ap-statistics'),
  'binomial-distribution': () => import('./ap-statistics'),
  'continuous-random-variables': () => import('./ap-statistics'),
  'sampling-distributions': () => import('./ap-statistics'),
  'central-limit-theorem': () => import('./ap-statistics'),
  'ci-proportions': () => import('./ap-statistics'),
  'ci-means': () => import('./ap-statistics'),
  'interpreting-ci': () => import('./ap-statistics'),
  'hypothesis-testing-framework': () => import('./ap-statistics'),
  'type-errors': () => import('./ap-statistics'),
  'tests-proportions': () => import('./ap-statistics'),
  'tests-means': () => import('./ap-statistics'),
  'paired-data': () => import('./ap-statistics'),
  'chi-square-tests': () => import('./ap-statistics'),
  'scatterplots-correlation': () => import('./ap-statistics'),
  'least-squares-regression': () => import('./ap-statistics'),
  'residuals-residual-plots': () => import('./ap-statistics'),
  'coefficient-determination': () => import('./ap-statistics'),
  // CED-aligned topics added in Phase 3
  'mean-sd-random-variables': () => import('./ap-statistics'),
  'sampling-distribution-sample-mean': () => import('./ap-statistics'),
  'sampling-distribution-sample-proportion': () => import('./ap-statistics'),
  'two-sample-proportions': () => import('./ap-statistics'),
  'two-sample-means': () => import('./ap-statistics'),
  'chi-square-independence-homogeneity': () => import('./ap-statistics'),

  // ═══════════════════════════════════════════════════
  // ACT Exit Quizzes
  // ═══════════════════════════════════════════════════
  // Math
  'act-pre-algebra-basics-act': () => import('./lesson-built/act-pre-algebra-basics-act'),
  'act-algebra-equations-act': () => import('./lesson-built/act-algebra-equations-act'),
  'act-intermediate-algebra-act': () => import('./lesson-built/act-intermediate-algebra-act'),
  'act-coordinate-geometry-act': () => import('./lesson-built/act-coordinate-geometry-act'),
  'act-plane-geometry-act': () => import('./lesson-built/act-plane-geometry-act'),
  'act-trigonometry-act': () => import('./lesson-built/act-trigonometry-act'),
  'act-statistics-probability-act': () => import('./lesson-built/act-statistics-probability-act'),
  // English
  'act-english-grammar-act': () => import('./lesson-built/act-english-grammar-act'),
  'act-english-rhetorical-act': () => import('./lesson-built/act-english-rhetorical-act'),
  'act-english-punctuation-act': () => import('./lesson-built/act-english-punctuation-act'),
  'act-english-strategy-act': () => import('./lesson-built/act-english-strategy-act'),
  // Reading
  'act-reading-main-ideas-act': () => import('./lesson-built/act-reading-main-ideas-act'),
  'act-reading-passage-types-act': () => import('./lesson-built/act-reading-passage-types-act'),
  'act-reading-strategy-act': () => import('./lesson-built/act-reading-strategy-act'),
  'act-reading-science-tips-act': () => import('./lesson-built/act-reading-science-tips-act'),
  // Science
  'act-science-data-act': () => import('./lesson-built/act-science-data-act'),
  'act-science-experiments-act': () => import('./lesson-built/act-science-experiments-act'),
  'act-science-reasoning-act': () => import('./lesson-built/act-science-reasoning-act'),
  // Strategy
  'act-math-strategy-act': () => import('./lesson-built/act-math-strategy-act'),
  'act-test-day-strategy-act': () => import('./lesson-built/act-test-day-strategy-act'),
  // ── ACT rebuild (generated by scripts/act-rebuild/register.ts) ──
  'act-numbers-fractions-percents-act': () => import('./lesson-built/act-numbers-fractions-percents-act'),
  'act-ratios-rates-proportions-act': () => import('./lesson-built/act-ratios-rates-proportions-act'),
  'act-exponents-roots-act': () => import('./lesson-built/act-exponents-roots-act'),
  'act-linear-equations-inequalities-act': () => import('./lesson-built/act-linear-equations-inequalities-act'),
  'act-systems-word-problems-act': () => import('./lesson-built/act-systems-word-problems-act'),
  'act-lines-coordinate-plane-act': () => import('./lesson-built/act-lines-coordinate-plane-act'),
  'act-quadratics-polynomials-act': () => import('./lesson-built/act-quadratics-polynomials-act'),
  'act-functions-act': () => import('./lesson-built/act-functions-act'),
  'act-rational-radical-expressions-act': () => import('./lesson-built/act-rational-radical-expressions-act'),
  'act-exponentials-logarithms-act': () => import('./lesson-built/act-exponentials-logarithms-act'),
  'act-sequences-matrices-complex-act': () => import('./lesson-built/act-sequences-matrices-complex-act'),
  'act-angles-triangles-polygons-act': () => import('./lesson-built/act-angles-triangles-polygons-act'),
  'act-circles-area-volume-act': () => import('./lesson-built/act-circles-area-volume-act'),
  'act-right-triangle-trig-act': () => import('./lesson-built/act-right-triangle-trig-act'),
  'act-unit-circle-trig-graphs-act': () => import('./lesson-built/act-unit-circle-trig-graphs-act'),
  'act-statistics-data-act': () => import('./lesson-built/act-statistics-data-act'),
  'act-counting-probability-act': () => import('./lesson-built/act-counting-probability-act'),
  'act-math-pacing-strategy-act': () => import('./lesson-built/act-math-pacing-strategy-act'),
  'act-english-sentence-structure-act': () => import('./lesson-built/act-english-sentence-structure-act'),
  'act-english-commas-act': () => import('./lesson-built/act-english-commas-act'),
  'act-english-punctuation-marks-act': () => import('./lesson-built/act-english-punctuation-marks-act'),
  'act-english-agreement-act': () => import('./lesson-built/act-english-agreement-act'),
  'act-english-verbs-modifiers-act': () => import('./lesson-built/act-english-verbs-modifiers-act'),
  'act-english-word-choice-concision-act': () => import('./lesson-built/act-english-word-choice-concision-act'),
  'act-english-transitions-organization-act': () => import('./lesson-built/act-english-transitions-organization-act'),
  'act-english-adding-deleting-purpose-act': () => import('./lesson-built/act-english-adding-deleting-purpose-act'),
  'act-english-pacing-strategy-act': () => import('./lesson-built/act-english-pacing-strategy-act'),
  'act-reading-main-idea-summary-act': () => import('./lesson-built/act-reading-main-idea-summary-act'),
  'act-reading-details-relationships-act': () => import('./lesson-built/act-reading-details-relationships-act'),
  'act-reading-inferences-act': () => import('./lesson-built/act-reading-inferences-act'),
  'act-reading-words-in-context-act': () => import('./lesson-built/act-reading-words-in-context-act'),
  'act-reading-purpose-tone-view-act': () => import('./lesson-built/act-reading-purpose-tone-view-act'),
  'act-reading-structure-function-act': () => import('./lesson-built/act-reading-structure-function-act'),
  'act-reading-paired-arguments-act': () => import('./lesson-built/act-reading-paired-arguments-act'),
  'act-reading-passage-genres-act': () => import('./lesson-built/act-reading-passage-genres-act'),
  'act-reading-pacing-strategy-act': () => import('./lesson-built/act-reading-pacing-strategy-act'),
  'act-science-tables-graphs-act': () => import('./lesson-built/act-science-tables-graphs-act'),
  'act-science-trends-predictions-act': () => import('./lesson-built/act-science-trends-predictions-act'),
  'act-science-combining-figures-act': () => import('./lesson-built/act-science-combining-figures-act'),
  'act-science-experimental-design-act': () => import('./lesson-built/act-science-experimental-design-act'),
  'act-science-research-summaries-act': () => import('./lesson-built/act-science-research-summaries-act'),
  'act-science-conflicting-viewpoints-act': () => import('./lesson-built/act-science-conflicting-viewpoints-act'),
  'act-science-evaluating-hypotheses-act': () => import('./lesson-built/act-science-evaluating-hypotheses-act'),
  'act-science-background-knowledge-act': () => import('./lesson-built/act-science-background-knowledge-act'),
  'act-science-math-units-act': () => import('./lesson-built/act-science-math-units-act'),
  'act-science-pacing-strategy-act': () => import('./lesson-built/act-science-pacing-strategy-act'),
  'act-numbers-fractions-percents-foundations-act': () => Promise.all([import('./lesson-built/act-numbers-fractions-percents-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'easy', 'act-numbers-fractions-percents-foundations-act')),
  'act-numbers-fractions-percents-thirty-plus-act': () => Promise.all([import('./lesson-built/act-numbers-fractions-percents-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'hard', 'act-numbers-fractions-percents-thirty-plus-act')),
  'act-ratios-rates-proportions-foundations-act': () => Promise.all([import('./lesson-built/act-ratios-rates-proportions-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'easy', 'act-ratios-rates-proportions-foundations-act')),
  'act-ratios-rates-proportions-thirty-plus-act': () => Promise.all([import('./lesson-built/act-ratios-rates-proportions-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'hard', 'act-ratios-rates-proportions-thirty-plus-act')),
  'act-exponents-roots-foundations-act': () => Promise.all([import('./lesson-built/act-exponents-roots-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'easy', 'act-exponents-roots-foundations-act')),
  'act-exponents-roots-thirty-plus-act': () => Promise.all([import('./lesson-built/act-exponents-roots-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'hard', 'act-exponents-roots-thirty-plus-act')),
  'act-linear-equations-inequalities-foundations-act': () => Promise.all([import('./lesson-built/act-linear-equations-inequalities-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'easy', 'act-linear-equations-inequalities-foundations-act')),
  'act-linear-equations-inequalities-thirty-plus-act': () => Promise.all([import('./lesson-built/act-linear-equations-inequalities-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'hard', 'act-linear-equations-inequalities-thirty-plus-act')),
  'act-systems-word-problems-foundations-act': () => Promise.all([import('./lesson-built/act-systems-word-problems-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'easy', 'act-systems-word-problems-foundations-act')),
  'act-systems-word-problems-thirty-plus-act': () => Promise.all([import('./lesson-built/act-systems-word-problems-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'hard', 'act-systems-word-problems-thirty-plus-act')),
  'act-lines-coordinate-plane-foundations-act': () => Promise.all([import('./lesson-built/act-lines-coordinate-plane-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'easy', 'act-lines-coordinate-plane-foundations-act')),
  'act-lines-coordinate-plane-thirty-plus-act': () => Promise.all([import('./lesson-built/act-lines-coordinate-plane-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'hard', 'act-lines-coordinate-plane-thirty-plus-act')),
  'act-quadratics-polynomials-foundations-act': () => Promise.all([import('./lesson-built/act-quadratics-polynomials-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'easy', 'act-quadratics-polynomials-foundations-act')),
  'act-quadratics-polynomials-thirty-plus-act': () => Promise.all([import('./lesson-built/act-quadratics-polynomials-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'hard', 'act-quadratics-polynomials-thirty-plus-act')),
  'act-functions-foundations-act': () => Promise.all([import('./lesson-built/act-functions-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'easy', 'act-functions-foundations-act')),
  'act-functions-thirty-plus-act': () => Promise.all([import('./lesson-built/act-functions-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'hard', 'act-functions-thirty-plus-act')),
  'act-rational-radical-expressions-foundations-act': () => Promise.all([import('./lesson-built/act-rational-radical-expressions-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'easy', 'act-rational-radical-expressions-foundations-act')),
  'act-rational-radical-expressions-thirty-plus-act': () => Promise.all([import('./lesson-built/act-rational-radical-expressions-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'hard', 'act-rational-radical-expressions-thirty-plus-act')),
  'act-exponentials-logarithms-foundations-act': () => Promise.all([import('./lesson-built/act-exponentials-logarithms-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'easy', 'act-exponentials-logarithms-foundations-act')),
  'act-exponentials-logarithms-thirty-plus-act': () => Promise.all([import('./lesson-built/act-exponentials-logarithms-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'hard', 'act-exponentials-logarithms-thirty-plus-act')),
  'act-sequences-matrices-complex-foundations-act': () => Promise.all([import('./lesson-built/act-sequences-matrices-complex-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'easy', 'act-sequences-matrices-complex-foundations-act')),
  'act-sequences-matrices-complex-thirty-plus-act': () => Promise.all([import('./lesson-built/act-sequences-matrices-complex-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'hard', 'act-sequences-matrices-complex-thirty-plus-act')),
  'act-angles-triangles-polygons-foundations-act': () => Promise.all([import('./lesson-built/act-angles-triangles-polygons-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'easy', 'act-angles-triangles-polygons-foundations-act')),
  'act-angles-triangles-polygons-thirty-plus-act': () => Promise.all([import('./lesson-built/act-angles-triangles-polygons-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'hard', 'act-angles-triangles-polygons-thirty-plus-act')),
  'act-circles-area-volume-foundations-act': () => Promise.all([import('./lesson-built/act-circles-area-volume-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'easy', 'act-circles-area-volume-foundations-act')),
  'act-circles-area-volume-thirty-plus-act': () => Promise.all([import('./lesson-built/act-circles-area-volume-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'hard', 'act-circles-area-volume-thirty-plus-act')),
  'act-right-triangle-trig-foundations-act': () => Promise.all([import('./lesson-built/act-right-triangle-trig-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'easy', 'act-right-triangle-trig-foundations-act')),
  'act-right-triangle-trig-thirty-plus-act': () => Promise.all([import('./lesson-built/act-right-triangle-trig-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'hard', 'act-right-triangle-trig-thirty-plus-act')),
  'act-unit-circle-trig-graphs-foundations-act': () => Promise.all([import('./lesson-built/act-unit-circle-trig-graphs-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'easy', 'act-unit-circle-trig-graphs-foundations-act')),
  'act-unit-circle-trig-graphs-thirty-plus-act': () => Promise.all([import('./lesson-built/act-unit-circle-trig-graphs-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'hard', 'act-unit-circle-trig-graphs-thirty-plus-act')),
  'act-statistics-data-foundations-act': () => Promise.all([import('./lesson-built/act-statistics-data-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'easy', 'act-statistics-data-foundations-act')),
  'act-statistics-data-thirty-plus-act': () => Promise.all([import('./lesson-built/act-statistics-data-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'hard', 'act-statistics-data-thirty-plus-act')),
  'act-counting-probability-foundations-act': () => Promise.all([import('./lesson-built/act-counting-probability-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'easy', 'act-counting-probability-foundations-act')),
  'act-counting-probability-thirty-plus-act': () => Promise.all([import('./lesson-built/act-counting-probability-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'hard', 'act-counting-probability-thirty-plus-act')),
  'act-english-sentence-structure-foundations-act': () => Promise.all([import('./lesson-built/act-english-sentence-structure-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'easy', 'act-english-sentence-structure-foundations-act')),
  'act-english-sentence-structure-thirty-plus-act': () => Promise.all([import('./lesson-built/act-english-sentence-structure-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'hard', 'act-english-sentence-structure-thirty-plus-act')),
  'act-english-commas-foundations-act': () => Promise.all([import('./lesson-built/act-english-commas-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'easy', 'act-english-commas-foundations-act')),
  'act-english-commas-thirty-plus-act': () => Promise.all([import('./lesson-built/act-english-commas-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'hard', 'act-english-commas-thirty-plus-act')),
  'act-english-punctuation-marks-foundations-act': () => Promise.all([import('./lesson-built/act-english-punctuation-marks-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'easy', 'act-english-punctuation-marks-foundations-act')),
  'act-english-punctuation-marks-thirty-plus-act': () => Promise.all([import('./lesson-built/act-english-punctuation-marks-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'hard', 'act-english-punctuation-marks-thirty-plus-act')),
  'act-english-agreement-foundations-act': () => Promise.all([import('./lesson-built/act-english-agreement-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'easy', 'act-english-agreement-foundations-act')),
  'act-english-agreement-thirty-plus-act': () => Promise.all([import('./lesson-built/act-english-agreement-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'hard', 'act-english-agreement-thirty-plus-act')),
  'act-english-verbs-modifiers-foundations-act': () => Promise.all([import('./lesson-built/act-english-verbs-modifiers-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'easy', 'act-english-verbs-modifiers-foundations-act')),
  'act-english-verbs-modifiers-thirty-plus-act': () => Promise.all([import('./lesson-built/act-english-verbs-modifiers-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'hard', 'act-english-verbs-modifiers-thirty-plus-act')),
  'act-english-word-choice-concision-foundations-act': () => Promise.all([import('./lesson-built/act-english-word-choice-concision-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'easy', 'act-english-word-choice-concision-foundations-act')),
  'act-english-word-choice-concision-thirty-plus-act': () => Promise.all([import('./lesson-built/act-english-word-choice-concision-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'hard', 'act-english-word-choice-concision-thirty-plus-act')),
  'act-english-transitions-organization-foundations-act': () => Promise.all([import('./lesson-built/act-english-transitions-organization-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'easy', 'act-english-transitions-organization-foundations-act')),
  'act-english-transitions-organization-thirty-plus-act': () => Promise.all([import('./lesson-built/act-english-transitions-organization-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'hard', 'act-english-transitions-organization-thirty-plus-act')),
  'act-english-adding-deleting-purpose-foundations-act': () => Promise.all([import('./lesson-built/act-english-adding-deleting-purpose-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'easy', 'act-english-adding-deleting-purpose-foundations-act')),
  'act-english-adding-deleting-purpose-thirty-plus-act': () => Promise.all([import('./lesson-built/act-english-adding-deleting-purpose-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'hard', 'act-english-adding-deleting-purpose-thirty-plus-act')),
  'act-reading-main-idea-summary-foundations-act': () => Promise.all([import('./lesson-built/act-reading-main-idea-summary-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'easy', 'act-reading-main-idea-summary-foundations-act')),
  'act-reading-main-idea-summary-thirty-plus-act': () => Promise.all([import('./lesson-built/act-reading-main-idea-summary-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'hard', 'act-reading-main-idea-summary-thirty-plus-act')),
  'act-reading-details-relationships-foundations-act': () => Promise.all([import('./lesson-built/act-reading-details-relationships-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'easy', 'act-reading-details-relationships-foundations-act')),
  'act-reading-details-relationships-thirty-plus-act': () => Promise.all([import('./lesson-built/act-reading-details-relationships-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'hard', 'act-reading-details-relationships-thirty-plus-act')),
  'act-reading-inferences-foundations-act': () => Promise.all([import('./lesson-built/act-reading-inferences-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'easy', 'act-reading-inferences-foundations-act')),
  'act-reading-inferences-thirty-plus-act': () => Promise.all([import('./lesson-built/act-reading-inferences-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'hard', 'act-reading-inferences-thirty-plus-act')),
  'act-reading-words-in-context-foundations-act': () => Promise.all([import('./lesson-built/act-reading-words-in-context-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'easy', 'act-reading-words-in-context-foundations-act')),
  'act-reading-words-in-context-thirty-plus-act': () => Promise.all([import('./lesson-built/act-reading-words-in-context-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'hard', 'act-reading-words-in-context-thirty-plus-act')),
  'act-reading-purpose-tone-view-foundations-act': () => Promise.all([import('./lesson-built/act-reading-purpose-tone-view-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'easy', 'act-reading-purpose-tone-view-foundations-act')),
  'act-reading-purpose-tone-view-thirty-plus-act': () => Promise.all([import('./lesson-built/act-reading-purpose-tone-view-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'hard', 'act-reading-purpose-tone-view-thirty-plus-act')),
  'act-reading-structure-function-foundations-act': () => Promise.all([import('./lesson-built/act-reading-structure-function-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'easy', 'act-reading-structure-function-foundations-act')),
  'act-reading-structure-function-thirty-plus-act': () => Promise.all([import('./lesson-built/act-reading-structure-function-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'hard', 'act-reading-structure-function-thirty-plus-act')),
  'act-reading-paired-arguments-foundations-act': () => Promise.all([import('./lesson-built/act-reading-paired-arguments-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'easy', 'act-reading-paired-arguments-foundations-act')),
  'act-reading-paired-arguments-thirty-plus-act': () => Promise.all([import('./lesson-built/act-reading-paired-arguments-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'hard', 'act-reading-paired-arguments-thirty-plus-act')),
  'act-reading-passage-genres-foundations-act': () => Promise.all([import('./lesson-built/act-reading-passage-genres-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'easy', 'act-reading-passage-genres-foundations-act')),
  'act-reading-passage-genres-thirty-plus-act': () => Promise.all([import('./lesson-built/act-reading-passage-genres-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'hard', 'act-reading-passage-genres-thirty-plus-act')),
  'act-science-tables-graphs-foundations-act': () => Promise.all([import('./lesson-built/act-science-tables-graphs-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'easy', 'act-science-tables-graphs-foundations-act')),
  'act-science-tables-graphs-thirty-plus-act': () => Promise.all([import('./lesson-built/act-science-tables-graphs-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'hard', 'act-science-tables-graphs-thirty-plus-act')),
  'act-science-trends-predictions-foundations-act': () => Promise.all([import('./lesson-built/act-science-trends-predictions-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'easy', 'act-science-trends-predictions-foundations-act')),
  'act-science-trends-predictions-thirty-plus-act': () => Promise.all([import('./lesson-built/act-science-trends-predictions-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'hard', 'act-science-trends-predictions-thirty-plus-act')),
  'act-science-combining-figures-foundations-act': () => Promise.all([import('./lesson-built/act-science-combining-figures-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'easy', 'act-science-combining-figures-foundations-act')),
  'act-science-combining-figures-thirty-plus-act': () => Promise.all([import('./lesson-built/act-science-combining-figures-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'hard', 'act-science-combining-figures-thirty-plus-act')),
  'act-science-experimental-design-foundations-act': () => Promise.all([import('./lesson-built/act-science-experimental-design-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'easy', 'act-science-experimental-design-foundations-act')),
  'act-science-experimental-design-thirty-plus-act': () => Promise.all([import('./lesson-built/act-science-experimental-design-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'hard', 'act-science-experimental-design-thirty-plus-act')),
  'act-science-research-summaries-foundations-act': () => Promise.all([import('./lesson-built/act-science-research-summaries-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'easy', 'act-science-research-summaries-foundations-act')),
  'act-science-research-summaries-thirty-plus-act': () => Promise.all([import('./lesson-built/act-science-research-summaries-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'hard', 'act-science-research-summaries-thirty-plus-act')),
  'act-science-conflicting-viewpoints-foundations-act': () => Promise.all([import('./lesson-built/act-science-conflicting-viewpoints-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'easy', 'act-science-conflicting-viewpoints-foundations-act')),
  'act-science-conflicting-viewpoints-thirty-plus-act': () => Promise.all([import('./lesson-built/act-science-conflicting-viewpoints-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'hard', 'act-science-conflicting-viewpoints-thirty-plus-act')),
  'act-science-evaluating-hypotheses-foundations-act': () => Promise.all([import('./lesson-built/act-science-evaluating-hypotheses-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'easy', 'act-science-evaluating-hypotheses-foundations-act')),
  'act-science-evaluating-hypotheses-thirty-plus-act': () => Promise.all([import('./lesson-built/act-science-evaluating-hypotheses-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'hard', 'act-science-evaluating-hypotheses-thirty-plus-act')),
  'act-science-background-knowledge-foundations-act': () => Promise.all([import('./lesson-built/act-science-background-knowledge-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'easy', 'act-science-background-knowledge-foundations-act')),
  'act-science-background-knowledge-thirty-plus-act': () => Promise.all([import('./lesson-built/act-science-background-knowledge-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'hard', 'act-science-background-knowledge-thirty-plus-act')),
  'act-science-math-units-foundations-act': () => Promise.all([import('./lesson-built/act-science-math-units-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'easy', 'act-science-math-units-foundations-act')),
  'act-science-math-units-thirty-plus-act': () => Promise.all([import('./lesson-built/act-science-math-units-act'), import('./lesson-built')]).then(([m, lb]) => lb.lessonTierQuizModule(m.EXIT_POOL, 'hard', 'act-science-math-units-thirty-plus-act')),
  // ── end ACT rebuild ──
  // ═══════════════════════════════════════════════════
  // AP Human Geography Exit Quizzes
  // ═══════════════════════════════════════════════════
  'ap-human-geography': () => import('./ap-human-geography'),
  'hg-intro-geography': () => import('./ap-human-geography'),
  'hg-spatial-concepts': () => import('./ap-human-geography'),
  'hg-population-distribution': () => import('./ap-human-geography'),
  'hg-population-growth': () => import('./ap-human-geography'),
  'hg-migration': () => import('./ap-human-geography'),
  'hg-culture-diffusion': () => import('./ap-human-geography'),
  'hg-language-religion': () => import('./ap-human-geography'),
  'hg-ethnicity-identity': () => import('./ap-human-geography'),
  'hg-political-geography': () => import('./ap-human-geography'),
  'hg-political-power': () => import('./ap-human-geography'),
  'hg-agricultural-origins': () => import('./ap-human-geography'),
  'hg-agricultural-practices': () => import('./ap-human-geography'),
  'hg-urbanization': () => import('./ap-human-geography'),
  'hg-urban-challenges': () => import('./ap-human-geography'),
  'hg-industrialization': () => import('./ap-human-geography'),
  'hg-globalization-trade': () => import('./ap-human-geography'),

  // ═══════════════════════════════════════════════════
  // AP US Government Exit Quizzes
  // ═══════════════════════════════════════════════════
  'ap-us-gov': () => import('./ap-us-government'),
  'ap-us-government': () => import('./ap-us-government'),
  'gov-constitutional-foundations': () => import('./ap-us-government'),
  'gov-federalism': () => import('./ap-us-government'),
  'gov-separation-of-powers': () => import('./ap-us-government'),
  'gov-congress': () => import('./ap-us-government'),
  'gov-presidency': () => import('./ap-us-government'),
  'gov-judiciary': () => import('./ap-us-government'),
  'gov-bureaucracy': () => import('./ap-us-government'),
  'gov-civil-liberties': () => import('./ap-us-government'),
  'gov-civil-rights': () => import('./ap-us-government'),
  'gov-ideologies': () => import('./ap-us-government'),
  'gov-public-opinion': () => import('./ap-us-government'),
  'gov-voting-elections': () => import('./ap-us-government'),
  'gov-parties-interest-groups': () => import('./ap-us-government'),
  'gov-media-technology': () => import('./ap-us-government'),

  // ═══════════════════════════════════════════════════
  // AP World History Exit Quizzes
  // ═══════════════════════════════════════════════════
  'ap-world-history': () => import('./ap-world-history'),
  'wh-global-tapestry': () => import('./ap-world-history'),
  'wh-dar-al-islam': () => import('./ap-world-history'),
  'wh-silk-roads-mongols': () => import('./ap-world-history'),
  'wh-indian-ocean-trade': () => import('./ap-world-history'),
  'wh-americas-africa-1200': () => import('./ap-world-history'),
  'wh-land-based-empires': () => import('./ap-world-history'),
  'wh-islamic-empires': () => import('./ap-world-history'),
  'wh-east-asian-empires': () => import('./ap-world-history'),
  'wh-exploration-columbian-exchange': () => import('./ap-world-history'),
  'wh-maritime-empires-labor': () => import('./ap-world-history'),
  'wh-transoceanic': () => import('./ap-world-history'),
  'wh-enlightenment-political-revolutions': () => import('./ap-world-history'),
  'wh-industrial-revolution': () => import('./ap-world-history'),
  'wh-revolutions': () => import('./ap-world-history'),
  'wh-consequences-industrialization': () => import('./ap-world-history'),
  'wh-imperialism': () => import('./ap-world-history'),
  'wh-reform-migration': () => import('./ap-world-history'),
  'wh-developments-east-asia': () => import('./ap-world-history'),
  'wh-world-wars': () => import('./ap-world-history'),
  'wh-mass-atrocities': () => import('./ap-world-history'),
  'wh-cold-war-decolonization': () => import('./ap-world-history'),
  'wh-newly-independent-states': () => import('./ap-world-history'),
  'wh-globalization-tech': () => import('./ap-world-history'),
  'wh-challenges-21st-century': () => import('./ap-world-history'),

  // ═══════════════════════════════════════════════════
  // AP US History Exit Quizzes
  // ═══════════════════════════════════════════════════
  'ap-us-history': () => import('./ap-us-history'),
  'apush-native-societies-exploration': () => import('./ap-us-history'),
  'apush-colonial-america': () => import('./ap-us-history'),
  'apush-colonial-society-conflicts': () => import('./ap-us-history'),
  'apush-revolution-independence': () => import('./ap-us-history'),
  'apush-constitution-early-republic': () => import('./ap-us-history'),
  'apush-democracy-expansion': () => import('./ap-us-history'),
  'apush-reform-movements': () => import('./ap-us-history'),
  'apush-civil-war': () => import('./ap-us-history'),
  'apush-reconstruction': () => import('./ap-us-history'),
  'apush-gilded-age': () => import('./ap-us-history'),
  'apush-progressivism-wwi': () => import('./ap-us-history'),
  'apush-depression-wwii': () => import('./ap-us-history'),
  'apush-cold-war-civil-rights': () => import('./ap-us-history'),
  'apush-vietnam-social-change': () => import('./ap-us-history'),
  'apush-reagan-to-present': () => import('./ap-us-history'),

  // ═══════════════════════════════════════════════════
  // AP Macroeconomics Exit Quizzes
  // ═══════════════════════════════════════════════════
  'ap-macro': () => import('./ap-macroeconomics'),
  'ap-macroeconomics': () => import('./ap-macroeconomics'),
  'macro-scarcity-opportunity-cost': () => import('./ap-macroeconomics'),
  'macro-comparative-advantage': () => import('./ap-macroeconomics'),
  'macro-gdp-growth': () => import('./ap-macroeconomics'),
  'macro-unemployment-inflation': () => import('./ap-macroeconomics'),
  'macro-ad-as': () => import('./ap-macroeconomics'),
  'macro-multiplier-effect': () => import('./ap-macroeconomics'),
  'macro-phillips-curve': () => import('./ap-macroeconomics'),
  'macro-money-banking': () => import('./ap-macroeconomics'),
  'macro-monetary-policy': () => import('./ap-macroeconomics'),
  'macro-fiscal-policy': () => import('./ap-macroeconomics'),
  'macro-fiscal-policy-tools': () => import('./ap-macroeconomics'),
  'macro-open-economy': () => import('./ap-macroeconomics'),
  'macro-international-trade-finance': () => import('./ap-macroeconomics'),
  'macro-aggregate-demand-supply': () => import('./ap-macroeconomics'),

  // ═══════════════════════════════════════════════════
  // AP Microeconomics Exit Quizzes
  // ═══════════════════════════════════════════════════
  'ap-micro': () => import('./ap-microeconomics'),
  'ap-microeconomics': () => import('./ap-microeconomics'),
  'micro-scarcity-marginal-analysis': () => import('./ap-microeconomics'),
  'micro-supply-demand': () => import('./ap-microeconomics'),
  'micro-demand-supply-equilibrium': () => import('./ap-microeconomics'),
  'micro-elasticity': () => import('./ap-microeconomics'),
  'micro-government-intervention': () => import('./ap-microeconomics'),
  'micro-production-costs': () => import('./ap-microeconomics'),
  'micro-perfect-competition': () => import('./ap-microeconomics'),
  'micro-monopoly': () => import('./ap-microeconomics'),
  'micro-monopolistic-oligopoly': () => import('./ap-microeconomics'),
  'micro-labor-markets': () => import('./ap-microeconomics'),
  'micro-factor-markets': () => import('./ap-microeconomics'),
  'micro-externalities-public-goods': () => import('./ap-microeconomics'),
  'micro-market-failure': () => import('./ap-microeconomics'),

  // ═══════════════════════════════════════════════════
  // AP African American Studies Exit Quizzes
  // ═══════════════════════════════════════════════════
  'ap-african-american-studies': () => import('./ap-african-american-studies'),
  'aas-african-kingdoms': () => import('./ap-african-american-studies'),
  'aas-origins-diaspora': () => import('./ap-african-american-studies'),
  'aas-transatlantic-slave-trade': () => import('./ap-african-american-studies'),
  'aas-slavery-in-america': () => import('./ap-african-american-studies'),
  'aas-resistance-abolition': () => import('./ap-african-american-studies'),
  'aas-freedom-enslavement': () => import('./ap-african-american-studies'),
  'aas-reconstruction-jim-crow': () => import('./ap-african-american-studies'),
  'aas-great-migration-harlem': () => import('./ap-african-american-studies'),
  'aas-wwi-wwii-era': () => import('./ap-african-american-studies'),
  'aas-practice-freedom': () => import('./ap-african-american-studies'),
  'aas-civil-rights-movement': () => import('./ap-african-american-studies'),
  'aas-black-power-beyond': () => import('./ap-african-american-studies'),
  'aas-contemporary-issues': () => import('./ap-african-american-studies'),
  'aas-movements-debates': () => import('./ap-african-american-studies'),

  // ═══════════════════════════════════════════════════
  // AP English Literature Exit Quizzes
  // ═══════════════════════════════════════════════════
  'ap-english-lit': () => import('./ap-english-literature'),
  'ap-english-literature': () => import('./ap-english-literature'),
  'englit-short-fiction-1': () => import('./ap-english-literature'),
  'englit-short-fiction-2': () => import('./ap-english-literature'),
  'englit-short-fiction-3': () => import('./ap-english-literature'),
  'englit-poetry-1': () => import('./ap-english-literature'),
  'englit-poetry-2': () => import('./ap-english-literature'),
  'englit-poetic-structure-form': () => import('./ap-english-literature'),
  'englit-sound-devices': () => import('./ap-english-literature'),
  'englit-longer-fiction': () => import('./ap-english-literature'),
  'englit-longer-fiction-2': () => import('./ap-english-literature'),
  'englit-dramatic-structure': () => import('./ap-english-literature'),
  'englit-character-setting': () => import('./ap-english-literature'),
  'englit-narration-pov': () => import('./ap-english-literature'),
  'englit-narrative-complexity': () => import('./ap-english-literature'),
  'englit-narrative-perspective': () => import('./ap-english-literature'),
  'englit-figurative-language': () => import('./ap-english-literature'),
  'englit-tone-speaker': () => import('./ap-english-literature'),
  'englit-symbol-motif-fiction': () => import('./ap-english-literature'),
  'englit-plot-conflict-theme': () => import('./ap-english-literature'),
  'englit-social-commentary-drama': () => import('./ap-english-literature'),
  'englit-prose-style-analysis': () => import('./ap-english-literature'),
  'englit-complex-poetic-analysis': () => import('./ap-english-literature'),
  'englit-essay-writing': () => import('./ap-english-literature'),

  // ═══════════════════════════════════════════════════
  // AP English Language Exit Quizzes
  // ═══════════════════════════════════════════════════
  'ap-english-lang': () => import('./ap-english-language'),
  'ap-english-language': () => import('./ap-english-language'),
  'englang-intro-rhetoric': () => import('./ap-english-language'),
  'englang-rhetorical-situation': () => import('./ap-english-language'),
  'englang-rhetorical-situation-writing': () => import('./ap-english-language'),
  'englang-claims-evidence': () => import('./ap-english-language'),
  'englang-claims-evidence-reading': () => import('./ap-english-language'),
  'englang-claims-evidence-writing': () => import('./ap-english-language'),
  'englang-reasoning-org-reading': () => import('./ap-english-language'),
  'englang-reasoning-org-writing': () => import('./ap-english-language'),
  'englang-argument-structure': () => import('./ap-english-language'),
  'englang-diction-syntax': () => import('./ap-english-language'),
  'englang-style-reading': () => import('./ap-english-language'),
  'englang-style-writing': () => import('./ap-english-language'),
  'englang-tone-voice-analysis': () => import('./ap-english-language'),
  'englang-ethos-pathos-logos': () => import('./ap-english-language'),
  'englang-logical-fallacies': () => import('./ap-english-language'),
  'englang-synthesis': () => import('./ap-english-language'),
  'englang-synthesis-essay': () => import('./ap-english-language'),
  'englang-developing-arguments': () => import('./ap-english-language'),
  'englang-writing-for-audience': () => import('./ap-english-language'),
  'englang-rhetorical-analysis-essay': () => import('./ap-english-language'),
  'englang-rhetorical-devices': () => import('./ap-english-language'),

  // ═══════════════════════════════════════════════════
  // AP Environmental Science Exit Quizzes
  // ═══════════════════════════════════════════════════
  'ap-enviro': () => import('./ap-environmental-science'),
  'ap-environmental-science': () => import('./ap-environmental-science'),
  'apes-ecosystem-structure': () => import('./ap-environmental-science'),
  'apes-biogeochemical-cycles': () => import('./ap-environmental-science'),
  'apes-earth-systems': () => import('./ap-environmental-science'),
  'apes-biodiversity': () => import('./ap-environmental-science'),
  'apes-biodiversity-conservation': () => import('./ap-environmental-science'),
  'apes-biomes-succession': () => import('./ap-environmental-science'),
  'apes-population-ecology': () => import('./ap-environmental-science'),
  'apes-human-population': () => import('./ap-environmental-science'),
  'apes-agriculture-land': () => import('./ap-environmental-science'),
  'apes-water-resources': () => import('./ap-environmental-science'),
  'apes-fossil-fuels-nuclear': () => import('./ap-environmental-science'),
  'apes-renewable-energy': () => import('./ap-environmental-science'),
  'apes-energy': () => import('./ap-environmental-science'),
  'apes-atmospheric-pollution': () => import('./ap-environmental-science'),
  'apes-atmosphere-climate': () => import('./ap-environmental-science'),
  'apes-geology-soil': () => import('./ap-environmental-science'),
  'apes-air-pollution': () => import('./ap-environmental-science'),
  'apes-ozone-indoor-air': () => import('./ap-environmental-science'),
  'apes-water-pollution': () => import('./ap-environmental-science'),
  'apes-solid-hazardous-waste': () => import('./ap-environmental-science'),
  'apes-climate-change': () => import('./ap-environmental-science'),
  'apes-sustainability': () => import('./ap-environmental-science'),

  // ═══════════════════════════════════════════════════
  // AP Computer Science A Exit Quizzes
  // ═══════════════════════════════════════════════════
  'ap-csa': () => import('./ap-computer-science-a'),
  'ap-computer-science-a': () => import('./ap-computer-science-a'),
  'csa-variables-types': () => import('./ap-computer-science-a'),
  'csa-expressions-operators': () => import('./ap-computer-science-a'),
  'csa-strings-objects': () => import('./ap-computer-science-a'),
  'csa-using-objects': () => import('./ap-computer-science-a'),
  'csa-boolean-if': () => import('./ap-computer-science-a'),
  'csa-conditionals': () => import('./ap-computer-science-a'),
  'csa-iteration': () => import('./ap-computer-science-a'),
  'csa-loops': () => import('./ap-computer-science-a'),
  'csa-writing-classes': () => import('./ap-computer-science-a'),
  'csa-class-design': () => import('./ap-computer-science-a'),
  'csa-array': () => import('./ap-computer-science-a'),
  'csa-arrays': () => import('./ap-computer-science-a'),
  'csa-arraylist': () => import('./ap-computer-science-a'),
  'csa-arraylist-usage': () => import('./ap-computer-science-a'),
  'csa-2d-array': () => import('./ap-computer-science-a'),
  'csa-2d-arrays': () => import('./ap-computer-science-a'),
  'csa-recursive-methods': () => import('./ap-computer-science-a'),

  // ═══════════════════════════════════════════════════
  // AP CS Principles Exit Quizzes
  // ═══════════════════════════════════════════════════
  'ap-csp': () => import('./ap-cs-principles'),
  'ap-cs-principles': () => import('./ap-cs-principles'),
  'csp-creative-development': () => import('./ap-cs-principles'),
  'csp-collaboration-development': () => import('./ap-cs-principles'),
  'csp-binary-data': () => import('./ap-cs-principles'),
  'csp-data-compression-analysis': () => import('./ap-cs-principles'),
  'csp-data': () => import('./ap-cs-principles'),
  'csp-algorithms': () => import('./ap-cs-principles'),
  'csp-algorithms-programming': () => import('./ap-cs-principles'),
  'csp-variables-control': () => import('./ap-cs-principles'),
  'csp-procedures-lists': () => import('./ap-cs-principles'),
  'csp-computing-systems-networks': () => import('./ap-cs-principles'),
  'csp-internet-protocols': () => import('./ap-cs-principles'),
  'csp-fault-tolerance-security': () => import('./ap-cs-principles'),
  'csp-impact-of-computing': () => import('./ap-cs-principles'),
  'csp-safe-computing': () => import('./ap-cs-principles'),
  'csp-social-ethical-impacts': () => import('./ap-cs-principles'),

  // Legacy slug aliases
  'act-english-grammar-usage': () => import('./act'),
  'act-english-punctuation': () => import('./act'),
  'act-english-sentence-structure': () => import('./act'),
  'act-english-rhetorical-skills': () => import('./act'),
  'act-english-strategy': () => import('./act'),
  'act-math-pre-algebra': () => import('./act'),
  'act-math-elementary-algebra': () => import('./act'),
  'act-math-intermediate-algebra': () => import('./act'),
  'act-math-coordinate-geometry': () => import('./act'),
  'act-math-plane-geometry': () => import('./act'),
  'act-reading-prose-fiction': () => import('./act'),
  'act-reading-social-science': () => import('./act'),
  'act-reading-humanities': () => import('./act'),
  'act-reading-natural-science': () => import('./act'),
  'act-reading-paired-passages': () => import('./act'),
  'act-science-data-representation': () => import('./act'),
  'act-science-research-summaries': () => import('./act'),
  'act-science-conflicting-viewpoints': () => import('./act'),
  'act-science-experimental-design': () => import('./act'),
  'act-science-scientific-reasoning': () => import('./act'),
  // ASVAB (asvab-pipeline PLAN.md): every topic draws its own items from the
  // per-subtest pools aggregated in ./asvab.ts (exact topicSlug match).
  'asvab-wk-vocabulary-in-context': () => import('./asvab'),
  'asvab-wk-word-parts': () => import('./asvab'),
  'asvab-wk-synonym-strategies': () => import('./asvab'),
  'asvab-pc-main-idea': () => import('./asvab'),
  'asvab-pc-details': () => import('./asvab'),
  'asvab-pc-inference': () => import('./asvab'),
  'asvab-ar-whole-number-problems': () => import('./asvab'),
  'asvab-ar-fractions-decimals': () => import('./asvab'),
  'asvab-ar-percents-interest': () => import('./asvab'),
  'asvab-ar-ratios-rates': () => import('./asvab'),
  'asvab-ar-averages-probability': () => import('./asvab'),
  'asvab-mk-number-properties': () => import('./asvab'),
  'asvab-mk-algebra-equations': () => import('./asvab'),
  'asvab-mk-algebra-expressions': () => import('./asvab'),
  'asvab-mk-geometry-shapes': () => import('./asvab'),
  'asvab-mk-geometry-measurement': () => import('./asvab'),
  'asvab-gs-life-science': () => import('./asvab'),
  'asvab-gs-earth-space': () => import('./asvab'),
  'asvab-gs-chemistry': () => import('./asvab'),
  'asvab-gs-physics': () => import('./asvab'),
  'asvab-ei-electricity-basics': () => import('./asvab'),
  'asvab-ei-circuits': () => import('./asvab'),
  'asvab-ei-components': () => import('./asvab'),
  'asvab-ai-engine': () => import('./asvab'),
  'asvab-ai-drivetrain-chassis': () => import('./asvab'),
  'asvab-ai-systems': () => import('./asvab'),
  'asvab-si-tools': () => import('./asvab'),
  'asvab-si-materials-fasteners': () => import('./asvab'),
  'asvab-mc-forces-motion': () => import('./asvab'),
  'asvab-mc-simple-machines': () => import('./asvab'),
  'asvab-mc-gears-fluids': () => import('./asvab'),
  'asvab-ao-connections': () => import('./asvab'),
  'asvab-ao-shapes': () => import('./asvab'),
  'asvab-afqt-scores': () => import('./asvab'),
  'asvab-test-strategy': () => import('./asvab'),
}

/**
 * Production topic slugs whose exit quiz lives under a different pool slug.
 * The lesson registry resolves these through its own slugAliases; without the
 * same mapping here the lesson rendered but finished with no exit quiz.
 */
export const EXIT_QUIZ_ALIASES: Record<string, string> = {
  // Calc AB legacy Topic rows that serve the calcab-* suites (see legacy-topic-redirects.ts).
  'implicit-differentiation': 'implicit-differentiation-calcab',
  'related-rates': 'related-rates-calcab',
  'derivatives-of-exponential-functions': 'derivatives-exp-log-calcab',
  'second-derivative-test': 'concavity-inflection-points-calcab',
  'solubility-equilibrium': 'solubility-ksp',
  'natural-selection-adaptation': 'natural-selection',
  'population-dynamics': 'population-ecology',
  // AP Precalculus retired slugs (27, listed in legacy-topic-redirects.ts) are 308-redirected and their pool items were
  // retagged to the canonical slugs (2026-10-22), so none of them has an alias here.
  'physics-c-position-velocity-acceleration': 'physics-c-1d-kinematics',
  'physics-c-moment-of-inertia': 'physics-c-rotational-kinematics-dynamics',
  'physics-c-faraday-lenz': 'physics-c-faraday-induction',
  'hg-industrialization-development': 'hg-industrialization',
  'gov-political-ideology': 'gov-ideologies',
}

/** The pool slug that holds a topic's exit-quiz items. */
export function resolveExitQuizSlug(topicSlug: string): string {
  return EXIT_QUIZ_ALIASES[topicSlug] ?? topicSlug
}

/**
 * Check whether a topic slug has an exit quiz available (synchronous).
 */
export function hasExitQuiz(topicSlug: string): boolean {
  topicSlug = resolveExitQuizSlug(topicSlug)
  if (topicSlug in quizLoaders) return true
  // Core Skills topics draw the easy tier of their base topic's pool (see
  // generateExitQuiz), so they have a quiz whenever the base does. Checking
  // only the registry said "no quiz" for all 24 of them: the lesson never
  // offered one, and plan-status and the flashcard unlock cleared the topic
  // on lesson completion alone.
  if (topicSlug.endsWith(CORE_SKILLS_SUFFIX)) {
    return topicSlug.slice(0, -CORE_SKILLS_SUFFIX.length) in quizLoaders
  }
  return false
}

/**
 * Every registered exit-quiz slug (aliases included) that starts with
 * `prefix`. Used by the question bank (src/lib/qbank-pools.ts) to gather a
 * course's pools without a second hand-kept list.
 */
export function listExitQuizSlugs(prefix = ''): string[] {
  return Object.keys(quizLoaders).filter((s) => s.startsWith(prefix))
}

/**
 * Stable, content-derived question id.
 *
 * Overriding each generated question's id with a deterministic hash of its content
 * (question text + options + correct index) makes the id reproducible across
 * sessions and processes. That is what lets the server re-grade a past attempt
 * against the bank (see src/lib/exit-quiz-regrade.ts): ExitQuiz stores this id as
 * `questionId`, and the submit route hashes the bank the same way to resolve it.
 *
 * For banks that randomize their content per call (generative math/SAT pools), the
 * hash differs every time, so those questions remain non-reproducible and the
 * regrader safely falls back to the client-asserted correctness. The id stays
 * unique within a quiz, so it is still a valid React key / shuffle seed. FNV-1a is
 * used so the browser and Node compute identical hashes.
 */
function stableQuestionId(topicSlug: string, question: string, options: string[], correctIndex: number): string {
  const seed = `${question}␞${options.join('␟')}␞${correctIndex}`
  let h = 0x811c9dc5
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i)
    h = Math.imul(h, 0x01000193)
  }
  return `${topicSlug}#${(h >>> 0).toString(36)}`
}

export type ExitQuizDifficulty = 'easy' | 'medium' | 'hard'

/**
 * mulberry32 — a tiny deterministic PRNG. Seeding it and driving every pool's
 * randomness from it lets the SERVER regenerate the exact quiz a student saw
 * (given the same seed + count + difficulty), so exit-quiz scores can be
 * re-graded authoritatively instead of trusting a client-sent boolean.
 */
function mulberry32(seed: number): () => number {
  let a = seed >>> 0
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/**
 * Generate an exit quiz for a given topic slug.
 * Dynamically loads only the requested question pool on demand.
 *
 * `difficulty` filters to a tier where the pool supports it (SAT pools tag
 * every template). Pools that ignore the extra argument behave exactly as
 * before, so passing a difficulty is always safe. A track mix
 * ('foundation-mix' / 'five-mix', track-mix.ts) reweights the draw of the
 * pools that honour it (the AP flagships) and is dropped for every other pool.
 *
 * When `seed` is provided, generation is made deterministic by overriding the
 * global `Math.random` with a seeded PRNG for the duration of the pool's
 * synchronous `generateExitQuiz` call (then restoring it). The pools call
 * `Math.random` only through their local helpers, so this reproduces the exact
 * question set + values + option order without touching any pool file. The
 * override/call/restore is fully synchronous, so it can't interleave with other
 * requests on Node's single thread.
 */
export async function generateExitQuiz(topicSlug: string, count: number = 10, difficulty?: ExitQuizDifficulty | ExitQuizTrackMix, seed?: number, opts?: ExitQuizOptions): Promise<ExitQuizQuestion[]> {
  // Most Core Skills topics have no item pool of their own: they draw the EASY tier
  // of the topic they are built from. Normalizing here rather than registering
  // 26 adapter entries means the difficulty is forced to 'easy' no matter what
  // the caller passes, so a Core Skills exit quiz can never serve a hard item.
  const requestedSlug = topicSlug
  topicSlug = resolveExitQuizSlug(topicSlug)
  // A twin with a pool of its own (sat-core-skills-rw.ts) keeps its slug and
  // is still forced to 'easy'.
  if (topicSlug.endsWith(CORE_SKILLS_SUFFIX)) {
    const base = topicSlug.slice(0, -CORE_SKILLS_SUFFIX.length)
    if (quizLoaders[topicSlug]) {
      difficulty = 'easy'
    } else if (quizLoaders[base]) {
      topicSlug = base
      difficulty = 'easy'
    }
  }
  const loader = quizLoaders[topicSlug]
  if (!loader) {
    throw new Error(`No exit quiz found for topic: ${requestedSlug}`)
  }
  const mod = await loader()
  // A track mix (AP difficulty tracks) means nothing to a pool that does not
  // honour it: draw that pool untracked. The same rule runs at replay, so the
  // stored attempt still rebuilds exactly.
  if (isTrackMix(difficulty) && mod.supportsTrackMix !== true) difficulty = undefined
  let questions: ReturnType<typeof mod.generateExitQuiz>
  if (typeof seed === 'number' && Number.isFinite(seed)) {
    const rng = mulberry32(seed)
    const realRandom = Math.random
    Math.random = rng
    try {
      questions = mod.generateExitQuiz(count, topicSlug, difficulty, opts)
    } finally {
      Math.random = realRandom
    }
  } else {
    questions = mod.generateExitQuiz(count, topicSlug, difficulty, opts)
  }
  questions = await blendHardTier(topicSlug, questions, count, difficulty, seed, opts?.frozenForms === true)

  return questions.map((q) => ({
    ...q,
    id: stableQuestionId(
      topicSlug,
      typeof q.question === 'string' ? q.question : '',
      Array.isArray(q.options) ? q.options : [],
      typeof q.correctIndex === 'number' ? q.correctIndex : 0,
    ),
  }))
}

/** Topic-slug suffix for the SAT Core Skills track (see core-skills-modules). */
const CORE_SKILLS_SUFFIX = '-core-skills'

/** Share of a MIXED-difficulty quiz drawn from the 700-800 tier. */
const HARD_TIER_MIX_SHARE = 0.25

/**
 * Blend 700-800 tier items into a generated quiz.
 *
 * - difficulty 'hard'  -> fill from the hard tier first, top up from the bank.
 *   This is what the adaptive Module 2 and tiered practice request, so a
 *   student who earns the hard form actually meets hard items.
 * - no difficulty      -> ~25 percent hard tier, so ordinary practice still
 *   exposes top-end reasoning instead of capping at mid-level recall.
 * - 'easy' / 'medium'  -> untouched.
 *
 * Deterministic under a seed: the seeded-regrade path must be able to
 * reproduce the exact quiz it graded.
 */
async function blendHardTier(
  topicSlug: string,
  generated: ExitQuizQuestion[],
  count: number,
  difficulty: ExitQuizDifficulty | ExitQuizTrackMix | undefined,
  seed?: number,
  frozenForms = false,
): Promise<ExitQuizQuestion[]> {
  // A track mix only ever reaches here for an AP pool, which has no 700-800 tier.
  if (difficulty === 'easy' || difficulty === 'medium' || isTrackMix(difficulty)) return generated
  // Lazy-loaded: the tier file is ~700KB and must never land in the initial
  // bundle (the whole reason the banks below use dynamic imports too).
  let tier: ExitQuizQuestion[]
  try {
    const mod = await import('./sat-hard-tier')
    if (frozenForms) tier = mod.hardTierForForms(topicSlug)
    else {
      // The same draw, with an honest label: a math item judged medium says so.
      const { withHonestDifficulty } = await import('./sat-tier-levels')
      tier = mod.hardTierFor(topicSlug).map(withHonestDifficulty)
    }
  } catch {
    return generated
  }
  if (tier.length === 0) return generated

  const rng = typeof seed === 'number' && Number.isFinite(seed) ? mulberry32(seed ^ 0x5a7) : Math.random
  const shuffled = [...tier]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }

  const want = difficulty === 'hard'
    ? Math.min(count, shuffled.length)
    : Math.min(Math.round(count * HARD_TIER_MIX_SHARE), shuffled.length)
  if (want <= 0) return generated

  const picked = shuffled.slice(0, want)
  const pickedStems = new Set(picked.map((q) => q.question.trim().toLowerCase()))
  const rest = generated.filter((q) => !pickedStems.has(q.question.trim().toLowerCase()))
  const merged = [...picked, ...rest].slice(0, Math.max(count, picked.length))

  // Interleave so hard items are not all clustered at the front.
  for (let i = merged.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[merged[i], merged[j]] = [merged[j], merged[i]]
  }
  return merged
}
