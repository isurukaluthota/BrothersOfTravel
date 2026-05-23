import { NextRequest, NextResponse } from 'next/server'

/**
 * Decode a JWT payload without verifying the signature.
 * Edge Runtime safe — uses only atob() and JSON.parse().
 * Full signature verification happens in API routes (Node.js runtime).
 */
function isTokenValid(token: string): boolean {
  try {
    const parts = token.split('.')
    if (parts.length !== 3) return false
    const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/')
    const payload = JSON.parse(atob(base64))
    if (payload.exp && Date.now() / 1000 > payload.exp) return false
    return typeof payload.adminId === 'string'
  } catch {
    return false
  }
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Protect all /admin routes except /admin/login
  if (pathname.startsWith('/admin') && pathname !== '/admin/login') {
    const token = request.cookies.get('admin_token')?.value

    if (!token || !isTokenValid(token)) {
      return NextResponse.redirect(new URL('/admin/login', request.url))
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/admin/:path*'],
}
