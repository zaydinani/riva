'use client';

import { useLocale, useTranslations } from 'next-intl';
import { Icon } from '@/components/ui/Icon';
import { featureIcons, modeIcons, propertyTypeIcons } from '@/config/listingIcons';
import { Link } from '@/i18n/navigation';
import { cityValues, featureValues, modeValues, propertyTypeValues } from '@/lib/data/vocabulary';
import {
  answerLanguageValues,
  bedroomValues,
  notesMaxLength,
  timingValues,
  type HomeRequestErrors,
} from '@/lib/forms/homeRequestRules';
import type { Mode } from '@/lib/data/schemas';
import { Checkbox } from '../Checkbox';
import { ChoiceTile } from '../ChoiceTile';
import { PriceRange } from '../PriceRange';
import { SelectField } from '../SelectField';
import { TextAreaField } from '../TextAreaField';
import { TextField } from '../TextField';
import { ChoiceGroup } from '../ChoiceGroup';

type StepProps = { errors: HomeRequestErrors };

/** Step 1: buy, rent or stay; types; bedrooms. */
export function StepWhat({ errors }: StepProps) {
  const t = useTranslations('findHome.form');
  const tTypes = useTranslations('propertyTypes');
  return (
    <>
      <ChoiceGroup
        id="home-mode"
        legend={t('mode')}
        layout="tiles"
        error={errors.mode && t('errors.mode')}
      >
        {modeValues.map((mode) => (
          <ChoiceTile
            key={mode}
            type="radio"
            name="mode"
            value={mode}
            checked={false}
            variant="type"
            icon={<Icon icon={modeIcons[mode]} />}
          >
            {t(`modes.${mode}`)}
          </ChoiceTile>
        ))}
      </ChoiceGroup>
      <ChoiceGroup id="home-types" legend={t('types')} hint={t('typesHint')} layout="tiles">
        {propertyTypeValues.map((type) => (
          <ChoiceTile
            key={type}
            type="checkbox"
            name="types"
            value={type}
            checked={false}
            variant="type"
            icon={<Icon icon={propertyTypeIcons[type]} />}
          >
            {tTypes(type)}
          </ChoiceTile>
        ))}
      </ChoiceGroup>
      <ChoiceGroup id="home-bedrooms" legend={t('bedrooms')} layout="steps">
        <ChoiceTile type="radio" name="bedrooms" value="" checked>
          {t('bedroomsAny')}
        </ChoiceTile>
        {bedroomValues.map((count, index) => (
          <ChoiceTile
            key={count}
            type="radio"
            name="bedrooms"
            value={count}
            checked={false}
            ariaLabel={t('bedroomsAtLeast', { count: Number(count) })}
          >
            {index === bedroomValues.length - 1 ? `${count}+` : count}
          </ChoiceTile>
        ))}
      </ChoiceGroup>
    </>
  );
}

type StepWhereProps = StepProps & {
  mode: Mode | undefined;
  /** Lowest and highest price on offer per mode (whole dirhams), the slider's ends. */
  budgetRanges: Record<Mode, [number, number]>;
};

/** Step 2: cities, budget (its label and scale follow the mode), must-haves, timing. */
export function StepWhere({ errors, mode, budgetRanges }: StepWhereProps) {
  const t = useTranslations('findHome.form');
  const tCities = useTranslations('cities');
  const tFeatures = useTranslations('features');
  const budgetMode = mode ?? 'buy';
  return (
    <>
      <ChoiceGroup
        id="home-cities"
        legend={t('cities')}
        hint={t('citiesHint')}
        layout="chips"
        error={errors.cities && t('errors.cities')}
      >
        {cityValues.map((city) => (
          <ChoiceTile
            key={city}
            type="checkbox"
            name="cities"
            value={city}
            checked={false}
            variant="city"
          >
            {tCities(city)}
          </ChoiceTile>
        ))}
      </ChoiceGroup>
      <ChoiceGroup
        id="home-budget"
        legend={t(`budget.${budgetMode}`)}
        hint={t('budgetHint')}
        layout="chips"
        error={errors.budget && t('errors.budget')}
      >
        <PriceRange
          // A new offer means a new scale: start the slider again.
          key={budgetMode}
          prices={budgetRanges[budgetMode]}
          names={{ min: 'minBudget', max: 'maxBudget' }}
          histogram={false}
          labels={{
            min: t('budgetMin'),
            max: t('budgetMax'),
            any: t('budgetAny'),
            minPrice: t('budgetMinAria'),
            maxPrice: t('budgetMaxAria'),
          }}
        />
      </ChoiceGroup>
      <ChoiceGroup
        id="home-must"
        legend={t('mustHaves')}
        hint={t('mustHavesHint')}
        layout="features"
      >
        {featureValues.map((feature) => (
          <ChoiceTile
            key={feature}
            type="checkbox"
            name="mustHaves"
            value={feature}
            checked={false}
            variant="feature"
            icon={<Icon icon={featureIcons[feature]} size="sm" />}
          >
            {tFeatures(feature)}
          </ChoiceTile>
        ))}
      </ChoiceGroup>
      <ChoiceGroup
        id="home-timing"
        legend={t('timing')}
        layout="chips"
        error={errors.timing && t('errors.timing')}
      >
        {timingValues.map((timing) => (
          <ChoiceTile
            key={timing}
            type="radio"
            name="timing"
            value={timing}
            checked={false}
            variant="city"
          >
            {t(`timings.${timing}`)}
          </ChoiceTile>
        ))}
      </ChoiceGroup>
    </>
  );
}

/** Step 3: name, phone, email, answer language, notes, new homes, consent. */
export function StepContact({ errors }: StepProps) {
  const t = useTranslations('findHome.form');
  const locale = useLocale();
  return (
    <>
      <TextField
        name="name"
        label={t('name')}
        autoComplete="name"
        required
        maxLength={80}
        error={errors.name && t('errors.name')}
      />
      <TextField
        name="phone"
        type="tel"
        label={t('phone')}
        autoComplete="tel"
        inputMode="tel"
        dir="ltr"
        required
        error={errors.phone && t('errors.phone')}
      />
      <TextField
        name="email"
        type="email"
        label={t('email')}
        autoComplete="email"
        dir="ltr"
        optional
        error={errors.email && t('errors.email')}
      />
      <SelectField
        name="language"
        label={t('language')}
        defaultValue={locale}
        options={answerLanguageValues.map((value) => ({
          value,
          label: t(`languages.${value}`),
        }))}
        error={errors.language && t('errors.language')}
      />
      <TextAreaField
        name="notes"
        label={t('notes')}
        hint={t('notesHint')}
        rows={4}
        maxLength={notesMaxLength}
        optional
        error={errors.notes && t('errors.notes')}
      />
      <Checkbox name="newListings" label={t('newListings')} />
      <Checkbox
        name="consent"
        required
        label={
          <>
            {t('consent')} <Link href="/legal/privacy">{t('privacy')}</Link>
          </>
        }
        error={errors.consent && t('errors.consent')}
      />
    </>
  );
}
