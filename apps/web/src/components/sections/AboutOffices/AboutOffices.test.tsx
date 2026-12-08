import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { AboutOffices } from './AboutOffices';

describe('AboutOffices', () => {
  it('shows the three offices and leads to Contact', () => {
    renderWithIntl(<AboutOffices />);
    expect(
      screen.getAllByRole('heading', { level: 3 }).map((heading) => heading.textContent),
    ).toEqual(['Tangier', 'Marrakech', 'Casablanca']);
    expect(screen.getByRole('link', { name: 'All contact details' })).toHaveAttribute(
      'href',
      '/en/contact',
    );
  });
});
