import { screen } from '@testing-library/react';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { StatusTag, type ListingStatus } from './StatusTag';

describe('StatusTag', () => {
  it.each<[ListingStatus, string, string]>([
    ['available', 'Available', 'accent'],
    ['under-offer', 'Under offer', 'offer'],
    ['sold', 'Sold', 'closed'],
    ['rented', 'Rented', 'closed'],
    ['booked', 'Booked', 'closed'],
  ])('%s reads "%s"', (status, label, tone) => {
    renderWithIntl(<StatusTag status={status} />);
    expect(screen.getByText(label)).toHaveAttribute('data-tone', tone);
  });

  it('is translated', () => {
    renderWithIntl(<StatusTag status="under-offer" />, { locale: 'fr' });
    expect(screen.getByText('Sous offre')).toBeInTheDocument();
  });
});
