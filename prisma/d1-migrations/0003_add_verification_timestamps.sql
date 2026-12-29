-- Better Auth writes these timestamps when storing OAuth state.
ALTER TABLE "Verification" ADD COLUMN "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP;
ALTER TABLE "Verification" ADD COLUMN "updatedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP;
CREATE INDEX IF NOT EXISTS "Verification_identifier_idx" ON "Verification"("identifier");
