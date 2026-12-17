/**
 * Per-course unique narrative paragraphs surfaced on each course landing page
 * in the "About" block of <CourseLandingGuide /> (near the bottom of the page; the owner asked for it off the top, Dec 2026).
 *
 * Why this exists: every AP / test-prep landing page on the site previously
 * shared the same "Features" + "What's Covered" + "About the Exam" template,
 * with only the course name and unit titles differing. Google's quality
 * classifier (and AdSense reviewers) read these pages side-by-side and can
 * read the templated body text as duplicate / low value. Each entry below is
 * a course-specific 2-3 sentence narrative that addresses what makes the
 * exam hard, who tends to take it, and how the platform's coverage is
 * tailored — written in distinct prose so no two pages share opening
 * sentences or sentence structures.
 *
 * Rules for this copy (rewritten Dec 2026 after an accuracy pass):
 *  - Exam facts must match the page's own "About the exam" panel, which is
 *    checked against AP Central for the coming May exam.
 *  - Say only what the site has: lessons with exit quizzes, unit tests,
 *    free-response practice with rubrics, practice exams, flashcards, a
 *    diagnostic. No invented drills, modules or statistics.
 *  - No em dashes.
 */

export interface CourseLandingIntro {
  /** Bold one-line takeaway shown above the body paragraphs. */
  headline: string
  /** Two short paragraphs of unique, course-specific copy. */
  paragraphs: [string, string]
}

