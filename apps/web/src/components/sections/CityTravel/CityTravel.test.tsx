import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { CityTravel } from './CityTravel';

describe('CityTravel', () => {
  it('gives each way out of the city with its time', () => {
    renderWithIntl(<CityTravel city="tangier" travel={{ train: 130, airport: 20, coast: 5 }} />);
    expect(screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual([
      'Train',
      'Airport',
      'The sea',
    ]);
    expect(screen.getByText('Al Boraq to Casablanca').nextSibling).toHaveTextContent(
      '2 hrs 10 mins',
    );
    expect(screen.getByText('Ibn Battouta airport').nextSibling).toHaveTextContent('20 mins');
  });
});
