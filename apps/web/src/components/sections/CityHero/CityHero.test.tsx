import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { CityHero } from './CityHero';

describe('CityHero', () => {
  it('holds the H1, the intro and the way to the city’s homes', () => {
    renderWithIntl(<CityHero city="marrakech" cities={['tangier', 'marrakech', 'casablanca']} />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Living in Marrakech');
    expect(screen.getByText(/Red walls, the Atlas/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'See homes in Marrakech' })).toHaveAttribute(
      'href',
      '/en/properties?city=marrakech',
    );
    expect(screen.getByRole('img', { name: /Riad rooftops/ })).toBeInTheDocument();
  });

  it('links every city and marks the current one', () => {
    renderWithIntl(<CityHero city="tangier" cities={['tangier', 'marrakech', 'casablanca']} />);
    const nav = screen.getByRole('navigation', { name: 'Cities' });
    expect(nav.querySelectorAll('a')).toHaveLength(3);
    expect(screen.getByRole('link', { name: 'Tangier' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('link', { name: 'Casablanca' })).toHaveAttribute(
      'href',
      '/en/cities/casablanca',
    );
  });
});
