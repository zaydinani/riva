import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { OwnerValuation } from './OwnerValuation';

describe('OwnerValuation', () => {
  it('is the anchor of the valuation, with the call-back time and the form', () => {
    renderWithIntl(
      <OwnerValuation id="valuation" callbackHours={48}>
        <form aria-label="Free valuation" />
      </OwnerValuation>,
    );
    const section = screen.getByRole('region', { name: 'What is your home worth?' });
    expect(section).toHaveAttribute('id', 'valuation');
    expect(section).toHaveTextContent('within 48 hours');
    expect(screen.getByRole('form', { name: 'Free valuation' })).toBeInTheDocument();
  });
});
