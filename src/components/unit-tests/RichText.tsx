'use client'

import { memo, useEffect, useMemo, useState } from 'react'
import { preloadKatex } from '@/lib/katex-lazy'
import { renderRichText } from '@/lib/render-rich-text'

/**
 * Question text with math, bold and tables. The strings are authored content
 * from src/data, not user input. Memoized: a fresh { __html } object makes
 * React rewrite the DOM on every render.
 */
export const RichText = memo(function RichText({ text, className }: { text: string; className?: string }) {
  // KaTeX loads on demand: draw again once it is here, or math stays as raw $...$.
  const [ready, setReady] = useState(false)
  useEffect(() => {
    let live = true
    preloadKatex().then(() => live && setReady(true)).catch(() => {})
    return () => { live = false }
  }, [])
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const html = useMemo(() => ({ __html: renderRichText(text || '') }), [text, ready])
  return <span className={className} dangerouslySetInnerHTML={html} />
})
