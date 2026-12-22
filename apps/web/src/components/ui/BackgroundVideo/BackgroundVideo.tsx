'use client';

import clsx from 'clsx';
import { useEffect, useRef, useState } from 'react';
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

/** YouTube player states (IFrame API). */
const ENDED = 0;
const PLAYING = 1;
/** YouTube shows the video title for a moment after it starts: wait before fading in. */
const TITLE_DELAY = 2500;
/** While the film is not playing, ask the player to play again this often. */
const RETRY_EVERY = 3000;
const playerOrigin = 'https://www.youtube-nocookie.com';
/** After the page's load event, wait this long before mounting the player. */
const MOUNT_DELAY = 1500;

/**
 * Muted, looping YouTube film that covers its parent like a background photo. It always plays
 * (owner's choice, also with reduced motion or saved data): the page asks the player to play
 * once it is ready, again whenever it pauses, stalls or the tab comes back into view, and
 * restarts the loop if it ever ends. The player reports its state (IFrame API messages): the
 * film fades in only while it is really playing, so YouTube's own title, spinner and play /
 * pause buttons are never seen; until then the dark background stays. Decorative: hidden from
 * assistive technology, the mouse and the keyboard.
 */
export function BackgroundVideo({ youtubeId, start = 0, title, className }: BackgroundVideoProps) {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const frameRef = useRef<HTMLIFrameElement>(null);

  // Mount the player once the page has loaded, and a moment later: its megabytes of video then
  // never compete with the page's own photos, fonts and scripts on a slow connection.
  useEffect(() => {
    let timer = 0;
    const mount = () => {
      timer = window.setTimeout(() => setEnabled(true), MOUNT_DELAY);
    };
    if (document.readyState === 'complete') mount();
    else window.addEventListener('load', mount, { once: true });
    return () => {
      window.removeEventListener('load', mount);
      window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    let fadeTimer = 0;
    let playing = false;

    const send = (func: string, args: unknown[] = []) =>
      frameRef.current?.contentWindow?.postMessage(
        JSON.stringify({ event: 'command', func, args }),
        playerOrigin,
      );
    const play = () => {
      send('mute');
      send('playVideo');
    };

    const onMessage = (event: MessageEvent) => {
      if (event.origin !== playerOrigin || event.source !== frameRef.current?.contentWindow) return;
      let data: { event?: string; info?: unknown };
      try {
        data = typeof event.data === 'string' ? JSON.parse(event.data) : event.data;
      } catch {
        return;
      }
      if (data.event === 'onReady') play();
      const state =
        data.event === 'onStateChange'
          ? data.info
          : data.event === 'infoDelivery'
            ? (data.info as { playerState?: number } | undefined)?.playerState
            : undefined;
      if (typeof state !== 'number') return;
      window.clearTimeout(fadeTimer);
      playing = state === PLAYING;
      if (playing) {
        fadeTimer = window.setTimeout(() => setVisible(true), TITLE_DELAY);
        return;
      }
      setVisible(false);
      if (state === ENDED) send('seekTo', [start, true]);
      play();
    };

    // Autoplay can be refused or stall (slow network, tab in the background): keep asking.
    const retry = window.setInterval(() => {
      if (!playing && document.visibilityState === 'visible') play();
    }, RETRY_EVERY);
    const onVisible = () => {
      if (document.visibilityState === 'visible') play();
    };

    window.addEventListener('message', onMessage);
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      window.removeEventListener('message', onMessage);
      document.removeEventListener('visibilitychange', onVisible);
      window.clearInterval(retry);
      window.clearTimeout(fadeTimer);
    };
  }, [enabled, start]);

  if (!enabled) return null;

  // Ask the player to report its state to this page, then start it.
  const listen = () => {
    const player = frameRef.current?.contentWindow;
    if (!player) return;
    player.postMessage(JSON.stringify({ event: 'listening', id: youtubeId }), playerOrigin);
    for (const name of ['onReady', 'onStateChange']) {
      player.postMessage(
        JSON.stringify({ event: 'command', func: 'addEventListener', args: [name] }),
        playerOrigin,
      );
    }
    player.postMessage(
      JSON.stringify({ event: 'command', func: 'playVideo', args: [] }),
      playerOrigin,
    );
  };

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
    enablejsapi: '1',
    origin: window.location.origin,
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
        ref={frameRef}
        className={styles.backgroundVideoFrame}
        src={`https://www.youtube-nocookie.com/embed/${youtubeId}?${params.toString()}`}
        title={title}
        tabIndex={-1}
        allow="autoplay; encrypted-media; picture-in-picture"
        referrerPolicy="strict-origin-when-cross-origin"
        onLoad={listen}
      />
    </div>
  );
}
