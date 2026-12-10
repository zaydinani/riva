import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { getAgencyNumbers } from '@/lib/data/listings';
import { WhoWeAre } from './WhoWeAre';

vi.mock('next/navigation', async (importOriginal) => ({
  ...(await importOriginal<Record<string, unknown>>()),
  usePathname: () => '/en',
}));

describe('WhoWeAre', () => {
  it('shows the four numbers as terms and values, and links to the team', async () => {
    renderWithIntl(<WhoWeAre numbers={await getAgencyNumbers()} />);
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent(/knows the street/);
    expect(screen.getAllByRole('term')).toHaveLength(4);
    // Shown once on screen (counting) and once for screen readers.
    expect(screen.getAllByText('2017')).toHaveLength(2);
    expect(screen.getAllByRole('definition')).toHaveLength(4);
    expect(screen.getByRole('link', { name: 'Meet the team' })).toHaveAttribute(
      'href',
      '/en/about#team',
    );
  });
});
