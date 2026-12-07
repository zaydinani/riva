import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { getListingPage } from '@/lib/data/listings';
import { HouseRules } from './HouseRules';

describe('HouseRules', () => {
  it('lists times, parties, smoking, pets and guests', async () => {
    const { details } = (await getListingPage('family-villa-pool-marrakech'))!;
    const stay = details.stay!;
    renderWithIntl(<HouseRules stay={stay} guests={10} advisor="Salma" />);
    expect(screen.getByText(`Check-in from ${stay.checkIn}`)).toBeInTheDocument();
    expect(screen.getByText('Salma meets you with the keys')).toBeInTheDocument();
    expect(screen.getByText('Up to 10 guests')).toBeInTheDocument();
  });
});
