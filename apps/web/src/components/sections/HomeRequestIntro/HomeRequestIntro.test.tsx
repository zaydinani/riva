import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { HomeRequestIntro } from './HomeRequestIntro';

describe('HomeRequestIntro', () => {
  it('holds the page title, four steps and the founder’s words', () => {
    renderWithIntl(<HomeRequestIntro />, { locale: 'fr' });
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Dites-nous ce qu’il vous faut',
    );
    expect(screen.getAllByRole('listitem')).toHaveLength(4);
    expect(screen.getByText('Yasmine El Amrani')).toBeInTheDocument();
  });
});
