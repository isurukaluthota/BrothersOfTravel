import { put } from '@vercel/blob'

export async function uploadImage(file: File, folder: string = 'images'): Promise<string> {
  const timestamp = Date.now()
  const sanitized = file.name.replace(/[^a-zA-Z0-9.-]/g, '_')
  const filename = `${folder}/${timestamp}_${sanitized}`

  const blob = await put(filename, file, {
    access: 'public',
  })

  return blob.url
}

export async function uploadImages(files: File[], folder: string = 'images'): Promise<string[]> {
  const uploads = files.map((file) => uploadImage(file, folder))
  return Promise.all(uploads)
}
