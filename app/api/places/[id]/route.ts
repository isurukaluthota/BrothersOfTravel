import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getAdminFromCookie } from '@/lib/auth'
import { updatePlaceSchema } from '@/lib/validations/place'

interface Params {
  params: Promise<{ id: string }>
}

export async function GET(_req: NextRequest, { params }: Params) {
  const { id } = await params
  try {
    const place = await prisma.travelPlace.findUnique({ where: { id } })
    if (!place) return NextResponse.json({ success: false, error: 'Not found' }, { status: 404 })
    return NextResponse.json({ success: true, data: place })
  } catch {
    return NextResponse.json({ success: false, error: 'Failed to fetch place' }, { status: 500 })
  }
}

export async function PUT(request: NextRequest, { params }: Params) {
  const { id } = await params
  const admin = await getAdminFromCookie()
  if (!admin) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 })

  try {
    const body = await request.json()
    const parsed = updatePlaceSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json({ success: false, error: parsed.error.flatten().fieldErrors }, { status: 400 })
    }
    const place = await prisma.travelPlace.update({ where: { id }, data: parsed.data })
    return NextResponse.json({ success: true, data: place })
  } catch {
    return NextResponse.json({ success: false, error: 'Failed to update place' }, { status: 500 })
  }
}

export async function DELETE(_req: NextRequest, { params }: Params) {
  const { id } = await params
  const admin = await getAdminFromCookie()
  if (!admin) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 })

  try {
    await prisma.travelPlace.delete({ where: { id } })
    return NextResponse.json({ success: true, data: null })
  } catch {
    return NextResponse.json({ success: false, error: 'Failed to delete place' }, { status: 500 })
  }
}
