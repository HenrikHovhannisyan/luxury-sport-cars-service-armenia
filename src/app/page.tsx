import type { Metadata } from 'next';
import { HomePage } from '@/views/HomePage/HomePage';
import { buildPageMetadata } from '@/utils/metadata';
import amDict from '@/locales/am.json';

export const metadata: Metadata = buildPageMetadata({
  title: amDict.meta.homeTitle,
  description: amDict.meta.homeDescription,
  path: '/',
});

export default function Page() {
  return <HomePage />;
}
