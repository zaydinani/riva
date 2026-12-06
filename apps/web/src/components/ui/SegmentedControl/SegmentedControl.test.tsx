import { fireEvent, render, screen } from '@testing-library/react';
import { vi } from 'vitest';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { SegmentedControl } from './SegmentedControl';

const modes = [
  { value: 'all', label: 'All', count: 18 },
  { value: 'buy', label: 'Buy', count: 9 },
  { value: 'rent', label: 'Rent', count: 4 },
];

describe('SegmentedControl', () => {
  it('marks the selected button as pressed and reports clicks', () => {
    const onChange = vi.fn();
    render(<SegmentedControl label="Mode" options={modes} value="all" onChange={onChange} />);
    expect(screen.getByRole('group', { name: 'Mode' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /All/ })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: /Buy/ })).toHaveAttribute('aria-pressed', 'false');
    fireEvent.click(screen.getByRole('button', { name: /Rent/ }));
    expect(onChange).toHaveBeenCalledWith('rent');
  });

  it('renders links with the current one marked when options have an href', () => {
    const linked = modes.map((mode) => ({ ...mode, href: `/properties?mode=${mode.value}` }));
    renderWithIntl(<SegmentedControl label="Mode" options={linked} value="buy" />);
    const current = screen.getByRole('link', { name: /Buy/ });
    expect(current).toHaveAttribute('aria-current', 'page');
    expect(current).toHaveAttribute('href', '/en/properties?mode=buy');
    expect(screen.getByRole('link', { name: /Rent/ })).not.toHaveAttribute('aria-current');
  });

  it('shows counts', () => {
    render(<SegmentedControl label="Mode" options={modes} value="all" />);
    expect(screen.getByRole('button', { name: 'Buy 9' })).toBeInTheDocument();
  });
});
