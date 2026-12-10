import type { Metadata } from 'next';
import { AboutPage } from '@/views/AboutPage/AboutPage';
import { buildPageMetadata } from '@/utils/metadata';
import amDict from '@/locales/am.json';

export const metadata: Metadata = buildPageMetadata({
  title: amDict.meta.aboutTitle,
  description: amDict.meta.aboutDescription,
  path: '/about',
});

export default function Page() {
  return <AboutPage />;
}
