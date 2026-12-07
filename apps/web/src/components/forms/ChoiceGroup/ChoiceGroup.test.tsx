import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { ChoiceGroup } from './ChoiceGroup';

describe('ChoiceGroup', () => {
  it('names the group and reads its hint and error with it', () => {
    renderWithIntl(
      <ChoiceGroup
        id="city"
        legend="City"
        hint="One or more."
        error="Choose a city."
        layout="chips"
      >
        <label>
          <input type="checkbox" name="city" value="tangier" /> Tangier
        </label>
      </ChoiceGroup>,
    );
    const group = screen.getByRole('group', { name: 'City' });
    expect(group).toHaveAttribute('aria-describedby', 'city-hint city-error');
    expect(group).toHaveAttribute('data-invalid', 'true');
    expect(screen.getByText('Choose a city.').closest('p')).toHaveAttribute('id', 'city-error');
  });

  it('describes nothing when there is no hint or error', () => {
    renderWithIntl(
      <ChoiceGroup id="mode" legend="Offer" layout="tiles">
        <span />
      </ChoiceGroup>,
    );
    const group = screen.getByRole('group', { name: 'Offer' });
    expect(group).not.toHaveAttribute('aria-describedby');
    expect(group).not.toHaveAttribute('data-invalid');
  });
});
