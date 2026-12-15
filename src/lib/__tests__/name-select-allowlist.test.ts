/**
 * Regression guard for the no-last-names rule (owner, 2026-12-14).
 *
 * Any server file that selects a USER's raw `name` (Prisma `name: true` under
 * a user relation or prisma.user.*) can leak a full name. Peer-visible code
 * must select PUBLIC_NAME_SELECT / PUBLIC_USER_SELECT and render
 * studentPublicName() instead, which never matches this scan.
 *
 * So every file that still selects a raw user name must be listed below with
 * the reason it is safe. A new file fails this test: either switch it to
 * studentPublicName, or add it here with a reviewed rationale.
 *
 * The scan walks back from each `name: true` to its enclosing `select: { }`
 * and the key that owns it (`user: { select: … }`, `prisma.user.findMany(…)`),
 * so course / classroom / category names are ignored.
 */
import { describe, it, expect } from 'vitest'
import { readFileSync, readdirSync, statSync } from 'fs'
import { join, relative } from 'path'

type Reason =
  | 'teacher-own-class' // guarded by requireTeacher / requireClassroomAccess / requireClassroomOwner: a student's OWN teacher (allowed exception)
  | 'own-account' // the signed-in user's own record, returned only to them
  | 'admin-only' // ADMIN-guarded routes
  | 'teacher-name-to-own-students' // a TEACHER's (adult's) name shown to their own students, not a student name
  | 'email-to-self' // cron emails addressed to the user or their guardian about themselves

