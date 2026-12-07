'use client';

import { ArrowRight, MessageCircle } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { startTransition, useActionState, useRef, useState, type FormEvent } from 'react';
import { useOwnerIntent } from '@/components/sections/OwnerIntent';
import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { propertyTypeIcons } from '@/config/listingIcons';
import { Link } from '@/i18n/navigation';
import { cityValues, propertyTypeValues } from '@/lib/data/vocabulary';
import { requestValuation, type ValuationState } from '@/lib/forms/valuation';
import {
  addressMaxLength,
  checkValuation,
  valuationBedroomValues,
  type ValuationErrors,
  type ValuationField,
} from '@/lib/forms/valuationRules';
import { ownerIntentValues, type OwnerIntent } from '@/lib/owners/ownerIntent';
import { Checkbox } from '../Checkbox';
import { ChoiceGroup } from '../ChoiceGroup';
import { ChoiceTile } from '../ChoiceTile';
import { RequestThanks } from '../RequestThanks';
import { SpamGuard } from '../SpamGuard';
import { TextField } from '../TextField';
import styles from './ValuationForm.module.scss';

type ValuationFormProps = {
  /** Hours within which an advisor calls back (from the owner terms). */
  callbackHours: number;
  /** WhatsApp link shown after sending, message already written. */
  whatsappHref: string;
};

const initialState: ValuationState = { status: 'idle' };
const fieldNames = new Set<string>([
  'intent',
  'city',
  'type',
  'size',
  'address',
  'name',
  'phone',
  'consent',
]);

/**
 * Free valuation request: the home (what the owner wants to do, city, type, size, bedrooms,
 * address) and the owner (name, phone, consent). "I want to" follows the How it works switch and
 * moves it in turn. Checked in the browser before sending and again on the server; once sent, a
 * thank-you replaces the form.
 */
