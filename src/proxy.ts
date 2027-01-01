import { type NextRequest, NextResponse } from 'next/server';

export function proxy(request: NextRequest): NextResponse {
  // 303 turns a form that was sent after logging out into a normal page visit.
  return NextResponse.redirect(new URL('/sign-in', request.url), 303);
}

// Runs only for pages, and only after logging out. Next.js needs plain values here,
// so the cookie name repeats SIGNED_OUT_COOKIE.
export const config = {
  matcher: [
    {
      source: '/((?!sign-in|_next/|.*\\..*).*)',
      has: [{ type: 'cookie', key: 'signed_out' }],
    },
  ],
};
