/**
 * Build the production manifest of W8 flashcard text updates, keep the TS seed
 * copies in step with the exports, and rekey card checks to the new fronts.
 *
 * Run AFTER the in-place edits (run-sweep.ts, card-edits.ts) and BEFORE
 * card-structure.ts (which appends deletes/inserts and changes card order).
 *
 *   npx tsx scripts/overhaul/build-card-manifest.ts --head-ts <dir with HEAD copies of src/data/flashcards/*.ts> [--apply]
 *
 * 1. JSON (exports + seeds): pair each card with its HEAD version by index
 *    (card order is unchanged by the in-place edits) → update ops.
 * 2. TS seed cards (src/data/flashcards): a TS card whose HEAD text equals an
 *    export card's HEAD text gets the export's new text, so the two copies of
 *    one production row never diverge. Then pair HEAD/current TS by topic +
 *    index → update ops (deduped against the JSON ops: same production row).
 * 3. Card checks are keyed by the exact front: every changed front is rekeyed
 *    in src/data/flashcard-checks/{topics,variants} (then run
 *    scripts/flashcard-checks/build-json.ts).
 *
 * Output: scripts/overhaul/card-fixes-manifest.json { updates: [...] }
 */
import fs from 'fs'
import path from 'path'
import { execSync } from 'child_process'
import ts from 'typescript'
import { loadCardFiles, type Card } from './lib/cards'
import { transformTsSource } from './lib/literal-edit'

export const MANIFEST = 'scripts/overhaul/card-fixes-manifest.json'

export interface CardText { front: string; back: string; hint: string | null }
export interface UpdateOp { op: 'update'; source: string; topicSlug: string; old: CardText; new: CardText }

const text = (c: Partial<Card>): CardText => ({ front: c.front ?? '', back: c.back ?? '', hint: (c.hint as string | undefined) ?? null })
const same = (a: CardText, b: CardText) => a.front === b.front && a.back === b.back && a.hint === b.hint
const rowKey = (slug: string, t: CardText) => `${slug}\u0000${t.front}\u0000${t.back}`

async function loadTsCards(dir: string): Promise<Record<string, Card[]>> {
  const out: Record<string, Card[]> = {}
  for (const f of fs.readdirSync(dir)) {
    if (!f.endsWith('.ts') || f === 'index.ts' || f === 'types.ts') continue
    const mod = (await import(path.resolve(dir, f))) as Record<string, unknown>
    for (const v of Object.values(mod)) {
      if (!v || typeof v !== 'object') continue
      for (const [slug, cards] of Object.entries(v as Record<string, unknown>)) {
        if (!Array.isArray(cards)) continue
        out[`${f}\u0000${slug}`] = cards as Card[]
      }
    }
  }
  return out
}

