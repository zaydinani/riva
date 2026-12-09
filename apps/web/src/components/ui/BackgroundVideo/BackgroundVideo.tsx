'use client';

import clsx from 'clsx';
import { useEffect, useState } from 'react';
import styles from './BackgroundVideo.module.scss';

type BackgroundVideoProps = {
  /** YouTube video id (the `v=` part of its address). */
  youtubeId: string;
  /** Second the video starts at. */
  start?: number;
  /** Name of the frame for assistive technology (the frame itself is hidden from them). */
  title: string;
  className?: string;
};

/** Saved-data mode (some phones): no film, the dark background stays. */
function savesData() {
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return connection?.saveData === true;
}

/**
 * Muted, looping YouTube film that covers its parent like a background photo. It loads only
 * in the browser, never with reduced motion or saved data, and fades in once the player has
 * started, so YouTube's own title bar never shows. Decorative: hidden from assistive
 * technology and from the keyboard.
 */
export function BackgroundVideo({ youtubeId, start = 0, title, className }: BackgroundVideoProps) {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const still =
      typeof window.matchMedia !== 'function' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Mount the player after the first paint, so the page itself is never kept waiting.
    if (!still && !savesData()) {
      const timer = window.setTimeout(() => setEnabled(true), 300);
      return () => window.clearTimeout(timer);
    }
  }, []);

  if (!enabled) return null;

  const params = new URLSearchParams({
    autoplay: '1',
    mute: '1',
    loop: '1',
    playlist: youtubeId,
    controls: '0',
    disablekb: '1',
    fs: '0',
    playsinline: '1',
    rel: '0',
    iv_load_policy: '3',
    modestbranding: '1',
    start: String(start),
  });

  return (
    <div
      className={clsx(
        styles.backgroundVideo,
        visible && styles.backgroundVideoIsVisible,
        className,
      )}
      aria-hidden="true"
    >
      <iframe
        className={styles.backgroundVideoFrame}
        src={`https://www.youtube-nocookie.com/embed/${youtubeId}?${params.toString()}`}
        title={title}
        tabIndex={-1}
        allow="autoplay; encrypted-media; picture-in-picture"
        referrerPolicy="strict-origin-when-cross-origin"
        // The player shows its title for a moment after loading; wait before fading in.
        onLoad={() => window.setTimeout(() => setVisible(true), 1800)}
      />
    </div>
  );
}
