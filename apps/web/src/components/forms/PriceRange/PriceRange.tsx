'use client';

import { useLocale } from 'next-intl';
import { useEffect, useId, useMemo, useRef, useState } from 'react';
import type { Locale } from '@/i18n/routing';
import { formatMoney } from '@/lib/format/money';
import styles from './PriceRange.module.scss';

const steps = 100;
const binCount = 24;

type PriceRangeProps = {
  /** Prices of the homes the other filters keep (whole dirhams). */
  prices: number[];
  min?: number;
  max?: number;
  /** `id` of the form the fields belong to, when they sit outside it. */
  form?: string;
  labels: { min: string; max: string; any: string; minPrice: string; maxPrice: string };
  /** Names of the two typed fields sent with the form. */
  names?: { min: string; max: string };
  /** Draws the bars of the prices on offer above the slider. */
  histogram?: boolean;
};

/** Rounds to two significant digits so slider values read like prices (1,600,000, 22,000). */
function roundPrice(value: number): number {
  if (value < 100) return Math.round(value);
  const magnitude = 10 ** (Math.floor(Math.log10(value)) - 1);
  return Math.round(value / magnitude) * magnitude;
}

/**
 * Price filter: a histogram of the prices on offer, a two-handle slider and two typed fields.
 * Prices run from hundreds of dirhams a night to millions, so the scale is logarithmic. The typed
 * fields are the ones sent with the form; the slider fills them in.
 */
export function PriceRange({
  prices,
  min,
  max,
  form,
  labels,
  names = { min: 'minPrice', max: 'maxPrice' },
  histogram = true,
}: PriceRangeProps) {
  const locale = useLocale() as Locale;
  const id = useId();
  const minRef = useRef<HTMLInputElement>(null);
  const maxRef = useRef<HTMLInputElement>(null);

  const scale = useMemo(() => {
    const low = Math.min(...prices);
    const high = Math.max(...prices);
    if (prices.length < 2 || low <= 0 || low === high) return undefined;
    const lnLow = Math.log(low);
    const span = Math.log(high) - lnLow;
    const toValue = (position: number) =>
      position <= 0
        ? low
        : position >= steps
          ? high
          : roundPrice(Math.exp(lnLow + (position / steps) * span));
    const toPosition = (value: number) =>
      Math.min(
        steps,
        Math.max(0, Math.round(((Math.log(Math.max(value, 1)) - lnLow) / span) * steps)),
      );
    const bins = Array.from({ length: binCount }, () => 0);
    for (const price of prices) {
      const index = Math.min(
        binCount - 1,
        Math.floor(((Math.log(price) - lnLow) / span) * binCount),
      );
      bins[index] = (bins[index] ?? 0) + 1;
    }
    return { toValue, toPosition, bins, most: Math.max(...bins) };
  }, [prices]);

  const fromProps = (): [number, number] => [
    scale && min !== undefined ? scale.toPosition(min) : 0,
    scale && max !== undefined ? scale.toPosition(max) : steps,
  ];
  const [positions, setPositions] = useState<[number, number]>(fromProps);

  // Follow the URL after a navigation (another filter, "Clear all"): the handles move during
  // render (React's pattern for state derived from props), the typed fields in an effect.
  const [syncedWith, setSyncedWith] = useState({ min, max, scale });
  if (syncedWith.min !== min || syncedWith.max !== max || syncedWith.scale !== scale) {
    setSyncedWith({ min, max, scale });
    setPositions(fromProps());
  }
  useEffect(() => {
    for (const [ref, value] of [
      [minRef, min],
      [maxRef, max],
    ] as const) {
      if (ref.current && document.activeElement !== ref.current) {
        ref.current.value = value === undefined ? '' : String(value);
      }
    }
  }, [min, max]);

  const money = (value: number) => formatMoney(value, locale);

  function slide(handle: 0 | 1, position: number) {
    if (!scale) return;
    const next: [number, number] = [...positions];
    next[handle] =
      handle === 0 ? Math.min(position, positions[1]) : Math.max(position, positions[0]);
    setPositions(next);
    const field = handle === 0 ? minRef.current : maxRef.current;
    const atEnd = handle === 0 ? next[0] === 0 : next[1] === steps;
    if (field) field.value = atEnd ? '' : String(scale.toValue(next[handle]));
  }

  function release(handle: 0 | 1) {
    // Tell the filter form the typed field changed.
    const field = handle === 0 ? minRef.current : maxRef.current;
    field?.dispatchEvent(new Event('change', { bubbles: true }));
  }

  function typed(handle: 0 | 1, raw: string) {
    if (!scale) return;
    const value = Number(raw.replace(/[^0-9]/g, ''));
    const next: [number, number] = [...positions];
    next[handle] =
      raw.trim() === '' || !Number.isFinite(value)
        ? handle === 0
          ? 0
          : steps
        : scale.toPosition(value);
    setPositions(next);
  }

  return (
    <div className={styles.priceRange}>
      {scale && (
        <>
          {histogram && (
            <svg
              className={styles.priceRangeBars}
              viewBox={`0 0 ${binCount * 11} 48`}
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              {scale.bins.map((count, index) => {
                const height = count === 0 ? 2 : 6 + (count / scale.most) * 42;
                const position = ((index + 0.5) / binCount) * steps;
                const inRange = position >= positions[0] && position <= positions[1];
                return (
                  <rect
                    key={index}
                    x={index * 11}
                    y={48 - height}
                    width={8}
                    height={height}
                    className={inRange ? styles.priceRangeBarIn : styles.priceRangeBarOut}
                  />
                );
              })}
            </svg>
          )}
          <div className={styles.priceRangeTrack}>
            <span
              className={styles.priceRangeFill}
              style={{
                insetInlineStart: `${positions[0]}%`,
                insetInlineEnd: `${steps - positions[1]}%`,
              }}
              aria-hidden="true"
            />
            {([0, 1] as const).map((handle) => (
              <input
                key={handle}
                type="range"
                min={0}
                max={steps}
                step={1}
                value={positions[handle]}
                aria-label={handle === 0 ? labels.minPrice : labels.maxPrice}
                aria-valuetext={
                  (handle === 0 && positions[0] === 0) || (handle === 1 && positions[1] === steps)
                    ? labels.any
                    : money(scale.toValue(positions[handle]))
                }
                className={styles.priceRangeHandle}
                onChange={(event) => slide(handle, Number(event.currentTarget.value))}
                onPointerUp={() => release(handle)}
                onKeyUp={() => release(handle)}
              />
            ))}
          </div>
        </>
      )}
      <div className={styles.priceRangeFields}>
        <label className={styles.priceRangeField} htmlFor={`${id}-min`}>
          {labels.min}
          <input
            ref={minRef}
            id={`${id}-min`}
            type="text"
            inputMode="numeric"
            autoComplete="off"
            name={names.min}
            form={form}
            defaultValue={min ?? ''}
            placeholder={labels.any}
            className={styles.priceRangeInput}
            onInput={(event) => typed(0, event.currentTarget.value)}
          />
        </label>
        <span className={styles.priceRangeDash} aria-hidden="true">
          –
        </span>
        <label className={styles.priceRangeField} htmlFor={`${id}-max`}>
          {labels.max}
          <input
            ref={maxRef}
            id={`${id}-max`}
            type="text"
            inputMode="numeric"
            autoComplete="off"
            name={names.max}
            form={form}
            defaultValue={max ?? ''}
            placeholder={labels.any}
            className={styles.priceRangeInput}
            onInput={(event) => typed(1, event.currentTarget.value)}
          />
        </label>
      </div>
    </div>
  );
}
