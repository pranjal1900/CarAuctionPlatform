// app/api/seller/auction/route.ts
import { UserType } from '@/types';
import { NextResponse } from 'next/server';
import prisma from '@/db';

export const dynamic = 'force-dynamic';


export async function GET(req: Request) {
    try {
  
      // Fetch users where isVerified is false
      const privateUsers = await prisma.user.findMany({
        where: {
          isVerified: false,
          type: 'private-user',  // Filtering by type 'private-user'
        }
      });
  
      const businessUsers = await prisma.user.findMany({
        where: {
          isVerified: false,
          type: 'business-user',  // Filtering by type 'business-user'
        }
      });
  
      // Log both arrays
      console.log('Private Users:', privateUsers);
      console.log('Business Users:', businessUsers);
  
      return NextResponse.json({
        privateUsers: privateUsers,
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
  

export async function POST(req: Request) {
    try {
        const { email, adminEmail } = await req.json();

        // Update the user verification status

        const admin = await prisma.admin.findUnique({
            where: {
                email: adminEmail,
            },
        });

        const user = await prisma.user.update({
            where: {
                email,
            },
            data: {
                isVerified: true,
                adminId: admin.id,
                adminName: `${admin.firstName} ${admin.lastName}`,
                adminEmail: admin.email,
            },
        });

        console.log(user);

        return NextResponse.json({
            success: true,
        });

    } catch (error) {
        console.error(error); // Logging the error for debugging

        return NextResponse.json(
            { error: 'An unexpected error occurred', success: false },
            { status: 500 }
        );
    }
}
