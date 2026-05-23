import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getAdminFromCookie } from '@/lib/auth'
import { createPlaceSchema } from '@/lib/validations/place'

export async function GET() {
  try {
    const places = await prisma.travelPlace.findMany({ orderBy: { createdAt: 'desc' } })
    return NextResponse.json({ success: true, data: places })
  } catch {
    return NextResponse.json({ success: false, error: 'Failed to fetch places' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  const admin = await getAdminFromCookie()
  if (!admin) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 })

  try {
    const body = await request.json()
    const parsed = createPlaceSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json({ success: false, error: parsed.error.flatten().fieldErrors }, { status: 400 })
    }
    const place = await prisma.travelPlace.create({ data: parsed.data })
    return NextResponse.json({ success: true, data: place }, { status: 201 })
  } catch {
    return NextResponse.json({ success: false, error: 'Failed to create place' }, { status: 500 })
  }
}
