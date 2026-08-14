// app/api/seller/auction/route.ts
import { NextResponse } from 'next/server';
import prisma from '@/db';
import { AuctionApprovalStatus, AuctionStatus } from '@/types';

export const dynamic = 'force-dynamic';


export async function POST(req: Request , { params }: { params: { id: string } }) {
    try {
      
      const {id} = params;
      const data = await req.json();  
      const auction = await prisma.auction.update({
        where: {
          id
        },
        data: {
          status: AuctionStatus.CANCELLED,
          approvalStatus: AuctionApprovalStatus.REJECTED,
          auctionRejectionMessage: data.message 
        }
      });
  
      return NextResponse.json({
        auction,
        success: true,
      });
  
    } catch (error) {
  
      return NextResponse.json(
        { error: 'An unexpected error occurred', success: false },
        { status: 500 }
      );
  
    }
  }