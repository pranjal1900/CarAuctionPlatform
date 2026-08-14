// app/api/seller/auction/route.ts
import { NextResponse } from 'next/server';
import prisma from '@/db';

export const dynamic = 'force-dynamic';


export async function POST(req: Request ) {
    try {

      const data = await req.json();

      const stop = await prisma.info.update({
        where: {
          id: "1"
        },
        data: {
            isAuctionOpened: !data.checked,
            auctionCloseReason: data.message
        }
        })
  
      return NextResponse.json({
        success: !stop.isAuctionOpened,
      });
  
    } catch (error) {
  
      return NextResponse.json(
        { error: 'An unexpected error occurred', success: false },
        { status: 500 }
      );
  
    }
  }

  export async function GET(req: Request ) {
    try {


      const stop = await prisma.info.findUnique({
        where: {
          id: "1"
        },
        })
  
      return NextResponse.json({
        isAuctionOpened: stop!.isAuctionOpened,
      });
  
    } catch (error) {
  
      return NextResponse.json(
        { error: 'An unexpected error occurred', success: false },
        { status: 500 }
      );
  
    }
  }