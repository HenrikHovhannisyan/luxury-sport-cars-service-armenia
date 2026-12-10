'use client';

import React, { useEffect, useState } from 'react';
import { Download, X } from 'lucide-react';
import { ActionButton } from '@/components/ActionButton/ActionButton';
import { useTranslation } from '@/context/LanguageContext';
import styles from './PwaSupport.module.css';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export function PwaSupport() {
  const { t } = useTranslation();
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(() => {
        // Silent fallback if SW registration is blocked by browser policies.
      });
    }

    const handleBeforeInstall = (event: Event) => {
      event.preventDefault();
      setDeferredPrompt(event as BeforeInstallPromptEvent);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
    };
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    setDeferredPrompt(null);
  };

  if (!deferredPrompt || dismissed) {
    return null;
  }

  return (
    <aside className={styles.banner} aria-label={t('pwa.installTitle')}>
      <div className={styles.topRow}>
        <div className={styles.copy}>
          <strong className={styles.title}>{t('pwa.installTitle')}</strong>
          <p className={styles.subtitle}>{t('pwa.installSubtitle')}</p>
        </div>
        <button
          type="button"
          className={styles.closeBtn}
          onClick={() => setDismissed(true)}
          aria-label={t('pwa.dismissBtn')}
        >
          <X size={16} />
        </button>
      </div>
      <div className={styles.actions}>
        <ActionButton variant="primary" size="sm" onClick={handleInstall}>
          <Download size={14} aria-hidden="true" />
          <span>{t('pwa.installBtn')}</span>
        </ActionButton>
        <ActionButton variant="outline" size="sm" onClick={() => setDismissed(true)}>
          <span>{t('pwa.dismissBtn')}</span>
        </ActionButton>
      </div>
    </aside>
  );
}
