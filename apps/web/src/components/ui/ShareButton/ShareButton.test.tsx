import { act, fireEvent, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { ShareButton } from './ShareButton';

const props = {
  label: 'Share',
  ariaLabel: 'Share this home',
  title: 'Villa',
  copiedLabel: 'Link copied',
  failedLabel: 'Copy the link from the address bar',
};

describe('ShareButton', () => {
  it('copies the link on a computer and says so', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.assign(navigator, { clipboard: { writeText } });
    renderWithIntl(<ShareButton {...props} />);
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Share this home' }));
    });
    expect(writeText).toHaveBeenCalledWith(window.location.href);
    expect(screen.getByRole('status')).toHaveTextContent('Link copied');
  });

  it('says how to share when copying is not allowed', async () => {
    Object.assign(navigator, { clipboard: { writeText: vi.fn().mockRejectedValue(new Error()) } });
    renderWithIntl(<ShareButton {...props} />);
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Share this home' }));
    });
    expect(screen.getByRole('status')).toHaveTextContent('Copy the link from the address bar');
  });
});
