import { render, screen } from '@testing-library/react';
import { Logo } from './Logo';

describe('Logo', () => {
  it('reads as the brand name, not spelled-out capitals', () => {
    render(<Logo />);
    expect(screen.getByText('Riva')).toBeInTheDocument();
    expect(screen.getByText('RIVA')).toHaveAttribute('aria-hidden', 'true');
  });
});
