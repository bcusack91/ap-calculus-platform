/**
 * Class battles between teachers (Plan E11, W12). Shared limits and option
 * lists. Owner decision 8: the directory and cross-school battles are
 * invite-only at first.
 */

export const BATTLE_MIN_QUESTIONS = 10
export const BATTLE_MAX_QUESTIONS = 20
export const BATTLE_DEFAULT_QUESTIONS = 10
export const BATTLE_MIN_DAYS = 1
export const BATTLE_MAX_DAYS = 7
export const BATTLE_DEFAULT_DAYS = 3
export const BATTLE_MIN_LIVE_MINUTES = 10
export const BATTLE_MAX_LIVE_MINUTES = 90
export const BATTLE_DEFAULT_LIVE_MINUTES = 30
/** A LIVE battle or a delayed ASYNC start may be scheduled at most this far ahead. */
export const BATTLE_MAX_LEAD_DAYS = 60
/** Seconds per question in one attempt, plus a small server-side grace. */
export const BATTLE_SECONDS_PER_QUESTION = 60
export const BATTLE_ATTEMPT_GRACE_SECONDS = 30
/**
 * Attempts per student. The best counts. Capped because answers are revealed
 * after each question, so later attempts get easier (judgement call, W12).
 */
export const BATTLE_MAX_ATTEMPTS = 2
export const BATTLE_LABEL_MAX = 40
export const BATTLE_TOPICS_MAX = 8

export const MESSAGE_MAX_CHARS = 2000
/** Messages one teacher may send per hour (all threads). */
export const MESSAGES_PER_HOUR = 30
/** New threads one teacher may open per day. */
export const NEW_THREADS_PER_DAY = 10

export const LISTING_DISPLAY_NAME_MAX = 60
export const LISTING_SCHOOL_MAX = 80
export const LISTING_NOTE_MAX = 300
export const LISTING_COURSES_MAX = 10

export const REPORT_NOTE_MAX = 1000

export const LISTING_LEVELS = [
  { value: 'AP', label: 'AP' },
  { value: 'HONORS', label: 'Honors' },
  { value: 'ON_LEVEL', label: 'On level' },
  { value: 'TEST_PREP', label: 'Test prep (SAT, ACT, MCAT)' },
  { value: 'COLLEGE', label: 'College' },
] as const

export const CLASS_SIZE_BANDS = [
  { value: '1-15', label: '1 to 15 students' },
  { value: '16-25', label: '16 to 25 students' },
  { value: '26-35', label: '26 to 35 students' },
  { value: '36+', label: '36 or more students' },
] as const

export const US_STATES = [
  'AL', 'AK', 'AZ', 'AR', 'CA', 'CO', 'CT', 'DE', 'DC', 'FL', 'GA', 'HI', 'ID', 'IL', 'IN', 'IA', 'KS',
  'KY', 'LA', 'ME', 'MD', 'MA', 'MI', 'MN', 'MS', 'MO', 'MT', 'NE', 'NV', 'NH', 'NJ', 'NM', 'NY', 'NC',
  'ND', 'OH', 'OK', 'OR', 'PA', 'PR', 'RI', 'SC', 'SD', 'TN', 'TX', 'UT', 'VT', 'VA', 'WA', 'WV', 'WI', 'WY',
  'INTL',
] as const

export const TEACHER_REPORT_REASONS = [
  { value: 'HARASSMENT', label: 'Harassment or abuse' },
  { value: 'SPAM', label: 'Spam or advertising' },
  { value: 'INAPPROPRIATE', label: 'Inappropriate content' },
  { value: 'NOT_A_TEACHER', label: 'Not a real teacher' },
  { value: 'STUDENT_DATA', label: 'Asked for or shared student data' },
  { value: 'OTHER', label: 'Something else' },
] as const

export type ListingLevel = (typeof LISTING_LEVELS)[number]['value']
export type ClassSizeBand = (typeof CLASS_SIZE_BANDS)[number]['value']
export type TeacherReportReason = (typeof TEACHER_REPORT_REASONS)[number]['value']
