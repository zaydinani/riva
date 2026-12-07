import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { ContactFields } from './ContactFields';

describe('ContactFields', () => {
  it('labels both fields and links their errors', () => {
    renderWithIntl(
      <ContactFields
        labels={{ name: 'Your name', phone: 'Phone or WhatsApp' }}
        errors={{ phone: 'Write a phone number.' }}
        values={{ name: 'Amina' }}
      />,
    );
    expect(screen.getByRole('textbox', { name: 'Your name' })).toHaveValue('Amina');
    const phone = screen.getByRole('textbox', { name: 'Phone or WhatsApp' });
    expect(phone).toHaveAttribute('type', 'tel');
    expect(phone).toHaveAttribute('aria-invalid', 'true');
    expect(phone).toHaveAccessibleDescription('Write a phone number.');
  });
});
