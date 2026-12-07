import { fireEvent, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { OwnerFaq } from './OwnerFaq';

describe('OwnerFaq', () => {
  it('lists the owner questions, the first one open, and links to the FAQ', () => {
    const { container } = renderWithIntl(<OwnerFaq />);
    expect(container.querySelectorAll('details')).toHaveLength(6);
    expect(container.querySelector('details')).toHaveAttribute('open');
    fireEvent.click(screen.getByText('When do I pay your fee?'));
    expect(screen.getByRole('link', { name: 'All questions' })).toHaveAttribute('href', '/en/faq');
  });
});
