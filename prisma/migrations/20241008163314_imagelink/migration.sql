/*
  Warnings:

  - You are about to drop the column `image` on the `AuctionFolders` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "AuctionFolders" DROP COLUMN "image",
ADD COLUMN     "images" TEXT[];
