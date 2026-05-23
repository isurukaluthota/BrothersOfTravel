import type { Metadata } from 'next'
import { prisma } from '@/lib/prisma'
import ReviewCard from '@/components/public/ReviewCard'
import ReviewForm from '@/components/public/ReviewForm'
import { MessageSquare } from 'lucide-react'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Reviews',
  description:
    'Read genuine traveller reviews about Brothers of Travel. Share your own experience and help others discover the best of Sri Lanka.',
  openGraph: {
    title: 'Traveller Reviews | Brothers of Travel',
    description: 'Genuine traveller reviews of Brothers of Travel Sri Lanka.',
  },
}

async function getApprovedReviews() {
  return prisma.review.findMany({
    where: { isApproved: true },
    orderBy: { createdAt: 'desc' },
  })
}

export default async function ReviewsPage() {
  const reviews = await getApprovedReviews()

  const avgRating =
    reviews.length > 0
      ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)
      : null

  return (
    <>
      {/* Header */}
      <section className="bg-gradient-to-r from-brand-800 to-earth-800 py-24 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <MessageSquare className="w-12 h-12 mx-auto mb-4 text-brand-300" />
          <h1 className="text-5xl font-extrabold mb-4">Traveller Reviews</h1>
          {avgRating && (
            <p className="text-brand-100 text-lg">
              ⭐ {avgRating} average rating from {reviews.length} verified travellers
            </p>
          )}
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {reviews.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {reviews.map((review) => (
                <ReviewCard key={review.id} review={review} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 text-gray-500">
              <MessageSquare className="w-12 h-12 mx-auto mb-4 text-gray-300" />
              <p className="text-lg font-medium">No reviews yet</p>
              <p className="text-sm mt-2">Be the first to share your experience!</p>
            </div>
          )}
        </div>
      </section>

      {/* Submit Review */}
      <section className="py-16">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">Share Your Experience</h2>
            <p className="text-gray-600">
              Travelled with Brothers of Travel? We&apos;d love to hear your story!
            </p>
          </div>
          <ReviewForm />
        </div>
      </section>
    </>
  )
}
