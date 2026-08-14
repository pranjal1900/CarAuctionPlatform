// app/api/seller/auction/route.ts
import { NextResponse } from 'next/server';
import prisma from '@/db';
import { AuctionApprovalStatus, AuctionStatus } from '@prisma/client';

export const dynamic = 'force-dynamic';


export async function POST(req: Request , { params }: { params: { id: string } }) {
    try {
      
      const {id} = params;
      const data = await req.json();
      let status;
      if(data.approvalStatus === AuctionApprovalStatus.APPROVED){
        status = AuctionStatus.ACTIVE
      }
      else{
        status = AuctionStatus.CANCELLED
      }
      const auction = await prisma.auction.update({
        where: {
          id
        },
        data: {
            status: status,
            approvalStatus: data.approvalStatus,
            createdAt: new Date(),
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