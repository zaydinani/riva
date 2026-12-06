import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { FloorPlan } from './FloorPlan';

describe('FloorPlan', () => {
  it('is an image named by its label', () => {
    render(<FloorPlan label="Floor plan: Ground floor" />);
    expect(screen.getByRole('img', { name: 'Floor plan: Ground floor' })).toBeInTheDocument();
  });
});
