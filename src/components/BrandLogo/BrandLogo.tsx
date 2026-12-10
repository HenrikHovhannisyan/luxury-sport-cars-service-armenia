'use client';

import React, { useId } from 'react';
import { companyData } from '@/data/date';
import styles from './BrandLogo.module.css';

interface BrandLogoProps {
  showWordmark?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function BrandLogo({ showWordmark = true, size = 'md' }: BrandLogoProps) {
  const uid = useId().replace(/:/g, '');
  const bgId = `shield-bg-${uid}`;
  const goldId = `shield-gold-${uid}`;
  const chromeId = `shield-chrome-${uid}`;

  return (
    <span className={`${styles.root} ${styles[size]}`}>
      <svg
        className={styles.emblem}
        viewBox="0 0 120 132"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={bgId} x1="12" y1="8" x2="108" y2="124" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1b1b20" />
            <stop offset="60%" stopColor="#0b0b0d" />
            <stop offset="100%" stopColor="#050506" />
          </linearGradient>
          <linearGradient id={goldId} x1="16" y1="12" x2="104" y2="118" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F6E299" />
            <stop offset="38%" stopColor="#D4AF37" />
            <stop offset="72%" stopColor="#B88E20" />
            <stop offset="100%" stopColor="#E8C663" />
          </linearGradient>
          <linearGradient id={chromeId} x1="20" y1="36" x2="100" y2="54" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="50%" stopColor="#D6D9DF" />
            <stop offset="100%" stopColor="#8F949E" />
          </linearGradient>
        </defs>

        <path
          d="M60 6 L108 22 V64 C108 93 88 115 60 126 C32 115 12 93 12 64 V22 L60 6 Z"
          fill={`url(#${bgId})`}
          stroke={`url(#${goldId})`}
          strokeWidth="4.2"
          strokeLinejoin="round"
        />
        <path
          d="M60 13 L101 26.5 V63 C101 88.5 83.5 107.5 60 117.5 C36.5 107.5 19 88.5 19 63 V26.5 L60 13 Z"
          stroke={`url(#${goldId})`}
          strokeOpacity="0.42"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />

        {/* Sleek supercar coupe silhouette */}
        <path
          d="M24 50 C33 47.5 42 40 57 38 C71 36 82 41 91 46.5 C94 48.5 96.5 49.5 97.5 50.5 C93 51.2 88 50.3 83 48 C74.5 44 65 41.5 55 42.5 C43.5 43.8 34 49.5 24 50 Z"
          fill={`url(#${chromeId})`}
        />
        <path
          d="M31 53.5 H89"
          stroke={`url(#${goldId})`}
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeOpacity="0.85"
        />

        {/* LS Monogram */}
        <path d="M36 60 H44.5 V88.5 H59 V95.5 H36 V60 Z" fill={`url(#${goldId})`} />
        <path
          d="M84 67.5 C84 62.8 79.8 59.5 73 59.5 C66 59.5 61.5 63.4 61.5 69 C61.5 75.2 66.8 77.5 72.7 79.2 C77.8 80.6 79.5 82.3 79.5 85 C79.5 87.8 77 89.5 73 89.5 C68.8 89.5 66 87.2 65.1 84.1 L58.4 86.4 C60 92 65.1 95.8 73 95.8 C81.2 95.8 86.8 91.5 86.8 84.4 C86.8 77.6 81.8 75 75 73 C70.5 71.6 68.8 70.4 68.8 68.2 C68.8 66.2 70.5 65 73.2 65 C76.3 65 77.8 66.5 78.3 68.8 L84 67.5 Z"
          fill={`url(#${goldId})`}
        />

        {/* Bottom chevron */}
        <path
          d="M48 104 L60 109.5 L72 104"
          stroke={`url(#${chromeId})`}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {showWordmark && (
        <span className={styles.wordmark}>
          <span className={styles.primaryTitle}>Luxury &amp; Sport</span>
          <span className={styles.secondaryTitle}>{companyData.shortName}</span>
        </span>
      )}
    </span>
  );
}
