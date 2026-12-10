'use client';

import React from 'react';
import { Award, Lock, Sparkles } from 'lucide-react';
import { SectionHeader } from '@/components/SectionHeader/SectionHeader';
import { ActionButton } from '@/components/ActionButton/ActionButton';
import { useTranslation } from '@/context/LanguageContext';
import styles from './AtelierPillars.module.css';

interface AtelierPillarsProps {
  showSteps?: boolean;
  showCta?: boolean;
  headingAs?: 'h1' | 'h2';
}

const PILLAR_ICONS: Record<string, React.ComponentType<{ size?: number }>> = {
  Sparkles,
  Award,
  Lock,
};

export function AtelierPillars({
  showSteps = false,
  showCta = false,
  headingAs = 'h2',
}: AtelierPillarsProps) {
  const { t, dictionary } = useTranslation();

  return (
    <section className={styles.section}>
      <div className="container">
        <SectionHeader
          eyebrow={t('about.eyebrow')}
          title={t('about.title')}
          subtitle={t('about.subtitle')}
          as={headingAs}
          action={
            showCta ? (
              <ActionButton variant="outline" size="md" href="/about">
                <span>{t('about.cta')}</span>
              </ActionButton>
            ) : undefined
          }
        />

        <div className={styles.pillarsGrid}>
          {dictionary.catalog.pillars.map((pillar) => {
            const Icon = PILLAR_ICONS[pillar.icon] || Sparkles;
            return (
              <article key={pillar.id} className={styles.pillarCard}>
                <div className={styles.iconWrap} aria-hidden="true">
                  <Icon size={22} />
                </div>
                <h3 className={styles.pillarTitle}>{pillar.title}</h3>
                <p className={styles.pillarText}>{pillar.description}</p>
              </article>
            );
          })}
        </div>

        {showSteps && (
          <div className={styles.processBlock}>
            <SectionHeader
              eyebrow={t('about.processEyebrow')}
              title={t('about.processTitle')}
            />
            <div className={styles.stepsGrid}>
              {dictionary.about.steps.map((step) => (
                <article key={step.num} className={styles.stepCard}>
                  <span className={styles.stepNum}>{step.num}</span>
                  <h3 className={styles.stepTitle}>{step.title}</h3>
                  <p className={styles.stepText}>{step.text}</p>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
