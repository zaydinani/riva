import { fireEvent, render, screen } from '@testing-library/react';
import { Checkbox } from './Checkbox';

describe('Checkbox', () => {
  it('toggles when its label is clicked', () => {
    render(<Checkbox label="I agree" name="consent" />);
    const checkbox = screen.getByRole('checkbox', { name: 'I agree' });
    expect(checkbox).not.toBeChecked();
    fireEvent.click(screen.getByText('I agree'));
    expect(checkbox).toBeChecked();
  });

  it('is described by its error', () => {
    render(<Checkbox label="I agree" error="Please agree to continue." />);
    const checkbox = screen.getByRole('checkbox', { name: 'I agree' });
    expect(checkbox).toHaveAttribute('aria-invalid', 'true');
    expect(checkbox).toHaveAccessibleDescription('Please agree to continue.');
  });
});
