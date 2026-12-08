import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { getAboutContent } from '@/lib/data/about';
import { AboutTimeline } from './AboutTimeline';

describe('AboutTimeline', () => {
  it('lists the dates oldest first', async () => {
    const { timeline } = await getAboutContent();
    renderWithIntl(<AboutTimeline events={timeline} />);
    expect(screen.getByText('Since 2017')).toBeInTheDocument();
    const years = [...document.querySelectorAll('time')].map((time) => time.textContent);
    expect(years).toEqual(['2017', '2019', '2021', '2023', '2026']);
    expect(screen.getByRole('heading', { name: 'The first office' })).toBeInTheDocument();
  });
});
