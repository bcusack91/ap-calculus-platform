/**
 * Shared course metadata — icons, descriptions, gradients, and sections.
 * Used by the homepage, /topics, navbar, footer, and anywhere courses are displayed.
 */
export const courseMeta: Record<
  string,
  { icon: string; description: string; gradient: string; section: string }
> = {
  'grade-4-math': { icon: '4️⃣', description: 'Multiplication, division, fractions, decimals', gradient: 'from-pink-500 to-rose-500', section: 'Middle School Math (Grades 4-8)' },
  'grade-5-math': { icon: '5️⃣', description: 'Place value, fractions, volume, coordinates', gradient: 'from-rose-500 to-red-500', section: 'Middle School Math (Grades 4-8)' },
  'grade-6-math': { icon: '6️⃣', description: 'Ratios, rates, integers, geometry basics', gradient: 'from-red-500 to-orange-500', section: 'Middle School Math (Grades 4-8)' },
  'grade-7-math': { icon: '7️⃣', description: 'Rational numbers, proportions, percents', gradient: 'from-orange-500 to-amber-500', section: 'Middle School Math (Grades 4-8)' },
  'grade-8-math': { icon: '8️⃣', description: 'Exponents, linear functions, geometry', gradient: 'from-amber-500 to-yellow-500', section: 'Middle School Math (Grades 4-8)' },
  'pre-algebra': { icon: '🔢', description: 'Integers, fractions, basic equations', gradient: 'from-yellow-500 to-lime-500', section: 'High School Math (Grades 9-12)' },
  'algebra-1': { icon: '📊', description: 'Linear equations, functions, quadratics', gradient: 'from-sky-600 to-blue-600', section: 'High School Math (Grades 9-12)' },
  'geometry': { icon: '📐', description: 'Shapes, angles, proofs, spatial reasoning', gradient: 'from-emerald-600 to-green-600', section: 'High School Math (Grades 9-12)' },
  'algebra-2': { icon: '🔣', description: 'Advanced functions, exponentials, logs', gradient: 'from-cyan-600 to-teal-600', section: 'High School Math (Grades 9-12)' },
  'ap-precalculus': { icon: '📈', description: 'Functions, exp/log, trig, polar', gradient: 'from-blue-600 to-indigo-600', section: 'High School Math (Grades 9-12)' },
  'ap-calculus-ab': { icon: '∫', description: 'Limits, derivatives, integrals, applications', gradient: 'from-purple-600 to-violet-600', section: 'High School Math (Grades 9-12)' },
  'ap-calculus-bc': { icon: '∬', description: 'Series, parametric, polar, advanced integration', gradient: 'from-violet-600 to-purple-600', section: 'High School Math (Grades 9-12)' },
  'ap-statistics': { icon: '📊', description: 'Data, probability, statistical inference', gradient: 'from-pink-600 to-rose-600', section: 'High School Math (Grades 9-12)' },
  'ap-physics-1': { icon: '⚛️', description: 'Mechanics, waves, basic circuits', gradient: 'from-green-600 to-emerald-600', section: 'AP Sciences' },
  'ap-physics-2': { icon: '🔬', description: 'Fluids, thermodynamics, E&M, modern', gradient: 'from-teal-600 to-cyan-600', section: 'AP Sciences' },
  'ap-physics-c-mechanics': { icon: '🎯', description: 'Calculus-based mechanics', gradient: 'from-indigo-600 to-purple-600', section: 'AP Sciences' },
  'ap-physics-c-em': { icon: '⚡', description: 'Electricity, magnetism, induction', gradient: 'from-violet-600 to-fuchsia-600', section: 'AP Sciences' },
  'ap-chemistry': { icon: '🧪', description: 'Atomic structure, bonding, equilibrium', gradient: 'from-orange-600 to-red-600', section: 'AP Sciences' },
  'ap-biology': { icon: '🧬', description: 'Cells, genetics, evolution, ecology', gradient: 'from-rose-600 to-pink-600', section: 'AP Sciences' },
  'ap-psychology': { icon: '🧠', description: 'Behavior, cognition, development, disorders', gradient: 'from-amber-600 to-orange-600', section: 'AP Sciences' },
  'organic-chemistry-1': { icon: '⚗️', description: 'First-semester organic: structure, stereochem, SN/E, alkenes, spectroscopy', gradient: 'from-lime-600 to-emerald-600', section: 'AP Sciences' },
  'organic-chemistry-2': { icon: '🧪', description: 'Second-semester organic: aromatics, carbonyls, biomolecules, retrosynthesis', gradient: 'from-emerald-600 to-teal-600', section: 'AP Sciences' },
  'ap-environmental-science': { icon: '🌍', description: 'Ecosystems, biodiversity, pollution, sustainability', gradient: 'from-green-600 to-teal-600', section: 'AP Sciences' },
  'ap-human-geography': { icon: '🗺️', description: 'Population, migration, culture, urbanization', gradient: 'from-sky-600 to-indigo-600', section: 'AP Social Sciences' },
  'ap-us-government': { icon: '🏛️', description: 'Constitution, branches, civil liberties, politics', gradient: 'from-red-600 to-blue-600', section: 'AP Social Sciences' },
  'ap-world-history': { icon: '🌏', description: 'Civilizations, trade, empires, revolutions', gradient: 'from-amber-600 to-red-600', section: 'AP Social Sciences' },
  'ap-us-history': { icon: '🇺🇸', description: 'Colonial era through modern America', gradient: 'from-blue-600 to-red-600', section: 'AP Social Sciences' },
  'ap-macroeconomics': { icon: '📈', description: 'GDP, inflation, fiscal & monetary policy', gradient: 'from-emerald-600 to-cyan-600', section: 'AP Social Sciences' },
  'ap-microeconomics': { icon: '📉', description: 'Supply, demand, market structures, trade', gradient: 'from-teal-600 to-blue-600', section: 'AP Social Sciences' },
  'ap-african-american-studies': { icon: '✊', description: 'History, culture, politics, movements', gradient: 'from-yellow-600 to-green-600', section: 'AP Social Sciences' },
  'ap-english-literature': { icon: '📖', description: 'Poetry, prose, drama, literary analysis', gradient: 'from-rose-600 to-purple-600', section: 'AP English' },
  'ap-english-language': { icon: '✍️', description: 'Rhetoric, argument, synthesis, composition', gradient: 'from-indigo-600 to-violet-600', section: 'AP English' },
  'ap-computer-science-a': { icon: '💻', description: 'Java programming, OOP, data structures', gradient: 'from-gray-600 to-blue-600', section: 'AP Computer Science' },
  'ap-computer-science-principles': { icon: '🖥️', description: 'Computing, internet, data, algorithms', gradient: 'from-cyan-600 to-purple-600', section: 'AP Computer Science' },
  'sat-prep': { icon: '📝', description: 'Math, Reading, Writing strategies', gradient: 'from-blue-600 to-cyan-600', section: 'Test Prep' },
  'act-prep': { icon: '📋', description: 'Math, English, Reading, Science', gradient: 'from-purple-600 to-pink-600', section: 'Test Prep' },
  'mcat-prep': { icon: '🏥', description: 'Chem/Phys, CARS, Bio/Biochem, Psych/Soc', gradient: 'from-emerald-600 to-teal-600', section: 'Test Prep' },
  asvab: { icon: '🎖️', description: 'AFQT math and verbal, science, mechanical and technical subtests', gradient: 'from-green-600 to-lime-600', section: 'Test Prep' },
}

