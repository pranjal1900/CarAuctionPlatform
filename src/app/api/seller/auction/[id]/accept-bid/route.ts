import { NextRequest, NextResponse } from "next/server";
import prisma from "@/db";
import { verifyJWTToken } from "@/actions/admin/auth/action";
import { AuctionStatus } from "@prisma/client";

export const dynamic = "force-dynamic";

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;
    console.log(id, params);
    const { cookies } = req;
    const authHeader = cookies.get("token");
    if (!authHeader) {
      return NextResponse.json(
        { message: "Authorization header missing or malformed" },
        { status: 401 }
      );
    }
    const user = await verifyJWTToken(authHeader!.value);
    console.log(user);
    if (!user) {
      return NextResponse.json({ message: "Invalid token" }, { status: 401 });
    }
    const userId = user.id;

    const auction = await prisma.auction.findUnique({
      where: {
        id: params.id,
      },
    });
    console.log("auction");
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
    console.log("isOwner");
    const updatedAuction = await prisma.auction.update({
      where: {
        id,
      },
      data: {
        status: AuctionStatus.COMPLETED,
        buyerId: auction?.topBidId,
        isBidAccepted: true,
      },
    });
    console.log("updatedAuction" , updatedAuction);
    if (!updatedAuction) {
      return NextResponse.json(
        { message: "Failed to accept bid" },
        { status: 500 }
      );
    }
    const alertMessage = `Seller has accepted your bid for auction ${auction.id} with the amount ${auction.topBid}. Seller details: ${auction.sellerId}`;
  
    const userRecord = await prisma.user.findUnique({
      where: {
        id: updatedAuction.buyerId,
      },
      select: {
        alerts: true, // Fetch only the alerts
      },
    });
    console.log("userRecord");
    const updatedAlerts = userRecord?.alerts
      ? [...userRecord.alerts, alertMessage]
      : [alertMessage];

    await prisma.user.update({
      where: {
        id: updatedAuction.buyerId,
      },
      data: {
        alerts: updatedAlerts,
      },
    });


    await prisma.soldAuction.create({
      data: {
        auctionId: updatedAuction.id,
        buyerId: updatedAuction.buyerId,
        sellerId: updatedAuction.sellerId,
        amount: updatedAuction.topBid,
      },
    })

    return NextResponse.json({
      auction: updatedAuction,
      success: true,
      isOwner,
    });
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { error: "An unexpected error occurred", success: false },
      { status: 500 }
    );
  }
}
