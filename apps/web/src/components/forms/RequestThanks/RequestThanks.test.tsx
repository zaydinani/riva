import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { RequestThanks } from './RequestThanks';

describe('RequestThanks', () => {
  it('announces the thank-you, takes the focus and lists what happens next', () => {
    render(
      <RequestThanks
        title="Thank you, Amina."
        text="An advisor calls you today."
        nextTitle="What happens next"
        steps={['We call you.', 'We visit.']}
        actions={<button type="button">Browse homes</button>}
      />,
    );
    expect(screen.getByRole('status')).toHaveTextContent('An advisor calls you today.');
    expect(screen.getByRole('heading', { level: 2, name: 'Thank you, Amina.' })).toHaveFocus();
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
    expect(screen.getByRole('button', { name: 'Browse homes' })).toBeInTheDocument();
  });
});
