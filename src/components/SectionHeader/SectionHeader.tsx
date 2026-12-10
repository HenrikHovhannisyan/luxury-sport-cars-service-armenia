import React from 'react';
import styles from './SectionHeader.module.css';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  as?: 'h1' | 'h2';
  action?: React.ReactNode;
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  as = 'h2',
  action,
}: SectionHeaderProps) {
  const HeadingTag = as;

  return (
    <div className={`${styles.wrapper} ${styles[align]}`}>
      <div className={styles.copy}>
        <div className={styles.eyebrowRow}>
          <span className={styles.accentBar} aria-hidden="true" />
          <span className={styles.eyebrow}>{eyebrow}</span>
        </div>
        <HeadingTag className={as === 'h1' ? styles.titleHero : styles.title}>
          {title}
        </HeadingTag>
        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
      </div>
      {action && <div className={styles.action}>{action}</div>}
    </div>
  );
}
