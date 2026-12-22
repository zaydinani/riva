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

    act(() => vi.advanceTimersByTime(1500));
    const frame = container.querySelector('iframe');
    expect(frame).not.toBeNull();
    expect(frame?.getAttribute('src')).toContain('youtube-nocookie.com/embed/abc123');
    expect(frame?.getAttribute('src')).toContain('mute=1');
    expect(frame?.getAttribute('src')).toContain('loop=1');
    expect(frame?.getAttribute('src')).toContain('playlist=abc123');
    expect(frame).toHaveAttribute('tabindex', '-1');
    expect(container.firstChild).toHaveAttribute('aria-hidden', 'true');
  });

  it('fades in only while the player reports it is playing', () => {
    stubMotion(false);
    const { container } = render(<BackgroundVideo youtubeId="abc123" title="Coast film" />);
    act(() => vi.advanceTimersByTime(1500));
    const frame = container.querySelector('iframe')!;
    expect(frame.getAttribute('src')).toContain('enablejsapi=1');
    const wrapper = container.firstChild as HTMLElement;
    const state = (playerState: number, origin = 'https://www.youtube-nocookie.com') =>
      act(() => {
        window.dispatchEvent(
          new MessageEvent('message', {
            origin,
            source: frame.contentWindow,
            data: JSON.stringify({ event: 'onStateChange', info: playerState }),
          }),
        );
      });

    state(1);
    expect(wrapper.className).not.toMatch(/IsVisible/);
    act(() => vi.advanceTimersByTime(2500));
    expect(wrapper.className).toMatch(/IsVisible/);
    // Paused, buffering or blocked: back to the dark background, no player buttons.
    state(2);
    expect(wrapper.className).not.toMatch(/IsVisible/);
    // Messages from anywhere else are ignored.
    state(1, 'https://example.org');
    act(() => vi.advanceTimersByTime(3000));
    expect(wrapper.className).not.toMatch(/IsVisible/);
  });

  it('plays with reduced motion too, and asks the player to play again when it stops', () => {
    stubMotion(true);
    const { container } = render(<BackgroundVideo youtubeId="abc123" title="Coast film" />);
    act(() => vi.advanceTimersByTime(1500));
    const frame = container.querySelector('iframe')!;
    expect(frame).not.toBeNull();
    const post = vi.spyOn(frame.contentWindow!, 'postMessage');
    act(() => {
      window.dispatchEvent(
        new MessageEvent('message', {
          origin: 'https://www.youtube-nocookie.com',
          source: frame.contentWindow,
          data: JSON.stringify({ event: 'onStateChange', info: 2 }),
        }),
      );
    });
    const commands = post.mock.calls.map(([message]) => JSON.parse(String(message)).func);
    expect(commands).toContain('playVideo');
    // Still not playing a few seconds later: it asks again.
    post.mockClear();
    act(() => vi.advanceTimersByTime(3000));
    expect(post.mock.calls.map(([message]) => JSON.parse(String(message)).func)).toContain(
      'playVideo',
    );
  });
});
