-- Advanced flashcard scheduling: optional FSRS with a target retention.
-- Additive and idempotent; existing rows keep the standard schedule.
ALTER TABLE "User" ADD COLUMN IF NOT EXISTS "flashcardScheduler" TEXT NOT NULL DEFAULT 'standard';
ALTER TABLE "User" ADD COLUMN IF NOT EXISTS "flashcardDesiredRetention" DOUBLE PRECISION;
ALTER TABLE "FlashcardProgress" ADD COLUMN IF NOT EXISTS "fsrsStability" DOUBLE PRECISION;
ALTER TABLE "FlashcardProgress" ADD COLUMN IF NOT EXISTS "fsrsDifficulty" DOUBLE PRECISION;
ALTER TABLE "UserFlashcard" ADD COLUMN IF NOT EXISTS "fsrsStability" DOUBLE PRECISION;
ALTER TABLE "UserFlashcard" ADD COLUMN IF NOT EXISTS "fsrsDifficulty" DOUBLE PRECISION;
