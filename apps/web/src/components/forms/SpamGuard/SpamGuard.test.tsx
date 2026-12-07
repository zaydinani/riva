import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { SpamGuard } from './SpamGuard';

describe('SpamGuard', () => {
  it('adds a hidden honeypot and the time the form was shown', () => {
    const { container } = render(
      <form>
        <SpamGuard label="Leave this field empty" />
      </form>,
    );
    const trap = container.querySelector<HTMLInputElement>('input[name="website"]')!;
    expect(trap).toHaveAttribute('tabindex', '-1');
    expect(trap.value).toBe('');
    const startedAt = container.querySelector<HTMLInputElement>('input[name="startedAt"]')!;
    expect(Number(startedAt.value)).toBeGreaterThan(0);
  });
});
