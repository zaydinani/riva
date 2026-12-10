'use client';

import clsx from 'clsx';
import { ArrowLeft, ArrowRight, House } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useEffect, useRef, useState } from 'react';
import { emphasis } from '@/components/ui/Heading';
import { Icon } from '@/components/ui/Icon';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';
import { Link } from '@/i18n/navigation';
import { offerPhotos } from '@/config/photos';
import type { Mode } from '@/lib/data/schemas';
import { SectionIntro } from '../SectionIntro';
import styles from './OfferShowcase.module.scss';

const offers = ['buy', 'rent', 'stay'] as const satisfies readonly Mode[];

type OfferShowcaseProps = {
  /** How many homes each offer has today. */
  counts: Record<Mode, number>;
};

const number = (mode: Mode) => String(offers.indexOf(mode) + 1).padStart(2, '0');

/**
 * "Three ways to find a home": the three offers side by side, always in order (01, 02, 03).
 * The open one is wide (photo + number); the others are narrow strips on either side.
 * Choosing a strip makes it grow in place and moves focus to the text's heading.
 */
export function OfferShowcase({ counts }: OfferShowcaseProps) {
  const t = useTranslations('home.offers');
  const [active, setActive] = useState<Mode>('buy');
  const headingRef = useRef<HTMLHeadingElement>(null);
  const picked = useRef(false);
  const activeIndex = offers.indexOf(active);

  useEffect(() => {
    // Only after a choice: never steal focus on first load.
    if (picked.current) headingRef.current?.focus();
  }, [active]);

  return (
    <section className={styles.offerShowcase} aria-labelledby="offers-title">
      <div className={styles.offerShowcaseInner}>
        <div className={styles.offerShowcaseHead}>
          <SectionIntro
            eyebrow={t('eyebrow')}
            title={t.rich('title', { em: emphasis })}
            titleId="offers-title"
          />
          <p className={styles.offerShowcaseIntro}>{t('intro')}</p>
        </div>

        <div className={styles.offerShowcaseGrid} id="offer-panel">
          <div key={active} className={styles.offerShowcaseBody}>
            <span className={styles.offerShowcaseIcon}>
              <Icon icon={House} size="md" />
            </span>
            <p className={styles.offerShowcaseCount}>
              {t(`${active}.count`, { count: counts[active] })}
            </p>
            <h3 ref={headingRef} tabIndex={-1} className={styles.offerShowcaseTitle}>
              {t(`${active}.title`)}
            </h3>
            <p className={styles.offerShowcaseText}>{t(`${active}.text`)}</p>
            <Link
              href={{ pathname: '/properties', query: { mode: active } }}
              className={styles.offerShowcaseLink}
            >
              {t(`${active}.link`)}
              <Icon icon={ArrowRight} size="sm" mirrorInRtl />
            </Link>
          </div>

          <ul className={styles.offerShowcaseStage}>
            {offers.map((mode, index) => {
              const isOpen = mode === active;
              return (
                <li
                  key={mode}
                  className={clsx(
                    styles.offerShowcasePanel,
                    isOpen && styles.offerShowcasePanelIsOpen,
                  )}
                >
                  <div className={styles.offerShowcaseMedia} aria-hidden={!isOpen}>
                    <ImagePlaceholder
                      ratio="fill"
                      label={t(`${mode}.photoLabel`)}
                      caption={t(`${mode}.photoCaption`)}
                      photo={offerPhotos[mode]}
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      className={styles.offerShowcasePhoto}
                    />
                    <div className={styles.offerShowcaseBadge} aria-hidden="true">
                      <span className={styles.offerShowcaseBadgeNumber}>{number(mode)}</span>
                      <span className={styles.offerShowcaseBadgeTitle}>{t(`${mode}.title`)}</span>
                    </div>
                  </div>
                  {!isOpen && (
                    <button
                      type="button"
                      className={styles.offerShowcaseStrip}
                      aria-controls="offer-panel"
                      onClick={() => {
                        picked.current = true;
                        setActive(mode);
                      }}
                    >
                      {/* The arrow points towards the open offer. */}
                      <Icon
                        icon={index < activeIndex ? ArrowRight : ArrowLeft}
                        size="sm"
                        mirrorInRtl
                      />
                      <span className={styles.offerShowcaseStripText}>
                        <span className={styles.offerShowcaseStripNumber}>{number(mode)}</span>
                        <span className={styles.offerShowcaseStripTitle}>{t(`${mode}.title`)}</span>
                      </span>
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
