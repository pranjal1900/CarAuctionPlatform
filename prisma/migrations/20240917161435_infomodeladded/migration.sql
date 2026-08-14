/*
  Warnings:

  - You are about to drop the `info` table. If the table is not empty, all the data it contains will be lost.

*/
-- AlterTable
ALTER TABLE "Auction" ADD COLUMN     "auctionFee" INTEGER NOT NULL DEFAULT 5000;

-- DropTable
DROP TABLE "info";
