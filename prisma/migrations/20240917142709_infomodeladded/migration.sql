-- CreateTable
CREATE TABLE "info" (
    "id" TEXT NOT NULL,
    "isAuctionOpen" BOOLEAN NOT NULL DEFAULT true,
    "auctionFees" DOUBLE PRECISION NOT NULL DEFAULT 5000,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "info_pkey" PRIMARY KEY ("id")
);
