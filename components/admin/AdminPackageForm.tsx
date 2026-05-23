'use client'

import { useState } from 'react'
import type { TravelPackage } from '@prisma/client'
import { X, Upload } from 'lucide-react'

interface AdminPackageFormProps {
  initial: TravelPackage | null
  onSuccess: () => void
  onCancel: () => void
}

export default function AdminPackageForm({ initial, onSuccess, onCancel }: AdminPackageFormProps) {
  const [title, setTitle] = useState(initial?.title ?? '')
  const [description, setDescription] = useState(initial?.description ?? '')
  const [price, setPrice] = useState(initial ? Number(initial.price).toString() : '')
  const [duration, setDuration] = useState(initial?.duration ?? '')
  const [destinations, setDestinations] = useState(initial?.destinations.join('\n') ?? '')
  const [inclusions, setInclusions] = useState(initial?.inclusions.join('\n') ?? '')
  const [imageUrl, setImageUrl] = useState(initial?.imageUrl ?? '')
  const [whatsappNumber, setWhatsappNumber] = useState(initial?.whatsappNumber ?? '')
  const [isActive, setIsActive] = useState(initial?.isActive ?? true)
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
    } catch {
      setError('Image upload failed')
    } finally {
      setUploading(false)
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setSaving(true)

    try {
      const body = {
        title,
        description,
        price: parseFloat(price),
        duration,
        destinations: destinations.split('\n').map((d) => d.trim()).filter(Boolean),
        inclusions: inclusions.split('\n').map((i) => i.trim()).filter(Boolean),
        imageUrl: imageUrl || undefined,
        whatsappNumber,
        isActive,
      }

      const url = initial ? `/api/packages/${initial.id}` : '/api/packages'
      const method = initial ? 'PUT' : 'POST'

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      const json = await res.json()

      if (json.success) {
        onSuccess()
      } else {
        setError(typeof json.error === 'string' ? json.error : 'Save failed. Check your input.')
      }
    } catch {
      setError('Something went wrong.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-900">
          {initial ? 'Edit Package' : 'New Package'}
        </h2>
        <button onClick={onCancel} className="p-2 text-gray-400 hover:text-gray-600">
          <X className="w-5 h-5" />
        </button>
      </div>

      {error && (
        <div className="bg-red-50 text-red-700 border border-red-200 rounded-lg p-3 text-sm mb-5">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
          <input required value={title} onChange={(e) => setTitle(e.target.value)}
            className="input w-full" placeholder="5 Days Sri Lanka Highlights" />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
          <textarea required rows={3} value={description} onChange={(e) => setDescription(e.target.value)}
            className="input w-full resize-none" placeholder="Explore the best of Sri Lanka..." />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Price (LKR) *</label>
          <input required type="number" min={0} value={price} onChange={(e) => setPrice(e.target.value)}
            className="input w-full" placeholder="45000" />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Duration *</label>
          <input required value={duration} onChange={(e) => setDuration(e.target.value)}
            className="input w-full" placeholder="5 Days / 4 Nights" />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Destinations (one per line) *</label>
          <textarea required rows={4} value={destinations} onChange={(e) => setDestinations(e.target.value)}
            className="input w-full resize-none" placeholder="Colombo&#10;Kandy&#10;Ella" />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Inclusions (one per line) *</label>
          <textarea required rows={4} value={inclusions} onChange={(e) => setInclusions(e.target.value)}
            className="input w-full resize-none" placeholder="Airport pickup&#10;Hotel accommodation&#10;Breakfast" />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">WhatsApp Number *</label>
          <input required value={whatsappNumber} onChange={(e) => setWhatsappNumber(e.target.value)}
            className="input w-full" placeholder="+94XXXXXXXXX" />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Package Image</label>
          <div className="flex gap-3 items-center">
            <label className="cursor-pointer flex items-center gap-2 px-4 py-2.5 border border-gray-300 rounded-lg text-sm text-gray-600 hover:border-brand-400 hover:text-brand-600 transition-colors">
              <Upload className="w-4 h-4" />
              {uploading ? 'Uploading...' : 'Upload Image'}
              <input type="file" accept="image/*" className="hidden"
                onChange={(e) => { const f = e.target.files?.[0]; if (f) handleImageUpload(f) }} />
            </label>
            {imageUrl && (
              <span className="text-xs text-green-600 font-medium">✓ Uploaded</span>
            )}
          </div>
          {imageUrl && (
            <input value={imageUrl} onChange={(e) => setImageUrl(e.target.value)}
              className="input w-full mt-2 text-xs" placeholder="Or paste image URL..." />
          )}
          {!imageUrl && (
            <input value={imageUrl} onChange={(e) => setImageUrl(e.target.value)}
              className="input w-full mt-2 text-xs" placeholder="Or paste image URL..." />
          )}
        </div>

        <div className="md:col-span-2 flex items-center gap-3">
          <input type="checkbox" id="isActive" checked={isActive} onChange={(e) => setIsActive(e.target.checked)}
            className="w-4 h-4 accent-brand-600" />
          <label htmlFor="isActive" className="text-sm font-medium text-gray-700">
            Active (visible on public website)
          </label>
        </div>

        <div className="md:col-span-2 flex justify-end gap-3">
          <button type="button" onClick={onCancel} className="btn-secondary">Cancel</button>
          <button type="submit" disabled={saving || uploading} className="btn-primary disabled:opacity-60">
            {saving ? 'Saving...' : initial ? 'Update Package' : 'Create Package'}
          </button>
        </div>
      </form>
    </div>
  )
}
