'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Phone, X } from 'lucide-react';
import { BrandLogo } from '@/components/BrandLogo/BrandLogo';
import { LanguageSwitcher } from '@/components/LanguageSwitcher/LanguageSwitcher';
import { ThemeToggle } from '@/components/ThemeToggle/ThemeToggle';
import { useTranslation } from '@/context/LanguageContext';
import { companyData } from '@/data/date';
import { formatTelHref } from '@/utils/formatters';
import styles from './Header.module.css';

const NAV_ITEMS = [
  { href: '/', key: 'nav.home' },
  { href: '/services', key: 'nav.services' },
  { href: '/brands', key: 'nav.brands' },
  { href: '/about', key: 'nav.about' },
  { href: '/contact', key: 'nav.contact' },
] as const;

export function Header() {
  const pathname = usePathname();
  const { t } = useTranslation();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const primaryPhone = companyData.phones[0];

  return (
    <>
      <header className={styles.header}>
        <div className={`container ${styles.inner}`}>
          <Link href="/" className={styles.brandLink} aria-label={companyData.brandName}>
            <BrandLogo size="md" />
          </Link>

          <nav className={styles.desktopNav} aria-label="Primary">
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`${styles.navLink} ${isActive ? styles.navLinkActive : ''}`}
                >
                  {t(item.key)}
                </Link>
              );
            })}
          </nav>

          <div className={styles.controls}>
            <div className={styles.desktopUtility}>
              <LanguageSwitcher />
              <ThemeToggle />
            </div>

            <button
              type="button"
              className={styles.mobileMenuBtn}
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? t('nav.closeMenu') : t('nav.openMenu')}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className={styles.mobileDrawer} role="dialog" aria-modal="true">
          <div className={styles.mobileDrawerContent}>
            <nav className={styles.mobileNav}>
              {NAV_ITEMS.map((item) => {
                const isActive =
                  item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`${styles.mobileNavLink} ${isActive ? styles.mobileNavLinkActive : ''}`}
                    onClick={() => setMenuOpen(false)}
                  >
                    {t(item.key)}
                  </Link>
                );
              })}
            </nav>

            <div className={styles.mobileControls}>
              <div className={styles.mobileSwitchRow}>
                <LanguageSwitcher />
                <ThemeToggle />
              </div>

              {primaryPhone && (
                <a href={formatTelHref(primaryPhone.raw)} className={styles.mobilePhone}>
                  <Phone size={16} aria-hidden="true" />
                  <span>{primaryPhone.display}</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
