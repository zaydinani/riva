import { ArrowRight, MessageCircle } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { brand } from '@/brand.config';
import { Button } from '@/components/ui/Button';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Heading, emphasis } from '@/components/ui/Heading';
import { Icon } from '@/components/ui/Icon';
import { whatsappUrl } from '@/lib/contact/whatsapp';
import styles from './SunsetCta.module.scss';

/**
 * Last band of the home page: an evening over the Strait, drawn in CSS with the brand's horizon
 * colours (the newsletter arch, made large). The sun slowly rises and sinks behind the sea while
 * light shimmers on the water; over the sky, one line and two ways to start: WhatsApp an
 * advisor or browse the homes. The scene is decoration only; motion stops for visitors who ask
 * for less.
 */
export function SunsetCta() {
  const t = useTranslations('home.sunset');

  return (
    <section className={styles.sunsetCta} aria-labelledby="sunset-title">
      <div className={styles.sunsetCtaScene}>
        <div className={styles.sunsetCtaArt} aria-hidden="true">
          <span className={styles.sunsetCtaSun} />
          <span className={styles.sunsetCtaSea}>
            {[0, 1, 2, 3].map((line) => (
              <span key={line} className={styles.sunsetCtaGlint} />
            ))}
          </span>
        </div>
        <div className={styles.sunsetCtaCopy}>
          <Eyebrow dash>{t('eyebrow')}</Eyebrow>
          <Heading as="h2" size="4xl" id="sunset-title" className={styles.sunsetCtaTitle}>
            {t.rich('title', { em: emphasis })}
          </Heading>
          <p className={styles.sunsetCtaText}>{t('text')}</p>
          <div className={styles.sunsetCtaActions}>
            <Button
              href={whatsappUrl(brand.contact.whatsapp, t('whatsappMessage'))}
              iconStart={<Icon icon={MessageCircle} />}
            >
              {t('whatsapp')}
            </Button>
            <Button
              href="/properties"
              variant="outline"
              iconEnd={<Icon icon={ArrowRight} mirrorInRtl />}
            >
              {t('browse')}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
