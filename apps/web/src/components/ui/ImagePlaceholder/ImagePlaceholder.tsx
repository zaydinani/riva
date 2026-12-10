import clsx from 'clsx';
import Image from 'next/image';
import type { Photo } from '@/config/photos';
import styles from './ImagePlaceholder.module.scss';

const ratios = {
  '4:3': '4 / 3',
  '3:2': '3 / 2',
  '16:9': '16 / 9',
  '1:1': '1 / 1',
  '3:4': '3 / 4',
  '16:7': '16 / 7',
  '16:6': '16 / 6',
  /** No ratio: fills the height its parent gives it. */
  fill: undefined,
} as const;

export type ImageRatio = keyof typeof ratios;

type ImagePlaceholderProps = {
  ratio?: ImageRatio;
  /** What the photo will show, read by screen readers like an alt text. */
  label: string;
  /** Small caption printed on the block (demo content). */
  caption?: string;
  /** `dark` = for Midnight bands. */
  tone?: 'default' | 'dark';
  /** `top` when buttons sit over the bottom of the block (galleries). */
  captionPosition?: 'bottom' | 'top';
  /** A demo photo to show in the block (the caption is then hidden). */
  photo?: Pick<Photo, 'src' | 'focus'>;
  /** `sizes` for the photo: how wide it is shown, so the browser picks the right file. */
  sizes?: string;
  /** Load the photo first (the largest image at the top of a page). */
  priority?: boolean;
  className?: string;
};

/**
 * Stand-in for a photo that is not supplied yet (demo content, `placeholder: true`): a labelled
 * block, or a demo photo when `photo` is given.
 * Same ratios as the real images so layouts do not move when photos arrive.
 */
export function ImagePlaceholder({
  ratio = '4:3',
  label,
  caption,
  tone = 'default',
  captionPosition = 'bottom',
  photo,
  sizes = '(min-width: 1024px) 50vw, 100vw',
  priority = false,
  className,
}: ImagePlaceholderProps) {
  return (
    <div
      role="img"
      aria-label={label}
      className={clsx(
        styles.imagePlaceholder,
        ratio === 'fill' && styles.imagePlaceholderFill,
        tone === 'dark' && styles.imagePlaceholderDark,
        className,
      )}
      style={{ aspectRatio: ratios[ratio] }}
    >
      {photo && (
        <Image
          src={photo.src}
          alt=""
          fill
          sizes={sizes}
          priority={priority}
          className={styles.imagePlaceholderPhoto}
          style={photo.focus ? { objectPosition: photo.focus } : undefined}
        />
      )}
      {caption && !photo && (
        <span
          className={clsx(
            styles.imagePlaceholderCaption,
            captionPosition === 'top' && styles.imagePlaceholderCaptionTop,
          )}
          aria-hidden="true"
        >
          {caption}
        </span>
      )}
    </div>
  );
}
