import { fireEvent, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { PriceRange } from './PriceRange';

const labels = {
  min: 'Min',
  max: 'Max',
  any: 'Any',
  minPrice: 'Lowest price',
  maxPrice: 'Highest price',
};
const prices = [650, 1_400, 9_500, 1_650_000, 6_900_000];

describe('PriceRange', () => {
  it('has a slider handle and a typed field for each end, sent with the form', () => {
    renderWithIntl(<PriceRange prices={prices} form="filters" labels={labels} />);
    expect(screen.getByRole('slider', { name: 'Lowest price' })).toHaveAttribute(
      'aria-valuetext',
      'Any',
    );
    expect(screen.getByRole('slider', { name: 'Highest price' })).toHaveAttribute(
      'aria-valuetext',
      'Any',
    );
    const min = screen.getByRole('textbox', { name: 'Min' });
    expect(min).toHaveAttribute('name', 'minPrice');
    expect(min).toHaveAttribute('form', 'filters');
  });

  it('fills the typed field when a handle moves, with a rounded price', () => {
    renderWithIntl(<PriceRange prices={prices} form="filters" labels={labels} />);
    fireEvent.change(screen.getByRole('slider', { name: 'Highest price' }), {
      target: { value: '50' },
    });
    const max = screen.getByRole('textbox', { name: 'Max' }) as HTMLInputElement;
    expect(Number(max.value)).toBeGreaterThan(9_500);
    expect(Number(max.value)).toBeLessThan(1_650_000);
    expect(max.value).toMatch(/^\d{2}0*$/);
  });

  it('shows only the typed fields when there is nothing to draw', () => {
    renderWithIntl(<PriceRange prices={[650]} min={500} form="filters" labels={labels} />);
    expect(screen.queryByRole('slider')).not.toBeInTheDocument();
    expect(screen.getByRole('textbox', { name: 'Min' })).toHaveValue('500');
  });

  it('can drop the bars and send the fields under other names', () => {
    const { container } = renderWithIntl(
      <PriceRange
        prices={[4_000, 60_000]}
        labels={labels}
        histogram={false}
        names={{ min: 'minBudget', max: 'maxBudget' }}
      />,
    );
    expect(container.querySelector('svg')).toBeNull();
    expect(screen.getAllByRole('slider')).toHaveLength(2);
    expect(screen.getByRole('textbox', { name: 'Max' })).toHaveAttribute('name', 'maxBudget');
    expect(screen.getByRole('textbox', { name: 'Max' })).not.toHaveAttribute('form');
  });
});
