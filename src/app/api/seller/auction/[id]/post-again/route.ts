import { NextRequest, NextResponse } from "next/server";
import prisma from "@/db";
import { verifyJWTToken } from "@/actions/admin/auth/action";
import { AuctionStatus } from "@prisma/client";

export const dynamic = 'force-dynamic';


export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params;
    const { cookies } = req;
    const authHeader = cookies.get("token");
    
    if (!authHeader) {
      return NextResponse.json(
        { message: "Authorization header missing or malformed" },
        { status: 401 }
      );
    }

    const user = await verifyJWTToken(authHeader!.value);
    if (!user) {
      return NextResponse.json({ message: "Invalid token" }, { status: 401 });
    }
    
    const userId = user.id;

    const auction = await prisma.auction.findUnique({
      where: {
        id,
      },
    });

    if (!auction) {
      return NextResponse.json(
        { message: "Auction not found" },
        { status: 404 }
      );
    }

    const isOwner = auction?.sellerId === userId;

    if (!isOwner) {
      return NextResponse.json(
        { message: "You are not the owner of this auction" },
        { status: 401 }
      );
    }

    // Repost the auction by resetting its fields
    const repostedAuction = await prisma.auction.update({
      where: {
        id,
      },
      data: {
        status: AuctionStatus.AWAITING_APPROVAL, // Set back to initial state
        buyerId: null, // Clear buyer info
        isBidAccepted: false, // Reset bid acceptance
        topBidId: null, // Clear top bid ID
        topBid: 0, // Reset top bid amount
        totalBids: 0, // Reset total bids count
        createdAt: new Date()
    },
    });

    if (!repostedAuction) {
      return NextResponse.json(
        { message: "Failed to repost auction" },
        { status: 500 }
      );
    }

    return NextResponse.json({
      auction: repostedAuction,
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
