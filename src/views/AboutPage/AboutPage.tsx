'use client';

import React from 'react';
import Image from 'next/image';
import { SectionHeader } from '@/components/SectionHeader/SectionHeader';
import { AtelierPillars } from '@/components/AtelierPillars/AtelierPillars';
import { useTranslation } from '@/context/LanguageContext';
import { companyData } from '@/data/date';
import styles from './AboutPage.module.css';

export function AboutPage() {
  const { t, dictionary } = useTranslation();

  return (
    <div className={styles.page}>
      <section className={styles.introSection}>
        <div className="container">
          <div className={styles.introGrid}>
            <div>
              <SectionHeader
                eyebrow={t('about.eyebrow')}
                title={t('about.title')}
                subtitle={t('about.subtitle')}
                as="h1"
              />
              <div className={styles.metricsGrid}>
                {dictionary.catalog.metrics.map((metric) => (
                  <div key={metric.id} className={styles.metricItem}>
                    <span className={styles.metricValue}>{metric.value}</span>
                    <span className={styles.metricLabel}>{metric.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className={styles.imageFrame}>
              <Image
                src="/images/hero-atelier.jpg"
                alt={companyData.brandName}
                fill
                className={styles.image}
                sizes="(max-width: 960px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      <AtelierPillars showSteps />
    </div>
  );
}