export const courseLandingIntros: Record<string, CourseLandingIntro> = {
  "ap-calculus-ab": {
    headline: "Limits, derivatives and integrals, taught in the order the exam tests them.",
    paragraphs: [
      "AP Calculus AB has eight units, and almost all of them come back to three ideas: limits, derivatives and integrals. The exam is 42 multiple-choice questions and 6 free-response questions, split into calculator and no-calculator parts, so you need to be able to work both by hand and with a graphing calculator.",
      "Most points are lost on setup, not arithmetic: turning a sentence about a tank, a particle or a rate into the right derivative or integral. The lessons here work through those setups step by step, each one ends with an exit quiz, and the free-response practice comes with scoring rubrics so you can see where a reader would give credit.",
    ],
  },
  "ap-calculus-bc": {
    headline: "Everything in AB, plus series, parametric and polar.",
    paragraphs: [
      "AP Calculus BC covers every AP Calculus AB topic and adds more: extra integration techniques, improper integrals, Euler's method, logistic growth, arc length, parametric and polar functions, and infinite series. You also get an AB subscore, so the AB material still counts.",
      "This course lists the AB lessons and the BC-only lessons together, unit by unit, so you can skip what you already know and spend your time on the new material. Series is the unit most students find hardest: convergence tests, Taylor polynomials and error bounds each have their own lesson and practice.",
    ],
  },
  "ap-physics-1": {
    headline: "Algebra-based physics where the explanation matters as much as the number.",
    paragraphs: [
      "AP Physics 1 uses only algebra and basic trigonometry, yet only about 8% of students score a 5. The reason is the style of question: you are asked to explain, compare, sketch a graph or design an experiment far more often than you are asked to plug numbers into a formula.",
      "The course covers kinematics, forces, energy, momentum, rotation, oscillations and fluids. The lessons here treat each problem as reasoning first (choose the system, draw the forces, decide what is conserved) and equations second. The exam is 42 multiple-choice questions in 85 minutes and 4 free-response questions in 95 minutes.",
    ],
  },
  "ap-physics-2": {
    headline: "The second algebra-based course: heat, electricity, magnetism, light and modern physics.",
    paragraphs: [
      "AP Physics 2 keeps the algebra-based math of AP Physics 1 and applies it to a wider set of topics: thermodynamics, electric force, field and potential, circuits, magnetism and induction, geometric optics, waves and physical optics, and modern physics.",
      "Because the topics are so different from one another, the hard part is keeping the models straight. Each unit here has its own lessons, flashcards and unit test, and the free-response practice includes experimental design and written explanations, which every exam asks for. The exam is 42 multiple-choice questions and 4 free-response questions in 3 hours.",
    ],
  },
  "ap-physics-c-mechanics": {
    headline: "Calculus-based mechanics for students headed toward engineering and physics.",
    paragraphs: [
      "AP Physics C: Mechanics covers the same ground as the mechanics in AP Physics 1 (kinematics, forces, energy, momentum, rotation, oscillations) with calculus. Velocity is a derivative, work is an integral, and many problems expect you to set up and solve a differential equation.",
      "The exam is 42 multiple-choice questions in 85 minutes and 4 free-response questions in 95 minutes. Free-response questions often chain several ideas in one scenario, for example energy, momentum and rotation in the same problem. Rotation gets extra attention in these lessons because moment of inertia and angular momentum are where students lose the most points.",
    ],
  },
  "ap-physics-c-em": {
    headline: "Calculus-based electricity and magnetism: fields, circuits and induction.",
    paragraphs: [
      "AP Physics C: Electricity and Magnetism is usually taken after Mechanics. It covers electrostatics and Gauss's law, electric potential, conductors and capacitors, circuits, magnetic fields, and electromagnetic induction, all with calculus.",
      "The key skill is choosing the right symmetry. Picking a good Gaussian surface or Amperian loop turns a hard integral into a one-line answer, so the lessons show that choice before any math. The exam is 42 multiple-choice questions in 85 minutes and 4 free-response questions in 95 minutes.",
    ],
  },
  "ap-chemistry": {
    headline: "Nine units, from atomic structure to electrochemistry, with a long free-response section.",
    paragraphs: [
      "The AP Chemistry exam is 60 multiple-choice questions in 90 minutes and 7 free-response questions in 105 minutes: 3 long and 4 short. A calculator is allowed on both sections, and the free-response questions expect you to explain your reasoning in words, not only to calculate.",
      "Equilibrium and acids and bases carry a large share of the exam and build on everything before them, so weak stoichiometry or bonding shows up there. The lessons here go unit by unit with an exit quiz after each one, and there are unit tests, free-response practice with rubrics and a full-length practice exam for when you finish.",
    ],
  },
  "ap-biology": {
    headline: "Eight units, with as much data analysis as memorizing.",
    paragraphs: [
      "AP Biology asks you to read graphs, interpret experiments and explain results as often as it asks you to recall facts. The exam is 60 multiple-choice questions in 90 minutes and 6 free-response questions in 90 minutes (2 long and 4 short).",
      "The course runs from the chemistry of life and cell structure through energetics, cell communication, heredity, gene expression, natural selection and ecology. Each lesson here ends with an exit quiz, and the unit tests and free-response practice use the same kinds of data sets and experiment descriptions the exam does.",
    ],
  },
  "ap-statistics": {
    headline: "A writing exam with numbers: the explanation earns the points.",
    paragraphs: [
      "AP Statistics is scored less on the final number and more on whether you checked the conditions, named the procedure and stated a conclusion in context. Students who are strong at math often lose points by skipping those sentences.",
      "The course was revised for the May 2027 exam. The exam is now 42 multiple-choice questions with four answer choices and 4 free-response questions worth 10 points each, taken digitally. The lessons, unit tests and practice exam here follow the revised course.",
    ],
  },
  "ap-psychology": {
    headline: "Five units, a lot of vocabulary, and two free-response questions built on research.",
    paragraphs: [
      "AP Psychology covers the biological bases of behavior, cognition, development and learning, social psychology and personality, and mental and physical health. The exam is 75 multiple-choice questions in 90 minutes and 2 free-response questions in 70 minutes.",
      "The two free-response questions are an Article Analysis Question and an Evidence-Based Question. Both ask you to read research and apply terms to it, so knowing a definition is not enough. The flashcards here cover the vocabulary, and the lessons and practice questions ask you to apply each term to a scenario.",
    ],
  },
  "ap-human-geography": {
    headline: "Often a student's first AP course, taught here without assuming any background.",
    paragraphs: [
      "AP Human Geography is one of the most common first AP exams. It covers population and migration, culture, political geography, agriculture, cities, and industry and development. The exam is 60 multiple-choice questions in 60 minutes and 3 free-response questions in 75 minutes.",
      "The course is built on models, such as the demographic transition and von Thunen's model of land use. Each lesson here introduces a model with a real place before the diagram, because the free-response questions ask you to apply models to maps, tables and photos you have not seen before.",
    ],
  },
  "ap-us-government": {
    headline: "Required documents and Supreme Court cases, applied to new situations.",
    paragraphs: [
      "AP US Government and Politics is built around a set of required foundational documents and Supreme Court cases. The exam is 55 multiple-choice questions in 80 minutes and 4 free-response questions in 100 minutes: Concept Application, Quantitative Analysis, SCOTUS Comparison and an Argument Essay.",
      "Knowing what a case decided is only the start. The SCOTUS Comparison question gives you a case you have not studied and asks you to compare it with a required one, and the Argument Essay expects you to cite required documents by name. The lessons here cover each unit, and the free-response practice follows the four question types.",
    ],
  },
  "ap-us-history": {
    headline: "Nine periods, from 1491 to the present, and a lot of writing.",
    paragraphs: [
      "The AP US History exam is 55 multiple-choice questions, 3 short-answer questions, a document-based question (DBQ) with 7 documents, and a long essay. More than half of your score comes from writing.",
      "The lessons here go period by period, and each ends with an exit quiz. The free-response practice covers the short-answer, DBQ and long essay formats with scoring rubrics, so you can check your thesis, your use of evidence and your context against what a reader looks for.",
    ],
  },
  "ap-world-history": {
    headline: "World history from 1200 to the present, organized around comparison and change over time.",
    paragraphs: [
      "AP World History: Modern starts around 1200 and runs to the present in nine units. The exam has the same shape as AP US History: 55 multiple-choice questions, 3 short-answer questions, a document-based question and a long essay.",
      "The essays reward comparison across regions and explaining change over time more than detail about a single place. The lessons here follow the nine units, and the free-response practice comes with scoring rubrics for each question type.",
    ],
  },
  "ap-macroeconomics": {
    headline: "The whole economy: output, prices, policy and trade, mostly through graphs.",
    paragraphs: [
      "AP Macroeconomics is 60 multiple-choice questions in 70 minutes and 3 free-response questions in 60 minutes (1 long and 2 short). Most free-response points come from drawing a correctly labeled graph and showing how it shifts.",
      "The graphs to know are aggregate demand and supply, the money market, loanable funds, the Phillips curve and foreign exchange. The lessons here teach each one in the unit where it first appears, and the free-response practice asks you to draw and shift them the way the exam does.",
    ],
  },
  "ap-microeconomics": {
    headline: "Individual markets and firms: supply, demand, costs and market structures.",
    paragraphs: [
      "AP Microeconomics is 60 multiple-choice questions in 70 minutes and 3 free-response questions in 60 minutes (1 long and 2 short). The long question is nearly always built on a firm's cost and revenue graph.",
      "You need to draw and label the graphs for perfect competition, monopoly and monopolistic competition, and to show profit, loss and deadweight loss on each. The lessons here build those graphs one curve at a time, and the unit tests and free-response practice check that you can read and draw them.",
    ],
  },
  "ap-english-language": {
    headline: "Three essays and a reading section, all about how writers make an argument.",
    paragraphs: [
      "The AP English Language exam is 45 multiple-choice questions in 60 minutes and 3 essays in 2 hours 15 minutes: synthesis, rhetorical analysis and argument. Each essay is scored out of 6 points: 1 for the thesis, 4 for evidence and commentary, and 1 for sophistication.",
      "Because the rubric is the same every year, learning it is the fastest way to improve. The lessons here cover claims, evidence, reasoning and style, and the free-response practice lets you score your own essays against the rubric row by row.",
    ],
  },
  "ap-english-literature": {
    headline: "Close reading of poetry and prose, and an essay on a book you choose.",
    paragraphs: [
      "The AP English Literature exam is 55 multiple-choice questions in 60 minutes and 3 essays in 2 hours: a poetry analysis, a prose fiction analysis and a literary argument about a work of your choice.",
      "The most common mistake on all three essays is summarizing the plot. The lessons here build the vocabulary of technique (diction, imagery, structure, point of view) and practice the step the rubric rewards: saying what a choice does and how it supports a reading of the whole work.",
    ],
  },
  "ap-environmental-science": {
    headline: "Nine units linking ecology, energy, pollution and policy, with real calculations.",
    paragraphs: [
      "The AP Environmental Science exam is 80 multiple-choice questions in 90 minutes and 3 free-response questions in 70 minutes. The three questions ask you to design an investigation, to analyze data and propose a solution, and to solve a problem with calculations.",
      "Points are often lost on showing work and units in the calculation question, and on proposing a solution that is too general. The lessons here go unit by unit, and the free-response practice follows the three question types with scoring rubrics.",
    ],
  },
  "ap-african-american-studies": {
    headline: "Four units built on primary sources, plus an individual project.",
    paragraphs: [
      "AP African American Studies has four units: Origins of the African Diaspora; Freedom, Enslavement and Resistance; The Practice of Freedom; and Movements and Debates. The exam is 60 multiple-choice questions, 3 short-answer questions and a document-based question, and an individual student project counts toward the score.",
      "The course is built around sources: texts, images, maps and data. The lessons here follow the four units, and the practice questions ask you to read a source for its context, audience and purpose, which is what the exam asks.",
    ],
  },
  "ap-computer-science-a": {
    headline: "Java programming, with as much code reading as code writing.",
    paragraphs: [
      "AP Computer Science A is taught in Java. The exam is 42 multiple-choice questions in 90 minutes and 4 free-response questions in 90 minutes: Methods and Control Structures, Class Design, Data Analysis with ArrayList, and 2D Array.",
      "Many multiple-choice questions ask what a piece of code prints or what a variable holds after a loop, so tracing code by hand is a skill of its own. The lessons here pair each topic with tracing practice, and the free-response practice follows the four question types.",
    ],
  },
  "ap-cs-principles": {
    headline: "A broad first course in computing, with a project that counts for 30% of the score.",
    paragraphs: [
      "AP Computer Science Principles has two parts: the Create Performance Task, a program you write in class and answer written questions about on exam day (30% of the score), and a 70-question multiple-choice exam (70%).",
      "The multiple-choice questions cover algorithms and programming, data, the internet, and the impact of computing, and they use the exam's own pseudocode. The lessons and practice questions here use that pseudocode so it is familiar before test day.",
    ],
  },
  "organic-chemistry-1": {
    headline: "First-semester organic chemistry, taught through mechanisms.",
    paragraphs: [
      "Organic Chemistry 1 covers structure and bonding, stereochemistry, substitution and elimination (SN1, SN2, E1, E2), the reactions of alkenes and alkynes, alcohols, and spectroscopy.",
      "Memorizing reactions one at a time does not work for long. The lessons here teach each reaction as a sequence of electron-pushing steps, so you can predict the product of a combination you have not seen before. Each lesson ends with an exit quiz, and there are unit tests and a practice exam.",
    ],
  },
  "organic-chemistry-2": {
    headline: "Second-semester organic chemistry: aromatics, carbonyls and synthesis.",
    paragraphs: [
      "Organic Chemistry 2 covers aromatic compounds and their substitution reactions, aldehydes and ketones, carboxylic acids and their derivatives, enolate chemistry, amines and biomolecules.",
      "Most of the semester is carbonyl chemistry, and the same few mechanisms appear again and again in new forms. The lessons here group reactions by mechanism and finish with multi-step synthesis problems. Each lesson ends with an exit quiz, and there are unit tests and a practice exam.",
    ],
  },
  "act": {
    headline: "Four choices per question, and timing that rewards steady pacing.",
    paragraphs: [
      "On the current ACT, English is 50 questions in 35 minutes, Math is 45 questions in 50 minutes and Reading is 36 questions in 40 minutes. Science (40 questions in 40 minutes) and Writing are optional, and the composite score is the average of English, Math and Reading.",
      "Most students who score below what they are capable of run out of time before they run out of knowledge. The lessons here cover the content for each section, and the practice tests are timed the way the real test is. The Science section is mostly reading graphs, tables and experiment summaries, and the Science lessons teach it that way.",
    ],
  },
  "mcat": {
    headline: "Four sections, 230 questions, and one section that tests reading alone.",
    paragraphs: [
      "The MCAT has four sections: Chemical and Physical Foundations, Critical Analysis and Reasoning Skills (CARS), Biological and Biochemical Foundations, and Psychological, Social and Biological Foundations. It is 230 questions, and the test day lasts about seven and a half hours with breaks.",
      "The three science sections reward knowing the content well enough to apply it to a passage about an unfamiliar experiment. CARS needs no outside knowledge at all, only careful reading, which is why it is the slowest to improve. The course here follows the AAMC content outline topic by topic.",
    ],
  },
  // No 'sat' entry (owner request, Aug 2026): the SAT page leads with the
  // personalized study plan (SATStudyPlan) instead of course copy.
}
