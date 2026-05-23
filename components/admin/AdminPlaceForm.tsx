'use client'

import { useState } from 'react'
import type { TravelPlace } from '@prisma/client'
import { X, Upload } from 'lucide-react'

interface AdminPlaceFormProps {
  initial: TravelPlace | null
  onSuccess: () => void
  onCancel: () => void
}

export default function AdminPlaceForm({ initial, onSuccess, onCancel }: AdminPlaceFormProps) {
  const [name, setName] = useState(initial?.name ?? '')
  const [description, setDescription] = useState(initial?.description ?? '')
  const [imageUrl, setImageUrl] = useState(initial?.imageUrl ?? '')
  const [isPopular, setIsPopular] = useState(initial?.isPopular ?? false)
  const [category, setCategory] = useState(initial?.category ?? '')
  const [uploading, setUploading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  async function handleImageUpload(file: File) {
    setUploading(true)
    try {
      const formData = new FormData()
      formData.append('file', file)
      const res = await fetch('/api/upload', { method: 'POST', body: formData })
      const json = await res.json()
      if (json.success) setImageUrl(json.data.url)
      else setError('Image upload failed')
    } catch { setError('Image upload failed') } finally { setUploading(false) }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setSaving(true)
    try {
      const body = { name, description, imageUrl: imageUrl || undefined, isPopular, category: category || undefined }
      const url = initial ? `/api/places/${initial.id}` : '/api/places'
      const method = initial ? 'PUT' : 'POST'
      const res = await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
      const json = await res.json()
      if (json.success) onSuccess()
      else setError(typeof json.error === 'string' ? json.error : 'Save failed')
    } catch { setError('Something went wrong.') } finally { setSaving(false) }
  }

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-900">{initial ? 'Edit Place' : 'New Place'}</h2>
        <button onClick={onCancel} className="p-2 text-gray-400 hover:text-gray-600"><X className="w-5 h-5" /></button>
      </div>
      {error && <div className="bg-red-50 text-red-700 border border-red-200 rounded-lg p-3 text-sm mb-5">{error}</div>}
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Name *</label>
          <input required value={name} onChange={(e) => setName(e.target.value)} className="input w-full" placeholder="Sigiriya Rock Fortress" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
          <input value={category} onChange={(e) => setCategory(e.target.value)} className="input w-full" placeholder="Heritage, Nature, Beach..." />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
          <textarea required rows={4} value={description} onChange={(e) => setDescription(e.target.value)}
            className="input w-full resize-none" placeholder="Describe this destination..." />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Image</label>
          <label className="cursor-pointer flex items-center gap-2 px-4 py-2.5 border border-gray-300 rounded-lg text-sm text-gray-600 hover:border-brand-400 w-fit">
            <Upload className="w-4 h-4" />
            {uploading ? 'Uploading...' : 'Upload Image'}
            <input type="file" accept="image/*" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) handleImageUpload(f) }} />
          </label>
          <input value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} className="input w-full mt-2 text-xs" placeholder="Or paste image URL..." />
        </div>
        <div className="flex items-center gap-3 self-end">
          <input type="checkbox" id="isPopular" checked={isPopular} onChange={(e) => setIsPopular(e.target.checked)} className="w-4 h-4 accent-brand-600" />
          <label htmlFor="isPopular" className="text-sm font-medium text-gray-700">Mark as Popular Destination</label>
        </div>
        <div className="md:col-span-2 flex justify-end gap-3">
          <button type="button" onClick={onCancel} className="btn-secondary">Cancel</button>
          <button type="submit" disabled={saving || uploading} className="btn-primary disabled:opacity-60">
            {saving ? 'Saving...' : initial ? 'Update Place' : 'Create Place'}
          </button>
        </div>
      </form>
    </div>
  )
}
