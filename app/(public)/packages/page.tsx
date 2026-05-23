import type { Metadata } from 'next'
import { Suspense } from 'react'
import { prisma } from '@/lib/prisma'
import PackageCard from '@/components/public/PackageCard'
import { PackageCardSkeleton } from '@/components/ui/Skeleton'
import PackagesFilter from '@/components/public/PackagesFilter'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Travel Packages',
  description:
    'Browse our curated Sri Lanka travel packages. From budget-friendly getaways to premium luxury tours — find the perfect trip for you.',
  openGraph: {
    title: 'Travel Packages | Brothers of Travel',
    description: 'Curated Sri Lanka travel packages at the best prices.',
  },
}

async function getPackages() {
  return prisma.travelPackage.findMany({
    where: { isActive: true },
    orderBy: { createdAt: 'desc' },
  })
}

export default async function PackagesPage() {
  const packages = await getPackages()

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Sri Lanka Travel Packages',
    description: 'Curated travel packages by Brothers of Travel',
    itemListElement: packages.map((pkg, i) => ({
      '@type': 'Product',
      position: i + 1,
      name: pkg.title,
      description: pkg.description,
      offers: {
        '@type': 'Offer',
        price: pkg.price.toString(),
        priceCurrency: 'LKR',
      },
    })),
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Header */}
      <section className="relative bg-gradient-to-r from-brand-800 to-earth-900 py-24 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h1 className="text-5xl font-extrabold mb-4">Travel Packages</h1>
          <p className="text-brand-100 text-lg">
            Handcrafted itineraries covering Sri Lanka&apos;s most iconic destinations.
          </p>
        </div>
      </section>

      {/* Filter + Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Suspense
            fallback={
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {Array.from({ length: 6 }).map((_, i) => (
                  <PackageCardSkeleton key={i} />
                ))}
              </div>
            }
          >
            <PackagesFilter packages={packages} />
          </Suspense>
        </div>
      </section>
    </>
  )
}
