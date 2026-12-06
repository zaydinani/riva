import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { getAgencyNumbers } from '@/lib/data/listings';
import { HeroSearch } from './HeroSearch';

describe('HeroSearch', () => {
  it('sends type, city, budget, bedrooms and mode as plain GET fields', async () => {
    const { container } = renderWithIntl(<HeroSearch numbers={await getAgencyNumbers()} />);
    for (const name of ['type', 'city', 'maxPrice', 'beds']) {
      expect(container.querySelector(`select[name="${name}"]`)).not.toBeNull();
    }
    expect(screen.getByRole('radio', { name: 'Buy' })).toBeChecked();
    expect(screen.getByRole('group', { name: 'I want to' })).toBeInTheDocument();
    const budget = container.querySelector('option[value="2000000"]');
    expect(budget?.textContent).toMatch(/^Up to\s2,000,000\sMAD$/u);
    expect(screen.getByRole('button', { name: 'Search homes' })).toHaveAttribute('type', 'submit');
  });

  it('reads the budget in Arabic', async () => {
    renderWithIntl(<HeroSearch numbers={await getAgencyNumbers()} />, { locale: 'ar' });
    expect(
      screen.getAllByRole('option').some((option) => option.textContent?.includes('د.م.')),
    ).toBe(true);
  });
});
