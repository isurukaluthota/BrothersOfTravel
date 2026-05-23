import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getAdminFromCookie } from '@/lib/auth'
import { createPackageSchema } from '@/lib/validations/package'

export async function GET() {
  try {
    const packages = await prisma.travelPackage.findMany({
      orderBy: { createdAt: 'desc' },
    })
    return NextResponse.json({ success: true, data: packages })
  } catch {
    return NextResponse.json({ success: false, error: 'Failed to fetch packages' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  const admin = await getAdminFromCookie()
  if (!admin) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const body = await request.json()
    const parsed = createPackageSchema.safeParse(body)

    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: parsed.error.flatten().fieldErrors },
        { status: 400 }
      )
    }

    const pkg = await prisma.travelPackage.create({ data: parsed.data })
    return NextResponse.json({ success: true, data: pkg }, { status: 201 })
  } catch {
    return NextResponse.json({ success: false, error: 'Failed to create package' }, { status: 500 })
  }
}
