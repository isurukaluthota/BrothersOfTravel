import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getAdminFromCookie } from '@/lib/auth'

interface Params {
  params: Promise<{ id: string }>
}

export async function PUT(_req: NextRequest, { params }: Params) {
  const { id } = await params
  const admin = await getAdminFromCookie()
  if (!admin) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 })

  try {
    const review = await prisma.review.update({ where: { id }, data: { isApproved: true } })
    return NextResponse.json({ success: true, data: review })
  } catch {
    return NextResponse.json({ success: false, error: 'Failed to approve review' }, { status: 500 })
  }
}
