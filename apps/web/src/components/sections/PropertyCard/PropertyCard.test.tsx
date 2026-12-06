import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { getStaysByCity } from '@/lib/data/listings';
import { PropertyCard } from './PropertyCard';

vi.mock('next/navigation', async (importOriginal) => ({
  ...(await importOriginal<Record<string, unknown>>()),
  usePathname: () => '/en',
}));

describe('PropertyCard', () => {
  it('shows a short stay with its nightly price and one link', async () => {
    const [stay] = await getStaysByCity(['tangier']);
    renderWithIntl(<PropertyCard listing={stay!} />);
    expect(screen.getByRole('heading', { level: 3 })).toHaveTextContent('Beach apartment');
    expect(screen.getAllByRole('link')).toHaveLength(1);
    expect(screen.getByText('850 MAD')).toBeInTheDocument();
    expect(screen.getByText('/ night')).toBeInTheDocument();
    expect(screen.getByText(/4 guests · 2 bedrooms · Wi-Fi/)).toBeInTheDocument();
  });
});
