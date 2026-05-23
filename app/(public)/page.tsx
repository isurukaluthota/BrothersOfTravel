import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { prisma } from '@/lib/prisma'
import PackageCard from '@/components/public/PackageCard'
import PlaceCard from '@/components/public/PlaceCard'
import ReviewCard from '@/components/public/ReviewCard'
import StarRating from '@/components/ui/StarRating'
import { MapPin, Car, Star } from 'lucide-react'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Brothers of Travel — Premium Sri Lanka Travel Agency',
  description:
    'Discover the magic of Sri Lanka with Brothers of Travel. Curated travel packages, airport transfers, and authentic local experiences.',
  openGraph: {
    title: 'Brothers of Travel — Premium Sri Lanka Travel Agency',
    description: 'Discover the magic of Sri Lanka. Curated packages & airport transfers.',
    images: ['/og-image.jpg'],
  },
}

async function getHomepageData() {
  const [packages, places, reviews] = await Promise.all([
    prisma.travelPackage.findMany({
      where: { isActive: true },
      orderBy: { createdAt: 'desc' },
      take: 3,
    }),
    prisma.travelPlace.findMany({
      where: { isPopular: true },
      orderBy: { createdAt: 'desc' },
      take: 4,
    }),
    prisma.review.findMany({
      where: { isApproved: true },
      orderBy: { createdAt: 'desc' },
      take: 3,
    }),
  ])
  return { packages, places, reviews }
}

export default async function HomePage() {
  const { packages, places, reviews } = await getHomepageData()

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TravelAgency',
    name: 'Brothers of Travel',
    description: 'Premium Sri Lanka travel agency offering curated travel packages and airport transfers.',
    url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://brothersoftravel.lk',
    areaServed: 'Sri Lanka',
    telephone: process.env.NEXT_PUBLIC_WHATSAPP_DEFAULT,
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80"
          alt="Scenic Sri Lanka landscape with mountains and lush greenery"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-2xl">
            <p className="text-brand-300 font-semibold uppercase tracking-widest text-sm mb-4">
              Discover Sri Lanka
            </p>
            <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-6">
              The Pearl of the<br />
              <span className="text-brand-400">Indian Ocean</span>
            </h1>
            <p className="text-lg text-gray-200 mb-10 leading-relaxed">
              From mist-covered highlands to pristine beaches and ancient temples — let Brothers of Travel
              craft your perfect Sri Lankan adventure.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/packages" className="btn-primary text-base px-8 py-4">
                Explore Packages
              </Link>
              <a
                href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_DEFAULT ?? ''}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp text-base px-8 py-4"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-brand-700 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
            {[
              { value: '500+', label: 'Happy Travelers' },
              { value: '50+', label: 'Curated Packages' },
              { value: '25+', label: 'Destinations' },
              { value: '5★', label: 'Average Rating' },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-4xl font-extrabold">{stat.value}</p>
                <p className="text-brand-100 mt-1 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section className="py-20 bg-earth-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-brand-600 font-semibold uppercase tracking-wider text-sm mb-3">
                Who We Are
              </p>
              <h2 className="section-title mb-6">
                Your Trusted Sri Lanka Travel Partner
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                Brothers of Travel was born from a deep love for our island home. We are a team of passionate
                local experts who believe every visitor deserves an authentic, personalised Sri Lankan experience.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                Whether you&apos;re looking for cultural heritage trails, wildlife safaris, beach escapes, or
                convenient airport transfers — we have you covered with transparent pricing and 24/7 support.
              </p>
              <div className="flex flex-wrap gap-3">
                {['Authentic Experiences', 'Local Experts', '24/7 Support', 'Best Price Guarantee'].map(
                  (tag) => (
                    <span key={tag} className="badge bg-brand-100 text-brand-800">
                      {tag}
                    </span>
                  )
                )}
              </div>
            </div>
            <div className="relative h-96 rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=800&q=80"
                alt="Beautiful Sri Lankan coastal view with palm trees"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Packages */}
      {packages.length > 0 && (
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-12">
              <div>
                <p className="text-brand-600 font-semibold uppercase tracking-wider text-sm mb-3">
                  Top Picks
                </p>
                <h2 className="section-title">Featured Packages</h2>
              </div>
              <Link href="/packages" className="text-brand-600 font-semibold hover:text-brand-700 hidden sm:block">
                View All →
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {packages.map((pkg) => (
                <PackageCard key={pkg.id} package={pkg} />
              ))}
            </div>
            <div className="mt-8 text-center sm:hidden">
              <Link href="/packages" className="btn-primary">
                View All Packages
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Popular Places */}
      {places.length > 0 && (
        <section className="py-20 bg-earth-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-12">
              <div>
                <p className="text-brand-600 font-semibold uppercase tracking-wider text-sm mb-3">
                  Must Visit
                </p>
                <h2 className="section-title">Popular Destinations</h2>
              </div>
              <Link href="/places" className="text-brand-600 font-semibold hover:text-brand-700 hidden sm:block">
                Explore All →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {places.map((place) => (
                <PlaceCard key={place.id} place={place} compact />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Taxi Teaser */}
      <section className="py-20 bg-brand-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Car className="w-8 h-8 text-brand-300" />
                <p className="text-brand-300 font-semibold uppercase tracking-wider text-sm">
                  Hassle-Free Transfers
                </p>
              </div>
              <h2 className="text-4xl font-bold mb-6">
                Airport Taxi Service
              </h2>
              <p className="text-brand-100 leading-relaxed mb-8">
                Reliable, comfortable, and on-time airport pickups and drop-offs. Choose from cars, vans, and
                mini-buses to suit your group. Fixed prices — no surprises.
              </p>
              <Link href="/taxi" className="btn-secondary">
                View Taxi Prices
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { from: 'Airport', to: 'Colombo', vehicle: 'Car', price: 'LKR 3,500' },
                { from: 'Airport', to: 'Kandy', vehicle: 'Van', price: 'LKR 12,000' },
                { from: 'Airport', to: 'Galle', vehicle: 'Car', price: 'LKR 9,000' },
                { from: 'Airport', to: 'Negombo', vehicle: 'Car', price: 'LKR 2,500' },
              ].map((route) => (
                <div key={route.to} className="bg-brand-600/50 rounded-xl p-4 border border-brand-500">
                  <div className="flex items-center gap-1 text-brand-200 text-xs mb-2">
                    <MapPin className="w-3 h-3" />
                    {route.from} → {route.to}
                  </div>
                  <p className="text-white font-bold text-xl">{route.price}</p>
                  <p className="text-brand-300 text-xs mt-1">{route.vehicle}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      {reviews.length > 0 && (
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-12">
              <div>
                <p className="text-brand-600 font-semibold uppercase tracking-wider text-sm mb-3">
                  Traveler Stories
                </p>
                <h2 className="section-title">What Our Guests Say</h2>
              </div>
              <Link href="/reviews" className="text-brand-600 font-semibold hover:text-brand-700 hidden sm:block">
                All Reviews →
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {reviews.map((review) => (
                <ReviewCard key={review.id} review={review} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Final CTA */}
      <section className="py-24 bg-earth-950 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <div className="flex justify-center mb-6">
            <StarRating rating={5} />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Explore Sri Lanka?
          </h2>
          <p className="text-gray-300 text-lg mb-10">
            Contact us on WhatsApp and our travel experts will craft your perfect itinerary.
          </p>
          <a
            href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_DEFAULT ?? ''}?text=Hi, I'd like to plan a trip to Sri Lanka!`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp text-lg px-10 py-4 inline-flex"
          >
            Start Planning Now
          </a>
        </div>
      </section>
    </>
  )
}
