'use client';

import { useEffect, useRef } from 'react';

/** How far down (share of the screen height) the header comes back and stays. */
const PIN_AFTER = 0.6;

/**
 * Tells the header where the page is scrolled, as `data-scroll` on the `<header>`:
 * `top` (in place), `hidden` (slid away while the visitor starts scrolling), `pinned` (back,
 * fixed on top for the rest of the page). Renders nothing itself.
 */
export function HeaderScroll() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const header = ref.current?.closest('header');
    if (!header) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const state =
        y <= header.offsetHeight ? 'top' : y < window.innerHeight * PIN_AFTER ? 'hidden' : 'pinned';
      if (header.dataset.scroll !== state) header.dataset.scroll = state;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(frame);
      delete header.dataset.scroll;
    };
  }, []);

  return <span ref={ref} hidden />;
}
