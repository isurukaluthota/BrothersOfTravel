import type { Metadata } from 'next'
import { prisma } from '@/lib/prisma'
import { Car } from 'lucide-react'
import type { TaxiRoute } from '@prisma/client'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Airport Taxi Service',
  description:
    'Affordable and reliable airport taxi service in Sri Lanka. Fixed prices for cars, vans, and mini-buses from Bandaranaike International Airport.',
  openGraph: {
    title: 'Airport Taxi Service | Brothers of Travel',
    description: 'Fixed price airport transfers across Sri Lanka.',
  },
}

async function getTaxiRoutes() {
  return prisma.taxiRoute.findMany({ orderBy: [{ vehicleType: 'asc' }, { to: 'asc' }] })
}

function groupByVehicle(routes: TaxiRoute[]) {
  return routes.reduce<Record<string, TaxiRoute[]>>((acc, route) => {
    if (!acc[route.vehicleType]) acc[route.vehicleType] = []
    acc[route.vehicleType].push(route)
    return acc
  }, {})
}

const vehicleIcons: Record<string, string> = {
  Car: '🚗',
  Van: '🚐',
  'Mini Bus': '🚌',
  'Tuk Tuk': '🛺',
}

export default async function TaxiPage() {
  const routes = await getTaxiRoutes()
  const grouped = groupByVehicle(routes)

  return (
    <>
      {/* Header */}
      <section className="relative bg-gradient-to-r from-brand-900 to-earth-800 py-24 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <div className="flex justify-center mb-4">
            <Car className="w-12 h-12 text-brand-300" />
          </div>
          <h1 className="text-5xl font-extrabold mb-4">Taxi Service</h1>
          <p className="text-brand-100 text-lg">
            Comfortable, on-time airport transfers across Sri Lanka. Fixed prices, no hidden fees.
          </p>
        </div>
      </section>

      {/* Info Banner */}
      <div className="bg-brand-50 border-b border-brand-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap justify-center gap-8 text-sm text-brand-800">
          {[
            '✅ All prices include tolls',
            '✅ 24/7 availability',
            '✅ AC vehicles',
            '✅ Professional drivers',
            '✅ Meets & greets at airport',
          ].map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </div>

      {/* Routes */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {Object.keys(grouped).length > 0 ? (
            Object.entries(grouped).map(([vehicle, vehicleRoutes]) => (
              <div key={vehicle} className="mb-14">
                <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                  <span>{vehicleIcons[vehicle] ?? '🚗'}</span>
                  {vehicle} Transfers
                </h2>
                <div className="overflow-x-auto">
                  <table className="w-full bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
                    <thead>
                      <tr className="bg-brand-700 text-white text-sm">
                        <th className="text-left px-6 py-4 font-semibold">From</th>
                        <th className="text-left px-6 py-4 font-semibold">To</th>
                        <th className="text-right px-6 py-4 font-semibold">Price (LKR)</th>
                        <th className="text-right px-6 py-4 font-semibold">Book</th>
                      </tr>
                    </thead>
                    <tbody>
                      {vehicleRoutes.map((route, i) => (
                        <tr
                          key={route.id}
                          className={`border-t border-gray-100 ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50'} hover:bg-brand-50 transition-colors`}
                        >
                          <td className="px-6 py-4 text-gray-700">{route.from}</td>
                          <td className="px-6 py-4 text-gray-700 font-medium">{route.to}</td>
                          <td className="px-6 py-4 text-right font-bold text-brand-700 text-lg">
                            {Number(route.price).toLocaleString()}
                          </td>
                          <td className="px-6 py-4 text-right">
                            <a
                              href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_DEFAULT ?? ''}?text=${encodeURIComponent(`Hi, I need a ${vehicle} from ${route.from} to ${route.to}`)}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn-whatsapp text-xs px-3 py-2"
                            >
                              Book Now
                            </a>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-20 text-gray-500">
              <Car className="w-16 h-16 mx-auto mb-4 text-gray-300" />
              <p className="text-xl font-medium">No routes available yet</p>
              <p className="mt-2 text-sm">Contact us on WhatsApp for custom taxi quotes.</p>
              <a
                href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_DEFAULT ?? ''}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp mt-6 inline-flex"
              >
                Get a Custom Quote
              </a>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
