import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { CityGoodFor } from './CityGoodFor';

describe('CityGoodFor', () => {
  it('shows the three reasons in order and the honest note', () => {
    renderWithIntl(<CityGoodFor city="casablanca" reasons={['work', 'schools', 'sea']} />);
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent(
      'What Casablanca is good for',
    );
    expect(
      screen.getAllByRole('heading', { level: 3 }).map((heading) => heading.textContent),
    ).toEqual(['Close to work', 'Schools in every language', 'The corniche']);
    expect(screen.getByText('Worth knowing')).toBeInTheDocument();
    expect(screen.getByText(/Traffic is heavy at rush hour/)).toBeInTheDocument();
  });
});
