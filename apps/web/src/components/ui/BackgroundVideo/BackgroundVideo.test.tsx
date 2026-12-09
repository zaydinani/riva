import { act, render } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { BackgroundVideo } from './BackgroundVideo';

function stubMotion(reduce: boolean) {
  vi.stubGlobal(
    'matchMedia',
    vi.fn(() => ({ matches: reduce })),
  );
}

describe('BackgroundVideo', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it('mounts a muted, looping, keyboard-hidden player after the first paint', () => {
    stubMotion(false);
    const { container } = render(<BackgroundVideo youtubeId="abc123" title="Coast film" />);
    expect(container.querySelector('iframe')).toBeNull();

    act(() => vi.advanceTimersByTime(300));
    const frame = container.querySelector('iframe');
    expect(frame).not.toBeNull();
    expect(frame?.getAttribute('src')).toContain('youtube-nocookie.com/embed/abc123');
    expect(frame?.getAttribute('src')).toContain('mute=1');
    expect(frame?.getAttribute('src')).toContain('loop=1');
    expect(frame?.getAttribute('src')).toContain('playlist=abc123');
    expect(frame).toHaveAttribute('tabindex', '-1');
    expect(container.firstChild).toHaveAttribute('aria-hidden', 'true');
  });

  it('shows no film with reduced motion', () => {
    stubMotion(true);
    const { container } = render(<BackgroundVideo youtubeId="abc123" title="Coast film" />);
    act(() => vi.advanceTimersByTime(1000));
    expect(container.querySelector('iframe')).toBeNull();
  });
});
