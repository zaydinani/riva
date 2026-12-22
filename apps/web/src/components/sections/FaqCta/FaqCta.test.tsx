import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { FaqCta } from './FaqCta';

describe('FaqCta', () => {
  it('offers WhatsApp and Find me a home', () => {
    renderWithIntl(<FaqCta whatsappHref="https://wa.me/1?text=Q" />);
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Still a question?');
    expect(screen.getByRole('link', { name: 'Ask on WhatsApp' })).toHaveAttribute(
      'href',
      'https://wa.me/1?text=Q',
    );
    expect(screen.getByRole('link', { name: 'Find me a home' })).toHaveAttribute(
      'href',
      '/en/find-a-home',
    );
  });
});
