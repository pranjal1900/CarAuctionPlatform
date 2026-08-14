// app/api/seller/auction/route.ts
import { NextResponse } from "next/server";
import prisma from "@/db";

export const dynamic = "force-dynamic";

export async function POST(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;

    const data = await req.json();

    const auctionFolderId = data.folderId;

    const folder = await prisma.auctionFolders.findUnique({
      where: {
        id: parseInt(auctionFolderId),
      },
    });

    const auction = await prisma.auction.update({
      where: {
        id,
      },
      data: {
        auctionFolderId: parseInt(auctionFolderId)  ,
        auctionFolderName: folder.folderName,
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
