import Image from 'next/image'
import { MapPin, Clock, Check } from 'lucide-react'
import type { TravelPackage } from '@prisma/client'

interface PackageCardProps {
  package: TravelPackage
}

export default function PackageCard({ package: pkg }: PackageCardProps) {
  const waText = encodeURIComponent(`Hi, I'm interested in the ${pkg.title} package`)
  const waUrl = `https://wa.me/${pkg.whatsappNumber}?text=${waText}`

  return (
    <article className="card flex flex-col">
      <div className="relative h-52">
        {pkg.imageUrl ? (
          <Image
            src={pkg.imageUrl}
            alt={`${pkg.title} travel package`}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-brand-200 to-earth-300 flex items-center justify-center">
            <MapPin className="w-12 h-12 text-brand-500" />
          </div>
        )}
        <div className="absolute top-3 right-3 bg-brand-700 text-white text-sm font-bold px-3 py-1 rounded-full">
          LKR {Number(pkg.price).toLocaleString()}
        </div>
      </div>

      <div className="p-5 flex flex-col flex-1">
        <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2">{pkg.title}</h3>

        <div className="flex items-center gap-2 text-gray-500 text-sm mb-3">
          <Clock className="w-4 h-4 shrink-0" />
          <span>{pkg.duration}</span>
        </div>

        {pkg.destinations.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-3">
            {pkg.destinations.slice(0, 3).map((dest) => (
              <span key={dest} className="badge bg-earth-100 text-earth-800 text-xs">
                {dest}
              </span>
            ))}
            {pkg.destinations.length > 3 && (
              <span className="badge bg-gray-100 text-gray-600 text-xs">
                +{pkg.destinations.length - 3} more
              </span>
            )}
          </div>
        )}

        {pkg.inclusions.length > 0 && (
          <ul className="space-y-1 mb-4 flex-1">
            {pkg.inclusions.slice(0, 4).map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-gray-600">
                <Check className="w-3.5 h-3.5 text-green-500 shrink-0" />
                <span className="line-clamp-1">{item}</span>
              </li>
            ))}
          </ul>
        )}

        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-whatsapp w-full justify-center mt-auto text-sm"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
          Contact Us on WhatsApp
        </a>
      </div>
    </article>
  )
}
