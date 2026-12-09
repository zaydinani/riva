import { fireEvent, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { AboutProcess } from './AboutProcess';

describe('AboutProcess', () => {
  it('shows the buying steps first and switches offer', () => {
    renderWithIntl(<AboutProcess id="how-we-work" whatsappHref="https://wa.me/212600000000" />);
    expect(document.getElementById('how-we-work')).not.toBeNull();
    expect(screen.getByRole('tab', { name: 'Buying' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('heading', { name: 'Notary and keys' })).toBeVisible();
    fireEvent.click(screen.getByRole('tab', { name: 'Short stay' }));
    expect(screen.getByRole('heading', { name: 'Confirmed within the hour' })).toBeVisible();
    expect(
      screen.getByRole('heading', { name: 'Notary and keys', hidden: true }),
    ).not.toBeVisible();
  });

  it('ends with the advisor bar', () => {
    renderWithIntl(<AboutProcess id="how-we-work" whatsappHref="https://wa.me/212600000000" />);
    expect(screen.getByRole('link', { name: 'Talk to an advisor' })).toHaveAttribute(
      'href',
      'https://wa.me/212600000000',
    );
  });
});
