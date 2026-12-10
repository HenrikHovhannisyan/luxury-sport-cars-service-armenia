import type { Metadata, Viewport } from 'next';
import { ThemeProvider } from '@/context/ThemeContext';
import { LanguageProvider } from '@/context/LanguageContext';
import { ErrorBoundary } from '@/components/ErrorBoundary/ErrorBoundary';
import { Header } from '@/components/Header/Header';
import { Footer } from '@/components/Footer/Footer';
import { PwaSupport } from '@/components/PwaSupport/PwaSupport';
import { companyData } from '@/data/date';
import { buildAutomotiveJsonLd } from '@/utils/metadata';
import amDict from '@/locales/am.json';
import './globals.css';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#0A0A0A' },
    { media: '(prefers-color-scheme: light)', color: '#F8F9FA' },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(companyData.siteUrl),
  title: amDict.meta.homeTitle,
  description: amDict.meta.homeDescription,
  applicationName: companyData.brandName,
  manifest: '/manifest.webmanifest',
  icons: {
    icon: [
      { url: '/icons/icon.svg', type: 'image/svg+xml' },
      { url: '/icons/icon-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icons/icon-512x512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [{ url: '/icons/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: companyData.shortName,
  },
  openGraph: {
    title: amDict.meta.homeTitle,
    description: amDict.meta.homeDescription,
    siteName: companyData.brandName,
    type: 'website',
    locale: 'hy_AM',
    images: [{ url: '/images/hero-atelier.jpg', width: 1200, height: 630 }],
  },
};

const PRE_HYDRATION_INIT_SCRIPT = `
(function() {
  try {
    var savedTheme = window.localStorage.getItem('ls_service_theme');
    var theme = (savedTheme === 'light' || savedTheme === 'dark') ? savedTheme : 'dark';
    document.documentElement.setAttribute('data-theme', theme);
    var savedLang = window.localStorage.getItem('ls_service_language');
    var lang = (savedLang === 'am' || savedLang === 'ru' || savedLang === 'en') ? savedLang : 'am';
    document.documentElement.lang = lang === 'am' ? 'hy' : lang;
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'dark');
    document.documentElement.lang = 'hy';
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="hy" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: PRE_HYDRATION_INIT_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(buildAutomotiveJsonLd()) }}
        />
      </head>
      <body>
        <ThemeProvider>
          <LanguageProvider>
            <ErrorBoundary>
              <div className="app-shell">
                <Header />
                <main className="app-main">{children}</main>
                <Footer />
              </div>
              <PwaSupport />
            </ErrorBoundary>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
