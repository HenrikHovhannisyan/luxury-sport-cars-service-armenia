'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { ActionButton } from '@/components/ActionButton/ActionButton';
import { useTranslation } from '@/context/LanguageContext';
import { companyData } from '@/data/date';
import styles from './Hero.module.css';

export function Hero() {
  const { t, dictionary } = useTranslation();

  return (
    <section className={styles.hero}>
      <div className={styles.backdrop} aria-hidden="true">
        <Image
          src="/images/hero-atelier.jpg"
          alt={companyData.brandName}
          fill
          priority
          className={styles.bgImage}
          sizes="100vw"
        />
        <div className={styles.overlay} />
        <div className={styles.goldGlow} />
      </div>

      <div className={`container ${styles.content}`}>
        <div className={styles.mainBlock}>
          <div className={styles.badge}>
            <span className={styles.badgeDot} aria-hidden="true" />
            <span>{t('hero.badge')}</span>
          </div>

          <h1 className={styles.title}>
            <span className={styles.titleTop}>{t('hero.titleTop')}</span>
            <span className={styles.titleGold}>{t('hero.titleGold')}</span>
          </h1>

          <p className={styles.subtitle}>{t('hero.subtitle')}</p>

          <div className={styles.actions}>
            <ActionButton variant="outline" size="lg" href="/services">
              <span>{t('hero.secondaryCta')}</span>
              <ArrowRight size={17} aria-hidden="true" />
            </ActionButton>
          </div>
        </div>

        <div className={styles.metricsStrip}>
          {dictionary.catalog.metrics.map((metric) => (
            <div key={metric.id} className={styles.metricCard}>
              <span className={styles.metricValue}>{metric.value}</span>
              <span className={styles.metricLabel}>{metric.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
