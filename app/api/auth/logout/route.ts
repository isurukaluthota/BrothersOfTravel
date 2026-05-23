import { NextResponse } from 'next/server'
import { clearAuthCookie } from '@/lib/auth'

export async function POST() {
  const cookie = clearAuthCookie()
  const response = NextResponse.json({ success: true, data: null })
  response.headers.set('Set-Cookie', cookie)
  return response
}