async function main() {
  const args = process.argv.slice(2)
  const apply = args.includes('--apply')
  const headTs = args[args.indexOf('--head-ts') + 1]
  if (!headTs || !fs.existsSync(headTs)) throw new Error('--head-ts <dir> required')
  const updates: UpdateOp[] = []
  const exportChange = new Map<string, CardText>() // rowKey(old) -> new
  const conflicts: string[] = []

  // 1. JSON
  for (const cf of loadCardFiles()) {
    let headSrc: string
    try { headSrc = execSync(`git show HEAD:"${cf.file}"`, { encoding: 'utf8', maxBuffer: 1e9 }) } catch { continue }
    const hd = JSON.parse(headSrc)
    const head = (Array.isArray(hd) ? hd : hd.cards) as Card[]
    if (head.length !== cf.cards.length) throw new Error(`${cf.file}: card count changed (${head.length} → ${cf.cards.length}); run this before card-structure.ts`)
    head.forEach((h, i) => {
      const o = text(h)
      const n = text(cf.cards[i])
      if (h.topicSlug !== cf.cards[i].topicSlug) throw new Error(`${cf.file}#${i}: topicSlug changed`)
      if (same(o, n)) return
      const k = rowKey(h.topicSlug, o)
      const prev = exportChange.get(k)
      if (prev) {
        // the same production row appears in more than one file (seed + export)
        if (!same(prev, n)) conflicts.push(`${cf.file}#${i} (${h.topicSlug}): two files give different new text for one row`)
        return
      }
      updates.push({ op: 'update', source: `${cf.file}#${i}`, topicSlug: h.topicSlug, old: o, new: n })
      exportChange.set(k, n)
    })
  }

  // 2. TS seed cards: propagate export edits, then diff
  const headCards = await loadTsCards(headTs)
  const curDir = 'src/data/flashcards'
  let propagated = 0
  for (const f of fs.readdirSync(curDir)) {
    if (!f.endsWith('.ts') || f === 'index.ts' || f === 'types.ts') continue
    // old cooked string → new cooked string, per prop
    const map = { front: new Map<string, string>(), back: new Map<string, string>(), hint: new Map<string, string>() }
    const cur = await loadTsCards(curDir)
    for (const [key, cards] of Object.entries(headCards)) {
      if (!key.startsWith(f + '\u0000')) continue
      const slug = key.split('\u0000')[1]
      const now = cur[key] ?? []
      cards.forEach((hc, i) => {
        const target = exportChange.get(rowKey(slug, text(hc)))
        const nc = now[i]
        if (!target || !nc) return
        if (nc.front !== target.front) map.front.set(nc.front, target.front)
        if (nc.back !== target.back) map.back.set(nc.back, target.back)
        if ((nc.hint ?? null) !== target.hint && nc.hint && target.hint) map.hint.set(nc.hint, target.hint)
      })
    }
    if (!map.front.size && !map.back.size && !map.hint.size) continue
    const file = path.join(curDir, f)
    const res = transformTsSource(fs.readFileSync(file, 'utf8'), file, (cooked, ctx) => {
      const m = ctx.prop && (map as Record<string, Map<string, string>>)[ctx.prop]
      const to = m ? m.get(cooked) : undefined
      if (to === undefined) return []
      propagated++
      return [{ start: 0, end: cooked.length, text: to }]
    })
    if (apply && res.changed) fs.writeFileSync(file, res.after)
  }
  // TS diff (reload after propagation)
  const curCards = apply ? await loadTsCardsFresh(curDir) : await loadTsCards(curDir)
  const seen = new Set(updates.map((u) => rowKey(u.topicSlug, u.old)))
  let tsUpdates = 0
  for (const [key, cards] of Object.entries(headCards)) {
    const [f, slug] = key.split('\u0000')
    const now = curCards[key]
    if (!now || now.length !== cards.length) throw new Error(`${f} ${slug}: TS card count changed`)
    cards.forEach((hc, i) => {
      const o = text(hc)
      const n = text(now[i])
      if (same(o, n) || seen.has(rowKey(slug, o))) return
      updates.push({ op: 'update', source: `src/data/flashcards/${f}:${slug}#${i}`, topicSlug: slug, old: o, new: n })
      seen.add(rowKey(slug, o))
      tsUpdates++
    })
  }

  // 3. rekey card checks
  const frontChanges = updates.filter((u) => u.old.front !== u.new.front)
  const rekeyed = rekeyChecks(frontChanges, apply)

  for (const c of conflicts) console.log('CONFLICT ' + c)
  if (conflicts.length) throw new Error(`${conflicts.length} conflicts; fix before writing the manifest`)
  if (apply) fs.writeFileSync(MANIFEST, JSON.stringify({ generated: 'build-card-manifest.ts', updates }, null, 1) + '\n')
  console.log(`manifest: ${updates.length} updates (${updates.length - tsUpdates} from JSON, ${tsUpdates} TS-only), ${frontChanges.length} front changes; TS literals propagated ${propagated}; check keys rekeyed ${rekeyed.done}, not found ${rekeyed.missing}`)
}

