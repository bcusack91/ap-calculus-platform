/**
 * Help-center content (/help and /help/<slug>).
 *
 * Plain TypeScript, no MDX: every article is data, rendered by
 * src/app/help/_components/HelpArticleBody.tsx. Inline text supports two marks
 * only — `[label](/path)` links and `**bold**` — so copy stays plain.
 *
 * Writing rules: plain language, short steps, one idea per sentence. Every
 * claim here was checked against the code (2026-09-28). Numbers that live in
 * code are imported, not retyped, so a changed rule changes the help too.
 *
 * Where a teacher feature sits in the classroom UI is kept in TEACHER_UI
 * below. The classroom page is being reorganized; update those strings (not
 * the articles) when a tab moves.
 */
import { TOPIC_CLEAR_PERCENT, EXIT_QUIZ_REDO_FRACTION } from '@/lib/mastery'
import { MCAT_UNIT_TEST_PASS_PERCENT, MCAT_UNIT_TEST_QUESTIONS } from '@/lib/mcat-unit-test'
import {
  DEFAULT_NEW_PER_DAY,
  DEFAULT_MAX_REVIEWS_PER_DAY,
} from '@/lib/flashcard-daily-limits'
import { DEFAULT_DESIRED_RETENTION, DESIRED_RETENTION_MAX, DESIRED_RETENTION_MIN } from '@/lib/fsrs'
import { FSRS_OPTIMIZE_MIN_REVIEWS } from '@/lib/fsrs-optimizer'
import { MAX_ROSTER_ROWS } from '@/lib/roster-parse'
import { FREE_DIAGNOSTIC_PLANS } from '@/lib/premium'
import { AP_CYCLES_REQUIRED, FULL_LENGTH_COURSES, READINESS_LEVELS } from '@/lib/full-length-progress'
import { HELP_ARTICLES, type HelpArticleSlug } from './slugs'

export type HelpAudience = 'student' | 'teacher' | 'everyone'

export type HelpBlock =
  /** A section heading. `id` becomes the anchor (/help/<slug>#<id>). */
  | { type: 'h2'; text: string; id: string }
  | { type: 'p'; text: string }
  /** Numbered steps, in order. */
  | { type: 'steps'; items: string[] }
  /** Bulleted list, order doesn't matter. */
  | { type: 'list'; items: string[] }
  /** A highlighted tip or warning. */
  | { type: 'note'; text: string; tone?: 'tip' | 'warning' }
  /** Question-and-answer pairs. */
  | { type: 'faq'; items: { q: string; a: string }[] }
  /** Defined terms (glossary). Each term gets an anchor id. */
  | { type: 'terms'; items: { id: string; term: string; definition: string }[] }

export interface HelpArticle {
  slug: HelpArticleSlug
  title: string
  /** Meta description and landing-page summary. Keep under ~160 characters. */
  description: string
  audience: HelpAudience
  blocks: HelpBlock[]
  related: HelpArticleSlug[]
  /** Optional owner-recorded walkthrough, embedded above the article body. */
  video?: { youtubeId: string; title: string }
}

/** Where teacher features live in the classroom page today. */
export const TEACHER_UI = {
  classDiagnostic: 'Work › Assignments',
  classPlan: 'Insights › Class plan',
  assignments: 'Work › Assignments',
  gradebookExport: 'Insights › Gradebook',
  classGameInClass: 'Work › Class games',
  classLobby: 'Class games',
  flashcardLimits: 'Settings',
} as const

const PASS = `${TOPIC_CLEAR_PERCENT}%`
const REDO = `${Math.round(EXIT_QUIZ_REDO_FRACTION * 100)}%`
const RETENTION = { min: Math.round(DESIRED_RETENTION_MIN * 100), max: Math.round(DESIRED_RETENTION_MAX * 100), default: Math.round(DEFAULT_DESIRED_RETENTION * 100) }
const A = HELP_ARTICLES

