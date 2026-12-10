import type { MetadataRoute } from 'next';
import { companyData } from '@/data/date';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = companyData.siteUrl;
  const routes = ['', '/services', '/brands', '/about', '/contact'];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '' ? 'weekly' : 'monthly',
    priority: route === '' ? 1 : 0.8,
  }));
}
