-- Scheduled sessions with calendar invites (admin account only).
-- Idempotent and additive. Apply to prod BEFORE the deploy that ships it.

CREATE TABLE IF NOT EXISTS "ScheduledSession" (
  "id"               TEXT NOT NULL,
  "seriesId"         TEXT NOT NULL,
  "classroomId"      TEXT NOT NULL,
  "teacherId"        TEXT NOT NULL,
  "title"            TEXT NOT NULL,
  "note"             TEXT,
  "startsAt"         TIMESTAMP(3) NOT NULL,
  "originalStartsAt" TIMESTAMP(3) NOT NULL,
  "durationMin"      INTEGER NOT NULL,
  "timeZone"         TEXT NOT NULL,
  "meetingUrl"       TEXT,
  "status"           TEXT NOT NULL DEFAULT 'SCHEDULED',
  "sequence"         INTEGER NOT NULL DEFAULT 0,
  "createdAt"        TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt"        TIMESTAMP(3) NOT NULL,
  CONSTRAINT "ScheduledSession_pkey" PRIMARY KEY ("id")
);

CREATE INDEX IF NOT EXISTS "ScheduledSession_teacherId_startsAt_idx" ON "ScheduledSession"("teacherId", "startsAt");

CREATE INDEX IF NOT EXISTS "ScheduledSession_classroomId_startsAt_idx" ON "ScheduledSession"("classroomId", "startsAt");

CREATE INDEX IF NOT EXISTS "ScheduledSession_seriesId_originalStartsAt_idx" ON "ScheduledSession"("seriesId", "originalStartsAt");

CREATE TABLE IF NOT EXISTS "ScheduledSessionInvite" (
  "id"          TEXT NOT NULL,
  "sessionId"   TEXT NOT NULL,
  "userId"      TEXT NOT NULL,
  "reply"       TEXT,
  "repliedAt"   TIMESTAMP(3),
  "removedAt"   TIMESTAMP(3),
  "emailStatus" TEXT NOT NULL DEFAULT 'PENDING',
  "emailedAt"   TIMESTAMP(3),
  "createdAt"   TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "ScheduledSessionInvite_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX IF NOT EXISTS "ScheduledSessionInvite_sessionId_userId_key" ON "ScheduledSessionInvite"("sessionId", "userId");

CREATE INDEX IF NOT EXISTS "ScheduledSessionInvite_userId_idx" ON "ScheduledSessionInvite"("userId");

DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'ScheduledSession_classroomId_fkey') THEN
    ALTER TABLE "ScheduledSession" ADD CONSTRAINT "ScheduledSession_classroomId_fkey"
      FOREIGN KEY ("classroomId") REFERENCES "Classroom"("id") ON DELETE CASCADE ON UPDATE CASCADE;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'ScheduledSession_teacherId_fkey') THEN
    ALTER TABLE "ScheduledSession" ADD CONSTRAINT "ScheduledSession_teacherId_fkey"
      FOREIGN KEY ("teacherId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'ScheduledSessionInvite_sessionId_fkey') THEN
    ALTER TABLE "ScheduledSessionInvite" ADD CONSTRAINT "ScheduledSessionInvite_sessionId_fkey"
      FOREIGN KEY ("sessionId") REFERENCES "ScheduledSession"("id") ON DELETE CASCADE ON UPDATE CASCADE;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'ScheduledSessionInvite_userId_fkey') THEN
    ALTER TABLE "ScheduledSessionInvite" ADD CONSTRAINT "ScheduledSessionInvite_userId_fkey"
      FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
  END IF;
END $$;
