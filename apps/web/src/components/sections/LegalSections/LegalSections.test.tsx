import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { findLegalDoc } from '@/config/legal';
import en from '@/messages/en.json';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { LegalSections } from './LegalSections';

describe('LegalSections', () => {
  it('numbers the sections and gives each an anchor', () => {
    const doc = findLegalDoc('cookies')!;
    const { container } = renderWithIntl(<LegalSections doc={doc} />);
    const titles = screen.getAllByRole('heading', { level: 2 });
    expect(titles).toHaveLength(doc.sections.length);
    expect(titles[0]).toHaveTextContent(`1. ${en.legalPage.docs.cookies.sections.what.title}`);
    expect(container.querySelector('#cookies-choice')).not.toBeNull();
    expect(screen.getByText('Last updated: 1 December 2026')).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Make a data request' })).not.toBeInTheDocument();
  });

  it('ends the privacy policy with the data request link', () => {
    renderWithIntl(<LegalSections doc={findLegalDoc('privacy')!} />);
    expect(screen.getByRole('link', { name: 'Make a data request' })).toHaveAttribute(
      'href',
      '/en/legal/data-request',
    );
  });
});
