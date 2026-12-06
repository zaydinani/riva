'use client';

import { Building2, Hotel, House, KeyRound, LayoutGrid } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { FilterChip, RemovableChip } from '@/components/ui/FilterChip';
import { Icon } from '@/components/ui/Icon';
import { SegmentedControl } from '@/components/ui/SegmentedControl';
import { Switch } from '@/components/ui/Switch';
import styles from './page.module.scss';

const modeIcons = { all: LayoutGrid, buy: House, rent: KeyRound, stay: Hotel } as const;
const modeCounts = { all: 18, buy: 9, rent: 4, stay: 5 } as const;
const cities = ['tangier', 'marrakech', 'casablanca'] as const;
const types = ['all', 'apartment', 'villa', 'riad', 'penthouse', 'townhouse'] as const;

/** Interactive demos for the kit page (state lives here, the components stay stateless). */
export function KitChoices() {
  const tModes = useTranslations('modes');
  const tCities = useTranslations('cities');
  const tTypes = useTranslations('propertyTypes');
  const t = useTranslations('kit.filters');

  const [mode, setMode] = useState<string>('all');
  const [city, setCity] = useState<string>('tangier');
  const [type, setType] = useState<string>('all');
  const [active, setActive] = useState<string[]>(['villa', 'riad']);
  const [hideUnderOffer, setHideUnderOffer] = useState(false);

  const modeOptions = (Object.keys(modeIcons) as Array<keyof typeof modeIcons>).map((value) => ({
    value,
    label: tModes(value),
    count: modeCounts[value],
    icon: <Icon icon={modeIcons[value]} size="sm" />,
  }));

  return (
    <div className={styles.kitStack}>
      <SegmentedControl
        label={tModes('label')}
        options={modeOptions}
        value={mode}
        onChange={setMode}
      />
      <div className={styles.kitRow}>
        {cities.map((value) => (
          <FilterChip key={value} selected={city === value} onClick={() => setCity(value)}>
            {tCities(value)}
          </FilterChip>
        ))}
      </div>
      <div className={styles.kitRow}>
        {types.map((value) => (
          <FilterChip
            key={value}
            selected={type === value}
            onClick={() => setType(value)}
            icon={value === 'apartment' ? <Icon icon={Building2} size="sm" /> : undefined}
          >
            {tTypes(value)}
          </FilterChip>
        ))}
      </div>
      <div className={styles.kitRow} role="group" aria-label={t('chipsLabel')}>
        {active.map((value) => (
          <RemovableChip
            key={value}
            label={tTypes(value as (typeof types)[number])}
            onRemove={() => setActive((list) => list.filter((item) => item !== value))}
          />
        ))}
      </div>
      <div className={styles.kitSwitch}>
        <Switch
          label={t('hideUnderOffer')}
          checked={hideUnderOffer}
          onCheckedChange={setHideUnderOffer}
        />
      </div>
      <div className={styles.kitDark}>
        <SegmentedControl
          label={tModes('label')}
          options={modeOptions.slice(1)}
          value={mode === 'all' ? 'buy' : mode}
          onChange={setMode}
          tone="inverse"
        />
      </div>
    </div>
  );
}
