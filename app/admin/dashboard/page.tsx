export const dynamic = 'force-dynamic'
import { prisma } from '@/lib/prisma'
import Link from 'next/link'
import { Package, MapPin, Car, MessageSquare, TrendingUp } from 'lucide-react'

async function getDashboardStats() {
  const [packages, places, taxiRoutes, totalReviews, pendingReviews] = await Promise.all([
    prisma.travelPackage.count(),
    prisma.travelPlace.count(),
    prisma.taxiRoute.count(),
    prisma.review.count(),
    prisma.review.count({ where: { isApproved: false } }),
  ])
  return { packages, places, taxiRoutes, totalReviews, pendingReviews }
}

export default async function AdminDashboardPage() {
  const stats = await getDashboardStats()

  const cards = [
    { label: 'Travel Packages', value: stats.packages, icon: Package, href: '/admin/dashboard/packages', color: 'bg-brand-100 text-brand-700' },
    { label: 'Travel Places', value: stats.places, icon: MapPin, href: '/admin/dashboard/places', color: 'bg-earth-100 text-earth-700' },
    { label: 'Taxi Routes', value: stats.taxiRoutes, icon: Car, href: '/admin/dashboard/taxi', color: 'bg-blue-100 text-blue-700' },
    { label: 'Total Reviews', value: stats.totalReviews, icon: MessageSquare, href: '/admin/dashboard/reviews', color: 'bg-green-100 text-green-700' },
  ]

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 mt-1">Welcome to Brothers of Travel admin panel</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {cards.map(({ label, value, icon: Icon, href, color }) => (
          <Link key={href} href={href}>
            <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${color}`}>
                <Icon className="w-6 h-6" />
              </div>
              <p className="text-3xl font-bold text-gray-900">{value}</p>
              <p className="text-sm text-gray-500 mt-1">{label}</p>
            </div>
          </Link>
        ))}
      </div>

      {/* Pending reviews alert */}
      {stats.pendingReviews > 0 && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <TrendingUp className="w-5 h-5 text-yellow-600" />
            <div>
              <p className="font-semibold text-yellow-800">
                {stats.pendingReviews} review{stats.pendingReviews !== 1 ? 's' : ''} pending approval
              </p>
              <p className="text-sm text-yellow-600">Review and approve or reject submissions</p>
            </div>
          </div>
          <Link
            href="/admin/dashboard/reviews"
            className="btn-primary text-sm px-4 py-2 bg-yellow-600 hover:bg-yellow-700 focus:ring-yellow-500"
          >
            Review Now
          </Link>
        </div>
      )}
    </div>
  )
}
