import { fireEvent, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithIntl } from '../../../../tests/utils/renderWithIntl';
import { ListingGallery } from './ListingGallery';

const photos = Array.from({ length: 7 }, (_, index) => ({
  label: `Room ${index + 1}`,
  caption: `Photo · Room ${index + 1}`,
}));

describe('ListingGallery', () => {
  it('shows five photos, the plans link and opens every photo in a dialog', () => {
    renderWithIntl(<ListingGallery photos={photos} title="Villa" hasPlans />);
    expect(screen.getAllByRole('listitem')).toHaveLength(5);
    expect(screen.getByRole('link', { name: 'Floor plans' })).toHaveAttribute('href', '#plans');

    fireEvent.click(screen.getByRole('button', { name: 'All 7 photos' }));
    const dialog = screen.getByRole('dialog');
    expect(within(dialog).getByText('1 of 7')).toBeInTheDocument();
    fireEvent.click(within(dialog).getByRole('button', { name: 'Previous photo' }));
    expect(within(dialog).getByText('7 of 7')).toBeInTheDocument();
    fireEvent.keyDown(dialog, { key: 'ArrowRight' });
    expect(within(dialog).getByText('1 of 7')).toBeInTheDocument();
    fireEvent.click(within(dialog).getByRole('button', { name: 'Close the photos' }));
    expect(screen.queryByText('1 of 7')).not.toBeInTheDocument();
  });

  it('opens on the photo that was clicked', () => {
    renderWithIntl(<ListingGallery photos={photos} title="Villa" />);
    fireEvent.click(screen.getAllByRole('button')[2]!);
    expect(screen.getByText('3 of 7')).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Floor plans' })).not.toBeInTheDocument();
  });
});
