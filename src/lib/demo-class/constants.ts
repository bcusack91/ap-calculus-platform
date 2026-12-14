/**
 * Demo class (W6, Plan G1): shared constants.
 *
 * A teacher's "Demo class (sample data)" is a real Classroom row (isDemo =
 * true) filled with sample students (User.isDemo = true). Sample students:
 *   - use a reserved address on the `.invalid` TLD (RFC 2606), so no email
 *     can ever be delivered to one;
 *   - have no password and no OAuth Account row, so nobody can sign in as one;
 *   - are excluded from rankings, homepage stats, emails, digests, crons and
 *     admin analytics (filter on User.isDemo / Classroom.isDemo).
 */

export const DEMO_EMAIL_DOMAIN = 'demo.studymondo.invalid'

export const DEMO_CLASS_NAME = 'Demo class (sample data)'
export const DEMO_CLASS_SUBJECT = 'AP Calculus AB'
export const DEMO_COURSE_SLUG = 'ap-calculus-ab'
export const DEMO_CLASS_DESCRIPTION =
  'Sample students with made-up progress, so you can see how Study Mondo works before inviting your class. Delete it any time.'

/** The visible label on every surface that shows demo data. */
export const SAMPLE_DATA_LABEL = 'Sample data'

export function isDemoEmail(email: string | null | undefined): boolean {
  return !!email && email.toLowerCase().endsWith(`@${DEMO_EMAIL_DOMAIN}`)
}

/** A reserved, never-deliverable address for one sample student. */
export function demoStudentEmail(classKey: string, index: number): string {
  const key = classKey.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 24) || 'class'
  return `sample-${key}-${index + 1}@${DEMO_EMAIL_DOMAIN}`
}
