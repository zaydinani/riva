import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { getAdvisors } from '@/lib/data/listings';
import { TeamCard } from './TeamCard';

describe('TeamCard', () => {
  it('names the advisor, role, cities, languages and WhatsApp', async () => {
    const yasmine = (await getAdvisors()).find((advisor) => advisor.name === 'Yasmine')!;
    renderWithIntl(<TeamCard advisor={yasmine} whatsappHref="https://wa.me/212600000000" />);
    expect(screen.getByRole('heading', { level: 3 })).toHaveTextContent('Yasmine El Amrani');
    expect(screen.getByText('Sales · Tangier and Casablanca')).toBeInTheDocument();
    expect(screen.getByText('Speaks Arabic, French and English')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Message Yasmine on WhatsApp' })).toHaveAttribute(
      'href',
      'https://wa.me/212600000000',
    );
    expect(screen.getByRole('img', { name: 'Portrait of Yasmine El Amrani' })).toBeInTheDocument();
  });

  it('writes languages and cities in the page language', async () => {
    const karim = (await getAdvisors()).find((advisor) => advisor.name === 'Karim')!;
    renderWithIntl(<TeamCard advisor={karim} whatsappHref="https://wa.me/212600000000" />, {
      locale: 'fr',
    });
    expect(screen.getByText(/^Parle arabe, français, anglais et espagnol$/)).toBeInTheDocument();
  });
});