const ALLOWLIST: Record<string, { reason: Reason; why: string }> = {
  // ── admin ──
  'src/app/api/admin/instructors/shared.ts': { reason: 'admin-only', why: 'Instructor applications, admin review screens.' },
  'src/app/api/admin/users/route.ts': { reason: 'admin-only', why: 'Admin user search.' },
  'src/lib/scheduled-sessions/server.ts': {
    reason: 'teacher-own-class',
    why: "Scheduled sessions (requireAdmin): the host sees their own classes' students. Each student's email holds only their own first name; students' session page uses studentPublicName for the teacher.",
  },
  'src/app/api/teacher/sessions/test/route.ts': { reason: 'own-account', why: "The admin's own name, for a test invite sent to themselves." },
  'src/app/squads/reports/page.tsx': { reason: 'admin-only', why: 'Squad abuse reports; 404 unless role ADMIN (W4).' },

  // ── cron emails to the user / guardian ──
  'src/app/api/cron/ap-diagnostic-followup/route.ts': { reason: 'email-to-self', why: 'Greets the student by name in their own follow-up email.' },
  'src/app/api/cron/parent-digest/route.ts': { reason: 'email-to-self', why: "Guardian's weekly digest about their own child." },
  'src/app/api/cron/streak-reminder/route.ts': { reason: 'email-to-self', why: 'Streak reminder to the student themselves.' },
  'src/app/api/cron/weekly-digest/route.ts': { reason: 'email-to-self', why: 'Weekly digest to the student themselves.' },

  // ── own account ──
  'src/app/api/user/profile/route.ts': { reason: 'own-account', why: 'The profile page: the student edits their own first/last name.' },
  'src/app/api/user/alias/route.ts': { reason: 'own-account', why: 'Reads the caller\'s own last name to keep it out of their alias.' },
  'src/app/api/live-sessions/[id]/board/route.ts': {
    reason: 'teacher-own-class',
    why: "Board ownerName is listed only in the teacher's owner=all view; students see their own pad or the class board.",
  },

  // ── teacher's name shown to their own students ──
  'src/app/api/student/assignments/route.ts': { reason: 'teacher-name-to-own-students', why: "The class teacher's name on the student's own assignment list." },
  'src/app/api/teacher/classrooms/join/route.ts': { reason: 'teacher-name-to-own-students', why: 'Join-by-code preview names the class teacher.' },
  'src/app/api/competitive/unlock-check/route.ts': { reason: 'teacher-name-to-own-students', why: 'Who granted the student competitive access: their teacher (or themselves).' },
  'src/lib/student-announcements.ts': { reason: 'teacher-name-to-own-students', why: "Announcement author is the class's teacher or co-teacher." },

  // ── the student's own teacher, private class views (allowed exception) ──
  'src/lib/teacher-auth.ts': { reason: 'teacher-own-class', why: 'requireStudentInClass for teacher routes.' },
  'src/lib/battles/own-class-names.ts': {
    reason: 'teacher-own-class',
    why: "W12 class battles: a side's teacher sees their own students' names; server.ts passes only that side's roster ids (server.test.ts checks).",
  },
  'src/app/api/teacher/classrooms/[id]/activity/route.ts': { reason: 'teacher-own-class', why: 'requireClassroomAccess.' },
  'src/app/api/teacher/classrooms/[id]/analytics/route.ts': { reason: 'teacher-own-class', why: 'requireClassroomAccess.' },
  'src/app/api/teacher/classrooms/[id]/announcements/route.ts': { reason: 'teacher-own-class', why: 'Teacher manages announcements; authors are teachers.' },
  'src/app/api/teacher/classrooms/[id]/assignments/route.ts': { reason: 'teacher-own-class', why: 'Gradebook-style submissions list.' },
  'src/app/api/teacher/classrooms/[id]/class-diagnostics/route.ts': { reason: 'teacher-own-class', why: 'Per-student diagnostic results.' },
  'src/app/api/teacher/classrooms/[id]/class-plan/route.ts': { reason: 'teacher-own-class', why: 'Per-student plan progress.' },
  'src/app/api/teacher/classrooms/[id]/co-teachers/route.ts': { reason: 'teacher-own-class', why: 'Co-teacher (adult) management by the owner.' },
  'src/app/api/teacher/classrooms/[id]/competitions/route.ts': { reason: 'teacher-own-class', why: 'requireClassroomAccess (teacher view of class competitions).' },
  'src/app/api/teacher/classrooms/[id]/competitive-grants/route.ts': { reason: 'teacher-own-class', why: 'Roster of competitive grants.' },
  'src/app/api/teacher/classrooms/[id]/engagement/route.ts': { reason: 'teacher-own-class', why: 'Engagement report.' },
  'src/app/api/teacher/classrooms/[id]/export/route.ts': { reason: 'teacher-own-class', why: 'CSV export of the roster for the teacher.' },
  'src/app/api/teacher/classrooms/[id]/flashcard-limits/route.ts': { reason: 'teacher-own-class', why: 'Per-student flashcard limits.' },
  'src/app/api/teacher/classrooms/[id]/groups/route.ts': { reason: 'teacher-own-class', why: 'Teacher-managed groups.' },
  'src/app/api/teacher/classrooms/[id]/performance/route.ts': { reason: 'teacher-own-class', why: 'Performance report.' },
  'src/app/api/teacher/classrooms/[id]/report/route.ts': { reason: 'teacher-own-class', why: 'Class report.' },
  'src/app/api/teacher/classrooms/[id]/route.ts': { reason: 'teacher-own-class', why: 'Roster (requireClassroomAccess).' },
  'src/app/api/teacher/classrooms/[id]/unit-tests/route.ts': { reason: 'teacher-own-class', why: 'Unit-test results.' },
  'src/app/api/teacher/classrooms/[id]/vocabulary/route.ts': { reason: 'teacher-own-class', why: 'Vocabulary release per student.' },
  'src/app/api/teacher/dashboard/route.ts': { reason: 'teacher-own-class', why: "Teacher dashboard across the teacher's own classes." },
  'src/app/api/teacher/gradebook/route.ts': { reason: 'teacher-own-class', why: 'Gradebook.' },
  'src/app/api/teacher/sat-track/route.ts': { reason: 'teacher-own-class', why: 'SAT track placement per student.' },
  'src/app/api/teacher/student-report/route.ts': { reason: 'teacher-own-class', why: 'Single-student report for their teacher.' },
}

/** Relation keys / models that hold a User. */
const USER_KEYS = new Set([
  'user', 'users', 'author', 'grantedBy', 'student', 'teacher', 'host', 'guest', 'challenger',
  'recipient', 'player1', 'player2', 'creator', 'owner', 'sender', 'from', 'fromUser', 'toUser',
  'members', 'member', 'participant', 'setBy', 'dismissedBy', 'reporter', 'targetUser',
])

const ROOT = join(__dirname, '..', '..', '..')
const SCAN_DIRS = ['src/app', 'src/lib']

function walk(dir: string, out: string[] = []): string[] {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f)
    if (statSync(p).isDirectory()) walk(p, out)
    else if (/\.tsx?$/.test(f) && !/\.test\.tsx?$/.test(f)) out.push(p)
  }
  return out
}

