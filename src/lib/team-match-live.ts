/**
 * Finding the live 2v2 a player is in. player1Id / player2Id on a team match
 * are only the two team leads; their partners are listed in gameData alone, so
 * any "is this student in a match?" check that reads the two columns misses
 * half the players. Queries match the player lists inside Postgres, because
 * gameData carries the whole question set and is too heavy to load per poll.
 */
import type { Prisma } from '@prisma/client'

/** CompetitiveMatch `where`: this user is on either team of a Team Battle (lead or partner). */
export function onTeamWhere(userId: string): Prisma.CompetitiveMatchWhereInput {
  return {
    gameMode: 'TEAM_BATTLE',
    OR: [
      { gameData: { path: ['team1', 'players'], array_contains: [userId] } },
      { gameData: { path: ['team2', 'players'], array_contains: [userId] } },
    ],
  }
}

/** The user's newest 2v2 still in play, as lead or partner. Matches against practice bots are left out on request. */
export async function liveTeamMatchFor(
  db: Pick<Prisma.TransactionClient, 'competitiveMatch'>,
  userId: string,
  opts: { humansOnly?: boolean } = {},
): Promise<{ id: string; poolId: string | null } | null> {
  return db.competitiveMatch.findFirst({
    where: {
      status: 'IN_PROGRESS',
      ...onTeamWhere(userId),
      ...(opts.humansOnly ? { player2: { isBot: false } } : {}),
    },
    orderBy: { startedAt: 'desc' },
    select: { id: true, poolId: true },
  })
}
