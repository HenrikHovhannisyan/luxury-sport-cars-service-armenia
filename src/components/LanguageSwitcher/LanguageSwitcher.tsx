'use client';

import React from 'react';
import { Globe } from 'lucide-react';
import { useTranslation } from '@/context/LanguageContext';
import { SUPPORTED_LOCALES } from '@/utils/localeText';
import styles from './LanguageSwitcher.module.css';

export function LanguageSwitcher() {
  const { language, setLanguage, t } = useTranslation();

  return (
    <div className={styles.wrapper} role="group" aria-label={t('language.label')}>
      <Globe className={styles.icon} size={15} aria-hidden="true" />
      <div className={styles.pills}>
        {SUPPORTED_LOCALES.map((code) => {
          const isActive = language === code;
          return (
            <button
              key={code}
              type="button"
              onClick={() => setLanguage(code)}
              aria-pressed={isActive}
              className={`${styles.pill} ${isActive ? styles.active : ''}`}
            >
              {t(`language.${code}`)}
            </button>
          );
        })}
      </div>
    </div>
  );
}
