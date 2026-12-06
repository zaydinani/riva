import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ChoiceTile } from './ChoiceTile';

describe('ChoiceTile', () => {
  it('is a real radio button with its label and count', () => {
    render(
      <ChoiceTile type="radio" name="mode" value="buy" checked variant="tab" count={4}>
        Buy
      </ChoiceTile>,
    );
    const radio = screen.getByRole('radio', { name: /Buy/ });
    expect(radio).toBeChecked();
    expect(radio).toHaveAttribute('name', 'mode');
    expect(screen.getByText('4')).toBeInTheDocument();
  });

  it('follows a new `checked` value after the first render', () => {
    const { rerender } = render(
      <ChoiceTile type="checkbox" name="features" value="pool" checked={false}>
        Pool
      </ChoiceTile>,
    );
    expect(screen.getByRole('checkbox', { name: 'Pool' })).not.toBeChecked();
    rerender(
      <ChoiceTile type="checkbox" name="features" value="pool" checked>
        Pool
      </ChoiceTile>,
    );
    expect(screen.getByRole('checkbox', { name: 'Pool' })).toBeChecked();
  });

  it('uses the full name when given and reads as a switch in the switch style', () => {
    render(
      <>
        <ChoiceTile
          type="radio"
          name="beds"
          value="5"
          checked={false}
          ariaLabel="At least 5 bedrooms"
        >
          5+
        </ChoiceTile>
        <ChoiceTile type="checkbox" name="hideOffer" value="1" checked={false} variant="switch">
          Hide homes under offer
        </ChoiceTile>
      </>,
    );
    expect(screen.getByRole('radio', { name: 'At least 5 bedrooms' })).toBeInTheDocument();
    expect(screen.getByRole('switch', { name: 'Hide homes under offer' })).toBeInTheDocument();
  });
});