export const HELP_ARTICLE_LIST: HelpArticle[] = [
  // ─────────────────────────────── Students ───────────────────────────────
  {
    slug: A.gettingStartedStudents,
    title: 'Getting started for students',
    description:
      'The StudyMondo study loop in five steps: take a diagnostic, follow your study plan, work each topic, review flashcards, then retake to see your growth.',
    audience: 'student',
    blocks: [
      { type: 'p', text: 'StudyMondo works as a loop. First you find out what you need. Then you study it. Flashcards help you keep it. Then you measure again.' },
      { type: 'h2', id: 'before-you-start', text: 'Before you start' },
      {
        type: 'list',
        items: [
          'Create a free account. Your progress only saves while you are signed in.',
          'In a class? Join it first with your class code. See [Joining a class](/help/joining-a-class).',
        ],
      },
      { type: 'h2', id: 'step-1', text: 'Step 1: Take your course’s diagnostic' },
      {
        type: 'steps',
        items: [
          'Open **Courses › All courses** and pick your course.',
          'Choose **Start with the free diagnostic**.',
          'Answer every question. Guessing is fine. It shows us what to teach you.',
        ],
      },
      { type: 'p', text: 'The diagnostic is free. It needs a free account so we can save your results.' },
      { type: 'h2', id: 'step-2', text: 'Step 2: Open your study plan' },
      { type: 'p', text: 'Your results build a study plan. The plan lists the topics you should work on. High-priority topics are marked. Find your plan on your **Dashboard**.' },
      { type: 'h2', id: 'step-3', text: 'Step 3: Work through one topic at a time' },
      {
        type: 'steps',
        items: [
          'Open a topic from your plan.',
          'Start the interactive lesson.',
          'Optional: take the entrance quiz first. Get every question in a part right, and you can skip that part.',
          'Work through the lesson parts.',
          'Take the exit quiz at the end.',
          `Score ${PASS} or better to clear the topic.`,
        ],
      },
      { type: 'note', tone: 'tip', text: `Scored under ${PASS}? Read the explanations and retake the quiz. Under ${REDO}, review the lesson first. See [What does “cleared” mean?](/help/what-does-cleared-mean).` },
      { type: 'h2', id: 'step-4', text: 'Step 4: Review flashcards every day' },
      { type: 'p', text: 'Finish a topic’s lesson and take its exit quiz. That topic’s flashcards then join your deck. Review the cards that are due once a day. A few minutes is enough. See [Reviewing flashcards](/help/reviewing-flashcards).' },
      { type: 'h2', id: 'step-5', text: 'Step 5: Retake the diagnostic' },
      { type: 'p', text: 'Clear every topic on your plan. Then retake the diagnostic. You will see how much you grew. You also get a new plan, and the loop starts again.' },
      { type: 'h2', id: 'where-things-are', text: 'Where things are' },
      {
        type: 'list',
        items: [
          '**Dashboard**: your next step, your study plan, and the cards due today.',
          '**My Class**: your class assignments. It appears after you join a class.',
          '**Courses**: every course. **All courses** is the first item.',
          '**Flashcards**: your decks and your daily review.',
          '**Competitive**: optional practice games against other students.',
        ],
      },
    ],
    related: [A.diagnosticsAndStudyPlans, A.whatClearedMeans, A.reviewingFlashcards, A.glossary],
  },
  {
    slug: A.diagnosticsAndStudyPlans,
    title: 'Diagnostics and study plans',
    description:
      'What a diagnostic is, how it builds your study plan, where to find the plan, and when to retake the diagnostic to see your growth.',
    audience: 'student',
    blocks: [
      { type: 'h2', id: 'what-is-a-diagnostic', text: 'What is a diagnostic?' },
      { type: 'p', text: 'A diagnostic is a practice test for one course. It checks what you already know. It is not graded by a teacher unless they assigned it.' },
      { type: 'p', text: 'Every course has one. It is free, but you need a free account to take it. That is how we save your results and build your plan.' },
      { type: 'h2', id: 'your-study-plan', text: 'Your study plan' },
      {
        type: 'list',
        items: [
          'Your results turn into a study plan.',
          'The plan lists the topics you should work on.',
          'Topics you most need are marked **High priority**.',
          'Your plan is on your **Dashboard**. Some course pages show it too.',
          'A topic shows **Done** once you clear it.',
        ],
      },
      { type: 'h2', id: 'working-the-plan', text: 'Working the plan' },
      { type: 'p', text: `Open a topic, do its lesson, and take its exit quiz. Score ${PASS} or better to clear it. See [What does “cleared” mean?](/help/what-does-cleared-mean).` },
      { type: 'h2', id: 'retake', text: 'When to retake the diagnostic' },
      { type: 'p', text: 'Retake it after you clear every topic on your plan. The retake shows your growth. It also gives you a fresh plan.' },
      { type: 'note', text: `For the MCAT, the next diagnostic stays locked until every plan topic is cleared AND you pass a ${MCAT_UNIT_TEST_QUESTIONS}-question unit test on those topics (${MCAT_UNIT_TEST_PASS_PERCENT}% or better; retakes use new questions). Your teacher can allow an early retake. For other courses the retake is open anytime, but finishing your plan first gives you a truer picture. The SAT and ACT also end each cycle with the same kind of unit test, as a recommended last step that does not lock the diagnostic.` },
      { type: 'h2', id: 'faq', text: 'Questions' },
      {
        type: 'faq',
        items: [
          { q: 'Why was I sent to a sign-up page?', a: 'Diagnostics need a free account. Sign up, and you go straight back to the diagnostic.' },
          { q: 'Do I have to finish in one sitting?', a: 'Try to. Set aside enough time for the whole test so your plan is accurate.' },
          { q: 'Is the study plan free?', a: `Yes. A free account gets a personalized plan for each of its first ${FREE_DIAGNOSTIC_PLANS} diagnostics.` },
          { q: 'My teacher assigned a diagnostic. Is it different?', a: 'You take it the same way. Your teacher sees your results. A banner on your Dashboard reminds you until you take it.' },
        ],
      },
    ],
    related: [A.gettingStartedStudents, A.whatClearedMeans, A.glossary],
  },
  {
    slug: A.whatClearedMeans,
    title: 'What does “cleared” mean?',
    description: `A topic is cleared when you score ${PASS} or better on its exit quiz, or test out of every part on its entrance quiz. Here is how it works.`,
    audience: 'student',
    blocks: [
      { type: 'p', text: `A topic is **cleared** when you score **${PASS} or better** on its exit quiz. That one number is used everywhere: your quiz result, your study plan, your course page and your teacher’s view.` },
      { type: 'h2', id: 'two-ways', text: 'Two ways to clear a topic' },
      {
        type: 'list',
        items: [
          `Score ${PASS} or better on the topic’s exit quiz.`,
          'Or test out: get every question right in every part of the entrance quiz.',
        ],
      },
      { type: 'h2', id: 'if-you-miss', text: `If you score under ${PASS}` },
      {
        type: 'list',
        items: [
          `From ${REDO} up to ${PASS}: read the explanations, then retake the quiz right away.`,
          `Under ${REDO}: review the lesson parts first, then retake the quiz.`,
          'Your best result counts. A cleared topic never goes back to not cleared.',
        ],
      },
      { type: 'h2', id: 'why-it-matters', text: 'Why it matters' },
      {
        type: 'list',
        items: [
          'Cleared topics show as **Done** on your study plan.',
          'Clear every plan topic, then retake your diagnostic to see your growth.',
          'Your first passed exit quiz also unlocks [Competitive Mode](/help/competitive-mode).',
        ],
      },
      { type: 'note', tone: 'tip', text: 'Flashcards work differently. Taking the exit quiz adds the topic’s cards even if you did not pass. See [Why are my flashcards locked?](/help/why-are-my-flashcards-locked).' },
    ],
    related: [A.diagnosticsAndStudyPlans, A.flashcardsLocked, A.glossary],
  },
  {
    slug: A.flashcardsLocked,
    title: 'Why are my flashcards locked?',
    description:
      'A topic’s flashcards join your deck after you finish its lesson and take its exit quiz. Here is exactly what unlocks them and what to do if they are missing.',
    audience: 'student',
    blocks: [
      { type: 'p', text: 'Flashcards are earned one topic at a time. That way you only review what you have actually studied.' },
      { type: 'h2', id: 'the-rule', text: 'What unlocks a topic’s cards' },
      { type: 'p', text: 'You need both of these:' },
      {
        type: 'steps',
        items: [
          'Finish the topic’s interactive lesson. (Class students: a live lesson where your teacher presented this topic also counts.)',
          'Take the topic’s exit quiz. Any score works. Passing is not required.',
        ],
      },
      { type: 'p', text: 'Aced the entrance quiz in every part? That counts too. You skip the lesson and still get the cards.' },
      { type: 'h2', id: 'not-unlocking', text: 'Things that do not unlock cards' },
      {
        type: 'list',
        items: [
          'Taking a diagnostic.',
          'Doing only part of a lesson.',
          'Finishing the lesson but closing the exit quiz without submitting it.',
        ],
      },
      { type: 'h2', id: 'still-missing', text: 'Cards still missing?' },
      {
        type: 'list',
        items: [
          'Check that you are signed in. Work done while signed out is not saved.',
          'Check your study mode on the Flashcards page. Cards go to your personal deck, your class deck, and that course’s own deck. See [Study modes and decks](/help/study-modes-and-decks).',
          'New cards join a few at a time, up to your “New cards per day” limit. The rest arrive over the next days.',
          'MCAT and AP Chemistry, Biology, Physics 1, Calculus AB and Calculus BC: low-yield cards are hidden unless you turn them on.',
        ],
      },
      { type: 'note', tone: 'tip', text: 'Seeing “All caught up”? You have no cards due right now. Finish a topic’s lesson and exit quiz to earn more.' },
    ],
    related: [A.reviewingFlashcards, A.studyModesAndDecks, A.whatClearedMeans],
  },
  {
    slug: A.reviewingFlashcards,
    title: 'Reviewing flashcards',
    description:
      'How the daily flashcard review works: rate each card Again, Hard, Good or Easy, set your daily limits, and choose exam-yield levels.',
    audience: 'student',
    blocks: [
      { type: 'p', text: 'StudyMondo uses spaced repetition. Cards you know come back less often. Cards you miss come back sooner. A short review every day beats a long one once a week.' },
      { type: 'h2', id: 'how-to-review', text: 'How to review' },
      {
        type: 'steps',
        items: [
          'Open **Flashcards** and start your review.',
          'Read the front. Answer in your head.',
          'Flip the card.',
          'Rate how well you knew it.',
        ],
      },
      { type: 'h2', id: 'ratings', text: 'The four buttons' },
      {
        type: 'list',
        items: [
          '**Again**: you forgot it. It comes back in a few minutes.',
          '**Hard**: you got it, but it was a struggle.',
          '**Good**: you got it with some thought.',
          '**Easy**: you knew it instantly.',
        ],
      },
      { type: 'p', text: 'Each button shows when you will see the card next. To change how those gaps are chosen, see [Flashcard scheduling](/help/flashcard-scheduling).' },
      { type: 'h2', id: 'daily-limits', text: 'Daily limits' },
      { type: 'p', text: `Two limits keep each day manageable. You can change both on the flashcard review page.` },
      {
        type: 'list',
        items: [
          `**New cards per day**: how many never-seen cards you start each day. Default: ${DEFAULT_NEW_PER_DAY}.`,
          `**Max reviews per day**: the most due cards you review in a day. Default: ${DEFAULT_MAX_REVIEWS_PER_DAY}.`,
        ],
      },
      { type: 'note', text: 'Your teacher may set limits for your class deck.' },
      { type: 'h2', id: 'mcat-yield', text: 'Exam-yield levels (MCAT and AP)' },
      { type: 'p', text: 'Every MCAT, AP Chemistry, AP Biology, AP Physics 1, AP Calculus AB and AP Calculus BC card has a yield level. It says how often the idea shows up on the exam. Cards in other courses have no level and are always in your review.' },
      {
        type: 'list',
        items: [
          '**Ultra-high** and **high** yield: always in your review.',
          '**Medium** yield: on by default. You can turn it off.',
          '**Low** yield: off by default. You can turn it on.',
        ],
      },
      { type: 'p', text: 'The switches are on the flashcard review page, under your daily limits. Your review history is kept either way.' },
    ],
    related: [A.flashcardsLocked, A.studyModesAndDecks, A.gettingStartedStudents],
  },
  {
    slug: A.flashcardScheduling,
    title: 'Flashcard scheduling: Standard and FSRS',
    description:
      'The two ways StudyMondo can space your flashcard reviews, how to choose FSRS and a target retention, how to fit it to your own reviews, and what a class setting does.',
    audience: 'everyone',
    blocks: [
      { type: 'p', text: 'Each time you rate a card, StudyMondo decides how long to wait before showing it again. There are two ways it can decide. **Standard** is the default. **FSRS** is an option for students who want more control.' },
      { type: 'note', tone: 'tip', text: 'You do not have to change anything. Standard works well for most students.' },
      { type: 'h2', id: 'standard', text: 'Standard' },
      { type: 'p', text: 'Standard uses a fixed ladder. Rate a card Good each time and the gaps are 1, 2, 3, 5, 8, 13, 21 and 34 days. After that they grow slowly. Hard moves a card forward more slowly than Good. Easy skips ahead. Again sends it back to the start.' },
      { type: 'h2', id: 'fsrs', text: 'FSRS' },
      { type: 'p', text: 'FSRS is the scheduler the Anki flashcard app offers. It keeps an estimate of how well you remember each card. It shows the card again when your chance of recalling it falls to a target you choose.' },
      {
        type: 'list',
        items: [
          'The short steps for new and missed cards are the same as Standard: Again 1 minute, Hard 3 minutes, Good 5 minutes.',
          'Only the day-long gaps change.',
          'No gap is longer than one year.',
          'Your daily limits, the daily card check and offline review all work the same way.',
        ],
      },
      { type: 'h2', id: 'target-retention', text: 'Target retention' },
      { type: 'p', text: `Target retention is the share of cards you want to still remember when they come up. You can set it from ${RETENTION.min}% to ${RETENTION.max}%. The default is ${RETENTION.default}%.` },
      { type: 'p', text: 'A higher target means shorter gaps and more reviews each day. A lower target means longer gaps, fewer reviews and more forgotten cards. Here are the gaps for a card you rate Good every time:' },
      {
        type: 'list',
        items: [
          '**Standard**: 1, 2, 3, 5, 8, 13, 21, 34 days.',
          '**FSRS at 95%**: 1, 3, 8, 19, 43, 89 days.',
          '**FSRS at 90%**: 2, 11, 46, 163 days.',
          '**FSRS at 85%**: 4, 31, 174 days.',
        ],
      },
      { type: 'note', tone: 'warning', text: 'FSRS at 90% spaces cards much further apart than Standard. If your exam is a few months away, choose 95% to stay close to the schedule you have now.' },
      { type: 'h2', id: 'switching', text: 'How to switch' },
      {
        type: 'steps',
        items: [
          'Open **Flashcards**.',
          'Under **Daily limits**, select **Advanced**.',
          'Choose **FSRS**.',
          'Type your target retention.',
        ],
      },
      { type: 'p', text: 'You can switch back at any time. Your cards and your review history are kept both ways. Switching changes how your next ratings are scheduled. It does not move the dates your cards are already due.' },
      { type: 'h2', id: 'fit', text: 'Fit FSRS to my reviews' },
      { type: 'p', text: 'FSRS starts with settings that suit the average learner. A fit reads your own review history and adjusts them to how you remember. Cards you hold on to come back later. Cards you tend to lose come back sooner.' },
      {
        type: 'steps',
        items: [
          'Choose **FSRS** under **Advanced**.',
          'Select **Fit to my reviews**. It takes a few seconds.',
          'Keep reviewing as usual. Your next ratings use the fit.',
        ],
      },
      {
        type: 'list',
        items: [
          `A fit needs ${FSRS_OPTIMIZE_MIN_REVIEWS} reviews that came a day or more after the card’s last review. Reviews a few minutes apart do not count.`,
          'If the default settings already describe you as well as a fit would, you stay on them. That is a normal result.',
          'Run the fit again every month or so as your history grows.',
          '**Use the default parameters** undoes a fit.',
        ],
      },
      { type: 'h2', id: 'class-setting', text: 'If your teacher set it for your class' },
      { type: 'p', text: 'A teacher can set one schedule for a whole class. If yours has, **Advanced** shows the class setting and you cannot change it. Your own choice is saved. It comes back if your teacher turns the class setting off.' },
      { type: 'h2', id: 'for-teachers', text: 'For teachers' },
      { type: 'p', text: `By default each student chooses. To set one schedule for a class, open the class and go to **${TEACHER_UI.flashcardLimits}**. Find **Flashcard schedule**.` },
      {
        type: 'list',
        items: [
          '**Students choose**: each student stays on Standard unless they switch.',
          '**Standard for everyone**: no student in the class can switch to FSRS.',
          '**FSRS for everyone**: every student uses FSRS at the target you set.',
        ],
      },
      { type: 'p', text: 'The class setting applies to all of a student’s flashcards while they are an active member of the class. A student in two classes with a set schedule gets Standard if either class sets it. Otherwise they get the higher FSRS target.' },
      {
        type: 'faq',
        items: [
          { q: 'Will switching erase my progress?', a: 'No. Your cards, due dates and review history are kept. Only future ratings are scheduled differently.' },
          { q: 'Why did my card jump to a gap of several months?', a: 'That is FSRS at a lower target. Raise your target retention to see cards more often.' },
          { q: 'Is this the same FSRS as in Anki?', a: 'Yes. It is the same model (FSRS-6) with the same default settings. StudyMondo keeps its own short learning steps and a one-year cap.' },
          { q: 'Does a fit change my due dates?', a: 'No. It changes how your next ratings are scheduled. Cards keep the dates they already have.' },
        ],
      },
    ],
    related: [A.reviewingFlashcards, A.studyModesAndDecks, A.flashcardsLocked],
  },
  {
    slug: A.studyModesAndDecks,
    title: 'Study modes and decks',
    description:
      'Your flashcards are filed in decks: personal, class and course. Learn what each deck holds, how a review counts in every deck, and how to switch decks.',
    audience: 'student',
    blocks: [
      { type: 'p', text: 'A **study mode** picks which flashcard deck you are reviewing. A deck is a set of cards. A card keeps one schedule across all your decks: when you review it in one deck, that review counts in every deck that holds it, so you are never asked the same card once per deck.' },
      { type: 'h2', id: 'three-decks', text: 'The three kinds of deck' },
      {
        type: 'list',
        items: [
          '**Personal**: your main deck. It keeps every card you have ever earned, from every course.',
          '**Class**: one deck per class you join. It holds the cards for that class’s course and for the topics your teacher has taught.',
          '**Course**: a deck for one course, like MCAT or SAT. It only holds that course’s cards.',
        ],
      },
      { type: 'h2', id: 'joining-a-class', text: 'What happens when you join a class' },
      {
        type: 'list',
        items: [
          'Joining a class starts a class deck. Cards you already earned that belong to the class are added to it, with the progress you already have.',
          'If you were in your personal deck, you switch to the class deck automatically.',
          'Your personal deck is not deleted. It keeps every card and all your progress.',
        ],
      },
      { type: 'h2', id: 'switch', text: 'How to switch decks' },
      {
        type: 'steps',
        items: [
          'Open **Flashcards**.',
          'Find **Study mode** at the top.',
          'Pick a deck, or choose **New course study mode** to make one.',
        ],
      },
      { type: 'h2', id: 'where-cards-go', text: 'Where new cards go' },
      { type: 'p', text: 'When you unlock a topic’s cards, they go into your personal deck, that course’s deck, and the deck of each of your classes that teaches the course or the topic. They never go into a different course’s deck.' },
    ],
    related: [A.reviewingFlashcards, A.joiningAClass, A.flashcardsLocked],
  },
  {
    slug: A.joiningAClass,
    title: 'Joining a class',
    description:
      'Join your teacher’s class with a class code, link or QR code. Then find your assignments under My Class and your class flashcard deck.',
    audience: 'student',
    blocks: [
      { type: 'h2', id: 'how-to-join', text: 'How to join' },
      {
        type: 'steps',
        items: [
          'Get the class code from your teacher. It looks like ABC123.',
          'Sign in, or create a free account.',
          'Go to [/join-class](/join-class).',
          'Type the code and choose **Join Class**.',
        ],
      },
      { type: 'p', text: 'Got a link or a QR code instead? Open it. The code fills in for you. If you are not signed in yet, the code is saved and you join right after you sign in.' },
      { type: 'h2', id: 'after-you-join', text: 'After you join' },
      {
        type: 'list',
        items: [
          '**My Class** appears in the menu. It lists your assignments, assigned diagnostics, due dates and scheduled class games.',
          'Your teacher’s announcements show on your Dashboard.',
          'Assigned diagnostics and live lessons show as banners on your Dashboard.',
          'A class flashcard deck starts. See [Study modes and decks](/help/study-modes-and-decks).',
        ],
      },
      { type: 'h2', id: 'teacher-added-you', text: 'Did your teacher add you by email?' },
      { type: 'p', text: 'Then you are already in the class. Sign in with that same school email, for example with Google. There is no code to type.' },
      { type: 'h2', id: 'problems', text: 'Problems' },
      {
        type: 'faq',
        items: [
          { q: '“Invalid or inactive class code”', a: 'Check the code with your teacher. Letters and numbers only. The class may also have been closed.' },
          { q: '“Already a member of this class”', a: 'You are in. Open My Class to see your work.' },
          { q: 'I don’t see My Class', a: 'Refresh the page. It can take a moment to appear after you join.' },
        ],
      },
    ],
    related: [A.studyModesAndDecks, A.gettingStartedStudents, A.glossary],
  },
  {
    slug: A.competitiveMode,
    title: 'Competitive Mode',
    description:
      'Competitive Mode is optional practice against other students. Here is how to unlock it and how it fits with your study plan.',
    audience: 'student',
    blocks: [
      { type: 'p', text: 'Competitive Mode is optional. It is timed, game-style practice against other students. Your study plan always comes first. Use Competitive for extra practice.' },
      { type: 'h2', id: 'unlock', text: 'How to unlock it' },
      { type: 'p', text: 'Do **any one** of these:' },
      {
        type: 'list',
        items: [
          `Pass any exit quiz (${PASS} or better).`,
          'Reach 60% progress in any interactive lesson.',
          'Score 60% or better on any diagnostic.',
          'Get access from your teacher.',
          'Accept a challenge from a friend.',
        ],
      },
      { type: 'p', text: 'You need to be signed in. The Competitive page shows which steps you have done.' },
      { type: 'h2', id: 'class-games', text: 'Class games are different' },
      { type: 'p', text: 'When your teacher runs a class game, you join with the game code your teacher shows. You do not need Competitive Mode unlocked for that.' },
    ],
    related: [A.whatClearedMeans, A.gettingStartedStudents],
  },

  // ─────────────────────────────── Teachers ───────────────────────────────
  {
    slug: A.gettingStartedTeachers,
    title: 'Getting started for teachers',
    description:
      'Set up StudyMondo for your class in your first week: activate your free teacher account, create a class, add students, assign a diagnostic and read the results.',
    audience: 'teacher',
    blocks: [
      { type: 'p', text: 'Teacher accounts are free. This is the first-week checklist, step by step.' },
      { type: 'h2', id: 'activate', text: '1. Turn on teacher features' },
      {
        type: 'steps',
        items: [
          'Go to [For Teachers](/for-teachers).',
          'No account yet? Choose **Sign up free to get started**. The sign-up form opens as **I’m a teacher**: fill it in, tick **I confirm I’m a teacher or educator**, and you land on your teacher dashboard.',
          'Already have an account? Sign in, tick **I confirm I’m a teacher or educator**, and choose **Activate my free teacher account**.',
          'Teacher features turn on right away.',
        ],
      },
      { type: 'note', text: 'Have a paid Premium student account? One account can’t be both yet. Ask us to add teacher tools to it, or sign up again as a teacher with your school email.' },
      { type: 'p', text: 'Your teacher dashboard shows a **Getting started** checklist. Each step ticks off on its own when it happens.' },
      { type: 'h2', id: 'create-class', text: '2. Create a class' },
      {
        type: 'steps',
        items: [
          'Open **My Classes** in the menu.',
          'Choose **New Classroom**.',
          'Give it a name, like “Period 3 AP Calculus”.',
          'The new class opens with its join code, link and QR code ready to share.',
        ],
      },
      { type: 'h2', id: 'add-students', text: '3. Add your students' },
      {
        type: 'list',
        items: [
          'Share the **join code**. Students enter it at /join-class.',
          'Or copy the **join link**. The code fills in for them.',
          'Or show the **QR code** on your projector.',
          'Or import your roster from a spreadsheet. See [Importing a roster](/help/roster-import).',
        ],
      },
      { type: 'h2', id: 'diagnostic', text: '4. Give a diagnostic' },
      { type: 'p', text: 'A diagnostic shows what each student and the whole class needs. See [Class diagnostics](/help/class-diagnostics).' },
      { type: 'h2', id: 'insights', text: '5. Read the results in Insights' },
      {
        type: 'list',
        items: [
          '**Class plan**: ranks the topics your class most needs.',
          '**Performance**: mastery, averages and exit-quiz results per student.',
          '**Gradebook**: every assignment score in one grid. **Export CSV** is here.',
          '**Standards**: class mastery by standard, such as AP unit or SAT domain.',
          '**Engagement**: who logs in, when, and daily flashcard habits. Class flashcard limits are set in **Settings**.',
        ],
      },
      { type: 'h2', id: 'assign', text: '6. Assign lessons and practice' },
      {
        type: 'steps',
        items: [
          `Open **${TEACHER_UI.assignments}** in your class.`,
          'Pick a type, such as Interactive Lesson, Quiz, Unit Test or Flashcard Review.',
          'Pick the topics and an optional due date.',
          `Keep the target at ${PASS}. That matches the site’s pass mark for clearing a topic.`,
        ],
      },
      { type: 'h2', id: 'live', text: '7. Teach live (optional)' },
      { type: 'p', text: 'Run a review game or a live video lesson. See [Class games and live lessons](/help/class-games-and-live-lessons).' },
      { type: 'h2', id: 'needs-attention', text: '8. Check Needs Attention' },
      {
        type: 'list',
        items: [
          'Your teacher dashboard lists students who need you.',
          'A student appears if they missed a due assignment, scored below target, had no activity for 14 days, or still hasn’t signed in (or started any work) a few days after joining.',
          'The **Roster** shows **Never signed in** for students who haven’t claimed their account yet.',
          'Choose **Mark as seen** once you have handled it. A new problem will still show.',
        ],
      },
    ],
    related: [A.classDiagnostics, A.rosterImport, A.classGamesAndLiveLessons, A.glossary],
  },
  {
    slug: A.classDiagnostics,
    title: 'Class diagnostics',
    description:
      'Give your class a diagnostic, see who has taken it, and use the Class plan to decide what to teach next. Includes the MCAT retake rule.',
    audience: 'teacher',
    blocks: [
      { type: 'p', text: 'A diagnostic is a practice test for one course. Each student gets a personal study plan from it. The Class plan pools everyone’s results.' },
      { type: 'h2', id: 'sat-mcat', text: 'Assign a diagnostic' },
      {
        type: 'steps',
        items: [
          `Open your class, then **${TEACHER_UI.classDiagnostic}**.`,
          'Choose **Assign a diagnostic**.',
          'Pick the course (your class’s course is already picked) and an optional due date.',
          'Choose **Assign to class**.',
        ],
      },
      {
        type: 'list',
        items: [
          'Students see a banner on their Dashboard until they take it.',
          'You see who has taken it, the class average, the weakest areas and each score.',
          'The same list also sits at the top of **Insights › Class plan**.',
        ],
      },
      { type: 'h2', id: 'other-courses', text: 'SAT and MCAT compared with other courses' },
      {
        type: 'list',
        items: [
          'SAT and MCAT: every student gets the same questions, so scores compare directly. Assign a second diagnostic later to see growth.',
          'Every other course: each student takes that course’s standard diagnostic. Any attempt after you assign it counts.',
        ],
      },
      { type: 'h2', id: 'class-plan', text: 'Using the Class plan' },
      {
        type: 'list',
        items: [
          'The Class plan ranks the topics your class most needs.',
          'Teach the top topics in class.',
          'Students work their own plan topics as homework.',
          `A topic counts as done at ${PASS} on its exit quiz.`,
        ],
      },
      { type: 'h2', id: 'mcat-retake', text: 'The MCAT retake rule' },
      { type: 'p', text: `MCAT students cannot retake the diagnostic until they clear every topic on their plan and then pass a ${MCAT_UNIT_TEST_QUESTIONS}-question unit test on those topics (${MCAT_UNIT_TEST_PASS_PERCENT}% or better; they can retake it, with new questions each time). The Class plan shows who still has the unit test to pass. You can choose **Allow retake now** for one student. It opens one early retake.` },
    ],
    related: [A.gettingStartedTeachers, A.diagnosticsAndStudyPlans, A.whatClearedMeans],
  },
  {
    slug: A.classGamesAndLiveLessons,
    title: 'Class games and live lessons',
    description:
      'Run a live review game (Teams or Free-for-all, with optional Chaos Mode) or a live video lesson for your class, and what to set up the day before.',
    audience: 'teacher',
    blocks: [
      { type: 'h2', id: 'class-game', text: 'Run a class game' },
      {
        type: 'steps',
        items: [
          `Open **${TEACHER_UI.classLobby}** under Teacher Tools on your teacher dashboard.`,
          'Choose **New class game** and name it. Optionally pick the class it is for.',
          'Pick **Teams** (balanced teams, highest total wins) or **Free-for-all** (one leaderboard).',
          'Optional: turn on **Chaos Mode**. Power-ups drop as students answer.',
          'Show the game code. Students go to /competitive/join and type it.',
          'Start the game when everyone is in.',
        ],
      },
      { type: 'p', text: `You can also start a game from inside your class, under **${TEACHER_UI.classGameInClass}**: **Start class game** offers the same Teams, Free-for-all and Chaos options, and **Schedule class game** puts one on the calendar.` },
      { type: 'note', tone: 'tip', text: 'Students do not need Competitive Mode unlocked to join a class game.' },
      { type: 'h2', id: 'live-lesson', text: 'Run a live lesson' },
      { type: 'p', text: 'Open your class. Choose **Start a live lesson** at the top. Pick one of two kinds:' },
      {
        type: 'list',
        items: [
          '**Conference**: everyone on camera together. Best for small groups.',
          '**Webcast**: you stream on YouTube and students watch and chat. Best for a whole class.',
        ],
      },
      { type: 'p', text: 'Students see a **Join** banner on their Dashboard while you are live.' },
      { type: 'note', tone: 'warning', text: 'First webcast? YouTube needs about 24 hours to turn on live streaming for a new channel. Enable it the day before class.' },
      { type: 'h2', id: 'webcast-steps', text: 'Webcast steps' },
      {
        type: 'steps',
        items: [
          'On YouTube, choose Create › Go live. Set visibility to Unlisted.',
          'Copy the stream link.',
          'Paste it into the Webcast box and choose **Start webcast**.',
        ],
      },
      { type: 'h2', id: 'slides', text: 'Present slides' },
      { type: 'p', text: 'Every topic has a ready-made slide deck with polls. Preview them in the **Slide Library** on your teacher dashboard. Present one during a live lesson. Students who attend a presented topic also earn its flashcards once they take its exit quiz.' },
    ],
    related: [A.gettingStartedTeachers, A.competitiveMode],
  },
  {
    slug: A.rosterImport,
    title: 'Importing a roster',
    description:
      'Add a whole class at once by pasting emails or uploading a CSV. See the accepted formats, the preview step and how students sign in.',
    audience: 'teacher',
    blocks: [
      { type: 'p', text: 'Importing adds students to your class by email. They do not need a join code.' },
      { type: 'h2', id: 'steps', text: 'How to import' },
      {
        type: 'steps',
        items: [
          'Open your class, then the **Roster** tab.',
          'Choose **Import students**.',
          'Paste your list, or choose **Upload CSV**.',
          'Choose **Preview import** and check the list.',
          'Confirm.',
        ],
      },
      { type: 'h2', id: 'format', text: 'Accepted formats' },
      { type: 'p', text: 'One student per line. Any of these works:' },
      {
        type: 'list',
        items: [
          'Just the email.',
          'Name, email.',
          'Email, name.',
          'First, Last, email.',
        ],
      },
      {
        type: 'list',
        items: [
          'A header row is ignored.',
          'Lines without a valid email are skipped. The preview shows them.',
          `Up to ${MAX_ROSTER_ROWS} students per import.`,
        ],
      },
      { type: 'h2', id: 'signing-in', text: 'How imported students sign in' },
      {
        type: 'list',
        items: [
          'Students sign in with the same school email, for example with Google.',
          'A student who already has an account is simply added to your class.',
          'Importing never changes a student’s existing name, password or account type.',
        ],
      },
    ],
    related: [A.gettingStartedTeachers, A.joiningAClass],
  },

  {
    slug: A.studyCalendar,
    title: 'Your study calendar',
    description:
      'The calendar puts your lessons, unit tests and diagnostics on real days, spaced out to your next due date. Move anything; your choice is kept.',
    audience: 'student',
    blocks: [
      { type: 'p', text: 'Your **study calendar** is at [/calendar](/calendar) (also linked from your Dashboard’s Practice tab). It shows every lesson, unit test and diagnostic from your MCAT, SAT or AP study cycle on a day, plus class diagnostics and assignments your teacher set, and any tasks you add yourself.' },
      { type: 'h2', id: 'how-dates-are-chosen', text: 'How the dates are chosen' },
      { type: 'p', text: 'Your cycle is the lessons your last diagnostic recommended, then its unit test (the **cycle test** in AP courses), then the next diagnostic. Once the next diagnostic has a due date, the calendar spreads the lessons you still have to clear evenly over the days until then — every day, weekends included — so each day stays light.' },
      {
        type: 'list',
        items: [
          'Lessons run up to two days before the due date (MCAT) or the day before (SAT and AP).',
          'The unit test (AP: cycle test) lands the day before the diagnostic.',
          'The diagnostic sits on the due date itself.',
          'Lessons you already cleared are ticked off for you.',
        ],
      },
      { type: 'h2', id: 'where-the-due-date-comes-from', text: 'Where the due date comes from' },
      {
        type: 'list',
        items: [
          '**Your teacher** set a due date on a class diagnostic: your lessons are scheduled to it automatically, and the card at the top of the calendar says so.',
          '**You** set a target: if no teacher date applies, pick the day you want to take your next diagnostic in the card at the top and choose **Schedule my lessons**. Change it or clear it any time.',
          'A teacher’s date always takes precedence over your own target.',
        ],
      },
      { type: 'h2', id: 'moving-things', text: 'Moving things around' },
      { type: 'p', text: 'Click any day or item to open its panel. From there you can open the lesson, mark it done, move it to another date, or move it to today. If a scheduled item was moved, the panel offers **Back to suggested**.' },
      { type: 'note', tone: 'tip', text: 'A date you chose is yours. If the due date changes later, the other lessons re-space themselves, but the one you moved stays where you put it.' },
      { type: 'h2', id: 'your-own-tasks', text: 'Your own tasks' },
      { type: 'p', text: 'Use **Add task** (or **Add a task here** in a day’s panel) for anything else — a chapter to read, a set of flashcards to review. Your own tasks can be renamed, ticked and removed; scheduled cycle items tick themselves when you clear the lesson.' },
      { type: 'h2', id: 'faq', text: 'Questions' },
      {
        type: 'faq',
        items: [
          { q: 'Nothing is scheduled. Why?', a: 'Scheduling needs two things: a diagnostic (so there are lessons to place) and a due date, from your teacher or from your own target in the card at the top.' },
          { q: 'I cleared a lesson but it still shows on a later day.', a: 'It is ticked off on the day it was scheduled; the date is just where it sat. Open the calendar again and it will show as done.' },
          { q: 'Can I see other courses here?', a: 'Scheduled cycles exist for the MCAT, the SAT and every AP course: each course whose diagnostic you have taken gets its own card at the top. Assignments, class diagnostics and your own tasks show for every course.' },
        ],
      },
    ],
    related: [A.fullLengthReadiness, A.diagnosticsAndStudyPlans, A.classDiagnostics],
  },
  {
    slug: A.fullLengthReadiness,
    title: 'Full-length readiness: how the levels work',
    description:
      `The readiness bar climbs from level 1 to ${READINESS_LEVELS} as you finish study cycles: ${FULL_LENGTH_COURSES.mcat.cyclesRequired} for the MCAT, ${FULL_LENGTH_COURSES.sat.cyclesRequired} for the SAT, ${AP_CYCLES_REQUIRED} for an AP course. Level ${READINESS_LEVELS} means it is time for a full-length.`,
    audience: 'student',
    blocks: [
      { type: 'p', text: `The **full-length readiness** bar on your [MCAT](/mcat), [SAT](/sat) or AP course page (and on your Dashboard) shows how close you are to your next full-length exam. For an AP course the full-length is that course’s AP practice exam, any form. It climbs from level 1 to level ${READINESS_LEVELS} as you complete study cycles.` },
      { type: 'h2', id: 'what-counts', text: 'What counts' },
      { type: 'p', text: 'A **cycle** is one diagnostic, the lessons it recommended, and — for the MCAT — the unit test on those lessons. Taking the diagnostic fills the first part of the cycle; each lesson you clear adds more; the unit test finishes it.' },
      {
        type: 'list',
        items: [
          `MCAT: ${FULL_LENGTH_COURSES.mcat.cyclesRequired} complete cycles between full-lengths. A cycle needs every recommended lesson cleared and the unit test passed.`,
          `SAT: ${FULL_LENGTH_COURSES.sat.cyclesRequired} complete cycles. A cycle needs every recommended lesson cleared; the unit test is recommended but not required.`,
          `AP: ${AP_CYCLES_REQUIRED} complete cycles between practice exams. A cycle needs every recommended lesson cleared; the cycle test is recommended but not required.`,
          'Cycles you finished before the bar existed already count.',
        ],
      },
      { type: 'h2', id: 'why-early-levels-go-faster', text: 'Why the early levels go faster' },
      { type: 'p', text: `The levels are not evenly spaced on purpose. The first few come quickly — level 2 arrives after about 5% of the work — and the later ones take longer, so there is always a next level in reach. Under the bar, a plain line says exactly where you are, for example “Cycle 2 of ${FULL_LENGTH_COURSES.mcat.cyclesRequired} · 3 of 5 lessons cleared.”` },
      { type: 'h2', id: 'level-10', text: `At level ${READINESS_LEVELS}` },
      { type: 'p', text: 'Your Dashboard’s next step becomes the full-length. You can take one on Study Mondo, or sit an official practice test outside the site and enter the score. Either way the bar starts counting toward your next full-length. Nothing is locked: your next diagnostic stays open if you would rather keep going.' },
      { type: 'h2', id: 'entering-a-score', text: 'Entering an outside score' },
      {
        type: 'steps',
        items: [
          'Open your MCAT, SAT or AP course page and find the readiness bar.',
          `Choose **I took an AAMC full-length** (MCAT), **I took a College Board / Bluebook practice test** (SAT) or **I took an AP exam or released practice exam** (AP). Below level ${READINESS_LEVELS}, use the **Enter the score** link instead.`,
          `Pick the test, the date, and your total (MCAT ${FULL_LENGTH_COURSES.mcat.total.min}–${FULL_LENGTH_COURSES.mcat.total.max}; SAT ${FULL_LENGTH_COURSES.sat.total.min}–${FULL_LENGTH_COURSES.sat.total.max}; AP 1–5). Section scores are optional (the AP takes just the 1–5 score).`,
          'Save. The score joins your history, and your teacher can see it on your study report.',
        ],
      },
      { type: 'h2', id: 'faq', text: 'Questions' },
      {
        type: 'faq',
        items: [
          { q: 'I took a full-length in the middle of a cycle. Did I lose that progress?', a: 'No. A cycle you were still working on carries over and counts toward the next full-length.' },
          { q: 'Why did my level barely move after a lesson?', a: 'Later levels need more work than early ones. The line under the bar always shows the real count.' },
          { q: 'My AP score came out in July. Where do I put it?', a: 'On your AP course page, open the readiness bar’s score entry and pick **Official AP Exam**. It becomes the current score on your AP score goal.' },
          { q: 'Does the bar change anything my teacher sees?', a: 'Only entered outside scores, which appear on your score trend in their study report. The bar itself is for you.' },
        ],
      },
    ],
    related: [A.studyCalendar, A.diagnosticsAndStudyPlans, A.whatClearedMeans],
  },
  {
    slug: A.reviewAndMistakeLog,
    title: 'Reviewing past tests and your mistake log',
    description:
      'Every quiz and test you take is saved for review. Questions you miss or flag go to your MCAT or SAT mistake log until you answer them correctly twice.',
    audience: 'student',
    blocks: [
      { type: 'p', text: 'Study Mondo saves the answer you picked on every question. That gives you two tools: a **review page** for each attempt, and a **mistake log** for the MCAT and the SAT.' },
      { type: 'h2', id: 'review-pages', text: 'Review any attempt' },
      { type: 'p', text: 'After an exit quiz, unit test, diagnostic, SAT practice test or MCAT full-length, the results screen has a review link. It opens a page you can come back to any time.' },
      {
        type: 'list',
        items: [
          'Each question shows your answer, the correct answer and the explanation.',
          'Tabs show only the questions you **missed**, only the ones you **flagged**, or **all** of them.',
          'Where it was recorded, you also see how long you spent on the question.',
          'A question marked **Revised since you took it** was edited after your attempt. You see the current version.',
          'A question that can no longer be shown says so. Your score is not affected.',
        ],
      },
      { type: 'p', text: 'Past SAT practice tests have a **Review** link in the Recent Results table on [SAT Practice Tests](/sat-practice). Past MCAT full-lengths are listed on the [full-length page](/mcat-full-length).' },
      { type: 'h2', id: 'mistake-log', text: 'Your mistake log' },
      { type: 'p', text: 'Open it from the [MCAT](/mcat) or [SAT](/sat) page, or go straight to the [MCAT mistake log](/mcat/mistakes) or the [SAT mistake log](/sat/mistakes).' },
      {
        type: 'steps',
        items: [
          'A question joins the log when you answer it wrong, skip it, or flag it (flagging means you were not sure, even if you got it right).',
          'Each later correct answer counts, wherever you see the question again: a quiz, a test or a re-quiz.',
          'Two correct answers in a row retire it from the log. Missing it again starts the count over.',
        ],
      },
      { type: 'p', text: 'Filter the log by source, section, topic or date. Each row links to the attempt where you missed the question.' },
      { type: 'h2', id: 're-quiz', text: 'Re-quiz your mistakes' },
      { type: 'p', text: 'Choose **Re-quiz my mistakes** to answer up to 20 of them, one at a time, with no timer. After each answer you see the explanation and how close the question is to retiring.' },
      { type: 'note', tone: 'tip', text: 'The log starts with the tests you take after this feature launched. Older attempts can still be reviewed when their answers were saved.' },
    ],
    related: [A.diagnosticsAndStudyPlans, A.fullLengthReadiness, A.whatClearedMeans],
  },

  // ─────────────────────────────── Everyone ───────────────────────────────
  {
    slug: A.glossary,
    title: 'Glossary',
    description:
      'Plain definitions of the words StudyMondo uses: course, topic, lesson, entrance quiz, exit quiz, cleared, diagnostic, study plan, flashcards, class and more.',
    audience: 'everyone',
    blocks: [
      {
        type: 'terms',
        items: [
          { id: 'course', term: 'Course', definition: 'A whole subject, like AP Biology, Algebra 1 or the MCAT. Find them all under Courses › All courses.' },
          { id: 'topic', term: 'Topic', definition: 'One idea inside a course, like “Limits” or “Enzymes”. You study and clear one topic at a time.' },
          { id: 'lesson', term: 'Lesson (and parts)', definition: 'The interactive lesson for a topic. It is split into parts. Each part teaches one piece and has practice built in.' },
          { id: 'entrance-quiz', term: 'Entrance quiz', definition: 'An optional quiz at the start of a lesson. Get every question in a part right, and you can skip that part.' },
          { id: 'exit-quiz', term: 'Exit quiz', definition: `The quiz at the end of a lesson. Score ${PASS} or better to clear the topic.` },
          { id: 'cleared', term: 'Cleared', definition: `A topic is cleared when you score ${PASS} or better on its exit quiz, or test out of every part on its entrance quiz. Cleared topics show as Done.` },
          { id: 'diagnostic', term: 'Diagnostic', definition: 'A practice test for a whole course. It shows what you already know and builds your study plan.' },
          { id: 'study-plan', term: 'Study plan', definition: 'The list of topics your diagnostic says to work on. It lives on your Dashboard.' },
          { id: 'unit-test', term: 'Unit test (MCAT, SAT, ACT)', definition: `The ${MCAT_UNIT_TEST_QUESTIONS}-question test at the end of a study plan, on the topics you just cleared. On the MCAT you pass it (${MCAT_UNIT_TEST_PASS_PERCENT}% or better) to unlock your next diagnostic.` },
          { id: 'subject-test', term: 'Subject test (MCAT)', definition: 'A stand-alone test on one MCAT subject, such as organic chemistry. It is extra practice and does not change your study plan.' },
          { id: 'study-schedule', term: 'Study schedule', definition: 'A dated 3, 6 or 12-month calendar of tasks you can add to your Dashboard. It is separate from your study plan, which comes from your diagnostic.' },
          { id: 'flashcards', term: 'Flashcards', definition: 'Short question-and-answer cards. A topic’s cards join your deck after you finish its lesson and take its exit quiz.' },
          { id: 'deck', term: 'Deck', definition: 'A set of flashcards with its own review schedule. Your personal deck holds every card you have earned.' },
          { id: 'study-mode', term: 'Study mode', definition: 'Which deck you are reviewing right now: personal, a class deck or a course deck. Switch it on the Flashcards page.' },
          { id: 'class', term: 'Class', definition: 'A group run by a teacher. Students join with a class code, link or QR code, or are added by email.' },
          { id: 'assignment', term: 'Assignment', definition: 'Work a teacher gives a class, such as a lesson, quiz, unit test or flashcard review. Students find it under My Class.' },
          { id: 'competitive-mode', term: 'Competitive Mode', definition: 'Optional timed practice games against other students. It unlocks after some early study.' },
        ],
      },
    ],
    related: [A.gettingStartedStudents, A.gettingStartedTeachers],
  },
]

export const HELP_ARTICLES_BY_SLUG: Record<string, HelpArticle> = Object.fromEntries(
  HELP_ARTICLE_LIST.map((a) => [a.slug, a]),
)

export function getHelpArticle(slug: string): HelpArticle | undefined {
  return HELP_ARTICLES_BY_SLUG[slug]
}

export const HELP_AUDIENCE_LABEL: Record<HelpAudience, string> = {
  student: 'For students',
  teacher: 'For teachers',
  everyone: 'For everyone',
}
