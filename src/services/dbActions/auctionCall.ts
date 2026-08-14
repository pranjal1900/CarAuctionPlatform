import prisma from "@/db";

export const getImageByAuctionId = async (auctionId: string) => {
  try {
    const response = await prisma.auction.findFirst({
      where: {
        id: auctionId,
      },
      select: {
        images: true,
      },
    });

    if (!response) {
      return {
        error: "Image not found",
      };
    }

    return response;
  } catch (error) {
    return {
      error: "An unexpected error occurred",
    };
  }
};
