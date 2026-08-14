-- AlterTable
ALTER TABLE "Auction" ADD COLUMN     "auctionFolderId" INTEGER,
ADD COLUMN     "auctionFolderName" TEXT;

-- CreateTable
CREATE TABLE "AuctionFolders" (
    "id" SERIAL NOT NULL,
    "folderName" TEXT NOT NULL,
    "subtitle" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "passwordRequired" BOOLEAN NOT NULL DEFAULT false,
    "password" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "AuctionFolders_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Auction" ADD CONSTRAINT "Auction_auctionFolderId_fkey" FOREIGN KEY ("auctionFolderId") REFERENCES "AuctionFolders"("id") ON DELETE SET NULL ON UPDATE CASCADE;
