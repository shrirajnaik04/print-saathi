# Phase 51: closure report (round 13: room when a photo grows, many photos on more pages, card Turn)

**Owner message (2026-12-12, three screenshots):** "1. When resizing why other images don't get adjusted? On first page it's getting adjusted. 2. When so many are selected let it get auto adjusted on other pages instead of adding them all in one page. I would suggest 9-10 max on each page … must be extremely user friendly. 3. Neither turning right and left after clicking turn left or right" (the ID card corners screen). **Owner decisions:** rows 77–79. **Evidence:** `docs/evidence/phase-51/2026-12-12/`.

**Commit:** ef09b0d. **Release APK:** 1.0.325 (ef09b0d), `apk/PrintSaathi-1.0.325-ef09b0d.apk`, sha256 `08eb36ea35b24e5ce0822fa7bf02e05f14397bd1c4126f7b6a8a5456ff0a8c8e`; release-smoke and release-cards passed on API 35 (`evidence/phase-51/2026-12-12/release/`).

**Status: TECHNICALLY CLOSED, PENDING REAL-WORLD VALIDATION** (USER-CHECKLIST §AJ).

## Causes found
1. **Resize, page 2:** page 2's photos had been placed by hand (Move to page pins every photo where it is, as any move by hand does, owner 2026-10-24). Pinned photos never moved when a neighbour grew; page 1 still flowed like Word, so it made room.
2. **18 on one page:** "All on one page" does what it says; "Use more pages" chose the fewest pages that keep every photo at least 4 cm, which could still be 12+ a page.
3. **Card Turn:** Turn left / right changed only the "how it prints" picture further down the screen; the photo with the frame was always drawn the way it was taken.

## What Phase 51 delivers
1. **Room when a photo grows** (`movePage.makeRoom`, Adjust `roomFor` on Bigger/Smaller, the corner drag and the side bars): on a page placed by hand, each photo the chosen one *newly* covers moves to the free place nearest its own on that page; when the page is full, to the next page with room, else to a new page. A photo placed over it on purpose stays. A photo sent to another page is named ("Photo 3 moved to page 2 to make room."). One Undo takes the resize and the moves back together.
2. **At most 9 on a page:** Use more pages never puts more than 9 photos on one page (`MAX_PER_PAGE`), spread evenly (18 → 9 + 9, 10 → 5 + 5); with more than 9 photos it is the first choice, above All on one page (which stays).
3. **Card Turn:** the corners screen's photo turns with the card, the way it prints (`cardViewTurns`); the frame keeps working on the turned photo; the turn comes from the saved frame, so moving a side never swings it.

## Acceptance
| Criterion | Result | Evidence |
|---|---|---|
| Covered photos move to the nearest free place; full page → next page → new page; nothing else moves; overlap on purpose kept; new page numbering and sideways pages | PASS | makeRoom.test (9, RED first) |
| Resize on a hand-placed page in the app leaves no overlap, no "covers" note | PASS | round13.spec (fails with the fix switched off) |
| At most 9 a page; Use more pages first above 9 | PASS | layouts.test (RED first), round13.spec 2 |
| Card photo turns with Turn left / right; no swing on Whole photo | PASS | cards.test 3 (RED first), cards.spec turn test (RED first for the swing) |
| Review | PASS | fresh reviewer: 3 Important, 3 Minor, all fixed with tests (rulings below) |
| Browser suite, unit, scripts, size | PASS | 1,963 passed / 24 skipped / 0 failed; unit and script tests in the commit hook; JS 49,877 of 61,440 B |
| Release build on a device | PASS | release-smoke and release-cards on API 35 (one emulator "System UI isn't responding" popup dismissed first; not the app) |

## Review findings (fresh reviewer, read-only, on the uncommitted change)
| # | Finding | Result |
|---|---|---|
| I1 | Smaller, a shrinking drag or a crop pushed away photos that overlapped on purpose | **Fixed + verified:** only photos newly covered move (`before` plan); makeRoom.test |
| I2 | Two photos sent to a new page could land on each other | **Fixed + verified:** the fallback place only on an empty new page; makeRoom.test |
| I3 | The corners screen could swing a quarter turn while a side moved (or on Whole photo) | **Fixed + verified:** the turn comes from the saved frame; cards.spec (RED: rotate 270°) |
| M4 | A new page was searched upright on a sideways job | **Fixed + verified:** makeRoom.test |
| M5 | A new page's number could be a removed photo's kept page (its Undo would land there) | **Fixed + verified:** numbered above every kept place, as Move to page; makeRoom.test |
| M6 | A photo could go to another page without a word | **Fixed:** "Photo n moved to page p to make room." (no browser test reaches a full page; logic covered by makeRoom.test) |

## Not proven
- On the owner's phone: the feel of photos moving while a corner is dragged (they move when the finger lifts, not during the drag).
- The 9-a-page rule applies to Use more pages only; a page count the shopkeeper picks, and pages arranged by hand, can hold more (by design).
- The moved-to-page note is not reached by a browser test.
