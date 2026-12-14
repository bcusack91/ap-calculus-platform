'use client'

import { useSession } from 'next-auth/react'
import Link from 'next/link'
import { useCheckoutStatus } from '@/lib/use-checkout-live'

/**
 * UpgradeBanner — Contextual CTA for free users to upgrade to Premium.
 * Shows on content pages, after quiz completions, etc.
 */
export function UpgradeBanner({ feature, className = '' }: { feature?: string; className?: string }) {
  const { data: session } = useSession()
  // Plan A13: no upsell while checkout is off (it would end at an error).
  const checkout = useCheckoutStatus()
  if (checkout !== 'live') return null
  if (!session || session.user?.role === 'PREMIUM' || session.user?.role === 'ADMIN') return null

  return (
    <div className={`bg-gradient-to-r from-accent to-accent-secondary rounded-xl p-5 text-white ${className}`}>
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="flex-1">
          <h3 className="font-bold text-lg">⭐ Upgrade to Premium</h3>
          <p className="text-sm text-accent-light mt-1">
            {feature
              ? `Unlock ${feature} and get access to all premium features.`
              : 'Get unlimited access to all courses, quizzes, and advanced analytics.'}
          </p>
        </div>
        <Link
          href="/pricing"
          className="px-5 py-2.5 bg-white text-accent-hover font-semibold rounded-lg hover:bg-accent-subtle transition-colors flex-shrink-0"
        >
          View Plans
        </Link>
      </div>
    </div>
  )
}

/**
 * PremiumLock — Overlay for premium-only content.
 */
export function PremiumLock({ children, className = '' }: { children?: React.ReactNode; className?: string }) {
  const { data: session } = useSession()
  const checkout = useCheckoutStatus()

  // While checkout is off the lock opens (Plan A13), like the server gates.
  if (checkout === 'off' || session?.user?.role === 'PREMIUM' || session?.user?.role === 'ADMIN') {
    return <>{children}</>
  }
  if (checkout === 'unknown') return null

  return (
    <div className={`relative ${className}`}>
      {children && <div className="blur-sm pointer-events-none select-none">{children}</div>}
      <div className="absolute inset-0 flex items-center justify-center bg-white/80 dark:bg-gray-900/80 rounded-xl">
        <div className="text-center p-6">
          <span className="text-4xl">🔒</span>
          <h3 className="font-bold text-gray-900 dark:text-white mt-2">Premium Content</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 mb-3">Upgrade to access this feature</p>
          <Link
            href="/pricing"
            className="inline-flex px-4 py-2 bg-gradient-to-r from-accent to-accent-secondary text-white font-medium rounded-lg hover:from-accent-hover hover:to-accent-secondary-hover text-sm"
          >
            Upgrade Now
          </Link>
        </div>
      </div>
    </div>
  )
}

/**
 * InlineUpgradePrompt — Small inline CTA for use within content sections.
 */
export function InlineUpgradePrompt({ message }: { message?: string }) {
  const { data: session } = useSession()
  const checkout = useCheckoutStatus()
  if (checkout !== 'live') return null
  if (!session || session.user?.role === 'PREMIUM' || session.user?.role === 'ADMIN') return null

  return (
    <div className="flex items-center gap-3 p-3 bg-accent-subtle dark:bg-accent-light/20 border border-accent-light dark:border-accent-hover rounded-lg">
      <span className="text-xl">⭐</span>
      <p className="text-sm text-accent-dark dark:text-accent-dark flex-1">
        {message || 'Want unlimited access? Upgrade to Premium!'}
      </p>
      <Link
        href="/pricing"
        className="text-sm font-semibold text-accent-hover dark:text-accent-muted hover:underline flex-shrink-0"
      >
        Upgrade →
      </Link>
    </div>
  )
}
