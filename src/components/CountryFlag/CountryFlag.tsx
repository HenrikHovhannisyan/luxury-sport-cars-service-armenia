'use client';

import React from 'react';
import styles from './CountryFlag.module.css';

interface CountryFlagProps {
  code: string;
  className?: string;
}

const FLAG_RATIO: Record<string, number> = {
  UK: 2,
  IT: 1.5,
  DE: 5 / 3,
};

const FLAG_LABEL: Record<string, string> = {
  UK: 'United Kingdom',
  IT: 'Italy',
  DE: 'Germany',
};

export function CountryFlag({ code, className = '' }: CountryFlagProps) {
  const clipId = React.useId();
  const ratio = FLAG_RATIO[code];
  const label = FLAG_LABEL[code];

  if (!ratio || !label) return null;

  const width = `${ratio}em`;

  if (code === 'IT') {
    return (
      <svg
        className={`${styles.flag} ${className}`.trim()}
        viewBox="0 0 3 2"
        role="img"
        aria-label={label}
        preserveAspectRatio="none"
        style={{ width }}
      >
        <rect width="1" height="2" fill="#009246" />
        <rect x="1" width="1" height="2" fill="#fff" />
        <rect x="2" width="1" height="2" fill="#ce2b37" />
      </svg>
    );
  }

  if (code === 'DE') {
    return (
      <svg
        className={`${styles.flag} ${className}`.trim()}
        viewBox="0 0 5 3"
        role="img"
        aria-label={label}
        preserveAspectRatio="none"
        style={{ width }}
      >
        <rect width="5" height="1" fill="#000" />
        <rect y="1" width="5" height="1" fill="#dd0000" />
        <rect y="2" width="5" height="1" fill="#ffce00" />
      </svg>
    );
  }

  return (
    <svg
      className={`${styles.flag} ${className}`.trim()}
      viewBox="0 0 60 30"
      role="img"
      aria-label={label}
      preserveAspectRatio="none"
      style={{ width }}
    >
      <clipPath id={clipId}>
        <path d="M30,15 h30 v15 z v-15 h-30 z h-30 v-15 z v-15 h30 z" />
      </clipPath>
      <path d="M0 0v30h60V0z" fill="#00247d" />
      <path d="M0 0 60 30M60 0 0 30" fill="none" stroke="#fff" strokeWidth="6" />
      <path
        d="M0 0 60 30M60 0 0 30"
        fill="none"
        clipPath={`url(#${clipId})`}
        stroke="#cf142b"
        strokeWidth="4"
      />
      <path d="M30 0v30M0 15h60" fill="none" stroke="#fff" strokeWidth="10" />
      <path d="M30 0v30M0 15h60" fill="none" stroke="#cf142b" strokeWidth="6" />
    </svg>
  );
}
