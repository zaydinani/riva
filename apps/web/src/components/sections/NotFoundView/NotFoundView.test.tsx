import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { NotFoundView } from './NotFoundView';

describe('NotFoundView', () => {
  it('explains the move and searches the listings without JavaScript', () => {
    renderWithIntl(<NotFoundView />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('This page has moved');
    const search = screen.getByRole('search', { name: 'Search homes' });
    expect(search).toHaveAttribute('action', '/en/properties');
    expect(search).toHaveAttribute('method', 'get');
    expect(screen.getByRole('combobox', { name: 'I want to' })).toHaveValue('');
    expect(screen.getByRole('option', { name: 'Marrakech' })).toHaveValue('marrakech');
  });

  it('offers the way home, an advisor and four popular pages', () => {
    renderWithIntl(<NotFoundView />);
    expect(screen.getByRole('link', { name: 'Back to the home page' })).toHaveAttribute(
      'href',
      '/en',
    );
    expect(screen.getByRole('link', { name: 'Ask an advisor' }).getAttribute('href')).toMatch(
      /^https:\/\/wa\.me\/.+text=/,
    );
    const popular = screen.getByRole('navigation', { name: 'Popular pages' }).querySelectorAll('a');
    expect([...popular].map((link) => link.getAttribute('href'))).toEqual([
      '/en/properties?mode=buy',
      '/en/properties?mode=rent',
      '/en/properties?mode=stay',
      '/en/find-a-home',
    ]);
  });

  it('sends the French search to the French listings', () => {
    renderWithIntl(<NotFoundView />, { locale: 'fr' });
    expect(screen.getByRole('search')).toHaveAttribute('action', '/fr/properties');
  });
});
