import type { MetadataRoute } from 'next';
import { ALL_SUBPAGE_LIST } from '@/config/subpages';
import { getSiteUrl } from '@/lib/seo';

const SITE_LAST_MODIFIED = new Date('2026-12-11T00:00:00.000Z');

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();

  return [
    {
      url: baseUrl,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${baseUrl}/workshop`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    ...ALL_SUBPAGE_LIST.map((page) => ({
      url: `${baseUrl}${page.href}`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ];
}
