import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { FilterPanel } from './FilterPanel';

// jsdom has no matchMedia; the panel only asks whether the screen is desktop-wide.
beforeEach(() => {
  vi.stubGlobal(
    'matchMedia',
    vi.fn(() => ({ matches: false, addEventListener: vi.fn(), removeEventListener: vi.fn() })),
  );
});

function setup() {
  return render(
    <FilterPanel title="Filters" openLabel="Filters" closeLabel="Close filters" count={2}>
      <label>
        Pool <input type="checkbox" />
      </label>
      <button type="button" data-close-panel>
        Show 3 homes
      </button>
    </FilterPanel>,
  );
}

describe('FilterPanel', () => {
  it('opens as a modal dialog from its button and closes with Escape', () => {
    setup();
    const opener = screen.getByRole('button', { name: /Filters/ });
    expect(opener).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    fireEvent.click(opener);
    const dialog = screen.getByRole('dialog', { name: /Filters/ });
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(screen.getByRole('button', { name: 'Close filters' })).toHaveFocus();

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(opener).toHaveFocus();
  });

  it('closes when a [data-close-panel] element is used', () => {
    setup();
    fireEvent.click(screen.getByRole('button', { name: /Filters/ }));
    fireEvent.click(screen.getByRole('button', { name: 'Show 3 homes' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('shows the number of active filters', () => {
    setup();
    expect(screen.getAllByText('2')).toHaveLength(2);
  });
});
