/*
  Warnings:

  - Made the column `topBid` on table `Auction` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "Auction" ALTER COLUMN "topBid" SET NOT NULL,
ALTER COLUMN "topBid" SET DEFAULT 0;
