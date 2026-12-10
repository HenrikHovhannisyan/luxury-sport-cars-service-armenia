import type { Metadata } from 'next';
import { companyData } from '@/data/date';

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
}

/**
 * Centralized SEO & OpenGraph metadata builder reused across all App Router pages.
 */
export function buildPageMetadata({ title, description, path }: PageMetadataOptions): Metadata {
  const normalizedPath = path === '/' ? '' : path;
  const canonicalUrl = `${companyData.siteUrl}${normalizedPath}`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: companyData.brandName,
      locale: 'hy_AM',
      alternateLocale: ['ru_RU', 'en_US'],
      type: 'website',
      images: [
        {
          url: '/images/hero-atelier.jpg',
          width: 1200,
          height: 630,
          alt: companyData.brandName,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/images/hero-atelier.jpg'],
    },
  };
}

/**
 * Generates JSON-LD structured data for search engines (AutoRepair / AutomotiveBusiness).
 */
export function buildAutomotiveJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'AutoRepair',
    name: companyData.brandName,
    url: companyData.siteUrl,
    image: `${companyData.siteUrl}/images/hero-atelier.jpg`,
    logo: `${companyData.siteUrl}/icons/icon-512x512.png`,
    telephone: companyData.phones[0]?.raw ?? '+37410589000',
    priceRange: '$$$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: companyData.address.en,
      addressLocality: 'Yerevan',
      addressCountry: 'AM',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: companyData.coordinates.lat,
      longitude: companyData.coordinates.lng,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '09:30',
        closes: '20:00',
      },
    ],
    sameAs: companyData.socials.map((s) => s.url),
  };
}
