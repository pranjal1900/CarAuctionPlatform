// app/api/seller/auction/route.ts
import { NextRequest, NextResponse } from "next/server";
import prisma from "@/db";
import { verifyJWTToken } from "@/actions/admin/auth/action";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const { cookies } = req;
    const authHeader = cookies.get("token");

    if (!authHeader) {
      return NextResponse.json(
        { message: "Authorization header missing or malformed" },
        { status: 401 }
      );
    }
    const user = await verifyJWTToken(authHeader.value);

    if (!user) {
      return NextResponse.json({ message: "Invalid token" }, { status: 401 });
    }
    const id = user.id;

    const data = await req.json();

    const auction = await prisma.auction.findUnique({
      where: {
        id: data.auctionId,
      },
    });

    if (auction?.sellerId === id) {
      return NextResponse.json(
        { message: "You cannot bid on your own auction", success: false },
        { status: 401 }
      );
    }

    const bid = await prisma.bid.create({
      data: {
        buyerId: id,
        auctionId: data.auctionId,
        bidAmount: data.bidAmount,
      },
    });

    await prisma.auction.update({
      where: {
        id: data.auctionId, // The ID of the auction you want to update
      },
      data: {
        topBid: data.bidAmount,
        totalBids: {
          increment: 1,
        },
        topBidId: user.id,
      },
    });

    return NextResponse.json({
      bid: {
        ...bid,
        images: auction.images,
      },

      success: true,
    });
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { error: "An unexpected error occurred", success: false },
      { status: 500 }
    );
  }
}
