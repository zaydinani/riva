import { screen } from '@testing-library/react';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { Breadcrumbs } from './Breadcrumbs';

const items = [
  { label: 'Home', href: '/' },
  { label: 'Properties', href: '/properties' },
  { label: 'Sea-view apartment' },
];

describe('Breadcrumbs', () => {
  it('is a labelled navigation with an ordered list', () => {
    renderWithIntl(<Breadcrumbs label="Breadcrumb" items={items} />);
    const nav = screen.getByRole('navigation', { name: 'Breadcrumb' });
    expect(nav.querySelector('ol')).not.toBeNull();
    expect(screen.getByRole('link', { name: 'Properties' })).toHaveAttribute(
      'href',
      '/en/properties',
    );
  });

  it('marks the current page without a link', () => {
    renderWithIntl(<Breadcrumbs label="Breadcrumb" items={items} />);
    expect(screen.getByText('Sea-view apartment')).toHaveAttribute('aria-current', 'page');
    expect(screen.queryByRole('link', { name: 'Sea-view apartment' })).toBeNull();
  });
});
