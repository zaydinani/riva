import { render, screen } from '@testing-library/react';
import { EmptyState } from './EmptyState';

describe('EmptyState', () => {
  it('shows the heading, text and action', () => {
    render(
      <EmptyState
        title="No homes match yet"
        text="Try fewer filters."
        action={<button type="button">Find me a home</button>}
      />,
    );
    expect(
      screen.getByRole('heading', { level: 2, name: 'No homes match yet' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Try fewer filters.')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Find me a home' })).toBeInTheDocument();
  });
});
