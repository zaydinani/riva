import { screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { WhyRiva } from './WhyRiva';

describe('WhyRiva', () => {
  it('lists the four reasons in order with level-3 headings', () => {
    renderWithIntl(<WhyRiva />);
    const items = within(screen.getByRole('list')).getAllByRole('listitem');
    expect(items).toHaveLength(4);
    expect(screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual([
      'Every home visited',
      'Prices in writing',
      'One advisor, start to finish',
      'Four languages',
    ]);
    expect(screen.getAllByRole('img')).toHaveLength(3);
  });
});
