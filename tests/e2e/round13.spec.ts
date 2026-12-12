import { expect, type Page, test } from '@playwright/test';

// Round 13 (owner, 2026-12-12): many photos spread over pages (at most 9 on a page) instead of all on one; a photo made
// bigger on a page placed by hand pushes the photos it covers out of the way, as page 1 does.
const button = (page: Page, name: string | RegExp) =>
  page.getByRole('button', { name, exact: typeof name === 'string' });
const title = (page: Page) => page.locator('main h1');
type Box = { x: number; y: number; w: number; h: number };
type Plan = { rev: number; pages: { placements: { itemIndex: number; box: Box }[] }[] };
const lastPlan = (page: Page) => page.evaluate(() => (globalThis as { __lastPlan?: Plan }).__lastPlan);

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
});

test('more than 9 photos: Use more pages comes first and puts at most 9 on a page', async ({ page }) => {
  await page.goto('/?mockIntake=12');
  const tiles = page.locator('main .tile-title');
  await expect(tiles.first()).toHaveText('Use more pages');
  await button(page, 'Use more pages').click();
  await expect(title(page)).toHaveText('Ready to print');
  await expect.poll(async () => (await lastPlan(page))?.pages.map((p) => p.placements.length)).toEqual([6, 6]);
});

test('9 photos or fewer: All on one page stays first', async ({ page }) => {
  await page.goto('/?mockIntake=4');
  await expect(page.locator('main .tile-title').first()).toHaveText('All on one page');
});

const overlaps = (a: Box, b: Box) =>
  a.x + a.w > b.x + 0.01 && b.x + b.w > a.x + 0.01 && a.y + a.h > b.y + 0.01 && b.y + b.h > a.y + 0.01;

test('a photo made bigger on a page placed by hand: the photos it would cover make room', async ({ page }) => {
  await page.goto('/?mockIntake=4');
  await button(page, 'All on one page').click();
  await expect(title(page)).toHaveText('Ready to print');
  await button(page, 'Adjust photos').click();
  await expect(title(page)).toHaveText('Photo 1 of 4');
  // Moving photo 1 to a new page places every photo by hand (they stay where they are).
  await button(page, 'Move to page').click();
  await page.getByRole('dialog').getByRole('button', { name: 'A new page at the end' }).click();
  await expect(page.locator('.adjust-page')).toHaveText('Page 2 of 2');
  const done = async () => {
    const rev = (await lastPlan(page))?.rev ?? -1;
    await button(page, 'Done').click();
    await expect(title(page)).toHaveText('Ready to print');
    await expect.poll(async () => (await lastPlan(page))?.rev ?? -1).toBeGreaterThan(rev);
    return (await lastPlan(page)) as Plan;
  };
  const before = await done();
  const widthOf = (plan: Plan, item: number) =>
    plan.pages.flatMap((p) => p.placements).find((p) => p.itemIndex === item)?.box.w ?? 0;
  await button(page, 'Adjust photos').click();
  await button(page, 'Next photo').click();
  await expect(title(page)).toHaveText('Photo 2 of 4');
  for (let i = 0; i < 4; i++) {
    await button(page, 'Bigger').click();
    await expect(button(page, 'Bigger')).toBeEnabled();
  }
  await expect(page.getByText(/covers part of photo/)).toHaveCount(0);
  const after = await done();
  expect(widthOf(after, 2)).toBeGreaterThan(widthOf(before, 2) * 1.2);
  for (const pg of after.pages) {
    const boxes = pg.placements.map((p) => p.box);
    for (let a = 0; a < boxes.length; a++)
      for (let b = a + 1; b < boxes.length; b++) expect(overlaps(boxes[a] as Box, boxes[b] as Box)).toBe(false);
  }
});
