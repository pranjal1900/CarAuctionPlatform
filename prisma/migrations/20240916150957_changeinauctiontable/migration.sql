/*
  Warnings:

  - You are about to drop the column `endTime` on the `Auction` table. All the data in the column will be lost.
  - You are about to drop the column `minimumPrice` on the `Auction` table. All the data in the column will be lost.
  - You are about to drop the column `startTime` on the `Auction` table. All the data in the column will be lost.
  - Added the required column `auctionTime` to the `Auction` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Auction" DROP COLUMN "endTime",
DROP COLUMN "minimumPrice",
DROP COLUMN "startTime",
ADD COLUMN     "auctionTime" TEXT NOT NULL;
