/**
 * Search-facing copy for the course landing pages (/ap-calculus-ab, /sat, …).
 *
 * One registry drives every landing page's <title>, meta description, the
 * "practice tests and flashcards" link list, the questions-and-answers block
 * and the related-course links, so the 39 pages cannot drift apart and none of
 * them can claim a tool the course does not have: every link and every answer
 * is built from src/data/course-feature-config.ts.
 *
 * Why the wording looks the way it does (Search Console, Dec 2026): the
 * landing pages earn nearly all non-brand clicks, and the queries they show
 * for are "<course> practice test", "<course> flashcards", "<course> study
 * guide", "<course> online course free" and the short names students type
 * ("ap calc ab", "apush"). Titles and headings use those words.
 *
 * Page addresses and indexing rules are frozen (see the owner's Dec 2026
 * decision); this file changes copy only. Pure data: no React, no server
 * imports.
 */
import {
  courseDiagnosticMap,
  courseScorePredictorMap,
  courseDailyQuestionMap,
  coursePracticeTestMap,
  courseFRQMap,
  courseStudyPlanMap,
  courseUnitTestsMap,
  courseFlashcardMap,
} from '@/data/course-feature-config'

const SITE_URL = 'https://www.studymondo.com'

export interface CourseLanding {
  /** Route folder: the page lives at /<key>. */
  key: string
  /** DB course slug whose lessons the page lists. */
  dbSlug: string
  /** Key in course-feature-config.ts. */
  toolKey: string
  /** Full name as students search it. */
  name: string
  /** The short name students type, when there is one ("AP Calc AB", "APUSH"). */
  short?: string
  /** <title>, at most 60 characters. */
  title: string
  /** What the course covers, a few words, used in the meta description. */
  covers: string
  /** Route keys of the closest courses. */
  related: string[]
}

type Row = [key: string, dbSlug: string, toolKey: string, name: string, short: string | undefined, title: string, covers: string, related: string[]]

