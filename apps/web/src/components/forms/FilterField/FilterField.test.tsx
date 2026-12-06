import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { FilterField } from './FilterField';

describe('FilterField', () => {
  it('renders a labelled number field that follows a new value', () => {
    const { rerender } = render(
      <FilterField kind="number" name="minArea" label="Min" placeholder="Any" />,
    );
    const input = screen.getByRole('textbox', { name: 'Min' });
    expect(input).toHaveValue('');
    expect(input).toHaveAttribute('inputmode', 'numeric');
    rerender(
      <FilterField kind="number" name="minArea" label="Min" value={120} placeholder="Any" />,
    );
    expect(input).toHaveValue('120');
  });

  it('renders a select with its options', () => {
    render(
      <FilterField
        kind="select"
        name="sort"
        label="Sort by"
        value="largest"
        options={[
          { value: 'newest', label: 'Newest first' },
          { value: 'largest', label: 'Largest first' },
        ]}
      />,
    );
    expect(screen.getByRole('combobox', { name: 'Sort by' })).toHaveValue('largest');
  });
});
