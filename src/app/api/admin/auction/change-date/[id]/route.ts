// app/api/seller/auction/route.ts
import { NextResponse } from "next/server";
import prisma from "@/db";
import { AuctionApprovalStatus, AuctionStatus } from "@/types";

export const dynamic = "force-dynamic";

export async function POST(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;
    const data = await req.json();
    const nowDate = new Date(); // Current date and time
    const date = new Date(data.date); // Convert the string to Date object

    const timeDiff = date.getTime() - nowDate.getTime();

    const dayDifference = Math.ceil(Math.abs(timeDiff) / (1000 * 60 * 60 * 24));
    const auction = await prisma.auction.update({
      where: {
        id,
      },
      data: {
        createdAt: new Date(),
        auctionTime: dayDifference.toString(),
      },
    });

    return NextResponse.json({
      auction,
      success: true,
    });
  } catch (error) {
    return NextResponse.json(
      { error: "An unexpected error occurred", success: false },
      { status: 500 }
    );
  }
}
