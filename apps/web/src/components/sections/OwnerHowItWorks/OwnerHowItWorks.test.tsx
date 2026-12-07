import { fireEvent, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { OwnerIntentProvider, useOwnerIntent } from '../OwnerIntent';
import { OwnerHowItWorks } from './OwnerHowItWorks';

const fees = { sell: { percent: 2.5 }, rent: { months: 1 }, stay: { percent: 20 } };

function FormIntent() {
  return <p>form: {useOwnerIntent().intent}</p>;
}

describe('OwnerHowItWorks', () => {
  it('switches the five steps and the fee, and shares the choice', () => {
    renderWithIntl(
      <OwnerIntentProvider>
        <OwnerHowItWorks fees={fees} />
        <FormIntent />
      </OwnerIntentProvider>,
    );
    expect(screen.getByRole('button', { name: 'Sell' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getAllByRole('listitem')).toHaveLength(5);
    expect(screen.getByText('Notary and keys')).toBeInTheDocument();
    expect(screen.getByText('2.5%')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Rent out' }));
    expect(screen.getByText('Lease and inventory')).toBeInTheDocument();
    expect(screen.getByText('1 month of rent')).toBeInTheDocument();
    expect(screen.getByText('form: rent')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Short stays' }));
    expect(screen.getByText('20%')).toBeInTheDocument();
    expect(screen.getByText('Monthly statement')).toBeInTheDocument();
  });

  it('writes the fee in French', () => {
    renderWithIntl(<OwnerHowItWorks fees={fees} />, { locale: 'fr' });
    expect(screen.getByText(/^2,5\s%$/)).toBeInTheDocument();
  });
});
