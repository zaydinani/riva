import { screen } from '@testing-library/react';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { SkipLink } from './SkipLink';

describe('SkipLink', () => {
  it('jumps to the main content', () => {
    renderWithIntl(<SkipLink />);
    expect(screen.getByRole('link', { name: 'Skip to content' })).toHaveAttribute('href', '#main');
  });

  it('is translated', () => {
    renderWithIntl(<SkipLink targetId="content" />, { locale: 'fr' });
    expect(screen.getByRole('link', { name: 'Aller au contenu' })).toHaveAttribute(
      'href',
      '#content',
    );
  });
});
