import type { MetadataRoute } from 'next';
import { ALL_SUBPAGE_LIST } from '@/config/subpages';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';
  const lastModified = new Date();

  return [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${baseUrl}/workshop`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    ...ALL_SUBPAGE_LIST.map((page) => ({
      url: `${baseUrl}${page.href}`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ];
}
