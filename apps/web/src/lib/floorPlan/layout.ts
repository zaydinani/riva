import type { Listing } from '@/lib/data/schemas';

/*
 * Floor plan drawings, worked out from each home's own data: its type, the level, its area, its
 * bedrooms and bathrooms. The rooms are split out of the outline in proportion to their size, in
 * an order picked from the home's slug, so every home (and every level) gets its own plan and
 * the same home always gets the same one. Pure functions: the server draws them, no script.
 */

export type PlanRoom =
  'living' | 'kitchen' | 'bedroom' | 'bath' | 'stairs' | 'entry' | 'terrace' | 'patio';

export type PlanRect = { kind: PlanRoom; x: number; y: number; w: number; h: number };

export type FloorPlanLayout = {
  /** viewBox size, outline included. */
  width: number;
  height: number;
  rooms: PlanRect[];
  /** SVG path data: outer and inner walls. */
  walls: string;
  /** Doors, furniture and fittings (thinner line). */
  fixtures: string;
  /** Open-air parts (dashed line). */
  open: string;
};

type PlanHome = Pick<Listing, 'slug' | 'type' | 'bedrooms' | 'bathrooms' | 'floorPlans'>;

const margin = 8;
const planWidth = 184;

/** Relative size of each kind of room. */
const weights: Record<PlanRoom, number> = {
  living: 3.4,
  kitchen: 1.6,
  bedroom: 2.2,
  bath: 1,
  stairs: 0.9,
  entry: 0.8,
  terrace: 3,
  patio: 3.6,
};

/** Small, fast, seeded random numbers (mulberry32) from a text. */
export function seededRandom(text: string): () => number {
  let seed = 0;
  for (const char of text) seed = (Math.imul(seed ^ char.charCodeAt(0), 2654435761) + 1) | 0;
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let value = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    value = (value + Math.imul(value ^ (value >>> 7), 61 | value)) ^ value;
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

const repeat = <T>(item: T, count: number): T[] =>
  Array.from({ length: Math.max(0, count) }, () => item);

/** The rooms on one level of a home, from its type and how many levels it has. */
export function planRooms(home: PlanHome, levelIndex: number): PlanRoom[] {
  const levels = home.floorPlans;
  const level = levels[levelIndex]?.level;
  const stairs = levels.length > 1 ? ['stairs' as const] : [];
  if (level === 'roof') return ['terrace', 'terrace', 'stairs'];

  const living = levels.filter((plan) => plan.level !== 'roof');
  if (living.length <= 1) {
    return [
      'living',
      'kitchen',
      'entry',
      ...repeat<PlanRoom>('bedroom', home.bedrooms),
      ...repeat<PlanRoom>('bath', home.bathrooms),
      ...stairs,
    ];
  }

  // Several levels: day rooms below, most bedrooms above, a bathroom on each level.
  const isFirst = levelIndex === 0;
  const upper = living.length - 1;
  const bedroomsBelow = home.bedrooms > 3 ? 1 : 0;
  const bedroomsAbove = home.bedrooms - bedroomsBelow;
  const bathsAbove = Math.max(1, home.bathrooms - 1);
  if (isFirst) {
    return [
      home.type === 'riad' ? 'patio' : 'living',
      ...(home.type === 'riad' ? ['living' as const] : []),
      'kitchen',
      'entry',
      ...repeat<PlanRoom>('bedroom', bedroomsBelow),
      'bath',
      'stairs',
    ];
  }
  const share = (total: number) => {
    const index = levelIndex - 1;
    return Math.floor(total / upper) + (index < total % upper ? 1 : 0);
  };
  return [
    ...repeat<PlanRoom>('bedroom', Math.max(1, share(bedroomsAbove))),
    ...repeat<PlanRoom>('bath', Math.max(1, share(bathsAbove))),
    'stairs',
  ];
}

const round = (value: number) => Math.round(value * 10) / 10;

function shuffle<T>(items: T[], random: () => number): T[] {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index--) {
    const other = Math.floor(random() * (index + 1));
    [result[index], result[other]] = [result[other]!, result[index]!];
  }
  return result;
}

