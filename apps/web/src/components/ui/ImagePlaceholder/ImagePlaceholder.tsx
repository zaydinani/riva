import clsx from 'clsx';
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
  className?: string;
};

/**
 * Stand-in for a photo that is not supplied yet (demo content, `placeholder: true`).
 * Same ratios as the real images so layouts do not move when photos arrive.
 */
export function ImagePlaceholder({
  ratio = '4:3',
  label,
  caption,
  tone = 'default',
  captionPosition = 'bottom',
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
      {caption && (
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
