/*
  Warnings:

  - You are about to drop the column `adminMessage` on the `Auction` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Auction" DROP COLUMN "adminMessage",
ADD COLUMN     "auctionRejectionMessage" TEXT;
