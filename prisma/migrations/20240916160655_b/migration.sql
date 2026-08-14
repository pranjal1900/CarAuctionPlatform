/*
  Warnings:

  - A unique constraint covering the columns `[id]` on the table `Auction` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX "Auction_carRegistrationNo_key";

-- CreateIndex
CREATE UNIQUE INDEX "Auction_id_key" ON "Auction"("id");
