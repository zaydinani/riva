import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { OwnerBenefits } from './OwnerBenefits';

describe('OwnerBenefits', () => {
  it('shows six benefits under one heading', () => {
    renderWithIntl(<OwnerBenefits />);
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Everything a buyer needs');
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(6);
    expect(screen.getByRole('heading', { name: 'One advisor' })).toBeInTheDocument();
  });
});
