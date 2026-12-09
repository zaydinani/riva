import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { getAgencyNumbers } from '@/lib/data/listings';
import { AboutHero } from './AboutHero';

describe('AboutHero', () => {
  it('holds the H1, the agency numbers and the photo', async () => {
    renderWithIntl(<AboutHero numbers={await getAgencyNumbers()} />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Homes in three cities, shown honestly',
    );
    expect(screen.getByText('Founded').nextSibling).toHaveTextContent('2017');
    expect(screen.getByText('Cities, one office in each').nextSibling).toHaveTextContent('3');
    expect(screen.getByRole('img', { name: /office in Tangier/ })).toBeInTheDocument();
  });
});
