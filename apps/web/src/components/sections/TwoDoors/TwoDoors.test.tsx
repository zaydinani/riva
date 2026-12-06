import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { TwoDoors } from './TwoDoors';

vi.mock('next/navigation', async (importOriginal) => ({
  ...(await importOriginal<Record<string, unknown>>()),
  usePathname: () => '/en',
}));

describe('TwoDoors', () => {
  it('offers both doors with their own heading and link', () => {
    renderWithIntl(<TwoDoors />);
    expect(screen.getByRole('region', { name: 'Find a home or list yours' })).toBeInTheDocument();
    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(2);
    expect(screen.getByRole('link', { name: 'Find me a home' })).toHaveAttribute(
      'href',
      '/en/find-a-home',
    );
    expect(screen.getByRole('link', { name: 'List your property' })).toHaveAttribute(
      'href',
      '/en/list-your-property',
    );
  });
});
