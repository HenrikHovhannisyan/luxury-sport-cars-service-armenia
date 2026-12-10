'use client';

import React from 'react';
import { BrandLogo } from '@/components/BrandLogo/BrandLogo';
import styles from './StatusState.module.css';

interface StatusStateProps {
  code?: string;
  title: string;
  description: string;
  actions?: React.ReactNode;
}

export function StatusState({ code, title, description, actions }: StatusStateProps) {
  return (
    <section className={styles.wrapper}>
      <div className={styles.card}>
        <BrandLogo size="lg" showWordmark={false} />
        {code && <span className={styles.code}>{code}</span>}
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.description}>{description}</p>
        {actions && <div className={styles.actions}>{actions}</div>}
      </div>
    </section>
  );
}
