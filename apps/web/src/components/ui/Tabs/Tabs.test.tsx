import { fireEvent, render, screen } from '@testing-library/react';
import { Tabs } from './Tabs';

const items = [
  { id: 'search', label: 'Search', content: 'We send homes we visited.' },
  { id: 'visit', label: 'Visit', content: 'Viewings with your advisor.' },
  { id: 'sign', label: 'Sign', content: 'We stay until the keys.' },
];

describe('Tabs', () => {
  it('shows the first panel and links tabs to panels', () => {
    render(<Tabs label="How it works" items={items} />);
    const tab = screen.getByRole('tab', { name: 'Search' });
    expect(tab).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tabpanel', { name: 'Search' })).toHaveTextContent(
      'We send homes we visited.',
    );
    expect(
      screen.getByText('Viewings with your advisor.').closest('[role="tabpanel"]'),
    ).toHaveAttribute('hidden');
  });

  it('moves with the arrow keys and wraps around', () => {
    render(<Tabs label="How it works" items={items} />);
    const first = screen.getByRole('tab', { name: 'Search' });
    fireEvent.keyDown(first, { key: 'ArrowRight' });
    expect(screen.getByRole('tab', { name: 'Visit' })).toHaveFocus();
    expect(screen.getByRole('tab', { name: 'Visit' })).toHaveAttribute('aria-selected', 'true');
    fireEvent.keyDown(screen.getByRole('tab', { name: 'Visit' }), { key: 'End' });
    expect(screen.getByRole('tab', { name: 'Sign' })).toHaveFocus();
    fireEvent.keyDown(screen.getByRole('tab', { name: 'Sign' }), { key: 'ArrowRight' });
    expect(screen.getByRole('tab', { name: 'Search' })).toHaveFocus();
  });

  it('keeps only the selected tab in the tab order', () => {
    render(<Tabs label="How it works" items={items} defaultTabId="visit" />);
    expect(screen.getByRole('tab', { name: 'Visit' })).toHaveAttribute('tabindex', '0');
    expect(screen.getByRole('tab', { name: 'Search' })).toHaveAttribute('tabindex', '-1');
  });
});
