import { fireEvent, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { OfferShowcase } from './OfferShowcase';

vi.mock('next/navigation', async (importOriginal) => ({
  ...(await importOriginal<Record<string, unknown>>()),
  usePathname: () => '/en',
}));

const counts = { buy: 54, rent: 28, stay: 14 };

describe('OfferShowcase', () => {
  it('opens homes for sale first, with the two others as buttons', () => {
    renderWithIntl(<OfferShowcase counts={counts} />);
    expect(screen.getByRole('heading', { level: 3 })).toHaveTextContent('Homes for sale');
    expect(screen.getByText('54 homes for sale')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'See homes for sale' })).toHaveAttribute(
      'href',
      '/en/properties?mode=buy',
    );
    expect(screen.getAllByRole('button').map((b) => b.textContent)).toEqual([
      '02Long-term rentals',
      '03Short stays',
    ]);
  });

  it('switches offer and moves focus to its heading', () => {
    renderWithIntl(<OfferShowcase counts={counts} />);
    fireEvent.click(screen.getByRole('button', { name: /Short stays/ }));
    const heading = screen.getByRole('heading', { level: 3 });
    expect(heading).toHaveTextContent('Short stays');
    expect(heading).toHaveFocus();
    // The offers keep their order: the two closed ones are now 01 and 02.
    expect(screen.getAllByRole('button').map((b) => b.textContent)).toEqual([
      '01Homes for sale',
      '02Long-term rentals',
    ]);
    expect(screen.getByRole('link', { name: 'See all stays' })).toHaveAttribute(
      'href',
      '/en/properties?mode=stay',
    );
  });
});
