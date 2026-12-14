-- W4 Squads (replacing Study Groups). Idempotent: safe to run more than once.
-- Additive only. Apply to prod BEFORE the deploy that ships /squads.

DO $$ BEGIN
  CREATE TYPE "SquadRole" AS ENUM ('OWNER', 'MEMBER');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE "SquadGoalType" AS ENUM ('QUESTIONS', 'MINUTES');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE "SquadReactionKind" AS ENUM ('CHEER', 'FIRE', 'CLAP', 'STRONG');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE "SquadReportReason" AS ENUM ('INAPPROPRIATE_NAME', 'HARASSMENT', 'SPAM', 'OTHER');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

CREATE TABLE IF NOT EXISTS "Squad" (
  "id"          TEXT NOT NULL,
  "name"        TEXT NOT NULL,
  "code"        TEXT NOT NULL,
  "createdById" TEXT NOT NULL,
  "createdAt"   TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "goalType"    "SquadGoalType" NOT NULL DEFAULT 'MINUTES',
  "goalTarget"  INTEGER NOT NULL DEFAULT 300,
  "archived"    BOOLEAN NOT NULL DEFAULT false,
  CONSTRAINT "Squad_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX IF NOT EXISTS "Squad_code_key" ON "Squad"("code");

CREATE TABLE IF NOT EXISTS "SquadMember" (
  "id"       TEXT NOT NULL,
  "squadId"  TEXT NOT NULL,
  "userId"   TEXT NOT NULL,
  "role"     "SquadRole" NOT NULL DEFAULT 'MEMBER',
  "joinedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "SquadMember_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX IF NOT EXISTS "SquadMember_squadId_userId_key" ON "SquadMember"("squadId", "userId");
CREATE INDEX IF NOT EXISTS "SquadMember_userId_idx" ON "SquadMember"("userId");

CREATE TABLE IF NOT EXISTS "SquadReaction" (
  "id"         TEXT NOT NULL,
  "squadId"    TEXT NOT NULL,
  "fromUserId" TEXT NOT NULL,
  "toUserId"   TEXT,
  "kind"       "SquadReactionKind" NOT NULL,
  "createdAt"  TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "SquadReaction_pkey" PRIMARY KEY ("id")
);
CREATE INDEX IF NOT EXISTS "SquadReaction_squadId_createdAt_idx" ON "SquadReaction"("squadId", "createdAt");
CREATE INDEX IF NOT EXISTS "SquadReaction_fromUserId_idx" ON "SquadReaction"("fromUserId");
CREATE INDEX IF NOT EXISTS "SquadReaction_toUserId_idx" ON "SquadReaction"("toUserId");

CREATE TABLE IF NOT EXISTS "SquadReport" (
  "id"           TEXT NOT NULL,
  "squadId"      TEXT NOT NULL,
  "reporterId"   TEXT NOT NULL,
  "targetUserId" TEXT,
  "reason"       "SquadReportReason" NOT NULL,
  "note"         TEXT,
  "createdAt"    TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "SquadReport_pkey" PRIMARY KEY ("id")
);
CREATE INDEX IF NOT EXISTS "SquadReport_squadId_idx" ON "SquadReport"("squadId");
CREATE INDEX IF NOT EXISTS "SquadReport_reporterId_idx" ON "SquadReport"("reporterId");
CREATE INDEX IF NOT EXISTS "SquadReport_targetUserId_idx" ON "SquadReport"("targetUserId");

DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'SquadMember_squadId_fkey') THEN
    ALTER TABLE "SquadMember" ADD CONSTRAINT "SquadMember_squadId_fkey"
      FOREIGN KEY ("squadId") REFERENCES "Squad"("id") ON DELETE CASCADE ON UPDATE CASCADE;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'SquadMember_userId_fkey') THEN
    ALTER TABLE "SquadMember" ADD CONSTRAINT "SquadMember_userId_fkey"
      FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'SquadReaction_squadId_fkey') THEN
    ALTER TABLE "SquadReaction" ADD CONSTRAINT "SquadReaction_squadId_fkey"
      FOREIGN KEY ("squadId") REFERENCES "Squad"("id") ON DELETE CASCADE ON UPDATE CASCADE;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'SquadReaction_fromUserId_fkey') THEN
    ALTER TABLE "SquadReaction" ADD CONSTRAINT "SquadReaction_fromUserId_fkey"
      FOREIGN KEY ("fromUserId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'SquadReaction_toUserId_fkey') THEN
    ALTER TABLE "SquadReaction" ADD CONSTRAINT "SquadReaction_toUserId_fkey"
      FOREIGN KEY ("toUserId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'SquadReport_squadId_fkey') THEN
    ALTER TABLE "SquadReport" ADD CONSTRAINT "SquadReport_squadId_fkey"
      FOREIGN KEY ("squadId") REFERENCES "Squad"("id") ON DELETE CASCADE ON UPDATE CASCADE;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'SquadReport_reporterId_fkey') THEN
    ALTER TABLE "SquadReport" ADD CONSTRAINT "SquadReport_reporterId_fkey"
      FOREIGN KEY ("reporterId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'SquadReport_targetUserId_fkey') THEN
    ALTER TABLE "SquadReport" ADD CONSTRAINT "SquadReport_targetUserId_fkey"
      FOREIGN KEY ("targetUserId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
  END IF;
END $$;
