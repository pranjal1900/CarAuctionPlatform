import { NextResponse } from 'next/server';
import prisma from '@/db'; // Ensure Prisma is properly set up

export const dynamic = 'force-dynamic';


export async function GET() {
  try {
    const auctionData = await prisma.info.findUnique({
        where:{
            id:"1"
        }
    }); 
    return NextResponse.json(auctionData, { status: 200 });
  } catch (error) {
    return NextResponse.json({ message: 'Error fetching auction data', error }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const data = await req.json();

    const {
      auctionFee,
      equipment,
      color,
      gearType,
      fuel,
      city,
      genCondition
    } = data;

    const newAuction = await prisma.info.update({
        where:{
            id:"1"
        },
        data: {
            auctionFee,
            equipment,
            color,
            gearType,
            fuel,
            city,
            genCondition,
      },
    });

    return NextResponse.json({
        newAuction,
        success: true,
    },{ 
        status: 201
    });
    
  } catch (error) {
    return NextResponse.json({ message: 'Error creating auction', error }, { status: 500 });
  }
}
