import { screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { AboutRules } from './AboutRules';

describe('AboutRules', () => {
  it('lists four things we always do and four we never do', () => {
    renderWithIntl(<AboutRules />);
    const always = screen.getByRole('list', { name: 'We always' });
    const never = screen.getByRole('list', { name: 'We never' });
    expect(within(always).getAllByRole('listitem')).toHaveLength(4);
    expect(within(never).getAllByRole('listitem')).toHaveLength(4);
    expect(within(never).getByText('Add a fee that was not in writing.')).toBeInTheDocument();
  });
});
