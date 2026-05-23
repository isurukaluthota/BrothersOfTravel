import Link from 'next/link'
import { Globe, Phone, Mail, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-earth-950 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 text-white font-bold text-xl mb-4">
              <Globe className="w-6 h-6 text-brand-400" />
              Brothers of Travel
            </Link>
            <p className="text-sm text-gray-400 max-w-sm leading-relaxed">
              Your trusted travel companion in Sri Lanka. We create unforgettable journeys through the
              Pearl of the Indian Ocean — from misty highlands to golden shores.
            </p>
            <a
              href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_DEFAULT ?? ''}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp mt-6 inline-flex text-sm"
            >
              Chat with Us
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              {[
                { href: '/packages', label: 'Travel Packages' },
                { href: '/places', label: 'Places to Visit' },
                { href: '/taxi', label: 'Taxi Service' },
                { href: '/reviews', label: 'Reviews' },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-brand-400 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-brand-400 shrink-0" />
                <span>{process.env.NEXT_PUBLIC_WHATSAPP_DEFAULT}</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-brand-400 shrink-0" />
                <span>info@brothersoftravel.lk</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-brand-400 shrink-0 mt-0.5" />
                <span>Colombo, Sri Lanka</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-sm text-gray-500 text-center">
          <p>© {new Date().getFullYear()} Brothers of Travel. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