export const defaultCourseMeta = {
  icon: '📚',
  description: '',
  gradient: 'from-purple-600 to-blue-600',
  section: 'Other',
}

export const sectionOrder = [
  'Middle School Math (Grades 4-8)',
  'High School Math (Grades 9-12)',
  'AP Sciences',
  'AP Social Sciences',
  'AP English',
  'AP Computer Science',
  'Test Prep',
  'Other',
]

/**
 * Stable anchor id for a section heading — used by the homepage goal tiles to
 * deep-link into /topics#<anchor>. Keep in sync with the ids /topics renders.
 */
export function sectionAnchor(section: string): string {
  return section.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

/**
 * Get metadata for a given course slug, falling back to defaults.
 */
export function getCourseMetadata(slug: string) {
  return courseMeta[slug] ?? defaultCourseMeta
}

/**
 * Maps course DB slugs to their dedicated hub page paths.
 * Courses listed here will link to their hub page instead of /courses/[slug].
 */
export const courseHubPaths: Record<string, string> = {
  // AP courses
  'ap-african-american-studies': '/ap-african-american-studies',
  'ap-biology': '/ap-biology',
  'ap-calculus-ab': '/ap-calculus-ab',
  'ap-calculus-bc': '/ap-calculus-bc',
  'ap-chemistry': '/ap-chemistry',
  'ap-computer-science-a': '/ap-computer-science-a',
  // NOTE: DB slug uses "principles" but the route folder is /ap-cs-principles
  'ap-computer-science-principles': '/ap-cs-principles',
  'ap-english-language': '/ap-english-language',
  'ap-english-literature': '/ap-english-literature',
  'ap-environmental-science': '/ap-environmental-science',
  'ap-human-geography': '/ap-human-geography',
  'ap-macroeconomics': '/ap-macroeconomics',
  'ap-microeconomics': '/ap-microeconomics',
  'ap-physics-1': '/ap-physics-1',
  'ap-physics-2': '/ap-physics-2',
  'ap-physics-c-em': '/ap-physics-c-em',
  'ap-physics-c-mechanics': '/ap-physics-c-mechanics',
  'ap-precalculus': '/ap-precalculus',
  'ap-psychology': '/ap-psychology',
  'ap-statistics': '/ap-statistics',
  'ap-us-government': '/ap-us-government',
  'ap-us-history': '/ap-us-history',
  'ap-world-history': '/ap-world-history',
  // Math courses
  'algebra-1': '/algebra-1',
  'algebra-2': '/algebra-2',
  'geometry': '/geometry',
  'pre-algebra': '/pre-algebra',
  'grade-4-math': '/grade-4-math',
  'grade-5-math': '/grade-5-math',
  'grade-6-math': '/grade-6-math',
  'grade-7-math': '/grade-7-math',
  'grade-8-math': '/grade-8-math',
  // Other
  'organic-chemistry-1': '/organic-chemistry-1',
  'organic-chemistry-2': '/organic-chemistry-2',
  'sat-prep': '/sat',
  'act-prep': '/act',
  'mcat-prep': '/mcat',
  asvab: '/asvab',
  // Aliases for the subject-config (SEO) slug namespace, which differs from the
  // DB course slug for these — so getCourseHref() resolves correctly when called
  // with a SubjectSeo.slug (e.g. from ToolBreadcrumb) instead of 404-ing.
  'sat': '/sat',
  'psat': '/psat',
  'act': '/act',
  'mcat': '/mcat',
  'ap-cs-principles': '/ap-cs-principles',
}

/**
 * Returns the best link for a course: hub page if it has one, otherwise /courses/[slug].
 */
export function getCourseHref(slug: string): string {
  return courseHubPaths[slug] ?? `/courses/${slug}`
}

/**
 * Display names for every course in `courseMeta`, keyed by DB slug. This is
 * the ONE course list: the navbar's Courses menu, the mobile menu and the
 * onboarding course picker all read it through `courseList()`, so a new course
 * is added here (and in `courseMeta`) once.
 */
export const courseNames: Record<string, string> = {
  'grade-4-math': 'Grade 4 Math',
  'grade-5-math': 'Grade 5 Math',
  'grade-6-math': 'Grade 6 Math',
  'grade-7-math': 'Grade 7 Math',
  'grade-8-math': 'Grade 8 Math',
  'pre-algebra': 'Pre-Algebra',
  'algebra-1': 'Algebra 1',
  'geometry': 'Geometry',
  'algebra-2': 'Algebra 2',
  'ap-precalculus': 'AP Precalculus',
  'ap-calculus-ab': 'AP Calculus AB',
  'ap-calculus-bc': 'AP Calculus BC',
  'ap-statistics': 'AP Statistics',
  'ap-physics-1': 'AP Physics 1',
  'ap-physics-2': 'AP Physics 2',
  'ap-physics-c-mechanics': 'AP Physics C: Mechanics',
  'ap-physics-c-em': 'AP Physics C: E&M',
  'ap-chemistry': 'AP Chemistry',
  'ap-biology': 'AP Biology',
  'ap-psychology': 'AP Psychology',
  'organic-chemistry-1': 'Organic Chemistry I',
  'organic-chemistry-2': 'Organic Chemistry II',
  'ap-environmental-science': 'AP Environmental Science',
  'ap-human-geography': 'AP Human Geography',
  'ap-us-government': 'AP US Government and Politics',
  'ap-world-history': 'AP World History: Modern',
  'ap-us-history': 'AP US History',
  'ap-macroeconomics': 'AP Macroeconomics',
  'ap-microeconomics': 'AP Microeconomics',
  'ap-african-american-studies': 'AP African American Studies',
  'ap-english-literature': 'AP English Literature',
  'ap-english-language': 'AP English Language',
  'ap-computer-science-a': 'AP Computer Science A',
  'ap-computer-science-principles': 'AP CS Principles',
  'sat-prep': 'SAT Prep',
  'act-prep': 'ACT Prep',
  'mcat-prep': 'MCAT Prep',
  asvab: 'ASVAB',
}

/**
 * Exam tracks that have their own hub but are not separate DB courses (the
 * PSAT shares the SAT course). Listed with the courses in menus and in
 * onboarding, but NOT counted in COURSE_COUNT (which counts `courseMeta`).
 */
const EXAM_TRACKS: CourseListItem[] = [
  { slug: 'psat', name: 'PSAT/NMSQT', icon: '🎯', description: 'Same skills as the Digital SAT', section: 'Test Prep', href: '/psat' },
]

export interface CourseListItem {
  slug: string
  name: string
  icon: string
  description: string
  section: string
  href: string
}

/** Test prep reads in this order everywhere (most-used first). */
const TEST_PREP_ORDER = ['sat-prep', 'psat', 'act-prep', 'mcat-prep', 'asvab']

/**
 * Every course (plus exam tracks), grouped in `sectionOrder` and in a stable
 * order within each section (Test Prep: SAT, PSAT, ACT, MCAT, ASVAB).
 */
export function courseList({ includeTracks = true }: { includeTracks?: boolean } = {}): CourseListItem[] {
  const items: CourseListItem[] = Object.entries(courseMeta).map(([slug, meta]) => ({
    slug,
    name: courseNames[slug] ?? slug,
    icon: meta.icon,
    description: meta.description,
    section: meta.section,
    href: getCourseHref(slug),
  }))
  if (includeTracks) items.push(...EXAM_TRACKS)
  const sectionRank = (s: string) => {
    const i = sectionOrder.indexOf(s)
    return i === -1 ? sectionOrder.length : i
  }
  const metaOrder = Object.keys(courseMeta)
  const withinRank = (c: CourseListItem) => {
    if (c.section === 'Test Prep') {
      const i = TEST_PREP_ORDER.indexOf(c.slug)
      return i === -1 ? 999 : i
    }
    const i = metaOrder.indexOf(c.slug)
    return i === -1 ? 999 : i
  }
  return items.sort((a, b) => sectionRank(a.section) - sectionRank(b.section) || withinRank(a) - withinRank(b))
}

/** `courseList()` grouped by section, in `sectionOrder`. Empty sections are dropped. */
export function courseListBySection(opts?: { includeTracks?: boolean }): { section: string; courses: CourseListItem[] }[] {
  const groups = new Map<string, CourseListItem[]>()
  for (const c of courseList(opts)) {
    const g = groups.get(c.section)
    if (g) g.push(c)
    else groups.set(c.section, [c])
  }
  return [...groups.entries()].map(([section, courses]) => ({ section, courses }))
}
