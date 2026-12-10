import type { Metadata } from 'next';
import { BrandsPage } from '@/views/BrandsPage/BrandsPage';
import { buildPageMetadata } from '@/utils/metadata';
import amDict from '@/locales/am.json';

export const metadata: Metadata = buildPageMetadata({
  title: amDict.meta.brandsTitle,
  description: amDict.meta.brandsDescription,
  path: '/brands',
});

export default function Page() {
  return <BrandsPage />;
}
