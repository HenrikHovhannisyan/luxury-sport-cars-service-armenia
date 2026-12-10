'use client';

import React, { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { SectionHeader } from '@/components/SectionHeader/SectionHeader';
import { ActionButton } from '@/components/ActionButton/ActionButton';
import { CarBrandLogo } from '@/components/CarBrandLogo/CarBrandLogo';
import { CountryFlag } from '@/components/CountryFlag/CountryFlag';
import { useTranslation } from '@/context/LanguageContext';
import styles from './BrandShowcase.module.css';

interface BrandShowcaseProps {
  compact?: boolean;
  filterable?: boolean;
  headingAs?: 'h1' | 'h2';
}

export function BrandShowcase({
  compact = false,
  filterable = false,
  headingAs = 'h2',
}: BrandShowcaseProps) {
  const { t, dictionary } = useTranslation();
  const brands = dictionary.catalog.brands;
  const [selectedOrigin, setSelectedOrigin] = useState<string>('ALL');

  const origins = useMemo(() => {
    const unique = Array.from(new Set(brands.map((b) => b.originCode)));
    return ['ALL', ...unique];
  }, [brands]);

  const visibleBrands = useMemo(() => {
    const base = compact ? brands.slice(0, 6) : brands;
    if (!filterable || selectedOrigin === 'ALL') {
      return base;
    }
    return base.filter((brand) => brand.originCode === selectedOrigin);
  }, [brands, compact, filterable, selectedOrigin]);

  return (
    <section className={styles.section}>
      <div className="container">
        <SectionHeader
          eyebrow={t('brands.eyebrow')}
          title={t('brands.title')}
          subtitle={t('brands.subtitle')}
          as={headingAs}
          action={
            compact ? (
              <ActionButton variant="outline" size="md" href="/brands">
                <span>{t('brands.viewAll')}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </ActionButton>
            ) : undefined
          }
        />

        {filterable && (
          <div className={styles.filterRow} role="tablist" aria-label={t('brands.title')}>
            {origins.map((origin) => {
              const isActive = selectedOrigin === origin;
              return (
                <button
                  key={origin}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedOrigin(origin)}
                  className={`${styles.filterPill} ${isActive ? styles.filterPillActive : ''}`}
                >
                  {origin === 'ALL' ? (
                    t('brands.filterAll')
                  ) : (
                    <CountryFlag code={origin} className={styles.filterFlag} />
                  )}
                </button>
              );
            })}
          </div>
        )}

        <div className={styles.grid}>
          {visibleBrands.map((brand) => (
            <article key={brand.id} className={styles.card} id={brand.slug}>
              <div className={styles.cardTop}>
                <div>
                  <span className={styles.originBadge}>
                    <CountryFlag code={brand.originCode} /> {brand.country}
                  </span>
                  <h3 className={styles.brandName}>{brand.name}</h3>
                </div>
                <CarBrandLogo brandId={brand.id} size={48} className={styles.brandLogo} />
              </div>

              <div className={styles.metaBlock}>
                <div className={styles.modelsWrap}>
                  {brand.models.slice(0, compact ? 4 : 6).map((model) => (
                    <span key={model} className={styles.modelChip}>
                      {model}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
