/*
  Warnings:

  - Added the required column `minimumPrice` to the `Auction` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Auction" ADD COLUMN     "minimumPrice" TEXT NOT NULL;
