import type { Metadata } from 'next';
import { ServicesPage } from '@/views/ServicesPage/ServicesPage';
import { buildPageMetadata } from '@/utils/metadata';
import amDict from '@/locales/am.json';

export const metadata: Metadata = buildPageMetadata({
  title: amDict.meta.servicesTitle,
  description: amDict.meta.servicesDescription,
  path: '/services',
});

export default function Page() {
  return <ServicesPage />;
}
