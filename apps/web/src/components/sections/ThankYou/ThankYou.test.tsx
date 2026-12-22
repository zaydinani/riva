import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { ThankYou } from './ThankYou';

describe('ThankYou', () => {
  it('speaks for the form that was sent, with its three steps', () => {
    renderWithIntl(<ThankYou form="stay" whatsappHref="https://wa.me/1" />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Your stay request is in');
    expect(screen.getByText(/Nothing is booked or paid yet/)).toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(3);
    expect(screen.getByRole('link', { name: 'Message us on WhatsApp' })).toHaveAttribute(
      'href',
      'https://wa.me/1',
    );
    expect(screen.getByRole('link', { name: 'Back to properties' })).toHaveAttribute(
      'href',
      '/en/properties',
    );
  });

  it('has a general text for any other form', () => {
    renderWithIntl(<ThankYou form="general" whatsappHref="https://wa.me/1" />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Thank you');
    expect(screen.getByText('An advisor reads it today.')).toBeInTheDocument();
  });
});
