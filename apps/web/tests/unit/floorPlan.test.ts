import { describe, expect, it } from 'vitest';
import { listings } from '@/content/listings';
import { floorPlanFor, layoutFloorPlan, planRooms } from '@/lib/floorPlan/layout';

const homes = listings.map((listing) => ({ ...listing, floorPlans: [...listing.floorPlans] }));
const villa = homes.find((home) => home.slug === 'villa-pool-strait-view-tangier')!;
const riad = homes.find((home) => home.slug === 'riad-courtyard-medina-marrakech')!;

describe('floor plans', () => {
  it('every home has at least one plan', () => {
    for (const home of homes) expect(home.floorPlans.length, home.slug).toBeGreaterThan(0);
  });

  it('draws a different plan for every home and every level', () => {
    const drawings = homes.flatMap((home) =>
      home.floorPlans.map((_, index) => floorPlanFor(home, index).walls),
    );
    expect(new Set(drawings).size).toBe(drawings.length);
  });

  it('draws the same home the same way every time', () => {
    expect(floorPlanFor(villa, 0)).toEqual(floorPlanFor(villa, 0));
  });

  it('puts every bedroom and bathroom of a home on its levels', () => {
    for (const home of homes) {
      const rooms = home.floorPlans.flatMap((_, index) => planRooms(home, index));
      expect(
        rooms.filter((room) => room === 'bedroom'),
        home.slug,
      ).toHaveLength(home.bedrooms);
      expect(rooms.filter((room) => room === 'bath').length, home.slug).toBeGreaterThanOrEqual(
        Math.min(home.bathrooms, home.floorPlans.filter((plan) => plan.level !== 'roof').length),
      );
    }
  });

  it('links levels with stairs and opens a riad onto its patio', () => {
    expect(planRooms(villa, 0)).toContain('stairs');
    expect(planRooms(villa, 1)).toContain('stairs');
    expect(planRooms(riad, 0)).toContain('patio');
  });

  it('fills the outline exactly, without overlaps', () => {
    const plan = layoutFloorPlan('test', 150, ['living', 'kitchen', 'bedroom', 'bedroom', 'bath']);
    const outline = (plan.width - 16) * (plan.height - 16);
    const rooms = plan.rooms.reduce((sum, room) => sum + room.w * room.h, 0);
    expect(rooms).toBeCloseTo(outline, 0);
    for (const room of plan.rooms) {
      expect(room.x).toBeGreaterThanOrEqual(8);
      expect(room.y).toBeGreaterThanOrEqual(8);
      expect(room.x + room.w).toBeLessThanOrEqual(plan.width - 8 + 0.01);
      expect(room.y + room.h).toBeLessThanOrEqual(plan.height - 8 + 0.01);
    }
    expect(plan.fixtures).not.toContain('NaN');
  });
});
