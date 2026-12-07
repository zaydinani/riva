import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { OwnerIntentProvider, useOwnerIntent } from './OwnerIntent';

function Picker({ label }: { label: string }) {
  const { intent, setIntent } = useOwnerIntent();
  return (
    <button type="button" onClick={() => setIntent('stay')}>
      {label}: {intent}
    </button>
  );
}

describe('OwnerIntent', () => {
  it('shares one choice between every reader in the provider', () => {
    render(
      <OwnerIntentProvider>
        <Picker label="switch" />
        <Picker label="form" />
      </OwnerIntentProvider>,
    );
    expect(screen.getByText('form: sell')).toBeInTheDocument();
    fireEvent.click(screen.getByText('switch: sell'));
    expect(screen.getByText('form: stay')).toBeInTheDocument();
  });

  it('keeps its own choice outside a provider', () => {
    render(<Picker label="alone" />);
    fireEvent.click(screen.getByText('alone: sell'));
    expect(screen.getByText('alone: stay')).toBeInTheDocument();
  });
});
