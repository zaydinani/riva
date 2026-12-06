import { screen } from '@testing-library/react';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { SelectField } from './SelectField';

const cities = [
  { value: 'tangier', label: 'Tangier' },
  { value: 'marrakech', label: 'Marrakech' },
];

describe('SelectField', () => {
  it('lists the placeholder first, then the options', () => {
    renderWithIntl(<SelectField label="City" placeholder="Choose a city" options={cities} />);
    const select = screen.getByRole('combobox', { name: 'City' });
    const labels = [...select.querySelectorAll('option')].map((option) => option.textContent);
    expect(labels).toEqual(['Choose a city', 'Tangier', 'Marrakech']);
  });

  it('marks itself invalid with an error', () => {
    renderWithIntl(<SelectField label="City" options={cities} error="Choose a city." />);
    expect(screen.getByRole('combobox', { name: 'City' })).toHaveAccessibleDescription(
      'Choose a city.',
    );
  });
});