function openBrace(src: string, from: number): number {
  let depth = 0
  for (let i = from; i >= 0; i--) {
    const c = src[i]
    if (c === '}') depth++
    else if (c === '{') {
      if (depth === 0) return i
      depth--
    }
  }
  return -1
}

/** The relation key ("user") or "model:<name>" owning the select that contains index. */
export function selectOwner(src: string, idx: number): string | null {
  const o1 = openBrace(src, idx - 1)
  if (o1 < 0) return null
  const before = src.slice(0, o1).trimEnd()
  if (!/select\s*:$/.test(before)) return null
  const o2 = openBrace(src, before.lastIndexOf('select') - 1)
  if (o2 < 0) return '?'
  const b2 = src.slice(0, o2).trimEnd()
  const key = b2.match(/(\w+)\s*:$/)
  if (key) return key[1]
  const call = b2.match(/\.\s*(\w+)\s*\.\s*(?:findMany|findUnique|findFirst|findUniqueOrThrow|findFirstOrThrow|update|updateMany|create|upsert|delete)\(\s*$/)
  if (call) return `model:${call[1]}`
  return '?'
}

function userNameSelections(): Map<string, string[]> {
  const found = new Map<string, string[]>()
  for (const dir of SCAN_DIRS) {
    for (const file of walk(join(ROOT, dir))) {
      const src = readFileSync(file, 'utf8')
      const re = /\bname\s*:\s*true\b/g
      let m: RegExpExecArray | null
      while ((m = re.exec(src))) {
        const owner = selectOwner(src, m.index)
        if (owner === null) continue
        if (owner === '?' || owner === 'model:user' || USER_KEYS.has(owner)) {
          const rel = relative(ROOT, file).split('\\').join('/')
          found.set(rel, [...(found.get(rel) ?? []), owner])
        }
      }
    }
  }
  return found
}

describe('no-last-names regression guard', () => {
  const found = userNameSelections()

  it('every file selecting a raw user name is on the reviewed allowlist', () => {
    const unlisted = [...found.keys()].filter((f) => !ALLOWLIST[f]).sort()
    expect(
      unlisted,
      `These files select a user's raw name. Use PUBLIC_NAME_SELECT + studentPublicName() ` +
        `(src/lib/display-name.ts) for anything other students, guests or the public can see, ` +
        `or add the file to ALLOWLIST with a reviewed reason:\n${unlisted.join('\n')}`,
    ).toEqual([])
  })

  it('the allowlist has no stale entries', () => {
    const stale = Object.keys(ALLOWLIST).filter((f) => !found.has(f)).sort()
    expect(stale, `Remove these from ALLOWLIST (they no longer select a raw user name):\n${stale.join('\n')}`).toEqual([])
  })

  it('the scanner recognises user relations and ignores course names', () => {
    const src = `prisma.x.findMany({ select: { course: { select: { name: true } }, user: { select: { id: true, name: true } } } })`
    const idxCourse = src.indexOf('name: true')
    const idxUser = src.lastIndexOf('name: true')
    expect(selectOwner(src, idxCourse)).toBe('course')
    expect(selectOwner(src, idxUser)).toBe('user')
    const direct = `await prisma.user\n  .findUnique({ where: { id }, select: { name: true } })`
    expect(selectOwner(direct, direct.indexOf('name: true'))).toBe('model:user')
  })

  it('peer-visible competitive APIs use the public-name helpers', () => {
    const peerFiles = [
      'src/app/api/competitive/open-lobbies/route.ts',
      'src/app/api/competitive/lobby/[code]/route.ts',
      'src/app/api/competitive/match/[id]/route.ts',
      'src/app/api/competitive/match/[id]/powerup/route.ts',
      'src/app/api/competitive/team-match/[id]/route.ts',
      'src/app/api/competitive/async-challenge/route.ts',
      'src/app/api/competitive/async-challenge/[id]/route.ts',
      'src/app/api/notifications/challenges/route.ts',
      'src/lib/rating/leaderboard-server.ts',
      'src/app/api/diagnostic-challenges/[token]/route.ts',
      'src/app/api/teacher/lobby/[id]/route.ts',
      'src/app/api/teacher/lobby/[id]/play/route.ts',
      'src/app/api/teacher/lobby/[id]/powerup/route.ts',
      'src/lib/class-pool-server.ts',
    ]
    for (const f of peerFiles) {
      const src = readFileSync(join(ROOT, f), 'utf8')
      expect(/studentPublicName|toPublicUser/.test(src), f).toBe(true)
    }
  })
})
