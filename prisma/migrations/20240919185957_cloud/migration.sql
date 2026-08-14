/*
  Warnings:

  - You are about to drop the `Document` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "Document" DROP CONSTRAINT "Document_auctionId_fkey";

-- AlterTable
ALTER TABLE "Auction" ADD COLUMN     "documents" TEXT[];

-- DropTable
DROP TABLE "Document";
