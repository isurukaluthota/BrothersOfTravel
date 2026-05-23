'use client'

import { useState, useEffect, useCallback } from 'react'
import type { Review } from '@prisma/client'
import { Check, Trash2, Star, User, Image as ImageIcon } from 'lucide-react'
import Image from 'next/image'

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<'all' | 'pending' | 'approved'>('all')

  const fetchReviews = useCallback(async () => {
    setLoading(true)
    const res = await fetch('/api/reviews')
    const json = await res.json()
    setReviews(json.data ?? [])
    setLoading(false)
  }, [])

  useEffect(() => { fetchReviews() }, [fetchReviews])

  async function handleApprove(id: string) {
    await fetch(`/api/reviews/${id}/approve`, { method: 'PUT' })
    fetchReviews()
  }

  async function handleDelete(id: string) {
    if (!confirm('Delete this review?')) return
    await fetch(`/api/reviews/${id}`, { method: 'DELETE' })
    fetchReviews()
  }

  const filtered = reviews.filter((r) => {
    if (filter === 'pending') return !r.isApproved
    if (filter === 'approved') return r.isApproved
    return true
  })

  const pendingCount = reviews.filter((r) => !r.isApproved).length

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Reviews</h1>
          <p className="text-gray-500 mt-1">
            {pendingCount > 0
              ? `${pendingCount} review${pendingCount !== 1 ? 's' : ''} pending approval`
              : 'All reviews are up to date'}
          </p>
        </div>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 mb-6">
        {(['all', 'pending', 'approved'] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-colors ${
              filter === f ? 'bg-brand-700 text-white' : 'bg-white border border-gray-200 text-gray-600 hover:border-brand-300'
            }`}
          >
            {f} {f === 'pending' && pendingCount > 0 && `(${pendingCount})`}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="text-center py-16 text-gray-400">Loading...</div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-16 text-gray-400">No reviews in this category.</div>
      ) : (
        <div className="space-y-4">
          {filtered.map((review) => (
            <div
              key={review.id}
              className={`bg-white border rounded-xl p-6 ${
                !review.isApproved ? 'border-yellow-200 bg-yellow-50/30' : 'border-gray-200'
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4 flex-1 min-w-0">
                  <div className="w-10 h-10 rounded-full bg-brand-100 flex items-center justify-center shrink-0">
                    <User className="w-5 h-5 text-brand-600" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-3 flex-wrap mb-1">
                      <p className="font-semibold text-gray-900">{review.authorName}</p>
                      <div className="flex gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} />
                        ))}
                      </div>
                      {!review.isApproved && (
                        <span className="badge bg-yellow-100 text-yellow-700 text-xs">Pending</span>
                      )}
                      {review.isApproved && (
                        <span className="badge bg-green-100 text-green-700 text-xs">Approved</span>
                      )}
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed">{review.comment}</p>
                    <p className="text-gray-400 text-xs mt-2">
                      {new Date(review.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                    </p>

                    {review.photoUrls.length > 0 && (
                      <div className="flex gap-2 mt-3 flex-wrap">
                        <ImageIcon className="w-4 h-4 text-gray-400 self-center" />
                        {review.photoUrls.map((url, i) => (
                          <div key={i} className="relative w-16 h-16 rounded-lg overflow-hidden border border-gray-200">
                            <Image src={url} alt={`Review ${i + 1}`} fill className="object-cover" sizes="64px" />
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex gap-2 shrink-0">
                  {!review.isApproved && (
                    <button
                      onClick={() => handleApprove(review.id)}
                      className="flex items-center gap-1.5 px-3 py-2 bg-green-50 text-green-700 hover:bg-green-100 rounded-lg text-sm font-medium transition-colors"
                    >
                      <Check className="w-4 h-4" />
                      Approve
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(review.id)}
                    className="flex items-center gap-1.5 px-3 py-2 bg-red-50 text-red-700 hover:bg-red-100 rounded-lg text-sm font-medium transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
