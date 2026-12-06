import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { SiteFrame } from './SiteFrame';

vi.mock('next/navigation', async (importOriginal) => ({
  ...(await importOriginal<Record<string, unknown>>()),
  usePathname: () => '/en',
}));

describe('SiteFrame', () => {
  it('puts the page in <main id="main"> between the header and the footer', () => {
    renderWithIntl(
      <SiteFrame>
        <p>Page</p>
      </SiteFrame>,
    );
    expect(screen.getByRole('main')).toHaveAttribute('id', 'main');
    expect(screen.getByRole('main')).toHaveTextContent('Page');
    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
  });

  it('passes the overlay variant to the header', () => {
    renderWithIntl(
      <SiteFrame headerVariant="overlay">
        <p>Page</p>
      </SiteFrame>,
    );
    expect(screen.getByRole('banner')).toHaveAttribute('data-variant', 'overlay');
  });
});
