import Image from 'next/image'
import type { Review } from '@prisma/client'
import StarRating from '@/components/ui/StarRating'
import { User } from 'lucide-react'

interface ReviewCardProps {
  review: Review
}

export default function ReviewCard({ review }: ReviewCardProps) {
  return (
    <article className="card p-6 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-brand-100 flex items-center justify-center">
            <User className="w-5 h-5 text-brand-600" />
          </div>
          <div>
            <p className="font-semibold text-gray-900 text-sm">{review.authorName}</p>
            <p className="text-xs text-gray-400">
              {new Date(review.createdAt).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
              })}
            </p>
          </div>
        </div>
        <StarRating rating={review.rating} size="sm" />
      </div>

      <p className="text-gray-600 text-sm leading-relaxed line-clamp-4">&ldquo;{review.comment}&rdquo;</p>

      {review.photoUrls.length > 0 && (
        <div className="flex gap-2 flex-wrap">
          {review.photoUrls.slice(0, 3).map((url, i) => (
            <div key={i} className="relative w-16 h-16 rounded-lg overflow-hidden">
              <Image
                src={url}
                alt={`Review photo ${i + 1} by ${review.authorName}`}
                fill
                className="object-cover"
                sizes="64px"
              />
            </div>
          ))}
          {review.photoUrls.length > 3 && (
            <div className="w-16 h-16 rounded-lg bg-gray-100 flex items-center justify-center text-xs text-gray-500 font-semibold">
              +{review.photoUrls.length - 3}
            </div>
          )}
        </div>
      )}
    </article>
  )
}
