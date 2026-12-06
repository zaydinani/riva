import { render, screen } from '@testing-library/react';
import { Eyebrow } from './Eyebrow';

describe('Eyebrow', () => {
  it('renders a paragraph by default', () => {
    render(<Eyebrow>Every home visited by us</Eyebrow>);
    expect(screen.getByText('Every home visited by us').tagName).toBe('P');
  });

  it('can render inline', () => {
    render(<Eyebrow as="span">Tangier</Eyebrow>);
    expect(screen.getByText('Tangier').tagName).toBe('SPAN');
  });
});
