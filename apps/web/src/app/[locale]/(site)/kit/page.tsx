import {
  ArrowRight,
  Bath,
  BedDouble,
  CalendarDays,
  House,
  MapPin,
  MessageCircle,
  Ruler,
  Search,
  Waves,
} from 'lucide-react';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { ReactNode } from 'react';
import { Header } from '@/components/layout/Header';
import { Checkbox } from '@/components/forms/Checkbox';
import { RadioGroup } from '@/components/forms/RadioGroup';
import { SelectField } from '@/components/forms/SelectField';
import { TextAreaField } from '@/components/forms/TextAreaField';
import { TextField } from '@/components/forms/TextField';
import { Accordion } from '@/components/ui/Accordion';
import { Alert } from '@/components/ui/Alert';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Heading, emphasis } from '@/components/ui/Heading';
import { Icon } from '@/components/ui/Icon';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';
import { Logo } from '@/components/ui/Logo';
import { Price } from '@/components/ui/Price';
import { Shoreline } from '@/components/ui/Shoreline';
import { Skeleton } from '@/components/ui/Skeleton';
import { StatusTag } from '@/components/ui/StatusTag';
import { Tabs } from '@/components/ui/Tabs';
import { Tag } from '@/components/ui/Tag';
import { VisuallyHidden } from '@/components/ui/VisuallyHidden';
import type { Locale } from '@/i18n/routing';
import { KitChoices } from './KitChoices';
import styles from './page.module.scss';
import { brand } from '@/brand.config';
import { whatsappUrl } from '@/lib/contact/whatsapp';

type KitPageProps = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: KitPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'kit' });
  return { title: t('metaTitle'), robots: { index: false, follow: false } };
}