const ROWS: Row[] = [
  ['ap-calculus-ab', 'ap-calculus-ab', 'ap-calculus-ab', 'AP Calculus AB', 'AP Calc AB', 'AP Calculus AB | Free AP Calc AB Practice Tests & Lessons', 'limits, derivatives and integrals', ['ap-calculus-bc', 'ap-precalculus', 'ap-statistics']],
  ['ap-calculus-bc', 'ap-calculus-bc', 'ap-calculus-bc', 'AP Calculus BC', 'AP Calc BC', 'AP Calculus BC | Free AP Calc BC Practice Tests & Lessons', 'every AB topic plus series, parametric and polar', ['ap-calculus-ab', 'ap-precalculus', 'ap-physics-c-mechanics']],
  ['ap-precalculus', 'ap-precalculus', 'ap-precalculus', 'AP Precalculus', 'AP Precalc', 'AP Precalculus | Free AP Precalc Practice Tests & Lessons', 'polynomial, exponential, logarithmic and trigonometric functions', ['ap-calculus-ab', 'algebra-2', 'ap-statistics']],
  ['ap-statistics', 'ap-statistics', 'ap-statistics', 'AP Statistics', 'AP Stats', 'AP Statistics | Free AP Stats Practice Tests & Lessons', 'data, probability and inference', ['ap-calculus-ab', 'ap-precalculus', 'ap-psychology']],
  ['ap-physics-1', 'ap-physics-1', 'ap-physics-1', 'AP Physics 1', undefined, 'AP Physics 1 | Free Practice Tests, Lessons & Flashcards', 'kinematics, forces, energy, momentum, rotation and fluids', ['ap-physics-2', 'ap-physics-c-mechanics', 'ap-calculus-ab']],
  ['ap-physics-2', 'ap-physics-2', 'ap-physics-2', 'AP Physics 2', undefined, 'AP Physics 2 | Free Practice Tests, Lessons & Flashcards', 'thermodynamics, electricity, magnetism, optics and modern physics', ['ap-physics-1', 'ap-physics-c-em', 'ap-chemistry']],
  ['ap-physics-c-mechanics', 'ap-physics-c-mechanics', 'ap-physics-c-mechanics', 'AP Physics C: Mechanics', 'AP Physics C Mech', 'AP Physics C: Mechanics | Free Practice Tests & Problems', 'calculus-based kinematics, forces, energy, momentum and rotation', ['ap-physics-c-em', 'ap-physics-1', 'ap-calculus-bc']],
  ['ap-physics-c-em', 'ap-physics-c-em', 'ap-physics-c-em', 'AP Physics C: Electricity and Magnetism', 'AP Physics C E&M', 'AP Physics C: Electricity & Magnetism (E&M) | Free Practice', 'calculus-based electrostatics, circuits, magnetism and induction', ['ap-physics-c-mechanics', 'ap-physics-2', 'ap-calculus-bc']],
  ['ap-chemistry', 'ap-chemistry', 'ap-chemistry', 'AP Chemistry', 'AP Chem', 'AP Chemistry | Free AP Chem Practice Tests & Lessons', 'atomic structure, bonding, kinetics, equilibrium and acids and bases', ['ap-biology', 'ap-physics-1', 'organic-chemistry-1']],
  ['ap-biology', 'ap-biology', 'ap-biology', 'AP Biology', 'AP Bio', 'AP Biology | Free AP Bio Practice Tests & Lessons', 'cells, energetics, genetics, evolution and ecology', ['ap-chemistry', 'ap-environmental-science', 'ap-psychology']],
  ['ap-psychology', 'ap-psychology', 'ap-psychology', 'AP Psychology', 'AP Psych', 'AP Psychology | Free AP Psych Practice Tests & Lessons', 'biological bases, cognition, development, learning and mental health', ['ap-biology', 'ap-statistics', 'ap-human-geography']],
  ['ap-environmental-science', 'ap-environmental-science', 'ap-environmental-science', 'AP Environmental Science', 'APES', 'AP Environmental Science | Free APES Practice & Lessons', 'ecosystems, populations, energy, pollution and global change', ['ap-biology', 'ap-human-geography', 'ap-chemistry']],
  ['ap-human-geography', 'ap-human-geography', 'ap-human-geography', 'AP Human Geography', 'APHG', 'AP Human Geography | Free APHG Practice Tests & Lessons', 'population, culture, political geography, agriculture and cities', ['ap-world-history', 'ap-environmental-science', 'ap-us-government']],
  ['ap-us-government', 'ap-us-government', 'ap-us-government', 'AP US Government', 'AP Gov', 'AP US Government | Free AP Gov Practice Tests & Lessons', 'the Constitution, the three branches, civil liberties and political participation', ['ap-us-history', 'ap-macroeconomics', 'ap-human-geography']],
  ['ap-us-history', 'ap-us-history', 'ap-us-history', 'AP US History', 'APUSH', 'AP US History | Free APUSH Practice Tests & Lessons', 'all nine periods, 1491 to the present', ['ap-world-history', 'ap-us-government', 'ap-english-language']],
  ['ap-world-history', 'ap-world-history', 'ap-world-history', 'AP World History', 'AP World', 'AP World History | Free AP World Practice Tests & Lessons', 'world history from 1200 to the present', ['ap-us-history', 'ap-human-geography', 'ap-african-american-studies']],
  ['ap-macroeconomics', 'ap-macroeconomics', 'ap-macroeconomics', 'AP Macroeconomics', 'AP Macro', 'AP Macroeconomics | Free AP Macro Practice Tests & Lessons', 'national income, inflation, fiscal and monetary policy and trade', ['ap-microeconomics', 'ap-us-government', 'ap-statistics']],
  ['ap-microeconomics', 'ap-microeconomics', 'ap-microeconomics', 'AP Microeconomics', 'AP Micro', 'AP Microeconomics | Free AP Micro Practice Tests & Lessons', 'supply and demand, costs, market structures and market failure', ['ap-macroeconomics', 'ap-statistics', 'ap-us-government']],
  ['ap-african-american-studies', 'ap-african-american-studies', 'ap-african-american-studies', 'AP African American Studies', undefined, 'AP African American Studies | Free Practice Tests & Lessons', 'all four units, from the African diaspora to modern movements', ['ap-us-history', 'ap-world-history', 'ap-english-language']],
  ['ap-english-language', 'ap-english-language', 'ap-english-language', 'AP English Language', 'AP Lang', 'AP English Language | Free AP Lang Practice Tests & Lessons', 'rhetorical analysis, argument and synthesis', ['ap-english-literature', 'ap-us-history', 'sat']],
  ['ap-english-literature', 'ap-english-literature', 'ap-english-literature', 'AP English Literature', 'AP Lit', 'AP English Literature | Free AP Lit Practice & Lessons', 'poetry, prose fiction and literary argument', ['ap-english-language', 'ap-us-history', 'sat']],
  ['ap-computer-science-a', 'ap-computer-science-a', 'ap-computer-science-a', 'AP Computer Science A', 'AP CSA', 'AP Computer Science A | Free AP CSA Practice Tests & Lessons', 'Java, classes, arrays, ArrayList and 2D arrays', ['ap-cs-principles', 'ap-calculus-ab', 'ap-statistics']],
  ['ap-cs-principles', 'ap-computer-science-principles', 'ap-computer-science-principles', 'AP Computer Science Principles', 'AP CSP', 'AP CS Principles | Free AP CSP Practice Tests & Lessons', 'algorithms, programming, data, the internet and the impact of computing', ['ap-computer-science-a', 'ap-statistics', 'ap-precalculus']],
  ['sat', 'sat-prep', 'sat', 'SAT', 'Digital SAT', 'SAT Prep | Free Digital SAT Practice Tests & Lessons', 'Reading and Writing and Math', ['psat', 'act', 'ap-precalculus']],
  ['psat', 'sat-prep', 'psat', 'PSAT/NMSQT', 'PSAT', 'PSAT/NMSQT Prep | Free PSAT Practice Tests & Study Tools', 'Reading and Writing and Math', ['sat', 'act', 'algebra-2']],
  ['act', 'act-prep', 'act', 'ACT', undefined, 'ACT Prep | Free ACT Practice Tests & Lessons', 'English, Math, Reading and Science', ['sat', 'psat', 'algebra-2']],
  ['mcat', 'mcat-prep', 'mcat', 'MCAT', undefined, 'MCAT Prep | Free MCAT Practice Tests, Lessons & Flashcards', 'Chem/Phys, CARS, Bio/Biochem and Psych/Soc', ['organic-chemistry-1', 'organic-chemistry-2', 'ap-biology']],
  ['asvab', 'asvab', 'asvab', 'ASVAB', undefined, 'ASVAB Prep | Free ASVAB Practice Tests & AFQT Calculator', 'AFQT math and verbal plus the science and technical subtests', ['sat', 'act', 'algebra-1']],
  ['organic-chemistry-1', 'organic-chemistry-1', 'organic-chemistry-1', 'Organic Chemistry 1', 'Orgo 1', 'Organic Chemistry 1 | Free Orgo 1 Practice & Lessons', 'structure, stereochemistry, substitution, elimination and alkenes', ['organic-chemistry-2', 'mcat', 'ap-chemistry']],
  ['organic-chemistry-2', 'organic-chemistry-2', 'organic-chemistry-2', 'Organic Chemistry 2', 'Orgo 2', 'Organic Chemistry 2 | Free Orgo 2 Practice & Lessons', 'aromatics, carbonyls, amines and biomolecules', ['organic-chemistry-1', 'mcat', 'ap-chemistry']],
  ['algebra-1', 'algebra-1', 'algebra-1', 'Algebra 1', undefined, 'Algebra 1 | Free Algebra 1 Lessons, Practice & Unit Tests', 'linear equations, functions, systems and quadratics', ['pre-algebra', 'geometry', 'algebra-2']],
  ['algebra-2', 'algebra-2', 'algebra-2', 'Algebra 2', undefined, 'Algebra 2 | Free Algebra 2 Lessons, Practice & Unit Tests', 'polynomials, rational functions, exponentials and logarithms', ['algebra-1', 'geometry', 'ap-precalculus']],
  ['geometry', 'geometry', 'geometry', 'Geometry', undefined, 'Geometry | Free Geometry Lessons, Practice & Unit Tests', 'angles, triangles, proofs, circles and area and volume', ['algebra-1', 'algebra-2', 'sat']],
  ['pre-algebra', 'pre-algebra', 'pre-algebra', 'Pre-Algebra', undefined, 'Pre-Algebra | Free Pre-Algebra Lessons, Practice & Tests', 'integers, fractions, ratios and one-variable equations', ['grade-8-math', 'algebra-1', 'geometry']],
  ['grade-4-math', 'grade-4-math', 'grade-4-math', 'Grade 4 Math', '4th grade math', 'Grade 4 Math | Free 4th Grade Math Lessons & Practice', 'multiplication, division, fractions and decimals', ['grade-5-math', 'grade-6-math']],
  ['grade-5-math', 'grade-5-math', 'grade-5-math', 'Grade 5 Math', '5th grade math', 'Grade 5 Math | Free 5th Grade Math Lessons & Practice', 'place value, fractions, volume and the coordinate plane', ['grade-4-math', 'grade-6-math']],
  ['grade-6-math', 'grade-6-math', 'grade-6-math', 'Grade 6 Math', '6th grade math', 'Grade 6 Math | Free 6th Grade Math Lessons & Practice', 'ratios, rates, integers and expressions', ['grade-5-math', 'grade-7-math']],
  ['grade-7-math', 'grade-7-math', 'grade-7-math', 'Grade 7 Math', '7th grade math', 'Grade 7 Math | Free 7th Grade Math Lessons & Practice', 'rational numbers, proportions and percents', ['grade-6-math', 'grade-8-math']],
  ['grade-8-math', 'grade-8-math', 'grade-8-math', 'Grade 8 Math', '8th grade math', 'Grade 8 Math | Free 8th Grade Math Lessons & Practice', 'exponents, linear functions and geometry', ['grade-7-math', 'pre-algebra', 'algebra-1']],
]

