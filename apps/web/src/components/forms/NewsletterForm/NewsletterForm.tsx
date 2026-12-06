'use client';

import clsx from 'clsx';
import { useTranslations } from 'next-intl';
import { useActionState, useEffect, useId, useRef } from 'react';
import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';
import { Link } from '@/i18n/navigation';
import { subscribeToNewsletter } from '@/lib/forms/newsletter';
import { newsletterInitialState } from '@/lib/forms/newsletterState';
import { Checkbox } from '../Checkbox';
import { FieldError } from '../Field';
import styles from './NewsletterForm.module.scss';

/**
 * Email + consent, sent with a server action (works without JavaScript too). The email field
 * and the button share one box, as in the design; its label is read by screen readers only.
 * Errors show under the fields and focus moves to the first one.
 */
export function NewsletterForm() {
  const t = useTranslations('home.newsletter');
  const [state, action, pending] = useActionState(subscribeToNewsletter, newsletterInitialState);
  const formRef = useRef<HTMLFormElement>(null);
  const startedAtRef = useRef<HTMLInputElement>(null);
  const emailId = useId();

  // Written after mount so the server HTML holds no time (no hydration mismatch).
  useEffect(() => {
    if (startedAtRef.current) startedAtRef.current.value = String(Date.now());
  }, []);

  useEffect(() => {
    if (state.status === 'invalid') {
      formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
    }
  }, [state]);

  if (state.status === 'success') {
    return (
      <Alert tone="success" className={styles.newsletterFormDone}>
        {t('success')}
      </Alert>
    );
  }

  const errors = state.status === 'invalid' ? state.errors : {};
  const email = state.status === 'idle' ? undefined : state.email;

  return (
    <form
      ref={formRef}
      action={action}
      className={styles.newsletterForm}
      aria-label={t('eyebrow')}
      noValidate
    >
      {state.status === 'failed' && <Alert tone="error">{t('errors.failed')}</Alert>}
      <div
        className={clsx(styles.newsletterFormBox, errors.email && styles.newsletterFormBoxError)}
      >
        <label htmlFor={emailId} className={styles.newsletterFormLabel}>
          {t('emailLabel')}
        </label>
        <input
          // A new key after each answer resets the field to the value sent back.
          key={`email-${state.status}`}
          id={emailId}
          name="email"
          type="email"
          autoComplete="email"
          placeholder={t('emailPlaceholder')}
          defaultValue={email}
          required
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? `${emailId}-error` : undefined}
          className={styles.newsletterFormInput}
        />
        <Button type="submit" loading={pending}>
          {t('submit')}
        </Button>
      </div>
      {errors.email && (
        <FieldError id={`${emailId}-error`}>{t(`errors.${errors.email}`)}</FieldError>
      )}
      <Checkbox
        name="consent"
        label={
          <>
            {t('consent')} <Link href="/legal/privacy">{t('privacy')}</Link>
          </>
        }
        error={errors.consent && t(`errors.${errors.consent}`)}
        required
        className={styles.newsletterFormConsent}
      />
      {/* Bots fill every field; people never see this one. */}
      <div className={styles.newsletterFormTrap} aria-hidden="true">
        <label>
          {t('trap')}
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <input ref={startedAtRef} type="hidden" name="startedAt" defaultValue="" />
    </form>
  );
}
