import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { ListingAbout } from './ListingAbout';

const description = [
  { en: 'First.', fr: 'Premier.', ar: 'الأول.' },
  { en: 'Second.', fr: 'Deuxième.', ar: 'الثاني.' },
];

describe('ListingAbout', () => {
  it('prints each paragraph in the page language', () => {
    renderWithIntl(<ListingAbout mode="buy" description={description} />, { locale: 'fr' });
    expect(screen.getByRole('heading', { level: 2 })).toBeInTheDocument();
    expect(screen.getByText('Premier.')).toBeInTheDocument();
    expect(screen.getByText('Deuxième.')).toBeInTheDocument();
  });

  it('names a stay differently', () => {
    renderWithIntl(<ListingAbout mode="stay" description={description} />);
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('About this stay');
  });
});
