'use client';

import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { StatusState } from '@/components/StatusState/StatusState';
import { ActionButton } from '@/components/ActionButton/ActionButton';
import { useTranslation } from '@/context/LanguageContext';

export default function NotFound() {
  const { t } = useTranslation();

  return (
    <StatusState
      code={t('errors.notFoundCode')}
      title={t('errors.notFoundTitle')}
      description={t('errors.notFoundText')}
      actions={
        <ActionButton variant="primary" size="md" href="/">
          <ArrowLeft size={16} aria-hidden="true" />
          <span>{t('errors.backHome')}</span>
        </ActionButton>
      }
    />
  );
}
