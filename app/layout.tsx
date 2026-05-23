import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://brothersoftravel.lk'),
  title: {
    default: 'Brothers of Travel — Sri Lanka Travel Agency',
    template: '%s | Brothers of Travel',
  },
  description:
    'Discover Sri Lanka with Brothers of Travel. Premium travel packages, airport taxi services, and curated experiences across the Pearl of the Indian Ocean.',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Brothers of Travel',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Brothers of Travel — Sri Lanka',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Brothers of Travel — Sri Lanka Travel Agency',
    description:
      'Discover Sri Lanka with Brothers of Travel. Premium travel packages, airport taxi services, and curated experiences.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  )
}
