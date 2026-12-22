import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { SunsetCta } from './SunsetCta';

describe('SunsetCta', () => {
  it('closes the home page with a line and two ways to start', () => {
    renderWithIntl(<SunsetCta />);
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent(
      'Your next evening by the sea starts here',
    );
    expect(screen.getByRole('link', { name: 'Talk to an advisor' }).getAttribute('href')).toMatch(
      /^https:\/\/wa\.me\/\d+\?text=Hello%20Riva/,
    );
    expect(screen.getByRole('link', { name: 'Browse homes' })).toHaveAttribute(
      'href',
      '/en/properties',
    );
  });

  it('keeps the drawn sunset away from assistive technology', () => {
    const { container } = renderWithIntl(<SunsetCta />, { locale: 'fr' });
    expect(container.querySelector('[aria-hidden="true"]')).not.toBeNull();
    expect(screen.getByRole('link', { name: 'Voir les biens' })).toHaveAttribute(
      'href',
      '/fr/properties',
    );
  });
});
