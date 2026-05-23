import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getAdminFromCookie } from '@/lib/auth'
import { createTaxiRouteSchema } from '@/lib/validations/taxi'

export async function GET() {
  try {
    const routes = await prisma.taxiRoute.findMany({ orderBy: { vehicleType: 'asc' } })
    return NextResponse.json({ success: true, data: routes })
  } catch {
    return NextResponse.json({ success: false, error: 'Failed to fetch taxi routes' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  const admin = await getAdminFromCookie()
  if (!admin) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 })

  try {
    const body = await request.json()
    const parsed = createTaxiRouteSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json({ success: false, error: parsed.error.flatten().fieldErrors }, { status: 400 })
    }
    const route = await prisma.taxiRoute.create({ data: parsed.data })
    return NextResponse.json({ success: true, data: route }, { status: 201 })
  } catch {
    return NextResponse.json({ success: false, error: 'Failed to create taxi route' }, { status: 500 })
  }
}
