import { screen } from '@testing-library/react';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { TextField } from './TextField';

describe('TextField', () => {
  it('is labelled and described by its hint', () => {
    renderWithIntl(<TextField label="Full name" hint="As on your ID." name="name" required />);
    const input = screen.getByRole('textbox', { name: 'Full name' });
    expect(input).toBeRequired();
    expect(input).toHaveAccessibleDescription('As on your ID.');
    expect(input).not.toHaveAttribute('aria-invalid');
  });

  it('shows the error and marks the input invalid', () => {
    renderWithIntl(<TextField label="Email" type="email" error="Enter an email address." />);
    const input = screen.getByRole('textbox', { name: 'Email' });
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAccessibleDescription('Enter an email address.');
  });
});
