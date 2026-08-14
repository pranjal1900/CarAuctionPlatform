// app/api/user/login/route.ts
import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/db';
import { verifyJWTToken } from '@/actions/admin/auth/action';
import { AdminRole } from '@prisma/client';

export const dynamic = 'force-dynamic';

// POST request handler
export async function POST(request: NextRequest) {
  try {
    const { cookies } = request;
    const authHeader = cookies.get('token');

    if (!authHeader) {
      return NextResponse.json(
        { message: 'Authorization header missing or malformed' },
        { status: 401 }
      );
    }

    const user = await verifyJWTToken(authHeader.value);
    if (!user) {
      return NextResponse.json({ message: 'Invalid token' }, { status: 401 });
    }

    console.log('User:', user); 

    if (user.role !== AdminRole.SUPER_ADMIN) {
      return NextResponse.json({
        success: false,
        message: 'You are not authorized to perform this action',
      });
    }

    const body = await request.json();
    const { email } = body;

    if (!email) {
      return NextResponse.json(
        { error: 'Email is required' },
        { status: 400 }
      );
    }

    // Fetch current adminEmails
    const infoRecord = await prisma.info.findUnique({
      where: {
        id: '1',
      },
    });

    if (!infoRecord) {
      return NextResponse.json(
        { error: 'Info record not found' },
        { status: 404 }
      );
    }

    // Check if email already exists
    if (infoRecord.adminEmails.includes(email)) {
      return NextResponse.json(
        { error: 'Email already exists in adminEmails' },
        { status: 400 }
      );
    }

    // Push the new email into the adminEmails array
    const updatedAdminEmails = [...infoRecord.adminEmails, email];

    // Update the record in the database
    await prisma.info.update({
      where: {
        id: '1',
      },
      data: {
        adminEmails: updatedAdminEmails, // Update the array
      },
    });

    await prisma.admin.update({
        where: {
            email: email
        },
        data: {
            isBlocked:false
        }
    })

    return NextResponse.json({
      success: true,
      message: 'Email added to adminEmails',
    });
  } catch (error) {
    console.error('Error updating adminEmails:', error);
    return NextResponse.json(
      { error: 'An internal server error occurred' },
      { status: 500 }
    );
  }
}
