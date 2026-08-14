/*
  Warnings:

  - You are about to drop the column `isTopBid` on the `Bid` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Bid" DROP COLUMN "isTopBid",
ALTER COLUMN "bidTime" SET DEFAULT CURRENT_TIMESTAMP;
