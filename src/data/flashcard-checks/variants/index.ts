import type { CardCheckVariants } from '@/lib/flashcard-check-core'
import { variants as v0 } from './act-angles-triangles-polygons-act.p1'
import { variants as v1 } from './act-circles-area-volume-act.p1'
import { variants as v2 } from './act-counting-probability-act.p1'
import { variants as v3 } from './act-english-adding-deleting-purpose-act.p1'
import { variants as v4 } from './act-english-agreement-act.p1'
import { variants as v5 } from './act-english-commas-act.p1'
import { variants as v6 } from './act-english-pacing-strategy-act.p1'
import { variants as v7 } from './act-english-punctuation-marks-act.p1'
import { variants as v8 } from './act-english-sentence-structure-act.p1'
import { variants as v9 } from './act-english-transitions-organization-act.p1'
import { variants as v10 } from './act-english-verbs-modifiers-act.p1'
import { variants as v11 } from './act-english-word-choice-concision-act.p1'
import { variants as v12 } from './act-exponentials-logarithms-act.p1'
import { variants as v13 } from './act-exponents-roots-act.p1'
import { variants as v14 } from './act-functions-act.p1'
import { variants as v15 } from './act-linear-equations-inequalities-act.p1'
import { variants as v16 } from './act-lines-coordinate-plane-act.p1'
import { variants as v17 } from './act-math-pacing-strategy-act.p1'
import { variants as v18 } from './act-numbers-fractions-percents-act.p1'
import { variants as v19 } from './act-quadratics-polynomials-act.p1'
import { variants as v20 } from './act-rational-radical-expressions-act.p1'
import { variants as v21 } from './act-ratios-rates-proportions-act.p1'
import { variants as v22 } from './act-reading-details-relationships-act.p1'
import { variants as v23 } from './act-reading-inferences-act.p1'
import { variants as v24 } from './act-reading-main-idea-summary-act.p1'
import { variants as v25 } from './act-reading-pacing-strategy-act.p1'
import { variants as v26 } from './act-reading-paired-arguments-act.p1'
import { variants as v27 } from './act-reading-passage-genres-act.p1'
import { variants as v28 } from './act-reading-purpose-tone-view-act.p1'
import { variants as v29 } from './act-reading-structure-function-act.p1'
import { variants as v30 } from './act-reading-words-in-context-act.p1'
import { variants as v31 } from './act-right-triangle-trig-act.p1'
import { variants as v32 } from './act-science-background-knowledge-act.p1'
import { variants as v33 } from './act-science-combining-figures-act.p1'
import { variants as v34 } from './act-science-conflicting-viewpoints-act.p1'
import { variants as v35 } from './act-science-evaluating-hypotheses-act.p1'
import { variants as v36 } from './act-science-experimental-design-act.p1'
import { variants as v37 } from './act-science-math-units-act.p1'
import { variants as v38 } from './act-science-pacing-strategy-act.p1'
import { variants as v39 } from './act-science-research-summaries-act.p1'
import { variants as v40 } from './act-science-tables-graphs-act.p1'
import { variants as v41 } from './act-science-trends-predictions-act.p1'
import { variants as v42 } from './act-sequences-matrices-complex-act.p1'
import { variants as v43 } from './act-statistics-data-act.p1'
import { variants as v44 } from './act-systems-word-problems-act.p1'
import { variants as v45 } from './act-unit-circle-trig-graphs-act.p1'
import { variants as v46 } from './mcat-circ1.p1'
import { variants as v47 } from './mcat-circ1.p2'
import { variants as v48 } from './mcat-circ1.p3'
import { variants as v49 } from './mcat-circ2.p1'
import { variants as v50 } from './mcat-circ2.p2'
import { variants as v51 } from './mcat-circ2.p3'
import { variants as v52 } from './mcat-circ3.p1'
import { variants as v53 } from './mcat-circ3.p2'
import { variants as v54 } from './mcat-circ3.p3'
import { variants as v55 } from './mcat-circ4.p1'
import { variants as v56 } from './mcat-circ4.p2'
import { variants as v57 } from './mcat-circ4.p3'
import { variants as v58 } from './mcat-es1.p1'
import { variants as v59 } from './mcat-es1.p2'
import { variants as v60 } from './mcat-es1.p3'
import { variants as v61 } from './mcat-es1.p4'
import { variants as v62 } from './mcat-es2.p1'
import { variants as v63 } from './mcat-es2.p2'
import { variants as v64 } from './mcat-es2.p3'
import { variants as v65 } from './mcat-es2.p4'
import { variants as v66 } from './mcat-es3.p1'
import { variants as v67 } from './mcat-es3.p2'
import { variants as v68 } from './mcat-es3.p3'
import { variants as v69 } from './mcat-es3.p4'
import { variants as v70 } from './mcat-fl1.p1'
import { variants as v71 } from './mcat-fl1.p2'
import { variants as v72 } from './mcat-fl1.p3'
import { variants as v73 } from './mcat-fl1.p4'
import { variants as v74 } from './mcat-fl2.p1'
import { variants as v75 } from './mcat-fl2.p2'
import { variants as v76 } from './mcat-fl2.p3'
import { variants as v77 } from './mcat-fl2.p4'
import { variants as v78 } from './mcat-fl3.p1'
import { variants as v79 } from './mcat-fl3.p2'
import { variants as v80 } from './mcat-fl3.p3'
import { variants as v81 } from './mcat-fl3.p4'
import { variants as v82 } from './mcat-fl4.p1'
import { variants as v83 } from './mcat-fl4.p2'
import { variants as v84 } from './mcat-fl4.p3'
import { variants as v85 } from './mcat-fl4.p4'
import { variants as v86 } from './mcat-physics-electricity-dc-circuits-mcat.p1'
import { variants as v87 } from './mcat-physics-electricity-emf-capacitors-mcat.p1'
import { variants as v88 } from './mcat-physics-electricity-kirchhoff-power-mcat.p1'
import { variants as v89 } from './mcat-physics-electricity-kirchhoff-power-mcat.p2'
import { variants as v90 } from './mcat-physics-electricity-rc-circuits-mcat.p1'
import { variants as v91 } from './mcat-physics-electricity-rc-circuits-mcat.p2'
import { variants as v92 } from './mcat-physics-mechanics-buoyancy-mcat.p1'
import { variants as v93 } from './mcat-physics-mechanics-buoyancy-mcat.p2'
import { variants as v94 } from './mcat-physics-mechanics-fluid-dynamics-mcat.p1'
import { variants as v95 } from './mcat-physics-mechanics-fluids-mcat.p1'
import { variants as v96 } from './mcat-physics-mechanics-fluids-mcat.p2'
import { variants as v97 } from './mcat-physics-mechanics-viscosity-mcat.p1'
import { variants as v98 } from './sat-agreement.p1'
import { variants as v99 } from './sat-angles-triangles.p1'
import { variants as v100 } from './sat-area-volume.p1'
import { variants as v101 } from './sat-boundaries-clauses.p1'
import { variants as v102 } from './sat-boundaries-supplements.p1'
import { variants as v103 } from './sat-center-spread.p1'
import { variants as v104 } from './sat-central-ideas.p1'
import { variants as v105 } from './sat-central-ideas-details-advanced.p1'
import { variants as v106 } from './sat-central-ideas-details-advanced.p2'
import { variants as v107 } from './sat-circles-advanced.p1'
import { variants as v108 } from './sat-circles-advanced.p2'
import { variants as v109 } from './sat-circles-coordinate-geometry.p1'
import { variants as v110 } from './sat-circles-coordinate-geometry.p2'
import { variants as v111 } from './sat-command-evidence-advanced.p1'
import { variants as v112 } from './sat-command-evidence-advanced.p2'
import { variants as v113 } from './sat-cross-text-agreement.p1'
import { variants as v114 } from './sat-cross-text-positions.p1'
import { variants as v115 } from './sat-data-statistics-advanced.p1'
import { variants as v116 } from './sat-data-statistics-advanced.p2'
import { variants as v117 } from './sat-effective-language-use-advanced.p1'
import { variants as v118 } from './sat-effective-language-use-advanced.p2'
import { variants as v119 } from './sat-evidence-quantitative.p1'
import { variants as v120 } from './sat-evidence-textual.p1'
import { variants as v121 } from './sat-exponent-rules-scientific-notation.p1'
import { variants as v122 } from './sat-exponential-functions-advanced.p1'
import { variants as v123 } from './sat-exponential-functions-advanced.p2'
import { variants as v124 } from './sat-exponential-graphs-models.p1'
import { variants as v125 } from './sat-exponential-growth-decay.p1'
import { variants as v126 } from './sat-exponential-growth-decay.p2'
import { variants as v127 } from './sat-exponential-radical-equations.p1'
import { variants as v128 } from './sat-exponential-radical-equations.p2'
import { variants as v129 } from './sat-exponents-radicals-advanced.p1'
import { variants as v130 } from './sat-exponents-radicals-advanced.p2'
import { variants as v131 } from './sat-function-transformations-graphs.p1'
import { variants as v132 } from './sat-functions-advanced.p1'
import { variants as v133 } from './sat-functions-advanced.p2'
import { variants as v134 } from './sat-functions-notation-composition.p1'
import { variants as v135 } from './sat-geometry-basics-advanced.p1'
import { variants as v136 } from './sat-geometry-basics-advanced.p2'
import { variants as v137 } from './sat-geometry-trigonometry-advanced.p1'
import { variants as v138 } from './sat-geometry-trigonometry-advanced.p2'
import { variants as v139 } from './sat-inferences.p1'
import { variants as v140 } from './sat-linear-equations-inequalities-advanced.p1'
import { variants as v141 } from './sat-linear-equations-inequalities-advanced.p2'
import { variants as v142 } from './sat-linear-equations-solving.p1'
import { variants as v143 } from './sat-linear-inequalities.p1'
import { variants as v144 } from './sat-linear-inequalities-graphs-advanced.p1'
import { variants as v145 } from './sat-linear-inequalities-graphs-advanced.p2'
import { variants as v146 } from './sat-linear-models-word-problems.p1'
import { variants as v147 } from './sat-lines-slope-forms.p1'
import { variants as v148 } from './sat-nonlinear-equations-functions-advanced.p1'
import { variants as v149 } from './sat-nonlinear-equations-functions-advanced.p2'
import { variants as v150 } from './sat-percents-variation-mixtures.p1'
import { variants as v151 } from './sat-polynomial-division-zeros-graphs.p1'
import { variants as v152 } from './sat-polynomial-operations-factoring.p1'
import { variants as v153 } from './sat-polynomial-operations-factoring.p2'
import { variants as v154 } from './sat-polynomial-rational-expressions.p1'
import { variants as v155 } from './sat-polynomial-rational-expressions.p2'
import { variants as v156 } from './sat-polynomial-rational-expressions.p3'
import { variants as v157 } from './sat-polynomial-rational-expressions-advanced.p1'
import { variants as v158 } from './sat-polynomial-rational-expressions-advanced.p2'
import { variants as v159 } from './sat-polynomials-factoring-advanced.p1'
import { variants as v160 } from './sat-polynomials-factoring-advanced.p2'
import { variants as v161 } from './sat-probability-two-way-tables-advanced.p1'
import { variants as v162 } from './sat-probability-two-way-tables-advanced.p2'
import { variants as v163 } from './sat-punctuation-advanced.p1'
import { variants as v164 } from './sat-punctuation-advanced.p2'
import { variants as v165 } from './sat-quadratic-equations-advanced.p1'
import { variants as v166 } from './sat-quadratic-equations-advanced.p2'
import { variants as v167 } from './sat-quadratics-graphs.p1'
import { variants as v168 } from './sat-quadratics-graphs.p2'
import { variants as v169 } from './sat-quadratics-solving.p1'
import { variants as v170 } from './sat-quadratics-solving.p2'
import { variants as v171 } from './sat-quadratics-word-problems.p1'
import { variants as v172 } from './sat-radicals-rational-exponents.p1'
import { variants as v173 } from './sat-ratios-proportions-percents-advanced.p1'
import { variants as v174 } from './sat-ratios-proportions-percents-advanced.p2'
import { variants as v175 } from './sat-ratios-rates-conversions.p1'
import { variants as v176 } from './sat-reading-comprehension-advanced.p1'
import { variants as v177 } from './sat-reading-comprehension-advanced.p2'
import { variants as v178 } from './sat-rhetorical-synthesis.p1'
import { variants as v179 } from './sat-sampling-study-design.p1'
import { variants as v180 } from './sat-scatterplots-best-fit.p1'
import { variants as v181 } from './sat-scatterplots-line-fit-advanced.p1'
import { variants as v182 } from './sat-scatterplots-line-fit-advanced.p2'
import { variants as v183 } from './sat-sentence-structure-advanced.p1'
import { variants as v184 } from './sat-sentence-structure-advanced.p2'
import { variants as v185 } from './sat-statistics-data-interpretation-advanced.p1'
import { variants as v186 } from './sat-statistics-data-interpretation-advanced.p2'
import { variants as v187 } from './sat-systems-linear-equations-advanced.p1'
import { variants as v188 } from './sat-systems-linear-equations-advanced.p2'
import { variants as v189 } from './sat-systems-of-equations.p1'
import { variants as v190 } from './sat-tables-probability.p1'
import { variants as v191 } from './sat-text-purpose.p1'
import { variants as v192 } from './sat-text-structure-function.p1'
import { variants as v193 } from './sat-transitions.p1'
import { variants as v194 } from './sat-transitions-organization-advanced.p1'
import { variants as v195 } from './sat-transitions-organization-advanced.p2'
import { variants as v196 } from './sat-trigonometry.p1'
import { variants as v197 } from './sat-verbs-modifiers-parallelism.p1'
import { variants as v198 } from './sat-vocabulary-context-advanced.p1'
import { variants as v199 } from './sat-vocabulary-context-advanced.p2'
import { variants as v200 } from './sat-words-in-context-blanks.p1'
import { variants as v201 } from './sat-words-in-context-meaning.p1'

