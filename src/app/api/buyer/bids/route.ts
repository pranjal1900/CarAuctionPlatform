// app/api/seller/auction/route.ts
import { NextRequest, NextResponse } from "next/server";
import prisma from "@/db";
import { verifyJWTToken } from "@/actions/admin/auth/action";

export const dynamic = 'force-dynamic';


export async function GET(req: NextRequest) {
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
    const id = user.id;
    const bids = await prisma.user.findUnique({
        where:{
            id
        },
        include:{
            bids:{
                include:{
                    auction:true
                }
            }
        }
    })

    return NextResponse.json({
      bids,
      success: true,
    })

  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { error: "An unexpected error occurred", success: false },
      { status: 500 }
    );
  }
}
