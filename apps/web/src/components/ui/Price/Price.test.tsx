import { screen } from '@testing-library/react';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { Price } from './Price';

const plain = (text: string | null) => (text ?? '').replace(/[  ]/g, ' ');

describe('Price', () => {
  it('shows a sale price in MAD', () => {
    const { container } = renderWithIntl(<Price amount={1650000} />);
    expect(plain(container.textContent)).toBe('1,650,000 MAD');
    expect(container.querySelector('data')).toHaveAttribute('value', '1650000');
  });

  it('adds the period for rentals and stays', () => {
    const { container } = renderWithIntl(<Price amount={850} period="night" from />);
    expect(plain(container.textContent)).toBe('From 850 MAD / night');
  });

  it('says "Price on request" when there is no amount', () => {
    renderWithIntl(<Price amount={null} />, { locale: 'fr' });
    expect(screen.getByText('Prix sur demande')).toBeInTheDocument();
  });
});
