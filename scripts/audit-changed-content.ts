/**
 * CI / pre-merge gate: run the rendering audit on CHANGED content files only.
 *
 * The full audit (scripts/audit-rendering.ts) covers 5,600+ modules and takes
 * minutes; this wrapper diffs against a base ref and audits just the touched
 * files under src/data, so the gate stays fast while guaranteeing that new or
 * edited content can never reintroduce the error classes the 2026-08 site-wide
 * audit cleaned out (620+ garbled/broken math sites).
 *
 * Fails on the REAL error classes: GARBLE, CURPAIR, RAWTEX, CTRL, KATEX,
 * IMPORT, GENFAIL. DANGLE (a lone bare `$`, renders fine) is reported but
 * does not fail the build. The style rules (UNIT, CARET, UNICODE-OP,
 * MIXED-OPTION, LONGTEXT) are warn-only until the backlog reaches zero; move a
 * kind into FAIL_KINDS once `npm run content:audit:check` shows none left.
 *
 * Changed flashcard JSON under prisma/card-seeds and prisma/flashcard-exports
 * is audited too.
 *
 *   npx tsx scripts/audit-changed-content.ts [--base <ref>] [--stdout]
 *
 * --stdout keeps the findings in memory (no temp file): the audit runner
 * prints them to stdout and this wrapper parses them.
 *
 * Base resolution: --base wins; otherwise origin/main's merge-base when it
 * exists; otherwise HEAD~1 (first commit on a fresh clone: audits nothing).
 */
import { execSync, spawnSync } from 'child_process'
import fs from 'fs'
import path from 'path'

const FAIL_KINDS = new Set(['GARBLE', 'CURPAIR', 'RAWTEX', 'CTRL', 'KATEX', 'IMPORT', 'GENFAIL'])
const STYLE_KINDS = new Set(['UNIT', 'CARET', 'UNICODE-OP', 'MIXED-OPTION', 'LONGTEXT'])
const STDOUT = process.argv.includes('--stdout')

function sh(cmd: string): string {
  return execSync(cmd, { encoding: 'utf8' }).trim()
}

function resolveBase(): string | null {
  const argIdx = process.argv.indexOf('--base')
  if (argIdx !== -1 && process.argv[argIdx + 1]) return process.argv[argIdx + 1]
  try {
    return sh('git merge-base HEAD origin/main')
  } catch {
    /* no origin/main (shallow clone) — fall through */
  }
  try {
    return sh('git rev-parse HEAD~1')
  } catch {
    return null
  }
}

function main() {
  // --files <paths...>: audit exactly these files, no git involved. Lets the
  // vitest guard prove the gate actually FAILS on planted bugs — a gate that
  // has never been seen failing is not a gate.
  const filesIdx = process.argv.indexOf('--files')
  if (filesIdx !== -1) {
    const files = process.argv.slice(filesIdx + 1).filter((f) => fs.existsSync(f))
    if (files.length === 0) { console.error('--files given but none exist'); process.exit(1) }
    auditFiles(files, '(explicit file list)')
    return
  }
  const base = resolveBase()
  if (!base) {
    console.log('no base ref resolvable (single-commit history) — nothing to audit')
    return
  }

  const changed = sh(`git diff --name-only --diff-filter=ACMR ${base} -- 'src/data/**/*.ts' 'prisma/card-seeds/*.json' 'prisma/flashcard-exports/**/*.json'`)
    .split('\n')
    .filter((f) => f && fs.existsSync(f) && !f.endsWith('.d.ts'))

  if (changed.length === 0) {
    console.log(`no content files changed vs ${base.slice(0, 10)} — clean`)
    return
  }
  auditFiles(changed, `vs ${base.slice(0, 10)}`)
}

function auditFiles(changed: string[], label: string) {
  console.log(`auditing ${changed.length} content file(s) ${label}`)

  type F = { kind: string; file: string; path: string; detail: string; excerpt: string }
  const out = STDOUT ? '' : path.join(process.env.TMPDIR ?? '/tmp', `audit-changed-${Date.now()}.ndjson`)
  const run = spawnSync(
    'npx',
    ['tsx', 'scripts/audit-rendering.ts', ...(STDOUT ? ['--stdout'] : [out]), ...changed],
    { encoding: 'utf8', stdio: 'pipe', maxBuffer: 256 * 1024 * 1024, env: { ...process.env, NODE_OPTIONS: '--max-old-space-size=6144' } },
  )
  const stdoutLines = (run.stdout ?? '').split('\n')
  // In --stdout mode findings arrive as JSON lines; everything else is the summary.
  process.stdout.write(stdoutLines.filter((l) => l && !l.startsWith('{')).join('\n') + '\n')
  if (run.status !== 0) {
    process.stderr.write(run.stderr ?? '')
    console.error('audit runner itself failed')
    process.exit(1)
  }

  const findings: F[] = STDOUT
    ? stdoutLines.filter((l) => l.startsWith('{')).map((l) => JSON.parse(l) as F)
    : fs.existsSync(out)
      ? fs.readFileSync(out, 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l) as F)
      : []
  if (out && fs.existsSync(out)) fs.unlinkSync(out)
  const failures = findings.filter((f) => FAIL_KINDS.has(f.kind))
  const style = findings.filter((f) => STYLE_KINDS.has(f.kind))
  const benign = findings.length - failures.length - style.length

  if (benign > 0) console.log(`${benign} benign DANGLE finding(s) (lone bare $, renders fine, not failing)`)
  if (style.length > 0) {
    const byKind: Record<string, number> = {}
    style.forEach((f) => { byKind[f.kind] = (byKind[f.kind] ?? 0) + 1 })
    console.log(`${style.length} style warning(s), not failing: ${JSON.stringify(byKind)}`)
    for (const f of style.slice(0, 20)) console.log(`  ${f.kind}  ${f.file} :: ${f.path}  ${f.detail}`)
    if (style.length > 20) console.log(`  … ${style.length - 20} more`)
  }
  if (failures.length === 0) {
    console.log('✓ changed content is rendering-clean')
    return
  }

  console.error(`\n✗ ${failures.length} rendering error(s) in changed content:\n`)
  for (const f of failures) {
    console.error(`  ${f.kind}  ${f.file} :: ${f.path}`)
    console.error(`        ${f.detail}`)
    console.error(`        "${f.excerpt.slice(0, 100)}"`)
  }
  console.error(
    '\nFix guidance: currency dollars must be escaped (\\$5 in evaluated text, so' +
      " \\\\$5 in a template literal); math uses $...$ delimiters, never \\(...\\);" +
      ' LaTeX commands need double backslashes in source. See scripts/audit-rendering.ts.',
  )
  process.exit(1)
}

main()
