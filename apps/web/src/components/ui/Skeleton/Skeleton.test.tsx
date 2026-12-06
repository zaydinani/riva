import { render } from '@testing-library/react';
import { Skeleton } from './Skeleton';

describe('Skeleton', () => {
  it('is hidden from screen readers', () => {
    const { container } = render(<Skeleton ratio="4:3" />);
    expect(container.firstElementChild).toHaveAttribute('aria-hidden', 'true');
  });

  it('keeps the image ratio', () => {
    const { container } = render(<Skeleton ratio="3:2" />);
    expect(container.firstElementChild).toHaveStyle({ aspectRatio: '3 / 2' });
  });

  it('draws the number of lines asked for', () => {
    const { container } = render(<Skeleton lines={3} />);
    expect(container.firstElementChild?.children).toHaveLength(3);
  });
});
