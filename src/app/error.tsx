'use client';

import React from 'react';
import { RefreshCw } from 'lucide-react';
import { StatusState } from '@/components/StatusState/StatusState';
import { ActionButton } from '@/components/ActionButton/ActionButton';
import { useTranslation } from '@/context/LanguageContext';

export default function GlobalRouteError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const { t } = useTranslation();

  return (
    <StatusState
      title={t('errors.genericTitle')}
      description={t('errors.genericText')}
      actions={
        <>
          <ActionButton variant="primary" size="md" onClick={reset}>
            <RefreshCw size={16} aria-hidden="true" />
            <span>{t('errors.tryAgain')}</span>
          </ActionButton>
          <ActionButton variant="outline" size="md" href="/">
            <span>{t('errors.backHome')}</span>
          </ActionButton>
        </>
      }
    />
  );
}
