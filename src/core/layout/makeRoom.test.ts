import { describe, expect, it } from 'vitest';
import type { PrintPlan } from '../plan/plan';
import { makeRoom } from './movePage';

// Owner, round 13: "When resizing, why don't the other images get adjusted? On the first page they do." On a page placed
// by hand, a photo made bigger pushes the photos it now covers to free places (the nearest first); a full page sends
// them on to the next page with room, else to a new page. Nothing else moves.
const MM = 72 / 25.4;
const A4 = { w: 210, h: 297 };
type Item = { item: number; x: number; y: number; w: number; h: number };
const planOf = (pages: Item[][]) =>
  ({
    paper: { id: 'A4', wPt: A4.w * MM, hPt: A4.h * MM },
    pages: pages.map((p) => ({
      orientation: 'portrait',
      placements: p.map((i) => ({ itemIndex: i.item, box: { x: i.x * MM, y: i.y * MM, w: i.w * MM, h: i.h * MM } })),
    })),
  }) as unknown as PrintPlan;
const spotOf = (it: Item, page: number, z: number) => ({ page, x: it.x + it.w / 2, y: it.y + it.h / 2, z });
const rect = (s: { x: number; y: number }, it: Item) => ({
  l: s.x - it.w / 2,
  t: s.y - it.h / 2,
  r: s.x + it.w / 2,
  b: s.y + it.h / 2,
});
const apart = (a: ReturnType<typeof rect>, b: ReturnType<typeof rect>) =>
  a.r <= b.l + 1e-6 || b.r <= a.l + 1e-6 || a.b <= b.t + 1e-6 || b.b <= a.t + 1e-6;
const inside = (a: ReturnType<typeof rect>) =>
  a.l >= 12.7 - 1e-6 && a.t >= 12.7 - 1e-6 && a.r <= A4.w - 12.7 + 1e-6 && a.b <= A4.h - 12.7 + 1e-6;

