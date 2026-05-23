'use client'

import { useState, useEffect, useCallback } from 'react'
import type { TravelPlace } from '@prisma/client'
import { Plus, Pencil, Trash2 } from 'lucide-react'
import AdminPlaceForm from '@/components/admin/AdminPlaceForm'

export default function AdminPlacesPage() {
  const [places, setPlaces] = useState<TravelPlace[]>([])
  const [loading, setLoading] = useState(true)
  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState<TravelPlace | null>(null)

  const fetchPlaces = useCallback(async () => {
    setLoading(true)
    const res = await fetch('/api/places')
    const json = await res.json()
    setPlaces(json.data ?? [])
    setLoading(false)
  }, [])

  useEffect(() => { fetchPlaces() }, [fetchPlaces])

  async function handleDelete(id: string) {
    if (!confirm('Delete this place?')) return
    await fetch(`/api/places/${id}`, { method: 'DELETE' })
    fetchPlaces()
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Travel Places</h1>
          <p className="text-gray-500 mt-1">Manage destinations and attractions</p>
        </div>
        <button onClick={() => { setEditing(null); setFormOpen(true) }} className="btn-primary flex items-center gap-2">
          <Plus className="w-4 h-4" /> New Place
        </button>
      </div>

      {formOpen && (
        <div className="mb-8">
          <AdminPlaceForm
            initial={editing}
            onSuccess={() => { setFormOpen(false); setEditing(null); fetchPlaces() }}
            onCancel={() => { setFormOpen(false); setEditing(null) }}
          />
        </div>
      )}

      {loading ? (
        <div className="text-center py-16 text-gray-400">Loading...</div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="text-left px-6 py-4 font-semibold text-gray-700">Name</th>
                <th className="text-left px-6 py-4 font-semibold text-gray-700">Category</th>
                <th className="text-left px-6 py-4 font-semibold text-gray-700">Popular</th>
                <th className="text-right px-6 py-4 font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {places.length === 0 ? (
                <tr><td colSpan={4} className="text-center py-16 text-gray-400">No places yet.</td></tr>
              ) : (
                places.map((place, i) => (
                  <tr key={place.id} className={`border-t border-gray-100 ${i % 2 === 0 ? '' : 'bg-gray-50/50'}`}>
                    <td className="px-6 py-4 font-medium text-gray-900">{place.name}</td>
                    <td className="px-6 py-4 text-gray-600">{place.category ?? '—'}</td>
                    <td className="px-6 py-4">
                      <span className={`badge text-xs ${place.isPopular ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                        {place.isPopular ? 'Yes' : 'No'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right flex justify-end gap-2">
                      <button onClick={() => { setEditing(place); setFormOpen(true) }}
                        className="p-2 text-gray-400 hover:text-brand-600 hover:bg-brand-50 rounded-lg transition-colors">
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleDelete(place.id)}
                        className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
