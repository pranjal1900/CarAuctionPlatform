import { NextResponse } from "next/server";
import prisma from "@/db";

export const dynamic = "force-dynamic";

export async function GET(
  req: Request,
  { params }: { params: { email: string } }
) {
  try {
    const { email } = params;

    const user = await prisma.user.findUnique({
      where: {
        email,
      },
      include: {
        bids: {
          include:{
            auction: true
          }
        }
      },
    });

    return NextResponse.json({
      user,
      success: true,
    });
  } catch (error) {
    return NextResponse.json(
      { error: "An unexpected error occurred", success: false },
      { status: 500 }
    );
  }
}
