import { screen, within } from '@testing-library/react';
import { vi } from 'vitest';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { Header } from './Header';

vi.mock('next/navigation', async (importOriginal) => ({
  ...(await importOriginal<Record<string, unknown>>()),
  usePathname: () => '/en/about',
}));

describe('Header', () => {
  it('links the logo home and lists the main pages in order', () => {
    renderWithIntl(<Header />);
    expect(screen.getByRole('link', { name: 'Riva — home' })).toHaveAttribute('href', '/en');

    const nav = screen.getAllByRole('navigation', { name: 'Main' })[0]!;
    const names = within(nav)
      .getAllByRole('link')
      .map((link) => link.textContent);
    expect(names).toEqual(['Buy', 'Rent', 'Short stays', 'About', 'Contact']);
    expect(within(nav).getByRole('link', { name: 'Buy' })).toHaveAttribute(
      'href',
      '/en/properties?mode=buy',
    );
  });

  it('marks the current page', () => {
    renderWithIntl(<Header />);
    const nav = screen.getAllByRole('navigation', { name: 'Main' })[0]!;
    expect(within(nav).getByRole('link', { name: 'About' })).toHaveAttribute(
      'aria-current',
      'page',
    );
    expect(within(nav).getByRole('link', { name: 'Contact' })).not.toHaveAttribute('aria-current');
  });

  it('has the two calls to action, WhatsApp and the menu button', () => {
    renderWithIntl(<Header />, { locale: 'fr' });
    expect(screen.getByRole('link', { name: 'Confier votre bien' })).toHaveAttribute(
      'href',
      '/fr/list-your-property',
    );
    expect(screen.getByRole('link', { name: 'Parler à un conseiller' })).toHaveAttribute(
      'href',
      '/fr/contact',
    );
    expect(
      screen.getByRole('link', { name: 'Écrire à un conseiller sur WhatsApp' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Menu' })).toHaveAttribute('aria-expanded', 'false');
  });

  it('switches to white text over the hero', () => {
    const { container } = renderWithIntl(<Header variant="overlay" />);
    expect(container.querySelector('header')).toHaveAttribute('data-variant', 'overlay');
  });
});
