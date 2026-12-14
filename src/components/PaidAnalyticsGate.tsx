'use client'

import Link from 'next/link'
import { useEffectiveRole } from '@/lib/use-effective-role'
import { useCheckoutStatus } from '@/lib/use-checkout-live'

/**
 * Gates an "advanced analytics" widget behind a paid plan (premium students OR
 * teachers; honors the admin View-as override). Free users see an upgrade
 * prompt in place of the widget. Used on the dashboard to make the deeper
 * analytics a real, populated Premium perk.
 */
export function PaidAnalyticsGate({ children, label = 'Advanced analytics' }: { children: React.ReactNode; label?: string }) {
  const { isPaid } = useEffectiveRole()
  const checkout = useCheckoutStatus()
  // Plan A13: while checkout is off the gate opens for everyone (an upgrade
  // button would only end at an error), matching the server-side gates.
  if (isPaid || checkout === 'off') return <>{children}</>
  if (checkout === 'unknown') return null

  return (
    <div className="rounded-xl border border-accent-light bg-gradient-to-br from-accent-subtle to-blue-50 p-6 text-center dark:border-accent-hover dark:from-accent-light/20 dark:to-blue-900/20">
      <span className="text-3xl">📈</span>
      <h3 className="mt-2 font-bold text-gray-900 dark:text-white">{label} is a Premium feature</h3>
      <p className="mx-auto mt-1 max-w-md text-sm text-gray-600 dark:text-gray-400">
        Upgrade to unlock deeper performance insights: peer comparison, your full study heatmap, and trend analysis.
      </p>
      <Link
        href="/pricing"
        className="mt-4 inline-flex rounded-lg bg-gradient-to-r from-accent to-accent-secondary px-5 py-2 text-sm font-semibold text-white transition hover:from-accent-hover hover:to-accent-secondary-hover"
      >
        Upgrade to Premium
      </Link>
    </div>
  )
}
