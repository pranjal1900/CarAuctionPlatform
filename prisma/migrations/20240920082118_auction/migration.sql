/*
  Warnings:

  - You are about to drop the column `euqiupment` on the `Info` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Info" DROP COLUMN "euqiupment",
ADD COLUMN     "equipment" TEXT[];