/** Hidden page with every shared component and state (not linked, not indexed). */
export default async function KitPage({ params }: KitPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('kit');
  const tCities = await getTranslations('cities');
  const tCommon = await getTranslations('common');

  return (
    <div className={styles.kit}>
      <header className={styles.kitHeader}>
        <Logo />
        <Eyebrow dash>{t('eyebrow')}</Eyebrow>
        <Heading as="h1" size="4xl">
          {t.rich('title', { em: emphasis })}
        </Heading>
        <p className={styles.kitIntro}>{t('intro')}</p>
      </header>

      <KitSection title={t('sections.header')}>
        <p className={styles.kitIntro}>{t('headerNote')}</p>
        {/* inert: a picture of the header, not a second set of links and landmarks. */}
        <div className={styles.kitHeroPreview} inert>
          <Header variant="overlay" />
        </div>
      </KitSection>

      <KitSection title={t('sections.buttons')}>
        <div className={styles.kitRow}>
          <Button>{t('button.primary')}</Button>
          <Button variant="outline">{t('button.outline')}</Button>
          <Button
            variant="text"
            href="/properties"
            iconEnd={<Icon icon={ArrowRight} size="sm" mirrorInRtl />}
          >
            {t('button.link')}
          </Button>
          <Button
            variant="outline"
            href={whatsappUrl(brand.contact.whatsapp)}
            iconStart={<Icon icon={MessageCircle} size="sm" />}
          >
            {t('button.whatsapp')}
          </Button>
          <Button loading>{t('button.loading')}</Button>
          <Button disabled>{t('button.disabled')}</Button>
          <Button size="lg">{t('button.primary')}</Button>
        </div>
        <div className={styles.kitDark}>
          <Button variant="inverse">{t('button.inverse')}</Button>
          <Button variant="outlineInverse">{t('button.outline')}</Button>
        </div>
      </KitSection>

      <KitSection title={t('sections.tags')}>
        <div className={styles.kitRow}>
          <StatusTag status="available" />
          <StatusTag status="under-offer" />
          <StatusTag status="sold" />
          <StatusTag status="rented" />
          <StatusTag status="booked" />
          <Tag tone="muted">{tCities('tangier')}</Tag>
        </div>
        <div className={styles.kitPhoto}>
          <ImagePlaceholder ratio="3:2" label={t('image.alt')} caption={t('image.caption')} />
          <div className={styles.kitPhotoTags}>
            <StatusTag status="sold" solid />
            <Tag tone="inverse" solid>
              {tCities('marrakech')}
            </Tag>
          </div>
        </div>
      </KitSection>

      <KitSection title={t('sections.type')}>
        <div className={styles.kitStack}>
          <Eyebrow dash>{t('eyebrow')}</Eyebrow>
          <Heading as="p" size="5xl">
            {t.rich('headingSample', { em: emphasis })}
          </Heading>
          <Heading as="p" size="3xl">
            {t.rich('headingSample', { em: emphasis })}
          </Heading>
          <Heading as="p" size="2xl">
            {t.rich('headingSample', { em: emphasis })}
          </Heading>
          <Heading as="p" size="xl">
            {t.rich('headingSample', { em: emphasis })}
          </Heading>
          <p className={styles.kitBody}>{t('bodySample')}</p>
        </div>
        <div className={styles.kitDark}>
          <Eyebrow tone="inverse">{t('eyebrow')}</Eyebrow>
          <Heading as="p" size="3xl" tone="inverse">
            {t.rich('headingSample', { em: emphasis })}
          </Heading>
        </div>
      </KitSection>

      <KitSection title={t('sections.shoreline')}>
        <div className={styles.kitStack}>
          <Shoreline animate echo />
          <Shoreline variant="divider" />
          <div className={styles.kitGrid}>
            <Shoreline variant="flat" />
            <Shoreline variant="broken" />
          </div>
        </div>
        <div className={styles.kitDark}>
          <Logo tone="inverse" />
          <Shoreline tone="inverse" echo />
        </div>
      </KitSection>

      <KitSection title={t('sections.icons')}>
        <div className={styles.kitRow}>
          {[House, BedDouble, Bath, Ruler, MapPin, Waves, CalendarDays, Search, MessageCircle].map(
            (glyph, index) => (
              <Icon key={index} icon={glyph} size="lg" />
            ),
          )}
          <Icon icon={ArrowRight} size="lg" mirrorInRtl />
        </div>
      </KitSection>

      <KitSection title={t('sections.forms')}>
        <form className={styles.kitForm} noValidate>
          <TextField
            label={t('fields.name')}
            hint={t('fields.nameHint')}
            name="name"
            autoComplete="name"
            required
          />
          <TextField
            label={t('fields.email')}
            type="email"
            name="email"
            autoComplete="email"
            defaultValue="name@"
            error={t('fields.emailError')}
          />
          <SelectField
            label={t('fields.city')}
            name="city"
            placeholder={t('fields.cityPlaceholder')}
            options={(['tangier', 'marrakech', 'casablanca'] as const).map((city) => ({
              value: city,
              label: tCities(city),
            }))}
          />
          <TextAreaField
            label={t('fields.message')}
            hint={t('fields.messageHint')}
            name="message"
            optional
          />
          <RadioGroup
            legend={t('fields.contactBy')}
            name="contactBy"
            defaultValue="whatsapp"
            inline
            options={[
              { value: 'whatsapp', label: t('fields.byWhatsapp') },
              { value: 'phone', label: t('fields.byPhone') },
              { value: 'email', label: t('fields.byEmail') },
            ]}
          />
          <Checkbox label={t('fields.consent')} name="consent" required />
        </form>
      </KitSection>

      <KitSection title={t('sections.choices')}>
        <KitChoices />
      </KitSection>

      <KitSection title={t('sections.disclosure')}>
        <div className={styles.kitGrid}>
          <Accordion
            exclusive
            defaultOpenId="kit-faq-1"
            items={[1, 2, 3].map((number) => ({
              id: `kit-faq-${number}`,
              title: t(`faq.q${number}` as 'faq.q1'),
              content: <p>{t(`faq.a${number}` as 'faq.a1')}</p>,
            }))}
          />
          <Tabs
            label={t('tabs.label')}
            items={(['search', 'visit', 'sign'] as const).map((step) => ({
              id: step,
              label: t(`tabs.${step}`),
              content: <p className={styles.kitBody}>{t(`tabs.${step}Body`)}</p>,
            }))}
          />
        </div>
      </KitSection>

      <KitSection title={t('sections.feedback')}>
        <div className={styles.kitStack}>
          <Alert>{t('alerts.info')}</Alert>
          <Alert tone="success">{t('alerts.success')}</Alert>
          <Alert tone="error">{t('alerts.error')}</Alert>
        </div>
      </KitSection>

      <KitSection title={t('sections.loading')}>
        <div className={styles.kitGrid}>
          <div className={styles.kitStack} aria-busy="true">
            <VisuallyHidden>{tCommon('loading')}</VisuallyHidden>
            <Skeleton ratio="4:3" />
            <Skeleton lines={3} />
          </div>
          <EmptyState
            headingLevel="h3"
            title={t.rich('empty.title', { em: emphasis })}
            text={t('empty.text')}
            action={
              <Button variant="outline" href="/find-a-home">
                {t('empty.action')}
              </Button>
            }
          />
        </div>
      </KitSection>

      <KitSection title={t('sections.media')}>
        <div className={styles.kitStack}>
          <Breadcrumbs
            label={tCommon('breadcrumbs')}
            items={[
              { label: t('crumbs.home'), href: '/' },
              { label: t('crumbs.properties'), href: '/properties' },
              { label: t('crumbs.current') },
            ]}
          />
          <div className={styles.kitGrid}>
            <ImagePlaceholder label={t('image.alt')} caption={t('image.caption')} />
            <div className={styles.kitStack}>
              <Price amount={1650000} size="lg" />
              <Price amount={12000} period="month" />
              <Price amount={850} period="night" from />
              <Price amount={null} />
            </div>
          </div>
        </div>
      </KitSection>
    </div>
  );
}

function KitSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className={styles.kitSection}>
      <Heading as="h2" size="2xl">
        {title}
      </Heading>
      {children}
    </section>
  );
}