export function ValuationForm({ callbackHours, whatsappHref }: ValuationFormProps) {
  const t = useTranslations('listProperty.valuation.form');
  const tSuccess = useTranslations('listProperty.success');
  const tCities = useTranslations('cities');
  const tTypes = useTranslations('propertyTypes');
  const { intent, setIntent } = useOwnerIntent();
  const [state, action, pending] = useActionState(requestValuation, initialState);
  const [errors, setErrors] = useState<ValuationErrors>({});
  const formRef = useRef<HTMLFormElement>(null);

  // The server refused (rare: the browser checks first). Handled during render, React's pattern
  // for state that follows a new answer.
  const [answered, setAnswered] = useState(state);
  if (answered !== state) {
    setAnswered(state);
    if (state.status === 'invalid') setErrors(state.errors);
  }

  function focusFirstError() {
    requestAnimationFrame(() => {
      formRef.current
        ?.querySelector<HTMLElement>('[aria-invalid="true"], [data-invalid="true"] input')
        ?.focus();
    });
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    // With JavaScript the action is called by hand so React does not clear the fields.
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const { errors: found } = checkValuation(data);
    setErrors(found);
    if (Object.keys(found).length) {
      focusFirstError();
      return;
    }
    startTransition(() => action(data));
  }

  if (state.status === 'success') {
    return (
      <RequestThanks
        title={state.name ? tSuccess('title', { name: state.name }) : tSuccess('titleAnonymous')}
        text={tSuccess('text', { hours: callbackHours })}
        nextTitle={tSuccess('next')}
        steps={(['one', 'two', 'three'] as const).map((key) => tSuccess(`steps.${key}`))}
        actions={
          <>
            <Button href={whatsappHref} iconStart={<Icon icon={MessageCircle} />}>
              {tSuccess('whatsapp')}
            </Button>
            <Button
              href="/properties"
              variant="outline"
              iconEnd={<Icon icon={ArrowRight} mirrorInRtl />}
            >
              {tSuccess('browse')}
            </Button>
          </>
        }
      />
    );
  }

  const error = (field: ValuationField) => (errors[field] ? t(`errors.${field}`) : undefined);

  return (
    <form
      ref={formRef}
      action={action}
      onSubmit={submit}
      onChange={(event) => {
        const target = event.target as unknown as HTMLInputElement;
        if (target.name === 'intent') setIntent(target.value as OwnerIntent);
        // An answer changed: its error goes until the next check.
        if (fieldNames.has(target.name) && errors[target.name as ValuationField]) {
          setErrors(({ [target.name as ValuationField]: _cleared, ...rest }) => rest);
        }
      }}
      noValidate
      className={styles.valuationForm}
      aria-label={t('label')}
    >
      {state.status === 'failed' && <Alert tone="error">{t('errors.failed')}</Alert>}
      {Object.keys(errors).length > 0 && <Alert tone="error">{t('errors.summary')}</Alert>}

      <fieldset className={styles.valuationFormPart}>
        <legend className={styles.valuationFormTitle}>{t('homeTitle')}</legend>
        <ChoiceGroup
          id="valuation-intent"
          legend={t('intent')}
          layout="chips"
          error={error('intent')}
        >
          {ownerIntentValues.map((value) => (
            <ChoiceTile
              key={value}
              type="radio"
              name="intent"
              value={value}
              checked={intent === value}
              variant="city"
            >
              {t(`intents.${value}`)}
            </ChoiceTile>
          ))}
        </ChoiceGroup>
        <ChoiceGroup id="valuation-city" legend={t('city')} layout="chips" error={error('city')}>
          {cityValues.map((city) => (
            <ChoiceTile
              key={city}
              type="radio"
              name="city"
              value={city}
              checked={false}
              variant="city"
            >
              {tCities(city)}
            </ChoiceTile>
          ))}
        </ChoiceGroup>
        <ChoiceGroup id="valuation-type" legend={t('type')} layout="tiles" error={error('type')}>
          {propertyTypeValues.map((type) => (
            <ChoiceTile
              key={type}
              type="radio"
              name="type"
              value={type}
              checked={false}
              variant="type"
              icon={<Icon icon={propertyTypeIcons[type]} />}
            >
              {tTypes(type)}
            </ChoiceTile>
          ))}
        </ChoiceGroup>
        <div className={styles.valuationFormRow}>
          <TextField
            name="size"
            label={t('size')}
            inputMode="numeric"
            autoComplete="off"
            dir="ltr"
            required
            error={error('size')}
          />
          <ChoiceGroup id="valuation-bedrooms" legend={t('bedrooms')} layout="chips">
            {valuationBedroomValues.map((count, index) => (
              <ChoiceTile
                key={count}
                type="radio"
                name="bedrooms"
                value={count}
                checked={false}
                ariaLabel={
                  index === valuationBedroomValues.length - 1
                    ? t('bedroomsAtLeast', { count: Number(count) })
                    : undefined
                }
              >
                {count === '0'
                  ? t('bedroomsStudio')
                  : index === valuationBedroomValues.length - 1
                    ? `${count}+`
                    : count}
              </ChoiceTile>
            ))}
          </ChoiceGroup>
        </div>
        <TextField
          name="address"
          label={t('address')}
          hint={t('addressHint')}
          autoComplete="street-address"
          required
          maxLength={addressMaxLength}
          error={error('address')}
        />
      </fieldset>

      <fieldset className={styles.valuationFormPart}>
        <legend className={styles.valuationFormTitle}>{t('youTitle')}</legend>
        <div className={styles.valuationFormRow}>
          <TextField
            name="name"
            label={t('name')}
            autoComplete="name"
            required
            maxLength={80}
            error={error('name')}
          />
          <TextField
            name="phone"
            type="tel"
            label={t('phone')}
            autoComplete="tel"
            inputMode="tel"
            dir="ltr"
            required
            error={error('phone')}
          />
        </div>
        <Checkbox
          name="consent"
          required
          label={
            <>
              {t('consent')} <Link href="/legal/privacy">{t('privacy')}</Link>
            </>
          }
          error={error('consent')}
        />
      </fieldset>

      <SpamGuard label={t('trap')} />
      <Button type="submit" size="lg" loading={pending} className={styles.valuationFormSubmit}>
        {t('submit')}
      </Button>
    </form>
  );
}
