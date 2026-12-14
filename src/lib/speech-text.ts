import { latexToPlain } from '@/lib/latex-to-plain'
import { splitInlineMath } from '@/lib/inline-math-parts'

/**
 * Lesson text as something a speech engine can read aloud (TextToSpeech).
 * Each `$math$` span goes through latexToPlain, so `$x^2 + 1$` is read as
 * "x² + 1" instead of the old "math expression"; markdown and HTML markup is
 * dropped from the prose around it, and paragraph breaks become pauses.
 */
export function speechTextFrom(text: string): string {
  if (!text) return ''
  const prose = (t: string) =>
    t
      .replace(/<[^>]+>/g, ' ')
      .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
      .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
      .replace(/^\s*[-*+]\s+/gm, '')
      .replace(/[#*_~`>|]/g, '')
  const spoken = splitInlineMath(text)
    .map((part) => {
      if (part.type === 'text') return prose(part.content)
      // `\$18` inside math is money: read "18 dollars".
      const money = part.content.replace(/\\\$\s*(\d[\d,.]*)/g, '$1 dollars').replace(/\\\$/g, ' dollars ')
      return ` ${latexToPlain(`$${money}$`)} `
    })
    .join('')
  return spoken
    .replace(/[ \t]*\n{2,}[ \t]*/g, '. ')
    .replace(/\s+/g, ' ')
    .replace(/([.!?:])\s*\.\s/g, '$1 ')
    .trim()
}
