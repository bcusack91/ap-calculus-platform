-- W3 name privacy: aliases and flagged names. Idempotent: safe to run more than once.
-- Additive only. Apply to prod BEFORE the deploy that ships the alias code.

DO $$ BEGIN
  CREATE TYPE "AliasStatus" AS ENUM ('NONE', 'APPROVED', 'FLAGGED');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

ALTER TABLE "User" ADD COLUMN IF NOT EXISTS "alias" TEXT;
ALTER TABLE "User" ADD COLUMN IF NOT EXISTS "aliasKey" TEXT;
ALTER TABLE "User" ADD COLUMN IF NOT EXISTS "aliasStatus" "AliasStatus" NOT NULL DEFAULT 'NONE';
ALTER TABLE "User" ADD COLUMN IF NOT EXISTS "nameFlagged" BOOLEAN NOT NULL DEFAULT false;

CREATE UNIQUE INDEX IF NOT EXISTS "User_aliasKey_key" ON "User"("aliasKey");

-- Profile "Hide me from public leaderboards" (also used by W2 for bots, the
-- owner's accounts and test accounts). IF NOT EXISTS in case W2 adds it too.
ALTER TABLE "User" ADD COLUMN IF NOT EXISTS "hideFromRankings" BOOLEAN NOT NULL DEFAULT false;
