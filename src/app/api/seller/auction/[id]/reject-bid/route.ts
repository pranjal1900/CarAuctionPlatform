import { NextRequest, NextResponse } from "next/server";
import prisma from "@/db";
import { verifyJWTToken } from "@/actions/admin/auth/action";

export const dynamic = 'force-dynamic';


export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const {id} = params;
    const {cookies} = req;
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
        id,
      }
    });

    if(!auction){
        return NextResponse.json(
            { message: "Auction not found" },
            { status: 404 }
        )
    }

    const isOwner = auction?.sellerId === userId;

    if(!isOwner){
        return NextResponse.json(
            { message: "You are not the owner of this auction" },
            { status: 401 }
        )
    }
    const alertMessage = `Seller has rejected your bid for auction ${auction.id} with the amount ${auction.topBid}. Seller details: ${auction.sellerId}`;

        const userRecord = await prisma.user.findUnique({
        where: {
            id: auction.topBidId as string,
        },
        select: {
            alerts: true, // Fetch only the alerts
        },
        });

        const updatedAlerts = userRecord?.alerts ? [...userRecord.alerts, alertMessage] : [alertMessage];


    return NextResponse.json({
      success: true,
      isOwner
    });

  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { error: "An unexpected error occurred", success: false },
      { status: 500 }
    );
  }
}
