import { screen, within } from '@testing-library/react';
import { vi } from 'vitest';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { brand } from '@/brand.config';
import { Footer } from './Footer';

vi.mock('next/navigation', async (importOriginal) => ({
  ...(await importOriginal<Record<string, unknown>>()),
  usePathname: () => '/en',
}));

describe('Footer', () => {
  it('has the promise and the Explore, Agency and Legal link groups', () => {
    renderWithIntl(<Footer year={2026} />);
    expect(screen.getByText(/presented with care/)).toBeInTheDocument();

    const explore = screen.getByRole('navigation', { name: 'Explore' });
    expect(within(explore).getByRole('link', { name: 'New listings' })).toHaveAttribute(
      'href',
      '/en/properties?sort=newest',
    );
    expect(within(explore).getByRole('link', { name: 'Marrakech' })).toHaveAttribute(
      'href',
      '/en/cities/marrakech',
    );
    expect(within(explore).getAllByRole('link')).toHaveLength(7);
    const agency = screen.getByRole('navigation', { name: 'Agency' });
    expect(within(agency).getAllByRole('link')).toHaveLength(4);
    const legal = screen.getByRole('navigation', { name: 'Legal' });
    expect(within(legal).getByRole('link', { name: 'Legal notice' })).toHaveAttribute(
      'href',
      '/en/legal/notice',
    );
  });

  it('shows the three offices, WhatsApp, email and hours from brand.config', () => {
    renderWithIntl(<Footer year={2026} />);
    for (const office of brand.contact.offices)
      expect(screen.getByText(new RegExp(office.street))).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /WhatsApp/ })).toHaveAttribute(
      'href',
      `https://wa.me/${brand.contact.whatsapp}`,
    );
    expect(screen.getByRole('link', { name: brand.contact.email })).toHaveAttribute(
      'href',
      `mailto:${brand.contact.email}`,
    );
    expect(screen.getByText('Mon–Fri')).toBeInTheDocument();
  });

  it('links the social profiles from brand.config in a new tab', () => {
    renderWithIntl(<Footer year={2026} />);
    const social = screen.getByRole('list', { name: 'Riva on social media' });
    const instagram = within(social).getByRole('link', { name: 'Instagram' });
    expect(instagram).toHaveAttribute('href', brand.contact.social.instagram);
    expect(instagram).toHaveAttribute('rel', 'noopener noreferrer');
    expect(within(social).getAllByRole('link')).toHaveLength(3);
  });

  it('writes the © line in the page language', () => {
    renderWithIntl(<Footer year={2026} />, { locale: 'fr' });
    expect(screen.getByText('© 2026 Riva Immobilier, Maroc')).toBeInTheDocument();
    expect(screen.getByRole('group', { name: 'Langue' })).toBeInTheDocument();
  });
});
