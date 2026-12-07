'use client';

import { FileText } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useActionState, useEffect, useId, useRef, useState } from 'react';
import fieldStyles from '@/components/forms/Field/Field.module.scss';
import { FieldError } from '@/components/forms/Field';
import { SpamGuard } from '@/components/forms/SpamGuard';
import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { requestBrochure } from '@/lib/forms/propertyRequests';
import { requestInitialState } from '@/lib/forms/propertyRequestState';
import styles from './BrochureRequest.module.scss';

type BrochureRequestProps = {
  listingId: string;
};

/**
 * "The price, the fees and the plans in one PDF, by email": a link that opens an email field,
 * sent with a server action.
 */
export function BrochureRequest({ listingId }: BrochureRequestProps) {
  const t = useTranslations('property.brochure');
  const tProperty = useTranslations('property');
  const [open, setOpen] = useState(false);
  const [state, action, pending] = useActionState(requestBrochure, requestInitialState);
  const inputRef = useRef<HTMLInputElement>(null);
  const id = useId();

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open, state]);

  const error = state.status === 'invalid' && state.errors.email;
  const email = state.status === 'idle' ? undefined : state.values.email;

  return (
    <div className={styles.brochureRequest}>
      <Icon icon={FileText} className={styles.brochureRequestIcon} />
      <div className={styles.brochureRequestBody}>
        {state.status === 'success' ? (
          <Alert tone="success">{t('success', { email: email ?? '' })}</Alert>
        ) : (
          <>
            <p className={styles.brochureRequestText}>{t('text')}</p>
            {open ? (
              <form action={action} className={styles.brochureRequestForm} noValidate>
                {state.status === 'failed' && <Alert tone="error">{t('errors.failed')}</Alert>}
                <label htmlFor={id} className={styles.brochureRequestLabel}>
                  {t('email')}
                </label>
                <div className={styles.brochureRequestRow}>
                  <input
                    ref={inputRef}
                    key={state.status}
                    id={id}
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder={t('email')}
                    defaultValue={email}
                    required
                    aria-invalid={error ? true : undefined}
                    aria-describedby={error ? `${id}-error` : undefined}
                    className={fieldStyles.fieldControl}
                    dir="ltr"
                  />
                  <Button type="submit" loading={pending}>
                    {t('submit')}
                  </Button>
                </div>
                {error && <FieldError id={`${id}-error`}>{t('errors.email')}</FieldError>}
                <input type="hidden" name="listingId" value={listingId} />
                <SpamGuard label={tProperty('trap')} />
              </form>
            ) : (
              <button
                type="button"
                className={styles.brochureRequestOpen}
                aria-expanded={false}
                onClick={() => setOpen(true)}
              >
                {t('open')}
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}
