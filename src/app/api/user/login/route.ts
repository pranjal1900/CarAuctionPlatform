// app/api/user/login/route.ts
import { NextResponse } from 'next/server';
import { login } from '@/actions/auth/action'; // Adjust your path accordingly

export const dynamic = 'force-dynamic';

// POST request handler
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, password } = body;

    // Validate email and password
    if (!email || !password) {
      return NextResponse.json({ error: 'Email and password are required' }, { status: 400 });
    }

    // Call login function (adjust your login logic as necessary)
    const result = await login({ email, password });

    // Handle login errors
    if (result.error) {
      return NextResponse.json({ error: result.error }, { status: 401 });
    }

    // Set cookies if any
    const headers = new Headers();
    if (result.headers && result.headers['Set-Cookie']) {
      headers.append('Set-Cookie', result.headers['Set-Cookie']);
    }

    // Return successful response with user details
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
