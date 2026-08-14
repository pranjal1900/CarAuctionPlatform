// app/api/seller/auction/route.ts
import { NextResponse } from "next/server";
import prisma from "@/db";

export const dynamic = "force-dynamic";

export async function POST(
  req: Request,
  { params }: { params: { auctionsId: string } }
) {
  try {
    const { auctionsId } = params;

    const data = await req.json();
    

    console.log(data);
    const auction = await prisma.auction.update({
      where: {
        id: auctionsId,
      },
      data: {
        auctionFee: data.auctionFee,
        minimumBid: data.minimumBid,
        minimumPrice: parseInt(data.minimumPrice),
        sellAs: data.sellAs,
        auctionTime: data.auctionTime,
      },
    });

    return NextResponse.json({
      auction,
      success: true,
    });
  } catch (error) {
    console.error("Error updating auction:", error);
    return NextResponse.json(
      { error: "An unexpected error occurred", success: false },
      { status: 500 }
    );
  }
}
