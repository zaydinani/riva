import clsx from 'clsx';
import { useTranslations } from 'next-intl';
import { brand } from '@/brand.config';
import { whatsappUrl } from '@/lib/contact/whatsapp';
import styles from './WhatsAppButton.module.scss';

type WhatsAppButtonProps = {
  /**
   * `floating` = square button fixed in the bottom corner (end side) of every page;
   * `header` = icon link in the phone header.
   */
  placement?: 'floating' | 'header';
  /** `inverse` = white icon, for the header over the home hero. */
  tone?: 'default' | 'inverse';
  /** Listing reference added to the pre-filled message (property pages). */
  reference?: string;
  className?: string;
};

/**
 * Opens a WhatsApp chat with the agency, message already written in the page's language
 * (with the listing reference when there is one). Opens in a new tab.
 */
export function WhatsAppButton({
  placement = 'floating',
  tone = 'default',
  reference,
  className,
}: WhatsAppButtonProps) {
  const t = useTranslations('layout.whatsapp');
  const message = reference ? t('messageWithReference', { reference }) : t('message');

  return (
    <a
      href={whatsappUrl(brand.contact.whatsapp, message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t('label')}
      className={clsx(
        styles.whatsAppButton,
        placement === 'floating' ? styles.whatsAppButtonFloating : styles.whatsAppButtonHeader,
        tone === 'inverse' && styles.whatsAppButtonInverse,
        className,
      )}
    >
      <WhatsAppGlyph className={styles.whatsAppButtonIcon} />
    </a>
  );
}

/** Speech bubble with a handset, drawn in the brand's thin line (no brand logo). */
function WhatsAppGlyph({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M4 20 L5.3 16.2 A8.5 8.5 0 1 1 8 18.8 Z" />
      <path d="M9 8.5 C9 12 11.5 14.8 15 15 L16 13.6 L14.2 12.6 L13.2 13.4 C12 12.8 11.2 12 10.6 10.8 L11.4 9.8 L10.4 8 Z" />
    </svg>
  );
}
