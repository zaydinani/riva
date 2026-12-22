import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { faqGroups } from '@/config/faq';
import en from '@/messages/en.json';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { FaqGroup } from './FaqGroup';

describe('FaqGroup', () => {
  it('is an anchored section with every question of its group', () => {
    const { container } = renderWithIntl(<FaqGroup group="stays" />);
    const section = container.querySelector('section');
    expect(section).toHaveAttribute('id', 'stays');
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent(en.faq.stays.title);
    expect(container.querySelectorAll('details')).toHaveLength(faqGroups.stays.length);
    expect(screen.getByText(en.faq.stays.items.cleaning.question)).toBeInTheDocument();
  });

  it('keeps the answers in the page for search engines', () => {
    renderWithIntl(<FaqGroup group="owners" />);
    expect(screen.getByText(en.faq.owners.items.photos.answer)).toBeInTheDocument();
  });
});
