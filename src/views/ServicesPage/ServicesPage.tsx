'use client';

import React from 'react';
import { ServicesSection } from '@/components/ServicesSection/ServicesSection';
import { AtelierPillars } from '@/components/AtelierPillars/AtelierPillars';
import styles from './ServicesPage.module.css';

export function ServicesPage() {
  return (
    <div className={styles.page}>
      <ServicesSection headingAs="h1" />
      <AtelierPillars showSteps />
    </div>
  );
}
