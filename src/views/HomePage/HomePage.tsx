'use client';

import React from 'react';
import { MessageCircle, MessageSquare, Phone, Send } from 'lucide-react';
import { Hero } from '@/components/Hero/Hero';
import { BrandShowcase } from '@/components/BrandShowcase/BrandShowcase';
import { ServicesSection } from '@/components/ServicesSection/ServicesSection';
import { ActionButton } from '@/components/ActionButton/ActionButton';
import { RatingBadge } from '@/components/RatingBadge/RatingBadge';
import { useTranslation } from '@/context/LanguageContext';
import { companyData } from '@/data/date';
import { formatTelHref } from '@/utils/formatters';
import styles from './HomePage.module.css';

export function HomePage() {
  const { t } = useTranslation();
  const conciergePhone = companyData.phones[1] ?? companyData.phones[0];
  const whatsapp = companyData.socials.find((social) => social.id === 'whatsapp');
  const telegram = companyData.socials.find((social) => social.id === 'telegram');
  const viber = companyData.socials.find((social) => social.id === 'viber');

  return (
    <div className={styles.page}>
      <Hero />
      <BrandShowcase compact />
      <ServicesSection compact />

      <section className={styles.conciergeBanner}>
        <div className="container">
          <div className={styles.bannerCard}>
            <div className={styles.bannerCopy}>
              <span className={styles.bannerEyebrow}>{t('contact.eyebrow')}</span>
              <h2 className={styles.bannerTitle}>{t('contact.title')}</h2>
              <p className={styles.bannerText}>{t('contact.subtitle')}</p>
              <RatingBadge />
            </div>

            <div className={styles.bannerActions}>
              <ActionButton
                variant="outline"
                size="lg"
                href={whatsapp?.url ?? '#'}
                external
              >
                <MessageCircle size={18} aria-hidden="true" />
                <span>{t('contact.whatsappBtn')}</span>
              </ActionButton>

              <ActionButton
                variant="outline"
                size="lg"
                href={viber?.url ?? '#'}
                external
              >
                <MessageSquare size={18} aria-hidden="true" />
                <span>{t('contact.viberBtn')}</span>
              </ActionButton>

              <ActionButton
                variant="outline"
                size="lg"
                href={telegram?.url ?? '#'}
                external
              >
                <Send size={18} aria-hidden="true" />
                <span>{t('contact.telegramBtn')}</span>
              </ActionButton>

              {conciergePhone && (
                <ActionButton
                  variant="ghost"
                  size="lg"
                  href={formatTelHref(conciergePhone.raw)}
                  external
                >
                  <Phone size={18} aria-hidden="true" />
                  <span>{conciergePhone.display}</span>
                </ActionButton>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
