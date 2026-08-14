/*
  Warnings:

  - The `path` column on the `Document` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- AlterTable
ALTER TABLE "Auction" ADD COLUMN     "adminName" TEXT;

-- AlterTable
ALTER TABLE "Document" ALTER COLUMN "originalName" DROP NOT NULL,
DROP COLUMN "path",
ADD COLUMN     "path" TEXT[];
