-- FSRS follow-ups: a student's own fitted parameters, and a per-class
-- scheduler lock. Additive and idempotent; NULL everywhere = today's behaviour.
ALTER TABLE "User" ADD COLUMN IF NOT EXISTS "flashcardFsrsParams" JSONB;
ALTER TABLE "Classroom" ADD COLUMN IF NOT EXISTS "flashcardSchedulerLock" TEXT;
ALTER TABLE "Classroom" ADD COLUMN IF NOT EXISTS "flashcardLockRetention" DOUBLE PRECISION;
