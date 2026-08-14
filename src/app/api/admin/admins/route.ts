import { NextResponse } from 'next/server';
import prisma from '@/db';
import { AdminRole } from '@prisma/client';

export const dynamic = 'force-dynamic';


export async function GET() {
    try {
  
      const admins = await prisma.admin.findMany({
        where:{
          role: AdminRole.ADMIN
        }
      });
  
      return NextResponse.json({
        admins: admins,
        success: true,
      });
  
    } catch (error) {
  
      return NextResponse.json(
        { error: 'An unexpected error occurred', success: false },
        { status: 500 }
      );
  
    }
}
  