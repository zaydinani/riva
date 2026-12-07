import clsx from 'clsx';
import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { Link } from '@/i18n/navigation';
import styles from './Button.module.scss';

const variantClass = {
  primary: styles.buttonPrimary,
  outline: styles.buttonOutline,
  inverse: styles.buttonInverse,
  outlineInverse: styles.buttonOutlineInverse,
  text: styles.buttonText,
} as const;

const sizeClass = {
  md: styles.buttonMd,
  lg: styles.buttonLg,
} as const;

export type ButtonVariant = keyof typeof variantClass;
export type ButtonSize = keyof typeof sizeClass;

type CommonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  /** Icon before the label (start side, so it follows the reading direction). */
  iconStart?: ReactNode;
  /** Icon after the label. */
  iconEnd?: ReactNode;
  children: ReactNode;
  className?: string;
};

type ButtonAsButton = CommonProps &
  Omit<ComponentPropsWithoutRef<'button'>, keyof CommonProps> & {
    href?: undefined;
    scroll?: undefined;
    /** Shows a spinner, keeps the label and blocks clicks while a request runs. */
    loading?: boolean;
  };

type ButtonAsLink = CommonProps &
  Omit<ComponentPropsWithoutRef<'a'>, keyof CommonProps | 'href'> & {
    /** Internal paths use the locale-aware Link; http, mailto and tel stay plain links. */
    href: string;
    loading?: undefined;
    /** Internal links only: `false` keeps the scroll position (filters, "Show more"). */
    scroll?: boolean;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

// Plain links: other sites, mail, phone and anchors on the same page (`#valuation`).
const externalPattern = /^(https?:|mailto:|tel:|#)/;

/**
 * The one button of the site: Midnight (primary), outline, white on dark (inverse), outline on
 * dark, or text only. Renders a <button>, or a link when `href` is given. Sharp corners, 48px high.
 */
export function Button(props: ButtonProps) {
  if (props.href !== undefined) {
    const {
      href,
      variant = 'primary',
      size = 'md',
      fullWidth = false,
      iconStart,
      iconEnd,
      children,
      className,
      loading: _loading,
      scroll,
      ...anchorProps
    } = props;
    const classes = buttonClasses(variant, size, fullWidth, className);
    const content = <ButtonContent iconStart={iconStart} iconEnd={iconEnd} label={children} />;

    if (externalPattern.test(href)) {
      const newTab = href.startsWith('http')
        ? { target: '_blank', rel: 'noopener noreferrer' }
        : {};
      return (
        <a href={href} className={classes} data-variant={variant} {...newTab} {...anchorProps}>
          {content}
        </a>
      );
    }
    return (
      <Link href={href} scroll={scroll} className={classes} data-variant={variant} {...anchorProps}>
        {content}
      </Link>
    );
  }

  const {
    href: _href,
    scroll: _scroll,
    variant = 'primary',
    size = 'md',
    fullWidth = false,
    iconStart,
    iconEnd,
    children,
    className,
    loading = false,
    disabled,
    type = 'button',
    ...buttonProps
  } = props;

  return (
    <button
      type={type}
      className={clsx(
        buttonClasses(variant, size, fullWidth, className),
        loading && styles.buttonIsLoading,
      )}
      data-variant={variant}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...buttonProps}
    >
      {loading && <span className={styles.buttonSpinner} aria-hidden="true" />}
      <ButtonContent iconStart={iconStart} iconEnd={iconEnd} label={children} />
    </button>
  );
}

function buttonClasses(
  variant: ButtonVariant,
  size: ButtonSize,
  fullWidth: boolean,
  className?: string,
) {
  return clsx(
    styles.button,
    variantClass[variant],
    sizeClass[size],
    fullWidth && styles.buttonFullWidth,
    className,
  );
}

function ButtonContent({
  iconStart,
  iconEnd,
  label,
}: {
  iconStart?: ReactNode;
  iconEnd?: ReactNode;
  label: ReactNode;
}) {
  return (
    <>
      {iconStart}
      <span className={styles.buttonLabel}>{label}</span>
      {iconEnd}
    </>
  );
}
