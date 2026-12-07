'use client';

import clsx from 'clsx';
import { Minus, Plus } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { useActionState, useEffect, useRef, type ReactNode } from 'react';
import { brand } from '@/brand.config';
import { ContactFields } from '@/components/forms/ContactFields';
import { FieldError } from '@/components/forms/Field';
import { SpamGuard } from '@/components/forms/SpamGuard';
import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { Price } from '@/components/ui/Price';
import type { Locale } from '@/i18n/routing';
import { stayCost } from '@/lib/booking/stayDates';
import { whatsappUrl } from '@/lib/contact/whatsapp';
import { requestStay } from '@/lib/forms/propertyRequests';
import { requestInitialState } from '@/lib/forms/propertyRequestState';
import { formatDate, formatMoney } from '@/lib/format';
import { noon, useStayBooking, useStayHint } from '../StayBooking';
import styles from './BookingCard.module.scss';

type BookingCardProps = {
  listingId: string;
  title: string;
  reference: string;
  /** Price per night, whole dirhams. */
  nightly: number;
  cleaningFee: number;
  /** First name of the advisor ("Ask Salma on WhatsApp"). */
  advisorName: string;
  /** Server-rendered advisor line at the bottom. */
  advisorCard: ReactNode;
};

/**
 * "Book this stay", beside the page: price per night, the dates chosen in the calendar, guests,
 * the cost (nights, cleaning, no agency fee, total) and a request sent with a server action.
 * Nothing is paid here; the advisor confirms by WhatsApp.
 */
export function BookingCard({
  listingId,
  title,
  reference,
  nightly,
  cleaningFee,
  advisorName,
  advisorCard,
}: BookingCardProps) {
  const t = useTranslations('property.booking');
  const tProperty = useTranslations('property');
  const tUnits = useTranslations('units');
  const locale = useLocale() as Locale;
  const { selection, guests, setGuests, maxGuests, nights, rules } = useStayBooking();
  const hint = useStayHint();
  const [state, action, pending] = useActionState(requestStay, requestInitialState);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.status === 'invalid') {
      formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
    }
  }, [state]);

  const { checkIn, checkOut } = selection;
  const hasRange = Boolean(checkIn && checkOut);
  const cost = stayCost(nightly, nights, cleaningFee);
  const money = (amount: number) => formatMoney(amount, locale);
  const short = (day: string) => formatDate(noon(day), locale, 'short');
  const errors = state.status === 'invalid' ? state.errors : {};
  const values = state.status === 'idle' ? {} : state.values;

  const whatsappMessage =
    checkIn && checkOut
      ? t('whatsappDates', {
          title,
          ref: reference,
          from: short(checkIn),
          to: short(checkOut),
          count: guests,
        })
      : t('whatsappMessage', { title, ref: reference });

  return (
    <section className={styles.bookingCard} aria-labelledby="booking-title">
      <div className={styles.bookingCardTop}>
        <h2 id="booking-title" className={styles.bookingCardHidden}>
          {t('label')}
        </h2>
        <Price amount={nightly} period="night" size="lg" />
        <p className={styles.bookingCardMinimum}>{t('minimum', { count: rules.minNights })}</p>
        <div className={styles.bookingCardDates}>
          {(['checkIn', 'checkOut'] as const).map((key) => (
            <a key={key} href="#dates" className={styles.bookingCardDate}>
              <small className={styles.bookingCardSmall}>{t(key)}</small>
              <b className={styles.bookingCardValue}>
                {selection[key] ? short(selection[key]) : t('addDate')}
              </b>
            </a>
          ))}
        </div>
        <div className={styles.bookingCardGuests}>
          <div>
            <small className={styles.bookingCardSmall} id="booking-guests">
              {t('guests')}
            </small>
            <b className={styles.bookingCardValue} aria-live="polite">
              {tUnits('guests', { count: guests })}
            </b>
          </div>
          <div className={styles.bookingCardStepper} role="group" aria-labelledby="booking-guests">
            <button
              type="button"
              className={styles.bookingCardStep}
              aria-label={t('fewer')}
              disabled={guests <= 1}
              onClick={() => setGuests(guests - 1)}
            >
              <Icon icon={Minus} size="sm" />
            </button>
            <button
              type="button"
              className={styles.bookingCardStep}
              aria-label={t('more')}
              disabled={guests >= maxGuests}
              onClick={() => setGuests(guests + 1)}
            >
              <Icon icon={Plus} size="sm" />
            </button>
          </div>
        </div>
      </div>

      <div className={styles.bookingCardBody}>
        {hasRange ? (
          <dl className={styles.bookingCardCosts}>
            <div className={styles.bookingCardLine}>
              <dt>{t('nights', { price: money(nightly), count: nights })}</dt>
              <dd>{money(cost.nightsCost)}</dd>
            </div>
            {cleaningFee > 0 && (
              <div className={styles.bookingCardLine}>
                <dt>{t('cleaning')}</dt>
                <dd>{money(cleaningFee)}</dd>
              </div>
            )}
            <div className={clsx(styles.bookingCardLine, styles.bookingCardLineMuted)}>
              <dt>{t('agencyFee')}</dt>
              <dd>{t('none')}</dd>
            </div>
            <div className={styles.bookingCardTotal}>
              <dt>{t('total')}</dt>
              <dd>{money(cost.total)}</dd>
            </div>
          </dl>
        ) : (
          <p className={styles.bookingCardHint}>{hint}</p>
        )}

        {state.status === 'success' && checkIn && checkOut ? (
          <Alert tone="success">
            {t('success', {
              name: values.name ?? '',
              advisor: advisorName,
              from: short(checkIn),
              to: short(checkOut),
            })}
          </Alert>
        ) : (
          <form ref={formRef} action={action} className={styles.bookingCardForm} noValidate>
            {state.status === 'failed' && <Alert tone="error">{t('errors.failed')}</Alert>}
            {errors.dates && <FieldError id="booking-dates-error">{t('errors.dates')}</FieldError>}
            <input type="hidden" name="listingId" value={listingId} />
            <input type="hidden" name="checkIn" value={checkIn ?? ''} />
            <input type="hidden" name="checkOut" value={checkOut ?? ''} />
            <input type="hidden" name="guests" value={guests} />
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
            <Button type="submit" size="lg" fullWidth loading={pending}>
              {t('submit')}
            </Button>
          </form>
        )}
        <Button
          href={whatsappUrl(brand.contact.whatsapp, whatsappMessage)}
          variant="outline"
          fullWidth
        >
          {t('whatsapp', { advisor: advisorName })}
        </Button>
        <p className={styles.bookingCardNote}>{t('payNothing', { advisor: advisorName })}</p>
      </div>

      <div className={styles.bookingCardAdvisor}>{advisorCard}</div>
    </section>
  );
}
