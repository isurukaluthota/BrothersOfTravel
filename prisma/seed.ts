import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  // Create admin user
  const username = process.env.ADMIN_USERNAME ?? 'admin'
  const plainPassword = process.env.ADMIN_PASSWORD ?? 'changeme123'

  console.log(`Creating admin user: ${username}`)

  const passwordHash = await bcrypt.hash(plainPassword, 12)

  const admin = await prisma.admin.upsert({
    where: { username },
    update: { password: passwordHash },
    create: { username, password: passwordHash },
  })

  console.log(`✓ Admin user created: ${admin.username}`)

  // Sample travel packages
  const packages = await Promise.all([
    prisma.travelPackage.upsert({
      where: { id: 'seed-pkg-1' },
      update: {},
      create: {
        id: 'seed-pkg-1',
        title: 'Sri Lanka Cultural Triangle Tour',
        description: 'Explore the UNESCO World Heritage sites of Anuradhapura, Polonnaruwa, and Sigiriya. Experience the rich history of ancient Sri Lankan kingdoms with expert local guides.',
        price: 45000,
        duration: '5 Days / 4 Nights',
        destinations: ['Colombo', 'Anuradhapura', 'Polonnaruwa', 'Sigiriya', 'Dambulla'],
        inclusions: ['Airport pickup & drop', 'Hotel accommodation (3-star)', 'Breakfast daily', 'A/C vehicle', 'Entry tickets', 'Local guide'],
        imageUrl: 'https://images.unsplash.com/photo-1509785307050-d4066910ec1e?w=800&q=80',
        whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_DEFAULT ?? '+94771234567',
        isActive: true,
      },
    }),
    prisma.travelPackage.upsert({
      where: { id: 'seed-pkg-2' },
      update: {},
      create: {
        id: 'seed-pkg-2',
        title: 'Hill Country & Tea Trails',
        description: 'Journey through the mist-covered mountains of Sri Lanka\'s famous tea country. Visit Nuwara Eliya, Ella, and Adams Peak for breathtaking views and fresh mountain air.',
        price: 55000,
        duration: '6 Days / 5 Nights',
        destinations: ['Kandy', 'Nuwara Eliya', 'Ella', 'Haputale'],
        inclusions: ['Airport transfers', 'Hotel & bungalow stays', 'Breakfast & dinner', 'Train tickets', 'Tea factory visit', 'Hiking guide'],
        imageUrl: 'https://images.unsplash.com/photo-1562832135-14a35d25edef?w=800&q=80',
        whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_DEFAULT ?? '+94771234567',
        isActive: true,
      },
    }),
    prisma.travelPackage.upsert({
      where: { id: 'seed-pkg-3' },
      update: {},
      create: {
        id: 'seed-pkg-3',
        title: 'South Coast Beach Escape',
        description: 'Pristine beaches, whale watching, and water sports along Sri Lanka\'s stunning southern coastline. Perfect for couples and beach lovers.',
        price: 38000,
        duration: '4 Days / 3 Nights',
        destinations: ['Galle', 'Mirissa', 'Unawatuna', 'Weligama'],
        inclusions: ['Colombo airport transfer', 'Beach resort stay', 'Breakfast', 'Whale watching trip', 'Galle Fort tour', 'Surf lesson'],
        imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
        whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_DEFAULT ?? '+94771234567',
        isActive: true,
      },
    }),
  ])

  console.log(`✓ ${packages.length} sample packages created`)

  // Sample places
  const places = await Promise.all([
    prisma.travelPlace.upsert({
      where: { id: 'seed-place-1' },
      update: {},
      create: {
        id: 'seed-place-1',
        name: 'Sigiriya Rock Fortress',
        description: 'A UNESCO World Heritage Site and one of Sri Lanka\'s most iconic landmarks. This ancient rock fortress rises 200 meters above the surrounding plains and offers breathtaking panoramic views.',
        imageUrl: 'https://images.unsplash.com/photo-1509785307050-d4066910ec1e?w=800&q=80',
        isPopular: true,
        category: 'Heritage',
      },
    }),
    prisma.travelPlace.upsert({
      where: { id: 'seed-place-2' },
      update: {},
      create: {
        id: 'seed-place-2',
        name: 'Temple of the Tooth Relic (Kandy)',
        description: 'The sacred Temple of the Tooth Relic houses the relic of the tooth of the Buddha and is one of the most important religious sites in Asia.',
        imageUrl: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=800&q=80',
        isPopular: true,
        category: 'Heritage',
      },
    }),
    prisma.travelPlace.upsert({
      where: { id: 'seed-place-3' },
      update: {},
      create: {
        id: 'seed-place-3',
        name: 'Mirissa Beach',
        description: 'A crescent-shaped beach lined with palm trees and crystal-clear waters. Famous for whale watching, surfing, and stunning sunsets.',
        imageUrl: 'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=800&q=80',
        isPopular: true,
        category: 'Beach',
      },
    }),
    prisma.travelPlace.upsert({
      where: { id: 'seed-place-4' },
      update: {},
      create: {
        id: 'seed-place-4',
        name: 'Ella',
        description: 'A charming hill town with stunning mountain vistas, tea plantations, and iconic train journeys. The Nine Arches Bridge is a must-see.',
        imageUrl: 'https://images.unsplash.com/photo-1562832135-14a35d25edef?w=800&q=80',
        isPopular: true,
        category: 'Nature',
      },
    }),
    prisma.travelPlace.upsert({
      where: { id: 'seed-place-5' },
      update: {},
      create: {
        id: 'seed-place-5',
        name: 'Yala National Park',
        description: 'Sri Lanka\'s most famous wildlife park, home to the highest density of leopards in the world, along with elephants, sloth bears, and hundreds of bird species.',
        imageUrl: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800&q=80',
        isPopular: true,
        category: 'Wildlife',
      },
    }),
    prisma.travelPlace.upsert({
      where: { id: 'seed-place-6' },
      update: {},
      create: {
        id: 'seed-place-6',
        name: 'Galle Fort',
        description: 'A historic Dutch-Portuguese colonial fortress on the southwestern tip of Sri Lanka. A UNESCO World Heritage Site with boutique shops, cafes, and ocean views.',
        imageUrl: 'https://images.unsplash.com/photo-1567446537708-ac4aa75c9c28?w=800&q=80',
        isPopular: false,
        category: 'Heritage',
      },
    }),
  ])

  console.log(`✓ ${places.length} sample places created`)

  // Sample taxi routes
  const taxiRoutes = await Promise.all([
    { id: 'seed-taxi-1', from: 'Airport', to: 'Colombo City', price: 3500, vehicleType: 'Car' },
    { id: 'seed-taxi-2', from: 'Airport', to: 'Negombo', price: 2500, vehicleType: 'Car' },
    { id: 'seed-taxi-3', from: 'Airport', to: 'Kandy', price: 9000, vehicleType: 'Car' },
    { id: 'seed-taxi-4', from: 'Airport', to: 'Galle', price: 9000, vehicleType: 'Car' },
    { id: 'seed-taxi-5', from: 'Airport', to: 'Nuwara Eliya', price: 14000, vehicleType: 'Car' },
    { id: 'seed-taxi-6', from: 'Airport', to: 'Colombo City', price: 5500, vehicleType: 'Van' },
    { id: 'seed-taxi-7', from: 'Airport', to: 'Kandy', price: 13000, vehicleType: 'Van' },
    { id: 'seed-taxi-8', from: 'Airport', to: 'Galle', price: 13000, vehicleType: 'Van' },
    { id: 'seed-taxi-9', from: 'Airport', to: 'Colombo City', price: 9500, vehicleType: 'Mini Bus' },
    { id: 'seed-taxi-10', from: 'Airport', to: 'Kandy', price: 19000, vehicleType: 'Mini Bus' },
  ].map((route) =>
    prisma.taxiRoute.upsert({
      where: { id: route.id },
      update: {},
      create: route,
    })
  ))

  console.log(`✓ ${taxiRoutes.length} sample taxi routes created`)

  // Sample reviews
  const reviews = await Promise.all([
    prisma.review.upsert({
      where: { id: 'seed-review-1' },
      update: {},
      create: {
        id: 'seed-review-1',
        authorName: 'Sarah Johnson',
        rating: 5,
        comment: 'Absolutely amazing experience! Brothers of Travel organised everything perfectly. The Cultural Triangle tour was breathtaking and our guide was incredibly knowledgeable. Will definitely book again!',
        photoUrls: [],
        isApproved: true,
      },
    }),
    prisma.review.upsert({
      where: { id: 'seed-review-2' },
      update: {},
      create: {
        id: 'seed-review-2',
        authorName: 'Michael Chen',
        rating: 5,
        comment: 'The Hill Country tour exceeded all expectations. The train journey through tea plantations was magical. The team was professional, accommodating, and made us feel like VIPs throughout.',
        photoUrls: [],
        isApproved: true,
      },
    }),
    prisma.review.upsert({
      where: { id: 'seed-review-3' },
      update: {},
      create: {
        id: 'seed-review-3',
        authorName: 'Emma Williams',
        rating: 4,
        comment: 'Great airport transfer service — punctual, clean car, and our driver was very helpful. Gave us excellent local tips. Highly recommend for hassle-free airport transfers!',
        photoUrls: [],
        isApproved: true,
      },
    }),
  ])

  console.log(`✓ ${reviews.length} sample reviews created`)

  console.log('\n✅ Seed completed successfully!')
  console.log(`\n🔑 Admin credentials:`)
  console.log(`   Username: ${username}`)
  console.log(`   Password: ${plainPassword}`)
  console.log(`\n   ⚠️  Change these credentials in production!`)
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
