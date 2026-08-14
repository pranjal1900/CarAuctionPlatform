// app/api/seller/auction/route.ts
import { NextRequest, NextResponse } from "next/server";
import prisma from "@/db";
import { verifyJWTToken } from "@/actions/admin/auth/action";
import { AuctionStatus } from "@/types";

export const dynamic = 'force-dynamic';


export async function POST(req: NextRequest) {
  // console.log(req);
  try {

    const {cookies} = req;
    const authHeader = cookies.get("token");  

    if (!authHeader) {
      return NextResponse.json(
        { message: "Authorization header missing or malformed" },
        { status: 401 }
      );
    }
    const user = await verifyJWTToken(authHeader.value);
    console.log(user);
    if (!user) {
      return NextResponse.json({ message: "Invalid token" }, { status: 401 });
    }
    
    const data = await req.json();


    const auctions = await prisma.auction.findMany({
      where:{
        status: AuctionStatus.ACTIVE,
        auctionFolderId: parseInt(data.id)
      }
    });

    return NextResponse.json({
      auctions,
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
