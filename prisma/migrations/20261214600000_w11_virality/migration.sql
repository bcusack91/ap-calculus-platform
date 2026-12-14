-- W11 virality: guest challenge plays, social notifications, seasons.
-- Idempotent: safe to run more than once.

CREATE TABLE IF NOT EXISTS "GuestChallengePlay" (
    "id" TEXT NOT NULL,
    "challengeId" TEXT NOT NULL,
    "guestKeyHash" TEXT NOT NULL,
    "score" INTEGER,
    "timeMs" INTEGER,
    "answers" JSONB,
    "startedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "finishedAt" TIMESTAMP(3),
    "claimedByUserId" TEXT,
    "claimedAt" TIMESTAMP(3),
    "claimedChallengeId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "GuestChallengePlay_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX IF NOT EXISTS "GuestChallengePlay_challengeId_guestKeyHash_key" ON "GuestChallengePlay"("challengeId", "guestKeyHash");
CREATE INDEX IF NOT EXISTS "GuestChallengePlay_guestKeyHash_idx" ON "GuestChallengePlay"("guestKeyHash");
CREATE INDEX IF NOT EXISTS "GuestChallengePlay_challengeId_idx" ON "GuestChallengePlay"("challengeId");
DO $$ BEGIN
    ALTER TABLE "GuestChallengePlay" ADD CONSTRAINT "GuestChallengePlay_claimedByUserId_fkey"
        FOREIGN KEY ("claimedByUserId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

CREATE TABLE IF NOT EXISTS "SocialNotification" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "kind" TEXT NOT NULL,
    "refId" TEXT NOT NULL,
    "channel" TEXT NOT NULL DEFAULT 'inapp',
    "payload" JSONB,
    "readAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "SocialNotification_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX IF NOT EXISTS "SocialNotification_userId_kind_refId_channel_key" ON "SocialNotification"("userId", "kind", "refId", "channel");
CREATE INDEX IF NOT EXISTS "SocialNotification_userId_channel_createdAt_idx" ON "SocialNotification"("userId", "channel", "createdAt");
DO $$ BEGIN
    ALTER TABLE "SocialNotification" ADD CONSTRAINT "SocialNotification_userId_fkey"
        FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

CREATE TABLE IF NOT EXISTS "SeasonReward" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "seasonId" TEXT NOT NULL,
    "cosmeticId" TEXT NOT NULL,
    "matches" INTEGER NOT NULL,
    "grantedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "SeasonReward_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX IF NOT EXISTS "SeasonReward_userId_seasonId_key" ON "SeasonReward"("userId", "seasonId");
CREATE INDEX IF NOT EXISTS "SeasonReward_seasonId_idx" ON "SeasonReward"("seasonId");
DO $$ BEGIN
    ALTER TABLE "SeasonReward" ADD CONSTRAINT "SeasonReward_userId_fkey"
        FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

CREATE TABLE IF NOT EXISTS "SeasonRun" (
    "seasonId" TEXT NOT NULL,
    "rewardsGrantedAt" TIMESTAMP(3),
    "rewardsCount" INTEGER NOT NULL DEFAULT 0,
    "softResetAt" TIMESTAMP(3),
    "softResetCount" INTEGER NOT NULL DEFAULT 0,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "SeasonRun_pkey" PRIMARY KEY ("seasonId")
);
