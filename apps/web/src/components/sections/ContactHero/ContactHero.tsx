import { Mail, MessageCircle, Phone } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { brand } from '@/brand.config';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Heading, emphasis } from '@/components/ui/Heading';
import { Icon } from '@/components/ui/Icon';
import styles from './ContactHero.module.scss';

type ContactHeroProps = {
  /** wa.me link with the first message already written. */
  whatsappHref: string;
};

/** "Talk to a person": the page's H1 and the three quickest ways in (WhatsApp, call, email). */
export function ContactHero({ whatsappHref }: ContactHeroProps) {
  const t = useTranslations('contactPage.hero');
  const { phone, whatsappDisplay, email } = brand.contact;

  const channels = [
    {
      key: 'whatsapp',
      icon: MessageCircle,
      href: whatsappHref,
      value: whatsappDisplay,
      external: true,
    },
    { key: 'call', icon: Phone, href: `tel:${phone.replace(/\s/g, '')}`, value: phone },
    { key: 'email', icon: Mail, href: `mailto:${email}`, value: email },
  ] as const;

  return (
    <section className={styles.contactHero} aria-labelledby="contact-title">
      <div className={styles.contactHeroInner}>
        <div className={styles.contactHeroCopy}>
          <Eyebrow dash>{t('eyebrow')}</Eyebrow>
          <Heading as="h1" size="5xl" id="contact-title">
            {t.rich('title', { em: emphasis })}
          </Heading>
          <p className={styles.contactHeroText}>{t('text')}</p>
        </div>
        <ul className={styles.contactHeroChannels} aria-label={t('channelsLabel')}>
          {channels.map((channel) => (
            <li key={channel.key}>
              <a
                href={channel.href}
                className={styles.contactHeroChannel}
                {...('external' in channel && {
                  target: '_blank',
                  rel: 'noopener noreferrer',
                })}
              >
                <span className={styles.contactHeroIcon}>
                  <Icon icon={channel.icon} />
                </span>
                <span className={styles.contactHeroChannelTitle}>
                  {t(`channels.${channel.key}.title`)}
                </span>
                <span className={styles.contactHeroChannelText}>
                  {t(`channels.${channel.key}.text`)}
                </span>
                <span className={styles.contactHeroChannelValue} dir="ltr">
                  {channel.value}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
