-- W10: empty-queue opponents (plan E10). Ghost runs, faced ghosts, learned
-- item difficulty, the versioned AI Rival model and per-student Rival state.
-- Idempotent and additive. Apply to prod BEFORE the deploy that ships W10
-- (match completion writes GhostRun rows).

-- ── Ghost runs ──
CREATE TABLE IF NOT EXISTS "GhostRun" (
  "id" TEXT NOT NULL,
  "userId" TEXT NOT NULL,
  "ladder" TEXT NOT NULL,
  "topicSlug" TEXT NOT NULL,
  "gameMode" TEXT NOT NULL,
  "matchId" TEXT NOT NULL,
  "slot" TEXT NOT NULL,
  "ladderRatingAtRun" INTEGER NOT NULL,
  "questionKeys" TEXT[] DEFAULT ARRAY[]::TEXT[],
  "answers" JSONB NOT NULL,
  "answered" INTEGER NOT NULL,
  "correct" INTEGER NOT NULL,
  "under13" BOOLEAN NOT NULL DEFAULT false,
  "replayable" BOOLEAN NOT NULL DEFAULT true,
  "source" TEXT NOT NULL DEFAULT 'live',
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "GhostRun_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX IF NOT EXISTS "GhostRun_matchId_slot_key" ON "GhostRun"("matchId", "slot");
CREATE INDEX IF NOT EXISTS "GhostRun_ladder_gameMode_replayable_under13_ladderRatingAtR_idx"
  ON "GhostRun"("ladder", "gameMode", "replayable", "under13", "ladderRatingAtRun");
CREATE INDEX IF NOT EXISTS "GhostRun_userId_createdAt_idx" ON "GhostRun"("userId", "createdAt");
CREATE INDEX IF NOT EXISTS "GhostRun_createdAt_idx" ON "GhostRun"("createdAt");
DO $$ BEGIN
  ALTER TABLE "GhostRun" ADD CONSTRAINT "GhostRun_userId_fkey"
    FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

-- ── Ghosts a student has faced ──
CREATE TABLE IF NOT EXISTS "GhostFaced" (
  "id" TEXT NOT NULL,
  "userId" TEXT NOT NULL,
  "ghostRunId" TEXT NOT NULL,
  "matchId" TEXT NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "GhostFaced_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX IF NOT EXISTS "GhostFaced_userId_ghostRunId_key" ON "GhostFaced"("userId", "ghostRunId");
CREATE INDEX IF NOT EXISTS "GhostFaced_ghostRunId_idx" ON "GhostFaced"("ghostRunId");
DO $$ BEGIN
  ALTER TABLE "GhostFaced" ADD CONSTRAINT "GhostFaced_userId_fkey"
    FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN NULL; END $$;
DO $$ BEGIN
  ALTER TABLE "GhostFaced" ADD CONSTRAINT "GhostFaced_ghostRunId_fkey"
    FOREIGN KEY ("ghostRunId") REFERENCES "GhostRun"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

-- ── Learned item difficulty ──
CREATE TABLE IF NOT EXISTS "ItemDifficulty" (
  "questionKey" TEXT NOT NULL,
  "ladder" TEXT NOT NULL,
  "difficulty" DOUBLE PRECISION NOT NULL,
  "label" TEXT NOT NULL DEFAULT 'medium',
  "attempts" INTEGER NOT NULL DEFAULT 0,
  "correct" INTEGER NOT NULL DEFAULT 0,
  "modelVersion" INTEGER,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "ItemDifficulty_pkey" PRIMARY KEY ("questionKey")
);
CREATE INDEX IF NOT EXISTS "ItemDifficulty_ladder_idx" ON "ItemDifficulty"("ladder");

-- ── Rival model versions ──
CREATE TABLE IF NOT EXISTS "RivalModel" (
  "id" TEXT NOT NULL,
  "ladder" TEXT NOT NULL,
  "version" INTEGER NOT NULL,
  "params" JSONB NOT NULL,
  "n" INTEGER NOT NULL DEFAULT 0,
  "active" BOOLEAN NOT NULL DEFAULT true,
  "report" JSONB,
  "fittedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "RivalModel_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX IF NOT EXISTS "RivalModel_ladder_version_key" ON "RivalModel"("ladder", "version");
CREATE INDEX IF NOT EXISTS "RivalModel_ladder_active_idx" ON "RivalModel"("ladder", "active");

-- ── Per-student Rival ──
CREATE TABLE IF NOT EXISTS "RivalState" (
  "id" TEXT NOT NULL,
  "userId" TEXT NOT NULL,
  "ladder" TEXT NOT NULL,
  "name" TEXT NOT NULL,
  "personality" TEXT NOT NULL,
  "avatarSeed" TEXT NOT NULL,
  "offset" DOUBLE PRECISION NOT NULL DEFAULT 0,
  "matches" INTEGER NOT NULL DEFAULT 0,
  "wins" INTEGER NOT NULL DEFAULT 0,
  "losses" INTEGER NOT NULL DEFAULT 0,
  "ties" INTEGER NOT NULL DEFAULT 0,
  "recent" JSONB NOT NULL DEFAULT '[]',
  "weekStart" TIMESTAMP(3),
  "weekWins" INTEGER NOT NULL DEFAULT 0,
  "weekLosses" INTEGER NOT NULL DEFAULT 0,
  "lastPlayedAt" TIMESTAMP(3),
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "RivalState_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX IF NOT EXISTS "RivalState_userId_ladder_key" ON "RivalState"("userId", "ladder");
CREATE INDEX IF NOT EXISTS "RivalState_ladder_idx" ON "RivalState"("ladder");
DO $$ BEGIN
  ALTER TABLE "RivalState" ADD CONSTRAINT "RivalState_userId_fkey"
    FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN NULL; END $$;
