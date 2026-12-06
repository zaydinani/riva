'use client';

import clsx from 'clsx';
import { Menu, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useEffect, useId, useRef, useState } from 'react';
import { brand } from '@/brand.config';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { Logo } from '@/components/ui/Logo';
import { advisorHref, listPropertyHref, mainNav } from '@/config/navigation';
import { usePathname } from '@/i18n/navigation';
import { whatsappUrl } from '@/lib/contact/whatsapp';
import { HeaderNavLink } from '../Header/HeaderNavLink';
import { LanguageSwitcher } from '../LanguageSwitcher';
import styles from './MobileMenu.module.scss';

type MobileMenuProps = {
  /** Colour of the menu button: `inverse` over the home hero. */
  tone?: 'default' | 'inverse';
};

/**
 * Phone and tablet menu: a button that opens a full-height panel with the header's links,
 * the language switch and the two calls to action.
 *
 * The panel is a modal <dialog>: the browser keeps focus inside, makes the page behind inert,
 * closes it with Escape and puts focus back on the button. The page behind stops scrolling
 * while it is open (globals.scss). It also closes when a link is followed.
 */
export function MobileMenu({ tone = 'default' }: MobileMenuProps) {
  const t = useTranslations('layout');
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const pathname = usePathname();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  // A followed link changes the path: close the panel.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  const close = () => setOpen(false);

  return (
    <>
      <button
        type="button"
        className={clsx(
          styles.mobileMenuToggle,
          tone === 'inverse' && styles.mobileMenuToggleInverse,
        )}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen(true)}
      >
        <Icon icon={Menu} size="lg" />
        <span className={styles.mobileMenuToggleLabel}>{t('menu.open')}</span>
      </button>

      <dialog
        ref={dialogRef}
        id={panelId}
        className={styles.mobileMenu}
        aria-label={t('menu.label')}
        // Escape and the browser's own close keep React's state in step.
        onClose={close}
        onClick={(event) => {
          // A click on the backdrop (outside the panel) closes it.
          if (event.target === event.currentTarget) close();
        }}
      >
        <div className={styles.mobileMenuPanel}>
          <div className={styles.mobileMenuTop}>
            <Logo />
            <button
              type="button"
              className={styles.mobileMenuClose}
              onClick={close}
              aria-label={t('menu.close')}
            >
              <Icon icon={X} size="lg" />
            </button>
          </div>

          <nav aria-label={t('nav.label')}>
            <ul className={styles.mobileMenuList}>
              {mainNav.map((link) => (
                <li key={link.key}>
                  <HeaderNavLink href={link.href} className={styles.mobileMenuLink} onClick={close}>
                    {t(`nav.${link.key}`)}
                  </HeaderNavLink>
                </li>
              ))}
              <li>
                <HeaderNavLink
                  href={listPropertyHref}
                  className={styles.mobileMenuLink}
                  onClick={close}
                >
                  {t('listProperty')}
                </HeaderNavLink>
              </li>
            </ul>
          </nav>

          <div className={styles.mobileMenuActions}>
            <Button href={advisorHref} size="lg" fullWidth onClick={close}>
              {t('talkToAdvisor')}
            </Button>
            <Button
              href={whatsappUrl(brand.contact.whatsapp, t('whatsapp.message'))}
              variant="outline"
              size="lg"
              fullWidth
            >
              {t('menu.whatsapp')}
            </Button>
          </div>

          <LanguageSwitcher size="lg" onSelect={close} className={styles.mobileMenuLanguages} />
        </div>
      </dialog>
    </>
  );
}
