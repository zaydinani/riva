import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { OwnerHero } from './OwnerHero';

const numbers = { homesSoldOrLet: 128, daysToSell: 74, ownersWhoReturn: 87, valuationHours: 48 };

describe('OwnerHero', () => {
  it('holds the H1, the valuation button and the four numbers', () => {
    renderWithIntl(
      <OwnerHero
        numbers={numbers}
        whatsappHref="https://wa.me/212600000000"
        valuationId="valuation"
      />,
    );
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Sell or rent out your home',
    );
    expect(screen.getByRole('link', { name: 'Get a free valuation' })).toHaveAttribute(
      'href',
      '#valuation',
    );
    expect(screen.getByRole('link', { name: /WhatsApp/ })).toHaveAttribute(
      'href',
      'https://wa.me/212600000000',
    );
    expect(screen.getByText('Owners who list with us again').nextSibling).toHaveTextContent('87%');
    // Shown once on screen (counting) and once for screen readers.
    expect(screen.getAllByText('128')).toHaveLength(2);
  });
});