export const COURSE_LANDINGS: Record<string, CourseLanding> = Object.fromEntries(
  ROWS.map(([key, dbSlug, toolKey, name, short, title, covers, related]) => [
    key,
    { key, dbSlug, toolKey, name, short, title, covers, related },
  ]),
)

/** Look a landing page up by its route key or, failing that, its DB course slug. */
export function courseLanding(keyOrSlug: string): CourseLanding | null {
  return (
    COURSE_LANDINGS[keyOrSlug] ??
    Object.values(COURSE_LANDINGS).find((c) => c.dbSlug === keyOrSlug && c.key !== 'psat') ??
    null
  )
}

export interface LandingResource {
  /** Link text: says what the page is, with the course name in it. */
  label: string
  href: string
  /** One sentence on when to use it. */
  note: string
}

/**
 * The course's tools as descriptive links, in the order a student uses them.
 * Only tools registered in course-feature-config.ts are listed.
 */
export function landingResources(c: CourseLanding): LandingResource[] {
  const k = c.toolKey
  const out: LandingResource[] = []
  const practice = coursePracticeTestMap[k]
  if (courseDiagnosticMap[k]) {
    out.push({ label: `${c.name} diagnostic test`, href: courseDiagnosticMap[k].href, note: 'Start here. It shows what you already know and builds your study plan.' })
  }
  if (practice) {
    out.push({ label: `${c.name} practice test`, href: practice.href, note: 'A timed, mixed test across the whole course, with an explanation for every question.' })
  }
  if (courseUnitTestsMap[k]) {
    out.push({ label: `${c.name} unit tests`, href: courseUnitTestsMap[k].href, note: 'Test one unit at a time. Each unit has more than one version.' })
  }
  if (courseFRQMap[k]) {
    out.push({ label: `${c.name} free-response questions`, href: courseFRQMap[k].href, note: 'Write out exam-style answers and check them against a scoring rubric.' })
  }
  if (courseFlashcardMap[k]) {
    out.push({ label: `${c.name} flashcards`, href: courseFlashcardMap[k].href, note: 'Spaced review of the formulas, terms and rules from each topic.' })
  }
  if (courseDailyQuestionMap[k]) {
    out.push({ label: `${c.name} question of the day`, href: courseDailyQuestionMap[k].href, note: 'One new question every day.' })
  }
  if (courseScorePredictorMap[k]) {
    out.push({ label: `${c.name} score predictor`, href: courseScorePredictorMap[k].href, note: 'An estimate of your score from your work so far.' })
  }
  if (courseStudyPlanMap[k]) {
    out.push({ label: `${c.name} study schedules`, href: courseStudyPlanMap[k].href, note: 'Dated week-by-week schedules for different amounts of time before the test.' })
  }
  return out
}

