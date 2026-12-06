import { fireEvent, screen } from '@testing-library/react';
import { vi } from 'vitest';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { FilterChip, RemovableChip } from './FilterChip';

describe('FilterChip', () => {
  it('toggles with aria-pressed', () => {
    const onClick = vi.fn();
    renderWithIntl(
      <FilterChip selected={false} onClick={onClick}>
        Villa
      </FilterChip>,
    );
    const chip = screen.getByRole('button', { name: 'Villa' });
    expect(chip).toHaveAttribute('aria-pressed', 'false');
    fireEvent.click(chip);
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('can be a link to a filtered page', () => {
    renderWithIntl(
      <FilterChip selected href="/properties?city=tangier">
        Tangier
      </FilterChip>,
    );
    expect(screen.getByRole('link', { name: 'Tangier' })).toHaveAttribute('aria-current', 'true');
  });
});

describe('RemovableChip', () => {
  it('says what it removes', () => {
    const onRemove = vi.fn();
    renderWithIntl(<RemovableChip label="Villa" onRemove={onRemove} />);
    fireEvent.click(screen.getByRole('button', { name: 'Remove filter: Villa' }));
    expect(onRemove).toHaveBeenCalledOnce();
  });
});
