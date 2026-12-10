'use client';

import React from 'react';
import { Phone, RefreshCw } from 'lucide-react';
import { StatusState } from '@/components/StatusState/StatusState';
import { ActionButton } from '@/components/ActionButton/ActionButton';
import { useTranslation } from '@/context/LanguageContext';
import { companyData } from '@/data/date';
import { formatTelHref } from '@/utils/formatters';

export default function OfflinePage() {
  const { t } = useTranslation();
  const conciergePhone = companyData.phones[1] ?? companyData.phones[0];

  return (
    <StatusState
      title={t('pwa.offlineTitle')}
      description={t('pwa.offlineText')}
      actions={
        <>
          <ActionButton
            variant="primary"
            size="md"
            onClick={() => window.location.reload()}
          >
            <RefreshCw size={16} aria-hidden="true" />
            <span>{t('pwa.retryBtn')}</span>
          </ActionButton>
          {conciergePhone && (
            <ActionButton
              variant="outline"
              size="md"
              href={formatTelHref(conciergePhone.raw)}
              external
            >
              <Phone size={16} aria-hidden="true" />
              <span>{conciergePhone.display}</span>
            </ActionButton>
          )}
        </>
      }
    />
  );
}
