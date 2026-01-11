import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;

    // Check if the path is in the admin area
    if (pathname.startsWith('/admin')) {
        // Exception: Allow access to login page
        if (pathname === '/admin/login') {
            return NextResponse.next();
        }

        const token = request.cookies.get('auth_token');

        // If no valid token found, redirect to login
        if (!token || token.value !== 'dummy-token') {
            const loginUrl = new URL('/admin/login', request.url);
            return NextResponse.redirect(loginUrl);
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/admin', '/admin/:path*'],
};
