// app/api/user/login/route.ts
import { NextResponse } from 'next/server';
import { adminLogin } from '@/actions/admin/auth/action';
import prisma from '@/db';

export const dynamic = 'force-dynamic';


// POST request handler
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, password } = body;

    if (!email || !password) {
      return NextResponse.json({ error: 'Email and password are required' }, { status: 400 });
    }

    const isEmail = await prisma.info.findMany({
      where: {
        id: "1",
        adminEmails: {
          has: email
        }
      }
    });
    
    console.log(isEmail);
    
    if (isEmail.length === 0) {
      return NextResponse.json({
        success: false,
        message: "user not verified yet"
      });
    }

    const result = await adminLogin({ email, password });

    if (result.error) {
      return NextResponse.json({ success: false,
        message: "user not verified yet"
       });
    }

    const headers = new Headers();
    if (result.headers && result.headers['Set-Cookie']) {
      headers.append('Set-Cookie', result.headers['Set-Cookie']);
    }

    return NextResponse.json(
      {
        success: true,
        id: result.id,
        email: result.email,
        role: result.role,
        name: result.name,
      },
      { headers }
    );
  } catch (error) {
    console.error('Login Error:', error);
    return NextResponse.json({ error: 'An internal server error occurred' }, { status: 500 });
  }
}
