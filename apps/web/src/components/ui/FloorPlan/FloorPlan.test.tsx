import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { layoutFloorPlan } from '@/lib/floorPlan/layout';
import { FloorPlan } from './FloorPlan';

describe('FloorPlan', () => {
  it('is an image named by its label, sized to its plan', () => {
    const plan = layoutFloorPlan('home:ground', 120, ['living', 'kitchen', 'bedroom', 'bath']);
    render(<FloorPlan label="Floor plan: Ground floor" plan={plan} />);
    const image = screen.getByRole('img', { name: 'Floor plan: Ground floor' });
    expect(image).toHaveAttribute('viewBox', `0 0 ${plan.width} ${plan.height}`);
    expect(image.querySelectorAll('path')).toHaveLength(2);
  });

  it('dashes the open-air parts', () => {
    const plan = layoutFloorPlan('home:roof', 30, ['terrace', 'stairs']);
    const { container } = render(<FloorPlan label="Roof" plan={plan} />);
    expect(container.querySelectorAll('path')).toHaveLength(3);
  });
});
