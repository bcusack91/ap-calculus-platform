/**
 * remark plugin: a single newline inside a paragraph becomes a line break.
 *
 * Markdown joins the lines of a paragraph into one run of text. The notes,
 * worked solutions and flashcards stored in the database are written one
 * statement per line ("Step 1: …" / "4 × 3 = 12" / "Total: 1 decimal place"),
 * so without this they printed as a single run-on sentence. The study-session
 * renderer (renderRichText) already keeps those line breaks; this makes the
 * ReactMarkdown surfaces agree with it.
 *
 * Only plain `text` nodes are split. Math, code and raw HTML nodes keep their
 * newlines untouched.
 */
interface MdNode {
  type: string
  value?: string
  children?: MdNode[]
}

function splitText(node: MdNode): MdNode[] {
  const parts = (node.value ?? '').split(/\r?\n/)
  if (parts.length === 1) return [node]
  const out: MdNode[] = []
  parts.forEach((part, i) => {
    if (i > 0) out.push({ type: 'break' })
    if (part) out.push({ type: 'text', value: part })
  })
  return out
}

function walk(node: MdNode): void {
  if (!node.children) return
  const next: MdNode[] = []
  for (const child of node.children) {
    if (child.type === 'text') next.push(...splitText(child))
    else {
      walk(child)
      next.push(child)
    }
  }
  node.children = next
}

export function remarkSoftBreaks() {
  return (tree: unknown) => walk(tree as MdNode)
}