describe('a photo made bigger on a page placed by hand makes room (round 13)', () => {
  // Photo 1 grew to 100 × 70 mm and now covers photo 2; photo 3 is far away.
  const big = { item: 1, x: 20, y: 20, w: 100, h: 70 };
  const covered = { item: 2, x: 90, y: 40, w: 50, h: 35 };
  const far = { item: 3, x: 20, y: 200, w: 50, h: 35 };
  const spots = { 1: spotOf(big, 0, 1), 2: spotOf(covered, 0, 2), 3: spotOf(far, 0, 3) };

  it('the covered photo moves to a free place on its page, near where it was; the others stay', () => {
    const out = makeRoom(planOf([[big, covered, far]]), spots, 1, 12.7);
    expect(out).not.toBeNull();
    const s2 = out?.[2];
    expect(s2?.page).toBe(0);
    const r2 = rect(s2 as { x: number; y: number }, covered);
    expect(apart(r2, rect(out?.[1] as { x: number; y: number }, big))).toBe(true);
    expect(apart(r2, rect(out?.[3] as { x: number; y: number }, far))).toBe(true);
    expect(inside(r2)).toBe(true);
    // Near its old place: still in the top part of the page, not sent to the bottom.
    expect((s2 as { y: number }).y).toBeLessThan(120);
    expect(out?.[1]).toEqual(spots[1]);
    expect(out?.[3]).toEqual(spots[3]);
  });

  it('nothing covered: nothing changes', () => {
    expect(makeRoom(planOf([[big, far]]), { 1: spots[1], 3: spots[3] }, 1, 12.7)).toBeNull();
  });

  it('a full page sends the covered photo to the next page with room', () => {
    // Photo 1 fills the page; photo 2 under it has nowhere to go on page 1.
    const huge = { item: 1, x: 12.7, y: 12.7, w: 184.6, h: 271.6 };
    const other = { item: 4, x: 20, y: 20, w: 40, h: 30 };
    const out = makeRoom(
      planOf([[huge, covered], [other]]),
      { 1: spotOf(huge, 0, 1), 2: spotOf(covered, 0, 2), 4: spotOf(other, 1, 3) },
      1,
      12.7,
    );
    expect(out?.[2]?.page).toBe(1);
    expect(
      apart(rect(out?.[2] as { x: number; y: number }, covered), rect(out?.[4] as { x: number; y: number }, other)),
    ).toBe(true);
  });

  it('no page with room: the covered photo goes on a new page after the last', () => {
    const huge = { item: 1, x: 12.7, y: 12.7, w: 184.6, h: 271.6 };
    const out = makeRoom(planOf([[huge, covered]]), { 1: spotOf(huge, 0, 1), 2: spotOf(covered, 0, 2) }, 1, 12.7);
    expect(out?.[2]?.page).toBe(1);
    expect(inside(rect(out?.[2] as { x: number; y: number }, covered))).toBe(true);
  });

  it('two covered photos never land on each other', () => {
    const c2 = { item: 5, x: 30, y: 50, w: 50, h: 35 };
    const out = makeRoom(
      planOf([[big, covered, c2, far]]),
      { 1: spots[1], 2: spots[2], 5: spotOf(c2, 0, 4), 3: spots[3] },
      1,
      12.7,
    );
    const a = rect(out?.[2] as { x: number; y: number }, covered);
    const b = rect(out?.[5] as { x: number; y: number }, c2);
    expect(apart(a, b)).toBe(true);
  });

  // Review (round 13): only the photos the change newly covers move.
  it('a photo that already overlapped before the change stays where the shopkeeper put it', () => {
    const before = { ...big, w: 90, h: 63 };
    const out = makeRoom(planOf([[big, covered, far]]), spots, 1, 12.7, planOf([[before, covered, far]]));
    expect(out).toBeNull();
  });

  it('two photos sent to a new page that cannot share it: the second gets a page of its own', () => {
    const huge = { item: 1, x: 12.7, y: 12.7, w: 184.6, h: 271.6 };
    const a = { item: 2, x: 12.7, y: 12.7, w: 180, h: 135 };
    const b = { item: 3, x: 12.7, y: 150, w: 180, h: 135 };
    const out = makeRoom(
      planOf([[huge, a, b]]),
      { 1: spotOf(huge, 0, 1), 2: spotOf(a, 0, 2), 3: spotOf(b, 0, 3) },
      1,
      12.7,
    );
    expect(out?.[2]?.page).toBe(1);
    expect(out?.[3]?.page).toBe(2);
  });

  it('a new page is numbered above every kept place, a removed photo’s too (its Undo never lands there)', () => {
    const huge = { item: 1, x: 12.7, y: 12.7, w: 184.6, h: 271.6 };
    // Photo 9 was removed (not on the plan) but keeps its place on stored page 4 for Undo.
    const out = makeRoom(
      planOf([[huge, covered]]),
      { 1: spotOf(huge, 0, 1), 2: spotOf(covered, 0, 2), 9: { page: 4, x: 50, y: 50, z: 9 } },
      1,
      12.7,
    );
    expect(out?.[2]?.page).toBe(5);
  });

  it('on sideways pages a new page is searched sideways too', () => {
    const wide = (pages: Item[][]) => {
      const p = planOf(pages) as unknown as { pages: { orientation: string }[] };
      for (const pg of p.pages) pg.orientation = 'landscape';
      return p as unknown as PrintPlan;
    };
    const huge = { item: 1, x: 12.7, y: 12.7, w: 271.6, h: 184.6 };
    const a = { item: 2, x: 12.7, y: 12.7, w: 120, h: 90 };
    const b = { item: 3, x: 140, y: 12.7, w: 120, h: 90 };
    const out = makeRoom(
      wide([[huge, a, b]]),
      { 1: spotOf(huge, 0, 1), 2: spotOf(a, 0, 2), 3: spotOf(b, 0, 3) },
      1,
      12.7,
    );
    // Side by side on one sideways page (it is 297 mm wide), never pushed past the bottom of a 210 mm page.
    expect(out?.[2]?.page).toBe(1);
    expect(out?.[3]?.page).toBe(1);
    for (const k of [2, 3] as const)
      expect((out?.[k]?.y ?? Number.POSITIVE_INFINITY) + 45).toBeLessThanOrEqual(210 - 12.7 + 1e-6);
  });
});
