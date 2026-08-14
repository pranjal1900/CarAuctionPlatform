// app/api/seller/auction/route.ts
import { NextResponse } from 'next/server';
import prisma from '@/db';

export const dynamic = 'force-dynamic';


export async function POST(req: Request , { params }: { params: { auctionsId: string, adminId: string } }) {
    try {
      
      const {auctionsId, adminId} = params;
      
      const admin = await prisma.admin.findUnique({
        where: {
          id: adminId
        }
      });

        if(!admin){
            return NextResponse.json({
            error: 'Admin not found',
            success: false
            });
        }

        const adminName = admin.firstName + " " + admin.lastName;
      const auction = await prisma.auction.update({
        where: {
          id: auctionsId
        },
        data: {
            adminId: adminId,
            adminName: adminName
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