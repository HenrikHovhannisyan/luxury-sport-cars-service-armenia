'use client';

import React from 'react';
import { BrandShowcase } from '@/components/BrandShowcase/BrandShowcase';
import { ServicesSection } from '@/components/ServicesSection/ServicesSection';
import styles from './BrandsPage.module.css';

export function BrandsPage() {
  return (
    <div className={styles.page}>
      <BrandShowcase filterable headingAs="h1" />
      <ServicesSection compact />
    </div>
  );
}
