import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
    const token = request.cookies.get('token')?.value;
    const { pathname } = request.nextUrl;

    // Protected routes — require auth
    const protectedPaths = ['/dashboard', '/profile', '/alerts', '/admin'];
    const isProtected = protectedPaths.some(p => pathname.startsWith(p));

    if (isProtected && !token) {
        return NextResponse.redirect(new URL('/login', request.url));
    }

    // Auth pages — redirect if already logged in
    const authPaths = ['/login', '/signup'];
    const isAuthPage = authPaths.some(p => pathname.startsWith(p));

    if (isAuthPage && token) {
        return NextResponse.redirect(new URL('/dashboard', request.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/dashboard/:path*', '/profile/:path*', '/alerts/:path*', '/admin/:path*', '/login', '/signup'],
};