/** Splits a rectangle between rooms in proportion to their weights, longer side first. */
function split(
  rect: Omit<PlanRect, 'kind'>,
  rooms: PlanRoom[],
  random: () => number,
  out: PlanRect[],
) {
  if (rooms.length === 1) {
    out.push({ kind: rooms[0]!, ...rect });
    return;
  }
  const total = rooms.reduce((sum, room) => sum + weights[room], 0);
  // Cut where the two groups are closest to an even share, nudged a little by the seed.
  const target = total * (0.4 + random() * 0.2);
  let cut = 1;
  let running = weights[rooms[0]!];
  let best = Math.abs(running - target);
  for (let index = 1; index < rooms.length - 1; index++) {
    running += weights[rooms[index]!];
    const distance = Math.abs(running - target);
    if (distance < best) {
      best = distance;
      cut = index + 1;
    }
  }
  const first = rooms.slice(0, cut);
  const second = rooms.slice(cut);
  const share = first.reduce((sum, room) => sum + weights[room], 0) / total;
  if (rect.w >= rect.h) {
    const w = rect.w * share;
    split({ ...rect, w }, first, random, out);
    split({ ...rect, x: rect.x + w, w: rect.w - w }, second, random, out);
  } else {
    const h = rect.h * share;
    split({ ...rect, h }, first, random, out);
    split({ ...rect, y: rect.y + h, h: rect.h - h }, second, random, out);
  }
}

/** Lines that stay inside the room, `inset` from its walls. */
function fixturesFor(room: PlanRect, random: () => number): { lines: string[]; open: string[] } {
  const { x, y, w, h, kind } = room;
  const lines: string[] = [];
  const open: string[] = [];
  const short = Math.min(w, h);
  const box = (bx: number, by: number, bw: number, bh: number) =>
    `M${round(bx)} ${round(by)}h${round(bw)}v${round(bh)}h${round(-bw)}Z`;
  const circle = (cx: number, cy: number, r: number) =>
    `M${round(cx - r)} ${round(cy)}a${round(r)} ${round(r)} 0 1 0 ${round(2 * r)} 0a${round(r)} ${round(r)} 0 1 0 ${round(-2 * r)} 0`;
  const inset = 4;

  switch (kind) {
    case 'bedroom': {
      if (short < 24) break;
      const bw = Math.min(34, w * 0.55);
      const bh = Math.min(40, h * 0.6);
      const bx = x + (w - bw) / 2;
      const by = random() < 0.5 ? y + inset : y + h - inset - bh;
      const pillowY = by === y + inset ? by + 7 : by + bh - 7;
      lines.push(box(bx, by, bw, bh), `M${round(bx)} ${round(pillowY)}h${round(bw)}`);
      if (w - bw > 24) {
        const side = by === y + inset ? by : by + bh - 6;
        lines.push(box(bx - 8, side, 6, 6), box(bx + bw + 2, side, 6, 6));
      }
      break;
    }
    case 'bath': {
      if (short < 14) break;
      const along = w >= h;
      const tl = Math.min(32, (along ? w : h) - 2 * inset);
      const tt = Math.min(12, (along ? h : w) * 0.45);
      lines.push(
        along ? box(x + inset, y + inset, tl, tt) : box(x + inset, y + inset, tt, tl),
        circle(x + w - inset - 5, y + h - inset - 5, Math.min(4, short / 6)),
      );
      break;
    }
    case 'kitchen': {
      if (short < 18) break;
      const depth = Math.min(9, short * 0.3);
      lines.push(
        `M${round(x + inset)} ${round(y + h - inset)}V${round(y + inset)}H${round(x + w - inset)}`,
        `M${round(x + inset + depth)} ${round(y + h - inset)}V${round(y + inset + depth)}H${round(x + w - inset)}`,
        circle(x + inset + depth + 8, y + inset + depth / 2, Math.min(3, depth / 3)),
        circle(x + inset + depth + 16, y + inset + depth / 2, Math.min(3, depth / 3)),
      );
      break;
    }
    case 'living': {
      if (short < 30) break;
      const sw = Math.min(56, w * 0.6);
      const sx = x + (w - sw) / 2;
      const sy = y + h - inset - 12;
      lines.push(
        box(sx, sy, sw, 12),
        `M${round(sx + 3)} ${round(sy + 4)}h${round(sw - 6)}`,
        box(x + (w - sw * 0.45) / 2, sy - 22, sw * 0.45, 12),
      );
      if (h > 70) lines.push(box(x + (w - 30) / 2, y + inset + 4, 30, 4));
      break;
    }
    case 'stairs': {
      const across = w < h;
      const length = across ? h : w;
      const steps = Math.max(3, Math.floor((length - 2 * inset) / 6));
      for (let step = 0; step < steps; step++) {
        const at = inset + 3 + step * 6;
        if (at > length - inset) break;
        lines.push(
          across
            ? `M${round(x + inset)} ${round(y + at)}H${round(x + w - inset)}`
            : `M${round(x + at)} ${round(y + inset)}V${round(y + h - inset)}`,
        );
      }
      break;
    }
    case 'entry': {
      if (short < 14) break;
      lines.push(box(x + (w - 14) / 2, y + (h - 8) / 2, 14, 8));
      break;
    }
    case 'terrace': {
      open.push(box(x + inset, y + inset, w - 2 * inset, h - 2 * inset));
      if (short >= 30) {
        lines.push(circle(x + w / 2, y + h / 2, Math.min(10, short / 4)));
        lines.push(
          box(x + inset + 4, y + h - inset - 20, 8, 16),
          box(x + inset + 16, y + h - inset - 20, 8, 16),
        );
      }
      break;
    }
    case 'patio': {
      open.push(box(x + inset, y + inset, w - 2 * inset, h - 2 * inset));
      const r = Math.min(14, short / 5);
      lines.push(circle(x + w / 2, y + h / 2, r), circle(x + w / 2, y + h / 2, r * 0.45));
      for (const [px, py] of [
        [x + inset + 4, y + inset + 4],
        [x + w - inset - 12, y + inset + 4],
        [x + inset + 4, y + h - inset - 12],
        [x + w - inset - 12, y + h - inset - 12],
      ] as const) {
        lines.push(box(px, py, 8, 8));
      }
      break;
    }
  }
  return { lines, open };
}

