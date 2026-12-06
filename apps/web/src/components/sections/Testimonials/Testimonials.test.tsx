import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { Testimonials } from './Testimonials';

describe('Testimonials', () => {
  it('shows six reviews, each with a readable rating and a portrait', () => {
    renderWithIntl(<Testimonials />);
    expect(screen.getAllByRole('figure')).toHaveLength(6);
    expect(screen.getAllByRole('img', { name: 'Rated 5 out of 5' })).toHaveLength(6);
    expect(screen.getByRole('img', { name: 'Portrait of Nadia Bennani' })).toBeInTheDocument();
  });
});
