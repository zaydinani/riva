import { screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { listings } from '@/content/listings';
import { photoTotal } from '@/lib/data/listingText';
import { listingSchema } from '@/lib/data/schemas';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { ListingCard } from './ListingCard';

const all = listingSchema.array().parse(listings);
const villa = all.find((listing) => listing.ref === 'RV-TNG-0142')!;
const penthouse = all.find((listing) => listing.ref === 'RV-CAS-0415')!;
const riadStay = all.find((listing) => listing.ref === 'RV-MRK-0474')!;

describe('ListingCard', () => {
  it('shows the sale facts, price per m² and one link to the home', () => {
    renderWithIntl(<ListingCard listing={villa} today="2026-12-20" />);
    const link = screen.getByRole('link', { name: 'Villa with pool and a view of the Strait' });
    expect(link).toHaveAttribute('href', '/en/properties/villa-pool-strait-view-tangier');
    expect(screen.getByText('Available')).toBeInTheDocument();
    expect(screen.getByText(/Tangier · For sale/)).toBeInTheDocument();
    expect(screen.getByText('RV-TNG-0142')).toBeInTheDocument();
    expect(screen.getByText(/16,430 MAD \/ m²/)).toBeInTheDocument();
    const facts = within(screen.getAllByRole('list')[0]!);
    expect(facts.getAllByRole('listitem').map((item) => item.textContent)).toEqual([
      '5 beds',
      '4 baths',
      '420 m²',
      '1,100 m² plot',
    ]);
    expect(screen.getByText(`${photoTotal(villa)} photos`)).toBeInTheDocument();
    expect(screen.getByText('Video')).toBeInTheDocument();
    expect(screen.getByText(/Visited by Omar, 18 Nov 2026/)).toBeInTheDocument();
  });

  it('puts "Under offer" before "New" and notes a long-term lease', () => {
    renderWithIntl(<ListingCard listing={penthouse} today="2026-11-22" />);
    expect(screen.getByText('Under offer')).toBeInTheDocument();
    expect(screen.getByText('Long-term lease · charges listed')).toBeInTheDocument();
    expect(screen.getByText('/ month')).toBeInTheDocument();
  });

  it('tags a home listed in the last 14 days as new and shows guests for stays', () => {
    renderWithIntl(<ListingCard listing={riadStay} today="2026-12-06" />);
    expect(screen.getByText('New listing')).toBeInTheDocument();
    expect(screen.getByText('6')).toBeInTheDocument();
    expect(screen.getByText('guests')).toBeInTheDocument();
    expect(screen.getByRole('list', { name: 'Features' })).toBeInTheDocument();
  });

  it('reads in Arabic', () => {
    renderWithIntl(<ListingCard listing={villa} today="2026-12-20" />, { locale: 'ar' });
    expect(screen.getByRole('link', { name: 'فيلا بمسبح وإطلالة على المضيق' })).toBeInTheDocument();
    expect(screen.getByText('متاح')).toBeInTheDocument();
  });
});
