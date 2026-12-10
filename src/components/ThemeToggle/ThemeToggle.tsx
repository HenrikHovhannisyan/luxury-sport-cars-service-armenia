'use client';

import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import { useTranslation } from '@/context/LanguageContext';
import styles from './ThemeToggle.module.css';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const { t } = useTranslation();

  const isDark = theme === 'dark';
  const label = isDark ? t('theme.switchToLight') : t('theme.switchToDark');

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={styles.toggle}
      aria-label={label}
      title={label}
    >
      <span className={styles.iconTrack}>
        <Sun className={`${styles.sun} ${!isDark ? styles.visible : ''}`} size={16} />
        <Moon className={`${styles.moon} ${isDark ? styles.visible : ''}`} size={16} />
      </span>
    </button>
  );
}
