import { NextRequest, NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import { prisma } from '@/lib/prisma'
import { signToken, createAuthCookie } from '@/lib/auth'
import { loginSchema } from '@/lib/validations/review'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const parsed = loginSchema.safeParse(body)

    if (!parsed.success) {
      return NextResponse.json({ success: false, error: 'Invalid input' }, { status: 400 })
    }

    const { username, password } = parsed.data

    const admin = await prisma.admin.findUnique({ where: { username } })

    if (!admin) {
      return NextResponse.json({ success: false, error: 'Invalid credentials' }, { status: 401 })
    }

    const passwordMatch = await bcrypt.compare(password, admin.password)

    if (!passwordMatch) {
      return NextResponse.json({ success: false, error: 'Invalid credentials' }, { status: 401 })
    }

    const token = signToken({ adminId: admin.id, username: admin.username })
    const cookie = createAuthCookie(token)

    const response = NextResponse.json({ success: true, data: { username: admin.username } })
    response.headers.set('Set-Cookie', cookie)

    return response
  } catch {
    return NextResponse.json({ success: false, error: 'Login failed' }, { status: 500 })
  }
}
