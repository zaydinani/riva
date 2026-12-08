import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { AboutStory } from './AboutStory';

describe('AboutStory', () => {
  it('tells the story and signs it', () => {
    renderWithIntl(<AboutStory />);
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Started on one street');
    expect(screen.getByText(/In 2017 Yasmine El Amrani opened/)).toBeInTheDocument();
    expect(screen.getByText('Yasmine El Amrani, founder')).toBeInTheDocument();
  });
});
