-- W6 (teacher dashboard adoption): demo class with sample students.
-- Idempotent: safe to run more than once. Additive only.

ALTER TABLE "User" ADD COLUMN IF NOT EXISTS "isDemo" BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE "Classroom" ADD COLUMN IF NOT EXISTS "isDemo" BOOLEAN NOT NULL DEFAULT false;
