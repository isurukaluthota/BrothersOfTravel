'use client'

import { useState, useEffect, useCallback } from 'react'
import type { TravelPackage } from '@prisma/client'
import { Plus, Pencil, Trash2, ToggleLeft, ToggleRight } from 'lucide-react'
import AdminPackageForm from '@/components/admin/AdminPackageForm'

export default function AdminPackagesPage() {
  const [packages, setPackages] = useState<TravelPackage[]>([])
  const [loading, setLoading] = useState(true)
  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState<TravelPackage | null>(null)

  const fetchPackages = useCallback(async () => {
    setLoading(true)
    const res = await fetch('/api/packages')
    const json = await res.json()
    setPackages(json.data ?? [])
    setLoading(false)
  }, [])

  useEffect(() => { fetchPackages() }, [fetchPackages])

  async function handleDelete(id: string) {
    if (!confirm('Are you sure you want to delete this package?')) return
    await fetch(`/api/packages/${id}`, { method: 'DELETE' })
    fetchPackages()
  }

  async function handleToggleActive(pkg: TravelPackage) {
    await fetch(`/api/packages/${pkg.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ isActive: !pkg.isActive }),
    })
    fetchPackages()
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Travel Packages</h1>
          <p className="text-gray-500 mt-1">Manage your travel packages</p>
        </div>
        <button
          onClick={() => { setEditing(null); setFormOpen(true) }}
          className="btn-primary flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          New Package
        </button>
      </div>

      {formOpen && (
        <div className="mb-8">
          <AdminPackageForm
            initial={editing}
            onSuccess={() => { setFormOpen(false); setEditing(null); fetchPackages() }}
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
                <th className="text-left px-6 py-4 font-semibold text-gray-700">Title</th>
                <th className="text-left px-6 py-4 font-semibold text-gray-700">Price</th>
                <th className="text-left px-6 py-4 font-semibold text-gray-700">Duration</th>
                <th className="text-left px-6 py-4 font-semibold text-gray-700">Status</th>
                <th className="text-right px-6 py-4 font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {packages.length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center py-16 text-gray-400">
                    No packages yet. Create your first one!
                  </td>
                </tr>
              ) : (
                packages.map((pkg, i) => (
                  <tr
                    key={pkg.id}
                    className={`border-t border-gray-100 ${i % 2 === 0 ? '' : 'bg-gray-50/50'}`}
                  >
                    <td className="px-6 py-4 font-medium text-gray-900 max-w-xs truncate">{pkg.title}</td>
                    <td className="px-6 py-4 text-gray-700">LKR {Number(pkg.price).toLocaleString()}</td>
                    <td className="px-6 py-4 text-gray-600">{pkg.duration}</td>
                    <td className="px-6 py-4">
                      <button onClick={() => handleToggleActive(pkg)} className="flex items-center gap-2">
                        {pkg.isActive ? (
                          <>
                            <ToggleRight className="w-5 h-5 text-green-500" />
                            <span className="text-green-600 text-xs font-medium">Active</span>
                          </>
                        ) : (
                          <>
                            <ToggleLeft className="w-5 h-5 text-gray-400" />
                            <span className="text-gray-400 text-xs font-medium">Inactive</span>
                          </>
                        )}
                      </button>
                    </td>
                    <td className="px-6 py-4 text-right flex justify-end gap-2">
                      <button
                        onClick={() => { setEditing(pkg); setFormOpen(true) }}
                        className="p-2 text-gray-400 hover:text-brand-600 hover:bg-brand-50 rounded-lg transition-colors"
                        title="Edit"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(pkg.id)}
                        className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="Delete"
                      >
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
