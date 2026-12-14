import { notFound } from 'next/navigation'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { SQUAD_REPORT_REASONS } from '@/lib/squads/constants'

export const dynamic = 'force-dynamic'

const REASON_LABEL = Object.fromEntries(SQUAD_REPORT_REASONS.map((r) => [r.reason, r.label]))

/**
 * /squads/reports : ADMIN only (404 for everyone else). The latest squad
 * reports with full names and emails so the owner can act (remove a member,
 * close a squad, flag a name with scripts/overhaul/flag-bad-names.ts).
 */
export default async function SquadReportsPage() {
  const session = await auth()
  if (!session?.user?.id) notFound()
  const me = await prisma.user.findUnique({ where: { id: session.user.id }, select: { role: true } })
  if (me?.role !== 'ADMIN') notFound()

  const reports = await prisma.squadReport.findMany({
    orderBy: { createdAt: 'desc' },
    take: 100,
    select: {
      id: true,
      reason: true,
      note: true,
      createdAt: true,
      squad: { select: { id: true, name: true, code: true, archived: true } },
      reporter: { select: { name: true, email: true } },
      targetUser: { select: { id: true, name: true, email: true } },
    },
  })

  return (
    <div className="container max-w-5xl py-10">
      <h1 className="mb-1 text-2xl font-bold text-gray-900 dark:text-white">Squad reports</h1>
      <p className="mb-6 text-sm text-gray-600 dark:text-gray-400">Latest 100. Admin only; members never see reports or notes.</p>
      {reports.length === 0 ? (
        <p className="text-gray-600 dark:text-gray-400">No reports.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-gray-200 text-gray-500 dark:border-gray-700">
              <tr>
                <th className="py-2 pr-3">When</th>
                <th className="py-2 pr-3">Squad</th>
                <th className="py-2 pr-3">Reason</th>
                <th className="py-2 pr-3">About</th>
                <th className="py-2 pr-3">From</th>
                <th className="py-2">Note</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {reports.map((r) => (
                <tr key={r.id} className="align-top text-gray-800 dark:text-gray-200">
                  <td className="py-2 pr-3 whitespace-nowrap">{r.createdAt.toISOString().slice(0, 16).replace('T', ' ')}</td>
                  <td className="py-2 pr-3">
                    {r.squad.name} <span className="text-xs text-gray-500">({r.squad.code}{r.squad.archived ? ', closed' : ''})</span>
                  </td>
                  <td className="py-2 pr-3">{REASON_LABEL[r.reason] ?? r.reason}</td>
                  <td className="py-2 pr-3">
                    {r.targetUser ? (
                      <>
                        {r.targetUser.name ?? '(no name)'}
                        <br />
                        <span className="text-xs text-gray-500">{r.targetUser.email}</span>
                      </>
                    ) : (
                      'The squad'
                    )}
                  </td>
                  <td className="py-2 pr-3">
                    {r.reporter.name ?? '(no name)'}
                    <br />
                    <span className="text-xs text-gray-500">{r.reporter.email}</span>
                  </td>
                  <td className="py-2 max-w-xs break-words">{r.note ?? ''}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
