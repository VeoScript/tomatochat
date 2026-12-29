-- Add indexes for relation scalar fields when using relationMode = "prisma".
CREATE INDEX IF NOT EXISTS "JoinedRoom_userId_idx" ON "JoinedRoom"("userId");
CREATE INDEX IF NOT EXISTS "Chat_userId_idx" ON "Chat"("userId");
CREATE INDEX IF NOT EXISTS "Like_userId_idx" ON "Like"("userId");
CREATE INDEX IF NOT EXISTS "Comment_userId_idx" ON "Comment"("userId");
CREATE INDEX IF NOT EXISTS "Bookmark_userId_idx" ON "Bookmark"("userId");
CREATE INDEX IF NOT EXISTS "Follows_followingId_idx" ON "Follows"("followingId");
