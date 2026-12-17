-- Which split of a unit's questions into versions an attempt used (1 = before Dec 2026). Additive.
ALTER TABLE "UnitTestAttempt" ADD COLUMN IF NOT EXISTS "layout" INTEGER NOT NULL DEFAULT 1;
-- The questions an attempt served, as stem fingerprints (empty for older attempts). Additive.
ALTER TABLE "UnitTestAttempt" ADD COLUMN IF NOT EXISTS "stems" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[];
