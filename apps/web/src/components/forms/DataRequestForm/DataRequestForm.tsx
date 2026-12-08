'use client';

import { ArrowRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { startTransition, useActionState, useRef, useState, type FormEvent } from 'react';
import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { sendDataRequest, type DataRequestState } from '@/lib/forms/dataRequest';
import {
  checkDataRequest,
  dataRequestTypeValues,
  detailsMaxLength,
  type DataRequestErrors,
  type DataRequestField,
} from '@/lib/forms/dataRequestRules';
import { RadioGroup } from '../RadioGroup';
import { RequestThanks } from '../RequestThanks';
import { SpamGuard } from '../SpamGuard';
import { TextAreaField } from '../TextAreaField';
import { TextField } from '../TextField';
import styles from './DataRequestForm.module.scss';

const initialState: DataRequestState = { status: 'idle' };
const fieldNames = new Set<string>(['type', 'name', 'email', 'details']);

/**
 * Data request: what the person wants (see, correct, delete, stop), name, email and details.
 * Checked in the browser and again on the server; a thank-you replaces it once sent.
 */
export function DataRequestForm() {
  const t = useTranslations('legalPage.dataRequest.form');
  const tSuccess = useTranslations('legalPage.dataRequest.success');
  const [state, action, pending] = useActionState(sendDataRequest, initialState);
  const [errors, setErrors] = useState<DataRequestErrors>({});
  const formRef = useRef<HTMLFormElement>(null);

  const [answered, setAnswered] = useState(state);
  if (answered !== state) {
    setAnswered(state);
    if (state.status === 'invalid') setErrors(state.errors);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const { errors: found } = checkDataRequest(data);
    setErrors(found);
    if (Object.keys(found).length) {
      requestAnimationFrame(() => {
        formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
      });
      return;
    }
    startTransition(() => action(data));
  }

  if (state.status === 'success') {
    return (
      <RequestThanks
        title={tSuccess('title')}
        text={tSuccess('text')}
        nextTitle={tSuccess('next')}
        steps={(['one', 'two', 'three'] as const).map((key) => tSuccess(`steps.${key}`))}
        actions={
          <Button href="/" variant="outline" iconEnd={<Icon icon={ArrowRight} mirrorInRtl />}>
            {tSuccess('home')}
          </Button>
        }
      />
    );
  }

  const error = (field: DataRequestField) => (errors[field] ? t(`errors.${field}`) : undefined);

  return (
    <form
      ref={formRef}
      action={action}
      onSubmit={submit}
      onChange={(event) => {
        const target = event.target as unknown as HTMLInputElement;
        if (fieldNames.has(target.name) && errors[target.name as DataRequestField]) {
          setErrors(({ [target.name as DataRequestField]: _cleared, ...rest }) => rest);
        }
      }}
      noValidate
      className={styles.dataRequestForm}
      aria-label={t('label')}
    >
      {state.status === 'failed' && <Alert tone="error">{t('errors.failed')}</Alert>}
      {Object.keys(errors).length > 0 && <Alert tone="error">{t('errors.summary')}</Alert>}
      <RadioGroup
        legend={t('type')}
        name="type"
        required
        options={dataRequestTypeValues.map((value) => ({ value, label: t(`types.${value}`) }))}
        error={error('type')}
      />
      <TextField
        name="name"
        label={t('name')}
        autoComplete="name"
        required
        maxLength={80}
        error={error('name')}
      />
      <TextField
        name="email"
        type="email"
        label={t('email')}
        hint={t('emailHint')}
        autoComplete="email"
        dir="ltr"
        required
        maxLength={254}
        error={error('email')}
      />
      <TextAreaField
        name="details"
        label={t('details')}
        hint={t('detailsHint')}
        optional
        maxLength={detailsMaxLength}
        error={error('details')}
      />
      <SpamGuard label={t('trap')} />
      <Button type="submit" size="lg" loading={pending} className={styles.dataRequestFormSubmit}>
        {t('submit')}
      </Button>
    </form>
  );
}
