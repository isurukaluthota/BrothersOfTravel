import { NextRequest, NextResponse } from 'next/server'
import { put } from '@vercel/blob'

// Public upload for review photos — no auth required, but limited to reviews folder
export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get('file') as File | null

    if (!file) {
      return NextResponse.json({ success: false, error: 'No file provided' }, { status: 400 })
    }

    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp']
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json({ success: false, error: 'Invalid file type' }, { status: 400 })
    }

    const maxSize = 3 * 1024 * 1024 // 3MB for public
    if (file.size > maxSize) {
      return NextResponse.json({ success: false, error: 'File too large (max 3MB)' }, { status: 400 })
    }

    const timestamp = Date.now()
    const sanitized = file.name.replace(/[^a-zA-Z0-9.-]/g, '_')
    const filename = `reviews/${timestamp}_${sanitized}`

    const blob = await put(filename, file, { access: 'public' })

    return NextResponse.json({ success: true, data: { url: blob.url } })
  } catch {
    return NextResponse.json({ success: false, error: 'Upload failed' }, { status: 500 })
  }
}
