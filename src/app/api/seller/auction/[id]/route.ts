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
      },
      include:{
        bids: true
      }
    });

    const isOwner = auction?.sellerId === userId;

    return NextResponse.json({
      auction,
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
