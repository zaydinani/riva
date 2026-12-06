import { screen } from '@testing-library/react';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { Field, fieldDescriptionIds } from './Field';

describe('fieldDescriptionIds', () => {
  it('lists the hint and error ids that exist', () => {
    expect(fieldDescriptionIds('name')).toBeUndefined();
    expect(fieldDescriptionIds('name', 'hint')).toBe('name-hint');
    expect(fieldDescriptionIds('name', 'hint', 'error')).toBe('name-hint name-error');
  });
});

describe('Field', () => {
  it('labels its control and marks optional fields', () => {
    renderWithIntl(
      <Field id="phone" label="Phone" optional>
        <input id="phone" />
      </Field>,
    );
    expect(screen.getByLabelText(/Phone/)).toBe(document.getElementById('phone'));
    expect(screen.getByText('(optional)')).toBeInTheDocument();
  });
});