/** tsx caches modules by path; copy to a temp dir to re-import after writing. */
async function loadTsCardsFresh(dir: string): Promise<Record<string, Card[]>> {
  const tmp = fs.mkdtempSync(path.join(process.env.TMPDIR ?? '/tmp', 'w8-ts-'))
  for (const f of fs.readdirSync(dir)) if (f.endsWith('.ts')) fs.copyFileSync(path.join(dir, f), path.join(tmp, f))
  return loadTsCards(tmp)
}

export function rekeyChecks(changes: UpdateOp[], apply: boolean): { done: number; missing: number } {
  const norm = (s: string) => s.replace(/\s+/g, ' ').trim()
  const bySlug = new Map<string, Map<string, string>>()
  for (const u of changes) {
    const m = bySlug.get(u.topicSlug) ?? new Map<string, string>()
    m.set(norm(u.old.front), u.new.front)
    bySlug.set(u.topicSlug, m)
  }
  // topics/<slug>.ts, variants/<slug>.pN.ts, and the video-deck files (<slug>.ts) at the root
  const dirs = ['src/data/flashcard-checks/topics', 'src/data/flashcard-checks/variants', 'src/data/flashcard-checks']
  let done = 0
  const found = new Set<string>()
  let hadCheck = 0
  for (const dir of dirs) {
    for (const f of fs.readdirSync(dir)) {
      if (!f.endsWith('.ts') || f === 'compose.ts' || f === 'index.ts') continue
      const slug = f.replace(/\.ts$/, '').replace(/\.p\d+$/, '')
      const m = bySlug.get(slug)
      if (!m) continue
      const file = path.join(dir, f)
      const src = fs.readFileSync(file, 'utf8')
      const sf = ts.createSourceFile(file, src, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS)
      const edits: { start: number; end: number; text: string }[] = []
      const visit = (n: ts.Node) => {
        if (ts.isPropertyAssignment(n) && ts.isComputedPropertyName(n.name) || ts.isPropertyAssignment(n) && ts.isStringLiteral(n.name)) {
          let value: string | null = null
          const nameNode: ts.Node = ts.isComputedPropertyName(n.name) ? n.name.expression : n.name
          if (ts.isTaggedTemplateExpression(nameNode) && ts.isNoSubstitutionTemplateLiteral(nameNode.template)) value = nameNode.template.rawText ?? null
          else if (ts.isStringLiteral(nameNode) || ts.isNoSubstitutionTemplateLiteral(nameNode)) value = nameNode.text
          if (value !== null) {
            const to = m.get(norm(value))
            if (to !== undefined) {
              found.add(`${slug}\u0000${norm(value)}`)
              const canRaw = !to.includes('`') && !to.includes('${') && !/\\$/.test(to)
              const lit = ts.isComputedPropertyName(n.name) && ts.isTaggedTemplateExpression(nameNode) && canRaw ? `r\`${to}\`` : JSON.stringify(to)
              const start = nameNode.getStart(sf)
              const end = nameNode.getEnd()
              edits.push({ start, end, text: ts.isComputedPropertyName(n.name) || !ts.isStringLiteral(nameNode) ? lit : JSON.stringify(to) })
            }
          }
        }
        ts.forEachChild(n, visit)
      }
      visit(sf)
      if (!edits.length) continue
      edits.sort((a, b) => b.start - a.start)
      let out = src
      for (const e of edits) out = out.slice(0, e.start) + e.text + out.slice(e.end)
      done += edits.length
      if (apply) fs.writeFileSync(file, out)
    }
  }
  for (const [slug, m] of bySlug) for (const k of m.keys()) {
    if (found.has(`${slug}\u0000${k}`)) hadCheck++
    else if (process.env.SHOW_MISSING) console.log(`no check: ${slug} | ${k.slice(0, 90)}`)
  }
  let total = 0
  for (const m of bySlug.values()) total += m.size
  return { done, missing: total - hadCheck }
}

if (require.main === module) main().catch((e) => { console.error(e); process.exit(1) })
