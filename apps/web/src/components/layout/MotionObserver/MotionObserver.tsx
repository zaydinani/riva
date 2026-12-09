'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/** What can appear on its own. Only the outermost match in a branch moves (no double moves). */
const targetSelector = [
  'h2',
  'h3',
  'h4',
  'p',
  'li',
  'article',
  'figure',
  'blockquote',
  'dl',
  'form',
  'table',
  'details',
  'a',
  'button',
  '[role="img"]',
  '[role="tablist"]',
  '[role="tabpanel"]',
].join(',');

/** Never moved: maps, dialogs, anything a component opts out with `data-reveal-skip`. */
const skipSelector = '[data-reveal-skip], .leaflet-container, dialog, [hidden]';

/** Items of one group appear one after the other, at most this many steps apart. */
const maxSteps = 6;

/**
 * Lets the content of every section after the first, and the footer, rise into view as the
 * visitor scrolls (the first section has its own CSS entrance). Only what starts below the
 * screen is touched, so nothing visible ever disappears; without JavaScript or with reduced
 * motion the page stays as it is. Renders nothing.
 */
export function MotionObserver() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const finish = (element: HTMLElement) => {
      element.removeAttribute('data-reveal');
      element.removeAttribute('data-reveal-step');
      element.style.removeProperty('--reveal-delay');
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const element = entry.target as HTMLElement;
          observer.unobserve(element);
          element.setAttribute('data-reveal', 'shown');
          const step = Number(element.dataset.revealStep ?? 0);
          // The transition (900 ms) plus its delay (80 ms a step), then the element is left as it was.
          window.setTimeout(() => finish(element), 1000 + step * 80);
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    );

    const frame = window.requestAnimationFrame(() => {
      const fold = window.innerHeight;
      const groups = document.querySelectorAll<HTMLElement>(
        'main > section:not(:first-child), main > div > section:not(:first-child), body > footer',
      );

      for (const group of groups) {
        const marked: HTMLElement[] = [];
        for (const element of group.querySelectorAll<HTMLElement>(targetSelector)) {
          if (element.closest(skipSelector)) continue;
          if (marked.some((outer) => outer.contains(element))) continue;
          const box = element.getBoundingClientRect();
          if (box.height === 0 || box.top < fold) continue;
          marked.push(element);
        }

        const counts = new Map<Element | null, number>();
        for (const element of marked) {
          const index = counts.get(element.parentElement) ?? 0;
          counts.set(element.parentElement, index + 1);
          const step = index % maxSteps;
          element.dataset.revealStep = String(step);
          element.style.setProperty('--reveal-delay', `calc(var(--reveal-stagger) * ${step})`);
          element.setAttribute('data-reveal', 'pending');
          observer.observe(element);
        }
      }
    });

    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      document.querySelectorAll<HTMLElement>('[data-reveal]').forEach(finish);
    };
  }, [pathname]);

  return null;
}
