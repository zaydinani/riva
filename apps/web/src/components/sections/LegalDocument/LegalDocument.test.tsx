import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { legalDocs } from '@/config/legal';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { LegalDocument } from './LegalDocument';

const sections = [
  { id: 'terms-site', title: 'This site' },
  { id: 'terms-law', title: 'Law' },
];

describe('LegalDocument', () => {
  it('frames the document with its title, notice and contents', () => {
    renderWithIntl(
      <LegalDocument
        current="terms"
        title="Terms of use"
        intro="How the site works."
        sections={sections}
      >
        <p>Body</p>
      </LegalDocument>,
    );
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Terms of use');
    // Ready for clients: no template notice above the text.
    expect(screen.queryByRole('alert')).toBeNull();
    expect(screen.queryByText(/template/i)).toBeNull();
    const contents = screen.getByRole('navigation', { name: 'On this page' });
    expect(contents.querySelectorAll('a')[1]).toHaveAttribute('href', '#terms-law');
    expect(screen.getByText('Body')).toBeInTheDocument();
  });

  it('switches between every document and marks the current one', () => {
    renderWithIntl(
      <LegalDocument current="data-request" title="Data request" intro="Your rights.">
        <p>Form</p>
      </LegalDocument>,
    );
    const links = screen.getByRole('navigation', { name: 'Legal documents' }).querySelectorAll('a');
    expect(links).toHaveLength(legalDocs.length + 1);
    expect(links[0]).toHaveAttribute('href', '/en/legal/privacy');
    const current = [...links].filter((link) => link.getAttribute('aria-current') === 'page');
    expect(current).toHaveLength(1);
    expect(current[0]).toHaveAttribute('href', '/en/legal/data-request');
    expect(screen.queryByRole('navigation', { name: 'On this page' })).not.toBeInTheDocument();
  });
});
