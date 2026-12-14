-- W19 squad challenges (plan E5). Idempotent: safe to run more than once.
-- Additive only. Requires the W4 squads migration (20261214300000_squads).
-- Apply to prod BEFORE the deploy that ships squad challenges.

CREATE TABLE IF NOT EXISTS "SquadChallenge" (
  "id"            TEXT NOT NULL,
  "squadId"       TEXT NOT NULL,
  "posterId"      TEXT NOT NULL,
  "topicSlug"     TEXT NOT NULL,
  "courseSlug"    TEXT NOT NULL DEFAULT '',
  "subject"       TEXT NOT NULL DEFAULT '',
  "questionCount" INTEGER NOT NULL DEFAULT 10,
  "timeLimit"     INTEGER NOT NULL DEFAULT 300,
  "questions"     JSONB NOT NULL,
  "createdAt"     TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "openedAt"      TIMESTAMP(3),
  "expiresAt"     TIMESTAMP(3) NOT NULL,
  CONSTRAINT "SquadChallenge_pkey" PRIMARY KEY ("id")
);
CREATE INDEX IF NOT EXISTS "SquadChallenge_squadId_expiresAt_idx" ON "SquadChallenge"("squadId", "expiresAt");
CREATE INDEX IF NOT EXISTS "SquadChallenge_posterId_createdAt_idx" ON "SquadChallenge"("posterId", "createdAt");

CREATE TABLE IF NOT EXISTS "SquadChallengePlay" (
  "id"          TEXT NOT NULL,
  "challengeId" TEXT NOT NULL,
  "userId"      TEXT NOT NULL,
  "startedAt"   TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "finishedAt"  TIMESTAMP(3),
  "score"       INTEGER,
  "timeMs"      INTEGER,
  "answers"     JSONB,
  CONSTRAINT "SquadChallengePlay_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX IF NOT EXISTS "SquadChallengePlay_challengeId_userId_key" ON "SquadChallengePlay"("challengeId", "userId");
CREATE INDEX IF NOT EXISTS "SquadChallengePlay_userId_idx" ON "SquadChallengePlay"("userId");

DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'SquadChallenge_squadId_fkey') THEN
    ALTER TABLE "SquadChallenge" ADD CONSTRAINT "SquadChallenge_squadId_fkey"
      FOREIGN KEY ("squadId") REFERENCES "Squad"("id") ON DELETE CASCADE ON UPDATE CASCADE;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'SquadChallenge_posterId_fkey') THEN
    ALTER TABLE "SquadChallenge" ADD CONSTRAINT "SquadChallenge_posterId_fkey"
      FOREIGN KEY ("posterId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'SquadChallengePlay_challengeId_fkey') THEN
    ALTER TABLE "SquadChallengePlay" ADD CONSTRAINT "SquadChallengePlay_challengeId_fkey"
      FOREIGN KEY ("challengeId") REFERENCES "SquadChallenge"("id") ON DELETE CASCADE ON UPDATE CASCADE;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'SquadChallengePlay_userId_fkey') THEN
    ALTER TABLE "SquadChallengePlay" ADD CONSTRAINT "SquadChallengePlay_userId_fkey"
      FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
  END IF;
END $$;
