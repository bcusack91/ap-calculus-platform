-- W2: bot / hidden accounts, course-ladder ratings, the rating ledger and
-- weekly leagues. Idempotent: safe to run more than once. Additive only.
-- Apply to prod BEFORE the deploy that ships the W2 code.

-- ── Users: bots and hidden accounts ──
ALTER TABLE "User" ADD COLUMN IF NOT EXISTS "isBot" BOOLEAN NOT NULL DEFAULT false;
-- Also added by W3 (20261214200000_w3_name_privacy); IF NOT EXISTS makes order irrelevant.
ALTER TABLE "User" ADD COLUMN IF NOT EXISTS "hideFromRankings" BOOLEAN NOT NULL DEFAULT false;
CREATE INDEX IF NOT EXISTS "User_hideFromRankings_isBot_idx" ON "User"("hideFromRankings", "isBot");

-- The practice bots: every @studyai.com account plus the legacy 'ai-bot' id.
UPDATE "User"
SET "isBot" = true, "hideFromRankings" = true
WHERE ("email" ILIKE '%@studyai.com' OR "id" = 'ai-bot')
  AND ("isBot" = false OR "hideFromRankings" = false);

-- ── Accuracy running mean ──
ALTER TABLE "CompetitiveProfile" ADD COLUMN IF NOT EXISTS "accuracyMatches" INTEGER NOT NULL DEFAULT 0;

-- ── Ladder ratings ──
CREATE TABLE IF NOT EXISTS "LadderRating" (
  "id" TEXT NOT NULL,
  "userId" TEXT NOT NULL,
  "ladder" TEXT NOT NULL,
  "rating" INTEGER NOT NULL DEFAULT 1000,
  "matches" INTEGER NOT NULL DEFAULT 0,
  "wins" INTEGER NOT NULL DEFAULT 0,
  "losses" INTEGER NOT NULL DEFAULT 0,
  "lastPlayedAt" TIMESTAMP(3),
  "ratedToday" INTEGER NOT NULL DEFAULT 0,
  "ratedDay" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "LadderRating_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX IF NOT EXISTS "LadderRating_userId_ladder_key" ON "LadderRating"("userId", "ladder");
CREATE INDEX IF NOT EXISTS "LadderRating_ladder_rating_idx" ON "LadderRating"("ladder", "rating");
DO $$ BEGIN
  ALTER TABLE "LadderRating" ADD CONSTRAINT "LadderRating_userId_fkey"
    FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

-- ── Rating ledger ──
CREATE TABLE IF NOT EXISTS "LadderResult" (
  "id" TEXT NOT NULL,
  "userId" TEXT NOT NULL,
  "opponentId" TEXT NOT NULL,
  "ladder" TEXT NOT NULL,
  "source" TEXT NOT NULL,
  "matchId" TEXT,
  "asyncChallengeId" TEXT,
  "won" BOOLEAN,
  "rated" BOOLEAN NOT NULL,
  "weight" DOUBLE PRECISION NOT NULL DEFAULT 1,
  "unratedReason" TEXT,
  "ratingBefore" INTEGER NOT NULL,
  "ratingAfter" INTEGER NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "LadderResult_pkey" PRIMARY KEY ("id")
);
CREATE INDEX IF NOT EXISTS "LadderResult_userId_opponentId_createdAt_idx" ON "LadderResult"("userId", "opponentId", "createdAt");
CREATE INDEX IF NOT EXISTS "LadderResult_userId_ladder_createdAt_idx" ON "LadderResult"("userId", "ladder", "createdAt");
CREATE INDEX IF NOT EXISTS "LadderResult_matchId_idx" ON "LadderResult"("matchId");
DO $$ BEGIN
  ALTER TABLE "LadderResult" ADD CONSTRAINT "LadderResult_userId_fkey"
    FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

-- ── Weekly leagues ──
DO $$ BEGIN
  CREATE TYPE "LeagueDivision" AS ENUM ('BRONZE', 'SILVER', 'GOLD', 'PLATINUM', 'DIAMOND');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;
DO $$ BEGIN
  CREATE TYPE "LeagueOutcome" AS ENUM ('PROMOTED', 'STAYED', 'RELEGATED');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

CREATE TABLE IF NOT EXISTS "WeeklyLeague" (
  "id" TEXT NOT NULL,
  "ladder" TEXT NOT NULL,
  "weekStart" TIMESTAMP(3) NOT NULL,
  "division" "LeagueDivision" NOT NULL,
  "groupNumber" INTEGER NOT NULL,
  "closedAt" TIMESTAMP(3),
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "WeeklyLeague_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX IF NOT EXISTS "WeeklyLeague_ladder_weekStart_division_groupNumber_key" ON "WeeklyLeague"("ladder", "weekStart", "division", "groupNumber");
CREATE INDEX IF NOT EXISTS "WeeklyLeague_weekStart_idx" ON "WeeklyLeague"("weekStart");

CREATE TABLE IF NOT EXISTS "WeeklyLeagueMember" (
  "id" TEXT NOT NULL,
  "leagueId" TEXT NOT NULL,
  "userId" TEXT NOT NULL,
  "ladder" TEXT NOT NULL,
  "weekStart" TIMESTAMP(3) NOT NULL,
  "points" INTEGER NOT NULL DEFAULT 0,
  "matches" INTEGER NOT NULL DEFAULT 0,
  "wins" INTEGER NOT NULL DEFAULT 0,
  "finalRank" INTEGER,
  "outcome" "LeagueOutcome",
  "joinedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "WeeklyLeagueMember_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX IF NOT EXISTS "WeeklyLeagueMember_userId_ladder_weekStart_key" ON "WeeklyLeagueMember"("userId", "ladder", "weekStart");
CREATE INDEX IF NOT EXISTS "WeeklyLeagueMember_leagueId_points_idx" ON "WeeklyLeagueMember"("leagueId", "points");
CREATE INDEX IF NOT EXISTS "WeeklyLeagueMember_userId_weekStart_idx" ON "WeeklyLeagueMember"("userId", "weekStart");
DO $$ BEGIN
  ALTER TABLE "WeeklyLeagueMember" ADD CONSTRAINT "WeeklyLeagueMember_leagueId_fkey"
    FOREIGN KEY ("leagueId") REFERENCES "WeeklyLeague"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN NULL; END $$;
DO $$ BEGIN
  ALTER TABLE "WeeklyLeagueMember" ADD CONSTRAINT "WeeklyLeagueMember_userId_fkey"
    FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN NULL; END $$;
