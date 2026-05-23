'use client'

import { useState } from 'react'
import type { TaxiRoute } from '@prisma/client'
import { X } from 'lucide-react'

interface AdminTaxiFormProps {
  initial: TaxiRoute | null
  onSuccess: () => void
  onCancel: () => void
}

const vehicleTypes = ['Car', 'Van', 'Mini Bus', 'Tuk Tuk', 'SUV']

export default function AdminTaxiForm({ initial, onSuccess, onCancel }: AdminTaxiFormProps) {
  const [from, setFrom] = useState(initial?.from ?? 'Airport')
  const [to, setTo] = useState(initial?.to ?? '')
  const [price, setPrice] = useState(initial ? Number(initial.price).toString() : '')
  const [vehicleType, setVehicleType] = useState(initial?.vehicleType ?? 'Car')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setSaving(true)
    try {
      const body = { from, to, price: parseFloat(price), vehicleType }
      const url = initial ? `/api/taxi/${initial.id}` : '/api/taxi'
      const method = initial ? 'PUT' : 'POST'
      const res = await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
      const json = await res.json()
      if (json.success) onSuccess()
      else setError(typeof json.error === 'string' ? json.error : 'Save failed')
    } catch { setError('Something went wrong.') } finally { setSaving(false) }
  }

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm max-w-xl">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-900">{initial ? 'Edit Route' : 'New Route'}</h2>
        <button onClick={onCancel} className="p-2 text-gray-400 hover:text-gray-600"><X className="w-5 h-5" /></button>
      </div>
      {error && <div className="bg-red-50 text-red-700 border border-red-200 rounded-lg p-3 text-sm mb-5">{error}</div>}
      <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">From *</label>
          <input required value={from} onChange={(e) => setFrom(e.target.value)} className="input w-full" placeholder="Airport" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">To *</label>
          <input required value={to} onChange={(e) => setTo(e.target.value)} className="input w-full" placeholder="Colombo" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Vehicle Type *</label>
          <select required value={vehicleType} onChange={(e) => setVehicleType(e.target.value)} className="input w-full">
            {vehicleTypes.map((v) => <option key={v} value={v}>{v}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Price (LKR) *</label>
          <input required type="number" min={0} value={price} onChange={(e) => setPrice(e.target.value)} className="input w-full" placeholder="3500" />
        </div>
        <div className="col-span-2 flex justify-end gap-3">
          <button type="button" onClick={onCancel} className="btn-secondary">Cancel</button>
          <button type="submit" disabled={saving} className="btn-primary disabled:opacity-60">
            {saving ? 'Saving...' : initial ? 'Update Route' : 'Create Route'}
          </button>
        </div>
      </form>
    </div>
  )
}
