import { fireEvent, screen } from '@testing-library/react';
import { vi } from 'vitest';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { LanguageSwitcher } from './LanguageSwitcher';

vi.mock('next/navigation', async (importOriginal) => ({
  ...(await importOriginal<Record<string, unknown>>()),
  usePathname: () => '/fr/about',
}));

describe('LanguageSwitcher', () => {
  it('links to the same page in every language', () => {
    renderWithIntl(<LanguageSwitcher />, { locale: 'fr' });
    const group = screen.getByRole('group', { name: 'Langue' });
    expect(group).toBeInTheDocument();

    const english = screen.getByRole('link', { name: /English/ });
    expect(english).toHaveAttribute('href', '/en/about');
    expect(english).toHaveAttribute('hreflang', 'en');
    expect(english).toHaveAttribute('lang', 'en');

    // Arabic is switched off for now.
    expect(screen.queryByRole('link', { name: /العربية/ })).not.toBeInTheDocument();
  });

  it('marks the current language', () => {
    renderWithIntl(<LanguageSwitcher />, { locale: 'fr' });
    expect(screen.getByRole('link', { name: /Français/ })).toHaveAttribute('aria-current', 'true');
    expect(screen.getByRole('link', { name: /English/ })).not.toHaveAttribute('aria-current');
  });

  it('shows the short names and tells the caller when one is picked', () => {
    const onSelect = vi.fn();
    renderWithIntl(<LanguageSwitcher onSelect={onSelect} />, { locale: 'fr' });
    expect(screen.getByText('EN')).toBeInTheDocument();
    expect(screen.getByText('FR')).toBeInTheDocument();
    const english = screen.getByRole('link', { name: /English/ });
    english.addEventListener('click', (event) => event.preventDefault());
    fireEvent.click(english);
    expect(onSelect).toHaveBeenCalledTimes(1);
  });
});
