import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { getAdvisors } from '@/lib/data/listings';
import { AboutTeam } from './AboutTeam';

const whatsappHref = (message: string) =>
  `https://wa.me/212600000000?text=${encodeURIComponent(message)}`;

describe('AboutTeam', () => {
  it('shows the four advisors, each with a message written to them', async () => {
    renderWithIntl(
      <AboutTeam id="team" advisors={await getAdvisors()} whatsappHref={whatsappHref} />,
    );
    expect(document.getElementById('team')).not.toBeNull();
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(4);
    expect(screen.getByRole('link', { name: 'Message Omar on WhatsApp' })).toHaveAttribute(
      'href',
      whatsappHref('Hello Omar, I found you on the Riva website.'),
    );
  });
});
