/**
 * W2 scripts' database guard. Import FIRST (before anything that opens
 * Prisma): it loads .env.local (or .env with --prod) with override:true and
 * refuses a mismatched host, so a script can't silently write to the wrong
 * database.
 *   no --prod → .env.local, must be localhost
 *   --prod    → .env, must NOT be localhost
 */
import { config } from 'dotenv'

export const PROD = process.argv.includes('--prod')
export const APPLY = process.argv.includes('--apply')

config({ path: PROD ? '.env' : '.env.local', override: true })

export function guardDatabase(): string {
  let host = ''
  try {
    host = new URL(process.env.DATABASE_URL ?? '').hostname
  } catch {
    host = ''
  }
  const isLocal = host === 'localhost' || host === '127.0.0.1'
  if (!PROD && !isLocal) {
    console.error(`Refusing: DATABASE_URL host is "${host}", not localhost. Pass --prod for production.`)
    process.exit(1)
  }
  if (PROD && isLocal) {
    console.error('Refusing: --prod was passed but DATABASE_URL points at localhost.')
    process.exit(1)
  }
  console.log(`Database host: ${host}  mode: ${APPLY ? 'APPLY' : 'dry run'}${PROD ? '  (PRODUCTION)' : ''}`)
  return host
}

/** CLI args that are not flags. */
export function positionalArgs(): string[] {
  return process.argv.slice(2).filter((a) => !a.startsWith('--'))
}
