import { permanentRedirect } from 'next/navigation'

// The legacy 60-question ACT practice test was retired (owner decision 2026-12-14).
// It never saved attempts, so nothing depends on it; the Enhanced ACT
// full-length forms replace it.
export default function Page() {
  permanentRedirect('/act-practice/full-length')
}
