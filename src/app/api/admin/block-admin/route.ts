// app/api/user/login/route.ts
import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/db';
import { verifyJWTToken } from '@/actions/admin/auth/action';
import { AdminRole } from '@prisma/client';

export const dynamic = 'force-dynamic';


// POST request handler
export async function POST(request: NextRequest) {



  try {

    const {cookies} = request;
    const authHeader = cookies.get("token");  

    if (!authHeader) {
      return NextResponse.json(
        { message: "Authorization header missing or malformed" },
        { status: 401 }
      );
    }
    const user = await verifyJWTToken(authHeader.value);
    console.log(user);
    if (!user) {
      return NextResponse.json({ message: "Invalid token" }, { status: 401 });
    }
    if(user.role !== AdminRole.SUPER_ADMIN) {
        return NextResponse.json({ 
            success: false,
            message: "You are not authorized to perform this action" });
    }

    const body = await request.json();
    const { email } = body;

    if (!email) {
      return NextResponse.json({ error: 'Email and password are required' }, { status: 400 });
    }

    const isEmail = await prisma.info.findUnique({
      where: {
        id: "1",
      }
    });
    
    console.log(isEmail);
    
    const updatedAdminEmails = isEmail.adminEmails.filter((adminEmail: string) => adminEmail !== email);

    await prisma.info.update({
      where: {
        id: "1"
      },
      data: {
        adminEmails: {
          set: updatedAdminEmails
        }
      }
    });

    await prisma.admin.update({
      where: {
        email: email
      },
      data: {
        isBlocked:true
      }
    })

    return NextResponse.json({
      success: true,
      message: "Email removed from adminEmails"
    });

    
  } catch (error) {
    console.error('Login Error:', error);
    return NextResponse.json({ error: 'An internal server error occurred' }, { status: 500 });
  }
}
