import { act, fireEvent, render } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ListingFilterForm } from './ListingFilterForm';

const replace = vi.fn();
vi.mock('@/i18n/navigation', () => ({ useRouter: () => ({ replace }) }));

describe('ListingFilterForm', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    replace.mockClear();
  });
  afterEach(() => vi.useRealTimers());

  function setup() {
    return render(
      <>
        <ListingFilterForm id="filters" action="/en/properties" />
        <input type="radio" name="mode" value="rent" form="filters" aria-label="Rent" />
        <input
          type="checkbox"
          name="features"
          value="pool"
          form="filters"
          aria-label="Pool"
          defaultChecked
        />
        <input
          type="checkbox"
          name="features"
          value="garden"
          form="filters"
          aria-label="Garden"
          defaultChecked
        />
        <input type="text" name="minPrice" form="filters" aria-label="Min" defaultValue="500000" />
        <input type="text" name="other" aria-label="Other" />
      </>,
    );
  }

  it('is a plain GET form for visitors without JavaScript', () => {
    const { container } = setup();
    const form = container.querySelector('form');
    expect(form).toHaveAttribute('method', 'get');
    expect(form).toHaveAttribute('action', '/en/properties');
  });

  it('turns a change into a clean URL, clearing prices when the offer changes', () => {
    const { getByLabelText } = setup();
    const rent = getByLabelText('Rent') as HTMLInputElement;
    rent.checked = true;
    fireEvent.change(rent);
    act(() => vi.advanceTimersByTime(300));
    expect(replace).toHaveBeenCalledWith('/properties?mode=rent&features=pool,garden', {
      scroll: false,
    });
    expect(getByLabelText('Min')).toHaveValue('');
  });

  it('ignores fields of other forms', () => {
    const { getByLabelText } = setup();
    fireEvent.change(getByLabelText('Other'));
    act(() => vi.advanceTimersByTime(300));
    expect(replace).not.toHaveBeenCalled();
  });
});
