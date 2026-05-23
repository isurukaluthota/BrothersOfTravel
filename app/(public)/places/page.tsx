import type { Metadata } from 'next'
import { prisma } from '@/lib/prisma'
import PlaceCard from '@/components/public/PlaceCard'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Places to Visit',
  description:
    'Explore the most beautiful places in Sri Lanka — from ancient ruins and misty mountains to tropical beaches and wildlife sanctuaries.',
  openGraph: {
    title: 'Places to Visit in Sri Lanka | Brothers of Travel',
    description: 'Discover the most iconic destinations across Sri Lanka.',
  },
}

async function getPlaces() {
  const [popular, all] = await Promise.all([
    prisma.travelPlace.findMany({ where: { isPopular: true }, orderBy: { name: 'asc' } }),
    prisma.travelPlace.findMany({ orderBy: { name: 'asc' } }),
  ])
  return { popular, all }
}

export default async function PlacesPage() {
  const { popular, all } = await getPlaces()

  const categories = [...new Set(all.map((p) => p.category).filter(Boolean))] as string[]

  return (
    <>
      {/* Header */}
      <section className="relative bg-gradient-to-r from-earth-800 to-brand-800 py-24 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h1 className="text-5xl font-extrabold mb-4">Places to Visit</h1>
          <p className="text-brand-100 text-lg">
            Discover Sri Lanka&apos;s breathtaking landscapes, iconic landmarks, and hidden gems.
          </p>
        </div>
      </section>

      {/* Popular */}
      {popular.length > 0 && (
        <section className="py-16 bg-earth-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-10">
              <h2 className="section-title">Most Popular Places in Sri Lanka</h2>
              <p className="section-subtitle">Our travellers&apos; top-rated destinations</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {popular.map((place) => (
                <PlaceCard key={place.id} place={place} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* All places by category */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title mb-10">All Destinations</h2>

          {categories.length > 0 ? (
            categories.map((cat) => {
              const catPlaces = all.filter((p) => p.category === cat)
              return (
                <div key={cat} className="mb-14">
                  <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-3">
                    <span className="badge bg-brand-100 text-brand-700">{cat}</span>
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {catPlaces.map((place) => (
                      <PlaceCard key={place.id} place={place} compact />
                    ))}
                  </div>
                </div>
              )
            })
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {all.map((place) => (
                <PlaceCard key={place.id} place={place} compact />
              ))}
            </div>
          )}

          {all.length === 0 && (
            <p className="text-gray-500 text-center py-16">No places available yet. Check back soon!</p>
          )}
        </div>
      </section>
    </>
  )
}
