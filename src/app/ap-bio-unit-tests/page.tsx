import type { Metadata } from 'next'
import UnitTestsClient from '@/components/UnitTestsClient'
import { getUnitTestUnits } from '@/lib/content-store'
import { AP_BIOLOGY_UNIT_TESTS_CONFIG } from '@/data/unit-tests/ap-biology'

export const metadata: Metadata = {
  title: 'AP Biology Unit Tests | Study Mondo',
  description:
    'Take a focused unit test on any AP Biology unit. Each unit has 4 versions with different questions so you can retake until you master it.',
  alternates: { canonical: 'https://www.studymondo.com/ap-bio-unit-tests' },
  openGraph: {
    title: 'AP Biology Unit Tests',
    description: 'Focused unit-by-unit assessments for AP Biology. 4 versions per unit.',
    url: 'https://www.studymondo.com/ap-bio-unit-tests',
  },
}

// ISR: cache the rendered page but pick up content-store edits within a day (admin edits refresh at once) (#10).
export const revalidate = 86400

export default async function APBioUnitTestsPage() {
  const units = await getUnitTestUnits(AP_BIOLOGY_UNIT_TESTS_CONFIG.courseSlug, AP_BIOLOGY_UNIT_TESTS_CONFIG.units)
  return (
    <UnitTestsClient
      config={{ ...AP_BIOLOGY_UNIT_TESTS_CONFIG, units }}
      theme={{
        bgGradient: 'bg-gradient-to-br from-green-50 via-white to-emerald-50 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900',
        badgeClass: 'bg-green-100 px-4 py-1.5 text-sm font-semibold text-green-700 dark:bg-green-900/40 dark:text-green-300',
        accentBlock: 'border-green-200 bg-green-50 text-green-900 dark:border-green-800 dark:bg-green-900/20 dark:text-green-200',
      }}
    />
  )
}
