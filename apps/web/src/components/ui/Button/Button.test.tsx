import { fireEvent, render, screen } from '@testing-library/react';
import { vi } from 'vitest';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { Button } from './Button';

describe('Button', () => {
  it('renders a typed button with its variant', () => {
    render(<Button variant="outline">Find me a home</Button>);
    const button = screen.getByRole('button', { name: 'Find me a home' });
    expect(button).toHaveAttribute('type', 'button');
    expect(button).toHaveAttribute('data-variant', 'outline');
  });

  it('blocks clicks and announces itself busy while loading', () => {
    const onClick = vi.fn();
    render(
      <Button loading onClick={onClick}>
        Sending
      </Button>,
    );
    const button = screen.getByRole('button', { name: 'Sending' });
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute('aria-busy', 'true');
    fireEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it('renders an internal link with the locale prefix', () => {
    renderWithIntl(<Button href="/properties">See all homes</Button>, { locale: 'fr' });
    expect(screen.getByRole('link', { name: 'See all homes' })).toHaveAttribute(
      'href',
      '/fr/properties',
    );
  });

  it('opens web links in a new tab, safely', () => {
    render(<Button href="https://wa.me/212600000000">WhatsApp</Button>);
    const link = screen.getByRole('link', { name: 'WhatsApp' });
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('keeps tel: links in the same tab', () => {
    render(<Button href="tel:+212539000000">Call</Button>);
    expect(screen.getByRole('link', { name: 'Call' })).not.toHaveAttribute('target');
  });

  it('keeps anchors on the same page as they are', () => {
    render(<Button href="#valuation">Get a valuation</Button>);
    const link = screen.getByRole('link', { name: 'Get a valuation' });
    expect(link).toHaveAttribute('href', '#valuation');
    expect(link).not.toHaveAttribute('target');
  });
});
