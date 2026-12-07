'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import styles from './ListingLocation.module.scss';

// Leaflet touches `window`: loaded in the browser, and only once the map is near the screen.
const AreaMapCanvas = dynamic(() => import('./AreaMapCanvas'), { ssr: false, loading: () => null });

type AreaMapProps = {
  lat: number;
  lng: number;
  /** Name of the map region. */
  label: string;
  /** Line over the map ("Approximate area · exact address once…"). */
  note: string;
};

/** The area around a home on a real map, loaded when the visitor scrolls close to it. */
export function AreaMap({ lat, lng, label, note }: AreaMapProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (typeof IntersectionObserver === 'undefined') {
      // Old browsers: load straight away rather than never.
      const timer = setTimeout(() => setNear(true), 0);
      return () => clearTimeout(timer);
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setNear(true);
          observer.disconnect();
        }
      },
      { rootMargin: '400px 0px' },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={styles.listingLocationMap} role="region" aria-label={label}>
      {near && <AreaMapCanvas lat={lat} lng={lng} className={styles.listingLocationCanvas} />}
      <p className={styles.listingLocationNote}>{note}</p>
    </div>
  );
}
