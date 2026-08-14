-- AlterTable
ALTER TABLE "Auction" ADD COLUMN     "adminMessage" TEXT,
ADD COLUMN     "minimumBid" INTEGER DEFAULT 1000,
ADD COLUMN     "sellAs" TEXT DEFAULT 'Næringsvirksomhet';
