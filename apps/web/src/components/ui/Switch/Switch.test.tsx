import { fireEvent, render, screen } from '@testing-library/react';
import { vi } from 'vitest';
import { Switch } from './Switch';

describe('Switch', () => {
  it('keeps its own state when uncontrolled', () => {
    render(<Switch label="Hide homes under offer" />);
    const control = screen.getByRole('switch', { name: 'Hide homes under offer' });
    expect(control).toHaveAttribute('aria-checked', 'false');
    fireEvent.click(control);
    expect(control).toHaveAttribute('aria-checked', 'true');
  });

  it('follows the checked prop when controlled', () => {
    const onCheckedChange = vi.fn();
    render(<Switch label="Furnished" checked={false} onCheckedChange={onCheckedChange} />);
    const control = screen.getByRole('switch', { name: 'Furnished' });
    fireEvent.click(control);
    expect(onCheckedChange).toHaveBeenCalledWith(true);
    expect(control).toHaveAttribute('aria-checked', 'false');
  });

  it('sends a value in forms only when on', () => {
    const { container } = render(<Switch label="Pool" name="pool" defaultChecked />);
    expect(container.querySelector('input[name="pool"]')).toHaveValue('on');
  });
});
