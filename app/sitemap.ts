import type { MetadataRoute } from 'next'
import { SITE } from '@/lib/portfolio'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE.url,
      changeFrequency: 'monthly',
      priority: 1,
    },
  ]
}
