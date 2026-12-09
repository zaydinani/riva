import { render } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { MotionObserver } from './MotionObserver';

vi.mock('next/navigation', async (importOriginal) => ({
  ...(await importOriginal<Record<string, unknown>>()),
  usePathname: () => '/en',
}));

type Callback = (entries: { isIntersecting: boolean; target: Element }[]) => void;

/** jsdom has no layout: every element reports this box. */
function placeEverything(top: number) {
  vi.spyOn(Element.prototype, 'getBoundingClientRect').mockReturnValue({
    top,
    height: 100,
  } as DOMRect);
}

function stubMotion(reduce: boolean) {
  vi.stubGlobal(
    'matchMedia',
    vi.fn(() => ({ matches: reduce })),
  );
  vi.stubGlobal('requestAnimationFrame', (run: () => void) => {
    run();
    return 1;
  });
}

function page() {
  document.body.innerHTML = `
    <main>
      <section><h1>Hero</h1></section>
      <section><h2>Title</h2><ul><li><a href="#">One</a></li><li>Two</li></ul></section>
    </main>`;
}

describe('MotionObserver', () => {
  let callback: Callback = () => {};

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    document.body.innerHTML = '';
  });

  function stubObserver() {
    const observe = vi.fn();
    vi.stubGlobal(
      'IntersectionObserver',
      class {
        constructor(run: Callback) {
          callback = run;
        }
        observe = observe;
        unobserve = vi.fn();
        disconnect = vi.fn();
      },
    );
    return observe;
  }

  it('marks the outermost items below the screen, staggered, and never the first section', () => {
    page();
    stubMotion(false);
    placeEverything(5000);
    const observe = stubObserver();
    render(<MotionObserver />);

    expect(document.querySelector('h1')).not.toHaveAttribute('data-reveal');
    expect(document.querySelector('h2')).toHaveAttribute('data-reveal', 'pending');
    const [first, second] = Array.from(document.querySelectorAll('li'));
    expect(first).toHaveAttribute('data-reveal', 'pending');
    expect(second?.style.getPropertyValue('--reveal-delay')).toContain('* 1');
    // The link sits inside a marked item, so it does not move on its own.
    expect(document.querySelector('a')).not.toHaveAttribute('data-reveal');
    expect(observe).toHaveBeenCalledTimes(3);

    callback([{ isIntersecting: true, target: first as Element }]);
    expect(first).toHaveAttribute('data-reveal', 'shown');
  });

  it('leaves what is already on screen alone', () => {
    page();
    stubMotion(false);
    placeEverything(10);
    stubObserver();
    render(<MotionObserver />);
    expect(document.querySelector('[data-reveal]')).toBeNull();
  });

  it('does nothing with reduced motion', () => {
    page();
    stubMotion(true);
    placeEverything(5000);
    stubObserver();
    render(<MotionObserver />);
    expect(document.querySelector('[data-reveal]')).toBeNull();
  });
});
