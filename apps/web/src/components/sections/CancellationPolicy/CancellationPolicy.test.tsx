import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { CancellationPolicy } from './CancellationPolicy';

describe('CancellationPolicy', () => {
  it('states the terms and the deposit', () => {
    renderWithIntl(<CancellationPolicy deposit={3000} />);
    expect(screen.getAllByRole('listitem')).toHaveLength(4);
    expect(screen.getByText(/A deposit of .*3,000.* is held/)).toBeInTheDocument();
  });

  it('leaves the deposit out when there is none', () => {
    renderWithIntl(<CancellationPolicy deposit={0} />);
    expect(screen.getAllByRole('listitem')).toHaveLength(3);
  });
});
