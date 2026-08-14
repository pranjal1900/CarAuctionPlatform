/*
  Warnings:

  - Added the required column `genCondition` to the `Info` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Info" ADD COLUMN     "city" TEXT[],
ADD COLUMN     "color" TEXT[],
ADD COLUMN     "euqiupment" TEXT[],
ADD COLUMN     "fuel" TEXT[],
ADD COLUMN     "gearType" TEXT[],
ADD COLUMN     "genCondition" TEXT NOT NULL;
