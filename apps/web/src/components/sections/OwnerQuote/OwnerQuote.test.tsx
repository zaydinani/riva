import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { OwnerQuote } from './OwnerQuote';

describe('OwnerQuote', () => {
  it('shows the quote with who said it', () => {
    const { container } = renderWithIntl(<OwnerQuote />, { locale: 'fr' });
    expect(container.querySelector('blockquote')).toHaveTextContent(/neuf semaines/);
    expect(screen.getByText('Karim Bennani')).toBeInTheDocument();
    expect(screen.getByText('A vendu son appartement à Tanger')).toBeInTheDocument();
  });
});
