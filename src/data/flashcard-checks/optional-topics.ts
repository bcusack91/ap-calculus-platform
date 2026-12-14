/**
 * Topics whose card checks are OFFERED but never make the daily check
 * required (owner, Dec 2026). A topic is listed here while only a few of its
 * cards have check questions: its checks still ride along in any check the
 * student takes, and a student whose day holds only these topics' cards is
 * offered an optional check, but the "one step left" nudge, the dashboard
 * alert and the teacher's 7-day grid ignore these cards.
 *
 * Remove a topic from this list when its full rollout is registered (every
 * card covered, as validate.ts requires). Never add a topic that already has
 * a full rollout (MCAT, SAT, ACT, the AP Physics video-deck topics):
 * tests/lib/flashcard-checks-json.test.ts guards both.
 */
export const OPTIONAL_CHECK_TOPICS: ReadonlySet<string> = new Set([
  // AP Chemistry (W8b, Dec 2026: cards split or rewritten in the overhaul)
  'acid-base-theories-ph',
  'atomic-spectra',
  'intro-equilibrium',
  'solubility-equilibrium',
  'solubility-ksp',
  'weak-acids-bases-ka-kb',
  // AP Calculus AB / BC
  'ap-exam-review-calcab',
  'limits-continuity-calcab',
  'partial-fractions-calcbc',
  // AP Precalculus
  'sequences-series-precalc',
])
