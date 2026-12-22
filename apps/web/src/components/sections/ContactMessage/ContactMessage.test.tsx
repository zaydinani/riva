import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { contact } from '@/content/contact';
import { formatDuration } from '@/lib/format';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { ContactMessage } from './ContactMessage';

describe('ContactMessage', () => {
  it('lists the train times between the cities beside the form', () => {
    renderWithIntl(
      <ContactMessage trains={[...contact.trains]}>
        <form aria-label="Stand-in form" />
      </ContactMessage>,
    );
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Send a message');
    const routes = screen.getByRole('list', { name: 'Between our cities' });
    expect(routes.querySelectorAll('li')).toHaveLength(contact.trains.length);
    expect(routes).toHaveTextContent('Tangier – Casablanca');
    expect(routes).toHaveTextContent(formatDuration(130, 'en'));
    expect(screen.getByRole('form', { name: 'Stand-in form' })).toBeInTheDocument();
  });

  it('writes the routes in French', () => {
    renderWithIntl(<ContactMessage trains={[...contact.trains]}>{null}</ContactMessage>, {
      locale: 'fr',
    });
    expect(screen.getAllByRole('listitem')[0]).toHaveTextContent('Tanger – Casablanca');
  });
});
