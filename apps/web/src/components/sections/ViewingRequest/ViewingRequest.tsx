'use client';

import clsx from 'clsx';
import { Video } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { useActionState, useEffect, useRef, useState, type ReactNode } from 'react';
import { ContactFields } from '@/components/forms/ContactFields';
import { FieldError } from '@/components/forms/Field';
import { SpamGuard } from '@/components/forms/SpamGuard';
import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { VisuallyHidden } from '@/components/ui/VisuallyHidden';
import type { Locale } from '@/i18n/routing';
import { viewingDays, viewingTimes, type ViewingTime } from '@/lib/booking/viewingSlots';
import { useShopToday } from '@/lib/booking/useShopToday';
import { requestViewing } from '@/lib/forms/propertyRequests';
import { requestInitialState } from '@/lib/forms/propertyRequestState';
import { formatDate, intlLocale } from '@/lib/format';
import styles from './ViewingRequest.module.scss';

type ViewingRequestProps = {
  listingId: string;
  /** First name of the advisor ("Ask Omar on WhatsApp"). */
  advisorName: string;
  /** Server-rendered advisor card shown at the top. */
  advisorCard: ReactNode;
  /** WhatsApp link with the message already written (title and reference). */
  whatsappHref: string;
  /** `YYYY-MM-DD` when the page was built; the browser uses its own day once it runs. */
  builtOn: string;
};

/** Midday, so the shop's time zone can never move the date. */
const noon = (day: string) => `${day}T12:00:00Z`;

/**
 * "Book a viewing": the advisor, the next four viewing days and four times as chips, name and
 * phone, sent with a server action (the advisor confirms on WhatsApp). WhatsApp is offered too.
 */
export function ViewingRequest({
  listingId,
  advisorName,
  advisorCard,
  whatsappHref,
  builtOn,
}: ViewingRequestProps) {
  const t = useTranslations('property.viewing');
  const tProperty = useTranslations('property');
  const locale = useLocale() as Locale;
  const today = useShopToday(builtOn);
  const days = viewingDays(today);
  const [chosenDay, setChosenDay] = useState<string>();
  const [time, setTime] = useState<ViewingTime>(viewingTimes[0]);
  const [state, action, pending] = useActionState(requestViewing, requestInitialState);
  const formRef = useRef<HTMLFormElement>(null);
  // A day chosen before midnight may have passed since: fall back to the first one.
  const day = chosenDay && days.includes(chosenDay) ? chosenDay : days[0]!;

  useEffect(() => {
    if (state.status === 'invalid') {
      formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
    }
  }, [state]);

  const weekday = new Intl.DateTimeFormat(intlLocale(locale), {
    weekday: 'short',
    timeZone: 'UTC',
  });
  const dayNumber = new Intl.DateTimeFormat(intlLocale(locale), {
    day: 'numeric',
    timeZone: 'UTC',
  });
  const slot = t('slot', { day: formatDate(noon(day), locale, 'short'), time });
  const errors = state.status === 'invalid' ? state.errors : {};
  const values = state.status === 'idle' ? {} : state.values;

  return (
    <section className={styles.viewingRequest} aria-labelledby="viewing-title" id="viewing">
      {advisorCard}
      <div className={styles.viewingRequestIntro}>
        <h2 id="viewing-title" className={styles.viewingRequestTitle}>
          {t('title')}
        </h2>
        <p className={styles.viewingRequestText}>{t('text')}</p>
      </div>

      {state.status === 'success' ? (
        <Alert tone="success">
          {t('success', { name: values.name ?? '', advisor: advisorName, slot })}
        </Alert>
      ) : (
        <form ref={formRef} action={action} className={styles.viewingRequestForm} noValidate>
          {state.status === 'failed' && <Alert tone="error">{t('errors.failed')}</Alert>}
          <fieldset className={styles.viewingRequestGroup}>
            <legend className={styles.viewingRequestLegend}>{t('day')}</legend>
            <div className={styles.viewingRequestChips}>
              {days.map((option) => (
                <button
                  key={option}
                  type="button"
                  className={clsx(
                    styles.viewingRequestChip,
                    option === day && styles.viewingRequestChipIsOn,
                  )}
                  aria-pressed={option === day}
                  onClick={() => setChosenDay(option)}
                >
                  {/* Screen readers hear the full date; the short weekday and number are for the eye
                      (an aria-label would not contain the visible text, which voice control needs). */}
                  <VisuallyHidden>{formatDate(noon(option), locale, 'long')}</VisuallyHidden>
                  <span className={styles.viewingRequestDow} aria-hidden="true">
                    {weekday.format(new Date(noon(option)))}
                  </span>
                  <span className={styles.viewingRequestNumber} aria-hidden="true">
                    {dayNumber.format(new Date(noon(option)))}
                  </span>
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset className={styles.viewingRequestGroup}>
            <legend className={styles.viewingRequestLegend}>{t('time')}</legend>
            <div className={styles.viewingRequestChips}>
              {viewingTimes.map((option) => (
                <button
                  key={option}
                  type="button"
                  className={clsx(
                    styles.viewingRequestChip,
                    option === time && styles.viewingRequestChipIsOn,
                  )}
                  aria-pressed={option === time}
                  onClick={() => setTime(option)}
                >
                  <span className={styles.viewingRequestNumber}>{option}</span>
                </button>
              ))}
            </div>
            {errors.slot && <FieldError id="viewing-slot-error">{t('errors.slot')}</FieldError>}
          </fieldset>
          <input type="hidden" name="listingId" value={listingId} />
          <input type="hidden" name="day" value={day} />
          <input type="hidden" name="time" value={time} />
          <ContactFields
            labels={{ name: t('name'), phone: t('phone') }}
            errors={{
              name: errors.name ? t('errors.name') : undefined,
              phone: errors.phone ? t('errors.phone') : undefined,
            }}
            values={values}
            version={state.status}
          />
          <SpamGuard label={tProperty('trap')} />
          <Button type="submit" fullWidth loading={pending}>
            {t('submit', { slot })}
          </Button>
        </form>
      )}

      <Button href={whatsappHref} variant="outline" fullWidth>
        {t('whatsapp', { advisor: advisorName })}
      </Button>
      <p className={styles.viewingRequestVideo}>
        <Icon icon={Video} size="sm" />
        {t('video')}
      </p>
    </section>
  );
}
