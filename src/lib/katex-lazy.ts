/**
 * Lazy-loaded KaTeX utility.
 *
 * Dynamically imports KaTeX only when math rendering is actually needed,
 * saving ~77 kB gzip from the initial client bundle on every route that
 * uses math rendering.
 */

let katexModule: typeof import('katex') | null = null
let loading: Promise<void> | null = null

/** Waits before each further attempt when the KaTeX download fails. */
const RETRY_DELAYS_MS = [1000, 3000, 8000]

/**
 * Run `load`, trying again after each delay if it fails. A dropped connection
 * or a chunk request that fails once used to leave every formula on the page
 * as typed `$...$` code until a full reload. Rejects only when the last
 * attempt fails.
 */
export async function loadWithRetry<T>(
  load: () => Promise<T>,
  delays: readonly number[] = RETRY_DELAYS_MS,
  wait: (ms: number) => Promise<void> = (ms) => new Promise((r) => setTimeout(r, ms)),
): Promise<T> {
  for (let attempt = 0; ; attempt++) {
    try {
      return await load()
    } catch (err) {
      if (attempt >= delays.length) throw err
      await wait(delays[attempt])
    }
  }
}

/** Load the npm KaTeX module once (concurrent callers share one import). */
function ensureKatex(): Promise<void> {
  if (katexModule) return Promise.resolve()
  if (!loading) {
    loading = loadWithRetry(() => import('katex')).then((mod) => {
      katexModule = mod
    }).catch((err) => {
      // Cleared so a later caller (a new question, a new page) starts afresh.
      loading = null
      throw err
    })
  }
  return loading
}

interface KatexOptions {
  displayMode?: boolean
  throwOnError?: boolean
  output?: 'html' | 'mathml' | 'htmlAndMathml'
  [key: string]: unknown
}

/**
 * Render a LaTeX expression to an HTML string.
 * Lazily loads KaTeX on first use.
 */
export async function renderKatex(
  expression: string,
  options?: KatexOptions,
): Promise<string> {
  await ensureKatex()
  return katexModule!.default.renderToString(expression, {
    throwOnError: false,
    ...options,
  })
}

/**
 * Synchronous render — only works AFTER KaTeX has been loaded via renderKatex().
 * Falls back to the raw expression if KaTeX hasn't loaded yet.
 */
export function renderKatexSync(
  expression: string,
  options?: KatexOptions,
): string {
  if (!katexModule) return expression
  return katexModule.default.renderToString(expression, {
    throwOnError: false,
    ...options,
  })
}

/**
 * Pre-load KaTeX module without rendering anything.
 * Useful to eagerly warm the cache in a useEffect.
 */
export async function preloadKatex(): Promise<void> {
  await ensureKatex()
}
