'use client';

import { ArrowRight, MessageCircle } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { startTransition, useActionState, useRef, useState, type FormEvent } from 'react';
import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { Link } from '@/i18n/navigation';
import { cityValues } from '@/lib/data/vocabulary';
import { sendContactMessage, type ContactState } from '@/lib/forms/contact';
import {
  checkContact,
  contactAnswerValues,
  contactFields,
  contactTopicValues,
  messageLimits,
  type ContactErrors,
  type ContactField,
} from '@/lib/forms/contactRules';
import { Checkbox } from '../Checkbox';
import { ChoiceGroup } from '../ChoiceGroup';
import { ChoiceTile } from '../ChoiceTile';
import { RadioGroup } from '../RadioGroup';
import { RequestThanks } from '../RequestThanks';
import { SpamGuard } from '../SpamGuard';
import { TextAreaField } from '../TextAreaField';
import { TextField } from '../TextField';
import styles from './ContactForm.module.scss';

type ContactFormProps = {
  /** WhatsApp link shown after sending, message already written. */
  whatsappHref: string;
};

const initialState: ContactState = { status: 'idle' };
const fieldNames = new Set<string>(contactFields);

/**
 * The Contact page's message form: topic, name, phone, city, email, message, how to answer and
 * consent. Checked in the browser before sending and again on the server; once sent, a thank-you
 * replaces the form. Works without JavaScript (the server action answers).
 */
export function ContactForm({ whatsappHref }: ContactFormProps) {
  const t = useTranslations('contactPage.form');
  const tSuccess = useTranslations('contactPage.success');
  const tCities = useTranslations('cities');
  const [state, action, pending] = useActionState(sendContactMessage, initialState);
  const [errors, setErrors] = useState<ContactErrors>({});
  const formRef = useRef<HTMLFormElement>(null);

  // The server refused (rare: the browser checks first).
  const [answered, setAnswered] = useState(state);
  if (answered !== state) {
    setAnswered(state);
    if (state.status === 'invalid') setErrors(state.errors);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    // With JavaScript the action is called by hand so React does not clear the fields.
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const { errors: found } = checkContact(data);
    setErrors(found);
    if (Object.keys(found).length) {
      requestAnimationFrame(() => {
        formRef.current
          ?.querySelector<HTMLElement>('[aria-invalid="true"], [data-invalid="true"] input')
          ?.focus();
      });
      return;
    }
    startTransition(() => action(data));
  }

  if (state.status === 'success') {
    return (
      <RequestThanks
        title={state.name ? tSuccess('title', { name: state.name }) : tSuccess('titleAnonymous')}
        text={tSuccess('text')}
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

  const error = (field: ContactField) => {
    const found = errors[field];
    if (!found) return undefined;
    return found === 'needed' ? t('errors.emailNeeded') : t(`errors.${field}`);
  };

  return (
    <form
      ref={formRef}
      action={action}
      onSubmit={submit}
      onChange={(event) => {
        const target = event.target as unknown as HTMLInputElement;
        // An answer changed: its error goes until the next check. Choosing "email" may
        // clear the email field's "needed" error too.
        if (fieldNames.has(target.name) && errors[target.name as ContactField]) {
          setErrors(({ [target.name as ContactField]: _cleared, ...rest }) => rest);
        }
        if (target.name === 'answer' && errors.email === 'needed') {
          setErrors(({ email: _cleared, ...rest }) => rest);
        }
      }}
      noValidate
      className={styles.contactForm}
      aria-label={t('label')}
    >
      {state.status === 'failed' && <Alert tone="error">{t('errors.failed')}</Alert>}
      {Object.keys(errors).length > 0 && <Alert tone="error">{t('errors.summary')}</Alert>}

      <ChoiceGroup id="contact-topic" legend={t('topic')} layout="chips" error={error('topic')}>
        {contactTopicValues.map((topic) => (
          <ChoiceTile
            key={topic}
            type="radio"
            name="topic"
            value={topic}
            checked={false}
            variant="city"
          >
            {t(`topics.${topic}`)}
          </ChoiceTile>
        ))}
      </ChoiceGroup>

      <div className={styles.contactFormRow}>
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

      <ChoiceGroup id="contact-city" legend={t('city')} layout="chips">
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
        <ChoiceTile type="radio" name="city" value="" checked={false} variant="city">
          {t('cityAny')}
        </ChoiceTile>
      </ChoiceGroup>

      <TextField
        name="email"
        type="email"
        label={t('email')}
        hint={t('emailHint')}
        autoComplete="email"
        dir="ltr"
        optional
        maxLength={254}
        error={error('email')}
      />

      <TextAreaField
        name="message"
        label={t('message')}
        hint={t('messageHint', { min: messageLimits.min })}
        required
        maxLength={messageLimits.max}
        error={error('message')}
      />

      <RadioGroup
        legend={t('answer')}
        name="answer"
        inline
        required
        defaultValue="whatsapp"
        options={contactAnswerValues.map((value) => ({ value, label: t(`answers.${value}`) }))}
        error={error('answer')}
      />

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

      <SpamGuard label={t('trap')} />
      <Button type="submit" size="lg" loading={pending} className={styles.contactFormSubmit}>
        {t('submit')}
      </Button>
    </form>
  );
}
