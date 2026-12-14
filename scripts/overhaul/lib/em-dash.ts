/**
 * Remove em dashes from student-facing card text (owner style rule), choosing
 * the replacement from context. Math spans and inline code are never touched.
 *
 *  "A — B — C" (one sentence)     → "A (B) C"
 *  "**Term** — definition"        → "**Term**: definition"
 *  "X — but/and/so/unlike/which…" → "X, but/and/so/unlike/which…"
 *  "X — explanation"              → "X: explanation"   ("X; explanation" when the
 *                                                      sentence already has a colon)
 */
import { findMathSpans } from '../../lib/content-style-rules'

const CONTINUE = /^(?:but|and|so|yet|or|nor|not|unlike|which|who|whose|whereas|while|because|since|though|although|even|especially|including|making|meaning|giving|leaving|causing|creating|producing|then|than|as|plus|e\.g\.|i\.e\.|usually|often|typically|only|just|never|always)\b/i

function protectedMask(s: string): boolean[] {
  const mask = new Array<boolean>(s.length).fill(false)
  for (const sp of findMathSpans(s)) for (let k = sp.start; k < sp.end; k++) mask[k] = true
  const code = /`[^`\n]*`/g
  let m: RegExpExecArray | null
  while ((m = code.exec(s))) for (let k = m.index; k < m.index + m[0].length; k++) mask[k] = true
  return mask
}

export function removeEmDashes(s: string): string {
  if (!s.includes('—')) return s
  const mask = protectedMask(s)
  // dash sites with their surrounding whitespace
  const sites: { start: number; end: number }[] = []
  const re = /[ \t]*—[ \t]*/g
  let m: RegExpExecArray | null
  while ((m = re.exec(s))) {
    const dash = m.index + m[0].indexOf('—')
    if (mask[dash]) continue
    sites.push({ start: m.index, end: m.index + m[0].length })
  }
  if (!sites.length) return s
  const rep = new Map<number, string>()
  const sentenceEnd = /[.!?](?:\s|$)|\n/
  for (let k = 0; k < sites.length; k++) {
    if (rep.has(k)) continue
    const site = sites[k]
    const before = s.slice(0, site.start)
    const after = s.slice(site.end)
    // leading dash on a line ("— Source")
    if (/(^|\n)\s*$/.test(before)) { rep.set(k, ''); continue }
    // trailing dash at end of string/line
    if (/^\s*($|\n)/.test(after)) { rep.set(k, ''); continue }
    // paired dashes in one sentence → parentheses
    const next = sites[k + 1]
    if (next) {
      const between = s.slice(site.end, next.start)
      if (between.length <= 90 && !sentenceEnd.test(between) && !between.includes(':')) {
        const tail = s.slice(next.end)
        rep.set(k, ' (')
        rep.set(k + 1, /^[.,;:!?)]/.test(tail) || tail === '' ? ')' : ') ')
        continue
      }
    }
    if (/\*\*$/.test(before)) { rep.set(k, ': '); continue }
    // a question after the dash ("… — which library do you screen?") reads as a colon
    const restOfSentence = after.split(/[.!?](?:\s|$)|\n/)[0] + (after.match(/[.!?](?:\s|$)|\n/)?.[0] ?? '')
    if (CONTINUE.test(after) && !/^\S+[^?]*\?/.test(restOfSentence.trim() + '')) { rep.set(k, ', '); continue }
    const sentenceStart = Math.max(before.lastIndexOf('. '), before.lastIndexOf('\n'), before.lastIndexOf('? '))
    const sameSentence = before.slice(sentenceStart + 1)
    rep.set(k, sameSentence.includes(':') ? '; ' : ': ')
  }
  let out = ''
  let last = 0
  sites.forEach((site, k) => {
    out += s.slice(last, site.start) + (rep.get(k) ?? ': ')
    last = site.end
  })
  out += s.slice(last)
  // ": " directly before lowercase after a closing bold is fine; tidy doubled punctuation
  return out.replace(/([:;,]) ([.,;:])/g, '$2').replace(/ {2,}/g, ' ')
}
