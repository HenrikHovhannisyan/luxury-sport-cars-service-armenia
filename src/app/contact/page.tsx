import type { Metadata } from 'next';
import { ContactPage } from '@/views/ContactPage/ContactPage';
import { buildPageMetadata } from '@/utils/metadata';
import amDict from '@/locales/am.json';

export const metadata: Metadata = buildPageMetadata({
  title: amDict.meta.contactTitle,
  description: amDict.meta.contactDescription,
  path: '/contact',
});

export default function Page() {
  return <ContactPage />;
}
