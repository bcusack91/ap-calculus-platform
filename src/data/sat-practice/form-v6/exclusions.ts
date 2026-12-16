/**
 * Items SAT form VERSION 6 leaves out IN ADDITION to the v4 list: the original
 * text of Reading and Writing items corrected on 2026-12-16 that version 4
 * still drew (SAT_FORM_ORIGINALS_STILL_ON_V4 in
 * src/data/exit-quizzes/sat-rw-form-originals.ts). The form builder reads the
 * originals, so versions 1-4 stay byte-identical; version 6 skips them.
 *
 * Once version 6 attempts exist this list is FROZEN: a change needs a new form
 * version, not an edit here.
 */
import { SAT_FORM_V4_EXCLUDED } from '../form-v4-exclusions'

/** The ids v6 adds to the v4 exclusions. */
export const SAT_FORM_V6_ADDED: ReadonlySet<string> = new Set([
  'sat-grammar-conventions#d2vndn',
  'sat-grammar-usage#13doi59',
  'sat-grammar-usage#6v7qa2',
  'sat-grammar-usage#h0iyci',
  'sat-grammar-usage#1ustmng',
  'sat-subject-verb-agreement#15kc88t',
  'sat-effective-language-use#yc89f3',
  'sat-effective-language-use#1t9xegc',
  'sat-punctuation#1ewp73l',
  'sat-punctuation#1nni0d1',
])

/** Everything a v6 form skips. */
export const SAT_FORM_V6_EXCLUDED: ReadonlySet<string> = new Set([...SAT_FORM_V4_EXCLUDED, ...SAT_FORM_V6_ADDED])
