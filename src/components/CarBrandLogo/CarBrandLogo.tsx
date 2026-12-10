'use client';

import React from 'react';
import Image from 'next/image';
import styles from './CarBrandLogo.module.css';

interface CarBrandLogoProps {
  brandId: string;
  size?: number;
  className?: string;
}

const BRAND_ICONS: Record<string, string> = {
  'rolls-royce': '/car-icons/rolls-royce.png',
  ferrari: '/car-icons/ferrari.png',
  lamborghini: '/car-icons/lamborghini.png',
  bentley: '/car-icons/bentley.png',
  'aston-martin': '/car-icons/aston-martin.png',
  porsche: '/car-icons/porsche.png',
  mclaren: '/car-icons/mcLaren.png',
  'mercedes-amg': '/car-icons/mercedes-benz.png',
};

export function CarBrandLogo({ brandId, size = 48, className = '' }: CarBrandLogoProps) {
  const src = BRAND_ICONS[brandId];
  if (!src) return null;

  return (
    <span
      className={`${styles.badge} ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <Image src={src} alt="" fill sizes={`${size}px`} className={styles.icon} />
    </span>
  );
}
