import { NextResponse } from 'next/server';
import prisma from '@/db';

export const dynamic = 'force-dynamic';


export async function GET(req: Request) {
    try {
  
      const businessUsers = await prisma.user.findMany({
        where: {
          type: 'business-user',  // Filtering by type 'business-user'
        }
      });
  
    
      return NextResponse.json({
        businessUsers: businessUsers,
        success: true,
      });
  
    } catch (error) {
  
      return NextResponse.json(
        { error: 'An unexpected error occurred', success: false },
        { status: 500 }
      );
  
    }
  }
  