/** Heading for the tool list, naming only what the course has. */
export function landingResourcesHeading(c: CourseLanding): string {
  const k = c.toolKey
  const parts: string[] = []
  if (coursePracticeTestMap[k]) parts.push('practice tests')
  if (courseUnitTestsMap[k]) parts.push('unit tests')
  if (courseFlashcardMap[k]) parts.push('flashcards')
  if (parts.length === 0) return `${c.name} practice`
  const list = parts.length === 1 ? parts[0] : `${parts.slice(0, -1).join(', ')} and ${parts[parts.length - 1]}`
  return `${c.name} ${list}`
}

/** Hand-written descriptions for the pages whose tools the generic sentence undersells. */
const DESCRIPTION_OVERRIDES: Record<string, string> = {
  sat: 'Free Digital SAT prep: a 30-minute diagnostic that builds your study plan, full-length adaptive practice tests, a question bank and lessons for every topic.',
  asvab: 'Free ASVAB prep for all ten CAT-ASVAB subtests: lessons, a diagnostic, practice tests, an AFQT calculator, daily questions and flashcards.',
}

/** Meta description, at most 160 characters, naming only tools the course has. */
export function landingDescription(c: CourseLanding): string {
  if (DESCRIPTION_OVERRIDES[c.key]) return DESCRIPTION_OVERRIDES[c.key]
  const k = c.toolKey
  const tools: string[] = []
  if (coursePracticeTestMap[k]) tools.push('practice tests')
  if (courseUnitTestsMap[k]) tools.push('unit tests')
  if (courseFRQMap[k]) tools.push('free-response questions')
  tools.push('lessons')
  if (courseFlashcardMap[k]) tools.push('flashcards')
  if (tools.length === 1) tools[0] = 'lessons with worked examples and practice problems'
  const join = (xs: string[]) => (xs.length === 1 ? xs[0] : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`)
  const closers = [
    courseDiagnosticMap[k] ? ' Start with a short diagnostic.' : '',
    ` Covers ${c.covers}.`,
  ]
  // Drop a tool, then the closers, until it fits; lessons are never dropped.
  const droppable = ['free-response questions', 'unit tests', 'flashcards']
  let list = [...tools]
  for (;;) {
    const base = `Free ${c.name} ${join(list)}.`
    for (const tail of [closers.join(''), closers[1], closers[0], '']) {
      if ((base + tail).length <= 160) return base + tail
    }
    const drop = droppable.find((d) => list.includes(d))
    if (!drop) return base
    list = list.filter((t) => t !== drop)
  }
}

/** Title, description, canonical and Open Graph for a landing page. */
export function courseLandingMetadata(key: string) {
  const c = COURSE_LANDINGS[key]
  if (!c) throw new Error(`No landing entry for "${key}"`)
  const description = landingDescription(c)
  const url = `${SITE_URL}/${c.key}`
  return {
    title: c.title,
    description,
    alternates: { canonical: url },
    openGraph: { title: c.title, description, url },
  }
}

export interface LandingStats {
  lessonCount: number
  /** Section names in teaching order (CED units for some courses, topic areas for others). */
  unitNames: string[]
}

/**
 * Questions students ask about a course, answered from the site's own data.
 * Nothing here states an exam fact: those live in each page's exam panel.
 */
export function landingFaqs(c: CourseLanding, stats: LandingStats): { question: string; answer: string }[] {
  const k = c.toolKey
  const called = c.short && c.short !== c.name ? c.short : c.name
  const faqs: { question: string; answer: string }[] = []

  faqs.push({
    question: `Is this ${c.name} course free?`,
    answer: `Yes. Every ${c.name} lesson, quiz and set of flashcards on this page is free to use.`,
  })

  if (stats.lessonCount > 0 && stats.unitNames.length > 0) {
    const units = stats.unitNames.length
    faqs.push({
      question: `What does the ${c.name} course cover?`,
      answer: `${stats.lessonCount} lessons in ${units === 1 ? 'one section' : `${units} sections`}: ${stats.unitNames.join('; ')}.`,
    })
  }

  const practice = coursePracticeTestMap[k]
  const unitTests = courseUnitTestsMap[k]
  if (practice || unitTests) {
    const bits: string[] = []
    if (practice) bits.push('a timed practice test across the whole course')
    if (unitTests) bits.push('a test for each unit')
    if (courseFRQMap[k]) bits.push('free-response questions with scoring rubrics')
    faqs.push({
      question: `Is there a free ${called} practice test?`,
      answer: `Yes. There is ${bits.join(', plus ')}. Every question comes with an explanation.`,
    })
  }

  if (courseFlashcardMap[k]) {
    faqs.push({
      question: `Are there ${called} flashcards?`,
      answer: `Yes. Each topic has its own deck, and the cards come back for review on a spaced schedule so you see them again just before you would forget them.`,
    })
  }

  faqs.push({
    question: `How should I study for ${c.name}?`,
    answer: courseDiagnosticMap[k]
      ? `Take the diagnostic first. It shows which topics you already know and lists the ones to study. Work through those lessons in order, pass each exit quiz, and review your flashcards each day.${practice ? ' Finish with a timed practice test.' : ''}`
      : `Work through the lessons in order and pass the exit quiz at the end of each one before moving on.${unitTests ? ' Take the unit test when you finish a unit.' : ''}`,
  })

  return faqs
}

/** The landing pages a course links to as "related". */
export function relatedLandings(c: CourseLanding): CourseLanding[] {
  return c.related.map((key) => COURSE_LANDINGS[key]).filter((x): x is CourseLanding => Boolean(x))
}

/** Home → Courses → this course. */
export function landingBreadcrumbs(c: CourseLanding): { name: string; url: string }[] {
  return [
    { name: 'Home', url: '/' },
    { name: 'Courses', url: '/topics' },
    { name: c.name, url: `/${c.key}` },
  ]
}
