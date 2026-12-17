-- Players a lobby host removed (they cannot rejoin unless let back in). Additive.
ALTER TABLE "CompetitiveLobby" ADD COLUMN IF NOT EXISTS "removedUserIds" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[];
ALTER TABLE "TeacherLobby" ADD COLUMN IF NOT EXISTS "removedUserIds" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[];
