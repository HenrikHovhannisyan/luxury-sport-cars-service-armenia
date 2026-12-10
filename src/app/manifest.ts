import type { MetadataRoute } from 'next';
import { companyData } from '@/data/date';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: companyData.brandName,
    short_name: companyData.shortName,
    description:
      'Luxury & Sport Cars Service Armenia — Factory OEM diagnostics, supercar engineering & VIP concierge in Yerevan.',
    start_url: '/',
    display: 'standalone',
    orientation: 'portrait-primary',
    background_color: '#0A0A0A',
    theme_color: '#D4AF37',
    categories: ['automotive', 'business', 'lifestyle'],
    icons: [
      {
        src: '/icons/icon-192x192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icons/icon-512x512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
      {
        src: '/icons/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
        purpose: 'any',
      },
    ],
  };
}
