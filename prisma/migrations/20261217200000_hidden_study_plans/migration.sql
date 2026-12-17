-- Courses a student removed from their dashboard ("Your exams"). Nothing about the course is deleted. Additive.
CREATE TABLE IF NOT EXISTS "HiddenStudyPlan" (
  "id" TEXT NOT NULL,
  "userId" TEXT NOT NULL,
  "courseKey" TEXT NOT NULL,
  "hiddenAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "HiddenStudyPlan_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX IF NOT EXISTS "HiddenStudyPlan_userId_courseKey_key" ON "HiddenStudyPlan"("userId", "courseKey");
DO $$ BEGIN
  ALTER TABLE "HiddenStudyPlan" ADD CONSTRAINT "HiddenStudyPlan_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN NULL; END $$;
