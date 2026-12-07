'use client';

import clsx from 'clsx';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { useTranslations } from 'next-intl';
import {
  startTransition,
  useActionState,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from 'react';
import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import type { Mode } from '@/lib/data/schemas';
import { requestHome, type HomeRequestState } from '@/lib/forms/homeRequest';
import {
  checkHomeRequest,
  fieldStep,
  homeRequestSteps,
  type HomeRequestErrors,
  type HomeRequestField,
  type HomeRequestStep,
} from '@/lib/forms/homeRequestRules';
import { SpamGuard } from '../SpamGuard';
import { HomeRequestReview } from './HomeRequestReview';
import { StepContact, StepWhat, StepWhere } from './HomeRequestSteps';
import styles from './HomeRequestForm.module.scss';

type HomeRequestFormProps = {
  /** Lowest and highest price on offer per mode (whole dirhams), the budget slider's ends. */
  budgetRanges: Record<Mode, [number, number]>;
  /** WhatsApp link shown after sending, message already written. */
  whatsappHref: string;
};

const initialState: HomeRequestState = { status: 'idle' };

/** The error each input clears when it changes (both budget fields share one). */
const errorFieldOf: Record<string, HomeRequestField> = {
  mode: 'mode',
  cities: 'cities',
  minBudget: 'budget',
  maxBudget: 'budget',
  timing: 'timing',
  name: 'name',
  phone: 'phone',
  email: 'email',
  language: 'language',
  notes: 'notes',
  consent: 'consent',
};

/** Index of the first step holding one of these errors (0 when none). */
function firstStepWith(errors: HomeRequestErrors): number {
  const index = homeRequestSteps.findIndex((name) =>
    Object.keys(errors).some((field) => fieldStep[field as HomeRequestField] === name),
  );
  return Math.max(index, 0);
}
/** The three steps, then the review (index 3). */
const reviewIndex = homeRequestSteps.length;

/**
 * "Find me a home": three steps (what → where and budget → how to reach you), a review, then a
 * thank-you in place of the form. One `<form>` holds every field; with JavaScript one step shows
 * at a time and each is checked before the next; without it all steps show and the server checks
 * everything.
 */
export function HomeRequestForm({ budgetRanges, whatsappHref }: HomeRequestFormProps) {
  const t = useTranslations('findHome.form');
  const tSuccess = useTranslations('findHome.success');
  const [state, action, pending] = useActionState(requestHome, initialState);
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<HomeRequestErrors>({});
  const [mode, setMode] = useState<Mode>();
  const [review, setReview] = useState<FormData>();
  const formRef = useRef<HTMLFormElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  const doneRef = useRef<HTMLHeadingElement>(null);

  // After a step change, move focus to its heading so screen readers hear where they are.
  useEffect(() => {
    if (moved.current) headingRef.current?.focus();
  }, [step]);

  // Sent: the form is replaced, so focus moves to the thank-you.
  useEffect(() => {
    if (state.status === 'success') doneRef.current?.focus();
  }, [state.status]);

  // The server refused (rare: the browser checks each step): open the first step with an error.
  // Handled during render, React's pattern for state that follows a new answer.
  const [answered, setAnswered] = useState(state);
  if (answered !== state) {
    setAnswered(state);
    if (state.status === 'invalid') {
      setErrors(state.errors);
      setStep(firstStepWith(state.errors));
    }
  }

  function goTo(index: number) {
    moved.current = true;
    setStep(index);
  }

  function focusFirstError() {
    requestAnimationFrame(() => {
      const target = formRef.current?.querySelector<HTMLElement>(
        '[aria-invalid="true"], [data-invalid="true"] input',
      );
      target?.focus();
    });
  }

  function next() {
    const form = formRef.current;
    if (!form) return;
    const name = homeRequestSteps[step];
    if (!name) return;
    const { errors: found } = checkHomeRequest(new FormData(form), [name]);
    setErrors(found);
    if (Object.keys(found).length) {
      focusFirstError();
      return;
    }
    if (step + 1 === reviewIndex) setReview(new FormData(form));
    goTo(step + 1);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    // With JavaScript the action is called by hand so React does not clear the fields.
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const { errors: found } = checkHomeRequest(data);
    if (Object.keys(found).length) {
      setErrors(found);
      goTo(firstStepWith(found));
      focusFirstError();
      return;
    }
    startTransition(() => action(data));
  }

  if (state.status === 'success') {
    return (
      <div className={styles.homeRequestDone} role="status">
        <h2 ref={doneRef} tabIndex={-1} className={styles.homeRequestDoneTitle}>
          {state.name ? tSuccess('title', { name: state.name }) : tSuccess('titleAnonymous')}
        </h2>
        <p>{tSuccess('text')}</p>
        <h3 className={styles.homeRequestDoneNext}>{tSuccess('next')}</h3>
        <ol className={styles.homeRequestDoneSteps}>
          {(['one', 'two', 'three'] as const).map((key) => (
            <li key={key}>{tSuccess(`steps.${key}`)}</li>
          ))}
        </ol>
        <div className={styles.homeRequestDoneActions}>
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
        </div>
      </div>
    );
  }

  const stepName: HomeRequestStep | 'review' = homeRequestSteps[step] ?? 'review';
  const panel = (index: number, name: HomeRequestStep, children: ReactNode) => (
    <section
      className={clsx(styles.homeRequestStep, step === index && styles.homeRequestStepIsActive)}
      aria-labelledby={`home-step-${name}`}
    >
      <h2
        id={`home-step-${name}`}
        ref={step === index ? headingRef : undefined}
        tabIndex={-1}
        className={styles.homeRequestStepTitle}
      >
        <span className={styles.homeRequestStepNumber} aria-hidden="true">
          {index + 1}
        </span>
        {t(`steps.${name}`)}
      </h2>
      {children}
    </section>
  );

  return (
    <form
      ref={formRef}
      action={action}
      onSubmit={submit}
      onChange={(event) => {
        const target = event.target as unknown as HTMLInputElement;
        if (target.name === 'mode') setMode(target.value as Mode);
        // An answer changed: its error goes until the next check.
        const field = errorFieldOf[target.name];
        if (field && errors[field]) {
          setErrors(({ [field]: _cleared, ...rest }) => rest);
        }
      }}
      className={styles.homeRequestForm}
      aria-label={t('label')}
      noValidate
    >
      <div className={styles.homeRequestProgress}>
        <p className={styles.homeRequestProgressText} aria-live="polite">
          {t('progress', { step: Math.min(step + 1, reviewIndex + 1), count: reviewIndex + 1 })}
          {' · '}
          {t(`steps.${stepName}`)}
        </p>
        <ol className={styles.homeRequestProgressBar} aria-hidden="true">
          {[...homeRequestSteps, 'review' as const].map((name, index) => (
            <li
              key={name}
              className={clsx(
                styles.homeRequestProgressSegment,
                index <= step && styles.homeRequestProgressSegmentIsDone,
              )}
            />
          ))}
        </ol>
      </div>

      {state.status === 'failed' && <Alert tone="error">{t('errors.failed')}</Alert>}
      {state.status === 'invalid' && <Alert tone="error">{t('errors.summary')}</Alert>}

      {panel(0, 'what', <StepWhat errors={errors} />)}
      {panel(1, 'where', <StepWhere errors={errors} mode={mode} budgetRanges={budgetRanges} />)}
      {panel(2, 'contact', <StepContact errors={errors} />)}

      {step === reviewIndex && review && (
        <section className={styles.homeRequestStepIsActive} aria-labelledby="home-step-review">
          <h2
            id="home-step-review"
            ref={headingRef}
            tabIndex={-1}
            className={styles.homeRequestStepTitle}
          >
            <span className={styles.homeRequestStepNumber} aria-hidden="true">
              {reviewIndex + 1}
            </span>
            {t('steps.review')}
          </h2>
          <HomeRequestReview
            data={review}
            onEdit={(name) => goTo(homeRequestSteps.indexOf(name))}
          />
        </section>
      )}

      <SpamGuard label={t('trap')} />

      {/* With JavaScript: back / continue, then send from the review. */}
      <div className={styles.homeRequestNav}>
        {step > 0 && (
          <Button type="button" variant="outline" onClick={() => goTo(step - 1)}>
            {t('back')}
          </Button>
        )}
        {/*
          Separate keys: reusing one <button> would turn it into a submit button while
          the "Continue" click is still being handled, and send the form without the review.
        */}
        {step < reviewIndex ? (
          <Button
            key="next"
            type="button"
            onClick={next}
            iconEnd={<Icon icon={ArrowRight} mirrorInRtl />}
            className={styles.homeRequestNavNext}
          >
            {t('next')}
          </Button>
        ) : (
          <Button
            key="submit"
            type="submit"
            loading={pending}
            className={styles.homeRequestNavNext}
          >
            {t('submit')}
          </Button>
        )}
      </div>
      {/* Without JavaScript every step shows and this button sends the form. */}
      <div className={styles.homeRequestNoScript}>
        <Button type="submit">{t('submit')}</Button>
      </div>
    </form>
  );
}
