import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { PropertyBlock } from './PropertyBlock';

describe('PropertyBlock', () => {
  it('is a section named by its H2, with an anchor', () => {
    renderWithIntl(
      <PropertyBlock id="plans" titleId="plans-title" title="Floor plans">
        <p>Drawings</p>
      </PropertyBlock>,
    );
    const section = screen.getByRole('region', { name: 'Floor plans' });
    expect(section).toHaveAttribute('id', 'plans');
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Floor plans');
  });
});
