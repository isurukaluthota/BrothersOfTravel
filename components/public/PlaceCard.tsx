import Image from 'next/image'
import { MapPin } from 'lucide-react'
import type { TravelPlace } from '@prisma/client'

interface PlaceCardProps {
  place: TravelPlace
  compact?: boolean
}

export default function PlaceCard({ place, compact }: PlaceCardProps) {
  return (
    <article className={`card group`}>
      <div className={`relative ${compact ? 'h-40' : 'h-56'} overflow-hidden`}>
        {place.imageUrl ? (
          <Image
            src={place.imageUrl}
            alt={`${place.name} — travel destination in Sri Lanka`}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-earth-200 to-brand-200 flex items-center justify-center">
            <MapPin className="w-10 h-10 text-earth-500" />
          </div>
        )}
        {place.isPopular && (
          <div className="absolute top-3 left-3 bg-brand-600 text-white text-xs font-bold px-2 py-1 rounded-full">
            Popular
          </div>
        )}
        {place.category && (
          <div className="absolute top-3 right-3 bg-black/50 text-white text-xs px-2 py-1 rounded-full backdrop-blur-sm">
            {place.category}
          </div>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-bold text-gray-900 mb-1 line-clamp-1">{place.name}</h3>
        {!compact && (
          <p className="text-gray-500 text-sm line-clamp-3 leading-relaxed">{place.description}</p>
        )}
      </div>
    </article>
  )
}
