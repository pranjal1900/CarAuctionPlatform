import { NextResponse } from 'next/server';
import prisma from '@/db';

export const dynamic = 'force-dynamic';


export async function GET(req: Request , { params }: { params: { id: string } }) {
    try {
      
      const {id} = params;

      const user = await prisma.user.findUnique({
        where: {
          id
        }
      });
  
    
      return NextResponse.json({
        user,
        success: true,
      });
  
    } catch (error) {
  
      return NextResponse.json(
        { error: 'An unexpected error occurred', success: false },
        { status: 500 }
      );
  
    }
}

export async function POST(req: Request , { params }: { params: { id: string } }) {
  try {
    
    const {id} = params;
    const data = await req.json();
    const user = await prisma.user.update({
      where: {
        id
      },
      data: {
        ...data
      }
    });

    return NextResponse.json({
      user,
      success: true,
    });

  } catch (error) {

    return NextResponse.json(
      { error: 'An unexpected error occurred', success: false },
      { status: 500 }
    );

  }
}