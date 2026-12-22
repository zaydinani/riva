import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { ContactHero } from './ContactHero';

const whatsappHref = 'https://wa.me/212600000000?text=Hi';

describe('ContactHero', () => {
  it('is the page title with the three ways in', () => {
    renderWithIntl(<ContactHero whatsappHref={whatsappHref} />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Talk to a person');
    const channels = screen.getByRole('list', { name: 'Ways to reach us' });
    expect(channels.querySelectorAll('li')).toHaveLength(3);
  });

  it('opens WhatsApp in a new tab and dials or writes without spaces', () => {
    renderWithIntl(<ContactHero whatsappHref={whatsappHref} />);
    const whatsapp = screen.getByRole('link', { name: /^WhatsApp/ });
    expect(whatsapp).toHaveAttribute('href', whatsappHref);
    expect(whatsapp).toHaveAttribute('target', '_blank');
    expect(whatsapp).toHaveAttribute('rel', 'noopener noreferrer');
    const call = screen.getByRole('link', { name: /^Call/ });
    expect(call).toHaveAttribute('href', 'tel:+212539942715');
    expect(call).not.toHaveAttribute('target');
    expect(screen.getByRole('link', { name: /^Email/ })).toHaveAttribute(
      'href',
      'mailto:contact@riva-immobilier.ma',
    );
  });

  it('keeps phone numbers left to right in Arabic', () => {
    renderWithIntl(<ContactHero whatsappHref={whatsappHref} />, { locale: 'ar' });
    expect(screen.getByText('+212 5 39 94 27 15')).toHaveAttribute('dir', 'ltr');
  });
});
