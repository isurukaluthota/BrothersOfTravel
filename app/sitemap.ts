import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'https://brothersoftravel.com';

  return [
    { url: `${base}/`, lastModified: new Date(), changeFrequency: 'weekly', priority: 1 },
    { url: `${base}/packages`, lastModified: new Date(), changeFrequency: 'daily', priority: 0.9 },
    { url: `${base}/places`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/taxi`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/reviews`, lastModified: new Date(), changeFrequency: 'daily', priority: 0.6 },
  ];
}
