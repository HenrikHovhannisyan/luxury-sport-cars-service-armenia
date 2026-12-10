'use client';

import React from 'react';
import { Star } from 'lucide-react';
import { useTranslation } from '@/context/LanguageContext';
import { companyData } from '@/data/date';
import styles from './RatingBadge.module.css';

/**
 * Compact Yandex Maps rating badge linking to the company's listing.
 */
export function RatingBadge() {
  const { t } = useTranslation();
  const { rating } = companyData;

  return (
    <a
      href={rating.url}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.badge}
    >
      <Star size={15} className={styles.icon} aria-hidden="true" />
      <span className={styles.value}>{rating.value.toFixed(1)}</span>
      <span className={styles.meta}>
        {rating.count} {t('contact.reviewsSuffix')} &middot; {t('contact.ratingSource')}
      </span>
    </a>
  );
}
