import { NextResponse } from 'next/server'
import { passageSectionInfo } from '@/lib/mcat-passage-match'

/** GET /api/competitive/passage: the passage-mode sections for the MCAT picker. */
export async function GET() {
  return NextResponse.json({ sections: passageSectionInfo() }, { headers: { 'Cache-Control': 'public, max-age=300' } })
}