/** A door: the leaf and its swing, on the room's wall shared with the rest of the home. */
function doorFor(room: PlanRect, outer: Omit<PlanRect, 'kind'>, random: () => number) {
  if (room.kind === 'terrace' || room.kind === 'patio') return '';
  const size = Math.min(12, Math.min(room.w, room.h) / 3);
  const edges = [
    { side: 'top', inside: room.y > outer.y + 0.5 },
    { side: 'bottom', inside: room.y + room.h < outer.y + outer.h - 0.5 },
    { side: 'left', inside: room.x > outer.x + 0.5 },
    { side: 'right', inside: room.x + room.w < outer.x + outer.w - 0.5 },
  ].filter((edge) => edge.inside || room.kind === 'entry');
  const edge = edges[Math.floor(random() * edges.length)];
  if (!edge) return '';
  const offset = 4;
  const { x, y, w, h } = room;
  switch (edge.side) {
    case 'top':
      return `M${round(x + offset)} ${round(y)}v${round(size)}a${round(size)} ${round(size)} 0 0 0 ${round(size)} ${round(-size)}`;
    case 'bottom':
      return `M${round(x + w - offset)} ${round(y + h)}v${round(-size)}a${round(size)} ${round(size)} 0 0 0 ${round(-size)} ${round(size)}`;
    case 'left':
      return `M${round(x)} ${round(y + h - offset)}h${round(size)}a${round(size)} ${round(size)} 0 0 0 ${round(-size)} ${round(-size)}`;
    default:
      return `M${round(x + w)} ${round(y + offset)}h${round(-size)}a${round(size)} ${round(size)} 0 0 0 ${round(size)} ${round(size)}`;
  }
}

/** Lays out one level: outline from the area, rooms split from it, walls, doors and furniture. */
export function layoutFloorPlan(seed: string, area: number, rooms: PlanRoom[]): FloorPlanLayout {
  const random = seededRandom(seed);
  // Larger levels lean a little longer; the seed varies the proportions between homes.
  const ratio = Math.min(1.45, Math.max(0.72, 0.8 + random() * 0.45 + Math.min(area, 300) / 1500));
  const outer = { x: margin, y: margin, w: planWidth, h: round(planWidth * ratio) };

  // Patios and terraces go first (in the middle of the riad, open to the sky), then the rest.
  const open = rooms.filter((room) => room === 'patio');
  const rest = shuffle(
    rooms.filter((room) => room !== 'patio'),
    random,
  );
  const ordered = open.length ? [rest[0]!, ...open, ...rest.slice(1)].filter(Boolean) : rest;

  const placed: PlanRect[] = [];
  split(outer, ordered.length ? ordered : ['living'], random, placed);

  const walls = [
    `M${outer.x} ${outer.y}h${outer.w}v${outer.h}h${-outer.w}Z`,
    ...placed.map(
      (room) =>
        `M${round(room.x)} ${round(room.y)}h${round(room.w)}v${round(room.h)}h${round(-room.w)}Z`,
    ),
  ].join('');
  const fixtures: string[] = [];
  const openParts: string[] = [];
  for (const room of placed) {
    const drawn = fixturesFor(room, random);
    fixtures.push(...drawn.lines, doorFor(room, outer, random));
    openParts.push(...drawn.open);
  }

  return {
    width: outer.w + 2 * margin,
    height: round(outer.h + 2 * margin),
    rooms: placed,
    walls,
    fixtures: fixtures.join(''),
    open: openParts.join(''),
  };
}

/** The drawing for one level of a home (`levelIndex` in its `floorPlans`). */
export function floorPlanFor(home: PlanHome, levelIndex: number): FloorPlanLayout {
  const plan = home.floorPlans[levelIndex];
  return layoutFloorPlan(
    `${home.slug}:${plan?.level ?? levelIndex}`,
    plan?.area ?? 100,
    planRooms(home, levelIndex),
  );
}
