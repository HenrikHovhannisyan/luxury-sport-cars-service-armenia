'use client';

import React from 'react';
import Link from 'next/link';
import { Clock, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { BrandLogo } from '@/components/BrandLogo/BrandLogo';
import { useTranslation } from '@/context/LanguageContext';
import { companyData } from '@/data/date';
import { formatTelHref } from '@/utils/formatters';
import styles from './Footer.module.css';

export function Footer() {
  const { t, l, dictionary } = useTranslation();
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.brandColumn}>
            <Link href="/" aria-label={companyData.brandName}>
              <BrandLogo size="lg" />
            </Link>
            <p className={styles.description}>{t('footer.description')}</p>
            <div className={styles.pwaBadge}>
              <ShieldCheck size={16} aria-hidden="true" />
              <span>{t('footer.pwaReady')}</span>
            </div>
          </div>

          <div className={styles.column}>
            <h3 className={styles.columnTitle}>{t('footer.navigationTitle')}</h3>
            <ul className={styles.linkList}>
              <li>
                <Link href="/" className={styles.link}>
                  {t('nav.home')}
                </Link>
              </li>
              <li>
                <Link href="/services" className={styles.link}>
                  {t('nav.services')}
                </Link>
              </li>
              <li>
                <Link href="/brands" className={styles.link}>
                  {t('nav.brands')}
                </Link>
              </li>
              <li>
                <Link href="/about" className={styles.link}>
                  {t('nav.about')}
                </Link>
              </li>
              <li>
                <Link href="/contact" className={styles.link}>
                  {t('nav.contact')}
                </Link>
              </li>
            </ul>
          </div>

          <div className={styles.column}>
            <h3 className={styles.columnTitle}>{t('footer.servicesTitle')}</h3>
            <ul className={styles.linkList}>
              {dictionary.catalog.services.slice(0, 5).map((service) => (
                <li key={service.id}>
                  <Link href={`/services#${service.slug}`} className={styles.link}>
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.column}>
            <h3 className={styles.columnTitle}>{t('footer.contactTitle')}</h3>
            <ul className={styles.contactList}>
              <li className={styles.contactItem}>
                <MapPin size={16} className={styles.contactIcon} aria-hidden="true" />
                <span>
                  {l(companyData.address)} &mdash;{' '}
                  <a
                    href={companyData.coordinates.routeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.link}
                  >
                    {t('contact.directionsBtn')}
                  </a>
                </span>
              </li>
              {companyData.phones.map((phone) => (
                <li key={phone.id} className={styles.contactItem}>
                  <Phone size={16} className={styles.contactIcon} aria-hidden="true" />
                  <a href={formatTelHref(phone.raw)} className={styles.link}>
                    {phone.display}
                  </a>
                </li>
              ))}
              {companyData.workingHours.map((slot) => (
                <li key={slot.id} className={styles.contactItem}>
                  <Clock size={16} className={styles.contactIcon} aria-hidden="true" />
                  <span>
                    {l(slot.days)}: {l(slot.hours)}
                  </span>
                </li>
              ))}
            </ul>

            <div className={styles.socials}>
              {companyData.socials.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialPill}
                >
                  {social.name}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.bottomBar}>
          <p className={styles.copyright}>
            &copy; {companyData.foundedYear}&ndash;{currentYear} {companyData.brandName}.{' '}
            {t('footer.rights')}
          </p>
          <p className={styles.city}>{l(companyData.city)}</p>
        </div>
      </div>
    </footer>
  );
}
