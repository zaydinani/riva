import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { HomeFaq } from './HomeFaq';

vi.mock('next/navigation', async (importOriginal) => ({
  ...(await importOriginal<Record<string, unknown>>()),
  usePathname: () => '/en',
}));

describe('HomeFaq', () => {
  it('opens the first of five questions and links to the FAQ', () => {
    const { container } = renderWithIntl(<HomeFaq />);
    const items = container.querySelectorAll('details');
    expect(items).toHaveLength(5);
    expect(items[0]).toHaveAttribute('open');
    expect(items[1]).not.toHaveAttribute('open');
    expect(screen.getByRole('link', { name: 'All questions' })).toHaveAttribute('href', '/en/faq');
  });
});
