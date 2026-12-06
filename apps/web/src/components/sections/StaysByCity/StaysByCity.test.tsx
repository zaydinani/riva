import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { getStaysByCity } from '@/lib/data/listings';
import { StaysByCity } from './StaysByCity';

vi.mock('next/navigation', async (importOriginal) => ({
  ...(await importOriginal<Record<string, unknown>>()),
  usePathname: () => '/en',
}));

describe('StaysByCity', () => {
  it('shows one stay per city and a link to all stays', async () => {
    renderWithIntl(<StaysByCity stays={await getStaysByCity()} />);
    expect(screen.getAllByRole('article')).toHaveLength(3);
    expect(screen.getByRole('link', { name: 'All short stays' })).toHaveAttribute(
      'href',
      '/en/properties?mode=stay',
    );
  });
});
