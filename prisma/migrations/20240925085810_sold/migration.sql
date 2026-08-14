/*
  Warnings:

  - You are about to drop the column `winningBidId` on the `SoldAuction` table. All the data in the column will be lost.
  - Added the required column `amount` to the `SoldAuction` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "SoldAuction" DROP CONSTRAINT "SoldAuction_winningBidId_fkey";

-- AlterTable
ALTER TABLE "SoldAuction" DROP COLUMN "winningBidId",
ADD COLUMN     "amount" DOUBLE PRECISION NOT NULL;
