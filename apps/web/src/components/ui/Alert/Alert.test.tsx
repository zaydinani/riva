import { render, screen } from '@testing-library/react';
import { Alert } from './Alert';

describe('Alert', () => {
  it('interrupts screen readers for errors', () => {
    render(<Alert tone="error">We could not send your request.</Alert>);
    expect(screen.getByRole('alert')).toHaveTextContent('We could not send your request.');
  });

  it('announces successes politely', () => {
    render(<Alert tone="success">Sent.</Alert>);
    expect(screen.getByRole('status')).toHaveTextContent('Sent.');
  });

  it('has no live role for information', () => {
    render(<Alert>Saturday viewings end at 14:00.</Alert>);
    expect(screen.queryByRole('alert')).toBeNull();
    expect(screen.queryByRole('status')).toBeNull();
  });
});
