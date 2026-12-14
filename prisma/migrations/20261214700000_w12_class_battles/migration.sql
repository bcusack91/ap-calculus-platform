-- W12 class battles between teachers (invite-only directory, teacher
-- messaging, ClassBattle). Idempotent: safe to run more than once.
-- Additive only. Apply to prod BEFORE the deploy that ships /teacher/battles.

DO $$ BEGIN
  CREATE TYPE "ClassBattleFormat" AS ENUM ('ASYNC', 'LIVE');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE "ClassBattleStatus" AS ENUM ('PROPOSED', 'ACCEPTED', 'DECLINED', 'CANCELLED');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE "TeacherReportStatus" AS ENUM ('OPEN', 'REVIEWED', 'ACTIONED');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

CREATE TABLE IF NOT EXISTS "TeacherBattleInvite" (
  "id"          TEXT NOT NULL,
  "code"        TEXT NOT NULL,
  "email"       TEXT,
  "note"        TEXT,
  "createdById" TEXT NOT NULL,
  "usedById"    TEXT,
  "usedAt"      TIMESTAMP(3),
  "revokedAt"   TIMESTAMP(3),
  "createdAt"   TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "TeacherBattleInvite_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX IF NOT EXISTS "TeacherBattleInvite_code_key" ON "TeacherBattleInvite"("code");
CREATE UNIQUE INDEX IF NOT EXISTS "TeacherBattleInvite_usedById_key" ON "TeacherBattleInvite"("usedById");
CREATE INDEX IF NOT EXISTS "TeacherBattleInvite_createdAt_idx" ON "TeacherBattleInvite"("createdAt");

CREATE TABLE IF NOT EXISTS "TeacherDirectoryListing" (
  "id"            TEXT NOT NULL,
  "teacherId"     TEXT NOT NULL,
  "displayName"   TEXT NOT NULL,
  "courses"       TEXT[] DEFAULT ARRAY[]::TEXT[],
  "level"         TEXT NOT NULL,
  "state"         TEXT NOT NULL,
  "timeZone"      TEXT NOT NULL,
  "classSizeBand" TEXT NOT NULL,
  "schoolName"    TEXT,
  "note"          TEXT,
  "visible"       BOOLEAN NOT NULL DEFAULT true,
  "createdAt"     TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt"     TIMESTAMP(3) NOT NULL,
  CONSTRAINT "TeacherDirectoryListing_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX IF NOT EXISTS "TeacherDirectoryListing_teacherId_key" ON "TeacherDirectoryListing"("teacherId");
CREATE INDEX IF NOT EXISTS "TeacherDirectoryListing_visible_idx" ON "TeacherDirectoryListing"("visible");

CREATE TABLE IF NOT EXISTS "TeacherThread" (
  "id"            TEXT NOT NULL,
  "teacherAId"    TEXT NOT NULL,
  "teacherBId"    TEXT NOT NULL,
  "createdAt"     TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "lastMessageAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "TeacherThread_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX IF NOT EXISTS "TeacherThread_teacherAId_teacherBId_key" ON "TeacherThread"("teacherAId", "teacherBId");
CREATE INDEX IF NOT EXISTS "TeacherThread_teacherBId_idx" ON "TeacherThread"("teacherBId");

CREATE TABLE IF NOT EXISTS "TeacherMessage" (
  "id"        TEXT NOT NULL,
  "threadId"  TEXT NOT NULL,
  "senderId"  TEXT NOT NULL,
  "body"      TEXT NOT NULL,
  "readAt"    TIMESTAMP(3),
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "TeacherMessage_pkey" PRIMARY KEY ("id")
);
CREATE INDEX IF NOT EXISTS "TeacherMessage_threadId_createdAt_idx" ON "TeacherMessage"("threadId", "createdAt");

CREATE TABLE IF NOT EXISTS "TeacherBlock" (
  "id"        TEXT NOT NULL,
  "blockerId" TEXT NOT NULL,
  "blockedId" TEXT NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "TeacherBlock_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX IF NOT EXISTS "TeacherBlock_blockerId_blockedId_key" ON "TeacherBlock"("blockerId", "blockedId");
CREATE INDEX IF NOT EXISTS "TeacherBlock_blockedId_idx" ON "TeacherBlock"("blockedId");

CREATE TABLE IF NOT EXISTS "TeacherReport" (
  "id"           TEXT NOT NULL,
  "reporterId"   TEXT NOT NULL,
  "reportedId"   TEXT NOT NULL,
  "threadId"     TEXT,
  "messageId"    TEXT,
  "reason"       TEXT NOT NULL,
  "note"         TEXT,
  "status"       "TeacherReportStatus" NOT NULL DEFAULT 'OPEN',
  "reviewedById" TEXT,
  "reviewedAt"   TIMESTAMP(3),
  "adminNote"    TEXT,
  "createdAt"    TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "TeacherReport_pkey" PRIMARY KEY ("id")
);
CREATE INDEX IF NOT EXISTS "TeacherReport_status_createdAt_idx" ON "TeacherReport"("status", "createdAt");
CREATE INDEX IF NOT EXISTS "TeacherReport_reportedId_idx" ON "TeacherReport"("reportedId");

CREATE TABLE IF NOT EXISTS "ClassBattle" (
  "id"             TEXT NOT NULL,
  "threadId"       TEXT,
  "createdById"    TEXT NOT NULL,
  "lastEditedById" TEXT NOT NULL,
  "courseSlug"     TEXT NOT NULL,
  "topicSlugs"     TEXT[] DEFAULT ARRAY[]::TEXT[],
  "questionCount"  INTEGER NOT NULL DEFAULT 10,
  "format"         "ClassBattleFormat" NOT NULL DEFAULT 'ASYNC',
  "windowDays"     INTEGER NOT NULL DEFAULT 3,
  "startsAt"       TIMESTAMP(3),
  "liveMinutes"    INTEGER NOT NULL DEFAULT 30,
  "status"         "ClassBattleStatus" NOT NULL DEFAULT 'PROPOSED',
  "under13Present" BOOLEAN NOT NULL DEFAULT false,
  "questions"      JSONB,
  "opensAt"        TIMESTAMP(3),
  "closesAt"       TIMESTAMP(3),
  "acceptedAt"     TIMESTAMP(3),
  "finalizedAt"    TIMESTAMP(3),
  "createdAt"      TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt"      TIMESTAMP(3) NOT NULL,
  CONSTRAINT "ClassBattle_pkey" PRIMARY KEY ("id")
);
CREATE INDEX IF NOT EXISTS "ClassBattle_threadId_idx" ON "ClassBattle"("threadId");
CREATE INDEX IF NOT EXISTS "ClassBattle_status_closesAt_idx" ON "ClassBattle"("status", "closesAt");

CREATE TABLE IF NOT EXISTS "ClassBattleSide" (
  "id"                TEXT NOT NULL,
  "battleId"          TEXT NOT NULL,
  "position"          INTEGER NOT NULL,
  "teacherId"         TEXT NOT NULL,
  "classroomId"       TEXT,
  "label"             TEXT NOT NULL,
  "agreedAt"          TIMESTAMP(3),
  "under13Consent"    BOOLEAN NOT NULL DEFAULT false,
  "finalRoster"       INTEGER,
  "finalParticipants" INTEGER,
  "finalScore"        DOUBLE PRECISION,
  "createdAt"         TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "ClassBattleSide_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX IF NOT EXISTS "ClassBattleSide_battleId_position_key" ON "ClassBattleSide"("battleId", "position");
CREATE INDEX IF NOT EXISTS "ClassBattleSide_teacherId_idx" ON "ClassBattleSide"("teacherId");
CREATE INDEX IF NOT EXISTS "ClassBattleSide_classroomId_idx" ON "ClassBattleSide"("classroomId");

CREATE TABLE IF NOT EXISTS "ClassBattleAttempt" (
  "id"          TEXT NOT NULL,
  "battleId"    TEXT NOT NULL,
  "sideId"      TEXT NOT NULL,
  "userId"      TEXT NOT NULL,
  "answers"     JSONB NOT NULL DEFAULT '[]',
  "score"       INTEGER NOT NULL DEFAULT 0,
  "answered"    INTEGER NOT NULL DEFAULT 0,
  "startedAt"   TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "completedAt" TIMESTAMP(3),
  CONSTRAINT "ClassBattleAttempt_pkey" PRIMARY KEY ("id")
);
CREATE INDEX IF NOT EXISTS "ClassBattleAttempt_battleId_userId_idx" ON "ClassBattleAttempt"("battleId", "userId");
CREATE INDEX IF NOT EXISTS "ClassBattleAttempt_sideId_idx" ON "ClassBattleAttempt"("sideId");

DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'TeacherBattleInvite_usedById_fkey') THEN
    ALTER TABLE "TeacherBattleInvite" ADD CONSTRAINT "TeacherBattleInvite_usedById_fkey"
      FOREIGN KEY ("usedById") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'TeacherDirectoryListing_teacherId_fkey') THEN
    ALTER TABLE "TeacherDirectoryListing" ADD CONSTRAINT "TeacherDirectoryListing_teacherId_fkey"
      FOREIGN KEY ("teacherId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'TeacherThread_teacherAId_fkey') THEN
    ALTER TABLE "TeacherThread" ADD CONSTRAINT "TeacherThread_teacherAId_fkey"
      FOREIGN KEY ("teacherAId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'TeacherThread_teacherBId_fkey') THEN
    ALTER TABLE "TeacherThread" ADD CONSTRAINT "TeacherThread_teacherBId_fkey"
      FOREIGN KEY ("teacherBId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'TeacherMessage_threadId_fkey') THEN
    ALTER TABLE "TeacherMessage" ADD CONSTRAINT "TeacherMessage_threadId_fkey"
      FOREIGN KEY ("threadId") REFERENCES "TeacherThread"("id") ON DELETE CASCADE ON UPDATE CASCADE;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'ClassBattle_threadId_fkey') THEN
    ALTER TABLE "ClassBattle" ADD CONSTRAINT "ClassBattle_threadId_fkey"
      FOREIGN KEY ("threadId") REFERENCES "TeacherThread"("id") ON DELETE SET NULL ON UPDATE CASCADE;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'ClassBattleSide_battleId_fkey') THEN
    ALTER TABLE "ClassBattleSide" ADD CONSTRAINT "ClassBattleSide_battleId_fkey"
      FOREIGN KEY ("battleId") REFERENCES "ClassBattle"("id") ON DELETE CASCADE ON UPDATE CASCADE;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'ClassBattleAttempt_battleId_fkey') THEN
    ALTER TABLE "ClassBattleAttempt" ADD CONSTRAINT "ClassBattleAttempt_battleId_fkey"
      FOREIGN KEY ("battleId") REFERENCES "ClassBattle"("id") ON DELETE CASCADE ON UPDATE CASCADE;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'ClassBattleAttempt_sideId_fkey') THEN
    ALTER TABLE "ClassBattleAttempt" ADD CONSTRAINT "ClassBattleAttempt_sideId_fkey"
      FOREIGN KEY ("sideId") REFERENCES "ClassBattleSide"("id") ON DELETE CASCADE ON UPDATE CASCADE;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'ClassBattleAttempt_userId_fkey') THEN
    ALTER TABLE "ClassBattleAttempt" ADD CONSTRAINT "ClassBattleAttempt_userId_fkey"
      FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
  END IF;
END $$;
