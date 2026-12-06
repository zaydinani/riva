import { act, fireEvent, screen } from '@testing-library/react';
import { vi } from 'vitest';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { MobileMenu } from './MobileMenu';

vi.mock('next/navigation', async (importOriginal) => ({
  ...(await importOriginal<Record<string, unknown>>()),
  usePathname: () => '/en',
}));

function openMenu() {
  const toggle = screen.getByRole('button', { name: 'Menu' });
  fireEvent.click(toggle);
  return toggle;
}

describe('MobileMenu', () => {
  it('opens a modal panel and says so on the button', () => {
    const { container } = renderWithIntl(<MobileMenu />);
    const dialog = container.querySelector('dialog')!;
    expect(dialog).not.toHaveAttribute('open');

    const toggle = openMenu();
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    expect(toggle).toHaveAttribute('aria-controls', dialog.id);
    expect(dialog).toHaveAttribute('open');
  });

  it('holds the main links, the calls to action and the languages', () => {
    renderWithIntl(<MobileMenu />);
    openMenu();
    for (const name of ['Buy', 'Rent', 'Short stays', 'About', 'Contact', 'List your property'])
      expect(screen.getByRole('link', { name })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Talk to an advisor' })).toHaveAttribute(
      'href',
      '/en/contact',
    );
    expect(screen.getByRole('link', { name: 'Message us on WhatsApp' })).toHaveAttribute(
      'href',
      expect.stringMatching(/^https:\/\/wa\.me\//),
    );
    expect(screen.getByRole('group', { name: 'Language' })).toBeInTheDocument();
  });

  it('closes with the close button, the Escape key (dialog close) and a followed link', () => {
    const { container } = renderWithIntl(<MobileMenu />);
    const dialog = container.querySelector('dialog')!;

    const toggle = openMenu();
    fireEvent.click(screen.getByRole('button', { name: 'Close the menu' }));
    expect(dialog).not.toHaveAttribute('open');
    expect(toggle).toHaveAttribute('aria-expanded', 'false');

    openMenu();
    // Escape: the browser closes the modal dialog itself, then fires `close`.
    act(() => {
      dialog.removeAttribute('open');
      dialog.dispatchEvent(new Event('close'));
    });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');

    openMenu();
    const about = screen.getByRole('link', { name: 'About' });
    about.addEventListener('click', (event) => event.preventDefault());
    fireEvent.click(about);
    expect(dialog).not.toHaveAttribute('open');
  });
});
