import { useLocale, useTranslations } from 'next-intl';
import { SelectField } from '@/components/forms/SelectField';
import { Button } from '@/components/ui/Button';
import { getPathname } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import type { AgencyNumbers } from '@/lib/data/schemas';
import { formatMoney } from '@/lib/format';
import styles from './HeroSearch.module.scss';

const types = ['apartment', 'villa', 'penthouse', 'riad', 'townhouse'] as const;
const cities = ['tangier', 'marrakech', 'casablanca'] as const;
const budgets = [1_000_000, 2_000_000, 5_000_000] as const;
const bedrooms = [1, 2, 3, 4] as const;
const modes = ['buy', 'rent', 'stay'] as const;

type HeroSearchProps = { numbers: AgencyNumbers };

/**
 * Search box at the bottom of the home hero. A plain GET form to the listings page, so it works
 * before (and without) JavaScript: `?mode=buy&type=villa&city=tangier&maxPrice=2000000&beds=3`.
 */
export function HeroSearch({ numbers }: HeroSearchProps) {
  const t = useTranslations('home.search');
  const tTypes = useTranslations('propertyTypes');
  const tCities = useTranslations('cities');
  const tModes = useTranslations('modes');
  const locale = useLocale() as Locale;

  return (
    <form
      className={styles.heroSearch}
      action={getPathname({ href: '/properties', locale })}
      method="get"
      aria-label={t('label')}
      role="search"
    >
      <div className={styles.heroSearchRow}>
        <SelectField
          name="type"
          label={t('type')}
          placeholder={t('anyType')}
          options={types.map((type) => ({ value: type, label: tTypes(type) }))}
          defaultValue=""
        />
        <SelectField
          name="city"
          label={t('city')}
          placeholder={t('allCities')}
          options={cities.map((city) => ({ value: city, label: tCities(city) }))}
          defaultValue=""
        />
        <SelectField
          name="maxPrice"
          label={t('budget')}
          placeholder={t('noLimit')}
          options={budgets.map((amount) => ({
            value: String(amount),
            label: t('upTo', { amount: formatMoney(amount, locale) }),
          }))}
          defaultValue=""
        />
        <SelectField
          name="beds"
          label={t('bedrooms')}
          placeholder={t('anyBedrooms')}
          options={bedrooms.map((count) => ({
            value: String(count),
            label: t('bedroomsMin', { count }),
          }))}
          defaultValue=""
        />
        <Button type="submit" className={styles.heroSearchSubmit}>
          {t('submit')}
        </Button>
      </div>

      <div className={styles.heroSearchFoot}>
        <fieldset className={styles.heroSearchModes}>
          <legend className={styles.heroSearchModesLegend}>{t('wantTo')}</legend>
          {modes.map((mode) => (
            <label key={mode} className={styles.heroSearchChip}>
              <input
                type="radio"
                name="mode"
                value={mode}
                defaultChecked={mode === 'buy'}
                className={styles.heroSearchChipInput}
              />
              <span className={styles.heroSearchChipLabel}>{tModes(mode)}</span>
            </label>
          ))}
        </fieldset>
        <ul className={styles.heroSearchTrust}>
          <li>{t('advisors', { count: numbers.advisorsOnWhatsApp })}</li>
          <li>{t('noFees')}</li>
          <li>{t('viewings', { count: numbers.viewingDaysPerWeek })}</li>
        </ul>
      </div>
    </form>
  );
}
