import { fireEvent, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { getFeaturedListings } from '@/lib/data/listings';
import { ChosenThisMonth } from './ChosenThisMonth';

vi.mock('next/navigation', async (importOriginal) => ({
  ...(await importOriginal<Record<string, unknown>>()),
  usePathname: () => '/en',
}));

describe('ChosenThisMonth', () => {
  it('shows the first home, its facts and floor plans', async () => {
    renderWithIntl(<ChosenThisMonth listings={await getFeaturedListings(3)} />);
    const rows = screen.getAllByRole('button');
    expect(rows).toHaveLength(3);
    expect(rows[0]).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('heading', { level: 3 })).toHaveTextContent(/Villa with pool/);
    expect(screen.getByRole('img', { name: 'Floor plan: Ground floor' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Book a viewing' })).toHaveAttribute(
      'href',
      '/en/properties/villa-pool-strait-view-tangier#viewing',
    );
  });

  it('switches home when another row is pressed', async () => {
    renderWithIntl(<ChosenThisMonth listings={await getFeaturedListings(3)} />);
    const rows = screen.getAllByRole('button');
    fireEvent.click(rows[2]!);
    expect(rows[2]).toHaveAttribute('aria-pressed', 'true');
    expect(rows[0]).toHaveAttribute('aria-pressed', 'false');
    expect(screen.getByRole('heading', { level: 3 })).toHaveTextContent(/penthouse/i);
    expect(screen.getByText('Under offer')).toBeInTheDocument();
  });
});
