import { act, fireEvent, screen } from '@testing-library/react';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { CONSENT_KEY, readConsent } from '@/lib/consent/consent';
import { CookieBanner } from './CookieBanner';

describe('CookieBanner', () => {
  it('asks until the visitor answers, then remembers the answer', () => {
    const { unmount } = renderWithIntl(<CookieBanner />);
    expect(screen.getByRole('region', { name: 'Cookies' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Cookie policy' })).toHaveAttribute(
      'href',
      '/en/legal/cookies',
    );

    act(() => fireEvent.click(screen.getByRole('button', { name: 'Refuse' })));
    expect(screen.queryByRole('region', { name: 'Cookies' })).not.toBeInTheDocument();
    expect(readConsent()).toBe('refused');

    unmount();
    renderWithIntl(<CookieBanner />);
    expect(screen.queryByRole('region', { name: 'Cookies' })).not.toBeInTheDocument();
  });

  it('saves an acceptance', () => {
    renderWithIntl(<CookieBanner />, { locale: 'fr' });
    act(() => fireEvent.click(screen.getByRole('button', { name: 'Accepter' })));
    expect(readConsent()).toBe('accepted');
    expect(JSON.parse(window.localStorage.getItem(CONSENT_KEY) ?? '{}')).toMatchObject({
      choice: 'accepted',
    });
  });

  it('asks again when the saved value is broken', () => {
    window.localStorage.setItem(CONSENT_KEY, '{"choice":"maybe"}');
    renderWithIntl(<CookieBanner />);
    expect(screen.getByRole('region', { name: 'Cookies' })).toBeInTheDocument();
  });
});
