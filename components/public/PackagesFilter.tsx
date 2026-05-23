'use client'

import { useState, useMemo } from 'react'
import type { TravelPackage } from '@prisma/client'
import PackageCard from './PackageCard'
import { Search, SlidersHorizontal } from 'lucide-react'

interface PackagesFilterProps {
  packages: TravelPackage[]
}

export default function PackagesFilter({ packages }: PackagesFilterProps) {
  const [search, setSearch] = useState('')
  const [maxPrice, setMaxPrice] = useState<number>(0)

  const prices = packages.map((p) => Number(p.price))
  const highestPrice = prices.length > 0 ? Math.max(...prices) : 100000

  const filtered = useMemo(() => {
    return packages.filter((pkg) => {
      const matchesSearch =
        search.trim() === '' ||
        pkg.title.toLowerCase().includes(search.toLowerCase()) ||
        pkg.destinations.some((d) => d.toLowerCase().includes(search.toLowerCase()))

      const matchesPrice = maxPrice === 0 || Number(pkg.price) <= maxPrice

      return matchesSearch && matchesPrice
    })
  }, [packages, search, maxPrice])

  return (
    <div>
      {/* Filters */}
      <div className="bg-white border border-gray-200 rounded-xl p-5 mb-10 flex flex-col sm:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by destination or package name..."
            className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
        </div>

        <div className="flex items-center gap-3 min-w-[240px]">
          <SlidersHorizontal className="text-gray-400 w-4 h-4 shrink-0" />
          <div className="flex-1">
            <label className="text-xs text-gray-500 block mb-1">
              Max Price: {maxPrice > 0 ? `LKR ${maxPrice.toLocaleString()}` : 'Any'}
            </label>
            <input
              type="range"
              min={0}
              max={highestPrice}
              step={1000}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-brand-600"
            />
          </div>
          {maxPrice > 0 && (
            <button
              onClick={() => setMaxPrice(0)}
              className="text-xs text-brand-600 hover:text-brand-800 whitespace-nowrap"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Results count */}
      <p className="text-sm text-gray-500 mb-6">
        Showing {filtered.length} of {packages.length} packages
      </p>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((pkg) => (
            <PackageCard key={pkg.id} package={pkg} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 text-gray-500">
          <Search className="w-12 h-12 mx-auto mb-4 text-gray-300" />
          <p className="text-lg font-medium">No packages found</p>
          <p className="text-sm mt-2">Try adjusting your search or filter criteria.</p>
        </div>
      )}
    </div>
  )
}
