import { render } from '@testing-library/react';
import { brand } from '@/brand.config';
import { Shoreline } from './Shoreline';

const mainPath = (container: HTMLElement) =>
  container.querySelector('path[mask]')?.getAttribute('d');

describe('Shoreline', () => {
  it('is decorative', () => {
    const { container } = render(<Shoreline />);
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
  });

  it('draws the brand path for each variant', () => {
    expect(mainPath(render(<Shoreline />).container)).toBe(brand.identity.shoreline.path);
    expect(mainPath(render(<Shoreline variant="flat" />).container)).toBe(
      brand.identity.shoreline.flatPath,
    );
    expect(mainPath(render(<Shoreline variant="divider" />).container)).toBe(
      brand.identity.logoLine.path,
    );
    const wide = render(<Shoreline variant="wide" />).container;
    expect(mainPath(wide)).toBe(brand.identity.shoreline.wide.path);
    expect(wide.querySelector('svg')).toHaveAttribute('viewBox', '0 0 1440 72');
  });

  it('cuts the broken line at 60 %', () => {
    const { container } = render(<Shoreline variant="broken" />);
    expect(container.querySelector('mask rect')).toHaveAttribute('width', '60%');
  });

  it('points each path at its own mask', () => {
    const { container } = render(
      <>
        <Shoreline />
        <Shoreline />
      </>,
    );
    const ids = [...container.querySelectorAll('mask')].map((mask) => mask.id);
    expect(new Set(ids).size).toBe(2);
    expect(container.querySelector('path[mask]')?.getAttribute('mask')).toBe(`url(#${ids[0]})`);
  });

  it('shows the echo wave only when asked', () => {
    expect(render(<Shoreline />).container.querySelectorAll('path')).toHaveLength(1);
    expect(render(<Shoreline echo />).container.querySelectorAll('path')).toHaveLength(2);
  });
});
