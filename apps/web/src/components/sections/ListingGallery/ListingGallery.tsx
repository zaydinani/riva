'use client';

import clsx from 'clsx';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { useCallback, useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { Icon } from '@/components/ui/Icon';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';
import type { Photo } from '@/config/photos';
import styles from './ListingGallery.module.scss';

export type GalleryPhoto = {
  /** Demo photo shown in the block. */
  photo?: Photo;
  /** What the photo shows, read like an alt text. */
  label: string;
  /** Short caption printed on the placeholder ("Photo · Living room"). */
  caption: string;
};

type ListingGalleryProps = {
  /** The cover first, then the others. */
  photos: GalleryPhoto[];
  /** The home's title, for the dialog's name. */
  title: string;
  /** Adds a "Floor plans" link to `#plans` on the cover. */
  hasPlans?: boolean;
};

/** Photos shown in the grid: the cover and four more. */
const gridCount = 5;

/**
 * A home's photos: the cover large and four beside it (only the cover on phones). Every photo,
 * and the "All N photos" button, opens a full-screen dialog with every photo, one at a time
 * (arrows, previous/next buttons, Escape to close; focus returns to where it was).
 */
export function ListingGallery({ photos, title, hasPlans = false }: ListingGalleryProps) {
  const t = useTranslations('property.gallery');
  const isRtl = useLocale() === 'ar';
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const [index, setIndex] = useState<number | null>(null);
  const titleId = useId();
  const count = photos.length;

  const open = (start: number, opener: HTMLElement) => {
    openerRef.current = opener;
    setIndex(start);
  };

  const close = useCallback(() => setIndex(null), []);
  const move = (step: number) =>
    setIndex((current) => (current === null ? current : (current + step + count) % count));

  // The dialog follows `index`: shown as a modal while a photo is chosen.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (index !== null && !dialog.open) {
      if (typeof dialog.showModal === 'function') dialog.showModal();
      else dialog.setAttribute('open', '');
    }
    if (index === null && dialog.open) {
      if (typeof dialog.close === 'function') dialog.close();
      else dialog.removeAttribute('open');
      openerRef.current?.focus();
    }
  }, [index]);

  const onKeyDown = (event: KeyboardEvent) => {
    // Arrows follow the reading direction: in Arabic the next photo is on the left.
    if (event.key === 'ArrowRight') move(isRtl ? -1 : 1);
    if (event.key === 'ArrowLeft') move(isRtl ? 1 : -1);
  };

  const current = index === null ? undefined : photos[index];

  return (
    <div className={styles.listingGallery}>
      <ul className={styles.listingGalleryGrid} aria-label={t('label')}>
        {photos.slice(0, gridCount).map((photo, photoIndex) => (
          <li key={photoIndex} className={styles.listingGalleryTile}>
            <button
              type="button"
              className={styles.listingGalleryOpen}
              onClick={(event) => open(photoIndex, event.currentTarget)}
            >
              <ImagePlaceholder
                ratio="fill"
                label={photo.label}
                photo={photo.photo}
                sizes={photoIndex === 0 ? '(min-width: 768px) 50vw, 100vw' : '25vw'}
                priority={photoIndex === 0}
                caption={photo.caption}
                captionPosition="top"
              />
            </button>
          </li>
        ))}
      </ul>
      <div className={styles.listingGalleryActions}>
        {hasPlans && (
          <a href="#plans" className={styles.listingGalleryAction}>
            {t('plans')}
          </a>
        )}
        <button
          type="button"
          className={clsx(styles.listingGalleryAction, styles.listingGalleryAll)}
          onClick={(event) => open(0, event.currentTarget)}
        >
          {t('all', { count })}
        </button>
      </div>

      <dialog
        ref={dialogRef}
        className={styles.listingGalleryDialog}
        aria-labelledby={titleId}
        onClose={close}
        onKeyDown={onKeyDown}
      >
        {current && index !== null && (
          <div className={styles.listingGalleryViewer}>
            <div className={styles.listingGalleryBar}>
              <h2 id={titleId} className={styles.listingGalleryTitle}>
                {t('dialog', { title })}
              </h2>
              <p className={styles.listingGalleryPosition} aria-live="polite">
                {t('position', { index: index + 1, count })}
              </p>
              <button
                type="button"
                className={styles.listingGalleryIconButton}
                aria-label={t('close')}
                onClick={close}
              >
                <Icon icon={X} />
              </button>
            </div>
            <div className={styles.listingGalleryStage}>
              <ImagePlaceholder
                ratio="3:2"
                tone="dark"
                label={current.label}
                photo={current.photo}
                sizes="100vw"
                caption={current.caption}
                className={styles.listingGalleryPhoto}
              />
            </div>
            <div className={styles.listingGalleryNav}>
              <button
                type="button"
                className={styles.listingGalleryIconButton}
                aria-label={t('previous')}
                onClick={() => move(-1)}
              >
                <Icon icon={ChevronLeft} mirrorInRtl />
              </button>
              <button
                type="button"
                className={styles.listingGalleryIconButton}
                aria-label={t('next')}
                onClick={() => move(1)}
              >
                <Icon icon={ChevronRight} mirrorInRtl />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
