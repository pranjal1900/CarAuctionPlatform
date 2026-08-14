-- CreateTable
CREATE TABLE "Info" (
    "id" TEXT NOT NULL,
    "isAuctionOpened" BOOLEAN NOT NULL DEFAULT true,
    "auctionFee" INTEGER NOT NULL DEFAULT 5000,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Info_pkey" PRIMARY KEY ("id")
);
