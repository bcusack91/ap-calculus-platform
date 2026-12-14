/**
 * Shared by the two SAT track seeders and the one-off split script: create (or refresh) a track's
 * eight domain categories and file every track topic under its domain. See sat-track-categories.ts.
 */
import type { PrismaClient } from '@prisma/client'
import { SAT_TRACKS, satTrackCategories, satTrackCategoryFor, type SatTrack } from './sat-track-categories'

/** Upserts the track's eight categories (name, description, icon and order kept current). Returns slug → id. */
export async function upsertSatTrackCategories(
  prisma: Pick<PrismaClient, 'category'>,
  courseId: string,
  track: SatTrack,
): Promise<Map<string, string>> {
  const ids = new Map<string, string>()
  for (const c of satTrackCategories(track)) {
    const row = await prisma.category.upsert({
      where: { slug: c.slug },
      update: { name: c.name, description: c.description, icon: c.icon, order: c.order, courseId },
      create: { slug: c.slug, name: c.name, description: c.description, icon: c.icon, order: c.order, courseId },
      select: { id: true },
    })
    ids.set(c.slug, row.id)
  }
  return ids
}

/**
 * For track topics listed in `orderedSlugs` (the track's seed order), the category each belongs in
 * and its order inside that category (1-based, seed order preserved). Throws on an unknown slug,
 * so a new track topic can't be filed nowhere.
 */
export function placeSatTrackTopics(track: SatTrack, orderedSlugs: string[]): Map<string, { categorySlug: string; order: number }> {
  const next = new Map<string, number>()
  const out = new Map<string, { categorySlug: string; order: number }>()
  for (const slug of orderedSlugs) {
    const cat = satTrackCategoryFor(slug)
    if (!cat || cat.track !== track) {
      throw new Error(`${slug}: not a ${SAT_TRACKS[track].label} topic with a known domain (add its base to SAT_TRACK_BASE_DOMAIN)`)
    }
    const order = (next.get(cat.slug) ?? 0) + 1
    next.set(cat.slug, order)
    out.set(slug, { categorySlug: cat.slug, order })
  }
  return out
}
