import { NextResponse } from 'next/server';

export async function POST() {
    const response = NextResponse.json({ success: true });
    // Delete the cookie by setting it with maxAge 0
    response.cookies.set('auth_token', '', { maxAge: 0, path: '/' });
    return response;
}
