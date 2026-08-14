import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/db'; // Assuming you have Prisma setup

export const dynamic = 'force-dynamic';


// GET request to fetch auction details by auctionId
export async function GET(req: NextRequest, { params }: { params: { auctionId: string } }) {
  try {
    const { auctionId } = params;

    const auction = await prisma.auction.findUnique({
      where: {
        id: auctionId,
      },
      include:{
        bids:true,
        sellerDetails:true
      }
    });

    const info = await prisma.info.findUnique({
      where:{
        id:"1"
      }
    })

    const auctionFee = info?.auctionFee;

    if (!auction) {
      return NextResponse.json({ error: 'Auction not found' }, { status: 404 });
    }
    console.log(auction);
    return NextResponse.json({ auctionFee, auction });
  } catch (error) {
    console.error('Error fetching auction:', error);
    return NextResponse.json({ error: 'Something went wrong' }, { status: 500 });
  }
}
