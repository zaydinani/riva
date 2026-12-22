import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { faqGroups } from '@/config/faq';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { FaqHero } from './FaqHero';

describe('FaqHero', () => {
  it('is the page title with an anchor and a count for each group', () => {
    renderWithIntl(<FaqHero />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Questions, answered');
    const links = screen.getAllByRole('link');
    expect(links.map((link) => link.getAttribute('href'))).toEqual([
      '#buying',
      '#renting',
      '#stays',
      '#owners',
    ]);
    expect(links[0]).toHaveTextContent(`${faqGroups.buying.length} questions`);
  });

  it('counts the questions in French', () => {
    renderWithIntl(<FaqHero />, { locale: 'fr' });
    expect(screen.getAllByRole('link')[1]).toHaveTextContent(
      `${faqGroups.renting.length} questions`,
    );
  });
});
