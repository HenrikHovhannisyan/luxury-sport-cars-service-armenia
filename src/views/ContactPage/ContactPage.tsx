'use client';

import React from 'react';
import {
  Clock,
  ExternalLink,
  Facebook,
  Instagram,
  MapPin,
  MessageCircle,
  MessageSquare,
  Navigation,
  Phone,
  Send,
  Youtube,
} from 'lucide-react';
import { SectionHeader } from '@/components/SectionHeader/SectionHeader';
import { ActionButton } from '@/components/ActionButton/ActionButton';
import { RatingBadge } from '@/components/RatingBadge/RatingBadge';
import { useTranslation } from '@/context/LanguageContext';
import { companyData } from '@/data/date';
import { formatTelHref } from '@/utils/formatters';
import styles from './ContactPage.module.css';

const SOCIAL_ICONS: Record<
  'instagram' | 'facebook' | 'youtube',
  React.ComponentType<{ size?: number }>
> = {
  instagram: Instagram,
  facebook: Facebook,
  youtube: Youtube,
};

const SOCIAL_ORDER: Array<'instagram' | 'facebook' | 'youtube'> = [
  'instagram',
  'facebook',
  'youtube',
];

export function ContactPage() {
  const { t, l } = useTranslation();
  const whatsapp = companyData.socials.find((social) => social.id === 'whatsapp');
  const telegram = companyData.socials.find((social) => social.id === 'telegram');
  const viber = companyData.socials.find((social) => social.id === 'viber');

  return (
    <section className={styles.section}>
      <div className="container">
        <SectionHeader
          eyebrow={t('contact.eyebrow')}
          title={t('contact.title')}
          subtitle={t('contact.subtitle')}
          as="h1"
        />

        <div className={styles.infoColumn}>
          <div className={styles.infoCard}>
            <div className={styles.cardHeader}>
              <MapPin size={20} className={styles.cardIcon} aria-hidden="true" />
              <h2 className={styles.cardTitle}>{t('contact.addressLabel')}</h2>
            </div>
            <p className={styles.cardBody}>{l(companyData.address)}</p>
            <div className={styles.addressActions}>
              <ActionButton
                variant="outline"
                size="sm"
                href={companyData.coordinates.mapUrl}
                external
              >
                <span>{t('contact.openMap')}</span>
                <ExternalLink size={14} aria-hidden="true" />
              </ActionButton>
              <ActionButton
                variant="primary"
                size="sm"
                href={companyData.coordinates.routeUrl}
                external
              >
                <Navigation size={14} aria-hidden="true" />
                <span>{t('contact.directionsBtn')}</span>
              </ActionButton>
            </div>
            <div className={styles.ratingRow}>
              <RatingBadge />
            </div>
          </div>

          <div className={styles.infoCard}>
            <div className={styles.cardHeader}>
              <Phone size={20} className={styles.cardIcon} aria-hidden="true" />
              <h2 className={styles.cardTitle}>{t('contact.phonesLabel')}</h2>
            </div>
            <div className={styles.phoneList}>
              {companyData.phones.map((phone) => (
                <div key={phone.id} className={styles.phoneRow}>
                  <span className={styles.phoneLabel}>{l(phone.label)}</span>
                  <a href={formatTelHref(phone.raw)} className={styles.phoneLink}>
                    {phone.display}
                  </a>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.infoCard}>
            <div className={styles.cardHeader}>
              <Clock size={20} className={styles.cardIcon} aria-hidden="true" />
              <h2 className={styles.cardTitle}>{t('contact.hoursLabel')}</h2>
            </div>
            <div className={styles.hoursList}>
              {companyData.workingHours.map((slot) => (
                <div key={slot.id} className={styles.hourRow}>
                  <span className={styles.hourDays}>{l(slot.days)}</span>
                  <span className={styles.hourValue}>{l(slot.hours)}</span>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.messengerCard}>
            <h2 className={styles.cardTitle}>{t('contact.quickMessengers')}</h2>
            <div className={styles.messengerButtons}>
              <ActionButton
                variant="primary"
                size="md"
                href={whatsapp?.url ?? '#'}
                external
              >
                <MessageCircle size={16} aria-hidden="true" />
                <span>{t('contact.whatsappBtn')}</span>
              </ActionButton>
              <ActionButton
                variant="outline"
                size="md"
                href={telegram?.url ?? '#'}
                external
              >
                <Send size={16} aria-hidden="true" />
                <span>{t('contact.telegramBtn')}</span>
              </ActionButton>
              <ActionButton
                variant="outline"
                size="md"
                href={viber?.url ?? '#'}
                external
              >
                <MessageSquare size={16} aria-hidden="true" />
                <span>{t('contact.viberBtn')}</span>
              </ActionButton>
            </div>
          </div>

          <div className={styles.messengerCard}>
            <h2 className={styles.cardTitle}>{t('contact.socialsLabel')}</h2>
            <div className={styles.messengerButtons}>
              {SOCIAL_ORDER.map((id) => {
                const social = companyData.socials.find((entry) => entry.id === id);
                if (!social) {
                  return null;
                }
                const Icon = SOCIAL_ICONS[id];
                return (
                  <ActionButton
                    key={id}
                    variant="outline"
                    size="md"
                    href={social.url}
                    external
                  >
                    <Icon size={16} aria-hidden="true" />
                    <span>{social.name}</span>
                  </ActionButton>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
