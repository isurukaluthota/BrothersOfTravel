'use client'

import { useState, useEffect, useCallback } from 'react'
import type { TaxiRoute } from '@prisma/client'
import { Plus, Pencil, Trash2 } from 'lucide-react'
import AdminTaxiForm from '@/components/admin/AdminTaxiForm'

export default function AdminTaxiPage() {
  const [routes, setRoutes] = useState<TaxiRoute[]>([])
  const [loading, setLoading] = useState(true)
  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState<TaxiRoute | null>(null)

  const fetchRoutes = useCallback(async () => {
    setLoading(true)
    const res = await fetch('/api/taxi')
    const json = await res.json()
    setRoutes(json.data ?? [])
    setLoading(false)
  }, [])

  useEffect(() => { fetchRoutes() }, [fetchRoutes])

  async function handleDelete(id: string) {
    if (!confirm('Delete this route?')) return
    await fetch(`/api/taxi/${id}`, { method: 'DELETE' })
    fetchRoutes()
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Taxi Routes</h1>
          <p className="text-gray-500 mt-1">Manage airport transfer routes and pricing</p>
        </div>
        <button onClick={() => { setEditing(null); setFormOpen(true) }} className="btn-primary flex items-center gap-2">
          <Plus className="w-4 h-4" /> New Route
        </button>
      </div>

      {formOpen && (
        <div className="mb-8">
          <AdminTaxiForm
            initial={editing}
            onSuccess={() => { setFormOpen(false); setEditing(null); fetchRoutes() }}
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
                <th className="text-left px-6 py-4 font-semibold text-gray-700">From</th>
                <th className="text-left px-6 py-4 font-semibold text-gray-700">To</th>
                <th className="text-left px-6 py-4 font-semibold text-gray-700">Vehicle</th>
                <th className="text-left px-6 py-4 font-semibold text-gray-700">Price (LKR)</th>
                <th className="text-right px-6 py-4 font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {routes.length === 0 ? (
                <tr><td colSpan={5} className="text-center py-16 text-gray-400">No routes yet.</td></tr>
              ) : (
                routes.map((route, i) => (
                  <tr key={route.id} className={`border-t border-gray-100 ${i % 2 === 0 ? '' : 'bg-gray-50/50'}`}>
                    <td className="px-6 py-4 text-gray-700">{route.from}</td>
                    <td className="px-6 py-4 font-medium text-gray-900">{route.to}</td>
                    <td className="px-6 py-4"><span className="badge bg-blue-100 text-blue-700 text-xs">{route.vehicleType}</span></td>
                    <td className="px-6 py-4 font-bold text-brand-700">{Number(route.price).toLocaleString()}</td>
                    <td className="px-6 py-4 text-right flex justify-end gap-2">
                      <button onClick={() => { setEditing(route); setFormOpen(true) }}
                        className="p-2 text-gray-400 hover:text-brand-600 hover:bg-brand-50 rounded-lg transition-colors">
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleDelete(route.id)}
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
