-- Flashcard deck resets a student made ("Reset deck" on /flashcards/review). Additive.
CREATE TABLE IF NOT EXISTS "FlashcardDeckReset" (
  "id" TEXT NOT NULL,
  "userId" TEXT NOT NULL,
  "courseSlug" TEXT NOT NULL DEFAULT '',
  "mode" TEXT NOT NULL,
  "cards" INTEGER NOT NULL DEFAULT 0,
  "resetAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "FlashcardDeckReset_pkey" PRIMARY KEY ("id")
);
CREATE INDEX IF NOT EXISTS "FlashcardDeckReset_userId_resetAt_idx" ON "FlashcardDeckReset"("userId", "resetAt");
DO $$ BEGIN
  ALTER TABLE "FlashcardDeckReset" ADD CONSTRAINT "FlashcardDeckReset_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN NULL; END $$;
