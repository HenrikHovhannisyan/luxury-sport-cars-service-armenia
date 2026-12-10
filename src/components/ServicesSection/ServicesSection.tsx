'use client';

import React from 'react';
import { ArrowRight, CheckCircle2, Cpu, Disc, Gauge, Zap } from 'lucide-react';
import { SectionHeader } from '@/components/SectionHeader/SectionHeader';
import { ActionButton } from '@/components/ActionButton/ActionButton';
import { useTranslation } from '@/context/LanguageContext';
import styles from './ServicesSection.module.css';

interface ServicesSectionProps {
  compact?: boolean;
  headingAs?: 'h1' | 'h2';
}

const SERVICE_ICONS: Record<string, React.ComponentType<{ size?: number }>> = {
  Cpu,
  Gauge,
  Disc,
  Zap,
};

export function ServicesSection({
  compact = false,
  headingAs = 'h2',
}: ServicesSectionProps) {
  const { t, dictionary } = useTranslation();

  const services = dictionary.catalog.services;

  return (
    <section className={styles.section}>
      <div className="container">
        <SectionHeader
          eyebrow={t('services.eyebrow')}
          title={t('services.title')}
          subtitle={t('services.subtitle')}
          as={headingAs}
          action={
            compact ? (
              <ActionButton variant="outline" size="md" href="/services">
                <span>{t('services.viewAll')}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </ActionButton>
            ) : undefined
          }
        />

        <div className={styles.grid}>
          {services.map((service) => {
            const IconComponent = SERVICE_ICONS[service.icon] || Cpu;
            const deliverables = service.deliverables;

            return (
              <article key={service.id} id={service.slug} className={styles.card}>
                <div className={styles.headerRow}>
                  <div className={styles.iconBox} aria-hidden="true">
                    <IconComponent size={22} />
                  </div>
                </div>

                <div className={styles.body}>
                  <h3 className={styles.title}>{service.title}</h3>
                  <p className={styles.summary}>{service.summary}</p>

                  <ul className={styles.deliverables}>
                    {deliverables.map((item) => (
                      <li key={item} className={styles.deliverableItem}>
                        <CheckCircle2 size={15} className={styles.checkIcon} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
