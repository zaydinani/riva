'use client';

import { useEffect, useRef } from 'react';
import { useRouter } from '@/i18n/navigation';
import { listingQueryHref, parseListingQuery, type RawSearchParams } from '@/lib/data/listingQuery';

/** Fields emptied when another one changes: prices mean something else per offer. */
const clearedBy: Record<string, string[]> = { mode: ['minPrice', 'maxPrice'] };

/** Wait this long after the last change before loading the results (sliders, typing). */
const settleMs = 250;

type ListingFilterFormProps = {
  /** `id` the filter inputs point to with their `form` attribute. */
  id: string;
  /** The Properties page in this language (plain form submit without JavaScript). */
  action: string;
};

/**
 * The Properties filters' form. The inputs live all over the page (tabs at the top, panel,
 * sort) and join it with `form="…"`. Without JavaScript it is a plain GET form ("Show N homes").
 * With JavaScript every change updates the URL at once, keeping the scroll position, and the
 * server renders the new results.
 */
export function ListingFilterForm({ id, action }: ListingFilterFormProps) {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const form = formRef.current;
    if (!form) return;

    const navigate = () => {
      window.clearTimeout(timer.current);
      const params: RawSearchParams = {};
      for (const [name, value] of new FormData(form)) {
        if (typeof value !== 'string' || value === '') continue;
        const current = params[name];
        params[name] = current === undefined ? value : [current, value].flat();
      }
      // A changed filter starts again from the first homes.
      const query = { ...parseListingQuery(params), page: 1 };
      router.replace(listingQueryHref(query), { scroll: false });
    };

    const onChange = (event: Event) => {
      const field = event.target as HTMLInputElement | HTMLSelectElement;
      if (field.form !== form) return;
      for (const name of clearedBy[field.name] ?? []) {
        for (const element of document.querySelectorAll<HTMLInputElement>(
          `[form="${id}"][name="${name}"]`,
        )) {
          element.value = '';
        }
      }
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(navigate, settleMs);
    };

    const onSubmit = (event: SubmitEvent) => {
      event.preventDefault();
      navigate();
    };

    document.addEventListener('change', onChange);
    form.addEventListener('submit', onSubmit);
    return () => {
      document.removeEventListener('change', onChange);
      form.removeEventListener('submit', onSubmit);
      window.clearTimeout(timer.current);
    };
  }, [id, router]);

  return <form ref={formRef} id={id} action={action} method="get" />;
}
