import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { OfficeCard, directionsUrl } from './OfficeCard';

const office = { city: 'marrakech', street: '00 Avenue Mohammed VI', postalCode: '40000' } as const;

describe('OfficeCard', () => {
  it('gives the address, the hours and directions', () => {
    renderWithIntl(<OfficeCard office={office} />);
    expect(screen.getByRole('heading', { level: 3 })).toHaveTextContent('Marrakech');
    expect(screen.getByText('00 Avenue Mohammed VI, 40000 Marrakech')).toBeInTheDocument();
    expect(screen.getByText(/Mon–Fri/)).toBeInTheDocument();
    const directions = screen.getByRole('link', { name: /Directions to the Marrakech office/ });
    expect(directions).toHaveAttribute(
      'href',
      directionsUrl('00 Avenue Mohammed VI, 40000 Marrakech, Morocco'),
    );
    expect(directions).toHaveAttribute('target', '_blank');
  });

  it('encodes the address for Google Maps', () => {
    expect(directionsUrl('00 Boulevard d’Anfa, Casablanca')).toBe(
      'https://www.google.com/maps/search/?api=1&query=00%20Boulevard%20d%E2%80%99Anfa%2C%20Casablanca',
    );
  });
});
