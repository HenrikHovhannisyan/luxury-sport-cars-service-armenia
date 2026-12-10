import type { MetadataRoute } from 'next';
import { companyData } from '@/data/date';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
      },
    ],
    sitemap: `${companyData.siteUrl}/sitemap.xml`,
  };
}
