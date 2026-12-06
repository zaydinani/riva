import { render, screen } from '@testing-library/react';
import { Tag } from './Tag';

describe('Tag', () => {
  it('renders its text with a tone', () => {
    render(<Tag tone="offer">Under offer</Tag>);
    expect(screen.getByText('Under offer')).toHaveAttribute('data-tone', 'offer');
  });

  it('defaults to the accent tone', () => {
    render(<Tag>New</Tag>);
    expect(screen.getByText('New')).toHaveAttribute('data-tone', 'accent');
  });
});
