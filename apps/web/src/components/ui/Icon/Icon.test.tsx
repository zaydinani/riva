import { render, screen } from '@testing-library/react';
import { ArrowRight, MapPin } from 'lucide-react';
import { Icon } from './Icon';

describe('Icon', () => {
  it('is hidden from screen readers by default', () => {
    const { container } = render(<Icon icon={ArrowRight} />);
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
  });

  it('becomes an image with a name when labelled', () => {
    render(<Icon icon={MapPin} label="Location" />);
    expect(screen.getByRole('img', { name: 'Location' })).toBeInTheDocument();
  });

  it('uses the size scale', () => {
    const { container } = render(<Icon icon={MapPin} size="lg" />);
    expect(container.querySelector('svg')).toHaveAttribute('width', '24');
  });
});
