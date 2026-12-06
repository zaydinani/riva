import { screen } from '@testing-library/react';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { brand } from '@/brand.config';
import { WhatsAppButton } from './WhatsAppButton';

describe('WhatsAppButton', () => {
  it('opens a chat with the agency and a message in the page language', () => {
    renderWithIntl(<WhatsAppButton />, { locale: 'fr' });
    const link = screen.getByRole('link', { name: 'Écrire à un conseiller sur WhatsApp' });
    const url = new URL(link.getAttribute('href') ?? '');
    expect(url.origin + url.pathname).toBe(`https://wa.me/${brand.contact.whatsapp}`);
    expect(url.searchParams.get('text')).toMatch(/^Bonjour Riva/);
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('adds the listing reference when there is one', () => {
    renderWithIntl(<WhatsAppButton reference="RV-TNG-0142" />);
    const link = screen.getByRole('link', { name: 'Message an advisor on WhatsApp' });
    const text = new URL(link.getAttribute('href') ?? '').searchParams.get('text');
    expect(text).toContain('RV-TNG-0142');
  });
});
