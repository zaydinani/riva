'use client';

import { useEffect, useRef } from 'react';
import { VisuallyHidden } from '../VisuallyHidden';

type CountUpProps = {
  /** The number as it is shown ("96", "1,250", "92 %", "1 h"); its first number counts up. */
  children: string;
  /** Where counting starts (a year looks better starting a few decades earlier). */
  from?: number;
  /** Length of the count, in milliseconds. */
  duration?: number;
};

type Parsed = { prefix: string; value: number; separator: string | null; suffix: string };

/** Finds the first number in a text, with its thousands separator ("1,250", "1 250"). */
export function parseCount(text: string): Parsed | null {
  const match = /\d{1,3}(?:([,.\s  ])\d{3})+|\d+/.exec(text);
  if (!match) return null;
  return {
    prefix: text.slice(0, match.index),
    value: Number(match[0].replace(/\D/g, '')),
    separator: match[1] ?? null,
    suffix: text.slice(match.index + match[0].length),
  };
}

/** The same text with another number in it, grouped like the original. */
export function formatCount(parsed: Parsed, value: number): string {
  const digits = String(value);
  const grouped = parsed.separator
    ? digits.replace(/\B(?=(\d{3})+(?!\d))/g, parsed.separator)
    : digits;
  return `${parsed.prefix}${grouped}${parsed.suffix}`;
}

/**
 * A number that counts up when it scrolls into view. The page is rendered with the real value
 * (no JavaScript, search engines and screen readers always get it); only the visible copy moves.
 * A number already on screen when the page opens keeps its value: counting it would repaint
 * the first screen and delay its largest paint (Lighthouse LCP). Nothing moves for visitors
 * who ask for less motion.
 */
export function CountUp({ children, from = 0, duration = 1600 }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = ref.current;
    const parsed = parseCount(children);
    if (
      !element ||
      !parsed ||
      typeof IntersectionObserver === 'undefined' ||
      typeof window.matchMedia !== 'function' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    // On the first screen at load: shown as it is, no count.
    if (element.getBoundingClientRect().top < window.innerHeight) return;

    const start = Math.min(from, parsed.value);
    let frame = 0;
    element.textContent = formatCount(parsed, start);

    const run = () => {
      const began = performance.now();
      const tick = (now: number) => {
        const progress = Math.min(1, (now - began) / duration);
        const eased = 1 - (1 - progress) ** 4;
        element.textContent = formatCount(
          parsed,
          Math.round(start + (parsed.value - start) * eased),
        );
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        run();
      },
      { threshold: 0.6 },
    );
    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      element.textContent = children;
    };
  }, [children, from, duration]);

  return (
    <>
      <span ref={ref} aria-hidden="true">
        {children}
      </span>
      <VisuallyHidden>{children}</VisuallyHidden>
    </>
  );
}