/**
 * Further check questions per card, by set (a topic slug or a video deck key).
 * GENERATED by scripts/flashcard-checks/register.ts: do not edit by hand.
 */
export const VARIANTS: Record<string, Record<string, CardCheckVariants>> = {
  'act-angles-triangles-polygons-act': { ...v0 },
  'act-circles-area-volume-act': { ...v1 },
  'act-counting-probability-act': { ...v2 },
  'act-english-adding-deleting-purpose-act': { ...v3 },
  'act-english-agreement-act': { ...v4 },
  'act-english-commas-act': { ...v5 },
  'act-english-pacing-strategy-act': { ...v6 },
  'act-english-punctuation-marks-act': { ...v7 },
  'act-english-sentence-structure-act': { ...v8 },
  'act-english-transitions-organization-act': { ...v9 },
  'act-english-verbs-modifiers-act': { ...v10 },
  'act-english-word-choice-concision-act': { ...v11 },
  'act-exponentials-logarithms-act': { ...v12 },
  'act-exponents-roots-act': { ...v13 },
  'act-functions-act': { ...v14 },
  'act-linear-equations-inequalities-act': { ...v15 },
  'act-lines-coordinate-plane-act': { ...v16 },
  'act-math-pacing-strategy-act': { ...v17 },
  'act-numbers-fractions-percents-act': { ...v18 },
  'act-quadratics-polynomials-act': { ...v19 },
  'act-rational-radical-expressions-act': { ...v20 },
  'act-ratios-rates-proportions-act': { ...v21 },
  'act-reading-details-relationships-act': { ...v22 },
  'act-reading-inferences-act': { ...v23 },
  'act-reading-main-idea-summary-act': { ...v24 },
  'act-reading-pacing-strategy-act': { ...v25 },
  'act-reading-paired-arguments-act': { ...v26 },
  'act-reading-passage-genres-act': { ...v27 },
  'act-reading-purpose-tone-view-act': { ...v28 },
  'act-reading-structure-function-act': { ...v29 },
  'act-reading-words-in-context-act': { ...v30 },
  'act-right-triangle-trig-act': { ...v31 },
  'act-science-background-knowledge-act': { ...v32 },
  'act-science-combining-figures-act': { ...v33 },
  'act-science-conflicting-viewpoints-act': { ...v34 },
  'act-science-evaluating-hypotheses-act': { ...v35 },
  'act-science-experimental-design-act': { ...v36 },
  'act-science-math-units-act': { ...v37 },
  'act-science-pacing-strategy-act': { ...v38 },
  'act-science-research-summaries-act': { ...v39 },
  'act-science-tables-graphs-act': { ...v40 },
  'act-science-trends-predictions-act': { ...v41 },
  'act-sequences-matrices-complex-act': { ...v42 },
  'act-statistics-data-act': { ...v43 },
  'act-systems-word-problems-act': { ...v44 },
  'act-unit-circle-trig-graphs-act': { ...v45 },
  'mcat-circ1': { ...v46, ...v47, ...v48 },
  'mcat-circ2': { ...v49, ...v50, ...v51 },
  'mcat-circ3': { ...v52, ...v53, ...v54 },
  'mcat-circ4': { ...v55, ...v56, ...v57 },
  'mcat-es1': { ...v58, ...v59, ...v60, ...v61 },
  'mcat-es2': { ...v62, ...v63, ...v64, ...v65 },
  'mcat-es3': { ...v66, ...v67, ...v68, ...v69 },
  'mcat-fl1': { ...v70, ...v71, ...v72, ...v73 },
  'mcat-fl2': { ...v74, ...v75, ...v76, ...v77 },
  'mcat-fl3': { ...v78, ...v79, ...v80, ...v81 },
  'mcat-fl4': { ...v82, ...v83, ...v84, ...v85 },
  'mcat-physics-electricity-dc-circuits-mcat': { ...v86 },
  'mcat-physics-electricity-emf-capacitors-mcat': { ...v87 },
  'mcat-physics-electricity-kirchhoff-power-mcat': { ...v88, ...v89 },
  'mcat-physics-electricity-rc-circuits-mcat': { ...v90, ...v91 },
  'mcat-physics-mechanics-buoyancy-mcat': { ...v92, ...v93 },
  'mcat-physics-mechanics-fluid-dynamics-mcat': { ...v94 },
  'mcat-physics-mechanics-fluids-mcat': { ...v95, ...v96 },
  'mcat-physics-mechanics-viscosity-mcat': { ...v97 },
  'sat-agreement': { ...v98 },
  'sat-angles-triangles': { ...v99 },
  'sat-area-volume': { ...v100 },
  'sat-boundaries-clauses': { ...v101 },
  'sat-boundaries-supplements': { ...v102 },
  'sat-center-spread': { ...v103 },
  'sat-central-ideas': { ...v104 },
  'sat-central-ideas-details-advanced': { ...v105, ...v106 },
  'sat-circles-advanced': { ...v107, ...v108 },
  'sat-circles-coordinate-geometry': { ...v109, ...v110 },
  'sat-command-evidence-advanced': { ...v111, ...v112 },
  'sat-cross-text-agreement': { ...v113 },
  'sat-cross-text-positions': { ...v114 },
  'sat-data-statistics-advanced': { ...v115, ...v116 },
  'sat-effective-language-use-advanced': { ...v117, ...v118 },
  'sat-evidence-quantitative': { ...v119 },
  'sat-evidence-textual': { ...v120 },
  'sat-exponent-rules-scientific-notation': { ...v121 },
  'sat-exponential-functions-advanced': { ...v122, ...v123 },
  'sat-exponential-graphs-models': { ...v124 },
  'sat-exponential-growth-decay': { ...v125, ...v126 },
  'sat-exponential-radical-equations': { ...v127, ...v128 },
  'sat-exponents-radicals-advanced': { ...v129, ...v130 },
  'sat-function-transformations-graphs': { ...v131 },
  'sat-functions-advanced': { ...v132, ...v133 },
  'sat-functions-notation-composition': { ...v134 },
  'sat-geometry-basics-advanced': { ...v135, ...v136 },
  'sat-geometry-trigonometry-advanced': { ...v137, ...v138 },
  'sat-inferences': { ...v139 },
  'sat-linear-equations-inequalities-advanced': { ...v140, ...v141 },
  'sat-linear-equations-solving': { ...v142 },
  'sat-linear-inequalities': { ...v143 },
  'sat-linear-inequalities-graphs-advanced': { ...v144, ...v145 },
  'sat-linear-models-word-problems': { ...v146 },
  'sat-lines-slope-forms': { ...v147 },
  'sat-nonlinear-equations-functions-advanced': { ...v148, ...v149 },
  'sat-percents-variation-mixtures': { ...v150 },
  'sat-polynomial-division-zeros-graphs': { ...v151 },
  'sat-polynomial-operations-factoring': { ...v152, ...v153 },
  'sat-polynomial-rational-expressions': { ...v154, ...v155, ...v156 },
  'sat-polynomial-rational-expressions-advanced': { ...v157, ...v158 },
  'sat-polynomials-factoring-advanced': { ...v159, ...v160 },
  'sat-probability-two-way-tables-advanced': { ...v161, ...v162 },
  'sat-punctuation-advanced': { ...v163, ...v164 },
  'sat-quadratic-equations-advanced': { ...v165, ...v166 },
  'sat-quadratics-graphs': { ...v167, ...v168 },
  'sat-quadratics-solving': { ...v169, ...v170 },
  'sat-quadratics-word-problems': { ...v171 },
  'sat-radicals-rational-exponents': { ...v172 },
  'sat-ratios-proportions-percents-advanced': { ...v173, ...v174 },
  'sat-ratios-rates-conversions': { ...v175 },
  'sat-reading-comprehension-advanced': { ...v176, ...v177 },
  'sat-rhetorical-synthesis': { ...v178 },
  'sat-sampling-study-design': { ...v179 },
  'sat-scatterplots-best-fit': { ...v180 },
  'sat-scatterplots-line-fit-advanced': { ...v181, ...v182 },
  'sat-sentence-structure-advanced': { ...v183, ...v184 },
  'sat-statistics-data-interpretation-advanced': { ...v185, ...v186 },
  'sat-systems-linear-equations-advanced': { ...v187, ...v188 },
  'sat-systems-of-equations': { ...v189 },
  'sat-tables-probability': { ...v190 },
  'sat-text-purpose': { ...v191 },
  'sat-text-structure-function': { ...v192 },
  'sat-transitions': { ...v193 },
  'sat-transitions-organization-advanced': { ...v194, ...v195 },
  'sat-trigonometry': { ...v196 },
  'sat-verbs-modifiers-parallelism': { ...v197 },
  'sat-vocabulary-context-advanced': { ...v198, ...v199 },
  'sat-words-in-context-blanks': { ...v200 },
  'sat-words-in-context-meaning': { ...v201 },
}
