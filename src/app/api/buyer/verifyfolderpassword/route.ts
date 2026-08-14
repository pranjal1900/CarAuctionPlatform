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

    const folder = await prisma.auctionFolders.findUnique({
        where: {
            id: parseInt(data.id),
        },
    })

    if(folder.password !== data.password){
        return NextResponse.json({ error: "Invalid password", success: false }, { status: 401 });
    }

    return NextResponse.json({
      success: true,
      folder
    });

    
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { error: "An unexpected error occurred", success: false },
      { status: 500 }
    );
  }
}
